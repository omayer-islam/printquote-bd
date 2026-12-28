# PrintQuote BD — Figma UI/UX Case Study

**Project:** Smart Printing Cost Estimator & Order Manager
**Designer:** Omayer Islam (Graphic Designer & Manager, Herar Juty Printers · CSE, UIU)
**Tools:** Figma, HTML, CSS, JavaScript
**Platform:** Responsive web (desktop + mobile)

---

## 1. Problem

In Bangladeshi print shops, quotations are usually calculated by hand or from memory.
This creates three problems:

1. **Slow** — every quote takes minutes of manual maths (size × rate × quantity + finishing).
2. **Inconsistent** — different staff members quote different prices for the same job.
3. **Untracked** — once a client leaves, nobody knows which quotes were sent, approved or delivered.

## 2. Target users

- **Print-shop staff / managers** who quote dozens of jobs a day
- **Corporate & event clients** (forums, clubs, brands) ordering ID cards, banners, calendars and packaging in bulk
- **Walk-in customers** who want a clear price before committing

## 3. User flow

```text
Home / Hero
   │
   ▼
Choose product ──► Set size & quantity ──► Material, colour, finishing
   │                                              │
   │                                              ▼
   │                                      Live estimate + preview
   │                                              │
   └────────────── Save quotation ◄───────────────┘
                          │
              ┌───────────┼────────────┐
              ▼           ▼            ▼
         Copy summary  Print/PDF   Track in pipeline
                                  Draft → Sent → Approved
                                  → In Production → Delivered
```

## 4. Figma file structure (pages)

| Page | Contents |
|---|---|
| `01 Cover` | Project title, banner, author, one-line pitch |
| `02 Problem & Users` | Problem statement, target users, goals |
| `03 User Flow` | Flow diagram (above) |
| `04 Wireframes` | Low-fi grey-box layout: calculator, summary, dashboard, list, mobile |
| `05 Design System` | Colours, typography, buttons, inputs, cards, badges, spacing |
| `06 Hi-Fi Desktop` | 1440px frames: Hero, Calculator + Live Estimate, Dashboard, Saved Quotations |
| `07 Hi-Fi Mobile` | 390px frames: stacked calculator, sticky total, quote cards |
| `08 Prototype` | Clickable flow: product → estimate → save → pipeline |
| `09 Case Study` | Before/after, decisions, what I learned, roadmap |

## 5. Design system

### Colours
| Token | Hex | Use |
|---|---|---|
| Background | `#070B14` | Page background |
| Surface | `rgba(255,255,255,0.045)` | Glass cards |
| Border | `rgba(255,255,255,0.12)` | Card / input borders |
| Text | `#EEF2FF` | Primary text |
| Muted | `#9AA7C7` | Secondary text |
| Accent | `#38E1C6` | Primary actions, totals, glow |
| Accent 2 | `#7C6CFF` | Gradient partner |
| Danger | `#FF6B81` | Delete actions |

Gradient: `linear-gradient(135deg, #38E1C6, #7C6CFF)` — used for logo, primary button, preview mock and headline accent.

### Typography
- Font: Segoe UI / Inter-style system sans
- H1: 64px bold, tight leading · H2: 20px · Body: 16px · Small/meta: 14px muted
- Eyebrow labels: 12px, uppercase, 0.22em letter-spacing, accent colour

### Components
- **Button / Primary** — gradient pill, dark text, soft glow shadow
- **Button / Ghost** — glass pill, 1px border
- **Input / Select / Textarea** — dark fill, 12px radius, accent focus ring
- **Card** — glass surface, 18px radius, 26px padding
- **Stat card** — big accent number + muted label
- **Status badge** — teal tint pill (Draft / Sent / Approved / In Production / Delivered)
- **Quote card** — client, meta line, amount, status dropdown, delete
- **Preview mock** — gradient rectangle that scales with the chosen print size

### Spacing & layout
- Max content width 1180px, 22px gutters, 8px spacing scale
- Calculator grid: form 1.15fr / summary 0.85fr, summary sticky on desktop
- Breakpoints: 880px (single column), 560px (stacked fields)

## 6. Key design decisions

1. **Live estimate, always visible** — price updates on every keystroke; the summary card sticks while scrolling so the total is never lost.
2. **Proportional preview** — customers understand size visually, not just as numbers.
3. **Bulk discount is automatic and shown** — builds trust; clients see exactly why 1,000 pieces cost less per piece.
4. **Pipeline, not just a list** — status stages mirror how a real print shop works.
5. **Dark glass + glow** — matches my portfolio identity and makes the product feel premium for corporate clients.

## 7. Outcome

- A working product, not only a design: the Figma screens are implemented 1:1 in HTML/CSS/JS
- Quotations that took minutes by hand now take seconds, with a printable, shareable summary
- Ready to deploy free on GitHub Pages and to extend (Bengali toggle, WhatsApp share, shop rate cards)

## 8. What I learned

- Designing from a real workplace problem produces stronger UX decisions than copying a template
- Pricing logic is a design problem too: what to show, what to automate, and how to explain discounts
- A small design system (tokens + 8 components) keeps a whole product consistent


## 9. Version 2 — more features

Added after the first release, in both the Figma file (page `02 Hi-Fi Desktop`, frame **New Features — v2**) and the working web app:

- **Shop rate card** — every product rate is editable and saved per shop
- **WhatsApp share** — quotation sent straight to the client's WhatsApp
- **Advance & due** — advance percentage, advance payable, due on delivery
- **Delivery options & date** — pickup / inside Dhaka / outside Dhaka / courier, with an Overdue badge
- **Pipeline chart** — quotation value by stage
- **Duplicate & reload** — copy a quote or load it back into the calculator


## 10. Version 3 — business tools

Added in both the Figma file (page `02 Hi-Fi Desktop`, frame **New Features — v3**) and the web app:

- **Payment tracker** — payments per order, paid/remaining, "Paid in full" badge
- **Customer directory** — auto-built from quotations, one-tap reuse for repeat clients
- **Monthly revenue chart** — last 6 months (approved, in production, delivered)
- **Backup & restore** — JSON export/import of quotations and rate card
- **Extra discount** — manual % on top of automatic bulk discount
- **Light / dark mode** — persisted theme toggle

## 11. Version 4 — real print-shop knowledge

Added from my own printing experience to the web app (live at https://omayer-islam.github.io/printquote-bd/). The matching Figma frame (**New Features — v4**, page `02 Hi-Fi Desktop`) is designed and ready in `docs/figma-v4-script.js`, pending the Figma Starter plan MCP allowance reset:

- **15 products + "What we print" catalog** — books, notebooks/khata, bill/invoice books, cloth banners and carton boxes joined the calculator; the full range (paper products, large format, packaging, corporate & ID) is listed in a tappable catalog
- **Real banner pricing** — PVC banner ৳17/sq ft, cloth banner ৳10/sq ft, varying a little with demand; the effective per-sq-ft price after bulk discount is shown, because unit price falls as quantity rises
- **Paper variants** — Offset/Plain, Art Paper, Glossy, Art Card, Solid/Board, and GSM thickness 80/100/120/150/250/300, each affecting cost
- **CMYK colour costing** — 1/2/3/4 colour options with different multipliers and Cyan/Magenta/Yellow/Black ink dots visualised
- **Machines & process section** — real machine photos: heat press (ribbon + T-shirt print), digital colour machine (colour print + exact colour proof), four-colour CMYK offset, and 1 & 2 colour offset; also ID card printer, key-ring machine and mug heat press. Real workflow: design ready → plate making → plate to press (chhapakhana) → ink mixing per colour palette → printing → finishing & delivery

## 12. Version 5 — size guide

Customers often don't know what size to order, so the web app now has a **Size Guide** section (after "What we print", before the calculator): ID cards (standard CR80 3.375 × 2.125 in = 8.56 × 5.4 cm, portrait & landscape; 4 × 3 in event badge; ID-2; visiting card), posters/wall posters (A4, A3, 18 × 24 in, A2, A1), handbills (A6, A5 standard street handbill, DL, A4), PVC/cloth banners (3 × 2 ft … 7 × 4 ft = 28 sq ft … 10 × 6 ft, with sq ft and ৳17/৳10 estimates), X banners (60 × 160 cm, 2 × 5 ft, 80 × 180 cm, 3 × 6 ft) and festoons (3 × 1 ft to 10 × 3 ft) — every size in inches and centimetres with a proportional demo shape and a "used for" note, plus a tap-to-price banner helper. Common/standard sizes; custom sizes confirmed with the shop. The Size Guide should join the pending Figma v4 frame work (Starter MCP limit) when that allowance resets.

## 13. Version 6 — multi-page redesign

Feedback: everything crammed into one page felt messy ("massacre"). The web app is now a multi-page SPA with hash routing (`#/home`, `#/size-guide`, `#/calculator`, `#/machines`, `#/dashboard`, `#/quotations`, `#/rate-card`): one page visible at a time, active nav state, page-transition animation (reduced-motion respected), scroll-to-top on change, and a horizontally scrolling nav on mobile. The Home landing got an animated gradient hero, CTA buttons, feature chips, staggered catalog reveal and hover lift. A price-variable notice (দাম পরিবর্তনশীল — depends on paper, ink/colour, labour, quantity, delivery; confirm before ordering) is shown on Home, Calculator and the estimate, and included in copy/WhatsApp/print quotations. Shop contact (name + phone/WhatsApp) is editable in Rate Card settings, saved locally, and shown on Home and quotations when set — no number is hard-coded. Backup/restore moved to Rate Card settings; customers moved to Dashboard. All localStorage data remains compatible. The Figma file should mirror this multi-page structure (one frame per page) when the Starter MCP allowance resets — the pending v4 frame work is scheduled for 2026-12-29.
