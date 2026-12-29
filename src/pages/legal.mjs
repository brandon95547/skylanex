import { heroGlow, afterHero } from "../ui.mjs";
import { site } from "../../site.config.mjs";

// Privacy and Terms, because the footer links to them.
//
// WRITTEN FROM WHAT THE SITE ACTUALLY DOES, not from a template. This is a static site
// whose one third party is Google Analytics (assets/js/main.js), with no third-party
// fonts. The only personal details anyone types in go through the contact form. Saying more than that would be
// inventing obligations; saying less would be hiding the one thing that matters.
//
// NOT LEGAL ADVICE, and it should be read by someone before it stands as the site's
// policy. It is accurate, which is the part a template cannot give you.

function legalPage({ path, file, title, description, updated, body }) {
  return {
    path,
    file,
    title,
    description,
    render: () => `
  ${heroGlow(`
    <div class="mx-auto max-w-3xl px-5 pb-10 pt-20 sm:px-8 sm:pt-24">
      <p class="eyebrow mb-3 text-primary-200">Legal</p>
      <h1 class="text-4xl font-extrabold tracking-tight text-fg sm:text-5xl">${title}</h1>
      <p class="mt-4 text-sm text-fg-muted">Last updated ${updated}</p>
    </div>
  `)}
  <section class="px-5 ${afterHero} pb-24 sm:px-8">
    <div class="prose-legal mx-auto max-w-3xl space-y-8">${body}</div>
  </section>
  `,
  };
}

const h = (t) => `<h2 class="text-xl font-bold text-fg">${t}</h2>`;
const p = (t) => `<p class="mt-3 leading-relaxed text-fg-secondary">${t}</p>`;
const ul = (items) =>
  `<ul class="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-fg-secondary">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

export const privacyPage = legalPage({
  path: "/privacy",
  file: "privacy.html",
  title: "Privacy Policy",
  description: "What " + site.name + " collects, what it does not, and how to reach us about it.",
  updated: "December 2026",
  body: [
    `<div>${h("The short version")}${p(
      `We use Google Analytics to count visits and see which pages people read. It sets cookies. Beyond that, the only personal information ${site.name} receives is what you choose to type into the contact form.`
    )}</div>`,
    `<div>${h("What we collect")}${p("What you send us, and what a visit records:")}${ul([
      "<strong>Contact form.</strong> Your name, email address, and message. It is delivered to us as email so we can reply.",
      "<strong>Newsletter.</strong> If you sign up for email updates, we keep your address once you confirm it. Every email has an unsubscribe link.",
      "<strong>Accounts.</strong> If you sign up to use a tool here, such as Shot Matrix, we keep your name, email address and sign-in details. The account is the same one Phansora uses, and signing in sets a session cookie.",
      "<strong>Pulse.</strong> The TikTok username you enter is used to connect to your LIVE. Comments pass through our server to your browser and are not stored. If you pay for Pulse, Square handles your card; we keep its brand and last four digits, with your subscription.",
      "<strong>Server logs.</strong> Our web server records the standard request line — IP address, page requested, timestamp, browser user agent — as every web server does. These are used to keep the site running and secure, and are not linked to anything else.",
      "<strong>Google Analytics.</strong> Which pages were opened, roughly where from, on what kind of device, and which site sent you. It uses cookies that tell a returning visitor from a new one. Google processes this for us; see <a class=\"text-primary-200 underline underline-offset-4 hover:text-fg\" href=\"https://policies.google.com/technologies/partner-sites\">how Google uses it</a>. You can block the cookies in your browser, or use Google's <a class=\"text-primary-200 underline underline-offset-4 hover:text-fg\" href=\"https://tools.google.com/dlpage/gaoptout\">opt-out add-on</a>.",
    ])}</div>`,
    `<div>${h("What we do not collect")}${ul([
      "No advertising cookies, and no advertising.",
      "No third-party fonts or embeds — fonts are served from this domain.",
      "No profiles built about you.",
    ])}</div>`,
    `<div>${h("How we use it")}${p(
      "Contact form messages are used to answer you and to discuss work you have asked about. They are not sold, rented, or shared for marketing, and we do not add you to a mailing list you did not ask for."
    )}</div>`,
    `<div>${h("How long we keep it")}${p(
      "Correspondence is kept for as long as it is useful to the working relationship. Ask us to delete yours and we will."
    )}</div>`,
    `<div>${h("Your choices")}${p(
      `Email <a class="text-primary-200 underline underline-offset-4 hover:text-fg" href="mailto:${site.email}">${site.email}</a> to ask what we hold about you, to correct it, or to have it deleted. There is no form to fill in and no account to close.`
    )}</div>`,
    `<div>${h("Children")}${p("This site is aimed at businesses and is not directed at children under 13.")}</div>`,
    `<div>${h("Changes")}${p(
      "If this policy changes, the date at the top changes with it. There is no separate archive; the current version is the one that applies."
    )}</div>`,
    `<div>${h("Contact")}${p(
      `${site.name}, ${site.location}. <a class="text-primary-200 underline underline-offset-4 hover:text-fg" href="mailto:${site.email}">${site.email}</a>`
    )}</div>`,
  ].join(""),
});

export const termsPage = legalPage({
  path: "/terms",
  file: "terms.html",
  title: "Terms of Service",
  description: "The terms that apply to using the " + site.name + " website.",
  updated: "December 2026",
  body: [
    `<div>${h("What these cover")}${p(
      `These terms apply to this website. They do not govern any project we do together — that is covered by the written agreement for that engagement, and where the two differ, the agreement wins.`
    )}</div>`,
    `<div id="pulse">${h("Pulse")}${p(
      "Pulse reads the comments on a TikTok LIVE out loud. These terms also apply when you use it:"
    )}${ul([
      "<strong>Your own LIVE.</strong> You need a Skylanex account, and you may connect Pulse only to a LIVE that is yours.",
      "<strong>Price.</strong> The free plan costs nothing. The paid plan is $10 a month, charged to your card by Square when you subscribe and then every month until you cancel.",
      "<strong>Canceling.</strong> Cancel at any time in Pulse, under Plan. It will not renew, and the paid features work until the end of the time you have paid for. Part months are not refunded.",
      "<strong>TikTok.</strong> Pulse is not made or endorsed by TikTok. TikTok offers no official way to read comments, so Pulse may stop working, or miss comments, without warning. You are responsible for following TikTok’s rules.",
      "<strong>What it reads.</strong> Comments are written by other people, and filters cannot catch everything.",
    ])}</div>`,
    `<div>${h("Using the site")}${p(
      "You may read, share, and link to anything here. You may not attempt to disrupt the site, access parts of it that are not public, or use automated means to overload it."
    )}</div>`,
    `<div>${h("Our content")}${p(
      `The words, design, code, and marks on this site belong to ${site.name} unless stated otherwise. Client names and logos are the property of their owners and appear to describe work, not to imply endorsement.`
    )}</div>`,
    `<div>${h("Design concepts")}${p(
      "Some pages show design concepts for fictional firms. They are illustrations of an approach, not past client work, and the firms shown do not exist. They are labelled as such where they appear."
    )}</div>`,
    `<div>${h("Accuracy")}${p(
      "We keep this site current, but it describes services and capabilities in general terms. Nothing here is a quote, a commitment, or professional advice for your particular situation."
    )}</div>`,
    `<div>${h("Links out")}${p(
      "Where we link to another site, we do not control it and are not responsible for what it does with your information. Its terms apply once you are there."
    )}</div>`,
    `<div>${h("Liability")}${p(
      "The site is provided as it is. To the extent the law allows, we are not liable for loss arising from using it or from being unable to. Nothing here limits liability that cannot lawfully be limited."
    )}</div>`,
    `<div>${h("Changes")}${p(
      "These terms may change; the date at the top says when they last did. Continuing to use the site means the current version applies."
    )}</div>`,
    `<div>${h("Contact")}${p(
      `${site.name}, ${site.location}. <a class="text-primary-200 underline underline-offset-4 hover:text-fg" href="mailto:${site.email}">${site.email}</a>`
    )}</div>`,
  ].join(""),
});
