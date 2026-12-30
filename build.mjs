// build.mjs — static site generator.
// Renders every page through the shared layout into dist/*.html, copies assets,
// and writes a 404 + robots + sitemap. Tailwind builds dist/css/app.css separately.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { layout } from "./src/layout.mjs";
import { site, nav, services, designSolutions, industryPages } from "./site.config.mjs";
import { orgGraph, jsonLdForPage, absUrl, pageHref } from "./src/seo.mjs";
import { pages } from "./src/pages-index.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, "dist");

// Dev mode (set by dev.mjs): skip the destructive clean and the heavy video
// copy so incremental HTML rebuilds are fast and don't race the tailwind watcher
// that owns dist/css/app.css.
//
// `--incremental` is the same thing for `npm run build`'s last step. The pages link
// the stylesheet by a hash of the built file (assetUrl in src/layout.mjs), and the
// stylesheet only exists once Tailwind has run — which is after the first render,
// because Tailwind scans the rendered pages. So the build renders, compiles the CSS,
// and renders again over the top, without deleting the CSS it just made.
const DEV = !!process.env.SKYLANEX_DEV || process.argv.includes("--incremental");

function rmrf(p) {
  if (fs.existsSync(p)) fs.rmSync(p, { recursive: true, force: true });
}
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    entry.isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}

// Per-URL <lastmod>, read from git rather than invented.
//
// dist/ is committed, so a built page's own commit date IS the date its output last
// changed — no per-page wiring, and it can't drift from the content the way a hand-kept
// date would. Two cases the naive version gets wrong:
//
//   - a page whose output differs from HEAD has changed NOW but has no commit yet, so
//     its committed date would be stale by exactly one deploy. Those get today.
//   - a build date for every page would claim the whole site changed on every rebuild,
//     which is the same as telling a crawler nothing.
//
// Falls back to today's date if git isn't available (a tarball checkout, say) — a wrong
// lastmod is worse than none, but an absent one costs the recrawl signal entirely.
function gitLastModified() {
  const git = (args) => execFileSync("git", args, { cwd: __dirname, encoding: "utf8" });
  const today = new Date().toISOString().slice(0, 10);
  const dates = new Map();
  try {
    // One walk of the history, newest commit first: the first time a path appears is
    // its most recent change. 27 pages x one `git log` each would be 27 processes.
    let when = null;
    for (const line of git(["log", "--format=%cI", "--name-only", "--", "dist"]).split("\n")) {
      const text = line.trim();
      if (!text) continue;
      if (/^\d{4}-\d{2}-\d{2}T/.test(text)) when = text.slice(0, 10);
      else if (when && !dates.has(text)) dates.set(text, when);
    }
    // Anything modified or untracked relative to HEAD changed in this build.
    for (const line of git(["status", "--porcelain", "--", "dist"]).split("\n")) {
      const file = line.slice(3).trim();
      if (file) dates.set(file, today);
    }
  } catch {
    return () => today;
  }
  return (rel) => dates.get(`dist/${rel}`) || today;
}

function build() {
  if (!DEV) rmrf(DIST);
  fs.mkdirSync(path.join(DIST, "css"), { recursive: true });

  // Internal links, rewritten to the address each page is really served at (pageHref in
  // src/seo.mjs has the why). Pages write their links as plain routes — "/contact" — and
  // this turns them into "/contact/" in one place, so a link added tomorrow cannot bring
  // back the 301 that every click and every crawl used to pay. Only an href that names a
  // page is touched: assets and the proxied routes (/auth/google, /api/…) pass through.
  const routes = new Set(pages.map((p) => p.path));
  const slashLinks = (html) =>
    html.replace(/href="(\/[^"#?]*)([#?][^"]*)?"/g, (whole, route, rest = "") =>
      routes.has(route) ? `href="${pageHref(route)}${rest}"` : whole
    );

  // Render pages. Clean URLs via directory-index files:
  //   "/"        -> index.html
  //   "/services"-> services/index.html   (works on any static host, at /services/)
  const rendered = new Map();
  for (const page of pages) {
    const html = slashLinks(
      layout({
        title: page.title,
        metaTitle: page.metaTitle,
        description: page.description,
        path: page.path,
        content: page.render(),
        scripts: page.scripts,
        noindex: page.noindex,
        preload: page.preload,
        jsonLd: [orgGraph(), ...jsonLdForPage(page)],
      })
    );
    rendered.set(page.path, html);
    const rel = page.path === "/" ? "index.html" : path.join(page.path.replace(/^\//, ""), "index.html");
    const out = path.join(DIST, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, html, "utf8");
    console.log("  •", rel, `(${(html.length / 1024).toFixed(1)}kb)`);
  }

  // A link to another page's anchor is two files agreeing: /products sends people to
  // /phansora#book-alchemy, and only /phansora can carry that id. Renaming a product
  // would quietly leave the link scrolling nowhere, so the build refuses instead.
  const brokenAnchors = [];
  for (const [from, html] of rendered) {
    for (const [, target, anchor] of html.matchAll(/href="(\/[\w/-]*)#([\w-]+)"/g)) {
      const page = rendered.get(target) ?? rendered.get(target.replace(/\/$/, ""));
      if (!page) { brokenAnchors.push(`${from} → ${target}#${anchor} (no such page)`); continue; }
      if (!page.includes(`id="${anchor}"`)) brokenAnchors.push(`${from} → ${target}#${anchor} (no such id)`);
    }
  }
  if (brokenAnchors.length) {
    throw new Error("links pointing at anchors that do not exist:\n  " + brokenAnchors.join("\n  "));
  }

  // /work → /products. nginx has no rule for /work, so this page is what answers it:
  // an instant meta refresh, and a canonical so a crawler that lands here still
  // credits the new URL.
  fs.mkdirSync(path.join(DIST, "work"), { recursive: true });
  fs.writeFileSync(
    path.join(DIST, "work", "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Moved to /products</title>
<link rel="canonical" href="${absUrl("/products")}">
<meta name="robots" content="noindex,follow">
<meta http-equiv="refresh" content="0; url=${pageHref("/products")}">
</head><body><p>This page is now at <a href="${pageHref("/products")}">/products</a>.</p></body></html>
`,
    "utf8"
  );

  // 404
  fs.writeFileSync(
    path.join(DIST, "404.html"),
    slashLinks(
      layout({
        title: "Not found",
        path: "/404",
        noindex: true,
        content: `<section class="mx-auto flex max-w-lg flex-col items-center px-5 py-32 text-center">
        <p class="grad-text text-7xl font-extrabold">404</p>
        <h1 class="mt-4 text-2xl font-bold text-white">Page not found</h1>
        <p class="mt-2 text-fg-secondary">That page moved or never existed.</p>
        <a href="/" class="btn btn-primary mt-6">Back home</a>
      </section>`,
      })
    ),
    "utf8"
  );

  // Assets
  copyDir(path.join(__dirname, "assets", "js"), path.join(DIST, "js"));
  copyDir(path.join(__dirname, "assets", "images"), path.join(DIST, "images"));
  copyDir(path.join(__dirname, "assets", "fonts"), path.join(DIST, "fonts"));
  // Browsers and crawlers request these two at the root whether or not a page links
  // them, so they 404'd on every first visit. The originals stay in images/.
  for (const f of ["favicon.ico", "apple-touch-icon.png"]) {
    fs.copyFileSync(path.join(__dirname, "assets", "images", f), path.join(DIST, f));
  }
  // Videos are ~93MB. dist/ is committed, so dist/videos is gitignored and prod
  // re-creates it from assets/ during deploy — see deploy/prod-deploy.sh.
  // In dev the startup build already copied them; skip on incremental rebuilds.
  if (!DEV) copyDir(path.join(__dirname, "assets", "videos"), path.join(DIST, "videos"));
  // Audio gets the same treatment for the same reason — it is media, not markup, and
  // duplicating it into a committed dist/ is how the video folder got its rule.
  if (!DEV) copyDir(path.join(__dirname, "assets", "audio"), path.join(DIST, "audio"));

  // robots + sitemap
  fs.writeFileSync(
    path.join(DIST, "robots.txt"),
    `User-agent: *\nAllow: /\nSitemap: ${site.domain}/sitemap.xml\n`,
    "utf8"
  );

  // llms.txt — a curated markdown map for LLMs (llmstxt.org). Helps AI engines
  // understand what Skylanex is and find the canonical pages. Generated from the
  // same config as the site so it never drifts.
  const llms =
    `# Skylanex\n\n` +
    `> ${site.description}\n\n` +
    `Skylanex is an independent software studio led by ${site.owner}. We design and build websites, web and mobile apps, custom CRMs, dashboards, AI assistants, and e-commerce storefronts, and provide AI services from machine learning and NLP to computer vision. ${site.region.line} Contact: ${site.email}.\n\n` +
    `## Services\n` +
    services.map((s) => `- [${s.eyebrow}](${absUrl("/" + s.slug)}): ${s.summary}`).join("\n") +
    `\n\n## Design & build solutions\n` +
    designSolutions.map((s) => `- [${s.name}](${absUrl("/solutions")}#${s.slug}): ${s.summary}`).join("\n") +
    `\n\n## Website solutions by industry\n` +
    industryPages.map((p) => `- [${p.eyebrow}](${absUrl("/solutions/" + p.slug)}): ${p.description}`).join("\n") +
    `\n\n## Key pages\n` +
    [
      ["Solutions", "/solutions"],
      ["Websites built for your industry", "/website-solutions"],
      ["Services", "/services"],
      ["Products", "/products"],
      ["Product updates and roadmap", "/updates"],
      ["Shot Matrix — free cross-browser, cross-device screenshots", "/products/shot-matrix"],
      ["About", "/about"],
      ["Contact", "/contact"],
      ...(site.booking.url ? [["Book a free 30-minute call", "/book"]] : []),
    ]
      .map(([name, p]) => `- [${name}](${absUrl(p)})`)
      .join("\n") +
    `\n`;
  fs.writeFileSync(path.join(DIST, "llms.txt"), llms, "utf8");

  // `changefreq` is deliberately absent: Google states outright that it ignores the
  // field, so emitting it only invited someone to keep it accurate for nothing.
  const lastModified = gitLastModified();
  const urls = pages.filter((p) => !p.noindex).map((p) => p.path);
  fs.writeFileSync(
    path.join(DIST, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      urls
        .sort()
        .map((u) => {
          const rel = u === "/" ? "index.html" : `${u.replace(/^\//, "")}/index.html`;
          return `  <url><loc>${absUrl(u)}</loc><lastmod>${lastModified(rel)}</lastmod></url>`;
        })
        .join("\n") +
      `\n</urlset>\n`,
    "utf8"
  );

  console.log(`✅ Built ${pages.length} pages + 404, robots, sitemap, llms.txt → dist/`);
}

build();
