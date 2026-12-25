(function () {
  "use strict";

  const cfg = window.SHOP_CONFIG || {};
  let lang = localStorage.getItem("jpShopLang") === "hi" ? "hi" : "en";
  let activeCategory = "all";
  let searchQuery = "";
  let activeOperator = Object.keys(cfg.rechargeOperators || {})[0] || "Jio";
  let activeChecklistKey = "aeps";
  let cart = loadCart();
  let qrInstance = null;

  // ---------- Translations Dictionary ----------
  const I18N = {
    en: {
      navCatalog: "Shop",
      navRecharge: "Recharge",
      navServices: "Services",
      navPay: "Pay UPI",
      navForms: "Forms",
      navContact: "Contact",
      btnWhatsapp: "WhatsApp",
      heroTitle: "Your Complete Digital & Daily-Needs Store in Karjhousa.",
      heroLead:
        "Withdraw cash safely, shop fresh stationery, slippers & shoes, do instant mobile/DTH recharges, print documents, and get online forms filled accurately — all at one trusted counter.",
      heroBtnShop: "Browse Catalog",
      heroBtnPay: "Pay via UPI",
      heroBtnRecharge: "Recharge Now",
      stat1: "Core Services",
      stat2: "All Major Banks",
      stat3: "Cash & Digital Pay",
      stat4: "Careful Support",
      floatTop: "Order ahead on WhatsApp",
      qCash: "Cash Withdrawal",
      qCashSub: "AEPS & Mini ATM",
      qStat: "Stationery",
      qStatSub: "School & Office",
      qFoot: "Slippers & Shoes",
      qFootSub: "All Family Sizes",
      qRech: "Recharge & Bills",
      qRechSub: "Jio, Airtel, Vi, DTH",
      qForm: "Online Forms",
      qFormSub: "Exams, PAN & More",
      qPay: "UPI Payment",
      qPaySub: "Scan QR & Pay",
      catEyebrow: "Shop Online & Pick Up",
      catTitle: "Stationery, Slippers & Shoes Catalog",
      catDesc:
        "Add items to your cart and send the list straight to our WhatsApp. We'll confirm sizes, stock & final price before pickup.",
      searchPlaceholder: "Search notebook, slippers, shoes...",
      fAll: "All Items",
      fStat: "Stationery",
      fSlip: "Slippers & Sandals",
      fShoe: "Shoes",
      priceNote: "*Sample starting prices — confirm final price at shop",
      addToCart: "Add to Cart",
      noProducts: "No matching items found. Send us a WhatsApp message to ask about it!",
      rechEyebrow: "Instant Recharge Hub",
      rechTitle: "Mobile, DTH & Bill Recharge Finder",
      rechDesc:
        "Choose your operator, pick a quick plan amount (or enter your own), and send the recharge request directly on WhatsApp in seconds.",
      rechNote: "*Amounts shown are common popular packs. Confirm latest operator benefits on WhatsApp before paying.",
      rechCardTitle: "Send Recharge Request",
      rechNumMobile: "10-Digit Mobile Number",
      rechNumDth: "DTH Subscriber / Customer ID",
      rechAmtLabel: "Amount (₹)",
      rechSumOp: "Operator",
      rechSumAmt: "Amount",
      rechBtnWa: "Send on WhatsApp",
      rechBtnUpi: "Open UPI Payment",
      srvEyebrow: "Digital & Everyday Services",
      srvTitle: "Banking, Printing & Online Help",
      srvDesc: "Reliable neighborhood services so you don't have to travel far or wait in long bank queues.",
      s1Tag: "Banking",
      s1Title: "Cash Withdrawal (AEPS & Card)",
      s1Desc: "Instant cash withdrawal using Aadhaar fingerprint (AEPS) or debit/ATM card with receipt support.",
      s1b1: "All major Indian banks supported",
      s1b2: "Balance check & mini statement",
      s1b3: "Safe face-to-face counter service",
      s2Tag: "Transfers",
      s2Title: "Money Transfer & Bill Pay",
      s2Desc: "Quick domestic money transfer assistance, electricity bills, FASTag recharge & gas booking help.",
      s2b1: "Electricity & water bill payments",
      s2b2: "FASTag & broadband recharge",
      s2b3: "Instant confirmation receipt",
      s3Tag: "Online Forms",
      s3Title: "Exam, Job & PAN Forms",
      s3Desc: "Accurate form submission with proper photo/signature resizing and full review before final submit.",
      s3b1: "SSC, Railway, Police & govt job forms",
      s3b2: "PAN card new & corrections",
      s3b3: "Scholarship & college admissions",
      s4Tag: "Print & Docs",
      s4Title: "Print, Xerox & Lamination",
      s4Desc: "Send PDFs or photos on WhatsApp for crisp B&W/color printouts, photocopies, scanning & lamination.",
      s4b1: "WhatsApp-to-Print convenience",
      s4b2: "ID & document lamination",
      s4b3: "Resume typing & certificate print",
      s5Tag: "Footwear",
      s5Title: "Slippers, Sandals & Shoes",
      s5Desc: "Comfortable daily-wear slippers, waterproof slides, school shoes & sports shoes for men, women & kids.",
      s5b1: "Budget-friendly everyday durability",
      s5b2: "Easy in-shop size fitting",
      s5b3: "Reserve your size on WhatsApp",
      s6Tag: "Travel & Photos",
      s6Title: "Ticket Help & Photo Services",
      s6Desc: "Ask at the counter for passport-size photo formatting, digital uploads, and online ticket booking help.",
      s6b1: "Form-ready photo & signature crop",
      s6b2: "Document PDF compression",
      s6b3: "Travel & booking assistance",
      sAsk: "Ask Availability →",
      sBrowse: "Browse Catalog →",
      upiEyebrow: "Fast & Secure Payments",
      upiTitle: "Pay via UPI — Scan QR or Tap to Pay",
      upiDesc: "Pay for recharges, stationery orders, slippers & shoes, or form fill-up fees quickly using GPay, PhonePe, Paytm, or BHIM UPI.",
      upiAmtLabel: "Optional Amount to Pay (₹)",
      upiCopy: "Copy ID",
      upiOpenApp: "Pay in UPI App",
      upiSendShot: "Send Payment Screenshot on WhatsApp",
      upiVerified: "Direct UPI Payment",
      qrPendingTitle: "QR Ready to Activate",
      qrPendingDesc: "Owner: add your real UPI ID (or QR image) in config.js to turn on live scanning.",
      qrAskWa: "Ask QR on WhatsApp",
      qrHint: "Never share your UPI PIN or OTP with anyone.",
      formEyebrow: "Save a Second Trip",
      formTitle: "Form Fill-Up Guide & Document Checklist",
      formDesc: "Pick your service to tick off required documents before visiting, and check typical processing times.",
      chkAeps: "Cash Withdrawal",
      chkExam: "Exam / Job",
      chkPan: "PAN Card",
      chkSch: "Scholarship",
      chkBtn: "Confirm on WhatsApp",
      feeTitle: "Typical Service Time & Fee Guide",
      feeCol1: "Service",
      feeCol2: "Time",
      feeCol3: "Charge",
      feeNote: "*Official government portal fees are separate. Call or WhatsApp to confirm exact charges.",
      galEyebrow: "Inside JP Multi Shop",
      galTitle: "One Counter, Every Everyday Need",
      gal1: "Cash, Online Forms & Recharge",
      gal2: "Slippers, Sandals & Shoes",
      gal3: "School & Office Stationery",
      revEyebrow: "Community Trust",
      revTitle: "What Local Customers Say",
      revDesc: "Visited JP Multi Shop recently? Your feedback helps neighbors find trusted local service.",
      revBtn: "Rate Us on Google ★",
      faqEyebrow: "Quick Answers",
      faqTitle: "Frequently Asked Questions",
      cntEyebrow: "Visit or Contact Us",
      cntTitle: "Find JP Multi Shop",
      cntAddrLabel: "Address",
      cntHoursLabel: "Opening Hours",
      cntPhoneLabel: "Phone & WhatsApp",
      btnDirections: "Open Google Maps",
      btnCall: "Call Now",
      reqTitle: "Send a Quick Message",
      reqSub: "Ask about cash availability, shoe size, recharge plan, or form deadline — straight to WhatsApp.",
      lblName: "Your Name",
      lblPhone: "Phone (optional)",
      lblService: "Service Needed",
      lblDetails: "Details / Items / Size",
      btnSendWa: "Send on WhatsApp",
      btnCopy: "Copy",
      footerTag: "Karjhousa, Banka, Bihar • +91 72776 64545",
      cartTitle: "Your Order List",
      cartSub: "Send directly to JP Multi Shop on WhatsApp",
      cartEmpty: "Your cart is empty. Add notebooks, slippers, or shoes from the catalog!",
      cartNoteLabel: "Note (shoe size, color, pickup time)",
      cartTotal: "Estimated Total*",
      cartSendBtn: "Send Order on WhatsApp",
      cartClear: "Clear Cart",
      mCall: "Call",
      mPay: "Pay UPI",
      mCart: "Cart"
    },
    hi: {
      navCatalog: "सामान",
      navRecharge: "रिचार्ज",
      navServices: "सेवाएँ",
      navPay: "UPI भुगतान",
      navForms: "फॉर्म",
      navContact: "संपर्क",
      btnWhatsapp: "व्हाट्सएप",
      heroTitle: "करझौसा में आपकी डिजिटल और रोज़मर्रा की हर ज़रूरत की एकमात्र दुकान।",
      heroLead:
        "सुरक्षित कैश निकासी, स्कूल स्टेशनरी, चप्पल-जूते, तुरंत मोबाइल/DTH रिचार्ज, प्रिंट/ज़ेरॉक्स और सही-सही ऑनलाइन फॉर्म भरने की सुविधा — एक ही भरोसेमंद काउंटर पर।",
      heroBtnShop: "सामान देखें",
      heroBtnPay: "UPI से भुगतान करें",
      heroBtnRecharge: "रिचार्ज करें",
      stat1: "मुख्य सेवाएँ",
      stat2: "सभी बड़े बैंक",
      stat3: "कैश और UPI",
      stat4: "सावधानी से काम",
      floatTop: "व्हाट्सएप पर पहले ऑर्डर करें",
      qCash: "कैश निकासी",
      qCashSub: "AEPS और मिनी ATM",
      qStat: "स्टेशनरी",
      qStatSub: "स्कूल और ऑफिस",
      qFoot: "चप्पल और जूते",
      qFootSub: "सभी साइज़ उपलब्ध",
      qRech: "रिचार्ज और बिल",
      qRechSub: "Jio, Airtel, Vi, DTH",
      qForm: "ऑनलाइन फॉर्म",
      qFormSub: "परीक्षा, पैन व अन्य",
      qPay: "UPI भुगतान",
      qPaySub: "QR स्कैन करें",
      catEyebrow: "ऑनलाइन चुनें और दुकान से लें",
      catTitle: "स्टेशनरी, चप्पल और जूते कैटलॉग",
      catDesc:
        "सामान कार्ट में जोड़ें और लिस्ट सीधे हमारे व्हाट्सएप पर भेजें। हम साइज़, स्टॉक और सही कीमत पहले ही कन्फर्म कर देंगे।",
      searchPlaceholder: "कॉपी, चप्पल, जूते खोजें...",
      fAll: "सभी सामान",
      fStat: "स्टेशनरी",
      fSlip: "चप्पल और सैंडल",
      fShoe: "जूते",
      priceNote: "*अनुमानित शुरुआती कीमत — अंतिम कीमत दुकान पर कन्फर्म करें",
      addToCart: "कार्ट में जोड़ें",
      noProducts: "कोई सामान नहीं मिला। पूछने के लिए व्हाट्सएप पर मैसेज करें!",
      rechEyebrow: "तुरंत रिचार्ज केंद्र",
      rechTitle: "मोबाइल, DTH और बिल रिचार्ज",
      rechDesc:
        "ऑपरेटर चुनें, प्लान की राशि चुनें (या खुद लिखें), और सेकंड में व्हाट्सएप पर रिचार्ज रिक्वेस्ट भेजें।",
      rechNote: "*यह लोकप्रिय प्लान की राशि है। भुगतान से पहले लेटेस्ट ऑफर व्हाट्सएप पर कन्फर्म करें।",
      rechCardTitle: "रिचार्ज रिक्वेस्ट भेजें",
      rechNumMobile: "10 अंकों का मोबाइल नंबर",
      rechNumDth: "DTH सब्सक्राइबर / कस्टमर ID",
      rechAmtLabel: "राशि (₹)",
      rechSumOp: "ऑपरेटर",
      rechSumAmt: "राशि",
      rechBtnWa: "व्हाट्सएप पर भेजें",
      rechBtnUpi: "UPI भुगतान खोलें",
      srvEyebrow: "डिजिटल और दैनिक सेवाएँ",
      srvTitle: "बैंकिंग, प्रिंटिंग और ऑनलाइन मदद",
      srvDesc: "आपके अपने क्षेत्र में भरोसेमंद सेवा — अब लंबी बैंक लाइन या दूर जाने की ज़रूरत नहीं।",
      s1Tag: "बैंकिंग",
      s1Title: "कैश निकासी (AEPS और कार्ड)",
      s1Desc: "आधार फिंगरप्रिंट (AEPS) या ATM/डेबिट कार्ड से तुरंत सुरक्षित कैश निकासी।",
      s1b1: "सभी प्रमुख भारतीय बैंक समर्थित",
      s1b2: "बैलेंस चेक और मिनी स्टेटमेंट",
      s1b3: "काउंटर पर आपके सामने सुरक्षित लेनदेन",
      s2Tag: "ट्रांसफर",
      s2Title: "मनी ट्रांसफर और बिल भुगतान",
      s2Desc: "तुरंत मनी ट्रांसफर, बिजली बिल, FASTag रिचार्ज और गैस बुकिंग में सहायता।",
      s2b1: "बिजली व पानी बिल भुगतान",
      s2b2: "FASTag और ब्रॉडबैंड रिचार्ज",
      s2b3: "तुरंत रसीद और कन्फर्मेशन",
      s3Tag: "ऑनलाइन फॉर्म",
      s3Title: "परीक्षा, नौकरी और PAN फॉर्म",
      s3Desc: "फोटो/हस्ताक्षर साइजिंग और पूरी जाँच के बाद सही-सही ऑनलाइन आवेदन।",
      s3b1: "SSC, रेलवे, पुलिस व सरकारी फॉर्म",
      s3b2: "नया पैन कार्ड व सुधार",
      s3b3: "छात्रवृत्ति व कॉलेज एडमिशन",
      s4Tag: "प्रिंट और डॉक्स",
      s4Title: "प्रिंट, ज़ेरॉक्स और लैमिनेशन",
      s4Desc: "व्हाट्सएप पर PDF या फोटो भेजें और साफ़ ब्लैक/कलर प्रिंट व लैमिनेशन पाएँ।",
      s4b1: "व्हाट्सएप से तुरंत प्रिंटआउट",
      s4b2: "ID और दस्तावेज़ लैमिनेशन",
      s4b3: "रिज़्यूमे टाइपिंग व सर्टिफिकेट प्रिंट",
      s5Tag: "फुटवियर",
      s5Title: "चप्पल, सैंडल और जूते",
      s5Desc: "पुरुष, महिला व बच्चों के लिए टिकाऊ चप्पल, स्लाइड्स, स्कूल शूज़ और स्पोर्ट्स शूज़।",
      s5b1: "सही दाम में मज़बूत क्वालिटी",
      s5b2: "दुकान पर आसान साइज़ ट्रायल",
      s5b3: "व्हाट्सएप पर अपना साइज़ रोकवाएँ",
      s6Tag: "टिकट व फोटो",
      s6Title: "टिकट मदद और फोटो सेवा",
      s6Desc: "पासपोर्ट फोटो फॉर्मेटिंग, ऑनलाइन डॉक्यूमेंट अपलोड और टिकट बुकिंग सहायता।",
      s6b1: "फॉर्म के लिए सही फोटो व साइन क्रॉप",
      s6b2: "PDF साइज कम करना",
      s6b3: "टिकट बुकिंग में सहायता",
      sAsk: "उपलब्धता पूछें →",
      sBrowse: "कैटलॉग देखें →",
      upiEyebrow: "तेज़ और सुरक्षित भुगतान",
      upiTitle: "UPI से भुगतान करें — QR स्कैन करें",
      upiDesc: "रिचार्ज, स्टेशनरी, चप्पल-जूते या फॉर्म फीस का भुगतान GPay, PhonePe, Paytm या BHIM से आसानी से करें।",
      upiAmtLabel: "भुगतान राशि (₹) (वैकल्पिक)",
      upiCopy: "ID कॉपी करें",
      upiOpenApp: "UPI ऐप में खोलें",
      upiSendShot: "व्हाट्सएप पर स्क्रीनशॉट भेजें",
      upiVerified: "सीधा UPI भुगतान",
      qrPendingTitle: "QR सक्रिय होने के लिए तैयार",
      qrPendingDesc: "मालिक के लिए: लाइव QR चालू करने के लिए config.js में अपनी असली UPI ID डालें।",
      qrAskWa: "व्हाट्सएप पर QR माँगें",
      qrHint: "अपना UPI पिन या OTP किसी के साथ शेयर न करें।",
      formEyebrow: "दूसरा चक्कर बचाएँ",
      formTitle: "फॉर्म गाइड और दस्तावेज़ चेकलिस्ट",
      formDesc: "आने से पहले ज़रूरी कागज़ात टिक करके चेक कर लें और अनुमानित समय देखें।",
      chkAeps: "कैश निकासी",
      chkExam: "परीक्षा / नौकरी",
      chkPan: "पैन कार्ड",
      chkSch: "छात्रवृत्ति",
      chkBtn: "व्हाट्सएप पर कन्फर्म करें",
      feeTitle: "अनुमानित समय और शुल्क गाइड",
      feeCol1: "सेवा",
      feeCol2: "समय",
      feeCol3: "शुल्क",
      feeNote: "*सरकारी पोर्टल की फीस अलग से होगी। सटीक शुल्क व्हाट्सएप पर पूछें।",
      galEyebrow: "JP Multi Shop की झलक",
      galTitle: "एक काउंटर, हर रोज़ की ज़रूरत",
      gal1: "कैश, ऑनलाइन फॉर्म और रिचार्ज",
      gal2: "चप्पल, सैंडल और जूते",
      gal3: "स्कूल और ऑफिस स्टेशनरी",
      revEyebrow: "ग्राहकों का भरोसा",
      revTitle: "हमारे ग्राहक क्या कहते हैं",
      revDesc: "हाल ही में JP Multi Shop आए थे? आपका रिव्यू दूसरों की मदद करता है।",
      revBtn: "Google पर रेटिंग दें ★",
      faqEyebrow: "त्वरित उत्तर",
      faqTitle: "अक्सर पूछे जाने वाले सवाल",
      cntEyebrow: "पता और संपर्क",
      cntTitle: "JP Multi Shop पर आएँ",
      cntAddrLabel: "पता",
      cntHoursLabel: "खुलने का समय",
      cntPhoneLabel: "फोन और व्हाट्सएप",
      btnDirections: "Google Maps खोलें",
      btnCall: "कॉल करें",
      reqTitle: "त्वरित मैसेज भेजें",
      reqSub: "कैश उपलब्धता, जूते का साइज़, रिचार्ज या फॉर्म की जानकारी सीधे व्हाट्सएप पर पूछें।",
      lblName: "आपका नाम",
      lblPhone: "मोबाइल नंबर (वैकल्पिक)",
      lblService: "सेवा चुनें",
      lblDetails: "विवरण / सामान / साइज़",
      btnSendWa: "व्हाट्सएप पर भेजें",
      btnCopy: "कॉपी",
      footerTag: "करझौसा, बांका, बिहार • +91 72776 64545",
      cartTitle: "आपकी ऑर्डर लिस्ट",
      cartSub: "सीधे JP Multi Shop के व्हाट्सएप पर भेजें",
      cartEmpty: "आपका कार्ट खाली है। कैटलॉग से कॉपी, चप्पल या जूते जोड़ें!",
      cartNoteLabel: "नोट (साइज़, रंग, आने का समय)",
      cartTotal: "अनुमानित कुल*",
      cartSendBtn: "व्हाट्सएप पर ऑर्डर भेजें",
      cartClear: "कार्ट खाली करें",
      mCall: "कॉल",
      mPay: "UPI पे",
      mCart: "कार्ट"
    }
  };

  const CHECKLISTS = {
    aeps: {
      titleEn: "Cash Withdrawal (AEPS / Card)",
      titleHi: "कैश निकासी (AEPS / कार्ड)",
      service: "Cash Withdrawal",
      itemsEn: [
        "Aadhaar card or Aadhaar number linked with your bank account",
        "Bank name you want to withdraw from",
        "OR ATM / Debit card with PIN for Mini ATM withdrawal",
        "Mobile number for confirmation"
      ],
      itemsHi: [
        "बैंक से लिंक आधार कार्ड या आधार नंबर",
        "जिस बैंक से पैसे निकालने हैं उसका नाम",
        "या मिनी ATM के लिए डेबिट/ATM कार्ड",
        "जानकारी के लिए मोबाइल नंबर"
      ],
      tipEn: "Tip: Never share your OTP or ATM PIN on phone or WhatsApp.",
      tipHi: "सलाह: फोन या व्हाट्सएप पर कभी भी अपना OTP या ATM पिन न बताएँ।"
    },
    exam: {
      titleEn: "Govt Job / Exam Form",
      titleHi: "सरकारी नौकरी / परीक्षा फॉर्म",
      service: "Online Form Fill-Up",
      itemsEn: [
        "Recent passport-size photo & signature copy",
        "10th, 12th or graduation marksheets & roll numbers",
        "Valid ID proof (Aadhaar / Voter ID / PAN)",
        "Caste/domicile certificate (if applicable) & active mobile/email"
      ],
      itemsHi: [
        "ताज़ा पासपोर्ट फोटो और हस्ताक्षर की कॉपी",
        "10वीं, 12वीं या ग्रेजुएशन मार्कशीट और रोल नंबर",
        "पहचान पत्र (आधार / वोटर ID / पैन)",
        "जाति/निवास प्रमाण पत्र (यदि लागू हो) व चालू मोबाइल/ईमेल"
      ],
      tipEn: "Tip: Visit 2–3 days before the deadline to avoid slow portal servers.",
      tipHi: "सलाह: अंतिम तिथि से 2–3 दिन पहले आएँ ताकि सर्वर की दिक्कत न हो।"
    },
    pan: {
      titleEn: "PAN Card (New / Correction)",
      titleHi: "पैन कार्ड (नया / सुधार)",
      service: "Online Form Fill-Up",
      itemsEn: [
        "Aadhaar card with mobile number linked",
        "Two recent passport-size photographs",
        "Proof for name/DOB correction (if updating)",
        "Old PAN card copy (for correction/reprint)"
      ],
      itemsHi: [
        "मोबाइल नंबर से लिंक आधार कार्ड",
        "दो ताज़ा पासपोर्ट साइज़ फोटो",
        "नाम/जन्मतिथि सुधार के लिए प्रमाण पत्र (यदि लागू हो)",
        "पुराने पैन कार्ड की कॉपी (सुधार/रीप्रिंट के लिए)"
      ],
      tipEn: "Tip: Bring the Aadhaar-linked phone for quick OTP verification.",
      tipHi: "सलाह: तुरंत OTP के लिए आधार से लिंक मोबाइल साथ लाएँ।"
    },
    scholarship: {
      titleEn: "Scholarship & College Admission",
      titleHi: "छात्रवृत्ति और कॉलेज एडमिशन",
      service: "Online Form Fill-Up",
      itemsEn: [
        "Previous exam marksheet & admission fee receipt",
        "Income, caste & residence certificates",
        "Student bank passbook (Account No. & IFSC)",
        "Aadhaar card, photo & linked mobile number"
      ],
      itemsHi: [
        "पिछली परीक्षा की मार्कशीट और एडमिशन रसीद",
        "आय, जाति और निवास प्रमाण पत्र",
        "छात्र का बैंक पासबुक (खाता संख्या व IFSC)",
        "आधार कार्ड, फोटो और चालू मोबाइल नंबर"
      ],
      tipEn: "Tip: Match your name spelling with Aadhaar & bank passbook.",
      tipHi: "सलाह: नाम की स्पेलिंग आधार और बैंक पासबुक से मिलाकर देखें।"
    }
  };

  // ---------- Helpers ----------
  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function makeWaUrl(msg) {
    const digits = (cfg.whatsappNumber || "").replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  }

  let toastTimer = null;
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-show"), 2600);
  }

  function loadCart() {
    try {
      const parsed = JSON.parse(localStorage.getItem("jpShopCart") || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("jpShopCart", JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }

  // ---------- Static Config Wiring ----------
  document.querySelectorAll("[data-config]").forEach((el) => {
    const key = el.getAttribute("data-config");
    if (cfg[key]) el.textContent = cfg[key];
  });
  document.querySelectorAll("[data-config-href]").forEach((el) => {
    const key = el.getAttribute("data-config-href");
    if (cfg[key]) el.setAttribute("href", cfg[key]);
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  ["directionsBtn", "rateGoogleBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.href = id === "rateGoogleBtn" ? cfg.reviewUrl || cfg.mapsUrl : cfg.mapsUrl;
  });

  const defaultWa = makeWaUrl(`Hello ${cfg.shopName}, I would like to ask about your shop services.`);
  ["headerWhatsappBtn", "mobileWaBtn", "askQrWaBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.href = defaultWa;
  });

  const mapFrame = document.getElementById("googleMapFrame");
  if (mapFrame && cfg.mapsEmbedQuery) {
    mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(cfg.mapsEmbedQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  }

  // Announcement bar
  const annBar = document.getElementById("announcementBar");
  const annClose = document.getElementById("closeAnnouncement");
  if (annBar && cfg.showAnnouncement && sessionStorage.getItem("jpHideAnn") !== "1") {
    annBar.hidden = false;
  }
  annClose?.addEventListener("click", () => {
    annBar.hidden = true;
    sessionStorage.setItem("jpHideAnn", "1");
  });

  // Live Open / Closed badge
  function updateOpenBadge() {
    const pill = document.getElementById("openStatusPill");
    const txt = document.getElementById("openStatusText");
    if (!pill || !txt) return;
    const hour = new Date().getHours();
    const isOpen = hour >= cfg.openHour && hour < cfg.closeHour;
    const hoursLabel = lang === "hi" ? cfg.hoursDisplayHi : cfg.hoursDisplayEn;
    pill.classList.toggle("is-closed", !isOpen);
    const prefix = lang === "hi" ? (isOpen ? "अभी खुला है" : "अभी बंद है") : isOpen ? "Open Now" : "Closed Now";
    txt.textContent = `${prefix} • ${hoursLabel}`;

    const hoursTextEl = document.getElementById("hoursText");
    if (hoursTextEl) hoursTextEl.textContent = hoursLabel;
  }

  // ---------- Apply Language ----------
  function applyLanguage() {
    document.documentElement.lang = lang;
    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.textContent = lang === "en" ? "हिंदी" : "EN";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    const annText = document.getElementById("announcementText");
    if (annText) annText.textContent = lang === "hi" ? cfg.announcementHi : cfg.announcementEn;

    const searchInput = document.getElementById("productSearch");
    if (searchInput) searchInput.placeholder = t("searchPlaceholder");

    updateOpenBadge();
    renderProducts();
    renderRechargeOperators();
    renderRechargePacks();
    updateRechargeSummary();
    renderChecklist(activeChecklistKey);
    renderFees();
    renderReviews();
    renderFaqs();
    renderCart();
  }

  document.getElementById("langToggle")?.addEventListener("click", () => {
    lang = lang === "en" ? "hi" : "en";
    localStorage.setItem("jpShopLang", lang);
    applyLanguage();
    showToast(lang === "hi" ? "भाषा हिंदी में बदल गई" : "Switched to English");
  });

  // ---------- Mobile Menu ----------
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  menuToggle?.addEventListener("click", () => {
    const open = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  mainNav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // ---------- Catalog Rendering ----------
  function catLabel(cat) {
    if (cat === "stationery") return t("fStat");
    if (cat === "slippers") return t("fSlip");
    if (cat === "shoes") return t("fShoe");
    return cat;
  }

  function renderProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid) return;
    const list = (cfg.products || []).filter((p) => {
      const catOk = activeCategory === "all" || p.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const searchOk =
        !q ||
        p.nameEn.toLowerCase().includes(q) ||
        p.nameHi.toLowerCase().includes(q) ||
        p.descEn.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return catOk && searchOk;
    });

    if (!list.length) {
      grid.innerHTML = `<p class="cart-empty" style="grid-column:1/-1">${t("noProducts")}</p>`;
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const name = lang === "hi" ? p.nameHi : p.nameEn;
        const desc = lang === "hi" ? p.descHi : p.descEn;
        const unit = lang === "hi" ? p.unitHi : p.unitEn;
        const badge = lang === "hi" ? p.badgeHi : p.badgeEn;
        return `
        <article class="product-card">
          <div class="product-top">
            <span class="prod-cat">${catLabel(p.category)}</span>
            <span class="prod-badge">${badge}</span>
          </div>
          <h3>${name}</h3>
          <p>${desc}</p>
          <div class="product-foot">
            <div class="prod-price">
              <strong>₹${p.price}</strong>
              <span>/ ${unit}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}">${t("addToCart")}</button>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-add-id]").forEach((btn) => {
      btn.addEventListener("click", () => addToCart(btn.getAttribute("data-add-id")));
    });
  }

  function setCatalogCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll(".filter-pill").forEach((pill) => {
      const active = pill.getAttribute("data-cat") === cat;
      pill.classList.toggle("is-active", active);
      pill.setAttribute("aria-selected", String(active));
    });
    renderProducts();
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => setCatalogCategory(pill.getAttribute("data-cat")));
  });
  document.querySelectorAll("[data-quick-cat]").forEach((el) => {
    el.addEventListener("click", () => setCatalogCategory(el.getAttribute("data-quick-cat")));
  });
  document.getElementById("productSearch")?.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    renderProducts();
  });

  // ---------- Cart Drawer ----------
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");

  function openCart() {
    cartDrawer?.classList.add("is-open");
    cartDrawer?.setAttribute("aria-hidden", "false");
    if (cartBackdrop) cartBackdrop.hidden = false;
  }
  function closeCart() {
    cartDrawer?.classList.remove("is-open");
    cartDrawer?.setAttribute("aria-hidden", "true");
    if (cartBackdrop) cartBackdrop.hidden = true;
  }

  document.getElementById("cartOpenBtn")?.addEventListener("click", openCart);
  document.getElementById("mobileCartBtn")?.addEventListener("click", openCart);
  document.getElementById("cartCloseBtn")?.addEventListener("click", closeCart);
  cartBackdrop?.addEventListener("click", closeCart);

  function addToCart(id) {
    const prod = (cfg.products || []).find((p) => p.id === id);
    if (!prod) return;
    const existing = cart.find((c) => c.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ id, qty: 1 });
    saveCart();
    renderCart();
    const nm = lang === "hi" ? prod.nameHi : prod.nameEn;
    showToast(lang === "hi" ? `जोड़ा गया: ${nm}` : `Added: ${nm}`);
  }

  function updateQty(id, delta) {
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
    saveCart();
    renderCart();
  }

  function renderCart() {
    const count = cart.reduce((sum, c) => sum + c.qty, 0);
    ["cartCount", "mobileCartCount"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(count);
    });

    const body = document.getElementById("cartBody");
    const totalEl = document.getElementById("cartTotal");
    if (!body || !totalEl) return;

    if (!cart.length) {
      body.innerHTML = `<div class="cart-empty">${t("cartEmpty")}</div>`;
      totalEl.textContent = "₹0";
      return;
    }

    let total = 0;
    body.innerHTML = cart
      .map((entry) => {
        const prod = (cfg.products || []).find((p) => p.id === entry.id);
        if (!prod) return "";
        const sub = prod.price * entry.qty;
        total += sub;
        const name = lang === "hi" ? prod.nameHi : prod.nameEn;
        return `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${name}</strong>
            <span>₹${prod.price} × ${entry.qty} = ₹${sub}</span>
          </div>
          <div class="qty-controls">
            <button type="button" data-qty-id="${entry.id}" data-delta="-1" aria-label="Decrease">−</button>
            <span>${entry.qty}</span>
            <button type="button" data-qty-id="${entry.id}" data-delta="1" aria-label="Increase">+</button>
          </div>
        </div>`;
      })
      .join("");

    totalEl.textContent = `₹${total}`;
    body.querySelectorAll("[data-qty-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateQty(btn.getAttribute("data-qty-id"), Number(btn.getAttribute("data-delta")));
      });
    });
  }

  document.getElementById("cartClearBtn")?.addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
  });

  document.getElementById("cartCheckoutBtn")?.addEventListener("click", () => {
    if (!cart.length) {
      showToast(lang === "hi" ? "पहले सामान जोड़ें" : "Add items to cart first");
      return;
    }
    let total = 0;
    const lines = [`Hello ${cfg.shopName}, I want to order / check stock:`];
    cart.forEach((entry, idx) => {
      const prod = (cfg.products || []).find((p) => p.id === entry.id);
      if (!prod) return;
      const sub = prod.price * entry.qty;
      total += sub;
      lines.push(`${idx + 1}. ${prod.nameEn} × ${entry.qty} (est. ₹${sub})`);
    });
    lines.push(`Estimated Total: ₹${total}`);
    const note = (document.getElementById("cartNote")?.value || "").trim();
    if (note) lines.push(`Note: ${note}`);
    window.open(makeWaUrl(lines.join("\n")), "_blank", "noopener");
  });

  // ---------- Recharge Hub ----------
  const rechNumber = document.getElementById("rechNumber");
  const rechAmount = document.getElementById("rechAmount");

  function renderRechargeOperators() {
    const wrap = document.getElementById("operatorTabs");
    if (!wrap) return;
    wrap.innerHTML = Object.keys(cfg.rechargeOperators || {})
      .map((op) => `<button type="button" class="op-tab ${op === activeOperator ? "is-active" : ""}" data-op="${op}" role="tab">${op}</button>`)
      .join("");
    wrap.querySelectorAll("[data-op]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeOperator = btn.getAttribute("data-op");
        const firstPack = cfg.rechargeOperators[activeOperator]?.packs?.[0];
        if (firstPack && rechAmount) rechAmount.value = firstPack.amount;
        renderRechargeOperators();
        renderRechargePacks();
        updateRechargeSummary();
      });
    });
  }

  function renderRechargePacks() {
    const grid = document.getElementById("packGrid");
    const opData = cfg.rechargeOperators?.[activeOperator];
    if (!grid || !opData) return;

    const lbl = document.getElementById("rechNumberLabel");
    if (lbl) lbl.textContent = opData.type === "dth" ? t("rechNumDth") : t("rechNumMobile");

    const curAmt = Number(rechAmount?.value || 0);
    grid.innerHTML = opData.packs
      .map((pk) => {
        const label = lang === "hi" ? pk.labelHi : pk.labelEn;
        return `
        <button type="button" class="pack-card ${curAmt === pk.amount ? "is-active" : ""}" data-pack-amt="${pk.amount}">
          <strong>₹${pk.amount}</strong>
          <span>${label}</span>
        </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-pack-amt]").forEach((card) => {
      card.addEventListener("click", () => {
        if (rechAmount) rechAmount.value = card.getAttribute("data-pack-amt");
        renderRechargePacks();
        updateRechargeSummary();
      });
    });
  }

  function updateRechargeSummary() {
    const opEl = document.getElementById("rechSumOpVal");
    const amtEl = document.getElementById("rechSumAmtVal");
    if (opEl) opEl.textContent = activeOperator;
    if (amtEl) amtEl.textContent = `₹${rechAmount?.value || 0}`;
  }

  rechAmount?.addEventListener("input", () => {
    renderRechargePacks();
    updateRechargeSummary();
  });

  document.getElementById("rechSendWa")?.addEventListener("click", () => {
    const num = (rechNumber?.value || "").trim();
    const amt = (rechAmount?.value || "").trim();
    if (!num) {
      showToast(lang === "hi" ? "नंबर या DTH ID लिखें" : "Please enter mobile number or DTH ID");
      rechNumber?.focus();
      return;
    }
    const msg = `Hello ${cfg.shopName}, please do a recharge:\nOperator: ${activeOperator}\nNumber/ID: ${num}\nAmount: ₹${amt}`;
    window.open(makeWaUrl(msg), "_blank", "noopener");
  });

  document.getElementById("rechPayUpi")?.addEventListener("click", () => {
    const upiAmt = document.getElementById("upiAmount");
    if (upiAmt && rechAmount?.value) {
      upiAmt.value = rechAmount.value;
      updateUpiHub();
    }
    document.getElementById("upi")?.scrollIntoView({ behavior: "smooth" });
  });

  // ---------- Dynamic UPI Payment Hub ----------
  const upiAmountInput = document.getElementById("upiAmount");

  function buildUpiUri(amount) {
    const pa = (cfg.upiId || "").trim();
    const pn = (cfg.upiPayeeName || cfg.shopName || "JP Multi Shop").trim();
    const params = new URLSearchParams({ pa, pn, cu: "INR", tn: "JP Multi Shop Payment" });
    if (amount && Number(amount) > 0) params.set("am", Number(amount).toFixed(2));
    return `upi://pay?${params.toString()}`;
  }

  function updateUpiHub() {
    const amt = Number(upiAmountInput?.value || 0);
    const hasId = Boolean((cfg.upiId || "").trim());
    const hasImg = Boolean((cfg.upiQrImage || "").trim());

    const titleEl = document.getElementById("upiCardTitle");
    if (titleEl) titleEl.textContent = cfg.upiPayeeName || cfg.shopName;

    const idRow = document.getElementById("upiIdRow");
    const idDisp = document.getElementById("upiIdDisplay");
    const payAppBtn = document.getElementById("payInAppBtn");
    const placeholder = document.getElementById("qrPlaceholder");
    const qrCanvas = document.getElementById("qrCanvas");
    const qrImg = document.getElementById("qrCustomImg");
    const waConfirm = document.getElementById("upiConfirmWaBtn");
    const hint = document.getElementById("qrAmountHint");

    if (waConfirm) {
      const note = amt > 0 ? `Hi ${cfg.shopName}, I paid ₹${amt} via UPI. Sharing screenshot.` : `Hi ${cfg.shopName}, I am sharing my UPI payment screenshot.`;
      waConfirm.href = makeWaUrl(note);
    }

    if (hasId && idRow && idDisp && payAppBtn) {
      idRow.hidden = false;
      idDisp.textContent = cfg.upiId.trim();
      const uri = buildUpiUri(amt);
      payAppBtn.hidden = false;
      payAppBtn.href = uri;
      if (hint) hint.textContent = amt > 0 ? `Scanning pays ₹${amt} directly to ${cfg.upiPayeeName || cfg.shopName}.` : t("qrHint");
    } else {
      if (idRow) idRow.hidden = true;
      if (payAppBtn) payAppBtn.hidden = true;
    }

    if (hasImg && qrImg) {
      placeholder.hidden = true;
      qrCanvas.hidden = true;
      qrImg.hidden = false;
      qrImg.src = cfg.upiQrImage;
    } else if (hasId && qrCanvas && typeof window.QRCode === "function") {
      placeholder.hidden = true;
      qrImg.hidden = true;
      qrCanvas.hidden = false;
      qrCanvas.innerHTML = "";
      qrInstance = new window.QRCode(qrCanvas, {
        text: buildUpiUri(amt),
        width: 210,
        height: 210,
        colorDark: "#072832",
        colorLight: "#ffffff"
      });
    } else if (placeholder) {
      placeholder.hidden = false;
      if (qrCanvas) qrCanvas.hidden = true;
      if (qrImg) qrImg.hidden = true;
    }
  }

  upiAmountInput?.addEventListener("input", updateUpiHub);
  document.querySelectorAll("[data-upi-amt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (upiAmountInput) upiAmountInput.value = btn.getAttribute("data-upi-amt");
      updateUpiHub();
    });
  });

  document.getElementById("copyUpiBtn")?.addEventListener("click", async () => {
    if (!cfg.upiId) return;
    try {
      await navigator.clipboard.writeText(cfg.upiId);
      showToast(lang === "hi" ? "UPI ID कॉपी हो गई!" : "UPI ID copied!");
    } catch {
      showToast("Copy failed — select manually");
    }
  });

  window.addEventListener("load", updateUpiHub);

  // ---------- Document Checklist & Fees ----------
  function renderChecklist(key) {
    const data = CHECKLISTS[key];
    if (!data) return;
    activeChecklistKey = key;
    document.querySelectorAll(".check-tab").forEach((tab) => {
      const act = tab.getAttribute("data-check") === key;
      tab.classList.toggle("is-active", act);
      tab.setAttribute("aria-selected", String(act));
    });
    const titleEl = document.getElementById("checklistTitle");
    const itemsEl = document.getElementById("checklistItems");
    const tipEl = document.getElementById("checklistTip");
    if (titleEl) titleEl.textContent = lang === "hi" ? data.titleHi : data.titleEn;
    if (tipEl) tipEl.textContent = lang === "hi" ? data.tipHi : data.tipEn;
    if (itemsEl) {
      const list = lang === "hi" ? data.itemsHi : data.itemsEn;
      itemsEl.innerHTML = list.map((it) => `<li><label><input type="checkbox" /><span>${it}</span></label></li>`).join("");
      itemsEl.querySelectorAll("input[type='checkbox']").forEach((box) => {
        box.addEventListener("change", () => box.closest("label")?.classList.toggle("is-checked", box.checked));
      });
    }
  }

  document.querySelectorAll(".check-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderChecklist(tab.getAttribute("data-check")));
  });

  document.getElementById("checklistCta")?.addEventListener("click", () => {
    const data = CHECKLISTS[activeChecklistKey];
    prefillRequest(data.service, `Hi, I am checking documents needed for ${data.titleEn}.`);
  });

  function renderFees() {
    const tbody = document.getElementById("feeTableBody");
    if (!tbody) return;
    tbody.innerHTML = (cfg.serviceFees || [])
      .map(
        (row) => `
      <tr>
        <td><strong>${lang === "hi" ? row.nameHi : row.nameEn}</strong></td>
        <td>${lang === "hi" ? row.timeHi : row.timeEn}</td>
        <td>${lang === "hi" ? row.feeHi : row.feeEn}</td>
      </tr>`
      )
      .join("");
  }

  // ---------- Reviews & FAQ ----------
  function renderReviews() {
    const grid = document.getElementById("reviewsGrid");
    if (!grid) return;
    grid.innerHTML = (cfg.reviews || [])
      .map(
        (r) => `
      <article class="review-card">
        <div class="review-stars" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}</div>
        <p>“${lang === "hi" ? r.textHi : r.textEn}”</p>
        <div class="review-author">
          <strong>${r.name}</strong> <span>• ${lang === "hi" ? r.areaHi : r.areaEn}</span>
        </div>
      </article>`
      )
      .join("");
  }

  function renderFaqs() {
    const wrap = document.getElementById("faqList");
    if (!wrap) return;
    wrap.innerHTML = (cfg.faqs || [])
      .map(
        (f, i) => `
      <div class="faq-item ${i === 0 ? "is-open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${i === 0}">
          <span>${lang === "hi" ? f.qHi : f.qEn}</span>
          <span class="faq-plus" aria-hidden="true">+</span>
        </button>
        <div class="faq-a">${lang === "hi" ? f.aHi : f.aEn}</div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const isOpen = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  // ---------- Service Request Form ----------
  function prefillRequest(service, note) {
    const sel = document.getElementById("serviceType");
    const msg = document.getElementById("custMessage");
    if (sel && service) {
      const match = Array.from(sel.options).find((o) => o.value === service);
      if (match) sel.value = service;
    }
    if (msg && note) msg.value = note;
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  document.querySelectorAll("[data-req]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const svc = btn.getAttribute("data-req");
      prefillRequest(svc, `Hi, I want to check availability for ${svc}.`);
    });
  });

  function buildContactMsg() {
    const name = (document.getElementById("custName")?.value || "").trim();
    const phone = (document.getElementById("custPhone")?.value || "").trim();
    const service = document.getElementById("serviceType")?.value || "General";
    const details = (document.getElementById("custMessage")?.value || "").trim();
    const fb = document.getElementById("formFeedback");

    if (!name || !details) {
      if (fb) {
        fb.textContent = lang === "hi" ? "कृपया अपना नाम और विवरण भरें।" : "Please enter your name and details.";
        fb.classList.add("is-error");
      }
      return null;
    }
    if (fb) {
      fb.textContent = "";
      fb.classList.remove("is-error");
    }
    return [
      `Hello ${cfg.shopName},`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      `Service: ${service}`,
      `Details: ${details}`
    ]
      .filter(Boolean)
      .join("\n");
  }

  document.getElementById("requestForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = buildContactMsg();
    if (!msg) return;
    window.open(makeWaUrl(msg), "_blank", "noopener");
    showToast(lang === "hi" ? "व्हाट्सएप खुल रहा है..." : "Opening WhatsApp...");
  });

  document.getElementById("copyMsgBtn")?.addEventListener("click", async () => {
    const msg = buildContactMsg();
    if (!msg) return;
    try {
      await navigator.clipboard.writeText(msg);
      showToast(lang === "hi" ? "मैसेज कॉपी हो गया!" : "Message copied!");
    } catch {
      showToast("Could not auto-copy.");
    }
  });

  // ---------- Scroll Reveal ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- Init ----------
  applyLanguage();
  updateUpiHub();
})();
