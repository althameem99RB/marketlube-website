/**
 * Proposals on marketlube.in (docs/research/proposals-2026-10-10/plan.md):
 * one content file per proposal, read by both the page
 * (src/app/proposals/[slug]/page.tsx) and its PDF (scripts/proposal-pdf.mjs
 * prints that page), so the two never disagree.
 *
 * THE CONTENT CONTRACT (10 Oct 2026; open proposals added 11 Oct 2026, the
 * dental build manifest §5.1, docs/research/dental-2026-10-11/). The route,
 * the content files and the sample screens are built by separate hands:
 * nobody changes this shape without saying so. Plain data (the site's link
 * helpers, such as whatsappHref for `cta.start`, and the price helpers of
 * src/lib/price.ts are fine; never a React component), so the tests can load
 * a proposal under node --experimental-strip-types.
 *
 * Two kinds, one union (so an open proposal missing a field fails tsc while
 * SafarDesk's file stays valid as it is):
 * - ClientProposal (`kind` absent or "client"): one buyer's quote with typed
 *   totals (SafarDesk). Its `price` is the founder's block, word for word.
 * - OpenProposal (`kind: "open"`): a ready design offered to any buyer of a
 *   kind, priced "from" by src/content/prices.ts ids (Odanta), never a typed
 *   figure: the template builds every price from `prices`.
 *
 * Formats the template reads:
 * - `date`, `validUntil`: a day as written for people, "10 October 2026"
 *   (an ISO "2026-10-10" also works). The page prints it as given; the
 *   JSON-LD (uploadDate, priceValidUntil) and the sitemap's lastmod read
 *   the same day. An open proposal's `validUntil` is the price review day
 *   (REVIEW_ON), printed "Prices reviewed".
 * - ClientTour `duration`: ISO 8601, "PT48S" ("48 seconds" or "0:48" also
 *   work). The page prints it in words; the VideoObject states it in ISO.
 * - ClientTour `name` (optional): the film's own name ("SafarDesk product
 *   tour"); the VideoObject is named from the product and keywords[0].
 * - ClientPrice `total`: "INR 2,50,000"; the Offer's price is its first
 *   number (250000), priceCurrency INR. Payments' amounts in the same form.
 * - OpenTour: the film lives in src/content/films.ts under `filmId`; the
 *   tour section, its print line, its VideoObject and its video sitemap
 *   entry appear only once that film exists.
 */
import type { Currency, PriceId } from "@/content/prices";

export type ProposalImage = { src: string; alt: string; width: number; height: number };
export type ProposalLink = { label: string; href: string };

/** "client" (the default when absent): one buyer's quote with typed totals (SafarDesk). "open": a ready design offered to any buyer of a kind, priced "from" by prices.ts ids (Odanta). */
export type ProposalKind = "client" | "open";

export type ProposalWork = {
  name: string;
  label: string;
  what: string;
  image?: ProposalImage;
  href: string;
  /** NEW: `what` is copied word for word from another proposal; the template wraps it in an element with data-lint-template */
  reused?: true;
  /** NEW: new words printed after `what`, never marked */
  more?: string;
};

export type ProposalExtra = {
  name: string;
  note: string;
  /** NEW (open): the price row; its "from" figures in marketsFor(id) and its timeline print from prices.ts */
  price?: PriceId;
  /** NEW (open): the scope line under the name */
  detail?: string;
  /** NEW (open): quoted, never "from" */
  quoted?: true;
};

/** Every proposal's fields (today's contract; NEW marks the optional additions) */
type ProposalBase = {
  slug: string;
  productName: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  kicker: string;
  /** Printed "Prepared for" (client) or "Made for" (open) */
  preparedFor: string;
  preparedBy: string;
  /** The day it goes public ("11 October 2026"); the cover card prints it and the VideoObject's uploadDate reads it */
  date: string;
  /** Client: "Valid until". Open: the price review day (= REVIEW_ON), printed "Prices reviewed" */
  validUntil: string;
  cta: { start: ProposalLink; contact: ProposalLink };
  atAGlance: { label: string; value: string }[];
  summary: string[];
  needs: { need: string; module: string; youGet: string[]; addOn?: true /* NEW: tagged "Add-on" */ }[];
  roles: { role: string; login: string; sees: string[]; addOn?: true /* NEW */ }[];
  screens: {
    id: string;
    role: string;
    title: string;
    caption: string;
    addOn?: true; // NEW: the "Add-on" chip beside the title
    proof?: string; // NEW: approved proof words printed under this screen's caption
  }[];
  day: { time: string; what: string }[];
  tech: { title: string; body: string }[];
  customise: { title: string; body: string; points: string[] };
  otherSoftware: { title: string; body: string; links: ProposalLink[] };
  work: ProposalWork[];
  timeline: { when: string; what: string }[];
  extras: ProposalExtra[];
  included: string[];
  notIncluded: string[];
  terms: string[];
  faqs: { q: string; a: string }[];
  nextSteps: string[];
  pdf: { href: string; label: string };
  related: ProposalLink[];
  keywords: string[];
};

/** SafarDesk's tour and price block, unchanged */
export type ClientTour = { title: string; name?: string; caption: string; src: string; poster: string; duration: string };
export type ClientPrice = {
  total: string;
  includes: string;
  payments: { label: string; amount: string }[];
  after: string;
  maintenance: string;
  domain: string;
  currencyNote: string;
};
export type ClientProposal = ProposalBase & { kind?: "client"; tour: ClientTour; price: ClientPrice };

/** The open proposal's tour: the film lives in src/content/films.ts under `filmId`; the tour section, its print line, its VideoObject and its video sitemap entry appear only once that film exists (lane M adds odantaTour) */
export type OpenTour = {
  filmId: string; // "odanta-tour"
  name: string; // VideoObject name: "Odanta product tour: dental clinic management software"
  caption: string; // printed under the player
  description: string; // VideoObject description (157 characters)
  transcript: string; // VideoObject transcript: the voice-over's 16 lines
};

/** The product's own look on its surfaces (bar, cover card, numbers, AI headers, hub and share card) */
export type ProposalBrand = {
  wordmark: string; // "odanta"
  tagline: string;
  nameStory?: string;
  /** Public paths (lane A's SVGs) */
  logo: { mark: string; lockup: string; lockupOnDark: string };
  colors: { accent: string; onAccent: string; ai: string; onAi: string; bar: string; onBar: string; barCurrent: string };
  /** The product bar's links: label and section id */
  nav: { label: string; id: string }[];
};

/** The open proposal's own headings where SafarDesk's speak to one buyer */
export type OpenHeadings = { needs: string; needsLead: string; needLabel: string; faqs: string };

export type ProposalAiBlock = {
  name: string; // "Ask Odanta"
  sub?: string; // "the AI assistant"
  /** accent = the brand's periwinkle block; ai = mint; plain = a white card */
  tone: "accent" | "ai" | "plain";
  route?: string; // "/automations"
  does: string[];
  never: string[];
  /** Built with the price helpers from ids, never typed ("Add-on, from INR 1,50,000") */
  price: string;
  /** The rows `price` names (the tests re-read them) */
  priceIds?: PriceId[];
};
export type ProposalAi = {
  title: string;
  lead: string;
  blocks: ProposalAiBlock[];
  /** Its link prints only while the target post is public (else the text alone) */
  rulesNote: { text: string; link?: ProposalLink };
  /** Approved proof words only (AG-P1; AG-P14 always with AG-P15) */
  proof: string[];
  proofLink?: ProposalLink;
  /** The one honest gap, said on the page */
  gap: string;
};

export type ProposalCoverage = {
  title: string;
  lead: string;
  counts: { core: number; addOn: number; later: number; rule: number; total: number };
  rows: { area: string; core: string; addOn?: string; later?: string }[];
};

export type ProposalMarketRow = {
  country: string;
  currency: Currency;
  bill: string; // "On a bill"
  records: string; // "Records and connections"
  data: string; // "Where the data lives"
  ai: string; // "AI at launch"
  /** Its guide; linked only while that post is public, else the cell stays empty */
  post?: ProposalLink;
};
export type ProposalMarkets = { title: string; lead: string; rows: ProposalMarketRow[]; note: string };

export type OpenPrices = {
  /** The build every buyer starts with: its "From" figure in every market it prints in */
  core: PriceId;
  /** Further rows of the seven-market table, in order */
  rows: PriceId[];
  /** The add-on ladder line: each step's label and the ids it sums (the template computes the totals with sumIn) */
  ladder: { label: string; ids: PriceId[] }[];
  /** One computed line: a label and the ids it sums */
  callSet?: { label: string; ids: PriceId[] };
  /** Under the table: why the core can start at its price */
  why: string;
  includes: { text: string; link: ProposalLink };
  /** Printed after GULF_DINAR_NOTE */
  gulfPack: string;
  /** Beside the Gulf care figures */
  gulfCare: string;
  payment: string;
};

export type OpenProposal = ProposalBase & {
  kind: "open";
  /** Server-rendered directly under the H1 */
  honesty: string;
  /**
   * Optional (Tailora's review, 12 Oct 2026): the cover card's label for `validUntil` and the price block's last
   * line, for a proposal that words the review day as the day to come ("Next price review"). Absent: the template's
   * own "Prices reviewed" and reviewedLine(), as Odanta's and Lintora's pages print them.
   */
  reviewLabel?: string;
  reviewLine?: string;
  brand: ProposalBrand;
  headings: OpenHeadings;
  tour: OpenTour;
  ai: ProposalAi;
  screensNote: string;
  dayNote: string;
  coverage: ProposalCoverage;
  markets: ProposalMarkets;
  prices: OpenPrices;
};

export type Proposal = ClientProposal | OpenProposal;
