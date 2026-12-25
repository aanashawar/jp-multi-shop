(function () {
  "use strict";

  const cfg = window.SHOP_CONFIG || {};
  let lang = localStorage.getItem("jpLang") === "hi" ? "hi" : "en";
  let theme = localStorage.getItem("jpTheme") === "dark" ? "dark" : "light";
  let activeCategory = "all";
  let activeOperator = Object.keys(cfg.rechargeOperators || {})[0] || "Jio";
  let activeChecklistKey = "aeps";
  let cart = readJson("jpCart", []);
  let tokens = readJson("jpTokens", []);
  let currentToken = null;

  function readJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return Array.isArray(v) ? v : fallback;
    } catch {
      return fallback;
    }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  let activeRechargeToken = null;

  const OP_LOGOS = {
    Jio: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#2563eb"/><text x="24" y="30" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="16" fill="#ffffff" letter-spacing="-0.5">Jio</text><circle cx="35.5" cy="14" r="3" fill="#dc2626"/></svg>`,
    Airtel: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="14" fill="#dc2626"/><text x="24" y="29" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="13.5" fill="#ffffff" letter-spacing="-0.4">airtel</text></svg>`,
    Vi: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="14" fill="#0a0a0a"/><text x="23" y="31" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="20" fill="#dc2626">V</text><text x="32.5" y="31" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="19" fill="#ffffff">i</text><circle cx="33" cy="14" r="2.8" fill="#dc2626"/></svg>`,
    BSNL: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><circle cx="24" cy="24" r="22" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/><path d="M13 18C18 12 30 12 35 18" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round"/><text x="24" y="30" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="900" font-size="11.5" fill="#2563eb" letter-spacing="0.2">BSNL</text></svg>`,
    DTH: `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="14" fill="#16a34a"/><rect x="11" y="14" width="26" height="17" rx="3" stroke="#ffffff" stroke-width="2.6"/><path d="M19 35H29M24 31V35" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/></svg>`
  };

  // ---------- I18N Dictionary ----------
  const I18N = {
    en: {
      navShop: "Shop", navServices: "Services", navRecharge: "Recharge", navRelipay: "Relipay ID", navPay: "Pay UPI", navForms: "Forms", navContact: "Contact",
      searchShort: "Search",
      heroTitle: "One Modern Shop.\nEvery Daily Need.",
      heroSub: "Cash withdrawal, school & office stationery, slippers & shoes, mobile/DTH recharge, print & online form fill-up in Karjhousa, Banka, Bihar.",
      searchPlaceholder: "Search notebooks, slippers, Jio recharge, PAN card...",
      btnBrowse: "Browse Catalog", btnGetToken: "Get Visit Token", btnPayUpi: "Pay UPI",
      b1Tag: "AEPS · Relipay", b1Title: "Cash & Relipay ID", b1Sub: "AEPS Withdrawal · ATM · Become Retailer",
      b2Tag: "Instant", b2Title: "Recharge & Bills", b2Sub: "Jio · Airtel · Vi · BSNL · DTH · Power",
      b3Tag: "Retail", b3Title: "Slippers & Shoes", b3Sub: "Daily Slippers · School & Sports Shoes",
      b4Tag: "Online Desk", b4Title: "Forms & Stationery", b4Sub: "Govt Exams · PAN · Print · Notebooks",
      st1: "Cash Withdrawal", st2: "Mobile & DTH Recharge", st3: "In-Shop Pickup & Cart", st4: "Instant Receipt Slips",
      catEyebrow: "Shop Catalog", catTitle: "Stationery, Slippers & Shoes",
      catDesc: "Add items to your cart to estimate your bill and generate a Token Slip or WhatsApp order instantly.",
      fAll: "All", fStat: "Stationery", fSlip: "Slippers", fShoe: "Shoes",
      addToCart: "Add +", priceNote: "*Sample starting prices shown — confirm exact size, color & final rate at shop or WhatsApp.",
      srvEyebrow: "Services", srvTitle: "Digital, Banking & Retail Counter",
      srvDesc: "Color-coded for speed: Green for Banking & Payments, Blue for Online Desk, Red for Retail & Print.",
      bookSvc: "Book / Ask →",
      rechEyebrow: "Instant Recharge", rechTitle: "Mobile, DTH & Bill Finder",
      rechDesc: "Pick your operator logo, enter your number & amount, pay via UPI, and share the Order ID/UTR on WhatsApp for fast processing from our partner portal.",
      rechNote: "*Confirm latest operator plan validity & benefits on WhatsApp before payment.",
      rechCardTitle: "Recharge Order", rechNumMobile: "10-Digit Mobile Number", rechNumDth: "DTH Subscriber / Customer ID",
      rechAmtLabel: "Amount (₹)", rechUtrLabel: "UPI UTR / Ref (optional)", rechOp: "Operator", rechAmt: "Amount",
      rechStartUpi: "1. Generate Order & Pay UPI", rechWa: "2. Send Order / UTR on WhatsApp", rechToken: "View Token Receipt",
      trkTitle: "Track Live Recharge Order", trkBtn: "Check",
      rechFlowNote: "Automated Backend Connected: Create a real JP-RXXXX Order ID, pay securely (live Razorpay once keys are added), and track status here.",
      rpTag: "RNFI Distributor Desk", rpTitle: "Get Your Own Relipay AEPS Retailer ID",
      rpDesc: "Run a mini-bank at your own shop! JP Multi Shop distributes Relipay (RNFI) Retailer IDs so you can offer Aadhaar Cash Withdrawal (AEPS), Micro ATM, Money Transfer, Recharge, Bill Payments & PAN services and earn commission on every transaction.",
      rpF1: "AEPS Cash Withdrawal", rpF1Sub: "Aadhaar fingerprint & mini statement",
      rpF2: "DMT & BBPS Bills", rpF2Sub: "Money transfer, recharge & utility bills",
      rpF3: "mATM, PAN & Travel", rpF3Sub: "Card swipe, PAN card & ticket booking",
      rpF4: "Fast Local Support", rpF4Sub: "Onboarding help right in Karjhousa",
      rpDocsTitle: "Documents Needed for Retailer ID:",
      rpD1: "Aadhaar Card", rpD2: "PAN Card", rpD3: "Bank Passbook / Cheque", rpD4: "Shop Name & Photo", rpD5: "Mobile & Email",
      rpFormTitle: "Apply for Relipay ID", rpFormSub: "Send your details on WhatsApp to activate your Retailer ID quickly.",
      rpLblName: "Full Name", rpLblPhone: "Mobile Number", rpLblShop: "Shop / Business Name", rpLblArea: "Village / Market / District",
      rpBtnWa: "Apply on WhatsApp", rpBtnTok: "Generate Onboarding Token",
      upiEyebrow: "UPI Payment Hub", upiTitle: "Scan & Pay Directly",
      upiDesc: "Pay for recharges, stationery, slippers, shoes, or form fees using GPay, PhonePe, Paytm, or BHIM UPI.",
      upiAmtLabel: "Custom Amount (₹)", upiCopy: "Copy ID", upiOpenApp: "Open UPI App", upiSendShot: "Send Screenshot on WhatsApp",
      upiSecure: "Direct UPI", qrPendingTitle: "QR Ready to Activate",
      qrPendingDesc: "Add your real UPI ID or standee image in config.js to turn on live scanning.",
      qrAskWa: "Ask QR on WhatsApp", qrHint: "Never share your UPI PIN or OTP with anyone.",
      formEyebrow: "Smart Desk", formTitle: "Form Checklist & Service Guide",
      formDesc: "Switch tabs to tick required documents or check processing times before you visit.",
      tabChk: "Document Checklist", tabFees: "Time & Fee Guide", tabReviews: "Reviews", tabFaq: "FAQ",
      chkAeps: "Cash Withdrawal", chkExam: "Exam / Job", chkPan: "PAN Card", chkSch: "Scholarship", chkToken: "Get Visit Token",
      feeCol1: "Service", feeCol2: "Typical Time", feeCol3: "Charge",
      feeNote: "*Official government portal fees are separate. Confirm exact rate at the counter or WhatsApp.",
      revBtn: "Rate JP Multi Shop on Google",
      cntEyebrow: "Location & Contact", cntTitle: "Visit JP Multi Shop",
      cntAddr: "Address", cntHours: "Hours", cntPhone: "Call & WhatsApp",
      btnDirections: "Google Maps", btnCall: "Call Now",
      reqTitle: "Quick Inquiry / Visit Booking", reqSub: "Send directly to WhatsApp or generate a printable Token Slip (JP-XXXX).",
      lblName: "Your Name", lblPhone: "Phone (optional)", lblService: "Service", lblDetails: "Message / Size / List",
      btnSendWa: "Send WhatsApp", btnCreateToken: "Generate Token",
      cartTitle: "Order Cart", cartSub: "Build your list & get a Token Slip or WhatsApp order",
      cartEmpty: "Your cart is empty. Add notebooks, slippers, or shoes!",
      cartNoteLabel: "Size / Color / Pickup Note", cartTotal: "Estimated Total*",
      cartTokenBtn: "Generate Token Receipt", cartWaBtn: "Send Order on WhatsApp", cartClear: "Clear Cart",
      tokSlipTitle: "JP Multi Shop Token Slip", tokWa: "Send to WhatsApp", tokPrint: "Print / Save PDF",
      myTokTitle: "My Saved Tokens", noTokens: "No saved tokens yet. Place an order or book a visit to generate a JP-XXXX slip.",
      mCall: "Call", mPay: "Pay", mCart: "Cart"
    },
    hi: {
      navShop: "सामान", navServices: "सेवाएँ", navRecharge: "रिचार्ज", navRelipay: "Relipay ID", navPay: "UPI पे", navForms: "फॉर्म", navContact: "संपर्क",
      searchShort: "खोजें",
      heroTitle: "एक आधुनिक दुकान।\nहर रोज़ की ज़रूरत।",
      heroSub: "करझौसा, बांका, बिहार में कैश निकासी, स्टेशनरी, चप्पल-जूते, मोबाइल/DTH रिचार्ज, प्रिंट और ऑनलाइन फॉर्म भरने की सुविधा।",
      searchPlaceholder: "कॉपी, चप्पल, Jio रिचार्ज, पैन कार्ड खोजें...",
      btnBrowse: "सामान देखें", btnGetToken: "विज़िट टोकन लें", btnPayUpi: "UPI भुगतान",
      b1Tag: "AEPS · Relipay", b1Title: "कैश व Relipay ID", b1Sub: "AEPS निकासी · ATM · रिटेलर ID पाएँ",
      b2Tag: "तुरंत", b2Title: "रिचार्ज व बिल", b2Sub: "Jio · Airtel · Vi · BSNL · DTH · बिजली",
      b3Tag: "रिटेल", b3Title: "चप्पल व जूते", b3Sub: "डेली चप्पल · स्कूल व स्पोर्ट्स शूज़",
      b4Tag: "ऑनलाइन डेस्क", b4Title: "फॉर्म व स्टेशनरी", b4Sub: "सरकारी परीक्षा · PAN · प्रिंट · कॉपी",
      st1: "कैश निकासी", st2: "मोबाइल व DTH रिचार्ज", st3: "दुकान पिकअप व कार्ट", st4: "तुरंत रसीद टोकन",
      catEyebrow: "कैटलॉग", catTitle: "स्टेशनरी, चप्पल और जूते",
      catDesc: "बिल जानने, टोकन स्लिप बनाने या व्हाट्सएप ऑर्डर भेजने के लिए सामान कार्ट में जोड़ें।",
      fAll: "सभी", fStat: "स्टेशनरी", fSlip: "चप्पल", fShoe: "जूते",
      addToCart: "जोड़ें +", priceNote: "*यह अनुमानित शुरुआती कीमत है — अंतिम दर दुकान या व्हाट्सएप पर कन्फर्म करें।",
      srvEyebrow: "सेवाएँ", srvTitle: "डिजिटल, बैंकिंग और रिटेल काउंटर",
      srvDesc: "हरा: बैंकिंग व भुगतान · नीला: ऑनलाइन डेस्क · लाल: रिटेल व प्रिंट।",
      bookSvc: "बुक करें / पूछें →",
      rechEyebrow: "तुरंत रिचार्ज", rechTitle: "मोबाइल, DTH व बिल फाइंडर",
      rechDesc: "कंपनी का लोगो चुनें, नंबर और राशि डालें, UPI से भुगतान करें और ऑर्डर ID/UTR व्हाट्सएप पर भेजकर तुरंत रिचार्ज करवाएँ।",
      rechNote: "*भुगतान से पहले लेटेस्ट प्लान व्हाट्सएप पर कन्फर्म करें।",
      rechCardTitle: "रिचार्ज ऑर्डर", rechNumMobile: "10 अंकों का मोबाइल नंबर", rechNumDth: "DTH सब्सक्राइबर ID",
      rechAmtLabel: "राशि (₹)", rechUtrLabel: "UPI UTR / रेफरेंस (वैकल्पिक)", rechOp: "ऑपरेटर", rechAmt: "राशि",
      rechStartUpi: "1. ऑर्डर बनाएँ और UPI भुगतान करें", rechWa: "2. व्हाट्सएप पर ऑर्डर / UTR भेजें", rechToken: "टोकन रसीद देखें",
      trkTitle: "लाइव रिचार्ज ऑर्डर ट्रैक करें", trkBtn: "चेक करें",
      rechFlowNote: "ऑटोमेटेड बैकएंड कनेक्टेड: असली JP-RXXXX ऑर्डर बनाएँ, भुगतान करें और यहाँ लाइव स्टेटस देखें।",
      rpTag: "RNFI डिस्ट्रीब्यूटर डेस्क", rpTitle: "अपनी Relipay AEPS रिटेलर ID पाएँ",
      rpDesc: "अपनी दुकान को मिनी-बैंक बनाएँ! JP Multi Shop से Relipay (RNFI) रिटेलर ID लेकर आधार कैश निकासी (AEPS), मिनी ATM, मनी ट्रांसफर, रिचार्ज, बिल भुगतान व पैन कार्ड सेवा से हर ट्रांज़ैक्शन पर कमीशन कमाएँ।",
      rpF1: "AEPS कैश निकासी", rpF1Sub: "आधार फिंगरप्रिंट व मिनी स्टेटमेंट",
      rpF2: "DMT व BBPS बिल", rpF2Sub: "मनी ट्रांसफर, रिचार्ज व बिजली बिल",
      rpF3: "mATM, PAN व टिकट", rpF3Sub: "कार्ड स्वाइप, पैन कार्ड व बुकिंग",
      rpF4: "तेज़ स्थानीय सहायता", rpF4Sub: "करझौसा में तुरंत एक्टिवेशन मदद",
      rpDocsTitle: "रिटेलर ID के लिए ज़रूरी कागज़ात:",
      rpD1: "आधार कार्ड", rpD2: "पैन कार्ड", rpD3: "बैंक पासबुक / चेक", rpD4: "दुकान नाम व फोटो", rpD5: "मोबाइल व ईमेल",
      rpFormTitle: "Relipay ID के लिए आवेदन करें", rpFormSub: "रिटेलर ID जल्दी चालू करने के लिए व्हाट्सएप पर जानकारी भेजें।",
      rpLblName: "पूरा नाम", rpLblPhone: "मोबाइल नंबर", rpLblShop: "दुकान का नाम", rpLblArea: "गाँव / बाज़ार / ज़िला",
      rpBtnWa: "व्हाट्सएप पर आवेदन करें", rpBtnTok: "ऑनबोर्डिंग टोकन बनाएँ",
      upiEyebrow: "UPI भुगतान केंद्र", upiTitle: "सीधे स्कैन और भुगतान करें",
      upiDesc: "GPay, PhonePe, Paytm या BHIM से रिचार्ज, स्टेशनरी, चप्पल-जूते व फॉर्म फीस भरें।",
      upiAmtLabel: "राशि (₹) (वैकल्पिक)", upiCopy: "ID कॉपी", upiOpenApp: "UPI ऐप खोलें", upiSendShot: "व्हाट्सएप पर स्क्रीनशॉट भेजें",
      upiSecure: "सीधा UPI", qrPendingTitle: "QR सक्रिय होने को तैयार",
      qrPendingDesc: "लाइव QR चालू करने के लिए config.js में असली UPI ID या QR फोटो डालें।",
      qrAskWa: "व्हाट्सएप पर QR माँगें", qrHint: "अपना UPI पिन या OTP किसी के साथ शेयर न करें।",
      formEyebrow: "स्मार्ट डेस्क", formTitle: "फॉर्म चेकलिस्ट व सेवा गाइड",
      formDesc: "आने से पहले ज़रूरी कागज़ात और अनुमानित समय यहाँ देखें।",
      tabChk: "दस्तावेज़ लिस्ट", tabFees: "समय व शुल्क", tabReviews: "रिव्यू", tabFaq: "सवाल-जवाब",
      chkAeps: "कैश निकासी", chkExam: "परीक्षा / नौकरी", chkPan: "पैन कार्ड", chkSch: "छात्रवृत्ति", chkToken: "टोकन बनाएँ",
      feeCol1: "सेवा", feeCol2: "अनुमानित समय", feeCol3: "शुल्क",
      feeNote: "*सरकारी पोर्टल फीस अलग होगी। सटीक शुल्क दुकान या व्हाट्सएप पर पूछें।",
      revBtn: "Google पर रेटिंग दें",
      cntEyebrow: "पता व संपर्क", cntTitle: "JP Multi Shop पर आएँ",
      cntAddr: "पता", cntHours: "समय", cntPhone: "कॉल व व्हाट्सएप",
      btnDirections: "Google Maps", btnCall: "कॉल करें",
      reqTitle: "त्वरित पूछताछ / बुकिंग", reqSub: "सीधे व्हाट्सएप पर भेजें या प्रिंट करने योग्य टोकन स्लिप (JP-XXXX) बनाएँ।",
      lblName: "आपका नाम", lblPhone: "मोबाइल (वैकल्पिक)", lblService: "सेवा", lblDetails: "मैसेज / साइज़ / लिस्ट",
      btnSendWa: "व्हाट्सएप भेजें", btnCreateToken: "टोकन बनाएँ",
      cartTitle: "ऑर्डर कार्ट", cartSub: "लिस्ट बनाकर टोकन या व्हाट्सएप ऑर्डर भेजें",
      cartEmpty: "आपका कार्ट खाली है। कॉपी, चप्पल या जूते जोड़ें!",
      cartNoteLabel: "साइज़ / रंग / नोट", cartTotal: "अनुमानित कुल*",
      cartTokenBtn: "टोकन रसीद बनाएँ", cartWaBtn: "व्हाट्सएप ऑर्डर भेजें", cartClear: "खाली करें",
      tokSlipTitle: "JP Multi Shop टोकन स्लिप", tokWa: "व्हाट्सएप पर भेजें", tokPrint: "प्रिंट / PDF सेव",
      myTokTitle: "मेरे सेव टोकन", noTokens: "अभी कोई टोकन सेव नहीं है। ऑर्डर या विज़िट बुक करके JP-XXXX स्लिप बनाएँ।",
      mCall: "कॉल", mPay: "पे", mCart: "कार्ट"
    }
  };

  const CHECKLISTS = {
    aeps: {
      titleEn: "Cash Withdrawal (AEPS / Card)", titleHi: "कैश निकासी (AEPS / कार्ड)", service: "Cash Withdrawal",
      itemsEn: ["Aadhaar card or Aadhaar number linked with bank", "Bank name", "OR ATM / Debit card with PIN", "Phone number for SMS"],
      itemsHi: ["बैंक से लिंक आधार कार्ड या नंबर", "बैंक का नाम", "या ATM / डेबिट कार्ड", "SMS के लिए मोबाइल नंबर"],
      tipEn: "Security: Never share your OTP or ATM PIN on phone or WhatsApp.",
      tipHi: "सुरक्षा: फोन या व्हाट्सएप पर कभी OTP या ATM पिन न बताएँ।"
    },
    exam: {
      titleEn: "Govt Job / Exam Form", titleHi: "सरकारी नौकरी / परीक्षा फॉर्म", service: "Online Form Fill-Up",
      itemsEn: ["Passport photo & signature copy", "10th/12th/Graduation marksheets", "Valid ID (Aadhaar / Voter / PAN)", "Caste/domicile proof & mobile/email"],
      itemsHi: ["पासपोर्ट फोटो व हस्ताक्षर कॉपी", "10वीं/12वीं/ग्रेजुएशन मार्कशीट", "पहचान पत्र (आधार / वोटर / पैन)", "जाति/निवास प्रमाण पत्र व मोबाइल/ईमेल"],
      tipEn: "Visit 2–3 days before the deadline to avoid slow server errors.",
      tipHi: "अंतिम तिथि से 2–3 दिन पहले आएँ ताकि सर्वर की दिक्कत न हो।"
    },
    pan: {
      titleEn: "PAN Card (New / Correction)", titleHi: "पैन कार्ड (नया / सुधार)", service: "Online Form Fill-Up",
      itemsEn: ["Aadhaar card linked with active mobile", "Two recent passport photos", "Correction proof (if updating)", "Old PAN copy (for correction/reprint)"],
      itemsHi: ["चालू मोबाइल से लिंक आधार", "दो ताज़ा पासपोर्ट फोटो", "सुधार प्रमाण पत्र (यदि लागू हो)", "पुराने पैन की कॉपी (यदि सुधार हो)"],
      tipEn: "Bring the Aadhaar-linked mobile for instant OTP verification.",
      tipHi: "तुरंत OTP सत्यापन के लिए आधार-लिंक मोबाइल साथ लाएँ।"
    },
    scholarship: {
      titleEn: "Scholarship & Admission", titleHi: "छात्रवृत्ति व एडमिशन", service: "Online Form Fill-Up",
      itemsEn: ["Previous marksheet & fee receipt", "Income, caste & residence certificates", "Student bank passbook (A/C & IFSC)", "Aadhaar, photo & mobile"],
      itemsHi: ["पिछली मार्कशीट व फीस रसीद", "आय, जाति व निवास प्रमाण पत्र", "बैंक पासबुक (खाता नं. व IFSC)", "आधार, फोटो व मोबाइल"],
      tipEn: "Double-check name spelling against Aadhaar and bank passbook.",
      tipHi: "नाम की स्पेलिंग आधार और पासबुक से मिलाकर जाँचें।"
    }
  };

  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k; }
  function waUrl(msg) { return `https://wa.me/${(cfg.whatsappNumber || "").replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`; }

  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2500);
  }

  // ---------- Theme (Light / Dark) ----------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", theme);
    const moon = document.getElementById("themeIconMoon");
    const sun = document.getElementById("themeIconSun");
    if (moon && sun) {
      moon.hidden = theme === "dark";
      sun.hidden = theme !== "dark";
    }
  }
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    localStorage.setItem("jpTheme", theme);
    applyTheme();
    toast(theme === "dark" ? "Dark mode on" : "Light mode on");
  });

  // ---------- Init Static Config ----------
  document.querySelectorAll("[data-config]").forEach((el) => {
    const k = el.getAttribute("data-config");
    if (cfg[k]) el.textContent = cfg[k];
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("directionsBtn").href = cfg.mapsUrl;
  document.getElementById("rateGoogleBtn").href = cfg.reviewUrl || cfg.mapsUrl;
  const greet = waUrl(`Hello ${cfg.shopName}, I would like to ask about your shop services.`);
  ["contactWaBtn", "mobileWaBtn", "askQrWaBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = greet;
  });

  // Announcement bar
  const annBar = document.getElementById("announcementBar");
  if (annBar && cfg.showAnnouncement && sessionStorage.getItem("jpHideTicker") !== "1") annBar.hidden = false;
  document.getElementById("closeAnnouncement")?.addEventListener("click", () => {
    annBar.hidden = true;
    sessionStorage.setItem("jpHideTicker", "1");
  });

  function updateOpenStatus() {
    const pill = document.getElementById("openStatusPill");
    const text = document.getElementById("openStatusText");
    const hrsEl = document.getElementById("hoursText");
    const hr = new Date().getHours();
    const isOpen = hr >= cfg.openHour && hr < cfg.closeHour;
    const hLabel = lang === "hi" ? cfg.hoursDisplayHi : cfg.hoursDisplayEn;
    pill?.classList.toggle("is-closed", !isOpen);
    if (text) text.textContent = `${lang === "hi" ? (isOpen ? "अभी खुला है" : "अभी बंद है") : isOpen ? "Open Now" : "Closed Now"} · ${hLabel}`;
    if (hrsEl) hrsEl.textContent = hLabel;
  }

  // ---------- Apply Language ----------
  function applyLang() {
    document.documentElement.lang = lang;
    document.getElementById("langToggle").textContent = lang === "en" ? "हिंदी" : "EN";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      const val = t(k);
      if (k === "heroTitle") el.innerHTML = val.replace(/\n/g, "<br />");
      else el.textContent = val;
    });
    document.getElementById("announcementText").textContent = lang === "hi" ? cfg.announcementHi : cfg.announcementEn;
    document.getElementById("heroQuickSearch").placeholder = t("searchPlaceholder");
    document.getElementById("globalSearchInput").placeholder = t("searchPlaceholder");
    updateOpenStatus();
    renderProducts();
    renderServices();
    renderOperators();
    renderPacks();
    renderChecklist(activeChecklistKey);
    renderFees();
    renderReviews();
    renderFaqs();
    renderCart();
    updateTokenBadge();
  }
  document.getElementById("langToggle")?.addEventListener("click", () => {
    lang = lang === "en" ? "hi" : "en";
    localStorage.setItem("jpLang", lang);
    applyLang();
    toast(lang === "hi" ? "हिंदी चालू" : "English enabled");
  });

  // Mobile Menu
  const menuBtn = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  menuBtn?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("is-open")));

  // ---------- Catalog ----------
  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    const items = (cfg.products || []).filter((p) => activeCategory === "all" || p.category === activeCategory);
    grid.innerHTML = items.map((p) => {
      const nm = lang === "hi" ? p.nameHi : p.nameEn;
      const desc = lang === "hi" ? p.descHi : p.descEn;
      const unit = lang === "hi" ? p.unitHi : p.unitEn;
      const badge = lang === "hi" ? p.badgeHi : p.badgeEn;
      const cLbl = p.category === "stationery" ? t("fStat") : p.category === "slippers" ? t("fSlip") : t("fShoe");
      const accent = p.accent || "blue";
      return `
      <article class="product-card">
        <div class="prod-top">
          <span class="prod-cat">${cLbl}</span>
          <span class="tag-pill tag-${accent}">${badge}</span>
        </div>
        <h3>${nm}</h3>
        <p>${desc}</p>
        <div class="prod-foot">
          <div class="prod-price"><strong>₹${p.price}</strong> <small>/ ${unit}</small></div>
          <button type="button" class="btn btn-black btn-sm" data-add="${p.id}">${t("addToCart")}</button>
        </div>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => addToCart(b.getAttribute("data-add"))));
  }

  function setCat(cat) {
    activeCategory = cat;
    document.querySelectorAll("[data-cat]").forEach((c) => {
      const a = c.getAttribute("data-cat") === cat;
      c.classList.toggle("is-active", a);
      c.setAttribute("aria-selected", String(a));
    });
    renderProducts();
  }
  document.querySelectorAll("[data-cat]").forEach((c) => c.addEventListener("click", () => setCat(c.getAttribute("data-cat"))));
  document.querySelectorAll("[data-jump-cat]").forEach((el) => el.addEventListener("click", () => setCat(el.getAttribute("data-jump-cat"))));

  // ---------- Services ----------
  function renderServices() {
    const grid = document.getElementById("servicesGrid");
    grid.innerHTML = (cfg.services || []).map((s) => {
      const tag = lang === "hi" ? s.tagHi : s.tagEn;
      const title = lang === "hi" ? s.titleHi : s.titleEn;
      const desc = lang === "hi" ? s.descHi : s.descEn;
      const pts = (lang === "hi" ? s.pointsHi : s.pointsEn).map((x) => `<li>${x}</li>`).join("");
      return `
      <article class="service-card border-${s.color}">
        <span class="tag-pill tag-${s.color}" style="align-self:flex-start">${tag}</span>
        <h3>${title}</h3>
        <p>${desc}</p>
        <ul class="svc-points">${pts}</ul>
        <button type="button" class="svc-action" data-book-svc="${s.titleEn}">${t("bookSvc")}</button>
      </article>`;
    }).join("");
    grid.querySelectorAll("[data-book-svc]").forEach((b) => {
      b.addEventListener("click", () => {
        const svc = b.getAttribute("data-book-svc");
        const sel = document.getElementById("serviceType");
        const msg = document.getElementById("custMessage");
        if (sel) {
          const m = Array.from(sel.options).find((o) => o.value.toLowerCase().includes(svc.toLowerCase().split(" ")[0]));
          if (m) sel.value = m.value;
        }
        if (msg) msg.value = `Hi, I want to check availability for ${svc}.`;
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // ---------- Recharge Hub with Operator Logos & 2-Step UPI Flow ----------
  const rechNum = document.getElementById("rechNumber");
  const rechAmt = document.getElementById("rechAmount");
  const rechUtr = document.getElementById("rechUtr");
  function renderOperators() {
    const wrap = document.getElementById("operatorTabs");
    wrap.innerHTML = Object.keys(cfg.rechargeOperators || {}).map((op) =>
      `<button type="button" class="op-logo-card ${op === activeOperator ? "is-active" : ""}" data-op="${op}" role="tab" aria-selected="${op === activeOperator}">
        ${OP_LOGOS[op] || ""}
        <span>${op}</span>
      </button>`
    ).join("");
    wrap.querySelectorAll("[data-op]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeOperator = btn.getAttribute("data-op");
        const first = cfg.rechargeOperators[activeOperator]?.packs?.[0];
        if (first) rechAmt.value = first.amount;
        renderOperators(); renderPacks();
      });
    });
  }
  function renderPacks() {
    const data = cfg.rechargeOperators?.[activeOperator];
    if (!data) return;
    document.getElementById("rechNumberLabel").textContent = data.type === "dth" ? t("rechNumDth") : t("rechNumMobile");
    document.getElementById("rechSumOpVal").textContent = activeOperator;
    document.getElementById("rechSumAmtVal").textContent = `₹${rechAmt.value || 0}`;
    const badge = document.getElementById("rechSelectedBadge");
    if (badge) badge.textContent = activeOperator;
    const cur = Number(rechAmt.value || 0);
    const grid = document.getElementById("packGrid");
    grid.innerHTML = data.packs.map((pk) =>
      `<button type="button" class="pack-card ${cur === pk.amount ? "is-active" : ""}" data-pk="${pk.amount}">
        <strong>₹${pk.amount}</strong><span>${lang === "hi" ? pk.labelHi : pk.labelEn}</span>
      </button>`
    ).join("");
    grid.querySelectorAll("[data-pk]").forEach((b) => b.addEventListener("click", () => { rechAmt.value = b.getAttribute("data-pk"); renderPacks(); }));
  }
  rechAmt?.addEventListener("input", renderPacks);
  function makeRechargeOrderToken(showModal) {
    const n = rechNum.value.trim();
    if (!n) { toast(lang === "hi" ? "नंबर या ID लिखें" : "Enter mobile number or DTH ID"); rechNum.focus(); return null; }
    const amt = Number(rechAmt.value || 0);
    const utr = (rechUtr?.value || "").trim();
    const note = utr ? `UTR/Ref: ${utr}` : "Pay via UPI, then send Order ID/UTR on WhatsApp";
    const tok = {
      id: makeTokenId(),
      type: "Recharge Order",
      items: [{ name: `${activeOperator} Recharge (${n})`, qty: 1, price: amt }],
      total: amt,
      note,
      date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    };
    activeRechargeToken = tok;
    tokens.unshift(tok);
    if (tokens.length > 20) tokens = tokens.slice(0, 20);
    saveJson("jpTokens", tokens);
    updateTokenBadge();
    if (showModal) showTokenSlip(tok);
    return tok;
  }
  // ---------- Automated Cloudflare Worker API Integration ----------
  const API_BASE = (cfg.apiBaseUrl || "").replace(/\/+$/, "");

  async function checkApiHealth() {
    const badge = document.getElementById("apiHealthBadge");
    if (!badge || !API_BASE) return;
    try {
      const res = await fetch(`${API_BASE}/api/health`);
      const data = await res.json();
      if (data.mode === "automated") {
        badge.textContent = "Auto Recharge LIVE";
        badge.className = "tag-pill tag-green";
      } else if (data.mode === "payment_only") {
        badge.textContent = "Gateway Ready";
        badge.className = "tag-pill tag-blue";
      } else {
        badge.textContent = "API Live · Add Keys";
        badge.className = "tag-pill tag-blue";
      }
    } catch {
      badge.textContent = "Offline Fallback";
      badge.className = "tag-pill tag-red";
    }
  }

  function renderOrderStatus(order, targetEl) {
    if (!targetEl) return;
    const stClass = `st-${String(order.status || "PENDING").toLowerCase()}`;
    targetEl.hidden = false;
    targetEl.innerHTML = `
      <strong>${order.orderId}</strong>
      <span class="trk-status ${stClass}">${order.status}</span><br/>
      <span>${order.operator} · ${order.numberMasked} · <strong>₹${order.amountInr}</strong></span>
      ${order.providerRef ? `<br/><small>Provider Ref: <strong>${order.providerRef}</strong></small>` : ""}
      ${order.errorMessage ? `<br/><small style="color:var(--red)">${order.errorMessage}</small>` : ""}
    `;
  }

  async function lookupOrder(orderId) {
    const resEl = document.getElementById("trackOrderResult");
    const clean = (orderId || "").trim().toUpperCase();
    if (!clean || !API_BASE) { toast("Enter a valid Order ID (e.g. JP-R1A2B3C4)"); return; }
    if (resEl) { resEl.hidden = false; resEl.textContent = "Checking live status..."; }
    try {
      const res = await fetch(`${API_BASE}/api/recharge/orders/${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        if (resEl) resEl.innerHTML = `<span style="color:var(--red)">${data.error || "Order not found."}</span>`;
        return;
      }
      renderOrderStatus(data.order, resEl);
    } catch {
      if (resEl) resEl.innerHTML = `<span style="color:var(--red)">Could not reach status API.</span>`;
    }
  }

  document.getElementById("trackOrderBtn")?.addEventListener("click", () => {
    lookupOrder(document.getElementById("trackOrderInput")?.value);
  });

  function pollOrderStatus(orderId, attemptsLeft) {
    if (attemptsLeft <= 0) return;
    setTimeout(async () => {
      try {
        const res = await fetch(`${API_BASE}/api/recharge/orders/${encodeURIComponent(orderId)}`);
        const data = await res.json();
        if (data.ok && data.order) {
          renderOrderStatus(data.order, document.getElementById("trackOrderResult"));
          if (data.order.status === "SUCCESS" || data.order.status === "FAILED") {
            toast(`Order ${orderId}: ${data.order.status}`);
            return;
          }
        }
      } catch {}
      pollOrderStatus(orderId, attemptsLeft - 1);
    }, 3000);
  }

  document.getElementById("rechPayUpi")?.addEventListener("click", async () => {
    const n = rechNum.value.trim();
    const amt = Number(rechAmt.value || 0);
    if (!n) { toast(lang === "hi" ? "नंबर या ID लिखें" : "Enter mobile number or DTH ID"); rechNum.focus(); return; }

    // Try real backend order creation first
    if (API_BASE) {
      const btn = document.getElementById("rechPayUpi");
      if (btn) btn.disabled = true;
      try {
        const res = await fetch(`${API_BASE}/api/recharge/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ operator: activeOperator, number: n, amount: amt })
        });
        const data = await res.json();
        if (res.ok && data.ok) {
          const tok = {
            id: data.orderId,
            type: "Recharge Order",
            items: [{ name: `${activeOperator} Recharge (${n})`, qty: 1, price: amt }],
            total: amt,
            note: data.checkout ? "Razorpay verified payment" : "Order saved! Complete payment via UPI/WhatsApp.",
            date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
          };
          activeRechargeToken = tok;
          tokens.unshift(tok);
          if (tokens.length > 20) tokens = tokens.slice(0, 20);
          saveJson("jpTokens", tokens);
          updateTokenBadge();

          const trackInput = document.getElementById("trackOrderInput");
          if (trackInput) trackInput.value = data.orderId;
          renderOrderStatus({ ...data, operator: activeOperator, amountInr: amt }, document.getElementById("trackOrderResult"));

          // If Razorpay live keys are configured on Worker -> launch real Razorpay UPI Checkout!
          if (data.checkout && data.checkout.provider === "razorpay" && typeof window.Razorpay === "function") {
            const rzp = new window.Razorpay({
              key: data.checkout.keyId,
              amount: data.amountPaise,
              currency: "INR",
              name: cfg.shopName || "JP Multi Shop",
              description: `${activeOperator} Recharge (${data.orderId})`,
              order_id: data.checkout.razorpayOrderId,
              handler: function () {
                toast(`Payment submitted! Verifying ${data.orderId}...`);
                pollOrderStatus(data.orderId, 12);
              },
              prefill: { contact: /^[6-9]\d{9}$/.test(n) ? n : "" },
              theme: { color: "#0a0a0a" }
            });
            rzp.open();
            if (btn) btn.disabled = false;
            return;
          }

          // Otherwise seamlessly fall back to UPI section while keeping real Order ID saved in D1!
          document.getElementById("upiAmount").value = rechAmt.value;
          updateUpi();
          toast(`Order ${data.orderId} saved! Complete payment below.`);
          document.getElementById("upi").scrollIntoView({ behavior: "smooth" });
          if (btn) btn.disabled = false;
          return;
        } else {
          toast(data.error || "Could not create order");
        }
      } catch {
        toast("API unreachable — using offline token");
      } finally {
        if (btn) btn.disabled = false;
      }
    }

    const tok = makeRechargeOrderToken(false);
    if (!tok) return;
    document.getElementById("upiAmount").value = rechAmt.value;
    updateUpi();
    toast(lang === "hi" ? `ऑर्डर ${tok.id} बना! अब UPI से पे करें` : `Order ${tok.id} ready! Pay ₹${rechAmt.value} via UPI below`);
    document.getElementById("upi").scrollIntoView({ behavior: "smooth" });
  });
  document.getElementById("rechSendWa")?.addEventListener("click", () => {
    const n = rechNum.value.trim();
    if (!n) { toast(lang === "hi" ? "नंबर या ID लिखें" : "Enter mobile number or DTH ID"); rechNum.focus(); return; }
    const utr = (rechUtr?.value || "").trim();
    const ordId = activeRechargeToken ? activeRechargeToken.id : "NEW";
    const msg = [
      `Recharge Order (${ordId})`,
      `Operator: ${activeOperator}`,
      `Number/ID: ${n}`,
      `Amount: ₹${rechAmt.value}`,
      utr ? `UPI UTR/Ref: ${utr}` : `Status: Ready to pay / confirm plan`
    ].join("\n");
    window.open(waUrl(msg), "_blank", "noopener");
  });
  document.getElementById("rechTokenBtn")?.addEventListener("click", () => {
    if (activeRechargeToken) showTokenSlip(activeRechargeToken);
    else makeRechargeOrderToken(true);
  });

  // ---------- Relipay AEPS ID Application Form ----------
  function getRelipayData() {
    const name = (document.getElementById("rpName")?.value || "").trim();
    const phone = (document.getElementById("rpPhone")?.value || "").trim();
    const shop = (document.getElementById("rpShop")?.value || "").trim();
    const area = (document.getElementById("rpArea")?.value || "").trim();
    if (!name || !phone || !shop) {
      toast(lang === "hi" ? "नाम, मोबाइल और दुकान का नाम भरें" : "Enter name, mobile & shop name");
      return null;
    }
    return { name, phone, shop, area };
  }
  document.getElementById("relipayForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = getRelipayData();
    if (!d) return;
    const msg = [
      `Relipay AEPS Retailer ID Request`,
      `Name: ${d.name}`,
      `Mobile: ${d.phone}`,
      `Shop: ${d.shop}`,
      d.area ? `Area: ${d.area}` : null
    ].filter(Boolean).join("\n");
    window.open(waUrl(msg), "_blank", "noopener");
  });
  document.getElementById("rpTokenBtn")?.addEventListener("click", () => {
    const d = getRelipayData();
    if (!d) return;
    createToken("Relipay Retailer ID", [{ name: `${d.shop} — ${d.name}`, qty: 1, price: 0 }], `Mobile: ${d.phone}${d.area ? ` · ${d.area}` : ""} · Bring Aadhaar, PAN & Passbook`);
  });

  // ---------- Dynamic UPI Hub ----------
  const upiInput = document.getElementById("upiAmount");
  function buildUpiUri(amt) {
    const p = new URLSearchParams({ pa: cfg.upiId.trim(), pn: cfg.upiPayeeName || cfg.shopName, cu: "INR", tn: "JP Multi Shop" });
    if (amt > 0) p.set("am", Number(amt).toFixed(2));
    return `upi://pay?${p.toString()}`;
  }
  function updateUpi() {
    const amt = Number(upiInput?.value || 0);
    const hasId = Boolean((cfg.upiId || "").trim());
    const hasImg = Boolean((cfg.upiQrImage || "").trim());
    const idRow = document.getElementById("upiIdRow");
    const payApp = document.getElementById("payInAppBtn");
    const placeholder = document.getElementById("qrPlaceholder");
    const canvas = document.getElementById("qrCanvas");
    const img = document.getElementById("qrCustomImg");
    document.getElementById("upiConfirmWaBtn").href = waUrl(amt > 0 ? `Hi ${cfg.shopName}, I paid ₹${amt} via UPI. Sending screenshot.` : `Hi ${cfg.shopName}, sending my UPI payment screenshot.`);
    if (hasId) {
      idRow.hidden = false;
      document.getElementById("upiIdDisplay").textContent = cfg.upiId.trim();
      payApp.hidden = false;
      payApp.href = buildUpiUri(amt);
      document.getElementById("qrAmountHint").textContent = amt > 0 ? `Scan to pay ₹${amt} to ${cfg.upiPayeeName || cfg.shopName}.` : t("qrHint");
    } else { idRow.hidden = true; payApp.hidden = true; }
    if (hasImg) { placeholder.hidden = true; canvas.hidden = true; img.hidden = false; img.src = cfg.upiQrImage; }
    else if (hasId && typeof window.QRCode === "function") {
      placeholder.hidden = true; img.hidden = true; canvas.hidden = false; canvas.innerHTML = "";
      new window.QRCode(canvas, { text: buildUpiUri(amt), width: 204, height: 204, colorDark: "#0a0a0a", colorLight: "#ffffff" });
    } else { placeholder.hidden = false; canvas.hidden = true; img.hidden = true; }
  }
  upiInput?.addEventListener("input", updateUpi);
  document.querySelectorAll("[data-upi-amt]").forEach((b) => b.addEventListener("click", () => { upiInput.value = b.getAttribute("data-upi-amt"); updateUpi(); }));
  document.getElementById("copyUpiBtn")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(cfg.upiId); toast("UPI ID copied!"); } catch { toast("Copy failed"); }
  });
  window.addEventListener("load", updateUpi);

  // ---------- Smart Desk Tabs (Checklist / Fees / Reviews / FAQ) ----------
  document.querySelectorAll("[data-desk]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-desk");
      document.querySelectorAll("[data-desk]").forEach((x) => {
        const a = x === btn;
        x.classList.toggle("is-active", a);
        x.setAttribute("aria-selected", String(a));
      });
      document.querySelectorAll(".desk-panel").forEach((p) => p.hidden = p.id !== `desk-${target}`);
    });
  });

  function renderChecklist(key) {
    activeChecklistKey = key;
    const d = CHECKLISTS[key];
    document.querySelectorAll("[data-check]").forEach((x) => {
      const a = x.getAttribute("data-check") === key;
      x.classList.toggle("is-active", a);
      x.setAttribute("aria-selected", String(a));
    });
    document.getElementById("checklistTitle").textContent = lang === "hi" ? d.titleHi : d.titleEn;
    document.getElementById("checklistTip").textContent = lang === "hi" ? d.tipHi : d.tipEn;
    const ul = document.getElementById("checklistItems");
    ul.innerHTML = (lang === "hi" ? d.itemsHi : d.itemsEn).map((i) => `<li><label><input type="checkbox" /><span>${i}</span></label></li>`).join("");
    ul.querySelectorAll("input").forEach((c) => c.addEventListener("change", () => c.closest("label").classList.toggle("is-checked", c.checked)));
  }
  document.querySelectorAll("[data-check]").forEach((b) => b.addEventListener("click", () => renderChecklist(b.getAttribute("data-check"))));
  document.getElementById("checklistTokenBtn")?.addEventListener("click", () => {
    const d = CHECKLISTS[activeChecklistKey];
    createToken("Service Visit", [{ name: d.titleEn, qty: 1, price: 0 }], "Bringing required documents");
  });

  function renderFees() {
    document.getElementById("feeTableBody").innerHTML = (cfg.serviceFees || []).map((r) =>
      `<tr><td><strong>${lang === "hi" ? r.nameHi : r.nameEn}</strong></td><td>${lang === "hi" ? r.timeHi : r.timeEn}</td><td>${lang === "hi" ? r.feeHi : r.feeEn}</td></tr>`
    ).join("");
  }
  function renderReviews() {
    document.getElementById("reviewsGrid").innerHTML = (cfg.reviews || []).map((r) =>
      `<article class="review-card"><div class="stars">${"★".repeat(r.rating)}</div><p>“${lang === "hi" ? r.textHi : r.textEn}”</p><small>${r.name} · ${lang === "hi" ? r.areaHi : r.areaEn}</small></article>`
    ).join("");
  }
  function renderFaqs() {
    const wrap = document.getElementById("faqList");
    wrap.innerHTML = (cfg.faqs || []).map((f, i) =>
      `<div class="faq-item ${i === 0 ? "is-open" : ""}">
        <button type="button" class="faq-q"><span>${lang === "hi" ? f.qHi : f.qEn}</span><span class="faq-plus">+</span></button>
        <div class="faq-a">${lang === "hi" ? f.aHi : f.aEn}</div>
      </div>`
    ).join("");
    wrap.querySelectorAll(".faq-q").forEach((b) => b.addEventListener("click", () => b.closest(".faq-item").classList.toggle("is-open")));
  }

  // ---------- Cart Drawer ----------
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  function openCart() { cartDrawer.classList.add("is-open"); cartDrawer.setAttribute("aria-hidden", "false"); cartBackdrop.hidden = false; }
  function closeCart() { cartDrawer.classList.remove("is-open"); cartDrawer.setAttribute("aria-hidden", "true"); cartBackdrop.hidden = true; }
  ["cartOpenBtn", "mobileCartBtn"].forEach((id) => document.getElementById(id)?.addEventListener("click", openCart));
  document.getElementById("cartCloseBtn")?.addEventListener("click", closeCart);
  cartBackdrop?.addEventListener("click", closeCart);

  function addToCart(id) {
    const p = (cfg.products || []).find((x) => x.id === id);
    if (!p) return;
    const found = cart.find((c) => c.id === id);
    if (found) found.qty += 1; else cart.push({ id, qty: 1 });
    saveJson("jpCart", cart); renderCart();
    toast(lang === "hi" ? `जोड़ा गया: ${p.nameHi}` : `Added: ${p.nameEn}`);
  }
  function changeQty(id, d) {
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += d;
    if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
    saveJson("jpCart", cart); renderCart();
  }
  function renderCart() {
    const count = cart.reduce((s, c) => s + c.qty, 0);
    document.getElementById("cartCount").textContent = count;
    document.getElementById("mobileCartCount").textContent = count;
    const body = document.getElementById("cartBody");
    let total = 0;
    if (!cart.length) {
      body.innerHTML = `<p style="text-align:center;color:var(--ink-muted);padding:2rem 1rem">${t("cartEmpty")}</p>`;
      document.getElementById("cartTotal").textContent = "₹0";
      return;
    }
    body.innerHTML = cart.map((c) => {
      const p = (cfg.products || []).find((x) => x.id === c.id);
      if (!p) return "";
      const sub = p.price * c.qty; total += sub;
      return `<div class="cart-item">
        <div><strong>${lang === "hi" ? p.nameHi : p.nameEn}</strong><small>₹${p.price} × ${c.qty} = ₹${sub}</small></div>
        <div class="qty-box"><button type="button" data-q="${p.id}" data-d="-1">−</button><span>${c.qty}</span><button type="button" data-q="${p.id}" data-d="1">+</button></div>
      </div>`;
    }).join("");
    document.getElementById("cartTotal").textContent = `₹${total}`;
    body.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", () => changeQty(b.getAttribute("data-q"), Number(b.getAttribute("data-d")))));
  }
  document.getElementById("cartClearBtn")?.addEventListener("click", () => { cart = []; saveJson("jpCart", cart); renderCart(); });
  document.getElementById("cartCheckoutBtn")?.addEventListener("click", () => {
    if (!cart.length) { toast("Cart is empty"); return; }
    let total = 0;
    const lines = [`Hello ${cfg.shopName}, order request:`];
    cart.forEach((c, i) => {
      const p = cfg.products.find((x) => x.id === c.id);
      if (!p) return;
      total += p.price * c.qty;
      lines.push(`${i + 1}. ${p.nameEn} × ${c.qty} (est. ₹${p.price * c.qty})`);
    });
    lines.push(`Estimated Total: ₹${total}`);
    const note = document.getElementById("cartNote").value.trim();
    if (note) lines.push(`Note: ${note}`);
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  });
  document.getElementById("cartTokenBtn")?.addEventListener("click", () => {
    if (!cart.length) { toast("Add items to cart first"); return; }
    const items = cart.map((c) => {
      const p = cfg.products.find((x) => x.id === c.id);
      return { name: p.nameEn, qty: c.qty, price: p.price * c.qty };
    });
    closeCart();
    createToken("Shop Order", items, document.getElementById("cartNote").value.trim());
  });

  // ---------- Token Slip Generator & History ----------
  function makeTokenId() {
    const num = Math.floor(1000 + Math.random() * 9000);
    return `${cfg.tokenPrefix || "JP"}-${num}`;
  }
  function updateTokenBadge() {
    const badge = document.getElementById("tokenCountBadge");
    if (!badge) return;
    badge.hidden = tokens.length === 0;
    badge.textContent = String(tokens.length);
  }
  function createToken(type, items, note) {
    const total = items.reduce((s, i) => s + (i.price || 0), 0);
    const tok = {
      id: makeTokenId(),
      type,
      items,
      total,
      note: note || "",
      date: new Date().toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })
    };
    tokens.unshift(tok);
    if (tokens.length > 20) tokens = tokens.slice(0, 20);
    saveJson("jpTokens", tokens);
    updateTokenBadge();
    showTokenSlip(tok);
  }
  function showTokenSlip(tok) {
    currentToken = tok;
    const rec = document.getElementById("receiptContent");
    rec.innerHTML = `
      <div class="rec-top">
        <strong style="font-size:1.15rem">${cfg.shopName}</strong><br/>
        <small>${cfg.locationShort} · ${cfg.phoneDisplay}</small><br/>
        <span class="rec-id">${tok.id}</span>
      </div>
      <div class="rec-row"><span>Type</span><strong>${tok.type}</strong></div>
      <div class="rec-row"><span>Date</span><span>${tok.date}</span></div>
      ${tok.items.map((it) => `<div class="rec-row"><span>${it.name}${it.qty > 1 ? ` × ${it.qty}` : ""}</span><strong>${it.price > 0 ? `₹${it.price}` : "Confirm"}</strong></div>`).join("")}
      ${tok.note ? `<div class="rec-row"><span>Note</span><span>${tok.note}</span></div>` : ""}
      ${tok.total > 0 ? `<div class="rec-total"><span>Estimated Total*</span><span>₹${tok.total}</span></div>` : ""}
      <p style="font-size:0.74rem;color:#525252;margin-top:0.75rem;text-align:center">Show this Token ID at the JP Multi Shop counter.</p>
    `;
    document.getElementById("tokenModal").hidden = false;
  }
  document.getElementById("tokenCloseBtn")?.addEventListener("click", () => { document.getElementById("tokenModal").hidden = true; });
  document.getElementById("tokenPrintBtn")?.addEventListener("click", () => window.print());
  document.getElementById("tokenWaBtn")?.addEventListener("click", () => {
    if (!currentToken) return;
    const lines = [
      `JP Multi Shop Token: ${currentToken.id}`,
      `Type: ${currentToken.type}`,
      ...currentToken.items.map((i) => `- ${i.name}${i.qty > 1 ? ` × ${i.qty}` : ""}${i.price > 0 ? ` (₹${i.price})` : ""}`),
      currentToken.total > 0 ? `Est. Total: ₹${currentToken.total}` : null,
      currentToken.note ? `Note: ${currentToken.note}` : null
    ].filter(Boolean);
    window.open(waUrl(lines.join("\n")), "_blank", "noopener");
  });
  document.getElementById("heroBookTokenBtn")?.addEventListener("click", () => {
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    document.getElementById("custName").focus();
  });

  // My Saved Tokens Modal
  document.getElementById("tokensOpenBtn")?.addEventListener("click", () => {
    const list = document.getElementById("myTokensList");
    if (!tokens.length) list.innerHTML = `<p style="text-align:center;color:var(--ink-muted);padding:1.5rem">${t("noTokens")}</p>`;
    else {
      list.innerHTML = tokens.map((tk, i) => `
        <div class="tok-card">
          <div><strong>${tk.id} · ${tk.type}</strong><small>${tk.date}${tk.total > 0 ? ` · ₹${tk.total}` : ""}</small></div>
          <button type="button" class="btn btn-black btn-sm" data-open-tok="${i}">View</button>
        </div>`).join("");
      list.querySelectorAll("[data-open-tok]").forEach((b) => b.addEventListener("click", () => {
        document.getElementById("myTokensModal").hidden = true;
        showTokenSlip(tokens[Number(b.getAttribute("data-open-tok"))]);
      }));
    }
    document.getElementById("myTokensModal").hidden = false;
  });
  document.getElementById("myTokensCloseBtn")?.addEventListener("click", () => { document.getElementById("myTokensModal").hidden = true; });

  // ---------- Inquiry Form ----------
  function getInquiry() {
    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const svc = document.getElementById("serviceType").value;
    const msg = document.getElementById("custMessage").value.trim();
    const fb = document.getElementById("formFeedback");
    if (!name || !msg) { fb.textContent = lang === "hi" ? "कृपया नाम और विवरण भरें।" : "Please enter your name and details."; return null; }
    fb.textContent = "";
    return { name, phone, svc, msg };
  }
  document.getElementById("requestForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = getInquiry();
    if (!d) return;
    window.open(waUrl(`Hello ${cfg.shopName}\nName: ${d.name}${d.phone ? `\nPhone: ${d.phone}` : ""}\nService: ${d.svc}\nDetails: ${d.msg}`), "_blank", "noopener");
  });
  document.getElementById("genInquiryTokenBtn")?.addEventListener("click", () => {
    const d = getInquiry();
    if (!d) return;
    createToken(d.svc, [{ name: d.msg, qty: 1, price: 0 }], `Customer: ${d.name}${d.phone ? ` (${d.phone})` : ""}`);
  });

  // ---------- Global Smart Search (Ctrl+K) & Voice Search ----------
  const searchModal = document.getElementById("searchModal");
  const gInput = document.getElementById("globalSearchInput");
  const gResults = document.getElementById("globalSearchResults");

  function openSearch(seed) {
    searchModal.hidden = false;
    if (typeof seed === "string") gInput.value = seed;
    renderSearch(gInput.value);
    setTimeout(() => gInput.focus(), 40);
  }
  function closeSearch() { searchModal.hidden = true; }

  document.getElementById("searchOpenBtn")?.addEventListener("click", () => openSearch(""));
  document.getElementById("searchCloseBtn")?.addEventListener("click", closeSearch);
  document.getElementById("heroQuickSearch")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); openSearch(e.target.value); }
  });
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(""); }
    if (e.key === "Escape") { closeSearch(); document.getElementById("tokenModal").hidden = true; document.getElementById("myTokensModal").hidden = true; closeCart(); }
  });

  function renderSearch(qRaw) {
    const q = (qRaw || "").trim().toLowerCase();
    const hits = [];
    (cfg.products || []).forEach((p) => {
      if (!q || `${p.nameEn} ${p.nameHi} ${p.category} ${p.descEn}`.toLowerCase().includes(q)) {
        hits.push({ title: lang === "hi" ? p.nameHi : p.nameEn, sub: `₹${p.price} · ${p.category}`, badge: "Product", color: "red", action: () => { addToCart(p.id); closeSearch(); } });
      }
    });
    (cfg.services || []).forEach((s) => {
      if (!q || `${s.titleEn} ${s.titleHi} ${s.descEn}`.toLowerCase().includes(q)) {
        hits.push({ title: lang === "hi" ? s.titleHi : s.titleEn, sub: s.tagEn, badge: "Service", color: s.color, action: () => { closeSearch(); document.getElementById("services").scrollIntoView({ behavior: "smooth" }); } });
      }
    });
    Object.keys(cfg.rechargeOperators || {}).forEach((op) => {
      if (!q || `${op} recharge dth mobile bill`.toLowerCase().includes(q)) {
        hits.push({ title: `${op} Recharge`, sub: "Jump to Recharge Hub", badge: "Recharge", color: "blue", action: () => { activeOperator = op; renderOperators(); renderPacks(); closeSearch(); document.getElementById("recharge").scrollIntoView({ behavior: "smooth" }); } });
      }
    });
    if (!q || "relipay rnfi aeps id distributor retailer mini bank".includes(q)) {
      hits.push({ title: "Relipay AEPS Retailer ID", sub: "RNFI Distributor · Apply Online", badge: "Partner ID", color: "green", action: () => { closeSearch(); document.getElementById("relipay").scrollIntoView({ behavior: "smooth" }); } });
    }
    const shown = hits.slice(0, 10);
    gResults.innerHTML = shown.length
      ? shown.map((h, i) => `<button type="button" class="sr-item" data-sr="${i}"><div><strong>${h.title}</strong><small>${h.sub}</small></div><span class="tag-pill tag-${h.color}">${h.badge}</span></button>`).join("")
      : `<p style="padding:1.2rem;text-align:center;color:var(--ink-muted)">No matches found.</p>`;
    gResults.querySelectorAll("[data-sr]").forEach((b) => b.addEventListener("click", () => shown[Number(b.getAttribute("data-sr"))].action()));
  }
  gInput?.addEventListener("input", () => renderSearch(gInput.value));

  // Voice Search
  function startVoice(btn) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { toast("Voice search not supported in this browser"); return; }
    const rec = new SR();
    rec.lang = lang === "hi" ? "hi-IN" : "en-IN";
    btn.classList.add("is-listening");
    toast(lang === "hi" ? "बोलिए..." : "Listening...");
    rec.onresult = (ev) => {
      const spoken = ev.results?.[0]?.[0]?.transcript || "";
      document.getElementById("heroQuickSearch").value = spoken;
      openSearch(spoken);
    };
    rec.onend = () => btn.classList.remove("is-listening");
    rec.onerror = () => { btn.classList.remove("is-listening"); toast("Could not hear — try again"); };
    rec.start();
  }
  document.getElementById("voiceSearchBtn")?.addEventListener("click", (e) => startVoice(e.currentTarget));
  document.getElementById("modalVoiceBtn")?.addEventListener("click", (e) => startVoice(e.currentTarget));

  // ---------- Modal backdrop click close ----------
  ["searchModal", "tokenModal", "myTokensModal"].forEach((id) => {
    const m = document.getElementById(id);
    m?.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; });
  });

  // ---------- Boot ----------
  applyTheme();
  applyLang();
  updateUpi();
  checkApiHealth();
})();
