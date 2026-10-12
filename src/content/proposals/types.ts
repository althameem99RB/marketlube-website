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
 * - OpenProposal (`kind: "open"`): a ready product on the Xale platform
 *   (reported by our team), offered to any buyer of a kind; none has a
 *   customer yet. Priced "from" by src/content/prices.ts ids (Odanta), never
 *   a typed figure: the template builds every price from `prices`.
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
 *
 * SEO RELEASE 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/
 * plan.md 4.1.1 and 4.2): optional fields, each with a safe empty default, so
 * a proposal that has not filled one renders exactly as before.
 * - needs[].heading, .anchor, .partOf: a module block's H3 in the buyer's
 *   words, its link target and the line that says it is part of the product;
 *   coverage.rows[].anchor links a coverage row to its block.
 * - OpenProposal.fit (section D, "Who <product> is the right choice for") and
 *   .builder (section E, "Who builds it: on the platform already, and added
 *   for you"; release 1's H2 was "... built before, and new for you"):
 *   typed blocks straight after "In short", so the pages cannot drift into
 *   free text. The template writes both H2s.
 * - OpenProposal.jump: the row of links under "At a glance".
 * - OpenProposal.walkthrough: the step before payment in "Next steps", and
 *   its call to action beside "Start this project".
 * - faqs[].link: a link printed after an answer (an open proposal).
 * - `subtitle` may be empty: the H1 then stands alone (SafarDesk).
 *
 * XALE AS THE PLATFORM (12 Oct 2026; docs/research/xale-platform-2026-10-12/
 * plan.md 2.2, 2.3 and 4.8; narrative.md 3.6 and section 6). No field
 * changed shape; what the fields say did.
 * - What a product is: a ready product on the Xale platform, a claim the
 *   founder reports and xale.in does not publish yet, so its first use on a
 *   page carries "reported by our team". The platform exists and runs today,
 *   as xale.in describes it; a product's own modules are configured and
 *   added for each customer in its go-live weeks; no customer runs one yet.
 *   A page never says that only a design exists, and never that a product's
 *   own module runs anywhere.
 * - Section E's two columns (`builder`): `builtBefore` is what the platform
 *   already has; `newForYou` is the product's own modules and what a build
 *   adds on top. The field names are release 1's and stay.
 * - Ownership (rule 7): no content promises source code. Everything is
 *   customisable, and the buyer's data and configuration are the buyer's, in
 *   a workspace in its company's name. The platform is Xale Private
 *   Limited's.
 * - Xale is never "Xale for dentists": the products are named as made on the
 *   platform. Xale's plan prices are never printed, and a product's
 *   subscription is quoted on request (no figure).
 */
import type { Currency, PriceId } from "@/content/prices";

export type ProposalImage = { src: string; alt: string; width: number; height: number };
export type ProposalLink = { label: string; href: string };

/** "client" (the default when absent): one buyer's quote with typed totals (SafarDesk). "open": a ready product on the Xale platform (reported by our team; none has a customer yet), offered to any buyer of a kind and priced "from" by prices.ts ids (Odanta). */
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

/**
 * One module block: the buyer's need, the short module label (the block's H3 unless `heading` is set; it also stays the
 * name the tests and the screens know the module by) and what the buyer gets.
 *
 * SEO release 1 (plan 4.1.3, "the buyer's words as headings"): at most four blocks on a page are renamed.
 */
export type ProposalNeed = {
  need: string;
  module: string;
  youGet: string[];
  /** NEW: tagged "Add-on" */
  addOn?: true;
  /** The H3 in the buyer's search words ("RA bill and contractor billing software"); it must read as a plain label. Absent: `module` is the H3, as before */
  heading?: string;
  /** The block's id, a link target ("ra-bills": lower case, digits and hyphens; never a section's own id). The coverage table links it through coverage.rows[].anchor */
  anchor?: string;
  /** The first line under the H3: says the block is part of the product ("Part of Lintora Core." or "An add-on, from INR 2,00,000."), any figure built from prices.ts */
  partOf?: string;
};

/** Every proposal's fields (today's contract; NEW marks the optional additions) */
type ProposalBase = {
  slug: string;
  productName: string;
  title: string;
  metaDescription: string;
  h1: string;
  /** The lighter second line inside the H1. "" leaves it out: the H1 says it all (SafarDesk, SEO release 1) */
  subtitle: string;
  /** The small line above the H1 */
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
  needs: ProposalNeed[];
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
  /** `link` (SEO release 1, an open proposal): printed after the answer; a section of the page ("#builder") or a page the site may link */
  faqs: { q: string; a: string; link?: ProposalLink }[];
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
  /** Approved proof words only (AG-P1; AG-P14 always with AG-P15), after the register's line and the platform line with its label ("On the Xale platform (reported by our team).") */
  proof: string[];
  proofLink?: ProposalLink;
  /** The one honest gap, said on the page */
  gap: string;
};

export type ProposalCoverage = {
  title: string;
  lead: string;
  counts: { core: number; addOn: number; later: number; rule: number; total: number };
  /** `anchor` (SEO release 1): the `anchor` of the module block this row belongs to; the row's area then links to it */
  rows: { area: string; core: string; addOn?: string; later?: string; anchor?: string }[];
};

/**
 * Section D (SEO release 1; plan 4.1.1 D and 4.2.1): "Who <product> is the right choice for", straight after
 * "In short". The template writes the H2 from the product's name. 300 to 450 words in all. First who it is for; the
 * part about the other option comes second and stays: it is what makes the first part believable. Never "best", and
 * no ranking of anyone; a vendor is never named here (the decision post names them).
 */
export type ProposalFit = {
  /** An optional line under the H2 */
  lead?: string;
  /** Three to five situations the product is right for, each with a number from our own design or a sample screen */
  points: {
    /** The situation, in a few words ("A firm whose site, purchase and accounts teams each need their own board") */
    title: string;
    /** Why, with the number or the fact from the design (every price figure from prices.ts) */
    body: string;
    /** Ids of the sample screens that show it (`screens[].id`); the page names them and links the sample screens */
    screens?: string[];
  }[];
  /** Our own dated counts, where we have them ("Of 108 ranking pages we read on 11 Oct 2026, ..."): what we found on the pages we read, never "no other software does" */
  counts?: string;
  /** The short H3 that comes second: when the other option is the better buy */
  other: {
    /** "When a monthly plan is the better buy" (Lintora: "When a site app is the better buy") */
    title: string;
    /** One or two short paragraphs */
    body: string[];
    /** The product's decision post; printed only while that post is public */
    link?: ProposalLink;
  };
};

/**
 * Section E (SEO release 1; plan 4.1.1 E and 4.2.2), after D. Since the Xale platform release (12 Oct 2026;
 * xale-platform plan 4.8, narrative 3.6) its two columns read "On the platform already" and "Set up and added for you"
 * (the template's headings), and since that release's review its H2 says the same: "Who builds it: on the platform
 * already, and added for you" (release 1's was "Who builds it: built before, and new for you"). Its id is "builder". The left column is what the Xale platform brings
 * to each part of this product, in the published words of xale.in or of the Xale case study, each with where to check
 * it. The right column is the product's own modules and what a build adds on top of the platform: nothing there is
 * said to run today, and a part the platform does not cover is said to be added for the build. Our team's other work
 * (ReelsBuddy's ERP, ZAJEL) is never the platform, so it has no row on the left. It differs by product, so it is not
 * template text. Each line is checked against docs/CONSENT-REGISTER.md before it prints. Xale is made by Xale Private
 * Limited: never "our product".
 */
export type ProposalBuilder = {
  /** The line under the H2: what the product is (a ready product on the Xale platform, reported by our team), its go-live line, that no customer runs it yet, and whose software Xale and ReelsBuddy's ERP are */
  lead?: string;
  /** "On the platform already": a part of this product, what the Xale platform has that does it, and where a buyer can check (the field's name is release 1's) */
  builtBefore: {
    /** "Roles: who sees what" */
    part: string;
    /** "Xale CRM: five-level access per stage, branch and field." */
    built: string;
    /** Where a buyer can check it: the Xale case study or xale.in; an internal link prints only while the site may link it */
    check?: ProposalLink[];
    /** `built` is copied word for word from another proposal: the template marks it data-lint-template (the family lint measures only what is new) */
    reused?: true;
  }[];
  /** "Set up and added for you": the product's own modules, and what a build adds on top of the platform, one plain line each (the field's name is release 1's) */
  newForYou: string[];
  /** Under the two columns: the checks a buyer can make. A link's label is the words of `text` it sits on (the build fails if they are not in it) */
  checks: { text: string; links?: ProposalLink[] }[];
};

/** The step before payment in "Next steps" (SEO release 1; plan 4.1.1 L), printed as step 2, and its call to action, printed beside "Start this project" there */
export type ProposalWalkthrough = {
  /** "See the design on a 20-minute call, or at our office in HiLITE Business Park." */
  step: string;
  /** The second call to action: a WhatsApp link (whatsappHref) or /contact */
  cta: ProposalLink;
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
/** `lead` is the country table's opening line (plan 4.1.1 I): where we are, that no customer in these countries runs the product yet, and that this is our reading, not legal or tax advice */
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
  /** Server-rendered directly under the H1: first that no customer runs the product yet (the hub's card prints that sentence), then what it is, with "reported by our team" */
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
  /* SEO release 1 (12 Oct 2026): each optional, and nothing renders until it is filled */
  /** Section D, straight after "In short" (id "fit") */
  fit?: ProposalFit;
  /** Section E, after D (id "builder") */
  builder?: ProposalBuilder;
  /**
   * The jump row under "At a glance": label and section id, in order (plan 4.1.1 F: Who it is for "fit", Features
   * "needs", Screens "screens", Price "price", Who builds it "builder"). A link whose section is not on the page is left out
   */
  jump?: { label: string; id: string }[];
  /** The walk-through: step 2 of "Next steps" and the second call to action there */
  walkthrough?: ProposalWalkthrough;
};

export type Proposal = ClientProposal | OpenProposal;
