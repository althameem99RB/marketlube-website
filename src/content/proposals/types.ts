/**
 * Proposals on marketlube.in (docs/research/proposals-2026-10-10/plan.md):
 * one content file per proposal, read by both the page
 * (src/app/proposals/[slug]/page.tsx) and its PDF (scripts/proposal-pdf.mjs
 * prints that page), so the two never disagree.
 *
 * THE CONTENT CONTRACT (10 Oct 2026). The route, the content file and the
 * sample screens are built by separate hands: nobody changes this shape
 * without saying so. Plain data (the site's link helpers, such as
 * whatsappHref for `cta.start`, are fine; never a React component), so the
 * tests can load a proposal under node --experimental-strip-types.
 *
 * Formats the template reads:
 * - `date`, `validUntil`: a day as written for people, "10 October 2026"
 *   (an ISO "2026-10-10" also works). The page prints it as given; the
 *   JSON-LD (uploadDate, priceValidUntil) and the sitemap's lastmod read
 *   the same day.
 * - `tour.duration`: ISO 8601, "PT48S" ("48 seconds" or "0:48" also work).
 *   The page prints it in words; the VideoObject states it in ISO.
 * - `tour.name` (optional): the film's own name ("SafarDesk product tour"),
 *   the VideoObject's name; without it the VideoObject uses `tour.title`.
 * - `price.total`: "INR 2,50,000"; the Offer's price is its first number
 *   (250000), priceCurrency INR. Payments' amounts in the same form.
 */
export type ProposalImage = { src: string; alt: string; width: number; height: number };
export type ProposalLink = { label: string; href: string };
export type Proposal = {
  slug: string;
  productName: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  kicker: string;
  preparedFor: string;
  preparedBy: string;
  date: string;
  validUntil: string;
  cta: { start: ProposalLink; contact: ProposalLink }; // "Start this project", "Contact us"
  // src "/proposals/<slug>-tour-16x9.mp4", poster "/proposals/<slug>-tour-16x9.jpg"; `name` (optional, added 10 Oct 2026): the
  // film's own name for its VideoObject and video sitemap entry (the section heading is `title`)
  tour: { title: string; name?: string; caption: string; src: string; poster: string; duration: string };
  atAGlance: { label: string; value: string }[];
  summary: string[];
  needs: { need: string; module: string; youGet: string[] }[]; // the 7 needs, in their order
  roles: { role: string; login: string; sees: string[] }[]; // owner or admin, accounts, transport manager, driver, student or parent
  screens: { id: string; role: string; title: string; caption: string }[]; // ids: admin-dashboard, student-login, student-record, student-search, driver-day, vehicles, fees, payroll, reports
  day: { time: string; what: string }[];
  tech: { title: string; body: string }[];
  customise: { title: string; body: string; points: string[] }; // "anything and everything can be customised"
  otherSoftware: { title: string; body: string; links: ProposalLink[] }; // we build other software too
  work: { name: string; label: string; what: string; image?: ProposalImage; href: string }[];
  timeline: { when: string; what: string }[];
  price: {
    total: string;
    includes: string;
    payments: { label: string; amount: string }[];
    after: string;
    maintenance: string;
    domain: string;
    currencyNote: string;
  };
  extras: { name: string; note: string }[];
  included: string[];
  notIncluded: string[];
  terms: string[];
  faqs: { q: string; a: string }[];
  nextSteps: string[];
  pdf: { href: string; label: string };
  related: ProposalLink[];
  keywords: string[];
};
