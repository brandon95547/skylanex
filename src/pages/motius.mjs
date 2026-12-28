import { comingSoonPage } from "../product-page.mjs";

// The screenshots are of the real app, signed in as a demo player.
export const motiusPage = comingSoonPage({
  name: "Motius",
  slug: "motius",
  metaTitle: "Motius — learn piano in your browser · Skylanex",
  description:
    "Motius teaches piano in your browser. Follow the lit keys through short lessons, songs and games, on screen or on your own MIDI keyboard. Coming soon.",
  eyebrow: "Piano lessons in your browser",
  tagline: "Learn piano one lit-up note at a time.",
  intro: "Short lessons, real songs and games that show you which key to play and which finger to use.",
  hero: {
    name: "motius-song", widths: [1152, 2304], width: 2304, height: 1296,
    alt: "Motius playing an easy Ode to Joy: blue and green bars with finger numbers fall onto a piano keyboard, where the keys being played are lit and two hands show the fingering.",
  },
  capabilities: [
    { icon: "eye", title: "Follow the lights", sub: "Falling notes land on the keys as they play." },
    { icon: "headphones", title: "Listen, learn, practice", sub: "Hear a song, take it step by step, then keep time." },
    { icon: "app", title: "Use your own piano", sub: "Connect a MIDI keyboard, or tap the keys on screen." },
    { icon: "folder", title: "Bring your own songs", sub: "Import MIDI, MusicXML and MuseScore files." },
  ],
  detail: {
    title: "Lessons that start at the beginning",
    sub: "No reading music first. You play from the first minute.",
    steps: [
      ["See the goal", "Each lesson opens with what you’ll do and which fingers you’ll use."],
      ["Play along", "The next key lights up and waits for you."],
      ["Take the challenge", "Short challenges check what you just learned."],
      ["Watch it add up", "Scores, badges, a practice streak and a weekly goal track your progress."],
    ],
    screen: {
      name: "motius-lesson", widths: [700, 1300], width: 1300, height: 732,
      alt: "The start of a Motius lesson called “Left and right”: the objective in two sentences, and a drawing of both hands with each finger numbered.",
    },
  },
  status: [
    ["Working now", "Piano Foundations, the first interval lessons, the song library and an interval game."],
    ["Still being written", "Chords, technique, rhythm, reading music and the rest of the course."],
    ["When", "We’ll announce the date once it’s ready."],
  ],
  cta: {
    title: "Want to learn piano with Motius?",
    sub: "Tell us where you’re starting from, and we’ll let you know when it opens.",
    primaryLabel: "Contact us",
  },
});
