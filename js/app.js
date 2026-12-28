"use strict";

/* ============================================================
   PrintQuote BD — Smart Printing Cost Estimator & Order Manager
   Author: Omayer Islam
   Vanilla JavaScript. No frameworks, no build step.
   Data is stored in the browser with localStorage.
   ============================================================ */

/* ---------- Product catalogue ----------
   pricing: "sqft"  -> rate is BDT per square foot
            "piece" -> rate is BDT per piece at the base size,
                       scaled by area relative to the base size
   minQty:  minimum order quantity (auto-applied with a hint)
------------------------------------------------ */
const PRODUCTS = [
  { id: "poster",    name: "Poster",          pricing: "sqft",  rate: 55,  minQty: 10, paper: true,
    sizes: [["12 × 18 inch", 12, 18], ["18 × 24 inch", 18, 24], ["24 × 36 inch", 24, 36]],
    hint: "Glossy poster paper. Great for events, campaigns and shop displays." },
  { id: "banner",    name: "PVC Banner",      pricing: "sqft",  rate: 17,  minQty: 1,
    sizes: [["3 × 2 ft", 36, 24], ["6 × 3 ft", 72, 36], ["10 × 4 ft", 120, 48]],
    hint: "Weatherproof PVC with eyelets. ৳17 per sq ft (varies a little with demand; more quantity = lower unit price)." },
  { id: "idcard",    name: "ID Card + Lanyard", pricing: "piece", rate: 120, minQty: 20, base: [2.13, 3.38],
    sizes: [["Standard CR80", 2.13, 3.38]],
    hint: "PVC card with printed lanyard and holder. Perfect for forums and offices." },
  { id: "calendar",  name: "Wall Calendar",   pricing: "piece", rate: 180, minQty: 50, paper: true, base: [11, 17],
    sizes: [["11 × 17 inch", 11, 17], ["17 × 24 inch", 17, 24]],
    hint: "12-page calendar with spiral binding included in finishing options." },
  { id: "diary",     name: "Diary / Notebook", pricing: "piece", rate: 320, minQty: 50, paper: true, base: [5.8, 8.3],
    sizes: [["A5 (5.8 × 8.3 inch)", 5.8, 8.3], ["A4 (8.3 × 11.7 inch)", 8.3, 11.7]],
    hint: "Hard-cover diary — a favourite corporate New Year gift." },
  { id: "sticker",   name: "Sticker",         pricing: "sqft",  rate: 90,  minQty: 50,
    sizes: [["2 × 2 inch", 2, 2], ["3 × 3 inch", 3, 3], ["4 × 6 inch", 4, 6]],
    hint: "Die-cut vinyl sticker, water resistant." },
  { id: "bag",       name: "Shopping Bag",    pricing: "piece", rate: 65,  minQty: 100, paper: true, base: [12, 16],
    sizes: [["12 × 16 inch", 12, 16], ["16 × 20 inch", 16, 20]],
    hint: "Printed paper shopping bag with rope handle." },
  { id: "box",       name: "Packaging Box",   pricing: "piece", rate: 95,  minQty: 100, paper: true, base: [8, 8],
    sizes: [["8 × 8 inch (flat)", 8, 8], ["12 × 12 inch (flat)", 12, 12]],
    hint: "Custom printed carton / product packaging box." },
  { id: "bizcard",   name: "Business Card",   pricing: "piece", rate: 6,   minQty: 100, paper: true, base: [3.5, 2],
    sizes: [["3.5 × 2 inch", 3.5, 2]],
    hint: "300gsm matte card. Add lamination for a premium feel." },
  { id: "flyer",     name: "Flyer / Leaflet", pricing: "piece", rate: 9,   minQty: 200, paper: true, base: [5.8, 8.3],
    sizes: [["A5 (5.8 × 8.3 inch)", 5.8, 8.3], ["A4 (8.3 × 11.7 inch)", 8.3, 11.7]],
    hint: "150gsm art paper flyer for promotions and events." },
  { id: "clothbanner", name: "Cloth Banner",  pricing: "sqft",  rate: 10,  minQty: 1,
    sizes: [["3 × 2 ft", 36, 24], ["6 × 3 ft", 72, 36], ["10 × 4 ft", 120, 48]],
    hint: "Printed cloth banner — the newer, economical banner. ৳10 per sq ft (varies a little; more quantity = lower unit price)." },
  { id: "book",      name: "Book",            pricing: "piece", rate: 350, minQty: 100, paper: true, base: [5.8, 8.3],
    sizes: [["A5 (5.8 × 8.3 inch)", 5.8, 8.3], ["A4 (8.3 × 11.7 inch)", 8.3, 11.7]],
    hint: "Printed book with cover — price per copy at base size; pages and binding change the final quote." },
  { id: "notebook",  name: "Notebook / Khata", pricing: "piece", rate: 85, minQty: 100, paper: true, base: [8.3, 11.7],
    sizes: [["A4 khata (8.3 × 11.7 inch)", 8.3, 11.7], ["A5 notebook (5.8 × 8.3 inch)", 5.8, 8.3]],
    hint: "Exercise khata / notebook with printed cover — school, office and corporate editions." },
  { id: "billbook",  name: "Bill / Invoice Book", pricing: "piece", rate: 180, minQty: 50, paper: true, base: [8.5, 5.5],
    sizes: [["8.5 × 5.5 inch", 8.5, 5.5], ["A5 (5.8 × 8.3 inch)", 5.8, 8.3]],
    hint: "Duplicate / triplicate bill and invoice books with numbering, for shops and offices." },
  { id: "carton",    name: "Carton Box",      pricing: "piece", rate: 140, minQty: 100, paper: true, base: [12, 12],
    sizes: [["12 × 12 inch (flat)", 12, 12], ["18 × 18 inch (flat)", 18, 18]],
    hint: "Corrugated carton box for packing and shipping, printed with your brand." },
];

/* Paper types & thickness (GSM) — costing rises with better paper and higher GSM. */
const PAPER_TYPES = [
  { id: "offset",   name: "Offset / Plain paper", mult: 1 },
  { id: "artpaper", name: "Art Paper",            mult: 1.18 },
  { id: "glossy",   name: "Glossy paper",         mult: 1.28 },
  { id: "artcard",  name: "Art Card",             mult: 1.35 },
  { id: "solid",    name: "Solid / Board",        mult: 1.45 },
];
const GSM_OPTIONS = [
  { gsm: 80,  mult: 1 },    { gsm: 100, mult: 1.08 },
  { gsm: 120, mult: 1.16 }, { gsm: 150, mult: 1.28 },
  { gsm: 250, mult: 1.5 },  { gsm: 300, mult: 1.65 },
];
/* Print colour count — each extra ink (plate) adds cost. 4 = full CMYK. */
const COLOUR_MULT = { 1: 0.55, 2: 0.75, 3: 0.9, 4: 1 };
const INKS = [["C", "Cyan"], ["M", "Magenta"], ["Y", "Yellow"], ["K", "Black"]];
const ACTIVE_INKS = { 1: ["K"], 2: ["C", "K"], 3: ["C", "M", "Y"], 4: ["C", "M", "Y", "K"] };
const paperTypeOf = (id) => PAPER_TYPES.find((t) => t.id === id) || PAPER_TYPES[0];
const gsmOf = (gsm) => GSM_OPTIONS.find((g) => g.gsm === Number(gsm)) || GSM_OPTIONS[0];

const STATUSES = ["Draft", "Sent", "Approved", "In Production", "Delivered"];
const STORAGE_KEY = "printquote-bd-quotes-v1";
const RATES_KEY = "printquote-bd-rates-v1";

/* Shop-specific rates, editable in the Rate Card section. */
let customRates = (() => {
  try { return JSON.parse(localStorage.getItem(RATES_KEY)) || {}; }
  catch (e) { return {}; }
})();
const CONTACT_KEY = "printquote-bd-contact-v1";
const PRICE_NOTICE = "দাম পরিবর্তনশীল — কাগজ, রং/কালি, লেবার, পরিমাণ ও ডেলিভারির উপর নির্ভর করে final price বদলাতে পারে। Order এর আগে shop থেকে confirm করে নিন।";
let shopContact = (() => {
  try { return JSON.parse(localStorage.getItem(CONTACT_KEY)) || {}; }
  catch (e) { return {}; }
})();
const rateFor = (product) =>
  Number(customRates[product.id]) > 0 ? Number(customRates[product.id]) : product.rate;

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);
const bdt = (n) =>
  "৳" + Math.round(n).toLocaleString("en-IN");

function bulkDiscountRate(qty) {
  if (qty >= 5000) return 0.20;
  if (qty >= 1000) return 0.15;
  if (qty >= 500)  return 0.10;
  if (qty >= 200)  return 0.05;
  return 0;
}

/* ---------- State ---------- */
let quotes = loadQuotes();

function loadQuotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* storage unavailable — fall through to demo data */ }

  // First visit: seed demo quotations so the dashboard is alive.
  const now = Date.now();
  return [
    { id: "PQ-DEMO-1", client: "UIU APP Forum", phone: "", product: "ID Card + Lanyard",
      size: "2.13 × 3.38 inch", qty: 150, total: 16200, status: "In Production",
      notes: "Orientation programme", createdAt: now - 86400000 * 2 },
    { id: "PQ-DEMO-2", client: "Smart Mehendi", phone: "", product: "Packaging Box",
      size: "8 × 8 inch", qty: 1000, total: 80750, status: "Approved",
      notes: "Eid campaign packaging", createdAt: now - 86400000 },
    { id: "PQ-DEMO-3", client: "Local Restaurant", phone: "", product: "PVC Banner",
      size: "72 × 36 inch", qty: 2, total: 612, status: "Delivered",
      notes: "", createdAt: now - 86400000 * 5 },
  ];
}

function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes)); } catch (e) {}
}

/* ---------- Calculator ---------- */
function currentProduct() {
  return PRODUCTS.find((p) => p.id === $("product").value) || PRODUCTS[0];
}

function fillPaperOptions() {
  $("paperType").innerHTML = PAPER_TYPES
    .map((t) => `<option value="${t.id}">${t.name}${t.mult > 1 ? ` (+${Math.round((t.mult - 1) * 100)}%)` : " (included)"}</option>`)
    .join("");
  $("gsm").innerHTML = GSM_OPTIONS
    .map((g) => `<option value="${g.gsm}">${g.gsm} GSM${g.mult > 1 ? ` (+${Math.round((g.mult - 1) * 100)}%)` : " (standard)"}</option>`)
    .join("");
}

function fillProducts() {
  $("product").innerHTML = PRODUCTS
    .map((p) => `<option value="${p.id}">${p.name}</option>`)
    .join("");
  fillSizes();
}

function fillSizes() {
  const p = currentProduct();
  $("sizePreset").innerHTML =
    p.sizes.map((s, i) => `<option value="${i}">${s[0]}</option>`).join("") +
    `<option value="custom">Custom size…</option>`;
  applyPreset();
  $("productHint").textContent =
    `${p.hint} Minimum order: ${p.minQty} piece${p.minQty > 1 ? "s" : ""}.`;
  if (Number($("quantity").value) < p.minQty) $("quantity").value = p.minQty;
  const paperApplies = !!p.paper;
  $("paperType").disabled = !paperApplies;
  $("gsm").disabled = !paperApplies;
  $("paperHint").textContent = paperApplies
    ? "Paper type and GSM (thickness) change the cost — thicker, better paper costs more."
    : "Paper options do not apply to this product (priced by material / square foot).";
}

function applyPreset() {
  const p = currentProduct();
  const v = $("sizePreset").value;
  const custom = v === "custom";
  $("customSize").style.display = custom ? "" : "none";
  if (!custom) {
    const [, w, h] = p.sizes[Number(v)] || p.sizes[0];
    $("width").value = w;
    $("height").value = h;
  }
}

const qtySafe = (q) => Number(q) > 0;

/* Pure pricing engine — easy to unit-test and reuse. */
function calculate(input) {
  const p = input.product;
  const areaSqFt = (input.width * input.height) / 144;

  let unitPrice;
  if (p.pricing === "sqft") {
    unitPrice = Math.max(areaSqFt, 0.05) * rateFor(p);
  } else {
    const baseArea = p.base[0] * p.base[1];
    unitPrice = rateFor(p) * ((input.width * input.height) / baseArea);
  }
  unitPrice *= input.material * input.colour;

  const printCost = unitPrice * input.qty;
  const finishingPerPiece =
    (input.lamination ? 8 : 0) + (input.binding ? 25 : 0);
  const finishingCost = finishingPerPiece * input.qty;
  const designFee = input.designService ? 500 : 0;

  const subtotal = printCost + finishingCost + designFee;
  const discountRate = bulkDiscountRate(input.qty);
  const discount = subtotal * discountRate;
  const extraDiscount = (subtotal - discount) * ((input.extraDiscountPct || 0) / 100);
  const urgentFee = input.urgent ? (subtotal - discount - extraDiscount) * 0.25 : 0;
  const deliveryFee = input.delivery || 0;
  const total = subtotal - discount - extraDiscount + urgentFee + deliveryFee;
  const advance = total * ((input.advancePct ?? 50) / 100);
  const due = total - advance;

  const effectiveUnit = qtySafe(input.qty) ? (total - deliveryFee) / input.qty : 0;
  const effectiveSqFt = areaSqFt > 0 ? effectiveUnit / areaSqFt : 0;
  return { unitPrice, printCost, finishingCost, designFee,
           subtotal, discountRate, discount, extraDiscount, urgentFee, deliveryFee,
           total, advance, due, effectiveUnit, effectiveSqFt, areaSqFt };
}

function readInput() {
  const p = currentProduct();
  const qty = Math.max(1, Math.floor(Number($("quantity").value) || 1));
  return {
    product: p,
    width: Math.max(0.5, Number($("width").value) || 1),
    height: Math.max(0.5, Number($("height").value) || 1),
    qty,
    paperType: $("paperType").value,
    gsm: Number($("gsm").value),
    colourCount: Number($("colourCount").value) || 4,
    material: p.paper ? paperTypeOf($("paperType").value).mult * gsmOf($("gsm").value).mult : 1,
    colour: COLOUR_MULT[Number($("colourCount").value) || 4],
    lamination: $("lamination").checked,
    binding: $("binding").checked,
    designService: $("designService").checked,
    urgent: $("urgent").checked,
    delivery: Number($("delivery").value) || 0,
    advancePct: Math.min(100, Math.max(0, Number($("advancePct").value) || 0)),
    extraDiscountPct: Math.min(90, Math.max(0, Number($("extraDiscountPct").value) || 0)),
  };
}

function renderEstimate() {
  const input = readInput();
  const r = calculate(input);
  const p = input.product;

  // Proportional preview (max 170px on the long side)
  const scale = 170 / Math.max(input.width, input.height);
  const preview = $("preview");
  preview.style.width = Math.max(70, input.width * scale) + "px";
  preview.style.height = Math.max(56, input.height * scale) + "px";
  $("previewName").textContent = p.name;
  $("previewSize").textContent = `${input.width} × ${input.height} inch`;

  const activeInks = ACTIVE_INKS[input.colourCount] || ACTIVE_INKS[4];
  document.querySelectorAll(".cmyk-dot").forEach((dot) =>
    dot.classList.toggle("on", activeInks.includes(dot.dataset.ink)));
  $("cmykLabel").textContent = input.colourCount === 4
    ? "4 colours — Cyan · Magenta · Yellow · Black (full colour CMYK)"
    : `${input.colourCount} colour${input.colourCount > 1 ? "s" : ""} — ${INKS.filter(([k]) => activeInks.includes(k)).map(([, n]) => n).join(" · ")}`;

  const rows = [
    [`Print (${bdt(r.unitPrice)} × ${input.qty.toLocaleString()})`, bdt(r.printCost)],
  ];
  if (p.paper) {
    rows.push([`Paper: ${paperTypeOf(input.paperType).name} · ${input.gsm} GSM`, "included above"]);
  }
  rows.push([`Colours: ${input.colourCount}${input.colourCount === 4 ? " (CMYK full colour)" : ""}`, "included above"]);
  if (r.finishingCost) rows.push(["Finishing", bdt(r.finishingCost)]);
  if (r.designFee) rows.push(["Design service", bdt(r.designFee)]);
  rows.push(["Subtotal", bdt(r.subtotal)]);
  if (r.discount) {
    rows.push([`Bulk discount (${r.discountRate * 100}%)`, "− " + bdt(r.discount), "discount"]);
  }
  if (r.extraDiscount) rows.push([`Extra discount (${input.extraDiscountPct}%)`, "− " + bdt(r.extraDiscount), "discount"]);
  if (r.urgentFee) rows.push(["Urgent delivery (+25%)", bdt(r.urgentFee)]);
  if (r.deliveryFee) rows.push(["Delivery charge", bdt(r.deliveryFee)]);

  $("breakdown").innerHTML = rows
    .map(([label, value, cls]) =>
      `<div class="${cls || ""}"><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");

  $("grandTotal").textContent = bdt(r.total);
  $("perPiece").textContent =
    `≈ ${bdt(r.total / input.qty)} per piece · ${input.qty.toLocaleString()} pieces` +
    (p.pricing === "sqft" ? ` · effective ${bdt(r.effectiveSqFt)}/sq ft after discounts` : "") +
    ` · Advance ${bdt(r.advance)} · Due ${bdt(r.due)}`;

  return { input, result: r };
}

/* ---------- Save / list quotations ---------- */
function toast(msg) {
  $("toast").textContent = msg;
  setTimeout(() => { $("toast").textContent = ""; }, 3500);
}

function saveQuote() {
  const { input, result } = renderEstimate();
  const client = $("clientName").value.trim() || "Walk-in client";
  const quote = {
    id: "PQ-" + new Date().getFullYear() + "-" +
        String(Math.floor(1000 + Math.random() * 9000)),
    client,
    phone: $("clientPhone").value.trim(),
    product: input.product.name,
    spec: `${input.product.paper ? paperTypeOf(input.paperType).name + " " + input.gsm + "GSM · " : ""}${input.colourCount} colour${input.colourCount === 4 ? " CMYK" : ""}`,
    size: `${input.width} × ${input.height} inch`,
    qty: input.qty,
    total: Math.round(result.total),
    advance: Math.round(result.advance),
    due: Math.round(result.due),
    deliveryDate: $("deliveryDate").value || "",
    config: {
      productId: input.product.id, width: input.width, height: input.height,
      material: input.material, colour: input.colour,
      paperType: input.paperType, gsm: input.gsm, colourCount: input.colourCount,
      lamination: input.lamination, binding: input.binding,
      designService: input.designService, urgent: input.urgent,
      delivery: input.delivery, advancePct: input.advancePct,
      extraDiscountPct: input.extraDiscountPct,
    },
    status: "Draft",
    notes: $("notes").value.trim(),
    createdAt: Date.now(),
  };
  quotes.unshift(quote);
  persist();
  renderAll();
  toast(`Saved ${quote.id} for ${client} — ${bdt(quote.total)}`);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

const paidOf = (item) =>
  (item.payments || []).reduce((sum, pay) => sum + (Number(pay.amount) || 0), 0);
const remainingOf = (item) => Math.max(0, item.total - paidOf(item));

function renderQuotes() {
  const q = $("search").value.trim().toLowerCase();
  const status = $("statusFilter").value;
  const visible = quotes.filter((item) =>
    (status === "all" || item.status === status) &&
    (!q || [item.id, item.client, item.product].join(" ").toLowerCase().includes(q)));

  $("emptyState").hidden = visible.length > 0;
  const today = new Date().toISOString().slice(0, 10);
  $("quoteList").innerHTML = visible.map((item) => `
    <article class="quote">
      <div>
        <h3>${escapeHtml(item.client)} <span class="badge">${escapeHtml(item.status)}</span>
          ${item.deliveryDate && item.deliveryDate < today && item.status !== "Delivered"
            ? '<span class="badge badge-overdue">Overdue</span>' : ""}
          ${remainingOf(item) <= 0 && item.total > 0
            ? '<span class="badge badge-paid">Paid in full</span>' : ""}</h3>
        <p class="meta">${item.id} · ${escapeHtml(item.product)} · ${escapeHtml(item.size)} ·
          ${item.qty.toLocaleString()} pcs ·${item.spec ? " " + escapeHtml(item.spec) + " ·" : ""}
          ${new Date(item.createdAt).toLocaleDateString("en-GB")}
          ${item.deliveryDate ? "· Delivery: " + escapeHtml(item.deliveryDate) : ""}
          ${item.due != null ? "· Due: " + bdt(item.due) : ""}
          · Paid: ${bdt(paidOf(item))} · Remaining: ${bdt(remainingOf(item))}
          ${item.notes ? "· " + escapeHtml(item.notes) : ""}</p>
      </div>
      <div class="amount">${bdt(item.total)}</div>
      <div class="row-actions">
        <select data-action="status" data-id="${item.id}" aria-label="Change status">
          ${STATUSES.map((s) =>
            `<option ${s === item.status ? "selected" : ""}>${s}</option>`).join("")}
        </select>
        <button class="btn" data-action="payment" data-id="${item.id}" type="button">Record payment</button>
        <button class="btn" data-action="load" data-id="${item.id}" type="button">Load in calculator</button>
        <button class="btn" data-action="duplicate" data-id="${item.id}" type="button">Duplicate</button>
        <button class="btn btn-danger" data-action="delete" data-id="${item.id}" type="button">
          Delete
        </button>
      </div>
    </article>`).join("");
}

function renderDashboard() {
  const byStatus = Object.fromEntries(STATUSES.map((s) => [s, { count: 0, value: 0 }]));
  for (const item of quotes) {
    if (byStatus[item.status]) {
      byStatus[item.status].count += 1;
      byStatus[item.status].value += item.total;
    }
  }
  $("pipeline").innerHTML = STATUSES.map((s) => `
    <div class="pipe">
      <span>${s}</span>
      <b>${byStatus[s].count}</b>
      <span>${bdt(byStatus[s].value)}</span>
    </div>`).join("");

  const pipelineValue = quotes
    .filter((i) => i.status !== "Delivered")
    .reduce((sum, i) => sum + i.total, 0);
  const delivered = byStatus["Delivered"].count;

  const maxStage = Math.max(1, ...STATUSES.map((st) => byStatus[st].value));
  $("stageChart").innerHTML = STATUSES.map((st) => `
    <div class="chart-row">
      <span>${st}</span>
      <div class="chart-bar"><i style="width:${Math.round((byStatus[st].value / maxStage) * 100)}%"></i></div>
      <b>${bdt(byStatus[st].value)}</b>
    </div>`).join("");

  const months = [];
  const nowDate = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(nowDate.getFullYear(), nowDate.getMonth() - i, 1);
    const value = quotes
      .filter((q) => ["Approved", "In Production", "Delivered"].includes(q.status))
      .filter((q) => {
        const c = new Date(q.createdAt);
        return c.getFullYear() === d.getFullYear() && c.getMonth() === d.getMonth();
      })
      .reduce((sum, q) => sum + q.total, 0);
    months.push({ label: d.toLocaleString("en-GB", { month: "short", year: "2-digit" }), value });
  }
  const maxMonth = Math.max(1, ...months.map((m) => m.value));
  $("monthChart").innerHTML = months.map((m) => `
    <div class="chart-row">
      <span>${m.label}</span>
      <div class="chart-bar"><i style="width:${Math.round((m.value / maxMonth) * 100)}%"></i></div>
      <b>${bdt(m.value)}</b>
    </div>`).join("");

  $("heroStats").innerHTML = `
    <div class="stat"><b>${PRODUCTS.length}</b><span>print products</span></div>
    <div class="stat"><b>${quotes.length}</b><span>quotations saved</span></div>
    <div class="stat"><b>${bdt(pipelineValue)}</b><span>active pipeline value</span></div>
    <div class="stat"><b>${delivered}</b><span>orders delivered</span></div>`;
}

function renderAll() {
  renderEstimate();
  renderQuotes();
  renderDashboard();
  renderCustomers();
}

/* ---------- Copy / print / export ---------- */
function summaryText() {
  const { input, result } = renderEstimate();
  const client = $("clientName").value.trim() || "Walk-in client";
  return [
    "PrintQuote BD — Quotation",
    `Client: ${client}`,
    `Product: ${input.product.name} (${input.width} × ${input.height} inch)`,
    `Quantity: ${input.qty.toLocaleString()} pieces`,
    ...(input.product.paper ? [`Paper: ${paperTypeOf(input.paperType).name}, ${input.gsm} GSM`] : []),
    `Colours: ${input.colourCount}${input.colourCount === 4 ? " (CMYK full colour)" : ""}`,
    `Total: ${bdt(result.total)} (≈ ${bdt(result.total / input.qty)} / piece)`,
    `Advance (${input.advancePct}%): ${bdt(result.advance)} · Due on delivery: ${bdt(result.due)}`,
    ...($("deliveryDate").value ? [`Delivery date: ${$("deliveryDate").value}`] : []),
    "Prepared by Omayer Islam · Herar Juty Printers",
    ...(shopContact.phone ? [`Contact: ${shopContact.name ? shopContact.name + " · " : ""}${shopContact.phone}`] : []),
    `Note: ${PRICE_NOTICE}`,
  ].join("\n");
}

async function copySummary() {
  try {
    await navigator.clipboard.writeText(summaryText());
    toast("Quotation summary copied — paste it anywhere.");
  } catch (e) {
    toast("Copy failed in this browser. Use Print / PDF instead.");
  }
}

function printQuote() {
  const { input, result } = renderEstimate();
  const client = $("clientName").value.trim() || "Walk-in client";
  $("printSheet").innerHTML = `
    <h1>PrintQuote BD</h1>
    <p>Quotation · ${new Date().toLocaleDateString("en-GB")} ·
       Prepared by Omayer Islam, Herar Juty Printers, Dhaka</p>
    <table>
      <tr><th>Client</th><td>${escapeHtml(client)}</td></tr>
      <tr><th>Product</th><td>${escapeHtml(input.product.name)}</td></tr>
      <tr><th>Size</th><td>${input.width} × ${input.height} inch</td></tr>
      <tr><th>Quantity</th><td>${input.qty.toLocaleString()} pieces</td></tr>
      ${input.product.paper ? `<tr><th>Paper</th><td>${escapeHtml(paperTypeOf(input.paperType).name)}, ${input.gsm} GSM</td></tr>` : ""}
      <tr><th>Colours</th><td>${input.colourCount}${input.colourCount === 4 ? " (CMYK full colour)" : ""}</td></tr>
      <tr><th>Unit price</th><td>${bdt(result.total / input.qty)} / piece</td></tr>
      <tr><th>Advance (${input.advancePct}%)</th><td>${bdt(result.advance)}</td></tr>
      <tr><th>Due on delivery</th><td>${bdt(result.due)}</td></tr>
      ${$("deliveryDate").value ? `<tr><th>Delivery date</th><td>${escapeHtml($("deliveryDate").value)}</td></tr>` : ""}
    </table>
    <p class="grand">Grand total: ${bdt(result.total)}</p>
    <p>⚠️ ${PRICE_NOTICE}</p>
    ${shopContact.phone ? `<p>Contact: ${escapeHtml(shopContact.name || "Shop")} · ${escapeHtml(shopContact.phone)}</p>` : ""}`;
  window.print();
}

function exportCsv() {
  const header = "ID,Client,Phone,Product,Size,Quantity,Total (BDT),Advance (BDT),Due (BDT),Paid (BDT),Remaining (BDT),Delivery Date,Status,Date,Notes";
  const lines = quotes.map((i) => [
    i.id, i.client, i.phone, i.product, i.size, i.qty, i.total,
    i.advance ?? "", i.due ?? "", paidOf(i), remainingOf(i),
    i.deliveryDate ?? "", i.status,
    new Date(i.createdAt).toISOString().slice(0, 10), i.notes,
  ].map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","));

  const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "printquote-bd-quotations.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}

function sendWhatsApp() {
  const phone = $("clientPhone").value.replace(/\D/g, "");
  const intl = phone.startsWith("0") ? "880" + phone.slice(1) : phone;
  const url = "https://wa.me/" + intl + "?text=" + encodeURIComponent(summaryText());
  window.open(url, "_blank");
  toast(intl ? "Opening WhatsApp for this client…" : "Opening WhatsApp — choose a contact to send.");
}

function loadQuote(item) {
  const cfg = item.config || {};
  const product = PRODUCTS.find((p) => p.id === cfg.productId) ||
                  PRODUCTS.find((p) => p.name === item.product) || PRODUCTS[0];
  $("product").value = product.id;
  fillSizes();
  $("sizePreset").value = "custom";
  applyPreset();
  if (cfg.width) $("width").value = cfg.width;
  if (cfg.height) $("height").value = cfg.height;
  $("quantity").value = item.qty;
  // v4 fields, with mapping for pre-v4 quotes (material/colour multipliers)
  $("paperType").value = cfg.paperType || "offset";
  $("gsm").value = String(cfg.gsm || 80);
  $("colourCount").value = String(cfg.colourCount ||
    (cfg.colour && cfg.colour < 0.8 ? 1 : 4));
  $("lamination").checked = !!cfg.lamination;
  $("binding").checked = !!cfg.binding;
  $("designService").checked = !!cfg.designService;
  $("urgent").checked = !!cfg.urgent;
  if (cfg.delivery != null) $("delivery").value = String(cfg.delivery);
  if (cfg.advancePct != null) $("advancePct").value = cfg.advancePct;
  $("extraDiscountPct").value = cfg.extraDiscountPct ?? 0;
  $("clientName").value = item.client === "Walk-in client" ? "" : item.client;
  $("clientPhone").value = item.phone || "";
  $("deliveryDate").value = item.deliveryDate || "";
  $("notes").value = item.notes || "";
  renderEstimate();
  goToPage("calculator");
  toast(`Loaded ${item.id} into the calculator.`);
}

function duplicateQuote(item) {
  const copy = {
    ...item,
    id: "PQ-" + new Date().getFullYear() + "-" +
        String(Math.floor(1000 + Math.random() * 9000)),
    status: "Draft",
    createdAt: Date.now(),
  };
  quotes.unshift(copy);
  persist();
  renderAll();
  toast(`Duplicated as ${copy.id} (Draft).`);
}

/* ---------- Rate card ---------- */
function renderRates() {
  $("rateGrid").innerHTML = PRODUCTS.map((prod) => `
    <div class="rate-item">
      <label>${prod.name}<br />
        <small>${prod.pricing === "sqft" ? "BDT per sq ft" : "BDT per piece (base size)"}</small>
        <input type="number" min="0" step="1" data-rate="${prod.id}"
               value="${rateFor(prod)}" />
      </label>
    </div>`).join("");
}

function saveRates() {
  document.querySelectorAll("[data-rate]").forEach((input) => {
    const value = Number(input.value);
    if (value > 0) customRates[input.dataset.rate] = value;
  });
  try { localStorage.setItem(RATES_KEY, JSON.stringify(customRates)); } catch (e) {}
  renderEstimate();
  $("rateToast").textContent = "Rates saved — the calculator is using your shop prices now.";
  setTimeout(() => { $("rateToast").textContent = ""; }, 3500);
}

function resetRates() {
  customRates = {};
  try { localStorage.removeItem(RATES_KEY); } catch (e) {}
  renderRates();
  renderEstimate();
  $("rateToast").textContent = "Rates reset to default.";
  setTimeout(() => { $("rateToast").textContent = ""; }, 3500);
}

/* ---------- Payments ---------- */
function recordPayment(item) {
  const remaining = remainingOf(item);
  if (remaining <= 0) { toast(`${item.id} is already paid in full.`); return; }
  const answer = window.prompt(
    `Record payment for ${item.client} (${item.id})\nRemaining: ${bdt(remaining)}\nEnter amount received (BDT):`,
    String(remaining));
  if (answer === null) return;
  const amount = Number(answer);
  if (!amount || amount <= 0) { toast("Enter a valid payment amount."); return; }
  item.payments = item.payments || [];
  item.payments.push({ amount: Math.min(amount, remaining), date: new Date().toISOString() });
  persist();
  renderAll();
  toast(`Payment recorded for ${item.id}. Remaining: ${bdt(remainingOf(item))}`);
}

/* ---------- Customer directory ---------- */
let lastCustomers = [];
function renderCustomers() {
  const map = new Map();
  for (const q of quotes) {
    const key = (q.client + "|" + (q.phone || "")).toLowerCase();
    const entry = map.get(key) || {
      client: q.client, phone: q.phone || "", orders: 0, value: 0, remaining: 0, last: 0,
    };
    entry.orders += 1;
    entry.value += q.total;
    entry.remaining += remainingOf(q);
    entry.last = Math.max(entry.last, q.createdAt);
    map.set(key, entry);
  }
  lastCustomers = [...map.values()].sort((a, b) => b.value - a.value);
  $("customerEmpty").hidden = lastCustomers.length > 0;
  $("customerGrid").innerHTML = lastCustomers.map((c, i) => `
    <div class="rate-item customer-card">
      <b>${escapeHtml(c.client)}</b>
      <p>${c.phone ? escapeHtml(c.phone) + " · " : ""}${c.orders} order${c.orders > 1 ? "s" : ""}<br />
      Total ${bdt(c.value)} · Remaining ${bdt(c.remaining)}<br />
      Last order ${new Date(c.last).toLocaleDateString("en-GB")}</p>
      <button class="btn" data-customer="${i}" type="button">Use for new quote</button>
    </div>`).join("");
}

/* ---------- Backup & restore ---------- */
function exportBackup() {
  const data = { app: "PrintQuote BD", version: 4, exportedAt: new Date().toISOString(),
                 quotes, customRates, shopContact };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "printquote-bd-backup.json";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Backup downloaded — quotations and rate card included.");
}

function importBackup(file) {
  if (!file) return;
  file.text().then((text) => {
    const data = JSON.parse(text);
    if (!Array.isArray(data.quotes)) throw new Error("Invalid backup");
    quotes = data.quotes;
    customRates = data.customRates || {};
    if (data.shopContact) { shopContact = data.shopContact;
      try { localStorage.setItem(CONTACT_KEY, JSON.stringify(shopContact)); } catch (e) {}
      renderContact(); }
    persist();
    try { localStorage.setItem(RATES_KEY, JSON.stringify(customRates)); } catch (e) {}
    renderRates();
    renderAll();
    toast(`Backup restored: ${quotes.length} quotations.`);
  }).catch(() => toast("That file is not a valid PrintQuote BD backup."));
}

/* ---------- Theme ---------- */
const THEME_KEY = "printquote-bd-theme";
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("themeBtn").textContent = theme === "light" ? "Dark mode" : "Light mode";
  try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
}

/* ---------- Events ---------- */
$("product").addEventListener("change", () => { fillSizes(); renderEstimate(); });
document.querySelectorAll("[data-product]").forEach((chip) =>
  chip.addEventListener("click", () => {
    $("product").value = chip.dataset.product;
    fillSizes();
    renderEstimate();
    goToPage("calculator");
    toast(`${currentProduct().name} selected — set size and quantity for your price.`);
  }));
$("sizePreset").addEventListener("change", () => { applyPreset(); renderEstimate(); });
$("quoteForm").addEventListener("input", renderEstimate);
$("saveBtn").addEventListener("click", saveQuote);
$("copyBtn").addEventListener("click", copySummary);
$("printBtn").addEventListener("click", printQuote);
$("exportCsvBtn").addEventListener("click", exportCsv);
$("whatsappBtn").addEventListener("click", sendWhatsApp);
$("saveRatesBtn").addEventListener("click", saveRates);
$("resetRatesBtn").addEventListener("click", resetRates);
$("backupBtn").addEventListener("click", exportBackup);
$("importBackup").addEventListener("change", (e) => importBackup(e.target.files[0]));
$("themeBtn").addEventListener("click", () =>
  applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light"));
$("customerGrid").addEventListener("click", (e) => {
  const idx = e.target.dataset.customer;
  if (idx == null) return;
  const c = lastCustomers[Number(idx)];
  if (!c) return;
  $("clientName").value = c.client === "Walk-in client" ? "" : c.client;
  $("clientPhone").value = c.phone;
  goToPage("calculator");
  toast(`Client filled: ${c.client}`);
});
$("search").addEventListener("input", renderQuotes);
$("statusFilter").addEventListener("change", renderQuotes);

$("quoteList").addEventListener("change", (e) => {
  if (e.target.dataset.action !== "status") return;
  const item = quotes.find((i) => i.id === e.target.dataset.id);
  if (item) { item.status = e.target.value; persist(); renderAll(); }
});
$("quoteList").addEventListener("click", (e) => {
  const action = e.target.dataset.action;
  if (!action) return;
  const item = quotes.find((i) => i.id === e.target.dataset.id);
  if (action === "delete") {
    quotes = quotes.filter((i) => i.id !== e.target.dataset.id);
    persist();
    renderAll();
  } else if (action === "duplicate" && item) {
    duplicateQuote(item);
  } else if (action === "load" && item) {
    loadQuote(item);
  } else if (action === "payment" && item) {
    recordPayment(item);
  }
});

/* ---------- Init ---------- */
applyTheme((() => { try { return localStorage.getItem(THEME_KEY) || "dark"; }
                     catch (e) { return "dark"; } })());
fillPaperOptions();
fillProducts();
renderRates();
persist(); // saves demo data on first visit
renderAll();


/* ---------- v6: page navigation (hash routing) ---------- */
const PAGES = ["home", "size-guide", "calculator", "machines", "dashboard", "quotations", "rate-card"];
function pageFromHash() {
  const h = (location.hash || "").replace(/^#\/?/, "");
  return PAGES.includes(h) ? h : "home";
}
function showPage(page) {
  document.querySelectorAll("[data-page]").forEach((el) =>
    el.classList.toggle("active", el.dataset.page === page));
  document.querySelectorAll("[data-page-link]").forEach((a) => {
    const on = a.dataset.pageLink === page;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  window.scrollTo({ top: 0, behavior: "auto" });
}
function goToPage(page) {
  if (pageFromHash() === page) showPage(page);
  else location.hash = "#/" + page;
}
window.addEventListener("hashchange", () => showPage(pageFromHash()));
showPage(pageFromHash());

/* ---------- v6: shop contact settings ---------- */
function renderContact() {
  const name = (shopContact.name || "").trim();
  const phone = (shopContact.phone || "").trim();
  $("shopNameInput").value = name;
  $("shopPhoneInput").value = phone;
  const wa = $("contactWhatsApp");
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    const intl = digits.startsWith("0") ? "880" + digits.slice(1) : digits;
    wa.href = "https://wa.me/" + intl;
    wa.hidden = false;
    $("contactLine").textContent =
      `${name || "Herar Juty Printers"} · ${phone} — order ba price niye WhatsApp-e message korun.`;
    const ec = $("estimateContact");
    ec.textContent = `Contact: ${name || "Shop"} · ${phone}`;
    ec.hidden = false;
  } else {
    wa.hidden = true;
    $("contactLine").textContent = "Order ba price niye kotha bolte chaile message korun.";
    $("estimateContact").hidden = true;
  }
}
$("saveContactBtn").addEventListener("click", () => {
  shopContact = { name: $("shopNameInput").value.trim(), phone: $("shopPhoneInput").value.trim() };
  try { localStorage.setItem(CONTACT_KEY, JSON.stringify(shopContact)); } catch (e) {}
  renderContact();
  $("contactToast").textContent = shopContact.phone
    ? "Contact saved — Home page ar quotation summary te dekhabe."
    : "Contact cleared.";
});
renderContact();

/* ---------- v5: size guide banner helper ---------- */
(function initSizeGuide() {
  const wInput = document.getElementById("sgWidth");
  const hInput = document.getElementById("sgHeight");
  const result = document.getElementById("sgResult");
  if (!wInput || !hInput || !result) return;
  const taka = (n) => "৳" + Math.round(n).toLocaleString("en-IN");
  function render(name) {
    const w = parseFloat(wInput.value), h = parseFloat(hInput.value);
    if (!(w > 0) || !(h > 0)) { result.textContent = "Width ar height din (feet-e) — sq ft ar dam ekhane dekhabe."; return; }
    const sqft = w * h;
    const label = name ? name + ": " : "";
    result.textContent = `${label}${w} × ${h} ft = ${sqft.toLocaleString("en-IN")} sq ft · PVC banner ≈ ${taka(sqft * 17)} (৳17/sq ft) · Cloth banner ≈ ${taka(sqft * 10)} (৳10/sq ft)`;
  }
  document.querySelectorAll("[data-sg-w]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-sg-w].active").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      wInput.value = btn.dataset.sgW;
      hInput.value = btn.dataset.sgH;
      render(btn.dataset.sgName);
      document.getElementById("bannerHelper").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
  [wInput, hInput].forEach((el) => el.addEventListener("input", () => render()));
  render("7 × 4 ft banner");
})();
