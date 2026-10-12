/**
 * Lintora, the construction ERP proposal (11 October 2026): an open
 * proposal, a ready product on the Xale platform (reported by our team; no
 * construction company runs it yet), offered to any contractor, builder,
 * developer or interior fit-out firm, priced "from" by src/content/prices.ts
 * ids. The
 * research behind it: docs/research/construction-2026-10-11/ (features.md
 * for the modules and counts, seo.md §5 for the page plan, pricing.md for the
 * rows and terms, rules-india.md and rules-gcc.md for the country table,
 * screens.md §2 and §3 for the sample world and the sixteen screens, name.md
 * and brand.md for the name and the look). The page, its PDF and the tests
 * read this file, so they never disagree. Copy: very easy English, for an
 * owner or a project manager reading on a phone, written new for this page
 * (the proposal-family lint measures what it shares with Odanta, Tailora and
 * SafarDesk).
 *
 * Calls made in this copy:
 * - Honesty first: no construction company runs Lintora yet. The page sells
 *   the Xale platform set up for a construction company, with its scope and
 *   price, never a product with users, results or ratings. The screens, the
 *   tour and the day are made-up data
 *   (screens.md §2: Sample Builders, a made-up firm with a sister company in
 *   Dubai, on Thursday 29 October 2026 at 10:25 am; data.ts holds the day).
 * - The name (name.md, brand.md §1): Lintora, from lintel, is provisional and
 *   not yet cleared by a register search. No web address is ever printed for
 *   it.
 * - Prices: every figure of ours comes from prices.ts through src/lib/price.ts
 *   (fromIn, marketsLine, figureIn, inrCode); none is typed. The only typed
 *   money is other bodies' figures (Meta's message rates, ZATCA's revenue
 *   line), each dated and never after "from", and sample amounts in the day.
 *   The AI rows on the page are the list's own (ai-assistant, ai-step,
 *   ai-whatsapp, care-sw, pricing.md §5.10); the AI voice agent stays off the
 *   page (PD14): Lintora makes no AI phone calls in this plan.
 * - Proof: Xale CRM only in xale.in's words (AG-P1, AG-P14 always with
 *   AG-P15; docs/research/ai-agents-2026-10-09/proof.md), ReelsBuddy's ERP in
 *   the words SafarDesk's page publishes (`reused`), and SafarDesk, Odanta and
 *   Tailora named as other systems we have scoped, never as delivered work.
 *   No construction client is named anywhere (seo.md §5.9: the two builders
 *   we market for are marketing clients, so they stay off this page).
 * - Money and approvals belong to people: Ask Lintora finds, explains and
 *   drafts; it never approves a bill, moves money or messages a client by
 *   itself (features.md AI-08, counted here as the one standing rule).
 * - Countries (rules-india.md and rules-gcc.md, every fact seen 9 to 11 Oct
 *   2026, mostly as search extracts of official pages and law firm notes; the
 *   [verify] items are left out or worded as "set by your accountant"): every
 *   cell is our reading, not legal or tax advice. Places appear only in the
 *   country table, the sample world and our own address (seo.md §5.3, §5.10).
 *   Re-read by the review on 11 Oct 2026 (critic.md §3; the status file asked
 *   for it before release). Read at the source itself: the UAE's e-invoicing
 *   dates (Ministry of Finance, Ministerial Decision 66 of 2026), the 1%
 *   cess (Gazette of India, S.O. 2322(E) of 8 May 2026), ZATCA's wave for
 *   SAR 187,500 (zatca.gov.sa, 24 Jul 2026) and Nitaqat on Qiwa (hrsd.gov.sa).
 *   Read in a law or tax firm's note, not the decision itself: the UAE's WPS
 *   (Resolution 340 of 2026: Morgan Lewis), Qatar's (Decision 50 of 2026: EY)
 *   and the midday hours. Still only search extracts: Oman's WPS, Bahrain's
 *   WPS, K-RERA's seven days and the TDS section. One cell was out of date
 *   and is corrected: Oman's e-invoicing (the Oman row's note has the source).
 *
 * SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/
 * plan.md 4.1.1 A to M, 4.1.2, 4.1.3, 4.2 and section 6; what we may claim:
 * strengths.md 2.1, 3.4 and 4.1). No price, screen or sample figure changed.
 * - The title, H1 and description are the plan's exact text: the buyer's
 *   phrase first, the name last. "Construction ERP software" is on the page
 *   four times and no more: the title, the H1, the first paragraph of "In
 *   short" and the needs H2. So the small line above the H1 stops one word
 *   short of it: "Proposal · Custom construction ERP".
 * - Four module blocks carry the buyer's words as their H3, each with an
 *   anchor its coverage row links (#ra-bills, #boq-estimating,
 *   #labour-management, #developer-sales).
 * - `fit` (section D) and `builder` (section E) sit straight after "In
 *   short"; E replaces the "Who builds it" paragraph there. (Its two
 *   columns were rewritten by the Xale platform release: see below.)
 * - Size: this is the site's heaviest page (938 KB before; the lint warns
 *   above 1,000 KB), and a line of markup costs it about twice its own
 *   bytes. So E has five rows and four lines, and "Related pages" gave up
 *   seven links the page carries higher up.
 * - What a build adds is said where the buyer meets it: the weak-signal
 *   answer no longer opens "Yes.", and the timeline's camera step says where
 *   the relay is tested (both reworded by the Xale platform release).
 * - The location line gives the true support hours, and one FAQ gives them
 *   in Gulf time with the Sunday gap, as Odanta's page does.
 * - One choosing question in the FAQ carries the buyer's "best" phrase and
 *   ranks nobody; "best" is in no title, heading or description of ours.
 * - Nothing waits on a founder answer: no refund or advance term (PS15), no
 *   price-gap answer (PS19), and the walk-through shows the design only
 *   (PS20's default). The Gulf year-one totals (4.1.1 J) are release 2.
 *
 * Xale as the platform (12 Oct 2026; docs/research/xale-platform-2026-10-12/
 * plan.md 2.2, 2.3 and 4.8, narrative.md 3.6 and section 6, links.md). No
 * title, H1, description, anchor, price or screen changed.
 * - What Lintora is: a ready product on the Xale platform, "reported by our
 *   team" on its first use (the line under the H1) and again in section E,
 *   the AI proof and the last question. The platform exists and runs today,
 *   as xale.in describes it; Lintora's own modules are configured and added
 *   for each company in the weeks to go-live; no construction company runs
 *   it yet. No sentence says that only a design exists, and none says a
 *   module of Lintora's runs anywhere.
 * - Section E: the left column is what the platform already has (xale.in's
 *   words, or the Xale case study's); the right column is Lintora's own
 *   modules and what a build adds on top of the platform (the offline site
 *   app, the camera relay, payroll, the Gulf files). ReelsBuddy's ERP is our
 *   team's other work, never the platform, so it has no row on the left.
 *   The weak-signal answer and the timeline's camera step say "added on top
 *   of the platform for your build", and name the first draft and the first
 *   site as the test. Since the review of 12 Oct 2026 each also says the
 *   part would be our first (an offline-first app, a camera relay), and
 *   section E's lead says the software our team built is not construction
 *   software.
 * - Ownership (rule 7): no source-code promise; the company's data and
 *   configuration are its own, in a workspace in its name.
 * - Two ways to pay: one sentence under the price, no figure.
 * - Links to xale.in: two (the platform and its assistant's page). Lintora
 *   makes no AI phone calls, so the voice agent's page is not linked.
 * - Size: the page must not grow (992 KB of 1,000). Section E has four rows
 *   and three lines where it had five and four, and five links fewer; the
 *   words this release adds elsewhere are paid for there.
 * - Hosting (the founder, 13 Oct 2026): the Xale platform is hosted on Amazon
 *   Web Services (AWS), "reported by our team", in the hosting card, which
 *   names no region and no city and promises no uptime. That a workspace is
 *   kept apart, and that Xale's team comes into it only for support, are
 *   xale.in/platform's words (read 13 Oct 2026). Hosting inside a country is
 *   our promise for a build, never a place that exists today: "arranged for
 *   your build and confirmed in your quote, in writing, before you sign",
 *   and "We have set up none yet". The country table's cells say the same.
 *   The card and the seven cells are about 400 characters longer than they
 *   were: check the page's size after the next build.
 */
import { getPrice, REVIEW_ON, type Currency, type PriceId } from "@/content/prices";
import { figureIn, fromIn, inrCode, marketsLine } from "@/lib/price";
import { whatsappHref } from "@/lib/whatsapp";
import type { Proposal } from "./types";

const SLUG = "construction-erp-software";

/** The six Gulf markets, for the lines that print the Gulf figures on their own */
const GULF: readonly Currency[] = ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"];

/** A row's Gulf figures, equal ones merged: ["AED, QAR or SAR 5,500", "KWD 450", "OMR or BHD 550"] */
const gulfParts = (id: PriceId): string[] => marketsLine(id, { unit: false, only: GULF }).split(" · ");

/** "a or b"; "a, b, or c" (the parts hold "or" themselves, so the last one gets a comma) */
function orList(parts: readonly string[]): string {
  if (parts.length < 3) return parts.join(" or ");
  return `${parts.slice(0, -1).join(", ")}, or ${parts[parts.length - 1]}`;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** A day as the page prints it: "2027-01-09" → "9 January 2027" */
function dayText(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** The price review day (REVIEW_ON), printed "Prices reviewed" on the cover card and in the terms */
const REVIEWED = dayText(REVIEW_ON);

/** How long a priced part takes, as prices.ts words it */
const takes = (id: PriceId): string => getPrice(id).timeline;

/**
 * The tour's scene lines (screens.md §4: 16 scenes, about 75 seconds), one a scene in order: the film's captions now
 * (ConstructionTour.tsx draws them from here), the lead's voice-over script later. Scene 11 promises wage slips in
 * English, Malayalam or Hindi only, as the core does (plan.md §9 item 5); other worker languages are an add-on.
 */
export const TOUR_LINES: readonly string[] = [
  "Meet Lintora: one system for your whole construction company.",
  "Every site, every team and every bill, on one screen.",
  "An enquiry from an ad becomes a site visit, a BOQ and a quote.",
  "Win the job, and the estimate becomes the budget and schedule.",
  "Each team has its own board. Civil hands work to MEP in one tap.",
  "Site engineers file the daily report on a tablet, even offline.",
  "Watch the site live from its own cameras, or nine months in seconds.",
  "Compare quotes, send the order, and catch cement waste early.",
  "Subcontractor bills work out retention, advance and TDS for you.",
  "Every machine: where it is, its hours and its fuel.",
  "Attendance by gang, and wage slips in English, Malayalam or Hindi.",
  "See cost by package, money owed and cash for eight weeks.",
  "Automations send WhatsApp updates to clients, staff and suppliers.",
  "Ask a question in plain words. It acts only when you confirm.",
  "Clients see progress, live work, payments and where the money went.",
  "Built for your company, by Marketlube.",
];

/** Xale's telecaller in xale.in's words: AG-P14, always with AG-P15 beside it (never one without the other) */
const XALE_TELECALLER =
  "Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it. Someone on the team opens it on one student and hands the phone over. In xale.in's words, 'It is a call with that person, not a list being dialled.'";

/** Xale AI in xale.in's words (AG-P1) */
const XALE_AI = "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it.";

/**
 * The ten guides (seo.md §6, CN1 to CN8; CN9 and CN10 were written after them and no page linked either: review,
 * 11 Oct 2026), all held today (dated 2099-01-01): the country table and the related links name them, and the
 * template prints each link only once its post is public
 */
const POSTS = {
  cost: { label: "Construction ERP Cost in India (2026): Apps, ERPs, Custom", href: "/blog/construction-erp-cost-india" },
  kerala: { label: "Construction Software in Kerala: Kochi to Calicut", href: "/blog/construction-software-kerala" },
  uae: { label: "Construction Software in the UAE: WPS, VAT, Midday Break", href: "/blog/construction-software-uae" },
  saudi: { label: "Construction Software in Saudi Arabia: ZATCA, Mudad, GOSI", href: "/blog/construction-software-saudi-arabia" },
  raBills: { label: "RA Bills and Retention for Contractors in India and the GCC", href: "/blog/ra-bill-retention-contractors" },
  payroll: { label: "Construction Payroll in the GCC: WPS and Summer Work Hours", href: "/blog/construction-payroll-wps-gcc" },
  siteApp: { label: "Construction ERP or a Site App? How Contractors Choose", href: "/blog/construction-erp-vs-site-app" },
  cameras: { label: "Live Site Cameras for Clients: Privacy Rules for Builders", href: "/blog/construction-site-camera-privacy" },
  crm: { label: "Construction CRM for Contractors: Enquiry to Signed Job", href: "/blog/construction-crm-contractors" },
  costGcc: { label: "Construction Software Cost in the GCC: Six Countries, 2026", href: "/blog/construction-software-cost-gcc" },
} as const;

/** Where a buyer can check what section E says our team built before: the two case studies (SEO release 1) */
const XALE_STUDY = { label: "Xale case study", href: "/case-studies/xale" } as const;
/** xale.in's own page on the platform (links.md: "the Xale platform" is its anchor; one link to it on the page) */
const XALE_PLATFORM = { label: "the Xale platform", href: "https://www.xale.in/platform" } as const;
/** The story's home on our own site: the Xale case study's chapter on the platform (xale-platform plan 4.1 and 9.3: each page that names Xale as its base links it once) */
const XALE_CHAPTER = { label: "the platform's chapter in the Xale case study", href: "/case-studies/xale#built-on-xale" } as const;
const REELSBUDDY_STUDY = { label: "ReelsBuddy case study", href: "/case-studies/reelsbuddy" } as const;

export const proposal: Proposal = {
  kind: "open",
  slug: SLUG,
  productName: "Lintora",
  // SEO release 1 (product SEO plan 4.1.2, measured in its Appendix B): the buyer's phrase first and the name last.
  // 57 characters, so an absolute title (the " | Marketlube" suffix would pass 60); the description is 159 with
  // construction-core's rupee figure and says three things: built to order, the "from" price, nobody runs it yet
  title: "Custom Construction ERP Software for Contractors: Lintora",
  metaDescription: `Lintora, a custom construction ERP we build for your firm, from ${fromIn("construction-core", "INR")}: BOQ, RA bills, labour, purchases, accounts. No firm runs it yet. See the screens.`,
  h1: "Custom construction ERP software for contractors, builders and interior fit-out firms: Lintora",
  subtitle:
    "Leads, estimates, projects with a board for every team, purchases, subcontractors, labour, equipment and accounts in one system, with a client portal and WhatsApp updates, for India and the Gulf",
  // The H1 opens with the main phrase, so the small line above it stops one word short of it: "custom construction ERP"
  // says what kind of page this is, and "construction ERP software" stays at four uses and no more (plan 4.1.1 B: the
  // title, the H1, the first paragraph of "In short" and the needs H2)
  kicker: "Proposal · Custom construction ERP",
  // The first sentence is the status line, unchanged; the second says what Lintora is, with the label on this first
  // use of the platform claim (the Xale platform release). One character longer than before: the cover's print rules
  // are tuned to this line's length (./print.css)
  honesty: "No construction company runs Lintora yet. It is a ready product on the Xale platform (reported by our team), set up for your company.",
  preparedFor: "Contractors, builders, developers and interior fit-out firms in India and the Gulf",
  preparedBy: "Althameem Ali, co-founder, Marketlube",
  date: "11 October 2026",
  validUntil: REVIEWED,

  brand: {
    wordmark: "lintora",
    tagline: "Every site, every rupee, every day.",
    nameStory:
      "Lintora comes from lintel, the beam over a door that quietly carries the weight above it. Lintora does that for your company: it carries the work, the team and the money, so nothing falls through.",
    logo: {
      mark: `/proposals/${SLUG}/mark.svg`,
      lockup: `/proposals/${SLUG}/logo.svg`,
      lockupOnDark: `/proposals/${SLUG}/lockup-on-dark.svg`,
    },
    // brand.md §4: amber with ink type (10.26:1), blueprint with white type (6.16:1), the night bar with white (17.96:1)
    colors: { accent: "#FFB81C", onAccent: "#15181E", ai: "#2457D6", onAi: "#FFFFFF", bar: "#0E1726", onBar: "#FFFFFF", barCurrent: "#FFB81C" },
    nav: [
      { label: "Tour", id: "tour" },
      { label: "Screens", id: "screens" },
      { label: "AI", id: "ai" },
      { label: "Countries", id: "countries" },
      { label: "Price", id: "price" },
      { label: "Questions", id: "questions" },
    ],
  },

  headings: {
    // the one H2 that carries the main phrase (plan 4.1.1 B)
    needs: "What construction ERP software has to do, and where Lintora does it",
    needsLead:
      "The work a contractor, builder or fit-out firm handles every week, from the first enquiry to the last snag, and the part of Lintora that handles each piece.",
    needLabel: "The job",
    faqs: "Questions construction companies ask",
  },

  cta: {
    start: { label: "Start this project", href: whatsappHref("starting the Lintora project (the construction ERP proposal)") },
    contact: { label: "Contact us", href: "/contact?need=build" },
  },

  // The film (the lead records it on the Mac and adds lintoraTour to src/content/films.ts; until then no tour section)
  tour: {
    filmId: "lintora-tour",
    name: "Lintora product tour: construction ERP software",
    caption:
      "A short tour of Lintora's sample screens across one working day: the owner's home, a lead and its estimate, the schedule, the team boards, a daily site report, the site cameras, purchases, a subcontractor bill, machines, payroll, accounts, the automations, Ask Lintora and the client's phone, all with made-up data.",
    description:
      "A 75-second tour of Lintora on sample data: owner's home, leads, estimates, schedule, team boards, site reports, cameras, purchases, payroll and client portal.",
    transcript: TOUR_LINES.join(" "),
  },

  atAGlance: [
    { label: "Made for", value: "Contractors, builders, developers and interior fit-out firms, in India and the Gulf" },
    { label: "Price", value: `From ${marketsLine("construction-core")}` },
    { label: "Go-live", value: "Within 8 weeks; a first working draft in about 2 weeks" },
    { label: "Care and hosting", value: `From ${fromIn("construction-care", "INR")}, from month 4` },
    { label: "AI", value: `Ask Lintora from ${fromIn("ai-assistant", "INR")} · site reports by voice from ${fromIn("ai-step", "INR")}` },
    { label: "Status", value: "A ready product on the Xale platform. No construction company runs it yet" },
  ],

  // SEO release 1 (plan 4.1.1 B, E and G): the first paragraph carries the main phrase once; the "Who builds it"
  // paragraph moved into section E (`builder`), which says it in full; the last paragraph is the location and
  // support-hours line the three open pages share, with the true hours (the Sunday gap is in the FAQ)
  summary: [
    "Lintora is custom construction ERP software: one system for a construction company, with leads and estimates, projects with a board for each team, daily site reports, purchases and stores, subcontractor bills, machines, labour and payroll, and accounts. Each client gets a portal with progress, the site's own cameras and a clear view of where the money went. It is a ready product on the Xale platform, which runs today. Its own modules are configured and added for your company before go-live. No construction company runs it yet.",
    `Price: Lintora Core starts at ${fromIn("construction-core", "INR")} for an Indian company and at ${orList(gulfParts("construction-core"))} in the Gulf, with three months of hosting and live view at one site. You click through a first working draft in about 2 weeks, and the full build goes live within 8 weeks. From the fourth month, care with hosting starts at ${fromIn("construction-care", "INR")}. Half is paid to start, and half once your own team has tested it and signed off.`,
    "We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time. A construction firm nearby can meet us at its office or on site.",
  ],

  // The jump row under "At a glance" (plan 4.1.1 F): the five links, in the plan's order
  jump: [
    { label: "Who it is for", id: "fit" },
    { label: "Features", id: "needs" },
    { label: "Screens", id: "screens" },
    { label: "Price", id: "price" },
    { label: "Who builds it", id: "builder" },
  ],

  // Section D (plan 4.1.1 D and 4.2.1): who Lintora is right for, each situation with a number from the sample company
  // (src/components/proposals/construction/data.ts: the villa's 5 boards and 39 cards, RA-05's deductions, the client
  // portal's 54%, 3 projects in Kerala and 1 in Dubai) or from prices.ts, and the sample screen that shows it. No
  // dated count of other products yet: almost every vendor fact on file is a search extract (strengths.md 3.4), so
  // `counts` stays out until the vendors' own pages are read. Then the other option, said second: a site app
  // (pricing.md's own finding). Its link is the held post CN7, printed only once that post is public
  fit: {
    points: [
      {
        title: "A firm where every team needs its own board on every project",
        body: "Site, purchase and design each work from their own list inside a project, and you can add any team, accounts included. The sample villa has 5 boards with 39 cards on them. When civil marks a card ready, it lands on the MEP board with its photos.",
        screens: ["boards"],
      },
      {
        title: "A contractor who bills and pays by RA bill",
        body: "Lintora works out each deduction and keeps the retention ledger. On the sample subcontractor bill, retention of 5%, advance recovery of 20%, TDS of 1% and a back-charge come off before the net. Your own bills to clients carry retention, advance recovery and the TDS they deduct.",
        screens: ["subcontractors", "accounts"],
      },
      {
        title: "A builder whose clients ask where the money went",
        body: "The client portal answers by contract type: the real spend on a cost plus job, the value of work done by package on a lump sum job, and never your margins. The sample client follows a villa that is 54% done from his phone in Dubai.",
        screens: ["client-portal"],
      },
      {
        title: "A group with companies in two countries",
        body: `One login switches between the companies, each with its own books and currency. The sample group runs 3 projects in Kerala in rupees and 1 fit-out in Dubai in dirhams. Each further company is an add-on, from ${fromIn("construction-company", "INR")}.`,
        screens: ["today"],
      },
      {
        title: "A company that does not want to pay for each user",
        body: `Lintora Core is one price for one company, from ${fromIn("construction-core", "INR")}: any number of projects, sites, users, clients, subcontractors and suppliers. A new site engineer or a tenth project adds nothing to it.`,
      },
    ],
    other: {
      title: "When a site app is the better buy",
      body: [
        "A small firm that only needs attendance, materials and petty cash pays less for a site app. A site app covers the site, and for a firm with a few jobs and one person keeping the books, that can be enough.",
        "Lintora is the larger buy. It earns its price when estimates, purchases, subcontractor bills, payroll, accounts and your clients' view all have to run on one set of numbers. And no construction company runs Lintora yet, so a firm that needs software working next week should buy something that runs today.",
      ],
      link: POSTS.siteApp,
    },
  },

  // Section E (plan 4.1.1 E and H, 4.2.2), as the Xale platform release tells it (xale-platform plan 4.8; narrative
  // 3.6). The lead is the deck's paragraph, then whose software Xale and ReelsBuddy's ERP are. Left, "On the platform
  // already": what the Xale platform brings, in xale.in's words (the workspace line: xale.in/platform, read 12 Oct
  // 2026; AG-P1 with AG-P6) or the Xale case study's ("Control & reporting", line for line). Three rows are sentences
  // Odanta's and Tailora's pages print too (`reused`). Right, "Set up and added for you": Lintora's own modules, and
  // what a build adds on top of the platform. Nothing there is said to run today. ReelsBuddy's ERP is our team's
  // other work, not the platform, so it backs one line on the right. Four rows and three lines: each row costs this
  // heavy page about 2.5 KB (plan 4.1.1, "Size"). No ZAJEL line (no ZAJEL card here) and no voice agent row (Lintora
  // makes no AI phone calls). The checks: the plan's four; what protects the advance waits for the founder (PS15).
  // The review of 12 Oct 2026: the lead ends on the plain fact release 1's lead opened with (the software our team
  // built is not construction software), inside this section's size cap. And the page says one thing about payroll:
  // it is added on top of the platform for the build (the right column, and the payroll answer in the FAQ), so the
  // lead no longer lists it among the parts configured on what runs Xale CRM (the deck's paragraph did)
  builder: {
    lead: "Lintora is a ready product on the Xale platform (reported by our team): the company's sites, RA bills, retention and client view configured on the same workspaces, roles, automations and AI that run Xale CRM. That is why it goes live within 8 weeks. No construction company runs it yet. Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube. ReelsBuddy, a Marketlube company, runs on an ERP we built. Neither system is construction software.",
    builtBefore: [
      {
        part: "A workspace for your company alone",
        built: "The Xale platform keeps each workspace to itself, with backups and exports, as xale.in describes it.",
        check: [XALE_PLATFORM],
        reused: true,
      },
      { part: "Leads and follow-ups", built: "Xale CRM: each staff role has its own follow-ups.", check: [XALE_STUDY], reused: true },
      {
        part: "Reports, roles, a client portal and rules with a log",
        built: "Xale CRM: a report builder where every number opens the leads behind it. Five-level access per stage, branch and field. A student portal to follow each application. 26 automation actions, retried and logged in plain English.",
        check: [XALE_STUDY],
      },
      {
        part: "An assistant on your own records (Ask Lintora, an add-on)",
        built: `${XALE_AI} Each answer shows what it looked up and the filters it used, so a number can be checked.`,
        check: [{ label: "xale.in/ai-crm", href: "https://www.xale.in/ai-crm" }],
        reused: true,
      },
    ],
    newForYou: [
      "Lintora's own modules, set up on the platform around your company: BOQ and estimating, RA bills and retention, team boards, purchases, equipment, site reports and accounts. No construction company runs them yet, and we have no construction software client.",
      "Our team built boards, accounts and attendance once, in ReelsBuddy's ERP. The invoicing we have built so far runs in India.",
      "Added on top of the platform for your build: the offline site app, the camera relay for the live view, payroll, a Gulf salary file (WPS, Mudad or LMRA), an e-invoicing link outside India, and Arabic screens. Every camera picture on this page is an illustration.",
    ],
    checks: [
      {
        text: "Read the platform's chapter in the Xale case study, then the ReelsBuddy case study. ReelsBuddy's ERP is private: its case study shows screens from the live system with names blurred, and the system itself is not open to visitors.",
        links: [XALE_CHAPTER, REELSBUDDY_STUDY],
      },
      {
        text: "Click through the 16 sample screens on this page. They are samples with made-up data, not a company's live system.",
        links: [{ label: "16 sample screens", href: "#screens" }],
      },
      {
        text: "Ask for a 20-minute walk-through before you pay anything.",
        links: [{ label: "20-minute walk-through", href: "#next-steps" }],
      },
      { text: "Pay the second half only after your own team has tested your system and approved it." },
    ],
  },

  // SEO release 1 (plan 4.1.3, the buyer's words as headings): four blocks carry `heading` (the H3 in the words buyers
  // search), `anchor` (the block's id, linked from its coverage row) and `partOf` (its first line: part of the core,
  // or an add-on). `module` stays the short label the tests and the screens know
  needs: [
    {
      need: "Turn enquiries into signed jobs",
      module: "Leads and CRM",
      youGet: [
        "Enquiries from your website, Meta and Google lead ads, WhatsApp, calls, walk-ins and referrals in one list, with duplicates caught by phone number",
        "A pipeline from new enquiry to site visit, estimate sent, negotiation, won or lost, with the reason for each loss",
        "Site visits booked with reminders, a GPS check-in and photos of the plot",
        "A quick estimate from your own rate per sq ft, before the full BOQ",
        "A won lead becomes a project in one step: the estimate turns into the budget, and the payment stages into the billing plan",
      ],
    },
    {
      need: "Price a job and send the quotation",
      module: "Estimating and BOQ",
      heading: "BOQ and estimating software",
      anchor: "boq-estimating",
      partOf: "Part of Lintora Core.",
      youGet: [
        "A BOQ in packages and items, with rate analysis for materials, labour, machines, overhead and profit",
        "Your own cost library and rate list, each rate with its date and supplier",
        "Versions side by side, so a client's changes show line by line",
        "A warning when the margin drops below the lowest one you allow",
        "A client quotation with package totals only, so your rates stay inside",
        "Tender pricing: bring in the client's BOQ from Excel and send it back in their format",
      ],
    },
    {
      need: "Plan each project and keep it on time",
      module: "Projects and schedule",
      youGet: [
        "A Gantt chart with links, the critical path, and the baseline under the actual bars",
        "Milestones tied to payment stages, so a finished stage tells accounts to raise the bill",
        "Percent done worked out from the quantities in the daily reports",
        "A two-week look-ahead with the labour and materials each task needs",
        "A delay log by cause (rain, a client decision, a drawing, material, labour) and red, amber or green health for schedule, cost and cash",
      ],
    },
    {
      need: "Give every team its own work list on every project",
      module: "Team boards",
      youGet: [
        "One board for each team inside each project: civil, MEP, finishing, procurement, design, or any team you add",
        "Kanban, list, calendar and Gantt views of the same cards",
        "Civil marks a card ready for MEP, and it lands on the MEP board with its photos",
        "Linked cards: plaster waits for the conduits, and anyone who starts it early sees a warning",
        "A Show to client switch, so finished work reaches the client's timeline once the PM approves it",
      ],
    },
    {
      need: "Know what happened on site today",
      module: "Daily site reports",
      youGet: [
        "The day's report on a phone or tablet: work done with quantities, labour by trade, machine hours, materials in and used",
        "Works without a signal and sends everything when the network comes back",
        "Photos stamped with the time, the GPS point and who took them",
        "Hindrances, visitors, site instructions, and a concrete pour register with cube results",
        "Screens in English, Malayalam and Hindi",
        "The PM approves each report, and client updates are built only from approved ones",
      ],
    },
    {
      need: "Let clients watch the work, with workers' privacy kept",
      module: "Site cameras and the client live view",
      youGet: [
        "Uses the cameras and recorder already on site, through a small relay box",
        "Live view only while someone is watching, and a snapshot every 10 to 30 minutes in site hours",
        "Daily, weekly and whole-project time-lapse built from the snapshots",
        "Audio always off, masks over neighbours' windows and the road, and client viewing only in site hours",
        "A log of who watched which camera, when and for how long",
        "One active site in the core; each further site is a monthly add-on",
      ],
    },
    {
      need: "Buy materials at the right price and know what is in stock",
      module: "Procurement and stock",
      youGet: [
        "Material requests from site, checked against the BOQ quantity still left",
        "Supplier quotes side by side: rate, freight, credit days and delivery time, with the reason for the pick",
        "Purchase orders approved by value and sent on WhatsApp",
        "Deliveries checked at site with a photo of the delivery slip, and the order, the delivery and the bill matched before payment",
        "Stock in each site store, transfers with a gate pass, and an alert when wastage passes your limit",
      ],
    },
    {
      need: "Measure and pay subcontractors fairly",
      module: "Subcontractors and RA bills",
      heading: "RA bill and contractor billing software",
      anchor: "ra-bills",
      partOf: "Part of Lintora Core: the RA bills your subcontractors raise. The RA bills you raise on clients are in accounts.",
      youGet: [
        "Work orders with the scope, rates, retention and any advance",
        "A measurement book with the engineer's photos and the QS's check",
        "RA bills that show this bill, the previous total and the total to date, less retention, advance recovery, TDS and back-charges",
        "A retention ledger, paid out when the defect period ends",
        "Payments held when a subcontractor's insurance or labour licence has run out",
      ],
    },
    {
      need: "Keep machines busy and charge their cost to the right job",
      module: "Equipment and fleet",
      youGet: [
        "Owned and hired machines and vehicles, and the site each one is on",
        "Daily hours, idle time and fuel, with an alert when fuel use jumps",
        "Service plans by hours or km, breakdowns and job cards",
        "Hire bills checked against the hours your team logged",
        "Each machine's cost charged to its projects, and its papers (insurance, fitness, pollution certificate) with expiry reminders",
      ],
    },
    {
      need: "Pay workers and staff correctly and on time",
      module: "Workforce, attendance and payroll",
      heading: "Labour management, attendance and payroll",
      anchor: "labour-management",
      partOf: "Part of Lintora Core.",
      youGet: [
        "Attendance gang by gang on the site app, with a group photo, the GPS point and the time",
        "Daily and piece rates, overtime, advances and weekly wage sheets",
        "Staff payroll with PF, ESI, professional tax and TDS on salary for India",
        "Wage slips on WhatsApp in Malayalam, Hindi or English; Tamil, Bengali, Odia and Assamese are quoted",
        "Kerala's guest worker IDs and welfare board numbers on each record; Gulf salary files come with the Gulf payroll pack",
      ],
    },
    {
      need: "Bill clients and see where every rupee went",
      module: "Accounts, billing and the cost breakdown",
      youGet: [
        "Stage bills and RA bills with retention, advance recovery and the TDS your clients deduct",
        "Receipts by UPI, bank transfer, cheque or cash, with a UPI QR and your bank details on every bill",
        "Payables, site petty cash with bill photos, and a second approval above an amount you set",
        "Project cost by package and by cost type: budget, committed, actual and the forecast final cost",
        "Cash for the next 8 weeks, and profit and loss for each project and for the company",
      ],
    },
    {
      need: "Keep clients, staff and suppliers updated without chasing anyone",
      module: "Automations and WhatsApp updates",
      youGet: [
        "Each update is a rule in four parts: When, If, Send and At",
        "45 starter rules in the core: weekly progress, payment reminders, deliveries due, papers expiring and more",
        "Your own WhatsApp number on Meta's official platform, plus SMS and email",
        "Client messages about delays or money wait for the PM's approval",
        "Consent, quiet hours (9 pm to 8 am) and a weekly limit on every rule, and a log of each run with its cost",
      ],
    },
    {
      need: "Build it right and keep people safe",
      module: "Quality, safety and drawings",
      youGet: [
        "Inspection checklists with hold points: the pour waits until the steel check passes",
        "Toolbox talks, near misses, incidents and permits to work",
        "A drawing register, with only the current revision shown on site",
        "RFIs pinned to a drawing, and change orders the client approves on the portal or from a WhatsApp link",
        "Snags pinned on the plan, handover sign-off, and the defect period after it",
      ],
    },
    {
      need: "Show each client their project and their money",
      module: "Client portal",
      youGet: [
        "Login with a phone number and a one-time code; a web app in English and Malayalam",
        "Percent done, the current stage, the next milestone, and a timeline of approved updates with photos",
        "Live view and time-lapse from the cameras you mark for that client",
        "Contract value, approved changes, billed, paid and due, with receipts to download",
        "Where the money went, by package or by cost type, as the contract type allows",
        "Change orders and finish choices approved with a one-time code; times shown in the client's own time zone",
      ],
    },
    {
      need: "Sell flats, villas or plots if you also develop",
      module: "Developer sales",
      heading: "Real estate ERP for builders and developers",
      anchor: "developer-sales",
      // no figure here: its price prints with the optional extras, from prices.ts (and a standing test keeps the AI
      // voice agent's figure, which is the same number today, out of this file's strings)
      partOf: "An add-on to Lintora Core, priced with the optional extras below.",
      youGet: [
        "A unit grid by tower and floor, bookings and allotment letters",
        "Payment plans, and demand letters raised only after the engineer signs off the stage",
        "A buyer ledger, home loan payments, and brokers with their commissions",
        "In India, a draft of the quarterly RERA update for you to file, and tracking of the 70% project account",
      ],
      addOn: true,
    },
    {
      need: "Ask the records a question in plain words",
      module: "Ask Lintora",
      youGet: [
        "Answers from your own records, with the report and the filters it used",
        "The reasons behind a cost overrun: the bills, changes and wastage under it",
        "The weekly client update drafted from approved site reports, for the PM to approve",
        "Acts only after you press Confirm",
      ],
      addOn: true,
    },
  ],

  ai: {
    title: "The AI desk: Ask Lintora, voice site reports and a WhatsApp assistant",
    lead: "Three AI add-ons and the rules engine, all working on one set of records. Each keeps a log, stays inside each person's role, and leaves money and approvals to people. Lintora makes no AI phone calls.",
    blocks: [
      {
        name: "Ask Lintora",
        sub: "the AI assistant",
        tone: "accent",
        does: [
          "Answers from your own records: “Which projects are behind?”, “Why is the villa's frame and slabs package over budget?”, “How much is still to collect?”",
          "Shows the report and the filters it used under each answer, with links to check them",
          "Explains a cost overrun from the bills, the changes and the wastage behind it",
          "Drafts the weekly client update from approved site reports and sends it to the PM, never to the client",
          "Answers each person only from what their role can see",
          "Keeps a log of every question and every action for the owner",
        ],
        never: ["Approves a bill, moves money or messages a client by itself", "Acts without a Confirm", "Makes up an answer when the records do not hold one"],
        price: `Add-on, from ${fromIn("ai-assistant", "INR")}`,
        priceIds: ["ai-assistant"],
      },
      {
        name: "Site reports by voice",
        sub: "the daily report from a voice note",
        tone: "ai",
        does: [
          "The site engineer talks through the day, and AI fills in the daily report",
          "Quantities, labour, materials and hindrances land in the right boxes for the engineer to check",
          "Nothing is kept until the engineer edits it and sends it",
          "English first; Malayalam and Hindi after tests on your own engineers' recordings",
        ],
        never: ["Sends a report the engineer has not checked", "Changes a quantity once the engineer has sent the report"],
        price: `Add-on, from ${fromIn("ai-step", "INR")}`,
        priceIds: ["ai-step"],
      },
      {
        name: "WhatsApp enquiry assistant",
        sub: "replies on your WhatsApp number",
        tone: "ai",
        does: [
          "Replies to new enquiries on your WhatsApp number with the answers you approve",
          "Collects the plot location, the size, the kind of work and the budget into the lead",
          "Books a site visit in your sales team's free slots",
          "Hands the chat to a person when asked, when unsure, or as soon as price comes up",
        ],
        never: ["Promises a price, a discount or a finish date", "Pretends to be a person", "Writes first to anyone who has not messaged you"],
        price: `Add-on, from ${fromIn("ai-whatsapp", "INR")}`,
        priceIds: ["ai-whatsapp"],
      },
      {
        name: "Automations",
        tone: "plain",
        route: "/automations",
        does: [
          "Every update is a rule in four parts: When (what starts it) · If (which project or person) · Send (WhatsApp, SMS, email or an alert) · At (the timing, outside quiet hours)",
          "A run log in plain words (“Weekly update, villa P-101: drafted Sat 24 Oct at 5:00 pm. The PM said yes at 5:12 pm. Sent 5:13 pm, read 6:02 pm.”)",
          "45 starter rules, each one on or off",
          "Today's follow-ups on the owner's home: new leads to call, dues to chase, late deliveries and open RFIs, each with one tap",
        ],
        never: ["Sends a client a message about a delay or money before the PM approves it", "Sends marketing to anyone without a recorded opt-in, or to workers at all"],
        price: "In Lintora Core (WhatsApp, SMS and email)",
      },
    ],
    // pricing.md §5.10 (AI by country, as Odanta's C14); features.md §6.1 (no AI phone calls); rules-gcc.md §10
    rulesNote: {
      text: "AI follows each country's data rules. In India, Ask Lintora and the WhatsApp assistant can start at launch. In the UAE they run only on services hosted inside the UAE. In Saudi Arabia, Qatar, Kuwait, Oman and Bahrain they wait until your adviser confirms where your data may be processed. Rule-based WhatsApp updates work everywhere from the first day.",
    },
    // the register's line stays; the platform line beside it is the founder's report, so it carries the label
    proof: ["Built by the team behind Xale CRM.", "On the Xale platform (reported by our team).", XALE_AI, XALE_TELECALLER],
    proofLink: { label: "See our AI work", href: "/services/ai-automation" },
    gap: "Xale's telecaller is a call a person starts with one student. Lintora makes no AI phone calls at all. Ask Lintora is set up on construction records for your build, so we test it on your own projects before your team relies on it.",
  },

  roles: [
    { role: "Owner", login: "The staff app", sees: ["Every project and company", "Money, cash and profit", "Approvals", "Automations", "The AI log"] },
    {
      role: "Project manager",
      login: "The staff app",
      sees: ["Their projects", "Schedule and team boards", "Site report approvals", "Change orders and client updates", "No company profit or payroll"],
    },
    {
      role: "Site engineer",
      login: "The site app, offline too",
      sees: ["Today's cards", "Daily report and attendance", "Deliveries and material requests", "Petty cash and photos", "No rates or client money"],
    },
    { role: "QS and estimator", login: "The staff app", sees: ["Estimates and BOQs", "Measurements", "Subcontractor bills", "Client bill drafts", "No payroll"] },
    { role: "Purchase and stores", login: "The staff app and the site app", sees: ["Requests and quotes", "Purchase orders", "Deliveries and stock", "Suppliers", "No client money"] },
    { role: "Accounts", login: "The staff app", sees: ["Bills and receipts", "Payables and petty cash", "GST, VAT and TDS", "Project cost and cash flow"] },
    { role: "HR and payroll", login: "The staff app", sees: ["Workers and staff", "Attendance", "Wage sheets and payroll", "Papers and expiry dates", "No project margins"] },
    { role: "Fleet manager", login: "The staff app", sees: ["Machines and vehicles", "Hours and fuel", "Services and papers", "Hire bills", "No client money"] },
    { role: "Client", login: "The client portal, with a one-time code", sees: ["Their own projects", "Progress and photos", "Live view", "Money and where it went", "Approvals and documents"] },
    { role: "Worker", login: "No login", sees: ["Their wage slip on WhatsApp"] },
  ],

  // The viewer's sixteen screens, in screens.md §3's order, with its roles; each caption says what that screen draws
  screens: [
    {
      id: "today",
      role: "Owner",
      title: "Today",
      caption: "Every project's progress and health, money in and still to come, cash for 8 weeks, labour on site, alerts, approvals and today's follow-ups, with a switch between the India and Dubai companies.",
    },
    {
      id: "leads",
      role: "Sales",
      title: "Leads and sales",
      caption: "The pipeline from new enquiry to negotiation with each stage's value, the lead sources, and one lead's timeline from a Meta ad to a site visit and a quick estimate.",
    },
    {
      id: "estimate",
      role: "QS and estimator",
      title: "Estimate and BOQ",
      caption: "A house estimate in 14 packages with rate analysis, the margin against your floor, two versions compared, and the payment plan it creates. The client view hides your rates.",
    },
    {
      id: "schedule",
      role: "PM",
      title: "Project and schedule",
      caption: "The villa's Gantt chart with the baseline, the critical path and payment milestones, its health lights, the delay log and the next two weeks' work.",
    },
    {
      id: "boards",
      role: "Team lead",
      title: "Team boards",
      caption: "One project's boards for civil, MEP, finishing, procurement and design. A card marked ready for MEP moves across, and linked cards wait for each other.",
    },
    {
      id: "site-report",
      role: "Site engineer",
      title: "Daily site report",
      caption: "Today's report on the site tablet, filed offline: weather, labour, work done, materials, machines, visitors and stamped photos, in English, Malayalam or Hindi.",
    },
    {
      id: "cameras",
      role: "Owner and PM",
      title: "Site cameras",
      caption: "The camera wall, a live view with audio always off, the whole project as a time-lapse, the privacy settings for each camera, and who watched when. Camera pictures are illustrations.",
    },
    {
      id: "procurement",
      role: "Purchase officer",
      title: "Procurement and stock",
      caption: "A steel request with three supplier quotes compared, the purchase order waiting for approval, deliveries checked at site, stock in the store, and the cement check.",
    },
    {
      id: "subcontractors",
      role: "QS",
      title: "Subcontractors",
      caption: "Nine subcontractors with their papers, and one RA bill: measurements with photos, then retention, advance recovery, TDS and a back-charge taken off before the net.",
    },
    {
      id: "equipment",
      role: "Fleet manager",
      title: "Equipment and fleet",
      caption: "Every owned and hired machine by site, a backhoe loader's hours and fuel against its normal use, services due, papers expiring, and a hire bill checked against the log.",
    },
    {
      id: "workforce",
      role: "HR and supervisor",
      title: "Workforce, attendance and payroll",
      caption: "Attendance by gang with photo and GPS, guest worker IDs, the week's wage sheet, a worker's wage slip in Hindi on his phone, and the Dubai company's WPS salary file.",
    },
    {
      id: "accounts",
      role: "Accounts and owner",
      title: "Accounts and billing",
      caption: "A stage bill with a UPI QR, money owed by age, project cost by package or cost type, cash for 8 weeks, and a preview of what the client sees on each contract type.",
    },
    {
      id: "automations",
      role: "Owner and PM",
      title: "Automations and WhatsApp",
      caption: "The rules grouped by area with their switches and runs, the weekly progress rule in four parts with its guards and log, and the client's WhatsApp update waiting for the PM.",
    },
    {
      id: "quality",
      role: "QA/QC and safety",
      title: "Quality, safety and drawings",
      caption: "A steel check that holds the pour until it passes, the pour register, the toolbox talk, a near miss, permits to work, the current drawing and its RFI, and snags pinned on a plan.",
    },
    {
      id: "ask",
      role: "Owner",
      title: "Ask Lintora",
      caption: "Plain questions answered from your records, with what it looked up. It drafts the client update for the PM and acts only after you press Confirm.",
      addOn: true,
      proof: `Xale CRM is built by the team behind Marketlube. ${XALE_AI}`,
    },
    {
      id: "client-portal",
      role: "Client",
      title: "Client portal",
      caption: "The client's phone, abroad: progress and photos, the live camera, what was billed, paid and due, where the money went by package, and a change order to approve.",
    },
  ],
  screensNote:
    "The screens show a made-up builder in Kerala with a sister company in Dubai, in rupees and dirhams, on Lintora Core plus five priced extras, each tagged Add-on: Ask Lintora, the second company, the UAE payroll pack, live view at two more sites, and online payments. Every camera picture is an illustration.",

  // The sample company's Thursday, 29 October 2026 (screens.md §2.4 to §2.16, the day as data.ts moved it); the amounts are sample amounts, not our prices
  dayNote: "An example Thursday at the made-up construction company in our screens, with the extras its screens show switched on.",
  day: [
    { time: "7:30 am", what: "The morning plan reaches 9 people on WhatsApp: today's cards, deliveries due and who is on leave." },
    { time: "7:58 am", what: "At the Kochi building, the site engineer takes attendance gang by gang: 46 people, with a group photo and the GPS point inside the site." },
    { time: "8:10 am", what: "Toolbox talk on working at the slab edge: 41 of 46 sign in." },
    { time: "9:05 am", what: "The villa's owner, who works in Dubai, watches the front camera for 7 minutes before his own day starts." },
    // the site engineer, as the screens show it: GRN-0612's slip photo is Jithin P.'s (data.ts SITE_PHOTOS), not a store keeper's
    { time: "10:05 am", what: "150 bags of cement reach the villa. The site engineer photographs the delivery slip, and the order, the delivery and the bill match." },
    { time: "10:07 am", what: "The Kochi gate camera has been offline since 9:52, so the site in-charge gets an alert." },
    { time: "10:20 am", what: "The steel check before tomorrow's 4th floor pour is called. Two items are still open, so the pour waits until both pass." },
    {
      time: "10:25 am",
      what: "The owner opens Today: 79 workers on the Kerala sites and 18 in Dubai, 6 alerts and 7 approvals. He asks Ask Lintora why the villa's frame and slabs package is over budget.",
    },
    { time: "5:00 pm", what: "Site engineers send their daily reports. The villa's photos, taken while the signal was down, go up as soon as it returns." },
  ],

  // features.md §5.26 (25 modules, 380 features after the review: 279 core, 72 add-on, 29 later), with AI-08 ("never
  // approves bills, moves money or messages a client on its own") counted as the one standing rule, as Tailora counted
  // its rule: 279 core, 71 add-on, 29 later, 1 rule (plan.md §3). The Gulf core (currency, VAT invoices and summaries,
  // three-decimal dinars, the weekend; AC-19, AC-20, RP-13, SG-08) sits in the core column, and §5.27's 12 new rows
  // (8 core, 3 quoted, 1 later) in the accounts, change orders and company rows; pricing.md §5.12's split (CP-08)
  // prints in both columns and keeps features.md's count
  coverage: {
    title: "Every part of a construction company, in one system",
    lead: "Each area of Lintora, split into the core build, the add-ons, and what comes later.",
    counts: { core: 279, addOn: 71, later: 29, rule: 1, total: 380 },
    rows: [
      {
        area: "Home",
        core: "Every project as a card with percent done, days ahead or behind, budget used and money to collect; money cards; alerts; approvals; today's follow-ups; a home for each role; labour on site; cash for 8 weeks; the owner's evening summary on WhatsApp",
        addOn: "The company switch with group totals (each further company)",
        later: "Sites on a map",
      },
      {
        area: "Leads and CRM",
        core: "Leads from forms, ads, WhatsApp, calls, walk-ins and referrals; the pipeline; auto-assign; one timeline per lead; site visits with a GPS check-in; requirement sheets; quick estimates; proposal PDFs accepted by e-sign or a WhatsApp link; lost reasons; won to project in one step; duplicate checks; consent per channel; referrals; targets",
        addOn: "Architects as partners; messages to cold leads (opt-in only); a tender register",
        later: "Lead scoring by AI",
      },
      {
        area: "Estimating and preconstruction",
        anchor: "boq-estimating",
        core: "BOQ builder, rate analysis, cost library, a dated rate list, templates, versions, the margin warning, finish options, the client quotation, the payment stage plan, tender pricing from Excel, estimate approval, the baseline budget, a preconstruction checklist, a permit tracker",
        addOn: "Supplier quotes inside the estimate; takeoff on PDF drawings; cost per sq ft from past projects",
        later: "AI-drafted takeoff, BIM quantities, value engineering",
      },
      {
        area: "Projects and schedule",
        core: "Project record and contract type, work breakdown, Gantt with critical path and baseline, milestones tied to payments, percent done from site reports, the two-week look-ahead, the delay log, health lights, a project calendar with Gulf weekends and the monsoon, blocks and phases, templates, close-out",
        addOn: "Labour and machines needed by week; earned value",
        later: "Primavera P6 and MS Project files",
      },
      {
        area: "Team boards",
        core: "A board for each team in each project, four views, cards with location and drawing pins, columns per team, hand-offs, linked cards, comments and voice notes, stamped photos, blocked flags, the team lead's view, templates, Show to client, recurring cards, card moves that start rules",
        addOn: "Subcontractor guests on their own cards; workload by person",
      },
      {
        area: "Daily site reports",
        core: "The daily report offline on a phone or tablet, PM approval, the photo diary, hindrances, the pour register, site instructions, the visitor log, a monthly progress report",
        addOn: "Reports from a voice note (AI); weather filled in for you",
        later: "360 photos and drone images on the plan",
      },
      {
        area: "Drawings, RFIs and change orders",
        core: "The drawing register with only the current revision on site, a drawing viewer with pins, the document library, RFIs, material approvals, minutes that turn into cards, expiry reminders, the handover pack; change orders with cost and time, the client's approval, no work before approval, the contract and schedule updated, back-to-back changes, finish choices, liquidated damages on the client contract and each subcontract",
        addOn: "Transmittals, consultant logins, a letters register, a claims log; price variation claims (quoted)",
        later: "BIM model viewer",
      },
      {
        area: "Quality, safety and snags",
        core: "Checklists, hold points, non-conformance reports, the test register, snags on drawings, toolbox talks, incidents and near misses, permits to work, PPE, inductions, handover sign-off, warranty and the defect period",
        addOn: "The Gulf midday break on the site calendar (Gulf payroll pack); safety scores",
        later: "AI checks of site photos",
      },
      {
        area: "Procurement and stores",
        core: "Material requests checked against the BOQ, approvals by value, quote requests on WhatsApp, comparisons, POs on WhatsApp, rate contracts, delivery notes with slip photos, the three-way match, suppliers and their ratings, price history, small site buys, e-way bill numbers, supplier advances; stock per site, issues to work, transfers, the material check with wastage limits, returnables, stock counts, reorder levels, client-supplied materials",
        addOn: "Scrap sales; a central yard",
        later: "A supplier portal, imported items with landed cost, QR labels for tools",
      },
      {
        area: "Subcontractors",
        anchor: "ra-bills",
        core: "The subcontractor list with papers, work orders, labour-only and with-material contracts, the measurement book, RA bills with every deduction, back-charges, their workers' attendance, the retention ledger, ratings, payment holds on expired papers, bids, payment advice on WhatsApp",
        addOn: "A subcontractor app",
      },
      {
        area: "Equipment and fleet",
        core: "Owned and hired register, site moves, hours and km, fuel with alerts, maintenance, breakdowns, hire bills against logs, machine cost to projects, papers with expiry, use reports, small tools, material trips",
        addOn: "GPS tracker links (quoted); hire-out billing; depreciation",
      },
      {
        area: "Workforce, payroll and HR",
        anchor: "labour-management",
        core: "Worker register, gang attendance with photo and GPS, wage rules, advances, wage sheets, staff payroll, India's PF, ESI, professional tax and TDS on salary, labour cost to projects, leave, papers, guest worker IDs, welfare board numbers and the 1% cess per project, wage slips in English, Malayalam or Hindi",
        addOn: "Gulf payroll pack (salary files, gratuity, midday break); face attendance (quoted); labour camps; staff self-service",
        later: "Hiring, appraisals",
      },
      {
        area: "Accounts",
        core: "A client ledger per project, stage and RA billing, retention and advances, GST invoices, TDS and GST TDS, payables, receipts with a UPI QR, the bank book and reconciliation, petty cash, budgets, project cost, cost to complete, cash flow, profit and loss, work in progress and unbilled revenue at each month end, post-dated cheques, insurance policies and bank guarantees in one register, the GSTR-2B check, TDS certificates, two-person approvals, a trail on every money entry; for Gulf companies, every amount in the company's own currency, VAT invoices and receipts in Arabic and English, three-decimal dinars and UAE corporate tax fields",
        addOn: "E-invoicing links, a Tally export and the percentage of completion schedule (quoted); overheads shared to projects; interest on late payments; the developer's escrow ledger",
        later: "Saudi zakat fields",
      },
      {
        area: "Client portal",
        core: "Login with a one-time code, progress and timeline, live view and time-lapse, the money card, where the money went by package or cost type, approvals of changes, the UPI QR and bank details, documents, queries and snags with photos, site visit booking, shared reports, chat with the PM, English and Malayalam, several projects, family members, warranty claims, the client's own time zone, monthly statements",
        addOn: "Pay links and cards (online payments); the app in the stores; Arabic",
      },
      {
        area: "Live site view",
        core: "Cameras per project with a client switch, live view on demand, snapshots, time-lapse, client hours, the viewing log, audio off, privacy masks, offline alerts, one active site",
        addOn: "Each further active site; camera service links (quoted); incident clips",
        later: "Pan, tilt and zoom for staff; AI on cameras; snapshots against the drawing",
      },
      {
        area: "Automations and WhatsApp",
        core: "The rules list and editor, WhatsApp, SMS, email and alerts, a run log with costs, 45 starter rules, PM approval for delay and money messages, guards, templates in English, Malayalam and Hindi, test mode, escalation; your own number on the official platform, a template library, a shared inbox, any document in one tap, opt-in for marketing, a message cost report",
        addOn: "Rules drafted from a sentence (AI); SMS backup; leads from click-to-WhatsApp ads",
        later: "Webhooks, WhatsApp groups, site voice notes turned into text",
      },
      {
        area: "Reports",
        core: "Project status, budget against committed and actual, money owed and due by age, material and wastage, labour output, machines and fuel, subcontractor bills, the sales funnel, GST and TDS, VAT summaries for Gulf companies, safety numbers, automation results, Excel and PDF on a schedule",
        later: "A report builder, data export for BI tools",
      },
      {
        area: "Company, roles and audit",
        core: "One company and any number of projects, roles with tick boxes, project-level access, an approval matrix, the audit log, a record of every one-time code approval (who, when, the device and what was approved), two-step login, sign-out of a lost phone, export and backups",
        addOn: "Each further company in a group; each further branch; hosting inside a Gulf country and a licensed e-signature (quoted)",
        later: "Single sign-on",
      },
      {
        area: "Site app and languages",
        core: "One installable web app for low-cost Android phones, offline mode, a simple mode with big buttons, English, Malayalam and Hindi, photo compression, voice notes",
        addOn: "Bengali, Assamese, Odia, Tamil and other worker languages (quoted); Arabic",
      },
      {
        area: "Settings and country set-up",
        core: "Company profile, letterheads, number series, lists and cost codes, tax set-up, the WhatsApp number, UPI, import from Excel, email; for a Gulf company, its currency, VAT codes, weekend and the Arabic and English invoice and receipt",
        addOn: "The midday break windows (Gulf payroll pack); Arabic; hosting inside a Gulf country (quoted)",
        later: "Calendar sync, an open API",
      },
      {
        area: "Developer sales",
        anchor: "developer-sales",
        core: "None: an add-on for developers",
        addOn: "Unit grid, bookings, payment plans, demand letters after each stage, the buyer ledger, home loans, brokers, RERA quarterly drafts and the 70% account in India, a buyer portal, possession, changes, cancellations",
        later: "Dubai off-plan fields; leasing",
      },
      {
        area: "AI",
        core: "None: the core runs on rules",
        addOn: "Ask Lintora: answers with what it looked up, actions after a Confirm, the reasons behind an overrun, client update drafts, role limits, a log. Reports from a voice note. The WhatsApp enquiry assistant",
        later: "BOQ lines drafted from a tender PDF. Never: AI that approves bills, moves money or messages a client by itself (a standing rule)",
      },
    ],
  },

  // rules-india.md and rules-gcc.md (facts seen 9 to 11 Oct 2026, mostly as search extracts; dated in the cells).
  // "Where the data lives" (the founder, 13 Oct 2026): on the Xale platform, or inside the country once that is
  // arranged for a build. No cell names a city or a data centre: we have set up no hosting inside a country yet
  markets: {
    title: "What changes by country",
    // SEO release 1 (plan 4.1.1 I): the true opening line, word for word, then where the reading comes from and who confirms it
    lead: "We are in Calicut, Kerala, with no office in the Gulf. No customer in any of these countries runs Lintora yet. This is our reading of each country's rules in October 2026, not legal or tax advice. It is taken from official notices and law firm notes, and your adviser and accountant confirm it before go-live.",
    rows: [
      {
        country: "India",
        currency: "INR",
        // rules-india.md §1.1, §1.7, §2.1 (Income-tax Act, 2025, s. 393 from 1 Apr 2026), §1.4 (retention per bill)
        bill: "A GST code on every bill line, set by your accountant; clients deduct TDS of 1% or 2% (Income-tax Act, 2025); retention and advance recovery on each RA bill; e-way bills for goods over ₹50,000",
        // rules-india.md §3.5 (cess, S.O. 2322(E) of 8 May 2026), §3.7 (Athidhi), §4 (K-RERA: 7 days after each quarter), §5 (K-SMART)
        records: "Kerala: the 1% workers' cess for each project, guest worker (Athidhi) IDs, the K-SMART permit and building number, and K-RERA updates within 7 days of each quarter's end for developers",
        data: "On the Xale platform; its location in writing on request",
        ai: "Ask Lintora and the WhatsApp assistant at launch; no AI phone calls",
        post: POSTS.kerala,
      },
      {
        country: "UAE",
        currency: "AED",
        // rules-gcc.md §1.1 (5% VAT; retention's date of supply, BDO), §1.2 (e-invoicing dates, Ministry of Finance)
        bill: "5% VAT on stage bills, and on retention when it falls due; e-invoices through your accredited provider from 2027",
        // rules-gcc.md §1.3 (Ministerial Resolution 340 of 2026, from 1 Jun 2026), §1.5 (midday break 2026)
        records: "Wages through WPS by the 1st of the next month, with 85% paid on time (from 1 June 2026); no outdoor work 12:30 to 3 pm, 15 June to 15 September",
        data: "Inside the UAE, arranged for your build and confirmed in your quote",
        ai: "Only on services hosted inside the UAE",
        post: POSTS.uae,
      },
      {
        country: "Saudi Arabia",
        currency: "SAR",
        // rules-gcc.md §2.1, §2.2 (ZATCA, read 9 Oct 2026, as the site already prints it)
        bill: "15% VAT on Arabic tax invoices; firms past SAR 187,500 of VAT revenue in any year from 2022 to 2025 join ZATCA's Fatoora by 1 February 2027",
        // rules-gcc.md §2.3 (Mudad), §2.5 (midday ban), §2.6 (Nitaqat, 15 Apr 2026), §11 (camera law)
        records: "Wages through Mudad, and GOSI; Nitaqat counts only contracts on Qiwa (since 15 April 2026); no outdoor work 12 noon to 3 pm in summer; client live view off until your lawyer agrees",
        data: "In the Kingdom, arranged for your build and confirmed in your quote",
        ai: "Waits for your adviser's go-ahead",
        post: POSTS.saudi,
      },
      {
        country: "Qatar",
        currency: "QAR",
        // rules-gcc.md §3.1, §3.3 (Decision 50 of 2026, in force 8 Sep 2026), §3.5
        bill: "No VAT in force",
        records: "Wages due on the 1st and paid through WPS within 7 days (from 8 September 2026); no outdoor work 10 am to 3:30 pm, 1 June to 15 September",
        data: "In Qatar, arranged for your build and confirmed in your quote",
        ai: "Waits for your adviser's go-ahead",
        post: POSTS.payroll,
      },
      {
        country: "Kuwait",
        currency: "KWD",
        // rules-gcc.md §4.1, §4.3 (KWPS, Central Bank of Kuwait, late Sep 2026), §4.5
        bill: "No VAT; bills in three decimals",
        records: "The Central Bank's new wage payment system, KWPS (late September 2026); no outdoor work 11 am to 4 pm, 1 June to 31 August",
        data: "On the Xale platform with your agreement, or inside Kuwait, arranged for your build",
        ai: "Waits for your adviser's go-ahead",
        post: POSTS.payroll,
      },
      {
        country: "Oman",
        currency: "OMR",
        // rules-gcc.md §5.1, §5.2, §5.3 (Resolution 729 of 2024), §5.5. E-invoicing: Tax Authority Decision 189/2026
        // (Official Gazette No. 1660, 9 Aug 2026) sets two dates by yearly supplies and replaced the four phases this
        // cell first printed ("in phases from August 2026": August 2026 is now a voluntary pilot of 100 firms). Read on
        // 11 Oct 2026 in the Oman Observer (9 Aug 2026), KPMG's Tax News Flash (13 Aug 2026) and Comarch (20 Aug 2026);
        // the Gazette's own text was not opened
        bill: "5% VAT; bills in three decimals; Fawtara e-invoicing from 1 April 2027 (yearly supplies above OMR 5 million) and from 1 October 2027 (all others)",
        records: "WPS for at least 90% of workers (from November 2025 wages); no outdoor work 12:30 to 3:30 pm, 1 June to 31 August",
        data: "On the Xale platform, with your agreement",
        ai: "Waits for your adviser's go-ahead",
        post: POSTS.payroll,
      },
      {
        country: "Bahrain",
        currency: "BHD",
        // rules-gcc.md §6.1, §6.2 (LMRA WPS mandatory from Feb 2026), §6.4 (dates to verify, so not printed)
        bill: "10% VAT; bills in three decimals",
        records: "Every salary through LMRA's WPS portal (from February 2026); the summer work hours checked with you before go-live",
        data: "On the Xale platform, with the basis for the transfer recorded",
        ai: "Waits for your adviser's go-ahead",
        post: POSTS.payroll,
      },
    ],
    note: "A Gulf company's VAT invoices in Arabic and English are in Lintora Core. Its country's payroll pack is priced on its own (Kuwait's is quoted until we have read the new system's file rules), and e-invoicing links and hosting inside the country are quoted.",
  },

  tech: [
    {
      title: "One system for the office, the site and the client",
      body: "Office staff work in any browser. Site engineers and supervisors use the site app on a phone or a tablet. Clients open their portal from a WhatsApp link. Everyone works on the same records.",
    },
    {
      title: "Made for weak signals",
      body: "Daily reports, attendance, photos, deliveries and petty cash are saved on the phone first and sent when the network returns. Photos are made smaller, and a low-data mode keeps mobile bills down.",
    },
    {
      title: "Live view from the site's own cameras",
      body: "A small relay box on site sends a camera's picture to our server only while someone is watching. Snapshots build the time-lapse, and the recordings stay on the site's own recorder.",
    },
    {
      title: "Hosted where it should be",
      // the founder, 13 Oct 2026: the host by name with its label (no region, no city, no promise of uptime), xale.in's
      // words on the workspace and on Xale's team, then our promise for hosting inside a country; the relay line stays
      body: "Lintora runs on the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team). Your workspace is kept apart from every other, and Xale's team helps inside your workspace when you ask for onboarding or support, as xale.in describes it. Hosting inside a Gulf country is arranged for your build and confirmed in your quote, in writing, before you sign. We have set up none yet. A Gulf project's camera relay sits in the same country as its data.",
    },
    {
      title: "Backups every night",
      body: "Every night we copy your records, photos, drawings and snapshots, and we check that a restore works.",
    },
    {
      title: "Logins that match the job",
      body: "Each person has their own login and sees only their projects and their role's screens; owners and accounts use two-step login. Every money entry keeps who changed it, when, and what it said before.",
    },
    {
      title: "Your data stays yours",
      body: "Everything in Lintora is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your company's name.",
    },
  ],

  customise: {
    title: "Everything can be customised",
    body: "Lintora bends to the way your company already works. Show us your sheets, your forms and your approval steps, and we set Lintora up around them.",
    points: [
      "Screens, fields and reports added, removed or renamed",
      "Your packages, cost codes, cost types and number series",
      "The teams on each project's boards, and the columns on each board",
      "Approval limits by amount and by document",
      "Contract types, and what each client may see",
      "The automation rules and the wording of every message",
      "Your name and logo on the client portal, the bills and the messages",
      "Arabic for Gulf companies, priced as an extra",
    ],
  },

  otherSoftware: {
    title: "We build other software too",
    body: "A construction company often needs more than one system. We also build websites for builders, CRMs for selling flats and villas, apps for clients and staff, and ERPs for other trades.",
    links: [
      { label: "ERP development", href: "/services/erp-development" },
      { label: "Custom software", href: "/services/custom-software-development" },
      { label: "App development", href: "/services/app-development" },
      { label: "CRM development", href: "/services/crm-development" },
      { label: "AI automation", href: "/services/ai-automation" },
      { label: "Odanta, our proposal for dental clinics", href: "/proposals/dental-clinic-management-software" },
      { label: "Tailora, our proposal for pet care businesses", href: "/proposals/pet-care-management-software" },
      { label: "SafarDesk, our proposal for a school transport company in Kuwait", href: "/proposals/school-transport-management-system-kuwait" },
    ],
  },

  // Each `what` is SafarDesk's card word for word (`reused`, marked by the template); Xale's AI lines follow in `more`
  work: [
    {
      name: "Xale CRM",
      label: "Built by the team behind Marketlube",
      what: "Xale is a CRM for study abroad consultancies and academies, made by Xale Private Limited in Kozhikode. It runs as a web app and an Android app. Each staff role has its own follow-ups. Access is set by stage, branch and field. Students follow their applications in a portal, and every number in a report opens the leads behind it.",
      reused: true,
      more: `${XALE_AI} ${XALE_TELECALLER}`,
      image: {
        src: "/case-studies/xale/xale-home-hero-desktop.webp",
        alt: "Xale CRM homepage: 'Turn Meta & WhatsApp enquiries into enrolled students' on a mint panel, beside two phones showing the Xale app's follow-ups and call analytics",
        width: 1440,
        height: 900,
      },
      href: "/case-studies/xale",
    },
    {
      name: "ReelsBuddy's ERP",
      label: "ReelsBuddy, a Marketlube company",
      what: "ReelsBuddy is our own video production company. We built its whole ERP: leads and sales, a production board, accounts, HR and hiring, and reports. It is one web app made for phones, and it installs like an app. Staff roles and daily attendance are in it too. Its team also uses a private mobile app we built on the same system, as our team reports. It has sales, projects, HR, and accounts and auditing. That app is private, so we describe it here and do not show it.",
      reused: true,
      href: "/case-studies/reelsbuddy",
    },
  ],

  // pricing.md §4.5 and PD4: a first working draft in about 2 weeks, live within 8 weeks
  timeline: [
    { when: "Within about 2 weeks", what: "A first working draft with your projects, cost codes, teams and one of your BOQs, for you to click through." },
    {
      when: "Weeks 3 to 5",
      // SEO release 1 (plan 4.1.1 H) said the relay is new; the Xale platform release says where it sits: on top of
      // the platform, added for the build, tested at the first site. It is not said to exist today, and the review
      // of 12 Oct 2026 put the honest line back: it would be our first camera relay
      what: "The full core: office, site app and client portal, with every role's login. Message templates go to Meta for review, and the camera relay goes in at your first site. The relay is added on top of the platform for your build. It would be our first camera relay, and your first site is where you test it.",
    },
    { when: "Weeks 6 and 7", what: "Your projects, BOQs, suppliers, workers and opening balances come across from Excel, and your team runs real days on it." },
    { when: "By week 8", what: "Live, with each role trained on its own screens." },
    {
      when: "Then",
      what: `Add-ons on their own timelines: Ask Lintora ${takes("ai-assistant")}; the Gulf payroll pack ${takes("construction-payroll-gcc")}; Arabic ${takes("construction-arabic")}; developer sales ${takes("construction-sales")}.`,
    },
  ],

  prices: {
    core: "construction-core",
    rows: ["construction-care", "construction-site-view", "construction-branch", "construction-company"],
    // pricing.md §5.10: no call flows on this page (PD14), so the ladder stops at the voice site report and there is no call set
    ladder: [
      { label: "Core", ids: ["construction-core"] },
      { label: "with Ask Lintora", ids: ["construction-core", "ai-assistant"] },
      { label: "with site reports by voice as well", ids: ["construction-core", "ai-assistant", "ai-step"] },
    ],
    // 144 characters, as before (the price panel is tuned to one printed page, ./print.css). The second sentence is the
    // founder's two ways to pay (12 Oct 2026): a product's subscription is quoted, so no figure
    why: "Your price pays for setting Lintora up around your company on a ready platform. One fee as priced here, or as a subscription, quoted on request.",
    includes: {
      text: "Lintora Core includes every core part in the coverage table, for one company and one office, with live view at one active site.",
      link: { label: "the coverage table", href: "#coverage" },
    },
    gulfPack: "For a Gulf company, VAT invoices in Arabic and English are in the core; the payroll pack for its country is priced below, and e-invoicing links and hosting inside the country are quoted.",
    gulfCare: "once a shared server runs in your country; quoted until then",
    payment: "Payment: 50% advance to start, and 50% on completion and testing approval.",
  },

  extras: [
    {
      name: "Ask Lintora, the AI assistant",
      detail: "Plain questions about your projects, costs, bills and stock; the reasons behind a cost overrun; the weekly client update drafted for the PM; a Confirm before it changes anything",
      price: "ai-assistant",
      note: "In the Gulf, it starts once your adviser confirms where your data may be processed.",
    },
    {
      name: "Site reports by voice",
      detail: "The engineer speaks, and AI fills in the daily report for the engineer to check and send",
      price: "ai-step",
      note: "English first; Malayalam and Hindi once it handles your own engineers' recordings well.",
    },
    {
      name: "WhatsApp enquiry assistant",
      detail: "Replies to new enquiries on your WhatsApp number, collects the plot details and books site visits",
      price: "ai-whatsapp",
      note: "It hands the chat to your sales team as soon as price comes up, and never promises a figure.",
    },
    {
      name: "Live site view: each further site",
      detail: "Live view, snapshots, time-lapse and the viewing log for one more active site, up to 8 cameras on one recorder",
      price: "construction-site-view",
      note: "The relay box, the site's internet and any new camera are at cost. Switch a site off when it closes. On a Saudi site, clients watch only after your lawyer agrees.",
    },
    {
      name: "Gulf payroll pack, one country",
      detail: "Your country's salary file (WPS, Mudad or LMRA), end of service gratuity, leave salary, air tickets and the summer midday break in attendance",
      price: "construction-payroll-gcc",
      note: "The first file is tested with your bank or exchange house before go-live. Kuwait's pack is quoted until we have read the new system's file rules.",
    },
    {
      name: "Lintora in Arabic",
      detail: "Right-to-left screens for staff, site teams and clients; quotations, orders, payment certificates, statements and letters in Arabic and English",
      price: "construction-arabic",
      note: "A native Arabic writer writes every line; no translation tool.",
    },
    {
      name: "Developer sales",
      detail: "Unit grid, bookings, payment plans, demand letters after each stage, the buyer ledger, brokers and a buyer portal; in India, RERA quarterly drafts and the 70% account",
      price: "construction-sales",
      note: "Lintora drafts the RERA update from the quarter's site reports, and you file it. Dubai off-plan fields are quoted.",
    },
    {
      name: "Online payments, one gateway",
      detail: "Clients pay a stage bill from a link or the portal: UPI and cards in India, KNET in Kuwait, cards across the Gulf, and each payment lands on its bill",
      price: "construction-paylink",
      note: "Gateway fees at cost. Lintora Core already prints a UPI QR and your bank details on every bill.",
    },
    {
      name: "Client app in the stores",
      detail: "The client portal in the App Store and Google Play under your company's name, from your own developer accounts, with notifications",
      price: "construction-apps",
      note: "Apple and Google charge their own yearly fees, billed to your accounts. The site app stays an installable web app.",
    },
    {
      name: "Each further branch",
      detail: "Another office or region with its own number series, stores, bank accounts, staff and reports, and one view across all of them",
      price: "construction-branch",
      note: "A project is never a branch: the core runs any number of projects.",
    },
    {
      name: "Each further company in your group",
      detail: "A sister company with its own books, tax numbers, letterheads and number series, sharing items, suppliers and workers under one login",
      price: "construction-company",
      note: "A company in another country also needs that country's payroll pack and hosting.",
    },
    {
      name: "E-invoicing link",
      detail: "Bills handed to your accredited provider in the UAE, to your Fatoora solution in Saudi Arabia, or to Fawtara in Oman",
      note: "Quoted once we have seen your provider's connection. Lintora hands the invoice over; it is not an e-invoicing engine of its own.",
      quoted: true,
    },
    {
      name: "Tally export",
      detail: "Vouchers sent to the Tally your accountant already keeps",
      note: "Quoted for your Tally set-up.",
      quoted: true,
    },
    {
      name: "Camera services, GPS trackers and face attendance",
      detail: "Links to construction camera services, GPS trackers on machines, and face attendance at the gate",
      note: "Each depends on the maker's terms and hardware, so each is quoted.",
      quoted: true,
    },
  ],

  included: [
    "The staff web app, the site app that works offline, and the client portal",
    "Every core part in the coverage table for one company and one office, with any number of projects, sites, users, clients, subcontractors and suppliers",
    "No fee per user",
    "Live view at one active site: the relay set-up and up to 8 cameras on one recorder",
    "Your letterheads, number series, cost codes, packages, rates, tax set-up, team boards and message templates, set up for you",
    "One import from Excel: projects, BOQs, suppliers, subcontractors, workers and opening balances",
    "Your WhatsApp Business number on the official platform, with SMS and email linked up",
    "The 45 starter rules, switched on with you",
    "For a Gulf company: VAT invoices and receipts in Arabic and English, in your own currency",
    "Three months of hosting from go-live, with a backup every night",
    "Testing with your team, then one day of training at your office in Kerala, or online elsewhere",
  ],
  notIncluded: [
    `Care with hosting from month 4: from ${fromIn("construction-care", "INR")}, or from ${fromIn("care-sw", "INR")} with an AI add-on`,
    "Live view at each further active site, by the month; the relay box, the site's internet and any new camera, at cost",
    "What providers bill for use: WhatsApp, SMS and email fees, AI use, gateway and app store fees, in your own accounts",
    "Storage for files and snapshots beyond the allowance in your quote, at what the host charges",
    "The add-ons above; e-invoicing links, a Tally export and hosting inside a Gulf country are quoted",
    "Anything added after the plan is signed off, which gets its own quote first",
    "Training visits outside Kerala, at travel cost",
  ],

  terms: [
    "Payment: 50% advance to start, and 50% on completion and testing approval. Every add-on follows the same split.",
    `Our prices are next reviewed on ${REVIEWED}. Your signed quote fixes your own price.`,
    "Care, and each further live view site, are charged a month at a time.",
    "New requests after sign-off get a quote of their own before any work starts.",
    "Your records and your configuration belong to your company, in a workspace in its name, exportable any time.",
    "Care from month 4 covers hosting, nightly backups, security updates and fixes; new features are priced separately.",
    "Message, AI, storage and gateway charges pass through at the providers' rates, in your own accounts.",
    "Your accountant sets GST, VAT and TDS, and your lawyer confirms the camera notices and consent wording, before go-live. Nothing on this page is legal or tax advice.",
  ],

  // seo.md §5.6's fifteen questions, answered for this offer, and SEO release 1's two (the choosing question and the
  // support hours). Dated outside facts: DPDP (rules-india.md §8.1), Meta's
  // rates from 1 Oct 2026 as resellers publish them (ai-agents facts.md §3.2), UAE WPS (rules-gcc.md §1.3), ZATCA (read
  // 9 Oct 2026, as the site already prints it)
  faqs: [
    {
      q: "What is a construction ERP, and how is it different from a site app?",
      a: "A site app covers the site: attendance, materials, photos and expenses. A construction ERP runs the whole company on one set of numbers: leads and estimates, projects and team boards, purchases, subcontractors, machines, payroll and accounts. Lintora is the second kind, with a site app and a client portal inside it.",
    },
    // SEO release 1 (plan 4.1.1 M and section 6): the one neutral choosing question. It carries the buyer's phrase,
    // ranks nobody, and says when a site app is the better buy
    {
      q: "How do you choose the best construction ERP for a contracting company?",
      a: "Ask five things of any system. Does it run the whole company, or only the site? Does it bill the way you do, by RA bill with retention, advance recovery and TDS? Do you pay for each user? Can a client see progress and money without calling you? Who owns the data and the code if you leave? Then ask who runs it today. No company runs Lintora yet, so weigh that too. And if you only need attendance, materials and petty cash, a site app is the better buy.",
      link: { label: "Who Lintora is the right choice for", href: "#fit" },
    },
    {
      q: "Can every project have its own board for each team: site, purchase, accounts?",
      a: "Yes. Each project gets a board per team, such as civil, MEP, finishing, procurement and design, and you can add any team, accounts included. When civil marks work ready, the card moves to MEP with its photos, and a card that depends on another warns anyone who starts it early.",
    },
    {
      q: "Does it make BOQ estimates and RA bills with retention?",
      a: "Yes. Estimates are built as a BOQ with rate analysis and a margin check, and a won estimate becomes the budget. RA bills, for your clients and from your subcontractors, show this bill, the previous total and the total to date, less retention, advance recovery, TDS and back-charges. Retention is tracked until it is released.",
    },
    {
      q: "Can clients log in to see progress, what they have paid and where the money went?",
      a: "Yes. The portal shows percent done, a timeline of approved updates with photos, the contract value, approved changes, and what was billed, paid and due. It also shows where the money went: on a cost plus contract, the real spend by cost type; on a lump sum contract, the value of work done by package, never your margins.",
    },
    {
      q: "Can clients watch the site on a live camera? How are workers' privacy and consent handled?",
      a: "Yes, from the cameras already on site, in site hours only, and only the cameras you mark for that client. Audio is always off, neighbours and roads are masked, every view is logged, and cameras never point at rest areas or the labour camp. Workers get a notice in their own language. In India most DPDP duties apply from 13 May 2027, and in Saudi Arabia client viewing stays off until your lawyer agrees.",
    },
    {
      q: "Does it send WhatsApp updates, and what does each message cost?",
      a: "Yes, from your own number on WhatsApp's official platform: weekly progress to clients, payment reminders, orders to suppliers and wage slips to workers. Meta bills each delivered template in your name. A utility message costs about INR 0.115 plus GST to an Indian number and about AED 0.0576 plus VAT to a UAE number: Meta's rates from 1 October 2026, as resellers publish them.",
    },
    {
      q: "Does it handle labour attendance and payroll, including WPS in the Gulf?",
      a: "Yes. Supervisors take attendance gang by gang with a photo and the GPS point, wages follow your daily and piece rates, and slips go out on WhatsApp in Malayalam, Hindi or English (other languages are quoted). Indian payroll with PF, ESI, professional tax and TDS is in the core. The Gulf payroll pack adds your country's salary file, such as the UAE's WPS file, which since 1 June 2026 is due by the 1st of the next month. Payroll is added on top of the platform for your build, and no past payroll work of ours is published.",
    },
    {
      q: "Does it track equipment hours, fuel and servicing against each project?",
      a: "Yes. Each machine logs its hours or km, fuel and idle time every day, with an alert when fuel use jumps. Services follow the hours or km, hire bills are checked against the logs, and each machine's cost is charged to the projects it worked on.",
    },
    {
      q: "Does it make GST bills in India and VAT bills in the Gulf, in Arabic too, and ZATCA e-invoices?",
      a: "GST bills, with the code your accountant sets on each line, are in the core, and so are VAT invoices and receipts in Arabic and English for Gulf companies. E-invoices go through your own accredited provider in the UAE, or your Fatoora solution in Saudi Arabia, and that link is quoted. Saudi firms whose VAT revenue passed SAR 187,500 in any year from 2022 to 2025 must connect by 1 February 2027 (ZATCA, read 9 October 2026).",
    },
    {
      q: "Can it work beside Tally or our current accounts?",
      a: "Yes. Many firms keep their books in Tally. Lintora can run billing, project cost and payables, and leave the final books to your accountant; an export to Tally is quoted for your set-up.",
    },
    {
      q: "Does it work on site with a weak signal?",
      // SEO release 1 (plan 4.1.1 H): no "Yes." for a part that is added for the build; the Xale platform release says
      // where it sits (on top of the platform) and keeps the test on the buyer's own site. The review of 12 Oct 2026
      // put the honest line back in the release's words: it would be our first offline-first app
      a: "That is how it is designed. Daily reports, attendance, photos, deliveries and petty cash are saved on the phone and sent once the signal is back, and a low-data mode makes photos smaller. The site app installs from the browser on low-cost Android phones. The offline site app is added on top of the platform for your build. It would be our first offline-first app, so your first draft is where you test it on your own site.",
    },
    {
      q: "Who owns the code and the data? Can we export it?",
      a: "Your company owns its data and its configuration, in a workspace in its name, and can export any list to Excel at any time. The platform under Lintora is Xale, made by Xale Private Limited.",
    },
    {
      q: "Can we move our projects from Excel or another app?",
      a: "Yes. One import of projects, BOQs, suppliers, subcontractors, workers and opening balances, from Excel or another app's export, is part of the core build.",
    },
    {
      q: "What does it cost, and how long does it take?",
      a: `Lintora Core starts from ${fromIn("construction-core", "INR")} in India and from ${orList(gulfParts("construction-core"))} in the Gulf, before tax, with 3 months of hosting and live view at one site. After that, care with hosting starts from ${fromIn("construction-care", "INR")}. A first working draft takes about 2 weeks, and go-live is within 8 weeks.`,
    },
    // SEO release 1 (plan 4.1.1 G): the true support hours (site.ts: Monday to Saturday, 9:30 am to 6:30 pm IST), in
    // Gulf time, and the Sunday gap said plainly, as Odanta's page says it
    {
      q: "What support follows go-live, and when can we reach you?",
      a: "The core price covers hosting for the first three months. From month 4, care covers hosting, nightly backups, security updates and fixes. Reach us on WhatsApp, by phone or by email, Monday to Saturday, 9:30 am to 6:30 pm India time. That is 8:00 am to 5:00 pm in the UAE and Oman, and 7:00 am to 4:00 pm in Qatar, Kuwait, Saudi Arabia and Bahrain. Sunday is a working day in Kuwait, Qatar, Saudi Arabia, Oman and Bahrain but not one of our support days, so a Gulf quote says how an outage on a Sunday is handled.",
    },
    {
      q: "Is Lintora a ready product?",
      // The review of 12 Oct 2026: the answer opens as the line under the H1 does (a ready product on the Xale platform,
      // reported by our team), not "Its platform is.", and still says in its second sentence that no one runs it yet
      a: "Yes, as a product on the Xale platform (reported by our team): the platform runs today, and Lintora's own modules are configured and added for your company before go-live, within 8 weeks. No construction company runs it yet. What runs today is Xale's workspaces, roles, automations, reports and AI, as xale.in describes them.",
      // SEO release 1 (plan 4.1.1 E): the long answer to "who builds it" is section E, so this answer links it
      link: { label: "Who builds it, and what is added for you", href: "#builder" },
    },
  ],

  nextSteps: [
    "Tell us about your company on WhatsApp or by email: the work you take on, projects running, teams, sites and country.",
    `Approve the written quote and pay the 50% advance (${inrCode(figureIn("construction-core", "INR")! / 2)} for Lintora Core).`,
    "Join a kick-off call: your cost codes, packages, approval limits, team boards and cameras.",
    "Click through the first draft within about 2 weeks.",
  ],

  // SEO release 1 (plan 4.1.1 L): a step before payment. The design only, on a call or at our office (PS20's default)
  walkthrough: {
    step: "See the design on a 20-minute call, or at our office in HiLITE Business Park.",
    // the hub's own label; short enough to stay on one line in the phone's card
    cta: { label: "Ask for a walk-through", href: whatsappHref("a 20-minute walk-through of Lintora (the construction ERP design)") },
  },

  pdf: { href: `/proposals/${SLUG}.pdf`, label: "Download the proposal (PDF)" },

  // SEO release 1 (plan 4.1.1, "Size": move, do not add). This is the site's heaviest page, and sections D and E cost
  // it about 48 KB, so seven links this list repeated from higher up the page are gone from it: the five service
  // pages (all in "We build other software too") and the two case studies (now in section E's "Check it" links and
  // on the work cards). Each is about 0.9 KB of page. The other three designs stay, as plan 4.1.6 asks
  related: [
    { label: "Pricing", href: "/pricing" },
    POSTS.cost,
    POSTS.costGcc,
    POSTS.siteApp,
    POSTS.crm,
    POSTS.kerala,
    POSTS.uae,
    POSTS.saudi,
    POSTS.raBills,
    POSTS.payroll,
    POSTS.cameras,
    { label: "Real Estate CRM for Kerala Builders", href: "/blog/real-estate-crm-kerala" },
    { label: "UAE e-invoicing: the timeline and what software needs", href: "/blog/uae-e-invoicing" },
    { label: "Odanta, our proposal for dental clinics", href: "/proposals/dental-clinic-management-software" },
    { label: "Tailora, our proposal for pet care businesses", href: "/proposals/pet-care-management-software" },
    { label: "SafarDesk, our proposal for a school transport company in Kuwait", href: "/proposals/school-transport-management-system-kuwait" },
  ],

  // the first one names the Service ("Lintora: construction ERP software (custom build)") and, once it exists, the film
  keywords: [
    "construction ERP software",
    "construction management software",
    "construction project management software",
    "BOQ software",
    "construction client portal",
  ],
};
