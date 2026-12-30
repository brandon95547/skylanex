// seo.mjs — structured data (JSON-LD) generation.
import { site, social, services, faqs, designSolutions, industryPages } from "../site.config.mjs";

const ORG = `${site.domain}/#org`;
const WEBSITE = `${site.domain}/#website`;

// The social card's filename for a given route. "/" has no slug of its own, and a
// nested route flattens so /solutions/law-firms/apex cannot collide with a top-level
// page sharing its last segment.
//
// Lives here rather than beside the page list because layout.mjs needs it too, and
// the page list imports every page module — which import layout.mjs right back.
export function ogSlug(routePath) {
  if (!routePath || routePath === "/") return "home";
  return routePath.replace(/^\//, "").replace(/\//g, "-");
}

// The address a page is actually served at. Every page is written as
// <path>/index.html, so a static host answers /services with a 301 to /services/ —
// the slashed form is the only one that returns the page. Routes are kept slashless
// everywhere else (page.path, nav, the lookups below); this is the one place that
// turns a route into a URL, and anything a crawler reads has to go through it. The
// sitemap and the canonical tag once named the slashless form, and Search Console
// filed every page on the site under "Page with redirect".
export function pageHref(routePath) {
  if (!routePath || routePath === "/") return "/";
  return routePath.endsWith("/") ? routePath : `${routePath}/`;
}

// A page's absolute URL. Pages only: an asset has no trailing slash to add, so those
// are written out against site.domain directly.
export function absUrl(routePath) {
  return `${site.domain}${pageHref(routePath)}`;
}

// Sitewide graph: Organization (a professional services business) + WebSite.
// Included on every page so search engines always resolve the brand entity.
export function orgGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG,
        name: site.name,
        url: `${site.domain}/`,
        // Raster, not the SVG: Google's logo guidelines ask for a bitmap of at least
        // 112px, and the SVG was the one asset here it could decline to use.
        logo: `${site.domain}/images/skylanex-mark-512.png`,
        image: `${site.domain}/images/og/home.jpg`,
        description: site.description,
        email: site.email,
        founder: {
          "@type": "Person",
          name: site.owner,
          sameAs: social.filter((s) => s.label === "GitHub").map((s) => s.href),
        },
        // ProfessionalService is a LocalBusiness type, which Google expects to carry an
        // address. The town is already public on the legal pages; no street is given.
        address: {
          "@type": "PostalAddress",
          addressLocality: site.location.split(",")[0].trim(),
          addressRegion: site.location.split(",")[1].trim(),
          addressCountry: "US",
        },
        areaServed: site.region.served.map((a) => ({
          "@type": a.type,
          name: a.state ? `${a.name}, ${a.state}` : a.name,
        })),
        knowsAbout: [
          "Web Design",
          "Web Application Development",
          "Mobile App Development",
          "Artificial Intelligence",
          "Machine Learning",
          "Natural Language Processing",
          "Computer Vision",
          "AI Application Development",
          "Large Language Models",
        ],
        sameAs: social.filter((s) => s.org).map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE,
        url: `${site.domain}/`,
        name: site.name,
        publisher: { "@id": ORG },
      },
    ],
  };
}

function breadcrumb(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: absUrl(t.path),
    })),
  };
}

function faqPage(list = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: list.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

// Per-page structured data (array). Sitewide orgGraph is added separately.
export function jsonLdForPage(page) {
  const home = { name: "Home", path: "/" };
  const svc = services.find((s) => `/${s.slug}` === page.path);

  if (page.path === "/") {
    return [faqPage()];
  }
  if (page.path === "/services") {
    return [
      breadcrumb([home, { name: "Services", path: "/services" }]),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Services",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.eyebrow,
          url: absUrl(`/${s.slug}`),
        })),
      },
    ];
  }
  if (svc) {
    return [
      breadcrumb([home, { name: "Services", path: "/services" }, { name: svc.eyebrow, path: page.path }]),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: svc.eyebrow,
        serviceType: svc.eyebrow,
        description: svc.summary,
        url: absUrl(page.path),
        provider: { "@id": ORG },
        areaServed: "Worldwide",
        offers: svc.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d } })),
      },
      svc.faqs?.length ? faqPage(svc.faqs) : null,
    ];
  }
  if (page.path === "/solutions") {
    return [
      breadcrumb([home, { name: "Solutions", path: "/solutions" }]),
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Design & build solutions",
        itemListElement: designSolutions.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: `${absUrl("/solutions")}#${s.slug}`,
        })),
      },
    ];
  }
  if (page.path === "/website-solutions") {
    return [
      breadcrumb([
        home,
        { name: "Solutions", path: "/solutions" },
        { name: "Website Solutions", path: "/website-solutions" },
      ]),
    ];
  }
  // Industry landing pages carry their own Service + FAQPage so each can earn a
  // rich result on its own terms rather than leaning on the /solutions parent.
  const industry = industryPages.find((p) => `/solutions/${p.slug}` === page.path);
  if (industry) {
    return [
      breadcrumb([
        home,
        { name: "Solutions", path: "/solutions" },
        { name: industry.eyebrow, path: page.path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: industry.eyebrow,
        serviceType: industry.eyebrow,
        description: industry.description,
        url: absUrl(page.path),
        provider: { "@id": ORG },
        areaServed: "United States",
        offers: industry.included.map((i) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: i.t, description: i.d },
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${industry.eyebrow} — practice areas`,
          itemListElement: industry.segments.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s },
          })),
        },
      },
      faqPage(industry.faqs),
    ];
  }
  // Concept detail pages: /solutions/<industry>/<concept>.
  for (const ind of industryPages) {
    const c = ind.showcase.find((x) => `/solutions/${ind.slug}/${x.slug}` === page.path);
    if (!c) continue;
    return [
      breadcrumb([
        home,
        { name: "Solutions", path: "/solutions" },
        { name: ind.eyebrow, path: `/solutions/${ind.slug}` },
        { name: c.firm, path: page.path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "ImageObject",
        name: `${c.firm} — ${c.label} website design concept`,
        description: c.blurb,
        contentUrl: `${site.domain}/images/concepts/${c.slug}.webp`,
        url: absUrl(page.path),
        width: 1200,
        height: 675,
        creator: { "@id": ORG },
      },
    ];
  }
  if (page.path === "/updates") {
    return [breadcrumb([home, { name: "Product updates", path: "/updates" }])];
  }
  if (page.path === "/changelog") {
    return [breadcrumb([home, { name: "Product updates", path: "/updates" }, { name: "Changelog", path: "/changelog" }])];
  }
  if (page.path === "/products") {
    // A breadcrumb and nothing else. This used to also emit a VideoObject ItemList for
    // the films, which was correct while they were on the page and became a false claim
    // the moment they came off it — structured data that describes markup which is not
    // there is worse than none. It comes back with them, wherever they land.
    return [breadcrumb([home, { name: "Products", path: "/products" }])];
  }
  if (page.path === "/products/shot-matrix") {
    return [
      breadcrumb([home, { name: "Products", path: "/products" }, { name: "Shot Matrix", path: page.path }]),
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Shot Matrix",
        url: absUrl(page.path),
        description: page.description,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        creator: { "@id": ORG },
      },
    ];
  }
  if (page.path === "/products/archis") {
    return [
      breadcrumb([home, { name: "Products", path: "/products" }, { name: "Archis", path: page.path }]),
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Archis",
        url: absUrl(page.path),
        description: page.description,
        applicationCategory: "DesignApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires JavaScript",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        creator: { "@id": ORG },
      },
    ];
  }
  // Breadcrumb only: these are unreleased, so there is no application or offer to
  // describe yet — the same rule that took the VideoObjects off /products.
  if (["/products/mercavo", "/products/talari", "/products/motius", "/products/pulse"].includes(page.path)) {
    return [breadcrumb([home, { name: "Products", path: "/products" }, { name: page.title, path: page.path }])];
  }
  if (page.path === "/phansora") {
    return [breadcrumb([home, { name: "Phansora", path: page.path }])];
  }
  if (page.path === "/about") {
    return [
      breadcrumb([home, { name: "About", path: "/about" }]),
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        mainEntity: {
          "@type": "Person",
          name: site.owner,
          jobTitle: "AI Software Developer & Founder",
          worksFor: { "@id": ORG },
          url: absUrl("/about"),
        },
      },
    ];
  }
  if (page.path === "/contact") {
    return [
      breadcrumb([home, { name: "Contact", path: "/contact" }]),
      { "@context": "https://schema.org", "@type": "ContactPage", url: absUrl("/contact") },
    ];
  }
  if (page.path === "/book") {
    return [breadcrumb([home, { name: "Book a call", path: "/book" }])];
  }
  return [];
}
