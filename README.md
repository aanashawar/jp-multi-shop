# JP Multi Shop — Pro Website

Official website for **JP Multi Shop** (Karjhousa, Banka, Bihar).
- **Live Website:** https://aanashawar.github.io/jp-multi-shop/
- **Phone / WhatsApp:** +91 72776 64545
- **Google Maps:** https://maps.app.goo.gl/c7LfLahf9LGsqADQA

## Pro Features Included
- **English / हिंदी instant language switcher** (saved in browser)
- **Stationery, Slippers & Shoes Catalog** with live search, category filter & **WhatsApp Order Cart Drawer**
- **Recharge & Bill Finder** (Jio, Airtel, Vi, BSNL & DTH quick plans → WhatsApp / UPI)
- **UPI Payment Hub** (live scannable QR code generator once you add your `upiId` in `config.js`, or custom QR image via `upiQrImage`, plus Copy UPI ID & Pay in App button)
- **Digital & CSC Services** (Cash Withdrawal AEPS/Card, Money Transfer, Print/Xerox/Lamination, Online Forms, Photo/Ticket Help)
- **Form Fill-Up Document Checklist & Service Time Guide**
- **Shop Gallery, Customer Reviews + Google Rating button, FAQ Accordion & Embedded Google Map**
- **PWA-ready (`manifest.json` + SVG icon)** & **Mobile Sticky Action Bar**

## Turning On Your Live UPI Payment QR
Open `config.js` and add either:
1. `upiId: "yourname@ybl"` (auto-generates a real scannable QR code + Pay in UPI App button), **OR**
2. Save your PhonePe/GPay/Paytm standee photo in `images/my-qr.png` and set `upiQrImage: "images/my-qr.png"`.
