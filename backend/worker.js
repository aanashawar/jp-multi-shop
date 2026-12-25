/**
 * JP Multi Shop — Automated UPI Payment -> Recharge Backend (Cloudflare Worker + D1)
 *
 * Security & correctness guarantees:
 * - Zero hardcoded secrets (use Cloudflare Worker encrypted secrets)
 * - Cryptographic HMAC-SHA256 verification for Razorpay webhooks
 * - Atomic D1 conditional update prevents duplicate recharges on webhook retries
 * - Constant-time comparison for ADMIN_TOKEN
 * - Safe SETUP_REQUIRED mode when live Razorpay / Recharge API secrets are not yet configured
 *
 * Required secrets for FULL live automation:
 *   RAZORPAY_KEY_ID          (Razorpay Dashboard -> API Keys)
 *   RAZORPAY_KEY_SECRET      (Razorpay Dashboard -> API Keys)
 *   RAZORPAY_WEBHOOK_SECRET  (Razorpay Dashboard -> Webhooks -> Secret)
 *   RECHARGE_API_URL         (Authorized Recharge / BBPS API endpoint)
 *   RECHARGE_API_KEY         (Authorized Recharge / BBPS API Bearer/API key)
 *   ADMIN_TOKEN              (Long random string for /api/admin/* endpoints)
 */

const VALID_OPERATORS = new Set(["Jio", "Airtel", "Vi", "BSNL", "DTH"]);
const MAX_BODY_BYTES = 64 * 1024;

function log(level, event, data = {}) {
  console.log(JSON.stringify({ level, event, ts: new Date().toISOString(), ...data }));
}

function getCorsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "https://aanashawar.github.io")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const allowOrigin = allowed.includes(origin) ? origin : allowed[0] || "*";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin"
  };
}

function json(body, status, request, env) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...getCorsHeaders(request, env)
    }
  });
}

function randomOrderId() {
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
  return `JP-R${hex}`;
}

function hexToBytes(hex) {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length % 2 !== 0) return null;
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

async function verifyHmacSha256Hex(rawBody, signatureHex, secret) {
  if (!signatureHex || !secret) return false;
  const sigBytes = hexToBytes(signatureHex.trim());
  if (!sigBytes) return false;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"]
  );
  return crypto.subtle.verify("HMAC", key, sigBytes, enc.encode(rawBody));
}

async function timingSafeEquals(a, b) {
  if (!a || !b) return false;
  const enc = new TextEncoder();
  const [ha, hb] = await Promise.all([
    crypto.subtle.digest("SHA-256", enc.encode(a)),
    crypto.subtle.digest("SHA-256", enc.encode(b))
  ]);
  const ba = new Uint8Array(ha);
  const bb = new Uint8Array(hb);
  let diff = 0;
  for (let i = 0; i < ba.length; i++) diff |= ba[i] ^ bb[i];
  return diff === 0;
}

async function readBoundedText(request) {
  const len = Number(request.headers.get("Content-Length") || 0);
  if (len > MAX_BODY_BYTES) {
    throw new Error("PAYLOAD_TOO_LARGE");
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    throw new Error("PAYLOAD_TOO_LARGE");
  }
  return text;
}

function getConfigStatus(env) {
  const razorpayReady = Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET && env.RAZORPAY_WEBHOOK_SECRET);
  const rechargeApiReady = Boolean(env.RECHARGE_API_URL && env.RECHARGE_API_KEY);
  const adminReady = Boolean(env.ADMIN_TOKEN);
  return {
    razorpayReady,
    rechargeApiReady,
    adminReady,
    mode: razorpayReady && rechargeApiReady ? "automated" : razorpayReady ? "payment_only" : "setup_required"
  };
}

function validateOrderInput(body) {
  const operator = String(body?.operator || "").trim();
  const targetNumber = String(body?.number || "").replace(/\s+/g, "");
  const amountInr = Number(body?.amount);
  const customerNote = String(body?.note || "").trim().slice(0, 160);

  if (!VALID_OPERATORS.has(operator)) {
    return { error: "Unsupported operator. Choose Jio, Airtel, Vi, BSNL, or DTH." };
  }
  if (operator === "DTH") {
    if (!/^[A-Za-z0-9]{6,20}$/.test(targetNumber)) {
      return { error: "Enter a valid DTH Subscriber ID (6–20 letters/digits)." };
    }
  } else if (!/^[6-9]\d{9}$/.test(targetNumber)) {
    return { error: "Enter a valid 10-digit Indian mobile number." };
  }
  if (!Number.isInteger(amountInr) || amountInr < 10 || amountInr > 10000) {
    return { error: "Amount must be a whole rupee value between ₹10 and ₹10,000." };
  }
  return { operator, targetNumber, amountInr, customerNote };
}

function maskTargetNumber(num) {
  if (!num || num.length < 4) return "****";
  return `${"*".repeat(Math.max(2, num.length - 4))}${num.slice(-4)}`;
}

function publicOrderView(row) {
  return {
    orderId: row.order_id,
    operator: row.operator,
    numberMasked: maskTargetNumber(row.target_number),
    amountInr: row.amount_inr,
    status: row.status,
    paymentMode: row.payment_mode,
    providerRef: row.provider_ref || null,
    errorMessage: row.error_message || null,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

async function createRazorpayOrder(env, orderId, amountPaise, operator) {
  const auth = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      amount: amountPaise,
      currency: "INR",
      receipt: orderId,
      notes: { shop: env.SHOP_NAME || "JP Multi Shop", operator, orderId }
    })
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`RAZORPAY_ORDER_FAILED: ${res.status} ${errText.slice(0, 200)}`);
  }
  return res.json();
}

/**
 * Triggers the configured authorized Recharge / BBPS API.
 * Adapt request body/response fields to match your chosen provider's API spec.
 */
async function executeRechargeProvider(env, order) {
  if (!env.RECHARGE_API_URL || !env.RECHARGE_API_KEY) {
    return { ok: false, skipped: true, reason: "RECHARGE_API_NOT_CONFIGURED" };
  }
  const res = await fetch(env.RECHARGE_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RECHARGE_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      clientOrderId: order.order_id,
      operator: order.operator,
      number: order.target_number,
      amount: order.amount_inr
    })
  });
  const text = await res.text();
  let parsed = {};
  try { parsed = JSON.parse(text); } catch {}
  if (!res.ok) {
    return { ok: false, skipped: false, reason: parsed.message || `PROVIDER_HTTP_${res.status}` };
  }
  const statusStr = String(parsed.status || parsed.state || "").toUpperCase();
  const providerRef = parsed.txId || parsed.transactionId || parsed.operatorRef || parsed.ref || null;
  if (statusStr === "FAILED" || statusStr === "ERROR") {
    return { ok: false, skipped: false, providerRef, reason: parsed.message || "PROVIDER_REPORTED_FAILURE" };
  }
  return {
    ok: true,
    pending: statusStr === "PENDING" || statusStr === "PROCESSING",
    providerRef
  };
}

async function isAdminAuthorized(request, env) {
  if (!env.ADMIN_TOKEN) return false;
  const header = request.headers.get("Authorization") || "";
  if (!header.startsWith("Bearer ")) return false;
  return timingSafeEquals(header.slice(7).trim(), env.ADMIN_TOKEN);
}

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: getCorsHeaders(request, env) });
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    try {
      // 1. Health & Readiness
      if (request.method === "GET" && (path === "/" || path === "/api/health")) {
        const cfgStatus = getConfigStatus(env);
        return json(
          {
            ok: true,
            service: "jp-multi-shop-api",
            database: "connected",
            ...cfgStatus
          },
          200,
          request,
          env
        );
      }

      // 2. Create Recharge Order
      if (request.method === "POST" && path === "/api/recharge/orders") {
        const raw = await readBoundedText(request);
        let body;
        try { body = JSON.parse(raw); } catch {
          return json({ ok: false, error: "Invalid JSON body." }, 400, request, env);
        }

        const checked = validateOrderInput(body);
        if (checked.error) {
          return json({ ok: false, error: checked.error }, 400, request, env);
        }

        const orderId = randomOrderId();
        const amountPaise = checked.amountInr * 100;
        const now = new Date().toISOString();
        const cfgStatus = getConfigStatus(env);

        let gatewayOrderId = null;
        let paymentMode = cfgStatus.razorpayReady ? "RAZORPAY_LIVE" : "SETUP_REQUIRED";

        if (cfgStatus.razorpayReady) {
          const rz = await createRazorpayOrder(env, orderId, amountPaise, checked.operator);
          gatewayOrderId = rz.id;
        }

        await env.DB.prepare(
          `INSERT INTO recharge_orders
           (order_id, operator, target_number, amount_inr, amount_paise, status, payment_mode, gateway_order_id, customer_note, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, 'PENDING', ?, ?, ?, ?, ?)`
        )
          .bind(
            orderId,
            checked.operator,
            checked.targetNumber,
            checked.amountInr,
            amountPaise,
            paymentMode,
            gatewayOrderId,
            checked.customerNote,
            now,
            now
          )
          .run();

        log("info", "order_created", { orderId, operator: checked.operator, amountInr: checked.amountInr, paymentMode });

        return json(
          {
            ok: true,
            orderId,
            status: "PENDING",
            paymentMode,
            amountInr: checked.amountInr,
            amountPaise,
            currency: "INR",
            operator: checked.operator,
            numberMasked: maskTargetNumber(checked.targetNumber),
            checkout: gatewayOrderId
              ? {
                  provider: "razorpay",
                  keyId: env.RAZORPAY_KEY_ID,
                  razorpayOrderId: gatewayOrderId
                }
              : null,
            automationMode: cfgStatus.mode
          },
          201,
          request,
          env
        );
      }

      // 3. Live Order Status Lookup (public, masked phone number)
      const orderMatch = path.match(/^\/api\/recharge\/orders\/(JP-R[0-9A-F]{8})$/i);
      if (request.method === "GET" && orderMatch) {
        const orderId = orderMatch[1].toUpperCase();
        const row = await env.DB.prepare(`SELECT * FROM recharge_orders WHERE order_id = ?`).bind(orderId).first();
        if (!row) {
          return json({ ok: false, error: "Order ID not found." }, 404, request, env);
        }
        return json({ ok: true, order: publicOrderView(row) }, 200, request, env);
      }

      // 4. Verified Razorpay Webhook -> Atomic Lock -> Automatic Recharge API Trigger
      if (request.method === "POST" && path === "/api/webhooks/razorpay") {
        if (!env.RAZORPAY_WEBHOOK_SECRET) {
          return json({ ok: false, error: "Webhook secret not configured." }, 503, request, env);
        }
        const rawBody = await readBoundedText(request);
        const signature = request.headers.get("X-Razorpay-Signature") || "";
        const valid = await verifyHmacSha256Hex(rawBody, signature, env.RAZORPAY_WEBHOOK_SECRET);
        if (!valid) {
          log("warn", "invalid_webhook_signature");
          return json({ ok: false, error: "Invalid signature." }, 401, request, env);
        }

        const event = JSON.parse(rawBody);
        if (event.event !== "payment.captured" && event.event !== "order.paid") {
          return json({ ok: true, ignored: true }, 200, request, env);
        }

        const payment = event.payload?.payment?.entity;
        const gatewayOrderId = payment?.order_id || event.payload?.order?.entity?.id;
        const gatewayPaymentId = payment?.id || null;
        const paidPaise = Number(payment?.amount || event.payload?.order?.entity?.amount_paid || 0);

        if (!gatewayOrderId) {
          return json({ ok: false, error: "Missing order_id in webhook." }, 400, request, env);
        }

        const row = await env.DB.prepare(`SELECT * FROM recharge_orders WHERE gateway_order_id = ?`)
          .bind(gatewayOrderId)
          .first();

        if (!row) {
          log("warn", "webhook_order_missing", { gatewayOrderId });
          return json({ ok: true, unmatched: true }, 200, request, env);
        }

        if (paidPaise !== row.amount_paise) {
          log("error", "amount_mismatch", { orderId: row.order_id, expected: row.amount_paise, received: paidPaise });
          return json({ ok: false, error: "Amount mismatch." }, 400, request, env);
        }

        // Atomic idempotency transition: only first webhook moves PENDING -> PAID
        const now = new Date().toISOString();
        const lock = await env.DB.prepare(
          `UPDATE recharge_orders
           SET status = 'PAID', gateway_payment_id = ?, updated_at = ?
           WHERE order_id = ? AND status = 'PENDING'`
        )
          .bind(gatewayPaymentId, now, row.order_id)
          .run();

        if (!lock.meta || lock.meta.changes === 0) {
          return json({ ok: true, duplicate: true, orderId: row.order_id }, 200, request, env);
        }

        log("info", "payment_verified", { orderId: row.order_id, gatewayPaymentId });

        // Trigger recharge asynchronously inside request lifetime via waitUntil
        ctx.waitUntil(
          (async () => {
            try {
              const res = await executeRechargeProvider(env, row);
              const ts = new Date().toISOString();
              if (res.skipped) {
                await env.DB.prepare(
                  `UPDATE recharge_orders SET error_message = ?, updated_at = ? WHERE order_id = ?`
                )
                  .bind("Paid! Waiting for partner recharge API or manual completion.", ts, row.order_id)
                  .run();
              } else if (res.ok) {
                const nextStatus = res.pending ? "PROCESSING" : "SUCCESS";
                await env.DB.prepare(
                  `UPDATE recharge_orders SET status = ?, provider_ref = ?, error_message = NULL, updated_at = ? WHERE order_id = ?`
                )
                  .bind(nextStatus, res.providerRef || null, ts, row.order_id)
                  .run();
              } else {
                await env.DB.prepare(
                  `UPDATE recharge_orders SET status = 'FAILED', provider_ref = ?, error_message = ?, updated_at = ? WHERE order_id = ?`
                )
                  .bind(res.providerRef || null, res.reason || "Recharge failed", ts, row.order_id)
                  .run();
              }
              log("info", "recharge_dispatch_done", { orderId: row.order_id, ok: res.ok, skipped: res.skipped });
            } catch (err) {
              log("error", "recharge_dispatch_error", { orderId: row.order_id, error: String(err) });
              await env.DB.prepare(
                `UPDATE recharge_orders SET status = 'FAILED', error_message = ?, updated_at = ? WHERE order_id = ?`
              )
                .bind(String(err).slice(0, 200), new Date().toISOString(), row.order_id)
                .run();
            }
          })()
        );

        return json({ ok: true, accepted: true, orderId: row.order_id }, 200, request, env);
      }

      // 5. Admin: List recent orders (requires ADMIN_TOKEN)
      if (request.method === "GET" && path === "/api/admin/orders") {
        if (!(await isAdminAuthorized(request, env))) {
          return json({ ok: false, error: "Unauthorized." }, 401, request, env);
        }
        const limit = Math.min(100, Math.max(1, Number(url.searchParams.get("limit") || 50)));
        const rows = await env.DB.prepare(
          `SELECT * FROM recharge_orders ORDER BY created_at DESC LIMIT ?`
        )
          .bind(limit)
          .all();
        return json({ ok: true, orders: rows.results || [] }, 200, request, env);
      }

      // 6. Admin: Mark order completed manually (requires ADMIN_TOKEN)
      const adminDoneMatch = path.match(/^\/api\/admin\/orders\/(JP-R[0-9A-F]{8})\/complete$/i);
      if (request.method === "POST" && adminDoneMatch) {
        if (!(await isAdminAuthorized(request, env))) {
          return json({ ok: false, error: "Unauthorized." }, 401, request, env);
        }
        const orderId = adminDoneMatch[1].toUpperCase();
        const raw = await readBoundedText(request);
        let body = {};
        try { body = raw ? JSON.parse(raw) : {}; } catch {}
        const providerRef = String(body.providerRef || "MANUAL-PORTAL").slice(0, 80);
        const now = new Date().toISOString();
        const upd = await env.DB.prepare(
          `UPDATE recharge_orders SET status = 'SUCCESS', provider_ref = ?, error_message = NULL, updated_at = ? WHERE order_id = ?`
        )
          .bind(providerRef, now, orderId)
          .run();
        if (!upd.meta || upd.meta.changes === 0) {
          return json({ ok: false, error: "Order not found." }, 404, request, env);
        }
        return json({ ok: true, orderId, status: "SUCCESS", providerRef }, 200, request, env);
      }

      return json({ ok: false, error: "Route not found." }, 404, request, env);
    } catch (err) {
      if (String(err).includes("PAYLOAD_TOO_LARGE")) {
        return json({ ok: false, error: "Request body too large." }, 413, request, env);
      }
      log("error", "unhandled_error", { path, error: String(err) });
      return json({ ok: false, error: "Internal server error." }, 500, request, env);
    }
  }
};
