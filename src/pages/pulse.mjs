import { comingSoonPage } from "../product-page.mjs";

// The screenshots are of the real app, with made-up names and comments.
export const pulsePage = comingSoonPage({
  name: "Pulse",
  slug: "pulse",
  metaTitle: "Pulse — hear your TikTok LIVE comments · Skylanex",
  description:
    "Pulse reads your TikTok LIVE comments out loud while you stream, with your choice of voice and filters for links, spam and blocked words. Coming soon.",
  eyebrow: "For TikTok LIVE creators",
  tagline: "Hear every comment without looking down.",
  intro: "Pulse reads your LIVE comments out loud, one at a time, so you can keep your eyes on the camera.",
  hero: {
    name: "pulse-live", widths: [1152, 2304], width: 2304, height: 1514,
    alt: "Pulse connected to a LIVE: the comment being read, five sample comments waiting below it, and controls for the voice’s speed, pitch and volume.",
  },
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
  status: [
    ["Working now", "Reading comments, voices, filters and join alerts, on a Mac."],
    ["Good to know", "Pulse is made by Skylanex. It isn’t made or endorsed by TikTok."],
    ["When", "We’ll announce the date once it’s ready."],
  ],
  cta: {
    title: "Do you go LIVE on TikTok?",
    sub: "Tell us how you stream, and we’ll let you know when Pulse is ready.",
    primaryLabel: "Contact us",
  },
});
