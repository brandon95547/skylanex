import { icon } from "../layout.mjs";
import { heroGlow, afterHero, field } from "../ui.mjs";
import { site, services } from "../../site.config.mjs";


export const contactPage = {
  path: "/contact",
  file: "contact.html",
  title: "Contact",
  description: `Start a project with ${site.owner} — tell us what you’re building and we’ll get back to you.`,
  render: () => `
  ${heroGlow(`
    <div class="mx-auto max-w-5xl px-5 pb-10 pt-20 text-center sm:px-8 sm:pt-24">
      <p class="eyebrow mb-3 text-primary-200">Contact</p>
      <h1 class="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">Let’s talk about your project</h1>
      <p class="mx-auto mt-5 max-w-xl text-lg text-fg-secondary">Tell us what you’re working on. We read every message and reply personally.</p>
    </div>
  `)}

  <section class="px-5 ${afterHero} pb-24 sm:px-8">
    <div class="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
      <!-- Form -->
      <form id="contact-form" data-email="${site.email}" data-endpoint="/api/contact" class="reveal rounded-3xl border border-surface-800 bg-surface-900/50 p-6 sm:p-8" novalidate>
        <div class="grid gap-4 sm:grid-cols-2">
          <label class="block">
            <span class="mb-1.5 block text-sm font-medium text-surface-200">Name</span>
            <input name="name" type="text" required placeholder="Your name" class="${field}" />
          </label>
          <label class="block">
            <span class="mb-1.5 block text-sm font-medium text-surface-200">Email</span>
            <input name="email" type="email" required placeholder="you@company.com" class="${field}" />
          </label>
        </div>
        <label class="mt-4 block">
          <span class="mb-1.5 block text-sm font-medium text-surface-200">What do you need?</span>
          <!-- Safari ignores the padding of a select in its own style, so it is drawn as
               a field, with our arrow. Taps on the arrow go through to the select. -->
          <span class="relative block">
            <select name="topic" class="${field} appearance-none pr-11">
              <option value="">Select a service…</option>
              ${services.map((s) => `<option value="${s.eyebrow}">${s.eyebrow}</option>`).join("")}
              <option value="Something else">Something else</option>
            </select>
            ${icon("chevron-down", "pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-secondary")}
          </span>
        </label>
        <label class="mt-4 block">
          <span class="mb-1.5 block text-sm font-medium text-surface-200">Project details</span>
          <textarea name="message" rows="5" required placeholder="A sentence or two about what you’re building…" class="${field}"></textarea>
        </label>
        <!-- Google's box is 304 by 78 px, or 164 by 144 where the form is narrower.
             Its room is kept so the button doesn't move. -->
        ${site.recaptchaSiteKey ? `<div data-recaptcha="${site.recaptchaSiteKey}" class="mt-5 min-h-[78px] max-[386px]:min-h-[144px] text-sm text-fg-secondary"></div>` : ""}
        <button type="submit" class="btn btn-signature mt-5 w-full sm:w-auto">Send message ${icon("arrow", "h-4 w-4")}</button>
        <p id="form-note" class="mt-3 text-sm text-fg-muted"></p>
      </form>

      <!-- Direct -->
      <aside class="reveal space-y-4">
        <div class="rounded-2xl border border-surface-800 bg-surface-900/50 p-6">
          <h2 class="text-sm font-semibold text-fg">Prefer direct?</h2>
          <div class="mt-4 space-y-3 text-sm">
            ${site.booking.url ? `<a href="/book" class="flex items-center gap-3 text-surface-200 hover:text-fg">${icon("calendar", "h-4 w-4 text-primary-200")} Book a free ${site.booking.minutes}-minute call</a>` : ""}
            <a href="mailto:${site.email}" class="flex items-center gap-3 text-surface-200 hover:text-fg">${icon("mail", "h-4 w-4 text-primary-200")} ${site.email}</a>
          </div>
        </div>
        <div class="rounded-2xl border border-surface-800 bg-surface-900/50 p-6">
          <h2 class="text-sm font-semibold text-fg">What happens next</h2>
          <ul class="mt-4 space-y-3 text-sm text-fg-secondary">
            <li class="flex gap-3"><span class="text-primary-200">${icon("check", "h-4 w-4")}</span> A personal reply — from a person, not an autoresponder.</li>
            <li class="flex gap-3"><span class="text-primary-200">${icon("check", "h-4 w-4")}</span> A short call to understand the problem.</li>
            <li class="flex gap-3"><span class="text-primary-200">${icon("check", "h-4 w-4")}</span> An honest take and a clear next step.</li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
  `,
};
