// product-page.mjs — the page of a product with a screen to show, whether it is out yet or not.
//
// Talari, Motius, Pulse and Mercavo share this layout and differ only in words and
// pictures, which live in their own page modules. It follows /phansora: a centred title,
// the real screen, a strip of what it does, then a second screen beside a panel.
// A product on sale also passes `app` (where it opens) and `plans`.
import { icon } from "./layout.mjs";
import { heroGlow, afterHero, capabilityStrip, ctaBand } from "./ui.mjs";

const FIGURE = "overflow-hidden rounded-2xl border border-surface-800 bg-surface-950";

/** A drawing, for a product with no screen to photograph yet. It always says that it is one. */
function drawing({ drawing: html, alt }) {
  return `<figure class="${FIGURE}">
    <div role="img" aria-label="${alt}">${html}</div>
    <figcaption class="border-t border-surface-800 px-5 py-3 text-sm text-fg-muted">A drawing, not a screenshot.</figcaption>
  </figure>`;
}

/** A screenshot at two widths. `sizes` is the width of the box it is drawn in. */
function screen(picture, { sizes, first = false }) {
  if (picture.drawing) return drawing(picture);
  const { name, widths, width, height, alt } = picture;
  const src = (w) => `/images/products/${name}-${w}.webp`;
  return `<figure class="${FIGURE}">
    <img ${first ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"
      srcset="${widths.map((w) => `${src(w)} ${w}w`).join(", ")}"
      sizes="${sizes}"
      src="${src(widths.at(-1))}" width="${width}" height="${height}"
      alt="${alt}" class="block h-auto w-full" />
  </figure>`;
}

/** The prices of a product on sale, one card a plan. */
function planCards({ title, sub, items }) {
  return `<div class="reveal mt-24 max-w-2xl">
        <h2 class="text-3xl font-bold tracking-tight text-fg sm:text-4xl">${title}</h2>
        <p class="mt-3 text-lg leading-relaxed text-fg-secondary">${sub}</p>
      </div>
      <div class="reveal mt-8 grid gap-5 sm:grid-cols-2">
        ${items
          .map(
            (plan) => `<div class="rounded-2xl border border-surface-800 bg-surface-900/60 p-6">
          <h3 class="font-semibold text-fg">${plan.name}</h3>
          <p class="mt-2 text-3xl font-bold text-fg">${plan.price}</p>
          <ul class="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg-secondary">${plan.features.map((f) => `<li>${f}</li>`).join("")}</ul>
        </div>`
          )
          .join("")}
      </div>`;
}

export function productPage({ name, slug, metaTitle, description, eyebrow, tagline, intro, hero, capabilities, detail, plans, status, cta, app }) {
  const action = app || { href: "/contact", label: "Tell us you want it", note: "Coming soon", icon: "clock" };
  return {
    path: `/products/${slug}`,
    file: `products/${slug}.html`,
    title: name,
    metaTitle,
    description,
    render: () => `
  ${heroGlow(`
    <div class="mx-auto max-w-page px-5 pb-14 pt-16 sm:px-8 sm:pt-20">
      <nav aria-label="Breadcrumb" class="text-sm text-fg-muted">
        <a href="/products" class="hover:text-fg">Products</a> <span aria-hidden="true" class="mx-1.5">/</span> <span class="text-fg-secondary">${name}</span>
      </nav>
      <div class="mx-auto mt-8 max-w-2xl text-center">
        <p class="eyebrow text-primary-200">${eyebrow}</p>
        <h1 class="mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-fg sm:text-6xl">
          Discover ${name}
        </h1>
        <p class="mt-5 text-xl font-semibold text-fg">${tagline}</p>
        <p class="mt-3 text-lg leading-relaxed text-fg-secondary">${intro}</p>
        <p class="mt-6 inline-flex items-center gap-2 rounded-lg border border-surface-700 bg-surface-900 px-3 py-2 text-sm text-fg-secondary">
          ${icon(action.icon, "h-4 w-4")} ${action.note}
        </p>
        <div class="mt-6 flex flex-wrap justify-center gap-3">
          <a href="${action.href}" class="btn btn-signature min-h-[3.25rem] px-6 text-base">${action.label} ${icon("arrow", "h-4 w-4")}</a>
          <a href="/products" class="btn btn-ghost min-h-[3.25rem] px-6 text-base">See all products</a>
        </div>
      </div>
    </div>
  `)}

  <section class="px-5 ${afterHero} pb-20 sm:px-8">
    <div class="mx-auto max-w-6xl">
      ${screen(hero, { first: true, sizes: "(min-width: 1216px) 1152px, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)" })}
      ${capabilityStrip(capabilities)}

      <div class="reveal mt-24 max-w-2xl">
        <h2 class="text-3xl font-bold tracking-tight text-fg sm:text-4xl">${detail.title}</h2>
        <p class="mt-3 text-lg leading-relaxed text-fg-secondary">${detail.sub}</p>
      </div>
      <div class="reveal mt-8 grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <ol class="flex flex-col gap-5 rounded-2xl border border-surface-800 bg-surface-900/60 p-6">
          ${detail.steps
            .map(
              ([title, body], i) => `<li class="flex gap-4">
            <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary-500/20 text-xs font-semibold text-primary-200 ring-1 ring-inset ring-primary-400/40" aria-hidden="true">${i + 1}</span>
            <div class="min-w-0">
              <h3 class="font-semibold text-fg">${title}</h3>
              <p class="mt-1 text-sm leading-relaxed text-fg-secondary">${body}</p>
            </div>
          </li>`
            )
            .join("")}
        </ol>
        ${screen(detail.screen, { sizes: "(min-width: 1216px) 650px, (min-width: 1024px) 54vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)" })}
      </div>

      ${plans ? planCards(plans) : ""}

      <div class="reveal mt-20 rounded-2xl border border-surface-800 bg-surface-900/40 p-6 sm:p-8">
        <h2 class="text-xl font-bold text-fg">Where it stands</h2>
        <dl class="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-3">
          ${status
            .map(
              ([term, text]) => `<div>
            <dt class="text-sm font-semibold text-fg">${term}</dt>
            <dd class="mt-1 text-sm leading-relaxed text-fg-secondary">${text}</dd>
          </div>`
            )
            .join("")}
        </dl>
      </div>
    </div>
  </section>

  ${ctaBand(cta)}
  `,
  };
}
