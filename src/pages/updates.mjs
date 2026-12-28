import { icon, esc } from "../layout.mjs";
import { heroGlow, afterHero } from "../ui.mjs";
import { products, updates, releases } from "../roadmap.mjs";
import { site } from "../../site.config.mjs";

// Product updates and the changelog. Everything on both comes from src/data/roadmap.json.
// There are no dates on anything that isn't out yet.

const EARLIER = 5;

const COLUMNS = [
  { status: "in progress", title: "In progress", dot: "bg-primary-400" },
  { status: "planned", title: "Planned", dot: "bg-surface-500" },
  { status: "launched", title: "Launched", dot: "bg-emerald-400" },
];

const longDay = (day) =>
  new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
const nameOf = (r) => [r.product, r.version].filter(Boolean).join(" ");
const titleOf = (r) => esc(r.title || nameOf(r));
const linesOf = (r) => (r.notes || "").split("\n").map((l) => l.trim()).filter(Boolean);

function inColumn(status) {
  const here = products.filter((p) => p.status === status).map((p) => ({ name: p.name, line: p.line }));
  // The next version of something already out is work in progress, beside the product itself.
  const next = updates.map((u) => ({
    name: u.name,
    line: u.version ? `Version ${u.version} is on the way.` : "A new version is on the way.",
  }));
  return status === "in progress" ? [...here, ...next] : here;
}

function column({ status, title, dot }) {
  const items = inColumn(status);
  return `<section aria-labelledby="roadmap-${status.replace(" ", "-")}">
    <h3 id="roadmap-${status.replace(" ", "-")}" class="flex items-center gap-2.5 border-b border-surface-800 pb-4 text-base font-semibold text-fg">
      <span class="h-2 w-2 rounded-full ${dot}" aria-hidden="true"></span> ${title}
    </h3>
    <ul>
      ${items
        .map(
          (p) => `<li class="border-b border-surface-800 py-5">
        <p class="font-semibold text-fg">${esc(p.name)}</p>
        <p class="mt-1 text-sm leading-relaxed text-fg-secondary">${esc(p.line)}</p>
      </li>`
        )
        .join("")}
    </ul>
    ${items.length ? "" : `<p class="py-5 text-sm text-fg-secondary">Nothing right now.</p>`}
  </section>`;
}

function latest() {
  const [first, ...rest] = releases;
  if (!first) return "";
  const lines = linesOf(first);
  return `<section class="${afterHero}">
    <div class="mx-auto grid max-w-page gap-10 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
      <div>
        <h2 class="text-sm font-semibold text-primary-200">Latest release</h2>
        <p class="mt-3 text-2xl font-bold tracking-tight text-fg">${titleOf(first)}</p>
        <p class="mt-2 text-sm text-fg-muted">${esc(nameOf(first))}, <time datetime="${first.day}">${longDay(first.day)}</time></p>
        ${lines.length ? `<p class="mt-4 max-w-xl leading-relaxed text-fg-secondary">${esc(lines[0])}</p>` : ""}
      </div>
      <div>
        ${rest.length ? `<h2 class="text-sm font-semibold text-fg">Earlier</h2>
        <ul class="mt-3">
          ${rest
            .slice(0, EARLIER)
            .map(
              (r) => `<li class="border-b border-surface-800 py-3 text-sm">
            <p class="font-medium text-fg">${titleOf(r)}</p>
            <time datetime="${r.day}" class="text-fg-muted">${longDay(r.day)}</time>
          </li>`
            )
            .join("")}
        </ul>` : ""}
        <a href="/changelog" class="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary-200 hover:text-fg">Full changelog ${icon("arrow", "h-4 w-4")}</a>
      </div>
    </div>
  </section>`;
}

const hero = (eyebrow, title, sub) =>
  heroGlow(`
    <div class="mx-auto max-w-page px-5 pb-12 pt-20 sm:px-8 sm:pt-24">
      <p class="eyebrow mb-3 text-primary-200">${eyebrow}</p>
      <h1 class="max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-fg sm:text-5xl">${title}</h1>
      <p class="mt-5 max-w-md text-lg leading-relaxed text-fg-secondary">${sub}</p>
    </div>
  `);

export const updatesPage = {
  path: "/updates",
  file: "updates.html",
  title: "Product Updates",
  description: `What ${site.name} is building, what comes next, and what has launched.`,
  render: () => `
  ${hero("Our products", "Product updates", "What we’re building, what comes next, and what’s out now.")}
  ${latest()}
  <section class="${afterHero} pb-24">
    <div class="mx-auto max-w-page px-5 sm:px-8">
      <h2 class="text-2xl font-bold tracking-tight text-fg">Roadmap</h2>
      <div class="mt-8 grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">${COLUMNS.map(column).join("")}</div>
      <p class="mt-8 text-sm text-fg-secondary">Plans can change as we build and test.</p>
    </div>
  </section>
  `,
};

const changelogPage = {
  path: "/changelog",
  file: "changelog.html",
  title: "Changelog",
  description: `Every release of every ${site.name} product, newest first.`,
  scripts: ["/js/changelog.js"],
  render: () => {
    const names = [...new Set(releases.map((r) => r.product))].sort();
    return `
  ${hero("Product updates", "Changelog", "Every release, newest first.")}
  <section class="${afterHero} pb-24">
    <div class="mx-auto max-w-page px-5 sm:px-8">
      <!-- Shown by changelog.js, which is what makes it work. -->
      ${names.length > 1 ? `<div data-changelog-filter class="mb-10" hidden>
        <label for="changelog-product" class="text-sm font-medium text-fg">Product</label>
        <select id="changelog-product" class="mt-1.5 block min-h-11 w-full rounded-lg border border-surface-700 bg-surface-900 px-3 text-fg sm:w-64">
          <option value="">Every product</option>
          ${names.map((n) => `<option>${esc(n)}</option>`).join("")}
        </select>
      </div>` : ""}
      ${releases
        .map(
          (r) => `<article data-product="${esc(r.product)}" class="grid gap-4 border-t border-surface-800 py-10 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
        <div class="md:sticky md:top-24 md:self-start">
          <time datetime="${r.day}" class="text-sm text-fg-muted">${longDay(r.day)}</time>
          <p class="mt-1 font-semibold text-primary-200">${esc(nameOf(r))}</p>
        </div>
        <div>
          <h2 class="text-xl font-bold tracking-tight text-fg">${titleOf(r)}</h2>
          ${linesOf(r).length ? `<ul class="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-fg-secondary">${linesOf(r).map((l) => `<li>${esc(l)}</li>`).join("")}</ul>` : ""}
        </div>
      </article>`
        )
        .join("")}
    </div>
  </section>
  `;
  },
};

/** A changelog with nothing in it is no page: it starts with the first release. */
export const updatePages = releases.length ? [updatesPage, changelogPage] : [updatesPage];
