// NOTE (v5): Size Guide section added to web app 2026-12-28 — add a Size Guide card/frame alongside v4 when Figma allowance resets.
// PrintQuote BD — Figma v4 finish script (run via use_figma on file 4N6ZeowjyuCBHpxoplJg7R)
// Audits all pages for outdated text, fixes it, and creates the "New Features — v4" frame on page 02.
const changes = [];
const replacements = [
  [/10 print products/g, "15 print products"],
  [/10 products/g, "15 products"],
  [/10-product/g, "15-product"],
  [/৳\s?45/g, "৳17"],
  [/GitHub\s*[—-]\s*Coming Soon/g, "Live: omayer-islam.github.io/printquote-bd"],
  [/Coming Soon/g, "Live now"],
];
for (const page of figma.root.children) {
  await figma.setCurrentPageAsync(page);
  const texts = page.findAll(n => n.type === "TEXT");
  for (const t of texts) {
    let s = t.characters, orig = s;
    for (const [re, rep] of replacements) s = s.replace(re, rep);
    if (s !== orig) {
      try { await figma.loadFontAsync(t.fontName); } catch (e) {}
      t.characters = s;
      changes.push({ page: page.name, node: t.id, from: orig.slice(0, 80), to: s.slice(0, 80) });
    }
  }
}
// --- v4 frame on page 02 ---
const page02 = figma.root.children.find(p => p.name.includes("02")) || figma.root.children[1];
await figma.setCurrentPageAsync(page02);
let frame = page02.children.find(n => n.name === "New Features — v4");
let created = false;
if (!frame) {
  created = true;
  await figma.loadFontAsync({ family: "Inter", style: "Regular" });
  await figma.loadFontAsync({ family: "Inter", style: "Bold" });
  await figma.loadFontAsync({ family: "Inter", style: "Semi Bold" });
  const C = (hex) => { const n = parseInt(hex.slice(1), 16); return { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 }; };
  const solid = (hex, op) => [{ type: "SOLID", color: C(hex), opacity: op === undefined ? 1 : op }];
  frame = figma.createFrame();
  frame.name = "New Features — v4";
  frame.x = 6160; frame.y = 0; frame.resize(1600, 1250);
  frame.fills = solid("#070B14");
  page02.appendChild(frame);
  const txt = (str, x, y, size, color, style, w) => {
    const t = figma.createText();
    t.fontName = { family: "Inter", style: style || "Regular" };
    t.characters = str; t.fontSize = size; t.fills = solid(color);
    t.x = x; t.y = y; if (w) { t.resize(w, t.height); t.textAutoResize = "HEIGHT"; }
    frame.appendChild(t); return t;
  };
  const card = (x, y, w, h, title, body) => {
    const r = figma.createRectangle();
    r.x = x; r.y = y; r.resize(w, h); r.cornerRadius = 20;
    r.fills = solid("#10182B"); r.strokes = solid("#38E1C6", 0.35); r.strokeWeight = 1;
    frame.appendChild(r);
    txt(title, x + 28, y + 24, 26, "#38E1C6", "Bold", w - 56);
    txt(body, x + 28, y + 70, 20, "#EEF2FF", "Regular", w - 56);
  };
  txt("New Features — v4", 70, 55, 54, "#EEF2FF", "Bold");
  txt("Real printing knowledge from Herar Juty Printers, built into PrintQuote BD", 70, 130, 24, "#9AA7C7");
  card(70, 200, 700, 250, "What We Print — 15 products",
    "Book · Notebook/Khata · Diary · Wall Calendar · Poster · Flyer · Bill Book · PVC Banner · Cloth Banner · Sticker · Shopping Bag · Packaging Box · Carton Box · ID Card + Lanyard · Visiting Card\nPlus: Ribbon · T-Shirt · Key Ring · Mug · Letterhead · Envelope · Invitation · Certificate · Billboard · Signage");
  card(830, 200, 700, 250, "Real banner rates",
    "PVC Banner — ৳17 / sq ft\nCloth Banner — ৳10 / sq ft\nRates vary a little with demand. Quantity up = unit price down: bulk discount 5% (200+) · 10% (500+) · 15% (1,000+) · 20% (5,000+), with effective ৳/sq ft shown in the estimate.");
  card(70, 490, 700, 250, "Paper type + GSM pricing",
    "Paper: Offset/Plain · Art Paper · Glossy · Art Card · Solid/Board\nThickness: 80 · 100 · 120 · 150 · 250 · 300 GSM\nThicker, premium paper costs more — the calculator prices it instantly.");
  card(830, 490, 700, 250, "1–4 colour CMYK costing",
    "1 colour · 2 colours · 3 colours · 4 colours (full CMYK)\n● Cyan   ● Magenta   ● Yellow   ● Black\nEach colour count has its own costing — fewer colours, lower price.");
  card(70, 780, 1460, 300, "Machines & how your print is made",
    "Heat Press — ribbon print + T-shirt print\nDigital Colour Machine (bizhub) — colour print + exact colour proof before the full run\nFour Colour (CMYK) Offset — all 4 colours together\n1 & 2 Colour Offset — economical one/two-colour jobs\nAlso in our press: ID card printer · key-ring making machine · mug heat press · cutting · lamination · binding\n\nWorkflow: Design ready → Plate making → Plate to press (chhapakhana) → Ink mixing per colour palette → Printing → Finishing & delivery");
  txt("Live demo: omayer-islam.github.io/printquote-bd   ·   GitHub: github.com/omayer-islam/printquote-bd", 70, 1130, 22, "#38E1C6", "Semi Bold");
  // CMYK dots
  const dotCols = ["#00AEEF", "#EC008C", "#FFF200", "#EEF2FF"];
  dotCols.forEach((hex, i) => {
    const e = figma.createEllipse();
    e.x = 858 + i * 46; e.y = 690; e.resize(30, 30); e.fills = solid(hex);
    frame.appendChild(e);
  });
}
return { textChanges: changes, v4Frame: { id: frame.id, created, x: frame.x, y: frame.y, w: frame.width, h: frame.height },
  pages: figma.root.children.map(p => ({ name: p.name, frames: p.children.map(c => c.name) })) };
