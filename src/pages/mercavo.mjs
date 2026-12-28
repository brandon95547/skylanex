import { comingSoonPage } from "../product-page.mjs";

// Mercavo isn't running anywhere we can photograph, so its two pictures are drawings and
// say so. What the page claims comes from the plugin's own README.

const SHAPES = {
  mug: '<path d="M14 18h26v20a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8zM40 23h4a6 6 0 0 1 0 12h-4"/>',
  lamp: '<path d="M22 12h20l7 18H15zM32 30v18M22 50h20"/>',
  bag: '<path d="M14 24h36l-3 26H17zM24 24v-4a8 8 0 0 1 16 0v4"/>',
};

const PRODUCTS = [
  { name: "Stoneware mug", price: "$18.00", shape: "mug" },
  { name: "Reading lamp", price: "$64.00", shape: "lamp" },
  { name: "Canvas bag", price: "$32.00", shape: "bag" },
];

const shape = (name, cls) =>
  `<svg viewBox="0 0 64 64" class="${cls}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SHAPES[name]}</svg>`;

const line = (label, value, strong = false) =>
  `<p class="flex justify-between gap-4 ${strong ? "font-semibold text-fg" : "text-fg-secondary"}"><span>${label}</span><span class="tabular-nums">${value}</span></p>`;

const pill = (label) =>
  `<p class="mt-5 rounded-full bg-primary-100 py-2.5 text-center text-sm font-semibold text-surface-950">${label}</p>`;

const storefront = `<div class="grid gap-5 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
  <div class="grid grid-cols-2 gap-4 sm:grid-cols-3">
    ${PRODUCTS.map(
      (p, i) => `<div class="rounded-xl border border-surface-800 bg-surface-900 p-3 ${i === 2 ? "hidden sm:block" : ""}">
      <div class="grid aspect-square place-items-center rounded-lg bg-surface-800 text-fg-secondary">${shape(p.shape, "h-1/2 w-1/2")}</div>
      <p class="mt-3 text-sm font-semibold text-fg">${p.name}</p>
      <p class="mt-0.5 text-sm text-fg-secondary">${p.price}</p>
      <p class="mt-3 rounded-full border border-surface-600 py-1.5 text-center text-xs font-semibold text-fg">Add to cart</p>
    </div>`
    ).join("")}
  </div>
  <div class="rounded-xl border border-surface-700 bg-surface-900 p-5 text-sm">
    <p class="text-base font-semibold text-fg">Your cart</p>
    <div class="mt-4 space-y-2.5">
      ${line("Stoneware mug × 2", "$36.00")}
      ${line("Reading lamp", "$64.00")}
    </div>
    <div class="mt-4 space-y-2.5 border-t border-surface-800 pt-4">
      ${line("Shipping", "$6.00")}
      ${line("Tax", "$7.00")}
      ${line("Total", "$113.00", true)}
    </div>
    ${pill("Check out")}
  </div>
</div>`;

const ORDERS = [
  ["#1042", "$113.00", "Processing"],
  ["#1041", "$32.00", "Completed"],
  ["#1040", "$64.00", "Refunded"],
  ["#1039", "$82.00", "Completed"],
];

const orders = `<div class="p-5 text-sm sm:p-8">
  <p class="text-base font-semibold text-fg">Orders</p>
  <div class="mt-4 divide-y divide-surface-800 rounded-xl border border-surface-800 bg-surface-900">
    ${ORDERS.map(
      ([id, total, status]) => `<p class="grid grid-cols-3 items-center gap-3 px-4 py-3.5 text-fg-secondary">
      <span class="font-semibold text-fg">${id}</span><span class="tabular-nums">${total}</span>
      <span class="justify-self-end rounded-md bg-surface-800 px-2 py-1 text-xs font-medium text-fg">${status}</span>
    </p>`
    ).join("")}
  </div>
</div>`;

export const mercavoPage = comingSoonPage({
  name: "Mercavo",
  slug: "mercavo",
  metaTitle: "Mercavo — WordPress commerce without WooCommerce · Skylanex",
  description:
    "Mercavo is a WordPress plugin that adds a complete online store: products, cart, checkout, orders, stock, tax and shipping, without WooCommerce. Coming soon.",
  eyebrow: "WordPress plugin",
  tagline: "An online store for WordPress, without WooCommerce.",
  intro: "Products, cart, checkout, orders, tax and shipping, all in one plugin.",
  hero: {
    drawing: storefront,
    alt: "A drawing of a small shop: three products with an Add to cart button each, beside a cart showing two items, shipping, tax and the total.",
  },
  capabilities: [
    { icon: "grid", title: "Products", sub: "Sizes, colors and downloads, with stock counts." },
    { icon: "cart", title: "Cart and checkout", sub: "Coupons, shipping and tax, added up for you." },
    { icon: "list", title: "Orders", sub: "Full or partial refunds that put stock back." },
    { icon: "chart", title: "Reports", sub: "See your sales, and export them to a spreadsheet." },
  ],
  detail: {
    title: "One plugin runs the whole shop",
    sub: "It works with classic and block themes.",
    steps: [
      ["Add your products", "Type them in, or import them from a spreadsheet."],
      ["Set shipping and tax", "Charge a flat rate, ship free or offer local pickup. Tax follows your own rate table."],
      ["Choose how you’re paid", "Bank transfer, check, Stripe or PayPal."],
      ["Look after your orders", "Follow each order, refund it, and hear about it when stock runs low."],
    ],
    screen: {
      drawing: orders,
      alt: "A drawing of an order list: four orders, each with its total and whether it is processing, completed or refunded.",
    },
  },
  status: [
    ["Built so far", "Products, cart, checkout, orders, stock, coupons, tax, shipping and reports."],
    ["Still to do", "Testing Stripe and PayPal with real accounts."],
    ["When", "We’ll announce the date once it’s ready."],
  ],
  cta: {
    title: "Need a store before Mercavo is ready?",
    sub: "We build online stores too. Tell us what you sell, and we’ll tell you whether to wait or start now.",
  },
});
