// ============================================================
// JP Multi Shop — Master Configuration File
// Edit anything here to update the ENTIRE live website!
// ============================================================
window.SHOP_CONFIG = {
  shopName: "JP Multi Shop",
  taglineEn: "Cash Withdrawal, Stationery, Slippers & Shoes, Recharge & Form Fill-Up",
  taglineHi: "कैश निकासी, स्टेशनरी, चप्पल-जूते, रिचार्ज और ऑनलाइन फॉर्म भरने की विश्वसनीय दुकान",
  locationShort: "Karjhousa, Banka, Bihar",

  // Contact
  phoneDisplay: "+91 72776 64545",
  phoneHref: "tel:+917277664545",
  whatsappNumber: "917277664545",

  // Address & Maps
  addressLine1: "Karjhousa",
  addressLine2: "Banka, Bihar",
  mapsUrl: "https://maps.app.goo.gl/c7LfLahf9LGsqADQA",
  mapsEmbedQuery: "Karjhousa,Banka,Bihar",
  reviewUrl: "https://maps.app.goo.gl/c7LfLahf9LGsqADQA",

  // Opening Hours (24-hr format for live Open/Closed status)
  openHour: 9,
  closeHour: 21,
  hoursDisplayEn: "Mon – Sun: 9:00 AM – 9:00 PM",
  hoursDisplayHi: "सोम – रवि: सुबह 9:00 – रात 9:00 बजे",

  // ----------------------------------------------------------
  // UPI PAYMENT QR SETUP
  // Add your REAL UPI ID below (e.g. "yourname@ybl" or "7277664545@paytm")
  // OR set upiQrImage to your saved standee photo (e.g. "images/my-qr.png").
  // Leave blank until ready — the site will safely show a WhatsApp QR button.
  // ----------------------------------------------------------
  upiId: "",
  upiPayeeName: "JP Multi Shop",
  upiQrImage: "",

  // Announcement bar text (set showAnnouncement: false to hide)
  showAnnouncement: true,
  announcementEn: "Today at JP Multi Shop: Fast Cash Withdrawal (AEPS), Latest Recharges & Fresh School Stationery Ready!",
  announcementHi: "आज JP Multi Shop पर: तुरंत कैश निकासी (AEPS), सभी रिचार्ज और नई स्कूल स्टेशनरी उपलब्ध है!",

  // Accepted Payments
  paymentsAccepted: ["Cash", "UPI", "GPay", "PhonePe", "Paytm"],

  // ----------------------------------------------------------
  // PRODUCT CATALOG (Editable items & sample starting prices)
  // Customers can add items to their WhatsApp Cart and send the order!
  // ----------------------------------------------------------
  products: [
    {
      id: "st-notebook",
      category: "stationery",
      nameEn: "Long Notebook (Pack of 6)",
      nameHi: "लॉन्ग कॉपी (6 का पैक)",
      price: 210,
      unitEn: "pack",
      unitHi: "पैक",
      descEn: "Smooth white ruled pages, durable cover for school & coaching.",
      descHi: "स्कूल और कोचिंग के लिए मजबूत कवर व साफ़ पन्ने।",
      badgeEn: "Popular",
      badgeHi: "लोकप्रिय"
    },
    {
      id: "st-pens",
      category: "stationery",
      nameEn: "Ball & Gel Pen Set (10 pcs)",
      nameHi: "बॉल और जेल पेन सेट (10 पीस)",
      price: 60,
      unitEn: "set",
      unitHi: "सेट",
      descEn: "Blue, black & red smooth-writing pens for daily study and exams.",
      descHi: "पढ़ाई और परीक्षा के लिए स्मूथ लिखने वाले पेन।",
      badgeEn: "Value",
      badgeHi: "बचत"
    },
    {
      id: "st-geometry",
      category: "stationery",
      nameEn: "Complete Geometry Box",
      nameHi: "ज्योमेट्री बॉक्स (पूरा सेट)",
      price: 95,
      unitEn: "box",
      unitHi: "बॉक्स",
      descEn: "Compass, divider, scale, protractor, pencil, eraser & sharpener.",
      descHi: "परकार, स्केल, चांदा, पेंसिल, रबर और शार्पनर सहित।",
      badgeEn: "Exam Ready",
      badgeHi: "परीक्षा सेट"
    },
    {
      id: "st-files",
      category: "stationery",
      nameEn: "Clear Folder & Exam Pad Combo",
      nameHi: "फ़ाइल फ़ोल्डर और एग्जाम पैड",
      price: 85,
      unitEn: "combo",
      unitHi: "कॉम्बो",
      descEn: "Ideal for keeping form receipts, marksheets & certificates safe.",
      descHi: "फॉर्म रसीद, मार्कशीट और दस्तावेज़ सुरक्षित रखने के लिए।",
      badgeEn: "In Stock",
      badgeHi: "उपलब्ध"
    },
    {
      id: "sl-daily",
      category: "slippers",
      nameEn: "Daily Soft Rubber Slippers",
      nameHi: "डेली सॉफ्ट रबर चप्पल",
      price: 120,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Lightweight, anti-slip grip for everyday home and market wear.",
      descHi: "हल्की, आरामदायक और फिसलन-रोधी रोज़ पहनने की चप्पल।",
      badgeEn: "Best Seller",
      badgeHi: "सबसे ज़्यादा बिकने वाला"
    },
    {
      id: "sl-eva",
      category: "slippers",
      nameEn: "Comfort Cushion Slides (M/W)",
      nameHi: "कंफर्ट कुशन स्लाइड्स",
      price: 199,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Easy-wash waterproof EVA slides in multiple colors & sizes.",
      descHi: "धोने में आसान वॉटरप्रूफ स्लाइड्स, कई साइज़ में उपलब्ध।",
      badgeEn: "New Arrival",
      badgeHi: "नया स्टॉक"
    },
    {
      id: "sl-kids",
      category: "slippers",
      nameEn: "Kids Lightweight Sandals",
      nameHi: "बच्चों की हल्की सैंडल",
      price: 165,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Secure strap sandals with soft sole for active kids.",
      descHi: "बच्चों के लिए आरामदायक और मजबूत स्ट्रैप वाली सैंडल।",
      badgeEn: "Kids",
      badgeHi: "बच्चे"
    },
    {
      id: "sh-school",
      category: "shoes",
      nameEn: "School Shoes (Black / White)",
      nameHi: "स्कूल शूज़ (काला / सफेद)",
      price: 349,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Neat, durable school shoes for boys & girls in regular sizes.",
      descHi: "लड़कों व लड़कियों के लिए मजबूत और आरामदायक स्कूल जूते।",
      badgeEn: "School",
      badgeHi: "स्कूल"
    },
    {
      id: "sh-sports",
      category: "shoes",
      nameEn: "Everyday Sports & Walking Shoes",
      nameHi: "स्पोर्ट्स और वॉकिंग शूज़",
      price: 499,
      unitEn: "pair",
      unitHi: "जोड़ी",
      descEn: "Breathable mesh upper with soft sole for walking and casual wear.",
      descHi: "रोज़ घूमने, काम और खेल के लिए हल्के और टिकाऊ जूते।",
      badgeEn: "Top Pick",
      badgeHi: "खास पसंद"
    }
  ],

  // ----------------------------------------------------------
  // RECHARGE QUICK PACKS (Indicative popular amounts — confirm latest plan)
  // ----------------------------------------------------------
  rechargeOperators: {
    Jio: {
      type: "mobile",
      packs: [
        { amount: 29, labelEn: "Data Top-Up", labelHi: "डेटा पैक" },
        { amount: 239, labelEn: "Popular Monthly", labelHi: "मंथली प्लान" },
        { amount: 299, labelEn: "Daily 1.5GB/2GB", labelHi: "डेली डेटा प्लान" },
        { amount: 666, labelEn: "Long Validity", labelHi: "लंबी वैधता" }
      ]
    },
    Airtel: {
      type: "mobile",
      packs: [
        { amount: 22, labelEn: "Data Pack", labelHi: "डेटा पैक" },
        { amount: 199, labelEn: "Starter Unlimited", labelHi: "अनलिमिटेड प्लान" },
        { amount: 299, labelEn: "Popular Monthly", labelHi: "मंथली प्लान" },
        { amount: 579, labelEn: "56-Day Value", labelHi: "56 दिन का प्लान" }
      ]
    },
    Vi: {
      type: "mobile",
      packs: [
        { amount: 26, labelEn: "Data Pack", labelHi: "डेटा पैक" },
        { amount: 199, labelEn: "Talktime + Data", labelHi: "बेसिक अनलिमिटेड" },
        { amount: 299, labelEn: "Monthly Unlimited", labelHi: "मंथली प्लान" },
        { amount: 479, labelEn: "Value Pack", labelHi: "वैल्यू पैक" }
      ]
    },
    BSNL: {
      type: "mobile",
      packs: [
        { amount: 107, labelEn: "Budget Validity", labelHi: "बजट वैधता" },
        { amount: 199, labelEn: "Monthly Plan", labelHi: "मंथली प्लान" },
        { amount: 249, labelEn: "Daily Data Plan", labelHi: "डेली डेटा" },
        { amount: 397, labelEn: "Long Validity", labelHi: "लंबी वैधता" }
      ]
    },
    DTH: {
      type: "dth",
      packs: [
        { amount: 200, labelEn: "Basic Family Pack", labelHi: "बेसिक पैक" },
        { amount: 300, labelEn: "Popular Hindi Pack", labelHi: "हिंदी पैक" },
        { amount: 400, labelEn: "HD / Sports Pack", labelHi: "HD / स्पोर्ट्स" },
        { amount: 500, labelEn: "All-Channel Pack", labelHi: "ऑल चैनल पैक" }
      ]
    }
  },

  // ----------------------------------------------------------
  // FORM FILL-UP & DIGITAL SERVICES GUIDE (Edit fees anytime!)
  // ----------------------------------------------------------
  serviceFees: [
    { nameEn: "Govt Job / Exam Form", nameHi: "सरकारी नौकरी / परीक्षा फॉर्म", timeEn: "10–15 min", timeHi: "10–15 मिनट", feeEn: "Confirm on visit*", feeHi: "दुकान पर पूछें*" },
    { nameEn: "PAN Card (New / Correction)", nameHi: "पैन कार्ड (नया / सुधार)", timeEn: "15 min", timeHi: "15 मिनट", feeEn: "Confirm on visit*", feeHi: "दुकान पर पूछें*" },
    { nameEn: "Scholarship & Admission Form", nameHi: "छात्रवृत्ति और कॉलेज फॉर्म", timeEn: "10–15 min", timeHi: "10–15 मिनट", feeEn: "Confirm on visit*", feeHi: "दुकान पर पूछें*" },
    { nameEn: "Resume / Bio-data Typing", nameHi: "रिज़्यूमे / बायो-डाटा टाइपिंग", timeEn: "15–20 min", timeHi: "15–20 मिनट", feeEn: "Confirm on visit*", feeHi: "दुकान पर पूछें*" },
    { nameEn: "Printout / Xerox / Lamination", nameHi: "प्रिंटआउट / ज़ेरॉक्स / लैमिनेशन", timeEn: "Instant", timeHi: "तुरंत", feeEn: "Per page rate", feeHi: "प्रति पेज दर" }
  ],

  // ----------------------------------------------------------
  // CUSTOMER REVIEWS (Sample community feedback — replace with real Google reviews!)
  // ----------------------------------------------------------
  reviews: [
    {
      name: "Amit K.",
      areaEn: "Karjhousa",
      areaHi: "करझौसा",
      rating: 5,
      textEn: "Very helpful for urgent cash withdrawal and exam form fill-up. Everything gets checked properly before submitting.",
      textHi: "तुरंत कैश निकासी और परीक्षा फॉर्म भरने के लिए बहुत मददगार दुकान है। सबमिट करने से पहले सब कुछ ध्यान से चेक करते हैं।"
    },
    {
      name: "Priya S.",
      areaEn: "Banka",
      areaHi: "बांका",
      rating: 5,
      textEn: "Got my kid's notebooks, geometry box, and school shoes in one stop at fair prices.",
      textHi: "बच्चे की कॉपियां, ज्योमेट्री बॉक्स और स्कूल के जूते एक ही जगह सही दाम पर मिल गए।"
    },
    {
      name: "Rakesh M.",
      areaEn: "Nearby Market",
      areaHi: "पास के बाज़ार से",
      rating: 5,
      textEn: "Quick mobile recharge on WhatsApp and polite service every time I visit.",
      textHi: "व्हाट्सएप पर तुरंत मोबाइल रिचार्ज हो जाता है और हर बार अच्छा व्यवहार मिलता है।"
    }
  ],

  // ----------------------------------------------------------
  // FAQ ITEMS
  // ----------------------------------------------------------
  faqs: [
    {
      qEn: "Which banks are supported for Cash Withdrawal (AEPS)?",
      qHi: "कैश निकासी (AEPS) के लिए कौन-कौन से बैंक चलते हैं?",
      aEn: "All major Indian banks linked with Aadhaar (SBI, PNB, Bank of India, HDFC, ICICI, etc.) plus ATM/Debit card withdrawal are supported. Bring your Aadhaar number or card.",
      aHi: "आधार से जुड़े सभी प्रमुख बैंक (SBI, PNB, BOI, HDFC, ICICI आदि) और ATM कार्ड से निकासी उपलब्ध है। अपना आधार नंबर या कार्ड साथ लाएँ।"
    },
    {
      qEn: "Can I order stationery or slippers/shoes on WhatsApp before coming?",
      qHi: "क्या मैं आने से पहले व्हाट्सएप पर कॉपी या चप्पल-जूते बुक कर सकता हूँ?",
      aEn: "Yes! Add items to the Cart on this website and tap Send Order on WhatsApp. We will confirm stock, size, and total price so your bag is ready for pickup.",
      aHi: "हाँ! इस वेबसाइट पर सामान को कार्ट में जोड़ें और व्हाट्सएप पर ऑर्डर भेजें। हम स्टॉक, साइज़ और कुल कीमत कन्फर्म कर देंगे।"
    },
    {
      qEn: "How does Mobile / DTH recharge via WhatsApp work?",
      qHi: "व्हाट्सएप से मोबाइल या DTH रिचार्ज कैसे होता है?",
      aEn: "Pick your operator and plan amount in the Recharge Finder, send it to our WhatsApp, and pay easily by Cash or UPI once we confirm the latest plan rate.",
      aHi: "रिचार्ज फाइंडर में ऑपरेटर और प्लान चुनकर व्हाट्सएप भेजें। लेटेस्ट प्लान कन्फर्म होते ही आप UPI या नकद भुगतान कर सकते हैं।"
    },
    {
      qEn: "What should I bring for online exam or PAN card forms?",
      qHi: "ऑनलाइन परीक्षा या पैन कार्ड फॉर्म के लिए क्या लेकर आना है?",
      aEn: "Use the Document Checklist section above to tick off your Aadhaar, marksheets, photo, signature, and linked mobile number so you don't need a second trip.",
      aHi: "ऊपर दिए गए दस्तावेज़ चेकलिस्ट में आधार, मार्कशीट, फोटो, हस्ताक्षर और लिंक्ड मोबाइल नंबर चेक करके साथ लाएँ।"
    },
    {
      qEn: "Is my OTP or ATM PIN safe?",
      qHi: "क्या मेरा OTP और ATM पिन सुरक्षित रहेगा?",
      aEn: "Never share your OTP or ATM PIN over phone or WhatsApp. Cash withdrawal and verification happen safely right in front of you at the shop counter.",
      aHi: "अपना OTP या ATM पिन कभी भी फोन या व्हाट्सएप पर शेयर न करें। सभी लेनदेन दुकान काउंटर पर आपके सामने सुरक्षित रूप से किए जाते हैं।"
    }
  ]
};
