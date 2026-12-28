import { comingSoonPage } from "../product-page.mjs";

// The screenshots are of the real studio, with a sample book.
export const talariPage = comingSoonPage({
  name: "Talari",
  slug: "talari",
  metaTitle: "Talari — design illustrated books · Skylanex",
  description:
    "Talari is a studio for illustrated books: plan the chapters, choose an era, design every page with frames and artwork, and export a PDF. Coming soon.",
  eyebrow: "Illustrated book studio",
  tagline: "Turn an idea into a finished, illustrated book.",
  intro: "Plan it, write it, design every page and export it, all in one place.",
  hero: {
    name: "talari-design", widths: [1152, 2304], width: 2304, height: 1296,
    alt: "Talari’s Design screen: a navy book cover titled “The Lighthouse, A Journey Through Time”, with a pale gold lighthouse inside a gilded frame of leaves, beside a panel of frame sets to choose from.",
  },
  capabilities: [
    { icon: "book", title: "Start your way", sub: "Begin with an idea, your documents or a book." },
    { icon: "palette", title: "Frames and artwork", sub: "Over 2,500 pieces, from borders to emblems." },
    { icon: "spark", title: "Pictures made with AI", sub: "Describe a picture and place it on the page." },
    { icon: "download", title: "PDF export", sub: "For the screen, a printer or a folded booklet." },
  ],
  detail: {
    title: "From first idea to finished book",
    sub: "Five steps, in order. You can go back to any of them.",
    steps: [
      ["Source", "Bring in what you have, or describe the book you want."],
      ["Blueprint", "Set the title, the readers and the tone, then shape the chapter outline."],
      ["Style", "Pick an era, from Classical Antiquity onward. It sets the frames and ornament you see first."],
      ["Design", "Arrange the cover, the spine and every page. Change colors, type and artwork as you go."],
      ["Export", "Check the book over, then save it as a PDF."],
    ],
    screen: {
      name: "talari-style", widths: [700, 1300], width: 1300, height: 732,
      alt: "Talari’s Style screen: a grid of eras, each shown as an ornate book cover, with the Victorian era chosen.",
    },
  },
  status: [
    ["Working now", "All five steps, from the first idea to the exported PDF."],
    ["Where it will live", "Inside Phansora, on the same account as its other tools."],
    ["When", "We’ll announce the date once it’s ready."],
  ],
  cta: {
    title: "Have a book in mind?",
    sub: "Tell us what you’d like to make, and we’ll let you know when Talari opens.",
    primaryLabel: "Contact us",
  },
});
