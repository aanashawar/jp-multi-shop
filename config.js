// ============================================================
// JP Multi Shop — Master Configuration
// Edit anything here to update your live website automatically!
// ============================================================
window.SHOP_CONFIG = {
  shopName: "JP Multi Shop",
  shortName: "JP",
  tokenPrefix: "JP",
  taglineEn: "Cash Withdrawal · Stationery · Footwear · Recharge · Forms",
  taglineHi: "कैश निकासी · स्टेशनरी · चप्पल-जूते · रिचार्ज · ऑनलाइन फॉर्म",
  locationShort: "Karjhousa, Banka, Bihar",

  // Contact
  phoneDisplay: "+91 72776 64545",
  phoneHref: "tel:+917277664545",
  whatsappNumber: "917277664545",

  // Location & Google Maps
  addressLine1: "Karjhousa",
  addressLine2: "Banka, Bihar",
  mapsUrl: "https://maps.app.goo.gl/c7LfLahf9LGsqADQA",
  mapsEmbedQuery: "Karjhousa,Banka,Bihar",
  reviewUrl: "https://maps.app.goo.gl/c7LfLahf9LGsqADQA",

  // Opening Hours (24-hr format)
  openHour: 9,
  closeHour: 21,
  hoursDisplayEn: "Mon – Sun · 9:00 AM – 9:00 PM",
  hoursDisplayHi: "सोम – रवि · सुबह 9:00 – रात 9:00 बजे",

  // ----------------------------------------------------------
  // AUTOMATED RECHARGE BACKEND (Cloudflare Worker + D1)
  // Live API ready at jp-multi-shop-api.jpmultishop.workers.dev
  // Add RAZORPAY_* and RECHARGE_API_* secrets in Cloudflare to go 100% live!
  // ----------------------------------------------------------
  apiBaseUrl: "https://jp-multi-shop-api.jpmultishop.workers.dev",

  // ----------------------------------------------------------
  // UPI PAYMENT QR SETUP
  // Add your REAL UPI ID below (e.g., "yourname@ybl")
  // OR save your standee QR photo in images/ and set upiQrImage.
  // Kept blank for safety until you share your real UPI ID.
  // ----------------------------------------------------------
  upiId: "",
  upiPayeeName: "JP Multi Shop",
  upiQrImage: "",

  // Top Announcement Strip
  showAnnouncement: true,
  announcementEn: "Fast AEPS Cash Withdrawal, Latest Recharges & Fresh School Stationery Available Today",
  announcementHi: "आज तुरंत AEPS कैश निकासी, लेटेस्ट रिचार्ज और नई स्कूल स्टेशनरी उपलब्ध है",

  // Digital Services Catalog (color strictly: red | green | blue)
  services: [
    {
      id: "cash-aeps",
      color: "green",
      tagEn: "Banking",
      tagHi: "बैंकिंग",
      titleEn: "Cash Withdrawal (AEPS & Card)",
      titleHi: "कैश निकासी (AEPS व कार्ड)",
      descEn: "Instant Aadhaar fingerprint or ATM card cash withdrawal, balance check & mini statement.",
      descHi: "आधार फिंगरप्रिंट या ATM कार्ड से तुरंत कैश निकासी, बैलेंस चेक और मिनी स्टेटमेंट।",
      pointsEn: ["All major Indian banks", "Safe counter verification", "Receipt support"],
      pointsHi: ["सभी प्रमुख भारतीय बैंक", "सुरक्षित काउंटर सत्यापन", "रसीद उपलब्ध"]
    },
    {
      id: "online-forms",
      color: "blue",
      tagEn: "Digital",
      tagHi: "ऑनलाइन",
      titleEn: "Online Form Fill-Up",
      titleHi: "ऑनलाइन फॉर्म भरना",
      descEn: "SSC, Railway, Police, PAN Card, scholarships, college admissions & resume typing with zero typos.",
      descHi: "SSC, रेलवे, पुलिस, पैन कार्ड, छात्रवृत्ति, कॉलेज एडमिशन और रिज़्यूमे सही-सही भरें।",
      pointsEn: ["Photo & sign resizing", "Double-check before submit", "Instant PDF receipt"],
      pointsHi: ["फोटो व साइन रीसाइज़िंग", "सबमिट से पहले पूरी जाँच", "तुरंत PDF रसीद"]
    },
    {
      id: "money-bills",
      color: "green",
      tagEn: "Payments",
      tagHi: "भुगतान",
      titleEn: "Money Transfer & Bill Pay",
      titleHi: "मनी ट्रांसफर व बिल भुगतान",
      descEn: "Electricity bills, water bills, FASTag recharge, gas booking & domestic money transfer help.",
      descHi: "बिजली बिल, पानी बिल, FASTag रिचार्ज, गैस बुकिंग और मनी ट्रांसफर सहायता।",
      pointsEn: ["Instant bill confirmation", "UPI & Cash accepted", "Quick turnaround"],
      pointsHi: ["तुरंत बिल कन्फर्मेशन", "UPI व नकद स्वीकार", "तेज़ सेवा"]
    },
    {
      id: "print-xerox",
      color: "red",
      tagEn: "Docs",
      tagHi: "प्रिंट",
      titleEn: "Print, Xerox & Lamination",
      titleHi: "प्रिंट, ज़ेरॉक्स व लैमिनेशन",
      descEn: "WhatsApp your PDF or image for crisp B&W/color printing, photocopies, scanning & lamination.",
      descHi: "व्हाट्सएप पर PDF या फोटो भेजें — ब्लैक/कलर प्रिंट, ज़ेरॉक्स, स्कैन व लैमिनेशन।",
      pointsEn: ["WhatsApp-to-Print", "ID card lamination", "Clear high-DPI prints"],
      pointsHi: ["व्हाट्सएप से तुरंत प्रिंट", "ID कार्ड लैमिनेशन", "साफ़ प्रिंट क्वालिटी"]
    },
    {
      id: "footwear-corner",
      color: "red",
      tagEn: "Retail",
      tagHi: "फुटवियर",
      titleEn: "Slippers, Sandals & Shoes",
      titleHi: "चप्पल, सैंडल व जूते",
      descEn: "Durable everyday slippers, waterproof slides, school shoes & walking shoes for the whole family.",
      descHi: "पूरे परिवार के लिए मज़बूत चप्पल, स्लाइड्स, स्कूल शूज़ और वॉकिंग शूज़।",
      pointsEn: ["Men, women & kids sizes", "Try in-shop fitting", "Book size on WhatsApp"],
      pointsHi: ["पुरुष, महिला व बच्चे", "दुकान पर आसान ट्रायल", "व्हाट्सएप पर साइज़ बुक"]
    },
    {
      id: "photo-tickets",
      color: "blue",
      tagEn: "Helpdesk",
      tagHi: "हेल्पडेस्क",
      titleEn: "Photo Crop & Ticket Help",
      titleHi: "फोटो क्रॉप व टिकट मदद",
      descEn: "Form-ready passport photo sizing, PDF compression & online travel ticket booking assistance.",
      descHi: "फॉर्म के लिए पासपोर्ट फोटो साइजिंग, PDF कम्प्रेशन और टिकट बुकिंग सहायता।",
      pointsEn: ["Portal-exact file sizes", "Document scanning", "Fast desk support"],
      pointsHi: ["सही फाइल साइज", "दस्तावेज़ स्कैनिंग", "तेज़ सहायता"]
    }
  ],

  // Editable Product Catalog (sample starting prices)
  products: [
    {
      id: "st-notebook",
      category: "stationery",
      accent: "blue",
      nameEn: "Long Notebook (Pack of 6)",
      nameHi: "लॉन्ग कॉपी (6 का पैक)",
      price: 210,
      unitEn: "pack",
      unitHi: "पैक",
      descEn: "Smooth white ruled pages with sturdy cover for school & coaching.",
      descHi: "स्कूल व कोचिंग के लिए साफ़ पन्ने और मज़बूत कवर।",
      badgeEn: "Popular",
      badgeHi: "लोकप्रिय"
    },
    {
      id: "st-pens",
      category: "stationery",
      accent: "blue",
      nameEn: "Ball & Gel Pen Set (10 pcs)",
      nameHi: "बॉल व जेल पेन सेट (10 पीस)",
      price: 60,
      unitEn: "set",
      unitHi: "सेट",
      descEn: "Blue, black & red smooth-writing pens for daily study and exams.",
      descHi: "पढ़ाई व परीक्षा के लिए नीले, काले और लाल पेन।",
      badgeEn: "Value",
      badgeHi: "बचत"
    },
    {
      id: "st-geometry",
      category: "stationery",
      accent: "green",
      nameEn: "Complete Geometry Box",
      nameHi: "ज्योमेट्री बॉक्स (पूरा सेट)",
      price: 95,
      unitEn: "box",
      unitHi: "बॉक्स",
      descEn: "Compass, divider, scale, protractor, pencil, eraser & sharpener.",
      descHi: "परकार, स्केल, चांदा, पेंसिल, रबर और शार्पनर सहित।",
      badgeEn: "Exam Kit",
      badgeHi: "परीक्षा सेट"
    },
    {
      id: "st-files",
      category: "stationery",
      accent: "blue",
      nameEn: "Clear Folder & Exam Pad",
      nameHi: "फ़ोल्डर और एग्जाम पैड कॉम्बो",
      price: 85,
      unitEn: "combo",
      unitHi: "कॉम्बो",
      descEn: "Keep marksheets, Aadhaar copies & form receipts neat and protected.",
      descHi: "मार्कशीट, आधार और फॉर्म रसीद सुरक्षित रखें।",
      badgeEn: "In Stock",
      badgeHi: "उपलब्ध"
    },
    {
      id: "sl-daily",
      category: "slippers",
      accent: "red",
      nameEn: "Daily Soft Rubber Slippers",
      nameHi: "डेली सॉफ्ट रबर चप्पल",
      price: 120,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Lightweight, anti-slip everyday comfort for home and market.",
      descHi: "हल्की, आरामदायक व फिसलन-रोधी रोज़ पहनने की चप्पल।",
      badgeEn: "Hot Pick",
      badgeHi: "हॉट पिक"
    },
    {
      id: "sl-eva",
      category: "slippers",
      accent: "green",
      nameEn: "Comfort Cushion Slides",
      nameHi: "कंफर्ट कुशन स्लाइड्स",
      price: 199,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Easy-wash waterproof EVA slides in men's & women's sizes.",
      descHi: "धोने में आसान वॉटरप्रूफ स्लाइड्स, कई साइज़ में।",
      badgeEn: "New",
      badgeHi: "नया"
    },
    {
      id: "sl-kids",
      category: "slippers",
      accent: "red",
      nameEn: "Kids Lightweight Sandals",
      nameHi: "बच्चों की हल्की सैंडल",
      price: 165,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Soft sole with secure strap built for active kids.",
      descHi: "बच्चों के लिए आरामदायक और मज़बूत स्ट्रैप सैंडल।",
      badgeEn: "Kids",
      badgeHi: "बच्चे"
    },
    {
      id: "sh-school",
      category: "shoes",
      accent: "blue",
      nameEn: "School Shoes (Black / White)",
      nameHi: "स्कूल शूज़ (काला / सफेद)",
      price: 349,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Smart, durable school shoes for boys & girls in regular sizes.",
      descHi: "लड़के व लड़कियों के लिए टिकाऊ स्कूल जूते।",
      badgeEn: "School",
      badgeHi: "स्कूल"
    },
    {
      id: "sh-sports",
      category: "shoes",
      accent: "red",
      nameEn: "Sports & Walking Shoes",
      nameHi: "स्पोर्ट्स और वॉकिंग शूज़",
      price: 499,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Breathable mesh upper with soft cushion sole for daily wear.",
      descHi: "रोज़ घूमने, काम व खेल के लिए हल्के और टिकाऊ जूते।",
      badgeEn: "Trending",
      badgeHi: "ट्रेंडिंग"
    }
  ],

  // Recharge Operators & Quick Indicative Packs
  rechargeOperators: {
    Jio: {
      type: "mobile",
      packs: [
        { amount: 29, labelEn: "Data Top-Up", labelHi: "डेटा पैक" },
        { amount: 239, labelEn: "Popular Monthly", labelHi: "मंथली प्लान" },
        { amount: 299, labelEn: "Daily Data Pack", labelHi: "डेली डेटा" },
        { amount: 666, labelEn: "Long Validity", labelHi: "लंबी वैधता" }
      ]
    },
    Airtel: {
      type: "mobile",
      packs: [
        { amount: 22, labelEn: "Data Pack", labelHi: "डेटा पैक" },
        { amount: 199, labelEn: "Starter Unlimited", labelHi: "स्टार्टर प्लान" },
        { amount: 299, labelEn: "Monthly Popular", labelHi: "मंथली प्लान" },
        { amount: 579, labelEn: "56-Day Value", labelHi: "56 दिन प्लान" }
      ]
    },
    Vi: {
      type: "mobile",
      packs: [
        { amount: 26, labelEn: "Data Pack", labelHi: "डेटा पैक" },
        { amount: 199, labelEn: "Basic Unlimited", labelHi: "बेसिक प्लान" },
        { amount: 299, labelEn: "Monthly Pack", labelHi: "मंथली प्लान" },
        { amount: 479, labelEn: "Value Pack", labelHi: "वैल्यू पैक" }
      ]
    },
    BSNL: {
      type: "mobile",
      packs: [
        { amount: 107, labelEn: "Budget Validity", labelHi: "बजट वैधता" },
        { amount: 199, labelEn: "Monthly Plan", labelHi: "मंथली प्लान" },
        { amount: 249, labelEn: "Daily Data", labelHi: "डेली डेटा" },
        { amount: 397, labelEn: "Long Validity", labelHi: "लंबी वैधता" }
      ]
    },
    DTH: {
      type: "dth",
      packs: [
        { amount: 200, labelEn: "Basic Family", labelHi: "बेसिक पैक" },
        { amount: 300, labelEn: "Popular Hindi", labelHi: "हिंदी पैक" },
        { amount: 400, labelEn: "HD / Sports", labelHi: "HD / स्पोर्ट्स" },
        { amount: 500, labelEn: "All-Channel", labelHi: "ऑल चैनल" }
      ]
    }
  },

  // Typical Service Processing Times
  serviceFees: [
    { nameEn: "Cash Withdrawal (AEPS / Card)", nameHi: "कैश निकासी (AEPS / कार्ड)", timeEn: "Instant", timeHi: "तुरंत", feeEn: "Transparent rate*", feeHi: "दुकान पर पूछें*" },
    { nameEn: "Govt Job / Exam Form", nameHi: "सरकारी नौकरी / परीक्षा फॉर्म", timeEn: "10–15 min", timeHi: "10–15 मिनट", feeEn: "Portal fee + service*", feeHi: "पोर्टल + सेवा शुल्क*" },
    { nameEn: "PAN Card (New / Correction)", nameHi: "पैन कार्ड (नया / सुधार)", timeEn: "15 min", timeHi: "15 मिनट", feeEn: "Confirm at shop*", feeHi: "दुकान पर पूछें*" },
    { nameEn: "Scholarship / Admission", nameHi: "छात्रवृत्ति / एडमिशन फॉर्म", timeEn: "10–15 min", timeHi: "10–15 मिनट", feeEn: "Confirm at shop*", feeHi: "दुकान पर पूछें*" },
    { nameEn: "Printout / Xerox / Lamination", nameHi: "प्रिंट / ज़ेरॉक्स / लैमिनेशन", timeEn: "Instant", timeHi: "तुरंत", feeEn: "Per page rate", feeHi: "प्रति पेज दर" }
  ],

  // Community Reviews (sample editable entries)
  reviews: [
    { name: "Amit K.", areaEn: "Karjhousa", areaHi: "करझौसा", rating: 5, textEn: "Fast cash withdrawal and careful exam form checking. No mistakes on my application.", textHi: "तुरंत कैश निकासी और परीक्षा फॉर्म की ध्यान से जाँच होती है।" },
    { name: "Priya S.", areaEn: "Banka", areaHi: "बांका", rating: 5, textEn: "Picked up notebooks, geometry kit, and school shoes in one stop at fair rates.", textHi: "कॉपियां, ज्योमेट्री बॉक्स और स्कूल जूते एक ही जगह सही दाम पर मिल गए।" },
    { name: "Rakesh M.", areaEn: "Local Customer", areaHi: "स्थानीय ग्राहक", rating: 5, textEn: "Quick recharge over WhatsApp and super polite service every visit.", textHi: "व्हाट्सएप से तुरंत रिचार्ज और हर बार अच्छा व्यवहार मिलता है।" }
  ],

  // FAQs
  faqs: [
    {
      qEn: "Which banks work for AEPS Cash Withdrawal?",
      qHi: "AEPS कैश निकासी में कौन-कौन से बैंक चलते हैं?",
      aEn: "All major Aadhaar-linked Indian banks (SBI, PNB, Bank of India, HDFC, ICICI, etc.) plus ATM/Debit card withdrawal.",
      aHi: "आधार से लिंक सभी प्रमुख बैंक (SBI, PNB, BOI, HDFC, ICICI आदि) और ATM कार्ड से निकासी उपलब्ध है।"
    },
    {
      qEn: "How does the Token Slip work?",
      qHi: "टोकन स्लिप कैसे काम करती है?",
      aEn: "When you place a Cart order or book a service visit, you get a JP-XXXX Token ID receipt you can print, save in My Tokens, or send straight to WhatsApp so your order is ready when you arrive.",
      aHi: "कार्ट ऑर्डर या सेवा बुकिंग पर आपको JP-XXXX टोकन नंबर मिलता है जिसे आप प्रिंट कर सकते हैं, सेव रख सकते हैं या व्हाट्सएप पर भेज सकते हैं।"
    },
    {
      qEn: "Can I check slipper/shoe sizes before coming?",
      qHi: "क्या आने से पहले चप्पल/जूते का साइज़ पूछ सकते हैं?",
      aEn: "Yes! Add items to your Cart, enter your size in the note box, and send on WhatsApp to confirm availability instantly.",
      aHi: "हाँ! सामान को कार्ट में जोड़ें, नोट में अपना साइज़ लिखें और व्हाट्सएप पर भेजकर उपलब्धता पूछें।"
    },
    {
      qEn: "Is my OTP or ATM PIN safe?",
      qHi: "क्या मेरा OTP और ATM पिन सुरक्षित रहेगा?",
      aEn: "Never share your OTP, UPI PIN, or ATM PIN over phone or WhatsApp. All verification happens safely in front of you at the counter.",
      aHi: "फोन या व्हाट्सएप पर कभी भी अपना OTP, UPI पिन या ATM पिन शेयर न करें। सभी लेनदेन काउंटर पर आपके सामने सुरक्षित रूप से होते हैं।"
    }
  ]
};
