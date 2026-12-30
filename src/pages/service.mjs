import { icon } from "../layout.mjs";
import { ctaBand, heroGlow } from "../ui.mjs";
import { services, priceText } from "../../site.config.mjs";

// The long-form body and FAQ a page carries when it has them. The buyer-facing
// pages do; the older technical AI pages are the short form and skip both.
function sections(s) {
  if (!s.sections?.length) return "";
  return `<section class="px-5 pb-16 sm:px-8">
    <div class="mx-auto grid max-w-5xl gap-12 lg:grid-cols-2">
      ${s.sections
        .map(
          (b) => `<div>
        <h2 class="text-2xl font-bold text-fg">${b.h}</h2>
        ${b.p.map((p) => `<p class="mt-4 leading-relaxed text-fg-secondary">${p}</p>`).join("")}
      </div>`
        )
        .join("")}
    </div>
  </section>`;
}

function faq(s) {
  if (!s.faqs?.length) return "";
  return `<section class="px-5 pb-16 sm:px-8">
    <div class="mx-auto max-w-5xl">
      <h2 class="text-2xl font-bold text-fg">Common questions</h2>
      <div class="mt-6 max-w-3xl divide-y divide-surface-800 rounded-2xl border border-surface-800 bg-surface-900/50">
        ${s.faqs
          .map(
            (f) => `<div class="p-6">
          <h3 class="font-semibold text-fg">${f.q}</h3>
          <p class="mt-2 leading-relaxed text-fg-secondary">${f.a}</p>
        </div>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
}

// What the service starts at, shown above the buttons that lead to the contact form.
function prices(s) {
  const hourly = s.prices.every((p) => p.per === "an hour");
  return `<div class="mt-8 max-w-xl">
    <h2 class="eyebrow text-fg-secondary">${hourly ? "Rate" : "Starting prices"}</h2>
    <dl class="mt-3 divide-y divide-surface-800 border-y border-surface-800">
      ${s.prices
        .map(
          (p) => `<div class="flex items-baseline justify-between gap-4 py-3">
        <dt class="text-sm text-fg-secondary">${p.label}</dt>
        <dd class="shrink-0 text-right text-base font-semibold text-fg">${priceText(p)}</dd>
      </div>`
        )
        .join("")}
    </dl>
    <p class="mt-3 text-sm text-fg-muted">${hourly ? "For a defined project, you get one fixed price before any work starts." : s.group === "ongoing" ? "The price is agreed with you before any work starts." : "You get one fixed price before any work starts."}</p>
  </div>`;
}

// The towns a service serves and how its clients meet us. Only a service whose
// site.config entry carries `whereWeWork` renders it; the copy is data there, the
// layout is here so a second service can add the band without a new template.
// The leading newline keeps it on its own line after `sections()`; an absent band
// returns nothing, so the other service pages build byte-for-byte as before.
function whereWeWork(s) {
  const w = s.whereWeWork;
  if (!w) return "";
  return `
  <section class="border-y border-surface-800 px-5 py-16 sm:px-8">
    <div class="mx-auto max-w-5xl">
      <p class="eyebrow text-primary-200">${w.eyebrow}</p>
      <h2 class="mt-3 text-2xl font-bold text-fg sm:text-3xl">${w.title}</h2>
      ${w.paragraphs.map((p) => `<p class="mt-4 max-w-2xl leading-relaxed text-fg-secondary">${p}</p>`).join("")}
      <ul class="mt-8 flex flex-wrap gap-2">
        ${w.towns.map((t) => `<li class="rounded-full border border-surface-700 px-3.5 py-1.5 text-sm text-fg-secondary">${t}</li>`).join("")}
      </ul>
    </div>
  </section>`;
}

// Renders one service detail page. Suggests three siblings at the bottom — from the
// page's own group first, so a website page points at apps and stores, not at
// computer vision.
function detail(s) {
  const rest = services.filter((x) => x.slug !== s.slug);
  const others = [...rest.filter((x) => x.group === s.group), ...rest.filter((x) => x.group !== s.group)].slice(0, 3);
  return `
  ${heroGlow(`
    <div class="mx-auto max-w-5xl px-5 pb-10 pt-20 sm:px-8 sm:pt-24">
      <a href="/services" class="inline-flex items-center gap-1.5 text-sm text-fg-muted hover:text-primary-200">${icon("arrow", "h-4 w-4 rotate-180")} All services</a>
      <div class="mt-6 flex items-start gap-5">
        <span class="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary-500/10 text-primary-200 sm:grid">${icon(s.icon, "h-7 w-7")}</span>
        <div>
          <p class="eyebrow text-primary-200">${s.eyebrow}</p>
          <h1 class="mt-2 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-fg sm:text-5xl">${s.title}</h1>
          <p class="mt-4 max-w-2xl text-lg leading-relaxed text-fg-secondary">${s.tagline}</p>
        </div>
      </div>
      ${prices(s)}
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="/contact" class="btn btn-signature">Start a project ${icon("arrow", "h-4 w-4")}</a>
        <a href="/services" class="btn btn-ghost">All services</a>
      </div>
    </div>
  `)}

  <section class="px-5 py-16 sm:px-8">
    <div class="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <h2 class="text-2xl font-bold text-fg">What this looks like</h2>
        <p class="mt-4 leading-relaxed text-fg-secondary">${s.summary}</p>
        <div class="mt-8 grid gap-4 sm:grid-cols-3">
          ${s.highlights
            .map(
              (h) => `<div class="rounded-2xl border border-surface-800 bg-surface-900/50 p-5">
            <span class="mb-3 inline-grid h-9 w-9 place-items-center rounded-lg bg-primary-500/10 text-primary-200">${icon("bolt", "h-4 w-4")}</span>
            <h3 class="text-sm font-semibold text-fg">${h.title}</h3>
            <p class="mt-1.5 text-sm leading-relaxed text-fg-muted">${h.text}</p>
          </div>`
            )
            .join("")}
        </div>
      </div>
      <aside>
        <div class="rounded-2xl border border-surface-800 bg-surface-900/60 p-6">
          <h3 class="eyebrow text-fg-secondary">Typical deliverables</h3>
          <ul class="mt-4 space-y-3">
            ${s.deliverables
              .map((d) => `<li class="flex items-center gap-3 text-sm text-surface-200"><span class="text-primary-200">${icon("check", "h-4 w-4")}</span> ${d}</li>`)
              .join("")}
          </ul>
          <a href="/contact" class="btn btn-primary mt-6 w-full">Discuss your project ${icon("arrow", "h-4 w-4")}</a>
        </div>
      </aside>
    </div>
  </section>

  ${sections(s)}${whereWeWork(s)}
  ${faq(s)}

  <section class="px-5 pb-20 sm:px-8">
    <div class="mx-auto max-w-5xl">
      <h2 class="text-lg font-semibold text-fg">Explore other services</h2>
      <div class="mt-5 grid gap-4 sm:grid-cols-3">
        ${others
          .map(
            (o) => `<a href="/${o.slug}" class="group rounded-2xl border border-surface-800 bg-surface-900/50 p-5 transition-colors hover:border-primary-500/50">
          <span class="mb-3 inline-grid h-9 w-9 place-items-center rounded-lg bg-primary-500/10 text-primary-200">${icon(o.icon, "h-4 w-4")}</span>
          <h3 class="text-sm font-semibold text-fg">${o.eyebrow}</h3>
          <span class="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary-200">Learn more ${icon("arrow", "h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5")}</span>
        </a>`
          )
          .join("")}
      </div>
    </div>
  </section>

  ${ctaBand({ title: "Tell us what you need built", sub: "Send a note about the project. You’ll get an honest read on the right approach — and a fixed price to do it." })}
  `;
}

// Export one page object per service.
export const servicePages = services.map((s) => ({
  path: `/${s.slug}`,
  file: `${s.slug}.html`,
  title: s.eyebrow,
  metaTitle: s.metaTitle,
  description: s.description || s.summary,
  render: () => detail(s),
}));
