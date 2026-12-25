# JP Multi Shop — Automated Recharge Backend (Cloudflare Workers + D1)

This Worker powers **real, verified UPI payment → automatic recharge** and **live order tracking** for https://aanashawar.github.io/jp-multi-shop/.

- **Live API URL:** https://jp-multi-shop-api.jpmultishop.workers.dev
- **Database:** Cloudflare D1 (`jp-multi-shop-db`, ID `efb5efe5-795b-4b81-a484-6912730b7a67`)

## Endpoints
| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/health` | Readiness status (`setup_required` / `payment_only` / `automated`) |
| `POST` | `/api/recharge/orders` | Validates & creates a `JP-RXXXXXXXX` order (+ Razorpay order when secrets exist) |
| `GET` | `/api/recharge/orders/:orderId` | Live status lookup (masked number) |
| `POST` | `/api/webhooks/razorpay` | Verifies HMAC-SHA256 signature, locks order atomically, calls Recharge API |
| `GET` | `/api/admin/orders` | Lists recent orders (requires `Authorization: Bearer <ADMIN_TOKEN>`) |
| `POST` | `/api/admin/orders/:orderId/complete` | Marks an order `SUCCESS` manually (requires `ADMIN_TOKEN`) |

## Turn On Full Hands-Free Automation (Add Encrypted Secrets)
Open **Cloudflare Dashboard → Workers & Pages → `jp-multi-shop-api` → Settings → Variables and Secrets → Add Secret**:
1. `RAZORPAY_KEY_ID` — Razorpay live or test Key ID
2. `RAZORPAY_KEY_SECRET` — Razorpay Key Secret
3. `RAZORPAY_WEBHOOK_SECRET` — Razorpay Webhook Secret *(point webhook URL to `https://jp-multi-shop-api.jpmultishop.workers.dev/api/webhooks/razorpay` for `payment.captured` and `order.paid`)*
4. `RECHARGE_API_URL` — Your authorized Recharge / BBPS API endpoint URL
5. `RECHARGE_API_KEY` — Your authorized Recharge / BBPS API key
6. `ADMIN_TOKEN` — A strong random password for checking/completing orders

*(Never commit secret values to GitHub!)*
