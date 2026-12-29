import { productPage } from "../product-page.mjs";

// The screenshots are of the real app, with made-up names and comments.
export const pulsePage = productPage({
  name: "Pulse",
  slug: "pulse",
  metaTitle: "Pulse — hear your TikTok LIVE comments · Skylanex",
  description:
    "Pulse reads your TikTok LIVE comments out loud while you stream, with filters for links and spam. Free to use, with more for $10 a month.",
  eyebrow: "For TikTok LIVE creators",
  tagline: "Hear every comment without looking down.",
  intro: "Pulse reads your LIVE comments out loud, one at a time, so you can keep your eyes on the camera.",
  hero: {
    name: "pulse-live", widths: [1152, 2304], width: 2304, height: 1514,
    alt: "Pulse connected to a LIVE: the comment being read, five sample comments waiting below it, and controls for the voice’s speed, pitch and volume.",
  },
  app: { href: "/pulse/", label: "Get Pulse", note: "Free to start, $10 a month for more", icon: "bolt" },
  capabilities: [
    { icon: "mic", title: "Reads out loud", sub: "New comments are spoken as they arrive." },
    { icon: "sliders", title: "Your choice of voice", sub: "Set the voice, speed, pitch and volume." },
    { icon: "shield", title: "Filters", sub: "Skip links, emoji, and words or names you block." },
    { icon: "bolt", title: "Join alerts", sub: "Hear a sound when someone asks to join as a guest." },
  ],
  detail: {
    title: "Simple enough to use mid-stream",
    sub: "Set it up once, then leave it in the background.",
    steps: [
      ["Go LIVE", "Start your stream on TikTok as you always do."],
      ["Type your username", "Press Start, and Pulse connects to your LIVE."],
      ["Keep streaming", "Comments are read in order. Skip one, or clear the ones waiting."],
      ["Stay in control in a busy chat", "Cap long comments, and keep only the newest ones waiting."],
    ],
    screen: {
      name: "pulse-filters", widths: [700, 1300], width: 1300, height: 996,
      alt: "Pulse’s Filters tab: switches to skip links and emoji-only comments, limits on comment length and how many wait, and lists of blocked words and names.",
    },
  },
  plans: {
    title: "What it costs",
    sub: "Use it free in your browser. Pay monthly for more, and cancel whenever you like.",
    items: [
      { name: "Free", price: "$0", features: ["Comments read out loud with your computer’s own voice", "Skip links and emoji-only comments", "Limits on comment length and how many wait"] },
      { name: "Pulse", price: "$10 a month", features: ["Everything in Free", "Any voice on your computer, with its speed and pitch", "Blocked words and names", "A sound when someone asks to join your LIVE"] },
    ],
  },
  status: [
    ["What you need", "A Skylanex account, your own TikTok LIVE, and the page left open while you stream."],
    ["Good to know", "Pulse isn’t made or endorsed by TikTok. TikTok has no official way to read comments, so it could stop working."],
    ["Terms", `Payments renew monthly until you cancel. Read the <a class="text-primary-200 underline underline-offset-4 hover:text-fg" href="/terms#pulse">Pulse terms</a>.`],
  ],
  cta: {
    title: "Do you go LIVE on TikTok?",
    sub: "Start free, and hear your comments while you stream.",
    primaryLabel: "Get Pulse",
    primaryHref: "/pulse/",
  },
});
