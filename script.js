(function () {
  "use strict";

  const cfg = window.SHOP_CONFIG || {};

  // 1. Apply editable config values across the page
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (cfg[key]) el.textContent = cfg[key];
  });

  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (cfg[key]) el.setAttribute("href", cfg[key]);
  });

  if (cfg.shopName) {
    document.title = `${cfg.shopName} — Cash Withdrawal, Stationery, Footwear, Recharge & Form Fill-Up`;
  }

  // Year in footer
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Payment chips
  const payWrap = document.getElementById("paymentsChips");
  if (payWrap && Array.isArray(cfg.paymentsAccepted)) {
    payWrap.innerHTML = cfg.paymentsAccepted.map((p) => `<span>${p}</span>`).join("");
  }

  // Maps links
  ["directionsBtn", "mobileMapBtn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn && cfg.mapsUrl) btn.setAttribute("href", cfg.mapsUrl);
  });

  // Helper to build WhatsApp URL
  function makeWhatsappUrl(message) {
    const digits = (cfg.whatsappNumber || "").replace(/\D/g, "");
    if (!digits) return "#contact";
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  const defaultWaMsg = `Hello ${cfg.shopName || ""}, I would like to ask about your shop services.`;
  ["headerWhatsappBtn", "mobileWaBtn"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.setAttribute("href", makeWhatsappUrl(defaultWaMsg));
  });

  // Owner setup tip banner
  const setupBanner = document.getElementById("setupBanner");
  const dismissBanner = document.getElementById("dismissBanner");
  if (setupBanner && cfg.showSetupBanner && localStorage.getItem("hideShopSetupTip") !== "1") {
    setupBanner.hidden = false;
  }
  if (dismissBanner && setupBanner) {
    dismissBanner.addEventListener("click", () => {
      setupBanner.hidden = true;
      localStorage.setItem("hideShopSetupTip", "1");
    });
  }

  // Live Open / Closed badge based on config hours
  const statusPill = document.getElementById("openStatusPill");
  const statusText = document.getElementById("openStatusText");
  if (statusPill && statusText && typeof cfg.openHour === "number" && typeof cfg.closeHour === "number") {
    const hour = new Date().getHours();
    const isOpen = hour >= cfg.openHour && hour < cfg.closeHour;
    statusPill.classList.toggle("is-closed", !isOpen);
    statusText.textContent = isOpen
      ? `Open Now • ${cfg.hoursDisplay || ""}`
      : `Closed Now • ${cfg.hoursDisplay || ""}`;
  }

  // 2. Mobile menu toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Service filter tabs + quick strip jump buttons
  const filterPills = Array.from(document.querySelectorAll(".filter-pill"));
  const serviceCards = Array.from(document.querySelectorAll(".service-card"));

  function setServiceFilter(category) {
    filterPills.forEach((pill) => {
      const active = pill.getAttribute("data-filter") === category;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });

    serviceCards.forEach((card) => {
      const match = category === "all" || card.getAttribute("data-category") === category;
      card.hidden = !match;
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => setServiceFilter(pill.getAttribute("data-filter")));
  });

  document.querySelectorAll("[data-jump-category]").forEach((tile) => {
    tile.addEventListener("click", () => {
      const cat = tile.getAttribute("data-jump-category");
      setServiceFilter(cat);
      document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 4. Prefill Request Form from any service or showcase card
  const serviceSelect = document.getElementById("serviceType");
  const messageInput = document.getElementById("custMessage");
  const nameInput = document.getElementById("custName");

  function prefillRequest(service, note) {
    if (serviceSelect && service) {
      const match = Array.from(serviceSelect.options).find((o) => o.value === service);
      if (match) serviceSelect.value = service;
    }
    if (messageInput && note) {
      messageInput.value = note;
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      if (nameInput && !nameInput.value.trim()) nameInput.focus();
      else if (messageInput) messageInput.focus();
    }, 450);
  }

  document.querySelectorAll("[data-request-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      prefillRequest(btn.getAttribute("data-request-service"), btn.getAttribute("data-request-note"));
    });
  });

  // 5. Interactive Document Checklist
  const checklists = {
    aeps: {
      title: "Cash Withdrawal (AEPS / Card)",
      service: "Cash Withdrawal",
      items: [
        "Aadhaar card or Aadhaar number linked to your bank account",
        "Bank name you want to withdraw cash from",
        "Or ATM / Debit card with PIN for Mini ATM withdrawal",
        "Phone number for optional SMS / transaction confirmation"
      ],
      tip: "Tip: Never share your OTP or ATM PIN with anyone over phone or WhatsApp."
    },
    exam: {
      title: "Govt Job / Exam Form Fill-Up",
      service: "Online Form Fill-Up",
      items: [
        "Recent passport-size photo & signature image (or bring physical copies to scan)",
        "10th, 12th, or graduation marksheets & roll numbers",
        "Valid ID proof (Aadhaar / Voter ID / PAN)",
        "Category/domicile certificate (if applicable) & active mobile/email"
      ],
      tip: "Tip: Come at least 2–3 days before the last date to avoid slow website servers."
    },
    pan: {
      title: "PAN Card New / Correction",
      service: "Online Form Fill-Up",
      items: [
        "Aadhaar card with updated mobile number linked",
        "Two recent passport-size photographs",
        "Supporting proof if correcting name, date of birth, or father's name",
        "Existing PAN card copy (for correction/reprint)"
      ],
      tip: "Tip: Bring the mobile phone linked with your Aadhaar so OTP verification is instant."
    },
    scholarship: {
      title: "Scholarship / College Admission",
      service: "Online Form Fill-Up",
      items: [
        "Previous exam marksheet & admission fee receipt",
        "Income, caste & residence certificates (if required)",
        "Student bank passbook copy (account no. & IFSC code)",
        "Aadhaar card, passport photo & registered mobile number"
      ],
      tip: "Tip: Double-check your bank account name and spelling before final submission."
    },
    recharge: {
      title: "Mobile, DTH & Bill Payment",
      service: "Mobile / DTH Recharge",
      items: [
        "Correct 10-digit mobile number or DTH subscriber ID",
        "Operator name (Jio, Airtel, Vi, BSNL, Tata Play, etc.)",
        "Preferred plan amount or electricity consumer/account number"
      ],
      tip: "Tip: Save time by sending your number and plan amount on WhatsApp ahead of time."
    }
  };

  const checkTabs = Array.from(document.querySelectorAll(".check-tab"));
  const checklistTitle = document.getElementById("checklistTitle");
  const checklistItems = document.getElementById("checklistItems");
  const checklistTip = document.getElementById("checklistTip");
  const checklistCta = document.getElementById("checklistCta");
  let activeChecklistKey = "aeps";

  function renderChecklist(key) {
    const data = checklists[key];
    if (!data || !checklistTitle || !checklistItems || !checklistTip) return;
    activeChecklistKey = key;

    checkTabs.forEach((tab) => {
      const isMatch = tab.getAttribute("data-check") === key;
      tab.classList.toggle("is-active", isMatch);
      tab.setAttribute("aria-selected", String(isMatch));
    });

    checklistTitle.textContent = data.title;
    checklistTip.textContent = data.tip;

    checklistItems.innerHTML = data.items
      .map(
        (item, i) => `
        <li>
          <label>
            <input type="checkbox" data-check-idx="${i}" />
            <span>${item}</span>
          </label>
        </li>`
      )
      .join("");

    checklistItems.querySelectorAll('input[type="checkbox"]').forEach((box) => {
      box.addEventListener("change", () => {
        box.closest("label")?.classList.toggle("is-checked", box.checked);
      });
    });
  }

  checkTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderChecklist(tab.getAttribute("data-check")));
  });

  if (checklistCta) {
    checklistCta.addEventListener("click", () => {
      const data = checklists[activeChecklistKey];
      prefillRequest(data.service, `Hi, I am checking documents needed for ${data.title}.`);
    });
  }

  renderChecklist("aeps");

  // 6. Quick Request Form -> WhatsApp + Copy text
  const requestForm = document.getElementById("requestForm");
  const copyMsgBtn = document.getElementById("copyMsgBtn");
  const feedbackEl = document.getElementById("formFeedback");

  function setFeedback(text, isError) {
    if (!feedbackEl) return;
    feedbackEl.textContent = text;
    feedbackEl.classList.toggle("is-error", Boolean(isError));
  }

  function buildFormMessage() {
    const name = (nameInput?.value || "").trim();
    const phone = (document.getElementById("custPhone")?.value || "").trim();
    const service = serviceSelect?.value || "General Enquiry";
    const details = (messageInput?.value || "").trim();

    if (!name) {
      setFeedback("Please enter your name first.", true);
      nameInput?.focus();
      return null;
    }
    if (!details) {
      setFeedback("Please write a short message about what you need.", true);
      messageInput?.focus();
      return null;
    }

    const lines = [
      `Hello ${cfg.shopName || "Shop"},`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      `Service: ${service}`,
      `Details: ${details}`
    ].filter(Boolean);

    return lines.join("\n");
  }

  if (requestForm) {
    requestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = buildFormMessage();
      if (!msg) return;

      const url = makeWhatsappUrl(msg);
      if (url === "#contact") {
        setFeedback("Please set your WhatsApp number in config.js first.", true);
        return;
      }

      window.open(url, "_blank", "noopener");
      setFeedback("Opening WhatsApp with your message ready to send!", false);
    });
  }

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener("click", async () => {
      const msg = buildFormMessage();
      if (!msg) return;
      try {
        await navigator.clipboard.writeText(msg);
        setFeedback("Message copied! You can paste it into WhatsApp or SMS.", false);
      } catch {
        setFeedback("Could not auto-copy. Please copy from the box above.", true);
      }
    });
  }
})();
