# PrintQuote BD

![PrintQuote BD banner](assets/project-banner.svg)

**Smart Printing Cost Estimator & Order Manager for print shops in Bangladesh.**

Designed in [Figma](https://www.figma.com/design/4N6ZeowjyuCBHpxoplJg7R) and built with vanilla HTML, CSS and JavaScript by **Omayer Islam** — Graphic Designer & Manager at Herar Juty Printers and CSE undergraduate at United International University (UIU), Dhaka.

> Print cost, calculated in seconds. Pick a product, set size and quantity, and get a professional quotation you can save, track and print for your client.

---

## Why I built this

Working in a print shop, I saw the same problem every day: quotations for posters, banners, ID cards, calendars and packaging were calculated by hand or from memory. That is slow, inconsistent between staff members, and hard to track once the client leaves.

PrintQuote BD turns my real printing experience into a product: one calculator with consistent rates, bulk discounts, finishing options, and an order pipeline from **Draft → Sent → Approved → In Production → Delivered**.

## Features

- **15 print products** — Book, Notebook/Khata, Diary, Wall Calendar, Poster, Flyer, Bill/Invoice Book, PVC Banner, Cloth Banner, Sticker, Shopping Bag, Packaging Box, Carton Box, ID Card + Lanyard, Visiting/Business Card
- **"What we print" catalog** — the full range grouped (paper products, large format, packaging, corporate & ID); tap any item to price it instantly
- **Real banner rates** — PVC banner ৳17/sq ft, cloth banner ৳10/sq ft by default (rates vary a little with demand, and the effective per-sq-ft price after bulk discount is shown in the estimate)
- **Paper variants** — Offset/Plain, Art Paper, Glossy, Art Card, Solid/Board, plus GSM thickness (80–300) affecting the price
- **CMYK colour costing** — 1, 2, 3 or 4 colours (full CMYK), each priced differently, with the ink dots visualised
- **Machines & process** — offset/commercial, digital and laser machines explained with illustrations, and the workflow: design → plate making → press → ink mixing → printing → finishing
- **Size guide** — common sizes with demo shapes in inches + centimetres: ID cards (standard CR80 3.375 × 2.125 in / 8.56 × 5.4 cm, event badge, ID-2, visiting card), posters & wall posters (A4–A1, 18 × 24 in), handbills (A6/A5/DL/A4), PVC & cloth banners (3 × 2 ft to 10 × 6 ft, sq ft + price estimate), X banners (60 × 160 cm, 2 × 5 ft, 80 × 180 cm, 3 × 6 ft) and festoons, plus a tap-to-price banner helper (width × height in feet → sq ft, PVC ৳17/sq ft, cloth ৳10/sq ft)
- **Smart pricing engine** — per-square-foot and per-piece pricing, size scaling, material and colour multipliers
- **Finishing & services** — lamination, binding, design service, urgent 24h delivery
- **Automatic bulk discounts** — 5% / 10% / 15% / 20% at 200 / 500 / 1,000 / 5,000 pieces
- **Live visual preview** — the product mock scales proportionally with the size you choose
- **Quotation management** — save quotes with client details, search, filter by status, update the pipeline
- **Dashboard** — order counts and value per stage, active pipeline value
- **Share-ready output** — copy a text summary, print / save as PDF, export all quotes to CSV
- **Shop rate card** — edit every product's rate; saved per shop in the browser and used instantly
- **Advance & due** — set an advance percentage; advance payable and due on delivery are shown everywhere
- **Delivery options** — shop pickup, inside Dhaka, outside Dhaka, courier, with delivery date and **Overdue** badge
- **WhatsApp share** — send the quotation straight to the client's WhatsApp
- **Pipeline chart** — quotation value by stage, at a glance
- **Duplicate & reload** — copy any quote, or load it back into the calculator to edit
- **Payment tracker** — record payments per order; paid, remaining and "Paid in full" at a glance
- **Customer directory** — repeat clients auto-listed from quotations; one tap fills a new quote
- **Monthly revenue chart** — last 6 months, approved to delivered
- **Backup & restore** — export all quotations + rate card as JSON, import on any device
- **Extra discount** — special discount % on top of the automatic bulk discount
- **Light / dark mode** — theme toggle, remembered between visits
- **No backend, no build step** — data lives in `localStorage`; deploy free on GitHub Pages

## Tech stack

| Area | Tools |
|---|---|
| UI/UX design | Figma (user flow, wireframes, design system, interactive prototype) |
| Frontend | HTML5, CSS3 (glassmorphism, responsive grid), Vanilla JavaScript (ES6+) |
| Storage | Browser `localStorage` |
| Deployment | GitHub Pages / Vercel |

## Run locally

```bash
git clone https://github.com/omayer-islam/printquote-bd.git
cd printquote-bd
# then simply open index.html in your browser
# or serve it:
npx serve .
```

## Project structure

```text
printquote-bd/
├── index.html              # Page structure
├── css/
│   └── style.css           # Design system + responsive + print styles
├── js/
│   └── app.js              # Pricing engine, state, dashboard, export
├── assets/
│   ├── favicon.svg
│   ├── project-banner.svg
│   ├── machine-offset.svg
│   ├── machine-digital.svg
│   └── machine-laser.svg
└── docs/
    ├── FIGMA_CASE_STUDY.md # Figma screens, flow, design system
    └── PORTFOLIO_ENTRY.md  # Copy-paste text for portfolio / LinkedIn
```

## Design process (Figma)

1. **Problem & users** — print-shop staff and customers who need a fast, trustworthy quote
2. **User flow** — Choose product → Set size & quantity → Add finishing → See estimate → Save / share → Track order
3. **Wireframes** — low-fidelity layout for calculator, summary, dashboard and quote list
4. **Design system** — dark glass UI, teal-to-violet gradient, 18px radius cards, pill buttons
5. **Hi-fi screens + prototype** — desktop and mobile frames with a clickable flow
6. **Build** — the Figma design implemented 1:1 in HTML/CSS/JS

Full detail: [`docs/FIGMA_CASE_STUDY.md`](docs/FIGMA_CASE_STUDY.md)

## Version 6 — separate pages, fresh landing

The one-page layout became a proper multi-page app (hash routing, back-button friendly): **Home / What We Print** (animated hero, CTAs, catalog, contact card), **Size Guide**, **Calculator**, **Machines & Process**, **Dashboard** (pipeline, charts, customers), **Quotations**, and **Rate Card & Settings** (rates, shop contact number, backup/restore). A clear notice — দাম পরিবর্তনশীল (price varies with paper, ink/colour, labour, quantity and delivery; confirm with the shop before ordering) — now appears on the landing page, calculator, estimate, and in copied/WhatsApp/printed quotations. All saved quotations, rates and settings carry over unchanged.

## Roadmap

- [ ] Bengali / English language toggle
- [x] Editable rate card per shop
- [x] WhatsApp share for quotations
- [ ] Customer-facing order tracking page
- [ ] Backend with accounts for multiple shops

## Author

**Omayer Islam** — Dhaka, Bangladesh
Graphic Designer & Manager, Herar Juty Printers · Organising Secretary, UIU APP Forum · CSE, United International University

- LinkedIn: https://www.linkedin.com/in/omayer-islam
- Figma case study: https://www.figma.com/design/4N6ZeowjyuCBHpxoplJg7R
- GitHub: https://github.com/omayer-islam/printquote-bd
- Live demo: https://omayer-islam.github.io/printquote-bd/

## License

MIT — free to use and adapt. Demo rates are estimates only and vary with demand, paper and quantity; confirm final prices with your print shop.
