// site.config.mjs — single source of truth for nav, services, and products.

export const site = {
  name: "Skylanex",
  tagline: "Websites, apps & AI software",
  domain: "https://www.skylanex.com", // canonical is www (site forces www + https)
  gaMeasurementId: "G-9QTFWHWVF7", // Google Analytics; public by nature. Blank turns it off.
  recaptchaSiteKey: "6Lc7-VEuAAAAAH5uEPJJUvWk2iulbsqZ85HXemU8", // Google reCAPTCHA for the contact form; public by nature. Its secret half is in phansora-api. Blank = no box.
  email: "info@skylanex.com",
  owner: "Brandon Sanders",
  location: "Mooresboro, NC",
  description:
    "Skylanex is an independent software studio — we design and build websites, web and mobile apps, and custom AI software for businesses of every size.",
  phansoraUrl: "https://www.phansora.com",
  twitter: "@_skylanex_",
  // The free intro call. `url` is the hosted scheduling page (Calendly, Cal.com, …) that
  // holds the times and the calendar. While it is blank, "Book a call" goes to /contact
  // and /book is kept out of search.
  booking: {
    url: "https://calendly.com/brandon95547/30min",
    minutes: 30,
  },
  // Where the studio says it is. `line` is the sentence the homepage and footer show;
  // `served` is the Organization schema's areaServed. Mooresboro itself is too small to
  // be a search term, so the site names the two metros it sits between. Remote clients
  // are the rest of the business, which is why the country is on the list too.
  region: {
    line: "Based between Charlotte and Greenville–Spartanburg — working with clients across the Carolinas and remotely.",
    served: [
      { type: "City", name: "Charlotte", state: "NC" },
      { type: "City", name: "Gastonia", state: "NC" },
      { type: "City", name: "Shelby", state: "NC" },
      { type: "City", name: "Spartanburg", state: "SC" },
      { type: "City", name: "Greenville", state: "SC" },
      { type: "City", name: "Gaffney", state: "SC" },
      { type: "State", name: "North Carolina" },
      { type: "State", name: "South Carolina" },
      { type: "Country", name: "United States" },
    ],
  },
};

// Social profiles. The footer rail renders all of them; the Organization schema's
// sameAs takes only the ones that ARE Skylanex (`org: true`) — GitHub is a personal
// account and YouTube is Phansora's channel, so claiming either as the brand's own
// profile would tell Google the wrong entity owns it.
export const social = [
  { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/profile.php?id=61592734813287", org: true },
  { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/xphansorax/", org: true },
  { label: "GitHub", icon: "github", href: "https://github.com/brandon95547" },
  // The channel is Phansora's, not a Skylanex-branded one. Deliberate: it is where the
  // video is, and the footer already links Phansora as a product.
  { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@Phansora-h8t" },
  { label: "X", icon: "twitter", href: "https://x.com/_skylanex_", org: true },
];

// Top navigation (order matters). `path` is the built file's route.
export const nav = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Solutions", path: "/solutions" },
  { label: "Products", path: "/products" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

// The six technical AI service areas. Each renders a detail page at /<slug>.
// slugs match the pages currently on phansora.com so the 301s line up.
const aiTechServices = [
  {
    slug: "ai-application-development",
    icon: "app",
    eyebrow: "AI Application Development",
    title: "Custom AI apps, built around your business",
    tagline: "From idea to production — intelligent applications your team and customers actually love.",
    summary:
      "We design and ship production-grade AI applications tailored to how your business really works — not a one-size-fits-all template.",
    highlights: [
      { title: "Tailored to your workflow", text: "AI features designed around your real processes and data." },
      { title: "Production-ready", text: "Secure, scalable, maintainable apps on modern infrastructure." },
      { title: "Idea to launch", text: "Strategy, design, build, and deploy — one partner across the journey." },
    ],
    deliverables: ["Product & UX strategy", "LLM / agent integration", "APIs & data pipelines", "Cloud deployment & monitoring"],
  },
  {
    slug: "machine-learning-data-science",
    icon: "network",
    eyebrow: "Machine Learning & Data Science",
    title: "Turn your data into decisions that compound",
    tagline: "Models and pipelines that surface insight, predict outcomes, and optimize decisions.",
    summary:
      "We build models and data pipelines that turn raw data into forecasts, classifications, and recommendations you can act on.",
    highlights: [
      { title: "Predictive models", text: "Forecasting, scoring, and classification tuned to your metrics." },
      { title: "Reliable pipelines", text: "Reproducible training and serving you can trust in production." },
      { title: "Measurable impact", text: "We optimize for the business outcome, not just the accuracy score." },
    ],
    deliverables: ["Data audit & feature engineering", "Model training & evaluation", "MLOps & monitoring", "Dashboards & reporting"],
  },
  {
    slug: "intelligent-process-automation",
    icon: "workflow",
    eyebrow: "AI Automation",
    // The slug predates the rename and stays: it matches the old phansora.com URL
    // that 301s here. The title is what people actually search for.
    metaTitle: "AI Automation & Document Processing · Skylanex",
    description:
      "AI automation for the repetitive work — reading invoices, purchase orders, and forms, entering the data, and routing it — with a person checking what matters.",
    title: "Automate the busywork, keep the judgment",
    tagline: "AI that reads the invoices, orders, and forms, types the data where it belongs, and flags only what needs a person.",
    summary:
      "We combine AI, rules, and integrations to automate document processing, data entry, routing, and the repetitive steps between your systems — with checkpoints wherever a human should decide.",
    highlights: [
      { title: "Document intelligence", text: "Extract, classify, and route documents automatically." },
      { title: "Workflow orchestration", text: "Connect the tools you already use into one flow." },
      { title: "Human-in-the-loop", text: "Automation with the right checkpoints for oversight." },
    ],
    deliverables: ["Process mapping", "OCR & extraction", "Workflow integration", "Exception handling & review"],
    sections: [
      {
        h: "What it looks like in practice",
        p: [
          "A supplier invoice arrives by email. Instead of someone opening it, reading it, and typing the numbers into the accounting system, the automation reads it, matches it to the purchase order, enters it, and only asks a person when the totals don't agree.",
          "The same pattern fits purchase orders, quotes, shipping documents, spec sheets, intake forms, and applications — anywhere people copy information from one place to another all day. It's especially common in manufacturing, logistics, and professional offices.",
        ],
      },
    ],
    faqs: [
      {
        q: "What kind of work can be automated?",
        a: "Repetitive work with a recognisable pattern: reading documents, entering data, sorting and routing requests, sending follow-ups, and moving information between systems. Judgment calls stay with your people.",
      },
      {
        q: "What if the AI gets something wrong?",
        a: "Every automation has checkpoints. Anything it isn't confident about, or anything above a limit you set, goes to a person for review instead of going straight through.",
      },
      {
        q: "Do we need to replace our current software?",
        a: "No. Automation works alongside the tools you already use — email, accounting, CRM, spreadsheets — and connects them.",
      },
    ],
  },
  {
    slug: "ai-consulting-strategy",
    icon: "compass",
    eyebrow: "AI Consulting & Strategy",
    title: "A clear, practical AI roadmap",
    tagline: "Cut through the hype and find where AI actually moves the needle for you.",
    summary:
      "We help you identify high-value AI opportunities, assess feasibility, and build a pragmatic roadmap you can execute.",
    highlights: [
      { title: "Opportunity mapping", text: "Find the use cases with real ROI, not just novelty." },
      { title: "Feasibility & risk", text: "Honest assessment of data, cost, and effort." },
      { title: "Actionable roadmap", text: "A prioritized plan your team can actually ship." },
    ],
    deliverables: ["Discovery workshops", "Use-case prioritization", "Technical feasibility", "Implementation roadmap"],
  },
  {
    slug: "natural-language-processing",
    // Not "chat": AI Chatbots owns that one, and the two sit side by side.
    icon: "book",
    eyebrow: "Natural Language Processing",
    title: "Make sense of language at scale",
    tagline: "Understand, search, and generate text — from documents to conversations.",
    summary:
      "We build NLP systems for semantic search, summarization, classification, extraction, and conversational assistants grounded in your data.",
    highlights: [
      { title: "Retrieval & search", text: "Semantic and hybrid search over your own content." },
      { title: "Extraction & summaries", text: "Pull structured facts and concise summaries from long text." },
      { title: "Grounded assistants", text: "Chat and Q&A grounded in your sources, with citations." },
    ],
    deliverables: ["RAG pipelines", "Embeddings & vector search", "Summarization & extraction", "Conversational assistants"],
  },
  {
    slug: "computer-vision-solutions",
    icon: "eye",
    eyebrow: "Computer Vision Solutions",
    title: "Teach software to see",
    tagline: "Detection, classification, and analysis for images and video.",
    summary:
      "We build computer-vision systems for detection, recognition, quality inspection, and visual analytics — on the cloud or the edge.",
    highlights: [
      { title: "Detection & recognition", text: "Find and identify objects, defects, and patterns." },
      { title: "Image & video analytics", text: "Turn visual data into structured, searchable signals." },
      { title: "Edge or cloud", text: "Deploy where latency and cost make sense for you." },
    ],
    deliverables: ["Dataset & labeling strategy", "Model training", "Inference deployment", "Monitoring & retraining"],
  },
];

// What the studio builds, in the words buyers search with. These lead the site;
// the six technical AI pages above are the deeper layer beneath them.
//
// Beyond the fields the AI pages carry, these have `metaTitle`/`description` (the
// eyebrow alone makes a weak <title>), `sections` (the body a page needs before it
// can rank for anything), and `faqs` (rendered on the page and as FAQPage schema).
// Nothing here names a client. Prices live in PRICES below, never in this copy.
const buildServices = [
  {
    slug: "website-design",
    icon: "browser",
    eyebrow: "Website Design & WordPress",
    metaTitle: "Web Design in Shelby, Gastonia & Gaffney · Skylanex",
    description:
      "Custom website design and WordPress development — fast, mobile-first sites built to turn visitors into calls, bookings, and sales. Redesigns and fixes too.",
    title: "Websites that bring in business, from Shelby to Spartanburg",
    tagline: "Custom design, fast builds, and WordPress done properly — for a new site, a redesign, or a site that just needs fixing.",
    summary:
      "We design and build websites around the one thing your business needs a visitor to do — call, book, buy, or get in touch — and make them fast on the phone in their pocket.",
    highlights: [
      { title: "Designed for your business", text: "A layout and design system made for you, not a theme with your logo dropped in." },
      { title: "Fast on every phone", text: "Built to load quickly on cell service and look right at every screen size." },
      { title: "Found in search", text: "Clean structure, page titles, schema, and local SEO set up from day one." },
    ],
    deliverables: [
      "Custom design & copy structure",
      "WordPress or hand-built static site",
      "Mobile-first, accessible build",
      "SEO & Google Business setup",
      "Forms, booking & analytics",
      "Redesigns, migrations & fixes",
    ],
    // Local search (Marketing/Local search suggestions 2026-12-27): the towns nearest
    // the studio, named in text a visitor reads. One page serves this whole area —
    // deliberately no page per town, which Google treats as spam.
    whereWeWork: {
      eyebrow: "Where we work",
      title: "Shelby, Gastonia, Gaffney, Spartanburg and the towns around them",
      paragraphs: [
        "We're based in Mooresboro, NC, between Charlotte and Greenville–Spartanburg, and we build websites for businesses across the western Carolinas.",
        "If you're in Shelby, Gastonia, Gaffney, Spartanburg or Charlotte, we can meet in person. Everywhere else — or whenever a call is easier — we work by phone and video call, sharing the screen so you see the site as it comes together.",
      ],
      towns: ["Shelby, NC", "Gastonia, NC", "Gaffney, SC", "Spartanburg, SC", "Charlotte, NC"],
    },
    sections: [
      {
        h: "A new site, a redesign, or a rescue",
        p: [
          "Most sites we see fall into one of three camps: a business that has never had a real website, one whose site looks ten years old, and one whose site works on a desktop but falls apart on a phone. Each gets the same starting question — what should a visitor do next? — and a site built around the answer.",
          "If your current site mostly works, we don't push a rebuild. Sometimes the right job is a faster theme, a cleaner menu, and three pages rewritten so people can find what they came for.",
        ],
      },
      {
        h: "WordPress, when it fits",
        p: [
          "WordPress is the right call when your team wants to edit pages, publish posts, or run a store without calling a developer. We build custom WordPress themes and plugins rather than stacking page builders, so the site stays fast and updates don't break it. We also build and maintain our own WordPress commerce plugin, Mercavo.",
          "When nobody will edit the site day to day, a hand-built static site is usually faster, cheaper to host, and has almost nothing to hack. We'll tell you which one fits.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a website cost?",
        a: "The starting prices are at the top of this page. What moves yours is the number of pages, whether you need booking, a store, or custom features, and how much of the writing we do. After a short call we give you one fixed price for the whole project, not an hourly estimate that keeps growing.",
      },
      {
        q: "How long does a website take?",
        a: "A small business site usually takes a few weeks from the first call to launch. Larger sites with custom features take longer, and we give you a schedule with the quote.",
      },
      {
        q: "Can I update the site myself?",
        a: "Yes. On WordPress you edit pages and posts yourself, and we show you how. If you'd rather not touch it, a website care plan covers edits for you.",
      },
      {
        q: "Do you work with businesses outside Charlotte and Greenville–Spartanburg?",
        a: "Yes. We're based between the two and happy to meet locally, but most of the work happens over calls and screen-shares, so we build for clients anywhere.",
      },
    ],
  },
  {
    slug: "custom-software-development",
    icon: "code",
    eyebrow: "Custom Software & Web Apps",
    metaTitle: "Custom Software & Web App Development · Skylanex",
    description:
      "Custom web applications, customer portals, CRMs, dashboards, and integrations — software built around how your business actually works.",
    title: "Software built around how you actually work",
    tagline: "Web apps, internal tools, customer portals, CRMs, and dashboards — for the work your spreadsheets and off-the-shelf tools can't keep up with.",
    summary:
      "We build custom web applications that replace the spreadsheets, email chains, and copy-paste between systems that your team has been living with — and connect the tools you already pay for.",
    highlights: [
      { title: "Fits your process", text: "Built around the way your team works, instead of bending your team around a product." },
      { title: "Connects your systems", text: "Accounting, inventory, shipping, CRM, and email — talking to each other." },
      { title: "Yours to keep", text: "You own the code and the data. No per-seat licence to a platform you can't leave." },
    ],
    deliverables: [
      "Web applications & internal tools",
      "Customer & vendor portals",
      "Custom CRMs & pipelines",
      "Dashboards & reporting",
      "API & system integrations",
      "Modernizing legacy software",
    ],
    sections: [
      {
        h: "When custom software makes sense",
        p: [
          "Off-the-shelf software is the right answer more often than developers admit. Custom software earns its cost when your process is what sets you apart, when you're paying for five tools that each do a third of the job, or when people spend hours a week moving data from one system to another by hand.",
          "If a product you can buy already does the job, we'll say so on the first call. When it doesn't, we build exactly the part that's missing and connect it to what you already use.",
        ],
      },
      {
        h: "How a project runs",
        p: [
          "We start by mapping the work as it happens today — who touches what, where it waits, where mistakes creep in. Then we build in short rounds you can see and use every week or two, so you steer the software while it takes shape instead of finding out at the end.",
          "Everything is built on mainstream, well-supported technology (TypeScript, Python, React, PostgreSQL), hosted where you choose, and documented so any competent developer could pick it up after us.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between custom software and a website?",
        a: "A website tells people about your business. Custom software does work for it — tracking jobs, handling orders, managing customers, producing reports. Many projects are a bit of both, like a website with a customer portal behind a login.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code, the data, and the accounts it runs on are yours, so you're never locked in to us.",
      },
      {
        q: "Can you work with the software we already have?",
        a: "Usually, yes. Most business tools have an API or an export we can connect to. Where they don't, we'll tell you honestly what's possible before you commit to anything.",
      },
      {
        q: "How much does custom software cost?",
        a: "It starts at the price at the top of this page and rises with scope, so we scope it with you first and quote a fixed price per phase. A small internal tool and a full customer platform are very different projects, and you'll know which you're buying before work starts.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    icon: "mobile",
    eyebrow: "Mobile App Development",
    metaTitle: "Mobile App Development for iPhone & Android · Skylanex",
    description:
      "iPhone and Android app development — one codebase for both, designed around real users, built production-grade, and taken all the way through App Store review.",
    title: "Mobile apps for iPhone and Android",
    tagline: "From the first sketch to the App Store and Google Play — apps people keep on their home screen.",
    summary:
      "We design and build mobile apps for iPhone and Android from a single codebase, with the backend, accounts, and payments behind them, and see them through store review and launch.",
    highlights: [
      { title: "One codebase, both stores", text: "Cross-platform builds keep cost and upkeep down without feeling second-rate." },
      { title: "The whole stack", text: "The app plus the server, database, and admin panel it depends on." },
      { title: "Through launch", text: "Store listings, review, and the fixes that come after real users arrive." },
    ],
    deliverables: [
      "iPhone & Android apps",
      "App design & prototyping",
      "Backend, accounts & payments",
      "Push notifications",
      "App Store & Google Play launch",
      "Updates & maintenance",
    ],
    sections: [
      {
        h: "Do you need an app, or a great mobile website?",
        p: [
          "It's the first question we ask, because a mobile-friendly website is often the cheaper, faster answer. An app earns its place when people will use it again and again, when it needs the phone's camera, location, or notifications, or when it has to work without a signal.",
          "If a web app would serve your users just as well, we'll recommend it — and it can still be installed to the home screen.",
        ],
      },
      {
        h: "Built once, for both platforms",
        p: [
          "Most apps don't need two separate codebases. We build with cross-platform tools so iPhone and Android ship together from one project, and we reach for native code only where the app truly needs it. That means one set of updates to pay for, not two.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you build for both iPhone and Android?",
        a: "Yes, usually from one shared codebase, so both versions launch together and stay in step with every update.",
      },
      {
        q: "Will you handle the App Store and Google Play submission?",
        a: "Yes. We prepare the listings, handle review, and fix whatever the reviewers flag. The developer accounts are in your name so the app is always yours.",
      },
      {
        q: "What happens after launch?",
        a: "Phones and app stores change every year, so apps need upkeep. We offer ongoing maintenance, or hand everything over with documentation if you have your own team.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    icon: "cart",
    eyebrow: "E-commerce Development",
    metaTitle: "E-commerce Development: Shopify & WooCommerce · Skylanex",
    description:
      "Online stores on Shopify and WooCommerce — fast product pages, a checkout that converts, and inventory, shipping, and payments wired in properly.",
    title: "Online stores that sell",
    tagline: "Shopify and WooCommerce stores built for mobile shoppers, with the payments, shipping, and inventory behind them set up right.",
    summary:
      "We build online stores that load fast, make products easy to find, and get shoppers through checkout — then connect them to your payments, shipping, inventory, and accounting.",
    highlights: [
      { title: "The right platform", text: "Shopify, WooCommerce, or custom — chosen for how you sell, not how we like to build." },
      { title: "Checkout that converts", text: "Fewer steps, clear shipping costs, and the payment options shoppers expect." },
      { title: "Back office wired in", text: "Inventory, shipping labels, taxes, and accounting that stay in sync." },
    ],
    deliverables: [
      "Shopify & WooCommerce stores",
      "Product catalog & collections",
      "Checkout & payment setup",
      "Shipping, tax & inventory",
      "Store migrations",
      "Custom features & integrations",
    ],
    sections: [
      {
        h: "Shopify or WooCommerce?",
        p: [
          "Shopify is the simpler choice for most stores: hosting, security, and payments are handled for you, for a monthly fee. WooCommerce runs inside WordPress, gives you more control and no platform fees, and fits businesses that already live in WordPress or need content and commerce side by side.",
          "We build on both and will recommend the one that fits your products, your team, and your budget. We're also building Mercavo, our own WordPress commerce plugin, so we know the plumbing under the checkout well.",
        ],
      },
      {
        h: "Moving an existing store",
        p: [
          "Changing platforms is where stores quietly lose customers and search rankings. We move products, customers, and order history, and redirect every old URL so the links and search positions you've earned keep working.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you move my store from another platform?",
        a: "Yes. We migrate products, customers, and order history, and set up redirects from every old URL so you keep your search rankings.",
      },
      {
        q: "Can I manage products myself after launch?",
        a: "Yes. Both Shopify and WooCommerce let you add products, change prices, and handle orders yourself, and we walk you through it before handover.",
      },
      {
        q: "Do you sell physical products, digital products, or subscriptions?",
        a: "All three. Subscriptions, digital downloads, and wholesale pricing each need different setup, so tell us how you sell and we'll plan around it.",
      },
    ],
  },
];

// Pages for the ongoing and trade relationships — work that isn't a single project.
const ongoingServices = [
  {
    slug: "website-care-plans",
    icon: "shield",
    eyebrow: "Website Care Plans",
    metaTitle: "Website Maintenance & Hosting Care Plans · Skylanex",
    description:
      "Monthly website care: hosting, updates, backups, security monitoring, and small edits — so your site stays fast, safe, and current without the worry.",
    title: "Your website, looked after",
    tagline: "Hosting, updates, backups, security, and small edits for one monthly fee — so the site keeps working while you run the business.",
    summary:
      "A website isn't finished at launch. Plugins need updates, certificates expire, forms stop sending, and things break quietly. A care plan means someone is watching, fixing, and improving it every month.",
    highlights: [
      { title: "Kept up to date", text: "Software, plugins, and security patches applied and tested, not left to pile up." },
      { title: "Backed up and watched", text: "Regular backups, uptime and security monitoring, and a fast restore if anything goes wrong." },
      { title: "Small edits included", text: "New photos, updated hours, a fresh page — sent by email, done for you." },
    ],
    deliverables: [
      "Managed hosting & SSL",
      "Software & plugin updates",
      "Backups & restores",
      "Uptime & security monitoring",
      "Monthly edits & content updates",
      "Speed & SEO checkups",
    ],
    sections: [
      {
        h: "Why sites need looking after",
        p: [
          "Most small business sites aren't hacked by anyone targeting them — they're caught by automated attacks on plugins that were never updated. Others just drift: a contact form that stopped sending months ago, a page that broke on the newest iPhone, a certificate that lapsed and left a browser warning on the front page.",
          "A care plan catches those before your customers do. It works for sites we built and for sites we didn't, after we've had a look under the hood.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you look after a site you didn't build?",
        a: "Yes. We start with a review of the site, fix anything urgent, and then it goes on the same plan as the sites we build.",
      },
      {
        q: "Do I have to host with you?",
        a: "No. We can host it, or maintain it where it already lives if your current host is solid.",
      },
      {
        q: "What counts as a small edit?",
        a: "Updating text, photos, hours, prices, staff, or adding a simple page or post. Bigger changes, like a new feature or a redesign, are quoted separately before any work starts.",
      },
    ],
  },
  {
    slug: "white-label-development",
    icon: "layers",
    eyebrow: "White-Label Development",
    metaTitle: "White-Label Web & App Development for Agencies · Skylanex",
    description:
      "White-label development for agencies — websites, WordPress, web apps, and AI features built under your brand, to your standards, delivered on schedule.",
    title: "Your brand on the front, our build behind it",
    tagline: "Development capacity for agencies that sell more than their team can deliver — under your name, to your client's deadline.",
    summary:
      "We build websites, WordPress themes and plugins, web apps, and AI features for agencies, invisibly. You keep the client relationship; we deliver clean, documented work your team can stand behind.",
    highlights: [
      { title: "Invisible by default", text: "No branding, no client contact unless you want it. The work is yours to present." },
      { title: "Your standards", text: "We follow your design system, code conventions, and review process." },
      { title: "Senior hands only", text: "The developer you talk to is the one who writes the code." },
    ],
    deliverables: [
      "Design-to-code builds",
      "WordPress themes & plugins",
      "Web apps & integrations",
      "AI chatbots & automation",
      "Cross-browser QA",
      "Overflow & ongoing support",
    ],
    sections: [
      {
        h: "How it works",
        p: [
          "You send the designs or the brief, we agree scope and a fixed price, and we build in your repository or ours with progress you can check at any time. Finished work comes with documentation, so your team or the client's can maintain it after handover.",
          "Every build is checked across Chromium, Firefox, and WebKit at real device widths with Shot Matrix, our own open-source testing tool, before it reaches you.",
        ],
      },
    ],
    faqs: [
      {
        q: "Will my client know you built it?",
        a: "Not unless you tell them. We work under your brand and never contact your client directly without your say-so. We're happy to sign an NDA.",
      },
      {
        q: "Can you take on ongoing overflow rather than single projects?",
        a: "Yes. Some agencies send one-off builds; others keep us on for a set amount of work each month. Both work.",
      },
    ],
  },
];

// The AI entry that leads the AI group: a buyer's word for what the NLP page
// describes technically. The NLP page stays for the search, extraction, and
// summarization work that isn't a chatbot.
const aiChatbots = {
  slug: "ai-chatbots",
  icon: "chat",
  eyebrow: "AI Chatbots & Assistants",
  metaTitle: "AI Chatbots for Business — Custom AI Assistants · Skylanex",
  description:
    "Custom AI chatbots that answer from your own documents, website, and policies — with citations — for your website, your support team, or your staff.",
  title: "AI chatbots that know your business",
  tagline: "Assistants that answer from your own documents, website, and policies — and say so when they don't know.",
  summary:
    "We build AI chatbots and assistants grounded in your own content, so they answer customers and staff accurately, cite where each answer came from, and hand off to a person when they should.",
  highlights: [
    { title: "Answers from your content", text: "Grounded in your documents, website, and knowledge base — not the open internet." },
    { title: "Shows its sources", text: "Every answer links back to where it came from, so people can check it." },
    { title: "Knows its limits", text: "Hands off to a person, or captures the lead, when a question is outside what it should answer." },
  ],
  deliverables: [
    "Website support & sales chat",
    "Internal staff assistants",
    "Lead capture & intake bots",
    "Document & policy Q&A",
    "Integrations with your tools",
    "Monitoring & improvement",
  ],
  sections: [
    {
      h: "Not a generic chatbot",
      p: [
        "A generic chatbot answers confidently from whatever it absorbed on the internet, which is how businesses end up with a bot that invents a refund policy. Ours retrieve the answer from your own material first and are built to decline rather than guess.",
        "We use this approach across our own products — Phansora's research tools cite a source for every claim — and bring the same discipline to yours.",
      ],
    },
    {
      h: "Where businesses use them",
      p: [
        "On a website, to answer the same twenty questions your staff answer every day, and to capture a lead at 11 p.m. when nobody is in the office. Internally, so staff can ask the handbook, the product catalogue, or the procedures manual and get an answer with a page number.",
      ],
    },
  ],
  faqs: [
    {
      q: "Will the chatbot make things up?",
      a: "It's built to answer only from your approved content, to cite its source, and to say it doesn't know — or hand off to a person — when the answer isn't there.",
    },
    {
      q: "What content can it learn from?",
      a: "Your website, PDFs, documents, help articles, product data, and policies. We set up a way to keep it current when that content changes.",
    },
    {
      q: "Is our data kept private?",
      a: "Yes. Your content is used only to answer your users' questions, and we choose AI providers and settings that don't train their models on your data.",
    },
  ],
};

// Buyer-facing first (chatbots, automation), the technical disciplines after.
const AI_ORDER = [
  "ai-chatbots",
  "intelligent-process-automation",
  "ai-application-development",
  "natural-language-processing",
  "machine-learning-data-science",
  "computer-vision-solutions",
  "ai-consulting-strategy",
];

// Starting prices, the one home for them on the site. `usd` is a project's starting
// price, or the rate itself when `per` is an hour. The first line of each service is
// the one its cards show.
const hourly = (label) => [{ label, usd: 45, per: "an hour" }];
const PRICES = {
  "website-design": [
    { label: "Business website, up to 5 pages", usd: 350 },
    { label: "Larger website, up to 15 pages", usd: 1000 },
    { label: "Website redesign", usd: 250 },
    { label: "Website and app fixes", usd: 75 },
    { label: "SEO setup", usd: 75 },
  ],
  "custom-software-development": [{ label: "Web app or dashboard", usd: 1000 }],
  "mobile-app-development": [{ label: "Mobile app for iPhone or Android", usd: 2000 }],
  "ecommerce-development": [{ label: "Online store", usd: 1000 }],
  "ai-chatbots": [{ label: "AI chatbot", usd: 750 }],
  "intelligent-process-automation": [{ label: "AI automation", usd: 350 }],
  "ai-application-development": [
    { label: "AI feature for your site or app", usd: 350 },
    { label: "Custom AI app or agent", usd: 1500 },
  ],
  "natural-language-processing": hourly("Language AI work"),
  "machine-learning-data-science": hourly("Machine learning and data work"),
  "computer-vision-solutions": hourly("Computer vision work"),
  "ai-consulting-strategy": hourly("AI consulting"),
  "website-care-plans": [{ label: "Monthly website care", usd: 50, per: "a month" }],
  "white-label-development": [{ label: "White-label work for agencies", usd: 35, per: "an hour" }],
};

export function priceText({ usd, per }) {
  const amount = `$${usd.toLocaleString("en-US")}`;
  if (per === "an hour") return `${amount} ${per}`;
  return per ? `From ${amount} ${per}` : `From ${amount}`;
}

// `group` places a page on the services index and decides which siblings each page
// suggests. The AI pages keep their slugs, which match the old phansora.com URLs
// that 301 here.
const allServices = [
  ...buildServices.map((s) => ({ ...s, group: "build" })),
  ...[aiChatbots, ...aiTechServices]
    .sort((a, b) => AI_ORDER.indexOf(a.slug) - AI_ORDER.indexOf(b.slug))
    .map((s) => ({ ...s, group: "ai" })),
  ...ongoingServices.map((s) => ({ ...s, group: "ongoing" })),
];

export const services = allServices.map((s) => {
  if (!PRICES[s.slug]) throw new Error(`No price for the ${s.slug} service`);
  return { ...s, prices: PRICES[s.slug] };
});

export const serviceGroups = [
  { key: "build", eyebrow: "Build", title: "Websites, apps & software" },
  { key: "ai", eyebrow: "AI", title: "AI that does real work" },
  { key: "ongoing", eyebrow: "Ongoing", title: "Care & partnerships" },
];

// Portfolio / work. Phansora is the flagship venture; then client + creative work.
export const products = {
  // The platform the rest sit under, so it gets the width and the screenshot rather than a
  // slot in the grid beside its own components.
  //
  // The blurb is Phansora's, not Narrava Studio's. The first draft of this page described
  // it as "the all-in-one AI video production platform", which is the line off Narrava's
  // own hero — Phansora is the suite Narrava is one of five products in.
  featured: {
    name: "Phansora",
    badge: "Featured Platform",
    blurb:
      "The AI platform that turns information into insight. Five focused products for researchers, creators, and analysts — video production, audio courses, research dossiers, origin tracing, and speech.",
    chips: [
      { icon: "clapper", label: "AI Video Studio" },
      { icon: "book", label: "Audio Courses" },
      { icon: "compass", label: "Origin Tracing" },
      { icon: "mic", label: "Text to Speech" },
    ],
    // The landing page on this site, not phansora.com: there is a page here that
    // introduces the suite before handing a visitor over to the product itself.
    href: "/phansora",
    cta: "Explore Phansora",
    // Narrava Studio's editor, the same shot the /phansora page opens with: it is the
    // most recognisable surface in the suite and the one a stranger reads fastest.
    // Sizes is the image column of this card — 0.78fr of a 1152px grid, so it tops out
    // around 490px and the 940 file covers it even at 2x.
    image: "/images/phansora/narrava-studio.webp",
    srcset: "/images/phansora/narrava-studio-940.webp 940w, /images/phansora/narrava-studio.webp 1480w",
    sizes: "(min-width: 1024px) 44vw, 100vw",
    width: 1480,
    height: 925,
    alt: "The Narrava Studio editor with a video called The Corner Bakery: its pictures in the media library, a preview of golden bread captioned “By seven, the bread is golden”, and a timeline of five scenes with narration and music.",
  },

  // `href` is "#" on the ones still waiting for a landing page of their own. They are
  // placeholders, not links — worth replacing before this page is anything but a preview.
  // Shot Matrix is the first with a page, and its page is the tool itself.
  //
  // The five Phansora products go to their own section of /phansora, which is where this
  // site says what each one is. The anchors are the ids sectionHead() renders there
  // (src/pages/phansora.mjs); build.mjs refuses to build if one of them stops existing.
  //
  // `badge` names the kind precisely and `category` picks its colour lane (LANES in
  // src/pages/products.mjs). They are usually the same words and deliberately not the
  // same field: "WordPress Plugin" is a more useful label than "Other", and still belongs
  // in that lane.
  items: [
    {
      name: "Shot Matrix",
      blurb:
        "Screenshot any site across every browser and device from one command — three engines at eight widths, on one page that puts them side by side.",
      category: "dev",
      badge: "Developer Tool",
      icon: "grid",
      href: "/products/shot-matrix",
    },
    {
      name: "Book Alchemy",
      blurb:
        "Turns any book or long document into a structured, multi-session audio course — an AI-designed curriculum, narrated, and grounded in the author's own words.",
      category: "saas",
      badge: "SaaS Platform",
      icon: "book",
      href: "/phansora#book-alchemy",
    },
    {
      name: "Chrono Origin",
      blurb:
        "Traces any story, myth, or claim back to the earliest source the evidence allows, with grounded web search and citations at every step.",
      category: "saas",
      badge: "SaaS Platform",
      icon: "compass",
      href: "/phansora#chrono-origin",
    },
    {
      name: "Research Atlas",
      blurb:
        "Turns complex research into a visual map — sources, ideas and evidence on one canvas, with the connections between them drawn and cited.",
      category: "saas",
      badge: "SaaS Platform",
      icon: "network",
      href: "/phansora#research-atlas",
    },
    {
      name: "SpokenVerse",
      blurb:
        "Turns written work into broadcast-quality audio, with realistic neural voices and cloned narration across multiple languages.",
      category: "saas",
      badge: "SaaS Platform",
      icon: "mic",
      href: "/phansora#spokenverse",
    },
    {
      name: "UI Bible",
      blurb:
        "The permanent interface standard — the reasoning, the measurements, and the working code behind every surface we ship.",
      category: "dev",
      badge: "Developer Tool",
      icon: "palette",
      // The reference itself, not a landing page about it. Absolute, so productCard()
      // opens it in a new tab.
      href: "https://ui.skylanex.com",
      cta: "Open UI Bible",
    },
    {
      name: "Archis",
      blurb:
        "New names, built from ancient roots. Describe what a name should carry and Archis blends real roots from old languages into words that have never been said.",
      category: "ai",
      badge: "AI Tool",
      icon: "spark",
      // Straight to the tool. The landing page at /products/archis still exists and is
      // still linked from the nav and the sitemap; this card skips it.
      href: "https://archis.skylanex.com",
      cta: "Open Archis",
    },
  ],

  // Products that aren't out yet. What each card's heading is comes from the roadmap
  // (src/data/roadmap.json), so a card needs no moving when its product launches. No dates here. A card without an `href` has no page
  // yet, so it is drawn without a link.
  comingSoon: [
    {
      name: "Narrava Studio",
      blurb:
        "The all-in-one AI video studio. Script, storyboard, generate media, cut on a multi-track timeline, and caption it — idea to final cut in one place.",
      category: "saas",
      badge: "SaaS Platform",
      icon: "clapper",
      href: "/phansora#narrava-studio",
    },
    {
      name: "Talari",
      blurb:
        "Design illustrated books page by page, with artwork, frames, and borders made for print.",
      category: "saas",
      badge: "SaaS Platform",
      icon: "palette",
      href: "/products/talari",
    },
    {
      name: "Motius",
      blurb:
        "Learn piano in your browser, with step-by-step lessons and games you play on a real keyboard.",
      category: "other",
      badge: "Music App",
      icon: "headphones",
      href: "/products/motius",
    },
    {
      name: "Mercavo",
      blurb:
        "Standalone WordPress commerce — products, cart, checkout, orders, inventory, tax, and shipping, with no WooCommerce underneath it.",
      category: "other",
      badge: "WordPress Plugin",
      icon: "cart",
      // A "coming soon" page rather than "#": the card is worth clicking once there is
      // something honest on the other side of it.
      href: "/products/mercavo",
    },
    {
      name: "Pulse",
      blurb:
        "Reads your TikTok LIVE comments out loud while you stream, so you never miss one.",
      category: "other",
      badge: "Creator Tool",
      icon: "chat",
      href: "/products/pulse",
    },
  ],

  // Creative reel. Not on the products page any more — kept because the films exist and
  // the data is what a page of their own would be built from.
  creative: [
    {
      slug: "yeshua",
      name: "Yeshua",
      kind: "Short film",
      duration: "0:39",
      aspect: "9/16",
      blurb: "A wandering teacher in a land shadowed by despair.",
    },
    {
      slug: "the-teacher",
      name: "The Teacher",
      kind: "Short film",
      duration: "0:33",
      aspect: "9/16",
      blurb: "One man stands as the storm breaks over open water.",
    },
    {
      slug: "the-face-of-god",
      name: "The Face of God",
      kind: "Short film",
      duration: "0:36",
      aspect: "9/16",
      blurb: "On seeing the divine, and what it asks of the one who looks.",
    },
    {
      slug: "moses-and-the-divine-power-of-a-burning-bush",
      name: "Moses and the Burning Bush",
      kind: "Short film",
      duration: "0:54",
      aspect: "9/16",
      blurb: "The call at Horeb — fire that burns without consuming.",
    },
    {
      slug: "the-water-no-longer-matters",
      name: "The Water No Longer Matters",
      kind: "Short film",
      duration: "0:28",
      aspect: "9/16",
      blurb: "A meditation on thirst, and what finally answers it.",
    },
    {
      slug: "the-lost-prophets-essenes",
      name: "The Lost Prophets: Essenes",
      kind: "Short film",
      duration: "0:33",
      aspect: "9/16",
      blurb: "The desert sect that kept its own counsel, and its own calendar.",
    },
    {
      slug: "pauls-epistles-c50-60-ce",
      name: "Paul's Epistles",
      kind: "Short film",
      duration: "0:34",
      aspect: "9/16",
      blurb: "The letters that shaped a movement, c. 50–60 CE.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Color palettes.
//
// Each palette is a complete, ready-to-ship UI theme: the eight tokens below are
// exactly what src/mockup.mjs needs to render a live website preview in that
// scheme. `mood` drives the filter chips on /solutions/color-palettes.
// `onPrimary` is the text color that sits on a primary-filled button — it is
// stored rather than derived so contrast stays a deliberate choice.
// ---------------------------------------------------------------------------
export const palettes = [
  {
    slug: "counsel-navy",
    name: "Counsel Navy & Brass",
    mood: "dark",
    best: "Law · Finance · Wealth management",
    note: "Deep navy reads as institutional and settled; the brass accent adds age and authority without looking gilded. The safest choice when the buying decision is trust.",
    colors: { bg: "#0b1a2b", surface: "#12263a", border: "#1e3a52", text: "#eaf1f8", muted: "#9db2c6", primary: "#c8a24a", onPrimary: "#10202f", accent: "#4f86b8" },
    variant: "classic",
    demo: {
      brand: "Whitlock & Hale",
      domain: "whitlockhale.com",
      nav: ["Practice Areas", "Attorneys", "Results", "Contact"],
      eyebrow: "Trial Attorneys",
      headline: "When the stakes are highest, preparation wins",
      sub: "Four decades of courtroom results for businesses and families across the state.",
      cta: "Free consultation",
      cta2: "Case results",
      stats: [{ v: "40+", l: "Years" }, { v: "$180M", l: "Recovered" }, { v: "98%", l: "Client rating" }],
      items: [
        { t: "Personal Injury", d: "Serious injury and wrongful death claims." },
        { t: "Business Litigation", d: "Contract, partnership, and fiduciary disputes." },
        { t: "Estate Planning", d: "Wills, trusts, and succession strategy." },
      ],
    },
  },
  {
    slug: "ivory-oxblood",
    name: "Ivory & Oxblood",
    mood: "light",
    best: "Boutique law · Estate planning · Consultancies",
    note: "A warm paper background with a single deep red. Feels like letterpress stationery — premium and personal rather than corporate.",
    colors: { bg: "#faf7f2", surface: "#ffffff", border: "#e6ddd1", text: "#221a15", muted: "#6d6055", primary: "#7b2230", onPrimary: "#ffffff", accent: "#a8763e" },
    variant: "editorial",
    demo: {
      brand: "Ashcroft Legal",
      domain: "ashcroftlegal.com",
      nav: ["Services", "Approach", "Team", "Journal"],
      eyebrow: "Est. 1978",
      headline: "Counsel that stays with the family",
      sub: "Estate, trust, and succession work for people who plan in decades, not quarters.",
      cta: "Book a meeting",
      cta2: "Our approach",
      stats: [{ v: "1,400", l: "Estates" }, { v: "3", l: "Generations" }, { v: "5.0", l: "Rating" }],
      items: [
        { t: "Trusts", d: "Revocable, irrevocable, and charitable." },
        { t: "Probate", d: "Administration handled end to end." },
        { t: "Succession", d: "Passing a business to the next hands." },
      ],
    },
  },
  {
    slug: "safety-orange",
    name: "Safety Orange & Steel",
    mood: "dark",
    best: "Construction · Industrial · Trades",
    note: "Borrowed straight from the jobsite. High-visibility orange on cold steel grays signals capability and scale — and it survives being seen on a phone in daylight.",
    colors: { bg: "#14181d", surface: "#1c2229", border: "#2c343d", text: "#f2f5f8", muted: "#9aa5b1", primary: "#f26522", onPrimary: "#12161b", accent: "#ffc107" },
    variant: "bold",
    demo: {
      brand: "IRONLINE",
      domain: "ironlinebuild.com",
      nav: ["Capabilities", "Projects", "Safety", "Careers"],
      eyebrow: "Commercial General Contractor",
      headline: "WE BUILD WHAT HOLDS",
      sub: "Ground-up commercial, industrial retrofit, and design-build delivery since 1994.",
      cta: "Request a bid",
      cta2: "See projects",
      stats: [{ v: "310", l: "Projects" }, { v: "1.2M", l: "Sq. ft." }, { v: "0", l: "Lost-time" }],
      items: [
        { t: "Design-Build", d: "One contract from drawing to keys." },
        { t: "Industrial", d: "Plants, warehouses, and heavy retrofit." },
        { t: "Preconstruction", d: "Budgets you can actually hold to." },
      ],
    },
  },
  {
    slug: "concrete-blueprint",
    name: "Concrete & Blueprint",
    mood: "light",
    best: "Engineering · Architecture · General contracting",
    note: "Drafting-table blue on concrete gray, with a hazard-yellow accent for calls to action. Technical and legible — good when the site carries a lot of spec detail.",
    colors: { bg: "#f4f5f7", surface: "#ffffff", border: "#dfe3e8", text: "#1b2027", muted: "#626c78", primary: "#1f4e79", onPrimary: "#ffffff", accent: "#f59e0b" },
    variant: "split",
    demo: {
      brand: "Verge Structural",
      domain: "vergestructural.com",
      nav: ["Sectors", "Services", "Insights", "Contact"],
      eyebrow: "Structural Engineering",
      headline: "Engineering that survives the site visit",
      sub: "Structural design, forensic assessment, and permit support for builders who move fast.",
      cta: "Start a project",
      cta2: "Our sectors",
      stats: [{ v: "22", l: "States" }, { v: "4d", l: "Avg. turnaround" }, { v: "96%", l: "First-pass permits" }],
      items: [
        { t: "Design", d: "Steel, concrete, and timber systems." },
        { t: "Forensics", d: "Failure analysis and remediation." },
        { t: "Permitting", d: "Stamped drawings, submitted for you." },
      ],
    },
  },
  {
    slug: "clinical-mint",
    name: "Clinical Blue & Mint",
    mood: "light",
    best: "Medical · Dental · Veterinary",
    note: "Cool, bright, and clean without going sterile. The mint accent is the reassurance color — use it for confirmations, availability, and anything that lowers anxiety.",
    colors: { bg: "#f5fbfc", surface: "#ffffff", border: "#d9eaee", text: "#10262c", muted: "#5b7880", primary: "#0a7ea4", onPrimary: "#ffffff", accent: "#34d399" },
    variant: "split",
    demo: {
      brand: "Northbay Dental",
      domain: "northbaydental.com",
      nav: ["Services", "New Patients", "Insurance", "Book"],
      eyebrow: "Family & Cosmetic Dentistry",
      headline: "Dentistry that doesn't feel like a dentist",
      sub: "Same-week appointments, transparent pricing, and a team that explains everything first.",
      cta: "Book online",
      cta2: "New patients",
      stats: [{ v: "2 days", l: "Avg. wait" }, { v: "4.9★", l: "600 reviews" }, { v: "12", l: "Insurers" }],
      items: [
        { t: "Preventive", d: "Cleanings, sealants, and early detection." },
        { t: "Cosmetic", d: "Veneers, whitening, and alignment." },
        { t: "Emergency", d: "Same-day relief when it can't wait." },
      ],
    },
  },
  {
    slug: "sage-terracotta",
    name: "Sage & Terracotta",
    mood: "warm",
    best: "Interiors · Real estate · Wellness",
    note: "Muted, natural, and photograph-friendly — this scheme deliberately recedes so listing photography and product shots carry the page.",
    colors: { bg: "#f8f6f1", surface: "#ffffff", border: "#e4e0d5", text: "#2a2723", muted: "#6f6a5f", primary: "#7d8b6a", onPrimary: "#ffffff", accent: "#c96f4a" },
    variant: "editorial",
    demo: {
      brand: "Marlowe & Co.",
      domain: "marlowe.co",
      nav: ["Listings", "Sell", "Neighborhoods", "About"],
      eyebrow: "Residential Real Estate",
      headline: "Homes with a point of view",
      sub: "A small brokerage representing architecturally distinct property across the valley.",
      cta: "View listings",
      cta2: "Request a valuation",
      stats: [{ v: "$412M", l: "Volume" }, { v: "18", l: "Days on market" }, { v: "104%", l: "Of asking" }],
      items: [
        { t: "Buying", d: "Off-market access and honest counsel." },
        { t: "Selling", d: "Staging, film, and full-market launch." },
        { t: "Advisory", d: "Portfolio and investment strategy." },
      ],
    },
  },
  {
    slug: "midnight-amber",
    name: "Midnight & Amber",
    mood: "dark",
    best: "Automotive · Trades · Nightlife",
    note: "Near-black with a hot amber. Very high contrast, very confident, and cheap to keep consistent — one accent does all the work.",
    colors: { bg: "#0f1115", surface: "#171a21", border: "#262b35", text: "#f4f6fa", muted: "#98a1b0", primary: "#f5b301", onPrimary: "#14161a", accent: "#ff7a45" },
    variant: "bold",
    demo: {
      brand: "CARDINAL",
      domain: "cardinalhome.com",
      nav: ["Heating", "Cooling", "Plumbing", "Emergency"],
      eyebrow: "24/7 Home Services",
      headline: "SOMEONE IS ALREADY ON THE WAY",
      sub: "HVAC, plumbing, and electrical. Live dispatch, flat-rate pricing, no overtime charges.",
      cta: "Call now",
      cta2: "Book a window",
      stats: [{ v: "47m", l: "Avg. arrival" }, { v: "24/7", l: "Dispatch" }, { v: "10yr", l: "Warranty" }],
      items: [
        { t: "Heating & Cooling", d: "Repair, replace, and maintain." },
        { t: "Plumbing", d: "Leaks, water heaters, and repipes." },
        { t: "Electrical", d: "Panels, EV chargers, and rewiring." },
      ],
    },
  },
  {
    slug: "electric-violet",
    name: "Electric Violet & Cyan",
    mood: "dark",
    best: "SaaS · AI products · Startups",
    note: "The scheme this very site runs on. Violet-to-cyan gradients read as software-native — energetic without the try-hard neon of a pure cyberpunk palette.",
    colors: { bg: "#0a0b12", surface: "#151824", border: "#232838", text: "#eceef6", muted: "#8790ad", primary: "#8b5cf6", onPrimary: "#ffffff", accent: "#22d3ee" },
    variant: "minimal",
    demo: {
      brand: "Loomstack",
      domain: "loomstack.io",
      nav: ["Product", "Docs", "Pricing", "Log in"],
      eyebrow: "Workflow Infrastructure",
      headline: "Ship the pipeline, not the plumbing",
      sub: "Durable job orchestration with retries, observability, and typed contracts out of the box.",
      cta: "Start free",
      cta2: "Read the docs",
      stats: [{ v: "99.99%", l: "Uptime" }, { v: "18ms", l: "p50" }, { v: "3.1B", l: "Jobs/mo" }],
      items: [
        { t: "Durable runs", d: "Resume exactly where it failed." },
        { t: "Typed steps", d: "Schemas enforced at the boundary." },
        { t: "Live traces", d: "Every run, every retry, searchable." },
      ],
    },
  },
  {
    slug: "forest-sand",
    name: "Forest & Sand",
    mood: "dark",
    best: "Landscaping · Outdoor · Hospitality",
    note: "A dark green base is unusual enough to be memorable and calm enough to read for a long time. Sand and moss accents keep it organic.",
    colors: { bg: "#0e1a14", surface: "#14261d", border: "#21382b", text: "#eef5f0", muted: "#93ab9d", primary: "#d9c48f", onPrimary: "#0e1a14", accent: "#4ea87a" },
    variant: "editorial",
    demo: {
      brand: "Ridgefield",
      domain: "ridgefieldland.com",
      nav: ["Design", "Build", "Maintain", "Portfolio"],
      eyebrow: "Landscape Architecture",
      headline: "Ground that improves with every season",
      sub: "Design-build landscape work for estates, wineries, and hospitality grounds.",
      cta: "Start a design",
      cta2: "See portfolio",
      stats: [{ v: "260", l: "Acres" }, { v: "31", l: "Awards" }, { v: "1996", l: "Founded" }],
      items: [
        { t: "Master planning", d: "Grading, drainage, and long horizons." },
        { t: "Installation", d: "Hardscape, planting, and lighting." },
        { t: "Stewardship", d: "Year-round care by the same crew." },
      ],
    },
  },
  {
    slug: "burgundy-cream",
    name: "Burgundy & Cream",
    mood: "warm",
    best: "Fine dining · Wineries · Boutique hotels",
    note: "Cream paper, deep wine, and a soft gold rule. Reads as expensive and unhurried — pair it with a serif and a lot of empty space.",
    colors: { bg: "#fdfaf5", surface: "#ffffff", border: "#ece2d6", text: "#241a1a", muted: "#6e5c58", primary: "#6d1f2c", onPrimary: "#ffffff", accent: "#c2a15c" },
    variant: "editorial",
    demo: {
      brand: "Cellar & Vine",
      domain: "cellarandvine.com",
      nav: ["Menu", "Cellar", "Private Events", "Reserve"],
      eyebrow: "Dinner · Wed–Sun",
      headline: "A short menu, changed often",
      sub: "Seasonal tasting service and an 800-label cellar, two blocks from the river.",
      cta: "Reserve a table",
      cta2: "View the menu",
      stats: [{ v: "800", l: "Labels" }, { v: "6", l: "Courses" }, { v: "'19", l: "Opened" }],
      items: [
        { t: "The tasting", d: "Six courses, paired or unpaired." },
        { t: "The cellar", d: "Private dining for up to fourteen." },
        { t: "Events", d: "Buyouts and seasonal wine dinners." },
      ],
    },
  },
  {
    slug: "mono-ink",
    name: "Monochrome Ink",
    mood: "light",
    best: "Agencies · Portfolios · Editorial",
    note: "Pure black on white with one violent accent. Nothing dates more slowly, and it forces the typography and layout to carry the design.",
    colors: { bg: "#ffffff", surface: "#f6f6f6", border: "#e2e2e2", text: "#0d0d0d", muted: "#6b6b6b", primary: "#0d0d0d", onPrimary: "#ffffff", accent: "#ff4d1f" },
    variant: "minimal",
    demo: {
      brand: "VANTAGE",
      domain: "studiovantage.com",
      nav: ["Work", "Studio", "Journal", "Contact"],
      eyebrow: "Brand & Digital Studio",
      headline: "Fewer, better, louder",
      sub: "We take on six engagements a year and give each of them everything.",
      cta: "Start a conversation",
      cta2: "See the work",
      stats: [{ v: "6", l: "Clients/yr" }, { v: "11", l: "Years" }, { v: "2", l: "Offices" }],
      items: [
        { t: "Identity", d: "Naming, mark, and the system around it." },
        { t: "Digital", d: "Sites and products, designed and built." },
        { t: "Campaign", d: "Launches that actually get noticed." },
      ],
    },
  },
  {
    slug: "ocean-coral",
    name: "Ocean Teal & Coral",
    mood: "cool",
    best: "Travel · Nonprofits · Education",
    note: "Friendly without being childish. Teal carries the structure, coral handles the one thing you most want clicked.",
    colors: { bg: "#f3fafa", surface: "#ffffff", border: "#d6ebeb", text: "#0d2b2b", muted: "#5a7d7d", primary: "#0f766e", onPrimary: "#ffffff", accent: "#fb7185" },
    variant: "split",
    demo: {
      brand: "Tidewater",
      domain: "tidewaterfund.org",
      nav: ["Programs", "Impact", "Volunteer", "Give"],
      eyebrow: "Coastal Conservation",
      headline: "Twelve miles of shoreline, restored",
      sub: "A community fund restoring estuary habitat and teaching the kids who'll inherit it.",
      cta: "Donate",
      cta2: "Volunteer",
      stats: [{ v: "12mi", l: "Restored" }, { v: "4,100", l: "Volunteers" }, { v: "89¢", l: "Per dollar" }],
      items: [
        { t: "Restoration", d: "Marsh, oyster reef, and dune work." },
        { t: "Education", d: "Field programs for 40 local schools." },
        { t: "Advocacy", d: "Policy work at the county level." },
      ],
    },
  },
  {
    slug: "charcoal-lime",
    name: "Charcoal & Lime",
    mood: "dark",
    best: "Gyms · Esports · Logistics",
    note: "Aggressive and modern. Lime on charcoal has enormous contrast, so keep it to buttons, numbers, and rules — a lime paragraph is unreadable.",
    colors: { bg: "#101211", surface: "#191c1a", border: "#272b28", text: "#f1f4f2", muted: "#99a29c", primary: "#a3e635", onPrimary: "#101211", accent: "#22d3ee" },
    variant: "bold",
    demo: {
      brand: "FORGE",
      domain: "forgeathletic.com",
      nav: ["Programs", "Coaches", "Schedule", "Join"],
      eyebrow: "Strength & Conditioning",
      headline: "SHOW UP. GET STRONGER.",
      sub: "Coached barbell, conditioning, and recovery programming — six days a week.",
      cta: "Claim free week",
      cta2: "See schedule",
      stats: [{ v: "62", l: "Classes/wk" }, { v: "9", l: "Coaches" }, { v: "24/7", l: "Access" }],
      items: [
        { t: "Barbell", d: "Squat, press, pull — coached every rep." },
        { t: "Conditioning", d: "Engine work that carries over." },
        { t: "Recovery", d: "Sauna, plunge, and mobility." },
      ],
    },
  },
  {
    slug: "plum-blush",
    name: "Plum & Blush",
    mood: "warm",
    best: "Salons · Med-spas · Boutiques",
    note: "Soft, feminine, and premium. The blush is a tint of the plum rather than a separate hue, which is why the pairing never fights itself.",
    colors: { bg: "#fdf7fa", surface: "#ffffff", border: "#efdfe7", text: "#2a1a24", muted: "#6f5b66", primary: "#7a2e58", onPrimary: "#ffffff", accent: "#e8a0b8" },
    variant: "split",
    demo: {
      brand: "Maison Lune",
      domain: "maisonlune.com",
      nav: ["Treatments", "Team", "Membership", "Book"],
      eyebrow: "Aesthetics & Skin",
      headline: "Skin that looks like you, rested",
      sub: "Medical-grade facials, injectables, and laser — planned as a course, not a one-off.",
      cta: "Book a consult",
      cta2: "Membership",
      stats: [{ v: "4.9★", l: "1.2k reviews" }, { v: "8", l: "Injectors" }, { v: "3", l: "Locations" }],
      items: [
        { t: "Facials", d: "Medical-grade, results in a series." },
        { t: "Injectables", d: "Conservative, natural-looking work." },
        { t: "Laser", d: "Resurfacing, pigment, and hair." },
      ],
    },
  },
  {
    slug: "slate-copper",
    name: "Slate & Copper",
    mood: "dark",
    best: "Manufacturing · B2B services · Energy",
    note: "Industrial but not loud. Copper is warm enough to feel human against slate, and a cold sky-blue secondary keeps data and links legible.",
    colors: { bg: "#131518", surface: "#1b1e23", border: "#2a2f36", text: "#eef1f5", muted: "#97a0ac", primary: "#c1703c", onPrimary: "#ffffff", accent: "#7dd3fc" },
    variant: "split",
    demo: {
      brand: "Halden Industrial",
      domain: "haldenind.com",
      nav: ["Capabilities", "Industries", "Quality", "Quote"],
      eyebrow: "Precision Manufacturing",
      headline: "Tolerances held, lead times met",
      sub: "Five-axis machining, fabrication, and finishing for aerospace and energy programs.",
      cta: "Request a quote",
      cta2: "Capabilities",
      stats: [{ v: "±.0002", l: "Tolerance" }, { v: "AS9100", l: "Certified" }, { v: "99.4%", l: "On time" }],
      items: [
        { t: "Machining", d: "Five-axis, lights-out capable." },
        { t: "Fabrication", d: "Weldments and sheet metal." },
        { t: "Quality", d: "CMM inspection and full traceability." },
      ],
    },
  },
  {
    slug: "arctic-indigo",
    name: "Arctic & Indigo",
    mood: "cool",
    best: "Fintech · Insurance · Accounting",
    note: "The default for anything handling money. Indigo is trusted and unexciting in the best way; the cyan accent keeps charts and dashboards from going flat.",
    colors: { bg: "#f7f9fc", surface: "#ffffff", border: "#e2e8f2", text: "#10172a", muted: "#5b6780", primary: "#3730a3", onPrimary: "#ffffff", accent: "#06b6d4" },
    variant: "minimal",
    demo: {
      brand: "Halcyon",
      domain: "halcyoncpa.com",
      nav: ["Services", "Industries", "Resources", "Client login"],
      eyebrow: "CPAs & Advisors",
      headline: "Books you can close the month on",
      sub: "Outsourced accounting, tax strategy, and CFO advisory for companies from $2M to $80M.",
      cta: "Talk to an advisor",
      cta2: "Our services",
      stats: [{ v: "410", l: "Clients" }, { v: "$1.9B", l: "Under advisory" }, { v: "5d", l: "Close" }],
      items: [
        { t: "Accounting", d: "Monthly close, clean and on time." },
        { t: "Tax", d: "Planning that starts before December." },
        { t: "Advisory", d: "Forecasting, pricing, and capital." },
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// Legal schemes.
//
// Deliberately NOT part of `palettes` above: these exist to dress the law-firm
// concepts on /solutions/law-firms, not to be browsed as a gallery, and folding
// six more into a page that promises sixteen would dilute it. `listed: false`
// tells src/pages/industry.mjs not to link a caption to the palette page.
//
// Two extra tokens beyond the standard eight, used only by the `legal` layout
// variant's figure: `figure` is the suit tone and must read against `bg` on
// both dark and light schemes; `skin` is the head.
//
// The direction of each is drawn from the conventions of the legal-template
// genre — dark ground, metallic accent, serif display — not from any one
// product's composition.
// ---------------------------------------------------------------------------
export const legalPalettes = [
  {
    slug: "casewright",
    name: "Charcoal & Crimson",
    listed: false,
    colors: {
      bg: "#14151a", surface: "#1e2027", border: "#2c2f38", text: "#f5f6f8", muted: "#9aa0ad",
      primary: "#c8102e", onPrimary: "#ffffff", accent: "#e04156", figure: "#2b2f38", skin: "#b98e73",
    },
  },
  {
    slug: "thornbury",
    name: "Sepia & Amber",
    listed: false,
    colors: {
      bg: "#211a12", surface: "#2d2418", border: "#3d3120", text: "#f7f1e6", muted: "#b8a68c",
      primary: "#e0a13a", onPrimary: "#211a12", accent: "#f0c274", figure: "#3a2f1f", skin: "#c9a184",
    },
  },
  {
    slug: "ambersby",
    name: "Cream & Gold",
    listed: false,
    colors: {
      bg: "#f7f3ec", surface: "#ffffff", border: "#e6dccb", text: "#221d16", muted: "#7a6f5e",
      primary: "#b08d57", onPrimary: "#ffffff", accent: "#8c6d3f", figure: "#3b3428", skin: "#c9a184",
    },
  },
  {
    slug: "hollowell",
    name: "Navy & Camel",
    listed: false,
    colors: {
      bg: "#0d1b2e", surface: "#142339", border: "#1f3350", text: "#eef3f9", muted: "#9ab0c8",
      primary: "#c19a6b", onPrimary: "#0d1b2e", accent: "#e0c39b", figure: "#1a2b44", skin: "#c9a184",
    },
  },
  {
    slug: "kestrel",
    name: "Slate & Brass",
    listed: false,
    colors: {
      bg: "#16283c", surface: "#1e3348", border: "#2b4358", text: "#f1f5f9", muted: "#a3b6c7",
      primary: "#c8a06a", onPrimary: "#16283c", accent: "#e3c79a", figure: "#223b52", skin: "#c9a184",
    },
  },
  {
    slug: "stonecourt",
    name: "Plum & Pale Gold",
    listed: false,
    colors: {
      bg: "#1b1b2e", surface: "#24243c", border: "#33334f", text: "#f2f2f7", muted: "#a0a0b8",
      primary: "#d9c98c", onPrimary: "#1b1b2e", accent: "#b9a86a", figure: "#2b2b45", skin: "#c9a184",
    },
  },
];

// ---------------------------------------------------------------------------
// Industry solutions. Each card on /solutions renders a live mockup using the
// referenced palette, so `palette` must match a slug above.
// ---------------------------------------------------------------------------
export const solutions = [
  {
    slug: "attorneys",
    icon: "scale",
    // `landing` points at an industryPages[] slug. When present the /solutions
    // chip and card link to that dedicated page instead of an on-page anchor.
    landing: "law-firms",
    name: "Attorneys & Law Firms",
    tagline: "Authority in the first three seconds",
    summary:
      "Prospects arrive anxious and comparison-shopping. The site's job is to look established, name the practice area they searched for, and make contact a single tap.",
    outcomes: ["Practice-area landing pages that rank", "Case results and credentials up front", "Click-to-call and intake forms that route", "Bar-compliant disclaimers handled"],
    palette: "counsel-navy",
    noun: "law firm",
  },
  {
    slug: "construction",
    icon: "hardhat",
    name: "Construction & Contracting",
    tagline: "Built to win the bid",
    summary:
      "Buyers are checking whether you can handle their scale. Big project photography, hard numbers, safety record, and a bid request that takes thirty seconds.",
    outcomes: ["Project portfolio with scope and square footage", "Safety and certification credibility", "Bid-request and subcontractor intake", "Careers page that actually fills roles"],
    palette: "safety-orange",
    noun: "contractor",
  },
  {
    slug: "medical-dental",
    icon: "pulse",
    landing: "medical-dental",
    name: "Medical & Dental",
    tagline: "Booked before they close the tab",
    summary:
      "Patients decide on availability, insurance, and nerves. Surface all three immediately and connect the booking button to the system you already run.",
    outcomes: ["Online scheduling integration", "Insurance and pricing transparency", "New-patient forms before the visit", "Reviews surfaced where they matter"],
    palette: "clinical-mint",
    noun: "dental practice",
  },
  {
    slug: "home-services",
    icon: "wrench",
    name: "Home Services & Trades",
    tagline: "The call happens on mobile, now",
    summary:
      "HVAC, plumbing, electrical, roofing — almost every visit is an urgent mobile search. Speed, a sticky call button, and service-area pages win the job.",
    outcomes: ["Sub-second mobile load", "Sticky click-to-call on every screen", "Service-area pages for local search", "Emergency vs. scheduled paths split"],
    palette: "midnight-amber",
    noun: "home services",
  },
  {
    slug: "real-estate",
    icon: "home",
    name: "Real Estate & Property",
    tagline: "Let the photography do the selling",
    summary:
      "A restrained, editorial layout that gets out of the way of listing photos and film, with valuation capture as the primary conversion.",
    outcomes: ["IDX / listing feed integration", "Neighborhood guides for organic search", "Valuation and seller lead capture", "Agent profiles that build trust"],
    palette: "sage-terracotta",
    noun: "real estate",
  },
  {
    slug: "restaurants",
    icon: "utensils",
    name: "Restaurants & Hospitality",
    tagline: "Menu, hours, table — nothing else",
    summary:
      "Ninety percent of visitors want one of three things. Everything else is decoration, and decoration that slows the page costs covers.",
    outcomes: ["Reservation platform integration", "Menus as real text, not PDFs", "Private events and buyout inquiry", "Local and map listings kept in sync"],
    palette: "burgundy-cream",
    noun: "restaurant",
  },
  {
    slug: "professional-services",
    icon: "briefcase",
    name: "Accounting & Professional Services",
    tagline: "Credibility, then a calendar link",
    summary:
      "Long consideration cycles reward substance. Publish real expertise, gate almost nothing, and make booking the advisor frictionless.",
    outcomes: ["Service and industry landing pages", "Insight library that compounds in search", "Calendar booking and client portal links", "Structured data for firm and people"],
    palette: "arctic-indigo",
    noun: "professional services",
  },
  {
    slug: "fitness-wellness",
    icon: "dumbbell",
    name: "Fitness & Wellness",
    tagline: "Free week, one tap away",
    summary:
      "Momentum sells memberships. Show the schedule, show the coaches, and make the trial offer impossible to miss on a phone.",
    outcomes: ["Live class schedule embed", "Trial and membership signup flows", "Coach bios and transformation proof", "Retention email and SMS hooks"],
    palette: "charcoal-lime",
    noun: "fitness",
  },
];

// ---------------------------------------------------------------------------
// Design solutions — the kinds of products Skylanex designs and builds, shown
// on /solutions. Each renders a section with a static, modern WebP demo
// (assets/images/solutions/<slug>-640.webp and -1200.webp, drawn by scripts/solution-pictures.mjs) plus copy. This is the
// product-type view of the studio; the AI-specific work lives under /services.
// `example` (optional) links a solution to a deeper, real example page.
// ---------------------------------------------------------------------------
export const designSolutions = [
  {
    slug: "website",
    icon: "browser",
    name: "Website Design",
    tagline: "A site built to convert, not just exist",
    summary:
      "Fast, modern marketing sites designed around the one action your business needs a visitor to take — with the credibility to earn it in the first three seconds.",
    outcomes: ["Conversion-first layout & messaging", "Core Web Vitals green on mobile", "SEO-ready structure & schema", "A design system, not a template"],
    image: "/images/solutions/website",
    imageAlt: "Drawing of a bakery website with a headline and an order button",
    example: { href: "/website-solutions", label: "See examples" },
  },
  {
    slug: "app",
    icon: "app",
    name: "App Design & Development",
    tagline: "Web and mobile apps people love to use",
    summary:
      "From dashboards to full SaaS products and native-feel mobile apps — designed around real workflows and built production-grade on modern infrastructure.",
    outcomes: ["Web & mobile product design", "Design systems & component libraries", "Auth, billing & integrations", "Scalable, maintainable builds"],
    image: "/images/solutions/app",
    imageAlt: "Drawing of a booking app on a tablet and a phone",
  },
  {
    slug: "crm",
    icon: "users",
    name: "CRM & Customer Platforms",
    tagline: "Your pipeline, your rules — not off-the-shelf",
    summary:
      "Custom CRMs, sales pipelines, and client portals shaped to how you actually sell and serve — wired to the tools you already run.",
    outcomes: ["Pipelines & deal tracking", "Contact & account 360° views", "Automations & reminders", "Integrations with your stack"],
    image: "/images/solutions/crm",
    imageAlt: "Drawing of a sales board with deals in four columns",
  },
  {
    slug: "dashboard",
    icon: "chart",
    name: "Dashboards & Analytics",
    tagline: "Decisions from data, at a glance",
    summary:
      "BI dashboards, admin panels, and reporting interfaces that turn scattered numbers into the handful of metrics that actually move the business.",
    outcomes: ["KPI & metric dashboards", "Interactive charts & filters", "Role-based admin panels", "Live data & scheduled reports"],
    image: "/images/solutions/dashboard",
    imageAlt: "Drawing of a dashboard with three figures and a bar chart",
  },
  {
    slug: "ai-chat",
    icon: "chat",
    name: "AI Assistants & Chat",
    tagline: "Copilots grounded in your own data",
    summary:
      "Conversational assistants and copilots that answer from your content with citations — embedded in your product or standing on their own.",
    outcomes: ["Grounded RAG assistants", "In-product copilots", "Support & intake bots", "Cited, trustworthy answers"],
    image: "/images/solutions/ai-chat",
    imageAlt: "Drawing of a chat where an assistant answers a customer’s question",
  },
  {
    slug: "ecommerce",
    icon: "cart",
    name: "E-commerce Storefronts",
    tagline: "Storefronts that turn browsers into buyers",
    summary:
      "Fast, beautiful storefronts with frictionless catalog, cart, and checkout — built to sell on mobile and keep customers coming back.",
    outcomes: ["Catalog & product pages", "Streamlined cart & checkout", "Payments & inventory sync", "Built for mobile conversion"],
    image: "/images/solutions/ecommerce",
    imageAlt: "Drawing of an online shop with products and a cart",
  },
];

// ---------------------------------------------------------------------------
// Industry landing pages — one dedicated, search-targeted page per category,
// rendered by src/pages/industry.mjs at /solutions/<slug>.
//
// This is the deep version of a /solutions card: it targets the term a buyer
// actually searches ("law firm web design"), covers the sub-segments, and
// carries its own FAQ so the page can earn a rich result on its own.
//
// Adding the next category is a data edit — append an entry here and set
// `landing` on the matching solutions[] card. Nothing else needs to change.
//
// NOTE ON THE SHOWCASE: these are original design concepts rendered live from
// the palette system, not photographs of delivered client sites. The firms are
// fictional and the page says so — presenting invented work as a client
// portfolio would be a lie, and the concepts sell the capability anyway.
// ---------------------------------------------------------------------------
export const industryPages = [
  {
    slug: "law-firms",
    solution: "attorneys",
    icon: "scale",
    eyebrow: "Law Firm Web Design",
    // Short form for meta titles only. The eyebrow reads well as a page label but
    // is too long once a firm name and the brand are appended — the concept titles
    // ran to 75 chars and search results cut off the part naming what the page is.
    conceptNoun: "law firm",
    h1: "Law firm websites built to turn a search into a signed client",
    metaTitle: "Law Firm Web Design in North & South Carolina · Skylanex",
    description:
      "Custom law firm website design and development — practice-area architecture, intake that routes, bar-compliant disclaimers, and local SEO. See six original law firm design concepts.",
    lede:
      "Someone searching for an attorney is usually having a bad week. They are anxious, comparing three firms in three tabs, and deciding in seconds whether yours looks like it can handle their problem. Everything below is built around that moment. We design and build websites for law firms in Charlotte, Gastonia, Shelby, Spartanburg and across the Carolinas.",
    conceptsTitle: "Built for Law Firms. Designed to Grow Your Practice.",
    conceptsSub:
      "Each targets a different practice area and a different kind of client — a different tone, structure, and first impression.",
    heroStats: [
      { v: "14", l: "Years building software" },
      { v: "6", l: "Design concepts below" },
      { v: "1", l: "Developer you talk to" },
    ],

    // Six original concepts, labeled by the practice area whose buyer each is
    // pitched at. These render as static WebP in assets/images/concepts/ rather
    // than live palette mockups: the designs carry their own type and color,
    // which the eight-token palette system can't reproduce. `slug` is both the
    // image filename and the key — see src/pages/industry.mjs.
    // Each concept gets a dedicated detail page at /solutions/<slug>/<concept>
    // with a larger render, the design rationale, and a "design mine" CTA.
    // `firm` is the name shown in the design itself (it becomes the page H1);
    // `blurb` is the one-line pitch (also the detail page's meta description);
    // `points` are what the direction does; `palette` is the color direction
    // shown on the detail page — its swatches are sampled from the actual image
    // so the panel matches what the visitor is looking at.
    showcase: [
      {
        slug: "hawthorne",
        firm: "Hawthorne Law Group",
        label: "Business & corporate litigation",
        palette: {
          name: "Charcoal & Gold",
          colors: { bg: "#14161a", surface: "#1f232b", primary: "#c9a24a", accent: "#e2c584", text: "#f5f6f8" },
        },
        blurb:
          "A restrained, boardroom-grade layout for a firm used to high-stakes commercial disputes — proof of results before any pitch.",
        points: [
          "Representative matters and results lead the page, so a general counsel doing due diligence sees the track record first.",
          "A charcoal-and-gold palette that reads as institutional and established, not flashy.",
          "Attorney credentials structured for search and for the buyer who is comparing firms tab by tab.",
        ],
      },
      {
        slug: "lexford",
        firm: "Lexford Law",
        label: "Personal injury & civil rights",
        palette: {
          name: "Deep Navy & Gold",
          colors: { bg: "#142231", surface: "#1e3149", primary: "#c6a45c", accent: "#e0c78c", text: "#f2f5f9" },
        },
        blurb:
          "Built for the anxious mobile searcher after an accident — bold, urgent, and impossible to misread, with the next step always a thumb away.",
        points: [
          "Click-to-call fixed to the screen; the phone number is never more than one tap from anywhere on the page.",
          "Warm gold accents on deep navy that pull the eye straight to the action.",
          "Results and testimonials framed to respect personal-injury advertising rules.",
        ],
      },
      {
        slug: "westbridge",
        firm: "Westbridge Law Group",
        label: "Estate planning & appellate",
        palette: {
          name: "Navy, Ivory & Gold",
          colors: { bg: "#151d27", surface: "#f5f2ec", primary: "#bd9354", accent: "#d8bd82", text: "#1b2430" },
        },
        blurb:
          "A quiet, editorial layout for a practice built on trust and discretion — it reads like a private bank, not a billboard.",
        points: [
          "A navy, ivory, and gold palette and serif display that signal permanence and care.",
          "A long-form content architecture for the questions estate clients actually research.",
          "Appellate credentials and published work given room to breathe.",
        ],
      },
      {
        slug: "clarion",
        firm: "Greg & Abbot",
        label: "Family law & divorce",
        palette: {
          name: "Royal Navy & Gold",
          colors: { bg: "#0e273e", surface: "#f4f6f9", primary: "#c6993f", accent: "#e0be79", text: "#12283f" },
        },
        blurb:
          "Warm and human without losing authority — for clients making one of the hardest decisions of their life. Calm, clear, and never cold.",
        points: [
          "A confident royal-navy-and-gold palette with generous spacing that steadies a hard moment.",
          "A confidential intake path designed for a sensitive first contact.",
          "Plain-language answers to the questions clients are often afraid to ask.",
        ],
      },
      {
        slug: "harbor",
        firm: "Grand Oak Law Group",
        label: "Criminal defense",
        palette: {
          name: "Sandstone & Navy",
          colors: { bg: "#20303f", surface: "#f6f2ea", primary: "#c1a05d", accent: "#e0c890", text: "#1d2c3b" },
        },
        blurb:
          "Grounded and serious, built for someone searching at 2 a.m. after an arrest — it projects steadiness and moves fast.",
        points: [
          "Emergency and 24/7 contact paths surfaced above everything else.",
          "A warm sandstone-and-navy palette that reads as composed, not alarming.",
          "Case dispositions and defense record presented within bar rules.",
        ],
      },
      {
        slug: "apex",
        firm: "Apex Legal",
        label: "Immigration & business",
        palette: {
          name: "Espresso & Amber",
          colors: { bg: "#1b1612", surface: "#2a2119", primary: "#d99a3c", accent: "#edc37c", text: "#f6efe4" },
        },
        blurb:
          "Welcoming and modern for a practice serving clients across languages and borders — approachable, but unmistakably professional.",
        points: [
          "A warm espresso-and-amber palette and open layout that reads as inviting, not intimidating.",
          "Structured for multilingual content and cross-border service pages.",
          "Clear, separate pathways for individual and business immigration matters.",
        ],
      },
    ],

    // Practice areas get their own page each — this is the search unit.
    segments: [
      "Personal Injury",
      "Criminal Defense",
      "Family Law & Divorce",
      "Estate Planning & Probate",
      "Business & Corporate",
      "Immigration",
      "Employment & Labor",
      "Real Estate",
      "Bankruptcy",
      "Intellectual Property",
      "Medical Malpractice",
      "Workers' Compensation",
    ],

    // What actually ships.
    included: [
      { t: "Practice-area architecture", d: "One page per practice area, per location — the unit people actually search for." },
      { t: "Attorney profiles", d: "Bios, bar admissions, education, and published work, all structured for search." },
      { t: "Case results module", d: "Verdicts and settlements with the disclaimers your state requires." },
      { t: "Intake that routes", d: "Forms and click-to-call wired to your case management or inbox, not a black hole." },
      { t: "Compliance handled", d: "Disclaimers, no-guarantee language, and prior-results notices reviewed against your bar rules." },
      { t: "Accessibility", d: "WCAG 2.1 AA — a real risk area for public-facing legal sites." },
      { t: "Structured data", d: "LegalService, Attorney, and FAQ schema so search engines can read the firm." },
      { t: "Speed & mobile", d: "Core Web Vitals green on a phone, on cell service, which is where the calls come from." },
    ],

    // Why this vertical is genuinely different from a generic business site.
    differentiators: [
      {
        icon: "shield",
        t: "The visitor is in crisis",
        d: "They are not browsing. Injury, arrest, divorce, a death in the family — the page has to be calm, obvious, and fast, with the next step never more than one tap away.",
      },
      {
        icon: "scale",
        t: "Bar rules are not optional",
        d: "Advertising rules, testimonial restrictions, and prior-results disclaimers vary by state. We build to your jurisdiction's rules and hand you the language for your compliance review.",
      },
      {
        icon: "layers",
        t: "Practice area is the search unit",
        d: "Nobody searches for 'law firm.' They search 'car accident lawyer Greenville.' The site is structured as one strong page per practice area and market, not one page about everything.",
      },
      {
        icon: "bolt",
        t: "Intake is the conversion",
        d: "A form that lands in an unwatched inbox is a lost client. Submissions route to the right person, with the confidentiality notice the form legally needs to carry.",
      },
    ],

    seoPoints: [
      { t: "Practice area × location pages", d: "The page architecture that captures how legal searches are actually typed." },
      { t: "LegalService & Attorney schema", d: "Structured data for the firm, each attorney, and each practice area." },
      { t: "Local presence", d: "Google Business Profile, consistent citations, and location pages for each office." },
      { t: "Answer-first content", d: "The questions clients ask before hiring — written to be found, and to be useful." },
      { t: "Migration without loss", d: "Redesigns ship with a redirect map so existing rankings survive the launch." },
      { t: "Reviews within the rules", d: "A review strategy that respects the testimonial restrictions in your state." },
    ],

    faqs: [
      {
        q: "How much does a law firm website cost?",
        a: "Scope drives it. A focused site for a solo practice is a very different build than a multi-office firm with twelve practice areas and case-management integration. You get a fixed number after a short scoping call — not an hourly meter, and not a number we made up before understanding the firm.",
      },
      {
        q: "How long does it take?",
        a: "A focused practice site typically runs 3–5 weeks from kickoff; a larger multi-practice build usually runs 8–12. You see working pages every week rather than waiting for a single reveal at the end.",
      },
      {
        q: "Do you handle bar compliance and disclaimers?",
        a: "We build to your state's advertising rules and include the standard disclaimers, prior-results notices, and no-attorney-client-relationship language in the right places. We are developers, not your ethics counsel — the final language goes to you or your compliance reviewer before launch.",
      },
      {
        q: "Can you integrate with our case management software?",
        a: "Yes. Intake forms can route into Clio, MyCase, Filevine, Smokeball, or plain email and your CRM. If the tool has an API or a webhook, it can be wired up.",
      },
      {
        q: "Do you do the SEO too, or just the site?",
        a: "The site ships SEO-ready: practice-area architecture, structured data, clean technical foundation, and a content plan for the pages that will earn traffic next. Ongoing content and link work is a separate engagement if you want it.",
      },
      {
        q: "We already have a site. Can you redesign it without losing our rankings?",
        a: "Yes, and that planning happens before anything is built. Existing URLs get mapped and redirected, high-performing pages are identified and preserved, and rankings are watched through the launch window.",
      },
      {
        q: "Who owns the website when it's done?",
        a: "You do — the code, the content, the domain, and the accounts. No proprietary platform you can only leave by starting over.",
      },
      {
        q: "Do you work with solo attorneys and small firms?",
        a: "Yes. A solo practice with one sharp practice-area page often outperforms a regional firm with a neglected site. The engagement scales to the firm.",
      },
    ],
  },
  {
    slug: "medical-dental",
    solution: "medical-dental",
    icon: "pulse",
    eyebrow: "Medical & Dental Web Design",
    conceptNoun: "healthcare",
    h1: "Medical and dental websites built to fill the schedule",
    metaTitle: "Medical & Dental Web Design in North & South Carolina · Skylanex",
    description:
      "Custom medical and dental website design — online scheduling, insurance transparency, patient intake, and local SEO. See six original healthcare design concepts.",
    lede:
      "A patient choosing a practice decides on three things in seconds: can they get seen soon, are they covered, and does this place feel safe. Surface all three immediately and connect the booking button to the system you already run — everything below is built around that moment. We design and build websites for medical and dental practices in Charlotte, Gastonia, Shelby, Spartanburg and across the Carolinas.",
    conceptsTitle: "Built for Medical & Dental. Designed to Fill Your Schedule.",
    conceptsSub:
      "Each targets a different kind of practice and patient — a different tone, structure, and first impression.",
    heroStats: [
      { v: "14", l: "Years building software" },
      { v: "6", l: "Design concepts below" },
      { v: "1", l: "Developer you talk to" },
    ],

    showcase: [
      {
        slug: "meridian",
        firm: "Meridian Medical",
        label: "Primary care & family medicine",
        palette: {
          name: "Clinical Blue & White",
          colors: { bg: "#e6eef8", surface: "#ffffff", primary: "#2878c8", accent: "#0a9cc4", text: "#12294a" },
        },
        blurb:
          "Bright, reassuring, and built to book — a primary-care site that surfaces availability, insurance, and trust before a nervous patient bounces.",
        points: [
          "Online scheduling and 'find a doctor' above the fold, wired to the system you already run.",
          "A calm clinical-blue palette that reads as clean, modern, and trustworthy.",
          "Insurance, hours, and locations answered before the patient has to ask.",
        ],
      },
      {
        slug: "northpoint",
        firm: "Northpoint Veterinary Care",
        label: "Veterinary & animal care",
        palette: {
          name: "Sage & Cream",
          colors: { bg: "#eee9dd", surface: "#ffffff", primary: "#3d4a2e", accent: "#9c8a52", text: "#2b3320" },
        },
        blurb:
          "Warm and friendly for the practice pet owners love — compassion up front, with booking and emergency contact never more than a tap away.",
        points: [
          "A soft sage-and-cream palette that feels caring, not clinical.",
          "Appointment booking and after-hours emergency paths surfaced immediately.",
          "Services laid out the way owners think — wellness, dental, vaccinations, emergencies.",
        ],
      },
      {
        slug: "summit",
        firm: "Summit Care",
        label: "Fertility & women's health",
        palette: {
          name: "Blush & Plum",
          colors: { bg: "#f6e9ec", surface: "#ffffff", primary: "#a8466c", accent: "#d98aa6", text: "#332a44" },
        },
        blurb:
          "Gentle and hopeful for a sensitive journey — a fertility and women's-health practice that leads with compassion and a clear first step.",
        points: [
          "A tender blush-and-plum palette that lowers the temperature of an emotional decision.",
          "Consultation booking and specialist search designed for a careful first contact.",
          "Content that answers the questions patients are anxious to ask.",
        ],
      },
      {
        slug: "elevation",
        firm: "Elevation Physiotherapy",
        label: "Physical therapy & rehab",
        palette: {
          name: "Indigo & Teal",
          colors: { bg: "#282153", surface: "#f2f1fa", primary: "#3aa89a", accent: "#7c5cc4", text: "#f0eefb" },
        },
        blurb:
          "Bold and energetic for movement and recovery — a physio and rehab practice that projects momentum and gets patients booked.",
        points: [
          "A confident indigo-and-teal palette that reads as active and results-driven.",
          "Conditions and services organized around what hurts and what comes next.",
          "Book-an-appointment and therapist profiles front and center.",
        ],
      },
      {
        slug: "heritage",
        firm: "Heritage Dental",
        label: "Dentistry & cosmetic",
        palette: {
          name: "Navy & Gold",
          colors: { bg: "#14263f", surface: "#f4f7fa", primary: "#c6a04c", accent: "#e0c489", text: "#15273f" },
        },
        blurb:
          "Polished and reassuring for a modern dental practice — advanced care and beautiful, comfortable smiles, with booking one tap away.",
        points: [
          "A navy-and-gold palette that signals premium, trustworthy care.",
          "Services split the way patients search — general, implants, cosmetic, emergency.",
          "Appointment booking and new-patient reassurance surfaced up front.",
        ],
      },
      {
        slug: "riverbend",
        firm: "Riverbend Hospital",
        label: "Hospitals & health systems",
        palette: {
          name: "Deep Blue & Sky",
          colors: { bg: "#12315e", surface: "#eef4fb", primary: "#1f5fa8", accent: "#5aa0dc", text: "#12294a" },
        },
        blurb:
          "Authoritative and community-minded for a hospital or health system — expert care made easy to navigate, from find-a-doctor to pay-my-bill.",
        points: [
          "A deep-blue palette that reads as established, safe, and community-rooted.",
          "Wayfinding for the things visitors actually need — ER, find a doctor, billing.",
          "Built to scale across service lines, locations, and provider directories.",
        ],
      },
    ],

    segments: [
      "Primary & Family Care",
      "Dentistry",
      "Pediatrics",
      "Dermatology",
      "Orthopedics & Physical Therapy",
      "OB-GYN & Fertility",
      "Cardiology",
      "Urgent Care",
      "Veterinary",
      "Optometry",
      "Mental & Behavioral Health",
      "Med Spa & Aesthetics",
    ],

    included: [
      { t: "Online scheduling", d: "Booking wired into the system you already run — no double-entry, no phone tag." },
      { t: "Insurance & pricing clarity", d: "Accepted plans and costs surfaced where patients look first." },
      { t: "Patient intake", d: "New-patient forms completed before the visit, routed to your front desk or EHR." },
      { t: "Provider profiles", d: "Doctors, credentials, and specialties structured for search and trust." },
      { t: "Service-line architecture", d: "One clear page per service and location — the unit patients actually search." },
      { t: "HIPAA-aware forms", d: "Intake and contact built with consent, encryption, and correct routing." },
      { t: "Accessibility", d: "WCAG 2.1 AA — a real requirement for public-facing healthcare sites." },
      { t: "Speed & mobile", d: "Core Web Vitals green on a phone, where most patients book from." },
    ],

    differentiators: [
      {
        icon: "pulse",
        t: "The visitor is deciding fast",
        d: "Availability, insurance, and nerves decide it. Surface all three immediately, or they book the next practice on the list.",
      },
      {
        icon: "shield",
        t: "Privacy is not optional",
        d: "Intake and contact forms handle PHI. We build with consent, encryption in transit, and HIPAA-aware routing — and flag anything that needs a BAA for your review.",
      },
      {
        icon: "layers",
        t: "Service line is the search unit",
        d: "Nobody searches 'medical practice.' They search 'pediatric dentist Greenville.' The site is one strong page per service and location, not one page about everything.",
      },
      {
        icon: "bolt",
        t: "Booking is the conversion",
        d: "A schedule that isn't connected is a lost patient. Booking routes into your PMS or EHR, with the reminders that cut no-shows.",
      },
    ],

    seoPoints: [
      { t: "Service × location pages", d: "The architecture that captures how patients actually search for care." },
      { t: "MedicalOrganization & Physician schema", d: "Structured data for the practice, each provider, and each service." },
      { t: "Local presence", d: "Google Business Profile, consistent citations, and a page per location." },
      { t: "Answer-first content", d: "The questions patients ask before booking — written to be found, and to be useful." },
      { t: "Migration without loss", d: "Redesigns ship with a redirect map so existing rankings survive the launch." },
      { t: "Reviews that build trust", d: "A review strategy that surfaces real patient feedback where it converts." },
    ],

    faqs: [
      {
        q: "How much does a medical or dental website cost?",
        a: "Scope drives it. A single-location practice is a very different build than a multi-site group or a hospital with dozens of service lines and EHR integration. You get a fixed number after a short scoping call — not an hourly meter, and not a number we made up before understanding the practice.",
      },
      {
        q: "How long does it take?",
        a: "A focused single-practice site typically runs 3–5 weeks from kickoff; a larger multi-location group or hospital usually runs 8–12+. You see working pages every week rather than waiting for a single reveal at the end.",
      },
      {
        q: "Can it connect to our scheduling or EHR system?",
        a: "Yes. Booking and intake can route into platforms like Dentrix, Open Dental, athenahealth, Epic, NexHealth, or plain email and your CRM. If the tool has an API or a webhook, it can be wired up.",
      },
      {
        q: "Is it HIPAA compliant?",
        a: "We build forms and data flows to be HIPAA-aware — consent, encryption in transit, and proper routing — and flag anything that needs a Business Associate Agreement. Final compliance sign-off is yours or your compliance officer's.",
      },
      {
        q: "Do you handle online scheduling and reminders?",
        a: "Yes. Scheduling integrates with your booking platform, including automated reminders that measurably reduce no-shows.",
      },
      {
        q: "Do you do the SEO too, or just the site?",
        a: "The site ships SEO-ready: service-and-location architecture, structured data, a clean technical foundation, and a content plan for the pages that will earn traffic next. Ongoing content and link work is a separate engagement if you want it.",
      },
      {
        q: "We already have a site. Can you redesign it without losing our rankings?",
        a: "Yes, and that planning happens before anything is built. Existing URLs get mapped and redirected, high-performing pages are preserved, and rankings are watched through the launch window.",
      },
      {
        q: "Do you work with solo practices and single-location clinics?",
        a: "Yes. The engagement scales from a solo dentist or a single clinic to a multi-site group or hospital system.",
      },
    ],
  },
];

export const stats = [
  { value: "14", label: "Years building software" },
  { value: "50+", label: "Projects shipped" },
  { value: "50+", label: "Happy clients" },
  { value: "25+", label: "Technologies mastered" },
];

// Social proof — real names of teams/products worked with (logos can replace text later).
export const trustedBy = ["T-Mobile", "WastePay", "Lanmark360", "160over90", "Phansora"];

// FAQ — buyer questions (drives the FAQ section + FAQPage structured data / rich results).
export const faqs = [
  {
    q: "What kinds of AI projects do you take on?",
    a: "Everything from LLM-powered apps and agents, RAG and semantic search, and document automation to predictive machine-learning models and computer vision. If it involves shipping real, production AI software, it's in scope.",
  },
  {
    q: "Do you work with startups, or only enterprises?",
    a: "Both. We have delivered for enterprises like T-Mobile and for lean startups. The engagement scales to the problem — a focused prototype for a startup or a production system for an enterprise team.",
  },
  {
    q: "Is AI actually the right fit for our problem?",
    a: "Sometimes it isn't — and we'll tell you honestly. Every engagement starts with discovery to confirm AI adds real value before any build. If a simpler tool wins, that's the recommendation.",
  },
  {
    q: "How long does a typical project take?",
    a: "A validated prototype often takes 2–4 weeks; a production-ready system typically runs 6–12 weeks depending on scope, data, and integrations. You see working software every week either way.",
  },
  {
    q: "Can you work with our existing team and tech stack?",
    a: "Yes. We integrate with your engineers, tools, and infrastructure — Python, TypeScript, React, cloud, your data warehouse — rather than forcing a rewrite.",
  },
  {
    q: "How do we get started?",
    a: "Send a short note about what you're building via the contact page. You'll get a personal reply and a short call to scope it.",
  },
];
