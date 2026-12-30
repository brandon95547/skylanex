import { icon } from "../layout.mjs";
import { heroGlow, afterHero } from "../ui.mjs";
import { site } from "../../site.config.mjs";

const minutes = site.booking.minutes;
const url = site.booking.url;

const callPoints = [
  `${minutes} minutes, by video call or phone — whichever suits you.`,
  "A look at what you’re building and what’s getting in the way.",
  "An honest answer on the best approach — including if AI isn’t the right tool.",
  "Clear next steps, and a rough idea of cost and timing.",
];

// The main card changes with the setting: once a scheduling page is connected it is
// the one big action; until then the page points at the contact form instead.
const mainCard = url
  ? `<div class="reveal rounded-3xl border border-surface-800 bg-surface-900/50 p-6 sm:p-8">
        <span class="inline-grid h-12 w-12 place-items-center rounded-xl bg-primary-500/10 text-primary-200">${icon("calendar", "h-6 w-6")}</span>
        <h2 class="mt-4 text-2xl font-bold text-fg">Pick a time that works for you</h2>
        <p class="mt-3 max-w-lg leading-relaxed text-fg-secondary">Choose a day and time on the scheduling page. You’ll get a confirmation email with a calendar invite right away, and a reminder before the call.</p>
        <a href="${url}" class="btn btn-signature mt-6 w-full sm:w-auto">Pick a time ${icon("arrow", "h-4 w-4")}</a>
        <p class="mt-3 text-sm text-fg-muted">Times are shown in your own time zone. Need to move or cancel? The confirmation email has links for both.</p>
      </div>`
  : `<div class="reveal rounded-3xl border border-surface-800 bg-surface-900/50 p-6 sm:p-8">
        <span class="inline-grid h-12 w-12 place-items-center rounded-xl bg-primary-500/10 text-primary-200">${icon("chat", "h-6 w-6")}</span>
        <h2 class="mt-4 text-2xl font-bold text-fg">Send a message and we’ll find a time</h2>
        <p class="mt-3 max-w-lg leading-relaxed text-fg-secondary">Tell us a little about your project and we’ll reply with a few times for a free ${minutes}-minute call.</p>
        <a href="/contact" class="btn btn-signature mt-6 w-full sm:w-auto">Send a message ${icon("arrow", "h-4 w-4")}</a>
      </div>`;

export const bookPage = {
  path: "/book",
  file: "book.html",
  title: `Book a free ${minutes}-minute call`,
  description: `Pick a time for a free ${minutes}-minute call with ${site.owner}. Talk through your website, app or AI project and get a straight answer on the next step.`,
  noindex: !url,
  render: () => `
  ${heroGlow(`
    <div class="mx-auto max-w-5xl px-5 pb-10 pt-20 text-center sm:px-8 sm:pt-24">
      <p class="eyebrow mb-3 text-primary-200">Book a call</p>
      <h1 class="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">Book a free ${minutes}-minute call</h1>
      <p class="mx-auto mt-5 max-w-xl text-lg text-fg-secondary">Talk through your project with ${site.owner} — what you’re building, what’s getting in the way, and what it would take to ship it. Straight answers, no pressure.</p>
    </div>
  `)}

  <section class="px-5 ${afterHero} pb-24 sm:px-8">
    <div class="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
      ${mainCard}

      <aside class="reveal space-y-4">
        <div class="rounded-2xl border border-surface-800 bg-surface-900/50 p-6">
          <h2 class="text-sm font-semibold text-fg">What to expect</h2>
          <ul class="mt-4 space-y-3 text-sm text-fg-secondary">
            ${callPoints
              .map(
                (p) => `<li class="flex gap-3"><span class="shrink-0 text-primary-200">${icon("check", "h-4 w-4")}</span> ${p}</li>`
              )
              .join("\n            ")}
          </ul>
        </div>
        <div class="rounded-2xl border border-surface-800 bg-surface-900/50 p-6">
          <h2 class="text-sm font-semibold text-fg">Rather write first?</h2>
          <div class="mt-4 space-y-3 text-sm">
            <a href="/contact" class="flex items-center gap-3 text-surface-200 hover:text-fg">${icon("mail", "h-4 w-4 text-primary-200")} Send a message instead</a>
            <a href="mailto:${site.email}" class="flex items-center gap-3 text-surface-200 hover:text-fg">${icon("chat", "h-4 w-4 text-primary-200")} ${site.email}</a>
          </div>
        </div>
      </aside>
    </div>
  </section>
  `,
};
