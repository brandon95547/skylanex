// solution-pictures.mjs — draws the six example interfaces on /solutions.
//
//   npm run solution-pictures    redraw all of them (needs cwebp)
//
// They are drawings of made-up products in the site's own palette, set large enough to
// read at the half-page width they are shown at. None of them claims a result.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { icon } from "../src/layout.mjs";
import { ROOT, fontFace, requireChrome, screenshot } from "./render.mjs";

const OUT = path.join(ROOT, "assets", "images", "solutions");
const W = 1200;
const H = 675;
const WIDTHS = [640, 1200];

const CSS = `
*{margin:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;padding:44px 52px;background:linear-gradient(140deg,#2a2a2e,#141416 60%);
  font:500 22px/1.35 Inter,sans-serif;color:#f7f4ef}
svg{width:30px;height:30px;flex:none}
.w{height:100%;border:1px solid #3a3a40;border-radius:24px;background:#101012;overflow:hidden;display:flex;flex-direction:column}
.bar{display:flex;align-items:center;gap:32px;padding:22px 32px;border-bottom:1px solid #29292e;color:#b9b6b1}
.bar b{color:#f7f4ef;font-size:26px;margin-right:auto}
.in{flex:1;padding:32px;display:grid;gap:24px;min-height:0}
.c{border:1px solid #29292e;border-radius:16px;background:#1a1a1d;padding:22px}
.m{color:#b9b6b1}.big{font-size:40px;font-weight:700;letter-spacing:-.02em}
.p{display:inline-block;border-radius:99px;padding:13px 28px;background:#f7f4ef;color:#101012;font-weight:650}
.pic{display:grid;place-items:center;border-radius:12px;background:#29292e;}
.r{display:flex;justify-content:space-between;align-items:center;gap:16px}`;

const nav = (name, ...links) => `<div class="bar"><b>${name}</b>${links.map((l) => `<span>${l}</span>`).join("")}</div>`;
const windowed = (bar, columns, body) => `<div class="w">${bar}<div class="in" style="grid-template-columns:${columns}">${body}</div></div>`;

// What the shop and the bakery sell, drawn as filled shapes on a 200-unit square.
const GOODS = {
  loaf: `<path fill="#d9d5ce" d="M22 128c-10-34 8-62 40-66 26-14 60-14 82 0 30 4 46 34 34 66-2 8-8 12-16 12H38c-8 0-14-4-16-12z"/>
    <g fill="none" stroke="#77747a" stroke-width="7" stroke-linecap="round"><path d="M62 78l16 34"/><path d="M94 70l16 38"/><path d="M126 74l16 34"/></g>`,
  bowl: `<path fill="#d9d5ce" d="M26 84h148c0 42-28 70-58 74v10H84v-10c-30-4-58-32-58-74z"/><ellipse cx="100" cy="84" rx="74" ry="15" fill="#8d8a90"/>`,
  lamp: `<path fill="#d9d5ce" d="M70 30h60l26 66H44z"/><path fill="#8d8a90" d="M95 96h10v62H95z"/><rect x="62" y="158" width="76" height="12" rx="6" fill="#d9d5ce"/>`,
};
const picture = (name, style) =>
  `<div class="pic" style="${style}"><svg viewBox="0 0 200 200" style="width:74%;height:auto">${GOODS[name]}</svg></div>`;

const deal = (name, value) => `<div class="c" style="padding:18px"><p>${name}</p><p class="m" style="margin-top:4px">${value}</p></div>`;
const column = (name, ...deals) => `<div style="display:grid;gap:14px;align-content:start"><p class="m">${name}</p>${deals.map((d) => deal(...d)).join("")}</div>`;
const slot = (time, name, on) =>
  `<div class="c r" style="padding:18px 22px;${on ? "background:#f7f4ef;color:#101012" : ""}"><span>${time}</span><span>${name}</span></div>`;
const figure = (label, value) => `<div class="c"><p class="m">${label}</p><p class="big">${value}</p></div>`;
const product = (name, price, pic) =>
  `<div class="c" style="padding:16px">${picture(pic, "height:300px")}<p style="margin-top:16px">${name}</p><p class="m">${price}</p></div>`;
const bubble = (text, mine) =>
  `<p style="max-width:72%;padding:18px 24px;border-radius:20px;font-size:25px;${mine ? "justify-self:end;background:#f7f4ef;color:#101012" : "background:#29292e"}">${text}</p>`;

const PICTURES = {
  website: windowed(
    nav("Oak Street Bakery", "Menu", "Visit", "Contact"),
    "1.1fr 1fr",
    `<div style="align-self:center"><h1 style="font-size:62px;line-height:1.05;letter-spacing:-.03em">Fresh bread, baked at dawn</h1>
      <p class="m" style="margin:22px 0 30px;font-size:26px">Order tonight, collect it warm in the morning.</p><span class="p">Order for tomorrow</span></div>
     ${picture("loaf", "height:100%")}`
  ),
  app: `<div style="display:grid;grid-template-columns:1fr 270px;gap:32px;height:100%">
    ${windowed(nav("Tuesday", "Day", "Week"), "1fr", `<div style="display:grid;gap:14px;align-content:start">
      ${slot("9:00", "Haircut")}${slot("10:30", "Color", true)}${slot("12:00", "Open")}${slot("1:30", "Haircut")}${slot("3:00", "Open")}</div>`)}
    <div class="w" style="border-radius:40px;padding:36px 24px 28px;gap:16px"><b style="font-size:28px">Pick a time</b><p class="m">Tuesday</p>
      ${["10:30", "12:00", "3:00"].map((t, i) => `<p class="c" style="padding:16px;text-align:center;${i === 1 ? "border-color:#f7f4ef" : ""}">${t}</p>`).join("")}
      <span class="p" style="margin-top:auto;text-align:center">Book</span></div></div>`,
  crm: windowed(
    nav("Sales", "Deals", "Contacts", "Reports"),
    "repeat(4,1fr)",
    column("New", ["Harbor Cafe", "$2,400"], ["Pine Dental", "$5,200"], ["Lark Studio", "$1,800"]) +
      column("Contacted", ["Mill Roofing", "$7,600"], ["Fern & Co.", "$3,100"]) +
      column("Quoted", ["Bay Fitness", "$4,500"], ["Elm Realty", "$9,000"]) +
      column("Won", ["Rowan Law", "$6,800"])
  ),
  dashboard: windowed(
    nav("This week", "Day", "Week", "Month"),
    "repeat(3,1fr)",
    figure("Orders", "184") + figure("Visitors", "3,920") + figure("Messages", "27") +
      `<div class="c" style="grid-column:1/-1;display:flex;align-items:flex-end;gap:24px;height:290px">
        ${[["Mon", 46], ["Tue", 62], ["Wed", 54], ["Thu", 78], ["Fri", 100], ["Sat", 88], ["Sun", 38]]
          .map(([d, v]) => `<div style="flex:1;text-align:center" class="m"><div style="height:${v * 1.9}px;border-radius:8px;margin-bottom:10px;background:${v === 100 ? "#f7f4ef" : "#5c5c63"}"></div>${d}</div>`)
          .join("")}</div>`
  ),
  "ai-chat": windowed(
    nav("Ask Oak Street"),
    "1fr",
    `<div style="display:grid;gap:18px;align-content:start">${bubble("Do you have anything without nuts?", true)}
      ${bubble("Yes. The sourdough, the oat loaf and the plain bagels are all made without nuts. Would you like to order one?")}
      ${bubble("The oat loaf, for Friday.", true)}</div>
     <div class="c r m" style="align-self:end;border-radius:99px;padding:14px 16px 14px 30px">Write a message<span class="p" style="padding:10px 14px;display:flex">${icon("arrow", "")}</span></div>`
  ),
  ecommerce: windowed(
    nav("Field & Clay", "Shop", "About"),
    "1fr 1fr 1.25fr",
    product("Serving bowl", "$42.00", "bowl") + product("Desk lamp", "$68.00", "lamp") +
      `<div class="c" style="display:flex;flex-direction:column;gap:16px"><b style="font-size:26px">Your cart</b>
        <p class="r m"><span>Serving bowl</span><span>$42.00</span></p><p class="r m"><span>Desk lamp</span><span>$68.00</span></p>
        <p class="r" style="border-top:1px solid #3a3a40;padding-top:18px;font-weight:650"><span>Total</span><span>$110.00</span></p>
        <span class="p" style="margin-top:auto;text-align:center">Check out</span></div>`
  ),
};

requireChrome();
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "skx-solutions-"));
try {
  for (const [slug, body] of Object.entries(PICTURES)) {
    const png = path.join(tmp, `${slug}.png`);
    const html = `<!DOCTYPE html><meta charset="utf-8"><style>${fontFace("Inter", "inter-var-latin.woff2", "400 800")}${CSS}</style>${body}`;
    screenshot({ html, htmlPath: path.join(tmp, `${slug}.html`), png, width: W, height: H });
    for (const w of WIDTHS) {
      execFileSync("cwebp", ["-quiet", "-q", "84", "-resize", String(w), "0", png, "-o", path.join(OUT, `${slug}-${w}.webp`)]);
    }
    console.log(`  • ${slug}`);
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
