/**
 * Odanta, the dental clinic software proposal (11 October 2026): an open
 * proposal, a ready product on the Xale platform (reported by our team; no
 * clinic runs it yet), offered to any clinic and priced "from" by
 * src/content/prices.ts ids. Plan: docs/research/dental-2026-10-11/plan.md
 * §5.5 (the copy), with the build manifest's §6.D (the fields) and §9 (the
 * facts and their sources). The page, its PDF and the tests read this file,
 * so they never disagree. Copy: very easy English, for a clinic owner reading
 * on a phone.
 *
 * Calls made in this copy:
 * - Honesty first (C4): no clinic runs Odanta yet. The page sells the Xale
 *   platform set up for a clinic, with its scope and price, never a product
 *   with users, results or ratings. The screens, the tour and the day are
 *   made-up data.
 * - Prices: every figure of ours comes from prices.ts through
 *   src/lib/price.ts (fromIn, marketsLine, figureIn, inrCode); none is typed.
 *   The only typed money is other firms' costs (Meta's message rates, call
 *   minutes, a .com domain), each dated and never after "from", and one
 *   sample patient's balance in the sample day.
 * - Proof: Xale CRM only in xale.in's words (AG-P1, AG-P6, AG-P14 always with
 *   AG-P15, AG-P20; docs/research/ai-agents-2026-10-09/proof.md). ReelsBuddy's
 *   ERP and ZAJEL in the words SafarDesk's page already publishes (`reused`,
 *   so the template marks them). No other AI client line (C19); no concept
 *   project; no dental client anywhere.
 * - The AI never reads X-rays, names a finding or suggests treatment (plan
 *   §3.4.5), and the page never uses the word the honesty test bans: it says
 *   "findings" and "claim codes". Outgoing AI calls are described only as
 *   calls to the clinic's own patients about their own visits, bills and
 *   follow-ups, inside the hours the clinic sets (the honest gap: Xale's
 *   telecaller is a call a person starts on one student). The call window
 *   the page promises (C22): 9 am to 6 pm local time; an unanswered patient
 *   at most once a day and twice a week; never again after a "no"; no offer
 *   calls by AI. So Odanta Voice's Never list drops the plan's "(off by
 *   default)" after "Makes offer or marketing calls": nothing turns them on.
 * - Countries (manifest §9; rules.md, read 9 to 11 Oct 2026): every cell is
 *   our reading, not legal or tax advice. Left out by default (plan §5.5.11;
 *   checks.md §4), from the table, the coverage row and the country pack line
 *   alike: the Saudi citizen VAT rule (ZATCA's guideline still returns 404)
 *   and Kuwait's Arabic invoices (lane A found them in Law No. 39 of 2014,
 *   Art. 15; only the fix round may add the cell back, worded as our reading,
 *   with Arabic as the priced extra, never the core).
 * - Names and Malayalam (lane A's checks.md): the sample names are the
 *   checked ones (Kiran Davis, not the swapped name); the name story prints
 *   ദന്തചികിത്സ, spelling and meaning confirmed (checks.md §2), the plan's
 *   form exactly (11 code points). Fonts: Poppins has no Malayalam letters, so
 *   the template and the PDF must show the system font's letters, not boxes.
 *
 * SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/
 * plan.md 4.1.1 A to M, 4.1.2, 4.1.3, 4.2 and section 6; strengths.md 2.1
 * and 3.2). No price, screen, name or tagline changed.
 * - A: the title, H1 and description are the plan's exact text (48, absolute;
 *   160): the phrase first, the name last, "built to order", the "from"
 *   figure from prices.ts and "No clinic runs it yet".
 * - B: "dental clinic management software" prints four times and no more:
 *   the title, the H1, the first paragraph of "In short" and one H2
 *   (`headings.needs`). The choosing question (M) says "dental software".
 * - C: three module blocks carry the buyer's words as their H3, with an
 *   anchor and a "part of" line, each linked from its coverage row: Billing
 *   (#dental-billing), Calendar and front desk (#appointments) and Stock
 *   (#dental-inventory). `module` stays the short label.
 * - D (`fit`): five situations, each with a number from the design or the
 *   sample clinic (src/components/proposals/dental/data.ts) and its sample
 *   screen; our own dated count of 108 pages, as the post DN7 prints it; then
 *   when a monthly plan is the better buy. The five-year sum is computed from
 *   prices.ts (Core, then 57 months of care). The range for the monthly plans
 *   is other firms' prices, as DN7's table gives them (read 11 Oct 2026):
 *   never after "from", and no vendor is named on this page.
 * - E (`builder`): it replaces the "Who builds it" paragraph of "In short",
 *   and the FAQ's trust answer is one line and a link to it. (Its two
 *   columns were rewritten by the Xale platform release: see below.)
 * - F, L: the jump row and the walk-through, as the plan words them.
 * - G, I: where we are and when support runs, in the plan's line (never "in
 *   their own hours": Sunday is a working day in much of the Gulf and not one
 *   of our support days); the country table opens with what is true.
 * - K waits on the founder (PS15, PS19): nothing new is said about the
 *   advance or the price gap. J (Gulf year-one totals) is release 2.
 *
 * Xale as the platform (12 Oct 2026; docs/research/xale-platform-2026-10-12/
 * plan.md 2.2, 2.3 and 4.8, narrative.md 3.6 and section 6, links.md). No
 * title, H1, description, anchor, price or screen changed.
 * - What Odanta is: a ready product on the Xale platform, "reported by our
 *   team" on its first use (the line under the H1) and again in section E,
 *   the AI proof and the first question. The platform exists and runs today, as
 *   xale.in describes it; Odanta's own modules are configured and added for
 *   each clinic in the weeks to go-live; no clinic runs it yet. No sentence
 *   says that only a design exists, and none says a module of Odanta's runs
 *   anywhere.
 * - Section E: the left column is what the platform already has, in the
 *   words of xale.in or of the Xale case study, each with where to check it.
 *   The right column is Odanta's own modules and what is added on top for a
 *   build. ReelsBuddy's ERP and ZAJEL are our team's other work, never the
 *   platform, so neither has a row on the left (ZAJEL keeps its card below).
 * - Ownership (rule 7): no source-code promise. Everything is customisable,
 *   and the clinic's data and configuration are its own, in a workspace in
 *   its name. The platform is Xale Private Limited's.
 * - Two ways to pay: one sentence under the price, with no figure (the
 *   founder, 12 Oct 2026: a subscription for a product is quoted on request).
 * - Links to xale.in: three, one per target (the platform, its assistant's
 *   page and its voice agent's page), each in section E's "Check it" line.
 * - Hosting (the founder, 13 Oct 2026): the Xale platform is hosted on Amazon
 *   Web Services (AWS), "reported by our team" on its first use ("In short")
 *   and again in the hosting card and the answer to "Where is our data
 *   kept?". No region and no city is named for the platform, and nothing
 *   promises uptime ("the aim is zero downtime", once, in that answer). How a
 *   workspace is kept to itself, the hourly backup and who at Xale works in a
 *   workspace are xale.in/platform's words (read 13 Oct 2026). Hosting inside
 *   a country is our promise for a build, never a place that exists today:
 *   "arranged for your build and confirmed in your quote, in writing, before
 *   you sign", and "We have set up none yet". The country table's cells say
 *   the same, and name no city and no data centre.
 */
import { getPrice, REVIEW_ON, type Currency, type PriceId } from "@/content/prices";
import { figureIn, fromIn, inrCode, marketsLine } from "@/lib/price";
import { whatsappHref } from "@/lib/whatsapp";
import type { Proposal } from "./types";

const SLUG = "dental-clinic-management-software";

/** The six Gulf markets, for the lines that print the Gulf figures on their own */
const GULF: readonly Currency[] = ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"];

/** A row's Gulf figures, equal ones merged: ["AED, QAR or SAR 5,000", "KWD 400", "OMR or BHD 500"] */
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

/** How long a priced part takes, as prices.ts words it ("4 to 6 weeks") */
const takes = (id: PriceId): string => getPrice(id).timeline;

/** The film's voice-over (plan §8.3: 16 lines, 149 words); the VideoObject's transcript joins them */
const VOICE_OVER = [
  "Meet Odanta! Your dental clinic, from the first call to the next visit.",
  "Every chair, every visit, today's collections, at a glance.",
  "One follow-up list: confirmations, recalls and unpaid bills.",
  "Odanta Voice answers calls and makes them too.",
  "It says it's an AI, books the visit, and hands over to your team.",
  "It lands in your calendar. Drag to move.",
  "Alerts, family and history for every patient.",
  "Chart the teeth, plan the treatment, send the estimate.",
  "Take an advance, then part payments. Balance? Always clear.",
  "Expenses, money owed and profit, in one view.",
  "Medicine stock and expiry dates, in view.",
  "Automations send reminders and next-visit follow-ups by WhatsApp, SMS, email or AI call.",
  "Ask Odanta: who missed a recall? It answers from your records, and acts only when you confirm.",
  "Patients get their own app: visits, prescriptions and bills.",
  "Built for your clinic, by Marketlube.",
  "Start your project today.",
];

/** Xale's telecaller in xale.in's words: AG-P14, always with AG-P15 beside it (never one without the other) */
const XALE_TELECALLER =
  "Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it. Someone on the team opens it on one student and hands the phone over. In xale.in's words, 'It is a call with that person, not a list being dialled.'";

/** Xale AI in xale.in's words (AG-P1) */
const XALE_AI = "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it.";

/** Where a buyer can check the work section E names (the hub's labels) */
const XALE_STUDY = { label: "Xale case study", href: "/case-studies/xale" } as const;
/** xale.in's own page on the platform (links.md: "the Xale platform" is its anchor; one link to it on the page) */
const XALE_PLATFORM = { label: "the Xale platform", href: "https://www.xale.in/platform" } as const;
/** The story's home on our own site: the Xale case study's chapter on the platform and what we build on it (xale-platform plan 4.1 and 9.3: each page that names Xale as its base links it once) */
const XALE_CHAPTER = { label: "the platform's chapter in the Xale case study", href: "/case-studies/xale#built-on-xale" } as const;
const REELSBUDDY_STUDY = { label: "ReelsBuddy case study", href: "/case-studies/reelsbuddy" } as const;
const ZAJEL_STUDY = { label: "ZAJEL case study", href: "/case-studies/zajel" } as const;

/** The decision post (DN7), by its title since SEO release 1; linked only while it is public */
const DECISION_POST = { label: "Monthly Plan or Custom Dental Software? How to Decide", href: "/blog/custom-vs-monthly-dental-software" } as const;

/**
 * Five years of Odanta Core with care, at our starting prices: the build, with its first 3 months of hosting, then
 * care for months 4 to 60 (57 months). Summed from prices.ts, never typed; the post DN7 prints the same sum
 */
const FIVE_YEARS = inrCode(figureIn("dental-core", "INR")! + 57 * figureIn("dental-care", "INR")!);

/** The guides the country table links (each only while its post is public; the template checks) */
const POSTS = {
  kerala: { label: "Dental Clinic Software in Kerala: Kochi to Calicut", href: "/blog/dental-clinic-software-kerala" },
  uae: { label: "Dental Software in Dubai and the UAE: What It Must Do", href: "/blog/dental-software-dubai-uae" },
  qatar: { label: "Dental Clinic Software in Qatar: Data, Consent, Costs", href: "/blog/dental-clinic-software-qatar" },
  kuwait: { label: "Dental Clinic Software in Kuwait: KNET, Arabic, Data", href: "/blog/dental-clinic-software-kuwait" },
  rules: { label: "Dental Clinic Software Rules in India and the GCC", href: "/blog/dental-software-rules-india-gcc" },
} as const;

export const proposal: Proposal = {
  kind: "open",
  slug: SLUG,
  productName: "Odanta",
  // SEO release 1 (plan 4.1.2, PP2): the phrase first and the name last; 48 characters, so the title is absolute
  title: "Custom Dental Clinic Management Software: Odanta",
  metaDescription: `Odanta, dental clinic software we build to order, from ${fromIn("dental-core", "INR")}: calendar, billing, stock, reminders, a patient app. No clinic runs it yet. See the screens.`,
  h1: "Custom dental clinic management software, built for your clinic: Odanta",
  subtitle:
    "Calendar, patients, billing and accounts, stock, a patient app, reminders, and an AI assistant and receptionist, for clinics in India and the Gulf",
  kicker: "Proposal · Custom dental clinic software",
  // The first sentence is the status line, unchanged (the hub's card prints it). The second says what Odanta is, with
  // the label on this first use of the platform claim (the Xale platform release); about as long as before, so the
  // cover prints on the same lines
  honesty: "No clinic runs Odanta yet. It is a ready product on the Xale platform (reported by our team), set up for your clinic.",
  preparedFor: "Dental clinics in India and the Gulf, one branch or several",
  preparedBy: "Althameem Ali, co-founder, Marketlube",
  date: "11 October 2026",
  validUntil: REVIEWED,

  brand: {
    wordmark: "odanta",
    tagline: "From the first call to the next visit.",
    nameStory: "Odanta joins two old words for tooth: odont, from Greek, and danta, from Sanskrit, which Malayalam still uses in ദന്തചികിത്സ, dental treatment.",
    logo: {
      mark: `/proposals/${SLUG}/mark.svg`,
      lockup: `/proposals/${SLUG}/logo.svg`,
      lockupOnDark: `/proposals/${SLUG}/lockup-on-dark.svg`,
    },
    colors: { accent: "#9BA0FC", onAccent: "#2A2A2A", ai: "#A1E79F", onAi: "#2A2A2A", bar: "#2A2A2A", onBar: "#FFFFFF", barCurrent: "#9BA0FC" },
    nav: [
      { label: "Tour", id: "tour" },
      { label: "Screens", id: "screens" },
      { label: "AI", id: "ai" },
      { label: "Countries", id: "countries" },
      { label: "Price", id: "price" },
      { label: "Questions", id: "questions" },
    ],
  },

  // `needs` is the one H2 that carries the page's main phrase (plan 4.1.1 B)
  headings: {
    needs: "What a clinic needs from dental clinic management software, and what Odanta does",
    needsLead: "Each need a clinic told us about, and the part of Odanta that does it.",
    needLabel: "A clinic needs",
    faqs: "Questions clinics ask",
  },

  cta: {
    start: { label: "Start this project", href: whatsappHref("starting the Odanta project (the dental clinic software proposal)") },
    contact: { label: "Contact us", href: "/contact?need=build" },
  },

  // The narrated film (lane M adds odantaTour to src/content/films.ts; until then the template prints no tour section)
  tour: {
    filmId: "odanta-tour",
    name: "Odanta product tour: dental clinic management software",
    caption:
      "A short narrated tour of Odanta's sample screens: the dashboard and today's follow-ups, a call the AI receptionist answers, the calendar, a patient's chart and bill, the accounts, the stock, the automations, the AI assistant and the patient app, all with made-up data. The voice-over is AI-made, and the receptionist's call is shown as a transcript.",
    description:
      "A 68-second narrated tour of Odanta on sample data: dashboard, follow-ups, AI receptionist, calendar, patients, billing, stock, automations and AI assistant.",
    transcript: VOICE_OVER.join(" "),
  },

  // Plan §5.5.3: every figure from prices.ts; the timeline is C6's
  atAGlance: [
    { label: "Made for", value: "Dental clinics, one branch or several, in India and the Gulf" },
    { label: "Price", value: `From ${marketsLine("dental-core")}` },
    { label: "Go-live", value: "Within 6 weeks; a first working draft in about 7 to 10 days" },
    { label: "Care and hosting", value: `From ${fromIn("dental-care", "INR")}, from month 4` },
    { label: "AI", value: `Assistant from ${fromIn("ai-assistant", "INR")} · receptionist from ${fromIn("ai-voice", "INR")}` },
    { label: "Status", value: "A ready product on the Xale platform. No clinic runs it yet" },
  ],

  // Plan §5.5.4: what it is, price and time, and where we are. SEO release 1: the first paragraph carries the page's
  // main phrase once (4.1.1 B); "who builds it" moved to its own section (`builder`, 4.1.1 E); the last paragraph is
  // the plan's line on where we are and when support runs (4.1.1 G). The Xale platform release: the first paragraph
  // names the platform once (what Odanta is), and says what exists today and what is set up for each clinic. The
  // founder, 13 Oct 2026: the last paragraph's last sentence is the page's first line on hosting. It names the host
  // (Amazon Web Services, with its label) and says that hosting inside a country is arranged for a build. It says
  // "the platform", not its name: "In short" names Xale once, in its first paragraph (the test holds it to that)
  summary: [
    "Odanta is custom dental software: a ready product on the Xale platform, which we set up for your clinic. It covers what dental clinic management software, also called dental practice management software, should: the calendar, patients, the dental chart, billing and accounts, stock, a patient app, reminders and one list of follow-ups. An AI assistant and an AI receptionist can be added. The platform runs today. Odanta's own modules are configured and added around how your clinic works before go-live, and no clinic runs it yet.",
    `Odanta Core starts at ${fromIn("dental-core", "INR")} in India, with the first 3 months of hosting; in the Gulf, ${orList(gulfParts("dental-core"))}. It goes live within 6 weeks, with a first working draft in about 7 to 10 days. From month 4, care with hosting starts at ${fromIn("dental-care", "INR")}. You pay half to start and half after your team has tested it.`,
    "We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time. Clinics in Kochi and across Kerala can meet us in person. The platform is hosted on Amazon Web Services (AWS) (reported by our team), and where the law asks for patient data to stay in your country, hosting there is arranged for your build and confirmed in your quote.",
  ],

  // The jump row under "At a glance" (plan 4.1.1 F): the five links, in the plan's order
  jump: [
    { label: "Who it is for", id: "fit" },
    { label: "Features", id: "needs" },
    { label: "Screens", id: "screens" },
    { label: "Price", id: "price" },
    { label: "Who builds it", id: "builder" },
  ],

  // Section D (plan 4.1.1 D, 4.2.1; strengths.md 3.2): who Odanta is right for, each with a number from the design or
  // the sample clinic (data.ts: the three visiting dentists' shares, SHARES; Athira's plan in three payments,
  // ATHIRA_PLAN; 64 open bills in four age bands, MONEY and AGEING; 4 chairs at Kakkanad and 6 dentists, BRANCHES and
  // DENTISTS; the 27 starter rules), then when a monthly plan is the better buy. The count of 108 pages is the dental
  // build's read of 11 Oct 2026, as DN7 prints it: what those pages say, never what a product can do
  fit: {
    lead: "A custom build costs more than a monthly plan, so it has to fit. These are the clinics Odanta is designed for.",
    points: [
      {
        title: "A clinic with visiting dentists paid by share",
        body: "Odanta works out each visiting dentist's share from the fees collected for their own work. The sample clinic has 3 visiting dentists, on 45%, 40% and 35%, and the Accounts screen shows what each one earned in the month.",
        screens: ["accounts"],
      },
      {
        title: "Treatment that runs over several sittings",
        body: "Each treatment plan has one ledger: planned, done, billed, paid and still to receive. In the sample, a root canal and a crown are paid in 3 parts, and the Bills screen sorts 64 open bills into 4 age bands.",
        screens: ["patient-chart", "bills"],
      },
      {
        title: "Patients who read Malayalam",
        body: "The patient app, the messages and the printed fee list come in 2 languages, English and Malayalam, in Odanta Core. A native speaker checks every Malayalam line before it is printed.",
        screens: ["patient-app"],
      },
      {
        title: "A clinic that wants its own WhatsApp number",
        body: "Reminders go out from your clinic's own number and Meta account, and Meta's fees are billed at cost in your clinic's name. The 27 starter rules, from confirmations to recalls, each keep a log of what ran.",
        screens: ["automations"],
      },
      {
        title: "A clinic that will add chairs and dentists",
        body: `Odanta Core, from ${fromIn("dental-core", "INR")}, is one price for one branch, with any number of chairs and dentists. The sample clinic has 6 dentists, and its main branch has 4 chairs. Each further branch is a priced add-on.`,
        screens: ["calendar"],
      },
    ],
    counts:
      "Of 108 ranking pages about dental software that we read on 11 October 2026, 10 mention visiting dentists or a share, and 2 work an example. None mentions Kerala's rule on a fee list in two languages. That is what we found on those pages, not what any product can or cannot do.",
    other: {
      title: "When a monthly plan is the better buy",
      body: [
        `For most clinics with one to five chairs, a monthly plan costs less. Over five years, Odanta Core with care comes to at least ${FIVE_YEARS} before GST. Seven of the eight Indian plans we read cost about INR 19,000 to INR 1,08,000 over the same five years (the vendors' own pages, read on 11 October 2026).`,
        "If you run one branch, pay no dentist by share, bill most treatment in one visit and want to start this week, a plan is the better buy. Our guide names the plans and shows the sums.",
      ],
      link: DECISION_POST,
    },
  },

  // Section E (plan 4.1.1 E, 4.2.2), as the Xale platform release tells it (xale-platform plan 4.8; narrative 3.6).
  // The lead is the deck's paragraph, then whose software Xale and ReelsBuddy's ERP are (the consent register's words).
  // Left, "On the platform already": what the Xale platform brings to each part of Odanta, in xale.in's words (the
  // workspace line: xale.in/platform, read 12 Oct 2026; AG-P1 with AG-P6; AG-P14 always with AG-P15) or the Xale case
  // study's ("Control & reporting", word for word). The same sentences print on Tailora's and Lintora's pages, so
  // `reused`. Right, "Set up and added for you": Odanta's own modules, and the parts added on top of the platform for
  // a build. Nothing there is said to run today. ReelsBuddy's ERP is our team's other work, not the platform: it
  // backs the accounts line on the right. ZAJEL has no line here; its card is in "Work we have done". No Skymark line
  // (C19). Nothing here waits on PS15. The review of 12 Oct 2026: the lead keeps the plain fact release 1's lead opened
  // with (the software our team built is not dental software), and the two Arabic voice lines (the extras and the
  // FAQ) say again that an Arabic voice would be our first
  builder: {
    lead: "Odanta is a ready product on the Xale platform (reported by our team): the clinic's calendar, billing, stock, reminders and patient app configured on the same workspaces, roles, automations and AI that run Xale CRM, by the team that built Xale CRM and the ERP ReelsBuddy runs on. That is why it goes live within 6 weeks. No clinic runs it yet. Xale CRM and ReelsBuddy's ERP are not dental software. Xale CRM, made by Xale Private Limited, is built by the team behind Marketlube. ReelsBuddy is a Marketlube company.",
    builtBefore: [
      {
        part: "A workspace for your clinic alone",
        built: "The Xale platform keeps each workspace to itself, with backups and exports, as xale.in describes it.",
        check: [XALE_PLATFORM],
        reused: true,
      },
      { part: "Roles: who sees what", built: "Xale CRM: five-level access per stage, branch and field.", check: [XALE_STUDY], reused: true },
      { part: "Follow-ups, a list for each role", built: "Xale CRM: each staff role has its own follow-ups.", check: [XALE_STUDY], reused: true },
      { part: "Reminders as rules, with a run log", built: "Xale CRM: 26 automation actions, retried and logged in plain English.", check: [XALE_STUDY], reused: true },
      { part: "A login for your patients", built: "Xale CRM: a student portal to follow each application.", check: [XALE_STUDY], reused: true },
      {
        part: "Ask Odanta, the AI assistant (an add-on)",
        built: `${XALE_AI} Each answer shows what it looked up and the filters it used, so a number can be checked.`,
        check: [{ label: "xale.in/ai-crm", href: "https://www.xale.in/ai-crm" }],
        reused: true,
      },
      {
        part: "Odanta Voice, the AI receptionist (an add-on)",
        built: XALE_TELECALLER,
        // xale.in's own page on it, and our AI page. The page's address holds a word this content prints only inside
        // its approved lines, so the test names this one address as the exception; the label does not carry the word
        check: [
          { label: "Xale's page on its voice agent", href: "https://www.xale.in/ai-telecaller" },
          { label: "AI automation", href: "/services/ai-automation" },
        ],
        reused: true,
      },
    ],
    newForYou: [
      "Odanta's own modules, set up on the platform around your clinic: the calendar, the tooth chart and treatment plans, billing and accounts, stock by batch and expiry date, and the patient app. No clinic runs them yet, and we have no dental client.",
      "Bills and accounts: our team built accounts and auditing once, in ReelsBuddy's ERP. The invoicing we have built so far runs in India.",
      "Added on top of the platform for your build, when you need them: a link to NABIDH, Malaffi, Riayati, NPHIES, eClaimLink or Shafafiya (we have connected to none yet), hosting inside the UAE or Saudi Arabia, Arabic screens and an Arabic voice.",
      "An AI call that a rule starts, added on top for Odanta Voice. Xale's telecaller is a call a person starts on one student.",
    ],
    checks: [
      {
        text: "Read the platform's chapter in the Xale case study, then the ReelsBuddy case study and the ZAJEL case study. ReelsBuddy's ERP is private: its case study shows screens from the live system with the names blurred, and you cannot open the system itself.",
        links: [XALE_CHAPTER, REELSBUDDY_STUDY, ZAJEL_STUDY],
      },
      {
        text: "Open the 10 sample screens on this page. They are samples with a made-up clinic, not a clinic's live system.",
        links: [{ label: "10 sample screens", href: "#screens" }],
      },
      {
        text: "Ask for a 20-minute walk-through of the design before you pay anything.",
        links: [{ label: "20-minute walk-through", href: "#next-steps" }],
      },
      { text: "Pay the second half only after your own team has tested your Odanta and approved it." },
    ],
  },

  // Plan §5.5.5: the founder's needs, lightly edited; 1 to 9 are in Odanta Core, 10 and 11 are add-ons. SEO release 1
  // (plan 4.1.3, the buyer's words as headings): three blocks carry `heading` (the H3 in the words buyers search),
  // `anchor` (the block's id, linked from its coverage row) and `partOf` (its first line: part of the core, and what
  // beside it is an add-on, as the coverage table has it). `module` stays the short label the tests and screens know
  needs: [
    {
      need: "Today's visits and appointments, in a calendar view",
      module: "Calendar and front desk",
      heading: "Dental appointment software: calendar and front desk",
      anchor: "appointments",
      partOf: "Part of Odanta Core. Booking by WhatsApp is an add-on.",
      youGet: [
        "The day by chair or by dentist, the week and the month",
        "Colours by visit type, with the type in words",
        "Drag a visit to move it; clashes are blocked",
        "Walk-ins with token numbers and a live queue",
        "Tomorrow's visits not yet confirmed, in one list",
        "Visiting dentists on their own days",
      ],
    },
    {
      need: "Adding patients, and the whole patient record",
      module: "Patients",
      youGet: [
        "A new patient in seconds: name, phone, age",
        "A file number per patient, by branch",
        "Medical history and alert chips on every screen",
        "Families on one phone number",
        "Documents, X-rays and photos by visit",
        "Each patient's consent per channel, with its date",
      ],
    },
    {
      need: "The dental work itself",
      module: "Chart, plans and prescriptions",
      youGet: [
        "A tooth chart in FDI numbers (Universal or Palmer as a view), tooth by tooth and surface by surface",
        "Treatment plans in steps, with an estimate the patient accepts",
        "Prescriptions and certificates on your letterhead, with each dentist's registration number",
        "Lab orders with due dates",
      ],
    },
    {
      need: "A patient login to see prescriptions, visits and bills",
      module: "Patient app",
      youGet: [
        "Login with a phone number and a one-time code",
        "One login for the family",
        "Visits and what was done",
        "Prescriptions as PDFs",
        "Bills, receipts and the balance",
        "Book or move a visit; installs from the browser",
      ],
    },
    {
      need: "Part payment collections and advances",
      module: "Billing",
      heading: "Dental billing software: sittings, advances and dues",
      anchor: "dental-billing",
      partOf: "Part of Odanta Core. Online pay links are an add-on, and insurance claims are quoted.",
      youGet: [
        "Bills from completed work and medicines",
        "Part payments by cash, card, UPI or bank transfer",
        "Advances held, then used on later bills",
        "Receipts on WhatsApp",
        "The day's cash count",
      ],
    },
    {
      need: "Revenue, expenses and what is still to be received",
      module: "Accounts",
      youGet: [
        "Billed and collected, by day, dentist and procedure",
        "Expenses with a photo of each bill",
        "Still to receive: bills raised minus payments received, by how late",
        "Advances held",
        "Profit and loss by month",
        "Each visiting dentist's share",
      ],
    },
    {
      need: "Reminders on WhatsApp, SMS and email, and next-visit automations",
      module: "Automations",
      youGet: [
        "Every reminder is a rule you can read: when, who, which channel, and a log of what ran",
        "27 starter rules, from confirmations to recalls",
        "Next sitting and next visit date followed up until booked",
        "Consent and quiet hours on every rule",
      ],
    },
    {
      need: "Stock for medicines and materials",
      module: "Stock",
      heading: "Dental inventory and stock",
      anchor: "dental-inventory",
      partOf: "Part of Odanta Core. Stock for a further branch comes with that branch, an add-on.",
      youGet: [
        "Batches and expiry dates; the first to expire is used first",
        "Low-stock alerts and purchase orders",
        "Medicines given to patients, taken off stock and billed",
      ],
    },
    {
      need: "Follow-ups in one place",
      module: "Today's follow-ups",
      youGet: [
        "One list on the dashboard: visits to confirm, recalls due, unpaid balances, calls to make or returned",
        "A status on each, and one tap to call, message, book or send a payment link",
      ],
    },
    {
      need: "An AI screen to ask anything about the clinic",
      module: "Ask Odanta",
      youGet: [
        "Questions in plain words, answered from your own records",
        "What it looked up, shown under every answer",
        "Books, moves or messages only after you confirm",
        "English or Malayalam, typed or spoken",
      ],
      addOn: true,
    },
    {
      need: "A voice AI receptionist for calls in and out",
      module: "Odanta Voice",
      youGet: [
        "Answers calls: books, moves and confirms visits",
        "Calls your patients about their own visits, next sittings, recalls and balances",
        "Says it is an AI and that the call is recorded",
        "Hands the call to your team when asked or unsure",
      ],
      addOn: true,
    },
  ],

  // Plan §5.5.6: four blocks with what each does and never does; prices from prices.ts
  ai: {
    title: "The AI front desk: Ask Odanta, Odanta Voice and Automations",
    lead: "Four parts that work together. Each one works from your clinic's own records, says when it is an AI, and leaves every decision about care to your dentists.",
    blocks: [
      {
        name: "Ask Odanta",
        sub: "the AI assistant",
        tone: "accent",
        does: [
          "Answers in plain words from your records: “Which payments are pending?”, “Who missed their cleaning recall?”, “What did we prescribe Athira last time?”",
          "Shows what it looked up and the filters it used, so a number can be checked",
          "Books, moves, reminds or asks the receptionist to call, only after you press Confirm",
          "Follows each login's permissions (a front-desk login cannot ask for profit)",
          "English or Malayalam, typed or spoken",
          "Every question and action logged for the owner",
        ],
        never: [
          "Gives medical advice, reads X-rays, names a finding, suggests treatment or medicines",
          "Acts without a Confirm",
          "Guesses when the records can't answer",
        ],
        price: `Add-on, from ${fromIn("ai-assistant", "INR")}`,
        priceIds: ["ai-assistant"],
      },
      {
        name: "Odanta Voice",
        sub: "the AI receptionist",
        tone: "ai",
        does: [
          "Answers calls when you choose (all, after hours, when lines are busy): books, moves and confirms visits, answers timings, address and fees from your price list, takes messages",
          "Calls your own patients about their own visits, next sittings, recalls they agreed to and balances, inside the hours you set",
          "Opens every call with your clinic's name, says it is the clinic's AI assistant and that the call is recorded",
          "Hands over to your team when the caller asks, when it is unsure, or when a caller mentions pain, swelling, bleeding or an injury",
          "Writes a summary, the outcome and the next step on the patient's record",
        ],
        // The last line is the plan's own Never line: lane B's test allows its call-overclaim word in `never` lists only
        never: [
          "Pretends to be a person",
          "Gives medical advice",
          "Calls anyone who said no or opted out",
          "Makes offer or marketing calls",
          "Dials lists in bulk",
        ],
        price: `Add-on, from ${fromIn("ai-voice", "INR")} for the first call flow; each further flow from ${fromIn("dental-voice-flow", "INR")}`,
        priceIds: ["ai-voice", "dental-voice-flow"],
      },
      {
        name: "Automations",
        tone: "plain",
        route: "/automations",
        does: [
          "Every reminder and follow-up is a rule: When (the trigger) · If (the conditions) · Do (WhatsApp, SMS, email or an AI call) · At (the timing), with quiet hours, limits and consent checks on every rule",
          "A run log in plain words (“Called Kiran Davis about the 10:30 filling he missed. No answer. Sent a WhatsApp with free times. Next call tomorrow at 10:00 am.”)",
          "27 starter rules, each one off or on",
        ],
        never: ["Messages a patient who hasn't agreed to that channel", "Sends offers without the separate “offers and news” consent"],
        price: "In Odanta Core (WhatsApp, SMS, email); AI call steps need Odanta Voice",
      },
      {
        name: "Today's follow-ups",
        tone: "plain",
        does: [
          "One list on the dashboard: visits to confirm, recalls due, unpaid balances, calls to make or returned, aftercare check-ins",
          "A status on each row, and one tap: Call, Let AI call, WhatsApp, Book, Pay link, Done",
        ],
        never: ["Shows a completion rate as a result"],
        price: "In Odanta Core",
      },
    ],
    // rules.md §1.6, §2.2, §8; ai-agents facts.md §1.3 (TRAI's Third Amendment, 18 Sep 2026; Gazette date not found)
    rulesNote: {
      text: "Reminder and follow-up calls follow each country's rules. In India, your clinic declares automated calling to its telecom provider before the receptionist makes calls (TRAI's rules of 18 September 2026, from mid-November 2026 at the earliest). In the UAE, patient data and call recordings stay in the UAE, so the assistant and the receptionist go live there only on voice and model services hosted in the UAE. Elsewhere in the Gulf, the AI assistant and receptionist stay off until your adviser and telecom provider confirm the call and data rules; WhatsApp, SMS and email reminders can run from day one.",
      link: { label: "Dental recalls and follow-up calls: the rules", href: "/blog/dental-recall-follow-up-automation" },
    },
    // "Built by the team behind Xale CRM." is the register's line and stays; the platform line beside it is the
    // founder's report, so it carries the label (xale-platform plan 2.3)
    proof: ["Built by the team behind Xale CRM.", "On the Xale platform (reported by our team).", XALE_AI, XALE_TELECALLER],
    proofLink: { label: "See our AI work", href: "/services/ai-automation" },
    // the telecaller's sentence is the approved one, word for word; the platform sentence after it does not name it
    gap: "Xale's telecaller is a call a person starts on one student. Odanta Voice's outgoing calls are started by your rules, so we describe them only as calls to your own patients about their own visits, bills and follow-ups, inside the hours you set. Both are on the same platform (reported by our team), and the call a rule starts is added on top for your build.",
  },

  // Plan §5.5.7: seven roles and the AI receptionist's limited role
  roles: [
    { role: "Owner", login: "The staff app", sees: ["Everything", "Money", "Reports", "Automations", "The AI log"] },
    { role: "Dentist", login: "The staff app", sees: ["Their day", "Charts and notes", "Plans and prescriptions", "Images and lab work", "Their share"] },
    { role: "Visiting dentist", login: "The staff app", sees: ["Only their days", "Only their patients", "Their share"] },
    {
      role: "Front desk",
      login: "The staff app",
      sees: ["Calendar", "Patients", "Follow-ups", "Messages", "Billing and collections", "No profit and loss"],
    },
    {
      role: "Accounts",
      login: "The staff app",
      sees: ["Billing", "Still to receive", "Expenses", "Cash and bank", "Dentists' shares", "Tax summaries"],
    },
    { role: "Assistant", login: "The staff app", sees: ["Stock", "Sterilisation", "Lab status", "Check-in"] },
    {
      role: "Patient or parent",
      login: "The patient app",
      sees: ["Their family's visits", "Prescriptions", "Bills", "Appointments", "Documents"],
    },
    {
      role: "Odanta Voice",
      login: "A limited system role",
      sees: ["Free slots", "Booking and confirming", "Balances, after an identity check", "Messages", "Follow-ups", "Never clinical notes"],
      addOn: true,
    },
  ],

  // Plan §4.2: the viewer's ten screens, in order (src/components/proposals/dental); captions match what each screen draws
  screens: [
    {
      id: "clinic-dashboard",
      role: "Owner",
      title: "Clinic dashboard",
      caption: "Today at a glance: every chair, every visit, the day's collections, money still to collect, alerts, and one list of follow-ups to act on.",
    },
    {
      id: "ask-odanta",
      role: "Owner",
      title: "Ask Odanta",
      caption: "Ask in plain words and get answers from your own records, with what it looked up. It books, moves or reminds only after you confirm.",
      addOn: true,
    },
    {
      id: "calendar",
      role: "Front desk",
      title: "Calendar",
      caption: "The day by chair or by dentist, the week and the month, coloured by treatment. Drag a visit to move it.",
    },
    {
      id: "odanta-voice",
      role: "Front desk",
      title: "AI receptionist",
      caption: "It answers and makes calls: books, confirms and moves visits, follows up on recalls and balances. It says it is an AI and hands over to your team.",
      addOn: true,
      // Plan §4.3 screen 4: Xale's AI telecaller in xale.in's words (AG-P14 with AG-P15), "built by the team behind Marketlube"
      proof: `Xale CRM is built by the team behind Marketlube. ${XALE_TELECALLER}`,
    },
    {
      id: "automations",
      role: "Front desk",
      title: "Automations",
      caption: "Every reminder and follow-up is a rule: when it runs, who it reaches by WhatsApp, SMS, email or an AI call, and a log of what happened. AI call steps need Odanta Voice.",
    },
    {
      id: "patient-chart",
      role: "Dentist",
      title: "Patient and tooth chart",
      caption: "Each patient's alerts, family, visits and bills beside the tooth chart: chart every tooth and surface, plan the treatment and send the estimate.",
    },
    {
      id: "bills",
      role: "Accounts and stock",
      title: "Bills and money owed",
      caption: "Bills with advances and part payments, what is still to collect and how old it is, and the advances you hold.",
    },
    {
      id: "accounts",
      role: "Accounts and stock",
      title: "Accounts",
      caption: "Revenue billed and collected, expenses by category, monthly profit and each visiting dentist's share.",
    },
    {
      id: "stock",
      role: "Accounts and stock",
      title: "Stock",
      caption: "Medicines and materials with batches and expiry dates, low-stock alerts and purchase orders.",
    },
    {
      id: "patient-app",
      role: "Patient or family",
      title: "Patient app",
      caption: "Patients log in with their phone number to see visits, prescriptions, bills and documents, and to book a visit.",
    },
  ],
  screensNote: "The screens show Odanta's core build with the AI add-ons, on a made-up clinic in Kakkanad, Kochi, in rupees. Screens 2 and 4 are add-ons.",

  // Plan §5.5.9: the sample clinic's Monday (data.ts, plan §4.1); the 3:00 pm row's INR 1,200 is a sample patient's
  // balance, not our price
  dayNote: "An example day at the made-up clinic in our screens, with the AI add-ons switched on.",
  day: [
    { time: "8:45 am", what: "The owner opens the dashboard: 34 visits today, 43 follow-ups, 3 batches expiring within 30 days." },
    {
      time: "9:00 am",
      what: "24 of tomorrow's 28 visits get a WhatsApp asking to confirm (at 10:00 am the AI receptionist calls the 4 patients who prefer calls); 19 have confirmed by 11:40.",
    },
    { time: "9:20 am", what: "Odanta Voice returns a missed call and books a check-up for Wednesday." },
    { time: "10:00 am", what: "It calls a patient after her Saturday extraction: no pain, no bleeding, marked fine." },
    { time: "10:12 am", what: "A caller with wisdom tooth pain asks for help: the call goes straight to the front desk, with the AI's summary." },
    { time: "11:38 am", what: "A new caller books a cleaning for 4:30 pm by phone; the visit appears in Chair 3 with an “AI” tag." },
    { time: "1:00 pm", what: "The AI receptionist calls the patient whose 5:00 pm root canal isn't confirmed yet." },
    { time: "3:00 pm", what: "A balance of INR 1,200, 15 days old: a payment link went on WhatsApp; now an AI call." },
    { time: "7:00 pm", what: "The front desk closes the day: cash counted, collections by UPI, cash and card." },
    { time: "8:30 pm", what: "The owner gets the day's summary on WhatsApp: collected, still to collect, tomorrow's visits, open follow-ups." },
  ],

  // Plan §5.5.10 and §3.3: 26 areas from the 31 modules; the feature ids sit in the comments, never on the page. Three
  // rows link the module block that carries the buyer's words (`anchor`, SEO release 1)
  coverage: {
    title: "Every area of a dental clinic",
    lead: "What Odanta covers, and what the core build includes.",
    counts: { core: 199, addOn: 33, later: 48, rule: 2, total: 282 },
    rows: [
      // DB-01 to 07, DB-10
      {
        area: "Dashboard",
        core: "Visits by chair and status, money cards, today's follow-ups, alerts, a home screen for each role, the owner's evening summary on WhatsApp",
        addOn: "The Odanta Voice card; the branch switch (branches)",
      },
      // FD-01 to 19
      {
        area: "Calendar and front desk",
        anchor: "appointments",
        core: "Day, week and month; chairs and dentists; visiting days; drag to move; walk-ins and tokens; confirmations; a waitlist and freed slots; treatment not yet booked; every sitting booked at once; recalls; repeat visits; booking requests from the app and a booking link",
        addOn: "Booking by WhatsApp (WhatsApp booking assistant)",
        later: "Rooms and machines as resources; video consultations",
      },
      // PT-01 to 13, PT-15 to 20
      {
        area: "Patients",
        core: "Fast add, file numbers, medical history, alerts, families, documents, photos, consents signed on a tablet, merging records, tags, children with guardians, forms before the visit, import",
        addOn: "Gulf insurance details (e-claims, quoted)",
        later: "Referral letters",
      },
      // CH-01 to 06; PE-01, PE-03
      {
        area: "Chart and gums",
        core: "FDI, Universal or Palmer numbers; surfaces; layers with a date slider; each tooth's history; the six-point gum chart and screening scores",
        later: "Voice charting; two gum exams side by side; voice gum charting",
      },
      // NT-01, NT-02, NT-04
      {
        area: "Notes",
        core: "Templates, signing, dated additions",
        addOn: "Voice-to-note drafts (voice notes); claim codes for insurers (e-claims, quoted)",
        later: "Vitals; a form builder",
      },
      // TP-01 to 07; PC-01 to 03, PC-05
      {
        area: "Plans and procedures",
        core: "Phases and sittings, options side by side, estimates accepted with a one-time code, advances and a plan ledger, progress and acceptance; the procedure list with fees, time, materials and each dentist's share; the fee list to display in Malayalam and English",
        addOn: "Gulf pre-approval (e-claims, quoted)",
        later: "Warranty periods",
      },
      // RX-01 to 06, RX-08
      {
        area: "Prescriptions and certificates",
        core: "Medicines, dose patterns, ready sets, a check against the allergies on record, instructions in two languages, dispensing from stock, the letterhead PDF with the registration number; medical certificates with their register",
        later: "National e-prescription links",
      },
      // IM-01, IM-02; the standing rule: no AI reading of X-rays
      {
        area: "X-rays and images",
        core: "Files by tooth and visit, and a viewer",
        later: "3D CBCT viewing, sensor bridges, sharing by link. Never: AI reading of X-rays (a standing rule)",
      },
      // LB-01 to 03, LB-05
      { area: "Lab work", core: "Orders, status, lab bills and margins, “work is back” messages", later: "Lab updates by link" },
      // OR-03
      {
        area: "Braces and aligners",
        core: "The braces fee as a payment plan, braces run as a treatment plan",
        later: "Braces cases, aligner tracking, progress photos",
      },
      // IP-01 to 04
      { area: "Implants", core: "Records by brand and lot, lot search, stages, stock by lot" },
      // SZ-01, SZ-02
      {
        area: "Sterilisation",
        core: "The steriliser log for each cycle, weekly spore tests",
        later: "Batch labels to patients, checklists, waste and equipment logs, vaccination records",
      },
      // BL-01 to 08, BL-10 to 12, BL-16 to 19
      {
        area: "Billing",
        anchor: "dental-billing",
        core: "Bills, part payments, advances, still to receive by age, payment plans, receipts, refunds, tax per country, day close, write-offs, statements, a UPI QR on every bill, no charge above the displayed fee without a reason",
        addOn: "Pay links and gateways (online payments); Gulf claims (e-claims, quoted)",
        later: "Memberships; company billing",
      },
      // AC-01 to 08, AC-10, AC-11
      {
        area: "Accounts",
        core: "Revenue, expenses, still to receive, cash and bank, profit and loss, bills to pay, visiting dentists' shares, tax summaries, day lock",
        later: "Tally export; targets",
      },
      // IN-01 to 07, IN-10 to 12
      {
        area: "Stock",
        anchor: "dental-inventory",
        core: "Batches and expiry, low stock, purchase orders, kits per procedure, medicines sold with tax, implant stock, stock value",
        addOn: "Stock per branch (branches)",
        later: "Barcode scanning",
      },
      // CM-01 to 03, CM-05, CM-06
      {
        area: "Messages",
        core: "WhatsApp on the official API, SMS with DLT, email, templates in English and Malayalam, opt-outs",
        addOn: "Click to call and call recordings (with Odanta Voice)",
        later: "One shared inbox; broadcasts; internal notes",
      },
      // AU-01 to 07; FU-01 to 06
      {
        area: "Automations and follow-ups",
        core: "Rules, the run log, 27 starter rules, test mode, an approval step, escalation; the follow-up queue, the widget, one-tap actions, the team view",
        addOn: "Rules drafted from a sentence (Ask Odanta); AI call steps (Odanta Voice)",
      },
      // AI-05 in the core; the standing rule: no clinical finding by AI
      {
        area: "AI",
        core: "Smart recall lists",
        addOn: "Ask Odanta; Odanta Voice; the WhatsApp booking assistant; voice notes; the owner's briefing; the AI log",
        later: "Reply drafts and translation; reading bills and cards; review replies. Never: a clinical finding by AI (a standing rule)",
      },
      // PP-01 to 09, PP-11 to 13
      {
        area: "Patient app",
        core: "Login with a code, a family switch, appointments, visits, prescriptions, bills, estimates, forms, documents, care instructions, English and Malayalam, installs from the browser",
        addOn: "Store apps; Arabic",
        later: "The aligner tray tracker",
      },
      // OB-01 to 03
      {
        area: "Online booking",
        core: "A booking page, real free times, a code check for new patients",
        addOn: "Booking by WhatsApp; deposits (online payments)",
      },
      // MB-01 to 04 are the add-on
      { area: "Branches", core: "One branch, any number of chairs and dentists", addOn: "Each further branch", later: "Stock transfers" },
      // HR-01, HR-03, HR-05
      { area: "Staff", core: "Records and licences, the roster, licence reminders", later: "Attendance, payroll, tasks, training" },
      // RP-01 to 13
      {
        area: "Reports",
        core: "All 13: daily, revenue, chair use, missed visits, recalls, acceptance, still to receive, sources, age groups, stock losses, lab turnaround, automations, exports",
      },
      // MK-01, MK-03, MK-05, MK-06
      {
        area: "Marketing",
        core: "Enquiries with their source, a feedback request to every patient, birthday wishes (off by default), win-back messages to patients who opted in",
        later: "Campaigns, referrals, link tracking",
      },
      // SE-01 to 07, SE-09, SE-10, SE-12; SG-01 to 05, SG-07
      {
        area: "Security and settings",
        core: "Roles, an audit trail, two-step login, encryption and daily backups of data and files, consent records, export, hosting in the right country, retention rules, phone numbers hidden by role, a complaints register with a 7-day clock; the clinic profile, fees, taxes, templates, hours, number series, and the clinic's own licences with reminders",
        addOn: "The AI log (with any AI add-on); Arabic staff screens (Arabic)",
        later: "Emergency access to locked records",
      },
      // CP-01; DH-01 to 03, DH-05, DH-06 (the Saudi citizen VAT rule and Kuwait's Arabic invoices left out: checks.md §4)
      {
        area: "Country packs and running it",
        core: "India: GST lines, UPI, DLT SMS, WhatsApp; the web and phone app, hosting by country, moving in from Excel or the old software, uptime checks, daily backups",
        addOn: "Quoted: the UAE, Dubai (NABIDH), Abu Dhabi (Malaffi with ADHICS), northern emirates (Riayati), Saudi Arabia (ZATCA e-invoicing, Saudi hosting), Kuwait (bills in three-decimal dinars; KNET comes with online payments) and Qatar packs, and Gulf claims (e-claims)",
        later: "ABDM in India; device bridges; accounting exports; an API; offline mode",
      },
    ],
  },

  // Plan §5.5.11; facts and sources in the build manifest §9 (rules.md §0 to §9 and §11, read 9 to 11 Oct 2026). Each row
  // links its guide only while that post is public (the template checks). "Where the data lives" (the founder, 13 Oct
  // 2026): on the Xale platform, or inside the country once that is arranged for a build. No cell names a city or a
  // data centre, because we have set up no hosting inside a country yet
  markets: {
    title: "What changes by country",
    // SEO release 1 (plan 4.1.1 I): where we are, that no customer in these countries runs it, and whose reading this is
    lead: "We are in Calicut, Kerala, with no office in the Gulf. No customer in any of these countries runs Odanta yet. This is our reading of each country's rules in October 2026, not legal or tax advice. Your adviser and accountant confirm them before go-live.",
    rows: [
      {
        country: "India",
        currency: "INR",
        // CBIC schedule, 19 May 2017 (primary); 18% on our fee (ours)
        bill: "Treatment is GST-exempt; cosmetic lines as your accountant sets them; our fee carries 18% GST",
        // Dentists' code of ethics, 2014 (primary); Kerala's Act, s. 39 (our post; the Act's text to verify)
        records: "Records kept at least 3 years, copies within 72 hours; Kerala: the fee list in Malayalam and English",
        data: "On the Xale platform; its location in writing on request",
        // TRAI's Third Amendment, 18 Sep 2026 (ai-agents facts.md §1.3)
        ai: "The assistant and incoming calls at launch; outgoing calls once you have declared automated calling to your telecom provider (TRAI's rule, from mid-November 2026 at the earliest)",
        post: POSTS.kerala,
      },
      {
        country: "UAE",
        currency: "AED",
        // Cabinet Decision 52 of 2017 (primary); Federal Law No. 2 of 2019, Arts. 13, 20, 21 (primary)
        bill: "0% VAT for treatment, 5% for cosmetic work",
        records: "Dubai: NABIDH; Abu Dhabi: Malaffi; northern emirates: Riayati (in the UAE packs, quoted); records kept 25 years; Emirates ID in every file",
        data: "Inside the UAE, with backups and call recordings: arranged for your build and confirmed in your quote",
        ai: "Only on voice and model services hosted in the UAE",
        post: POSTS.uae,
      },
      {
        country: "Saudi Arabia",
        currency: "SAR",
        // ZATCA's Wave 25 news, 24 Jul 2026 (read 9 Oct 2026; prices.ts SAR_EINVOICE_NOTE); the citizen rule dropped (its
        // guideline returns 404: checks.md §4)
        bill: "15% VAT; Fatoora e-invoicing by 1 February 2027 for Wave 25",
        records: "NPHIES claims (quoted)",
        data: "Inside the Kingdom, arranged for your build and confirmed in your quote",
        ai: "Off until your adviser confirms",
        post: POSTS.rules,
      },
      {
        country: "Qatar",
        currency: "QAR",
        // PwC, 17 Sep 2026; DLA Piper on the PDPPL, Art. 16 (secondary)
        bill: "No VAT",
        records: "A permit before processing health data",
        data: "Inside Qatar, arranged for your build and confirmed in your quote",
        ai: "Off until your adviser confirms",
        post: POSTS.qatar,
      },
      {
        country: "Kuwait",
        currency: "KWD",
        // No VAT: PwC's Kuwait tax summary (last reviewed 22 Jul 2026, read by lane D 11 Oct 2026: the GCC framework "under
        // discussion in the Parliament while the draft Law is under preparation"; secondary; rules.md §5 had it [search
        // only]); Law No. 70 of 2020 (Chambers 2026, secondary); KNET gateways (facts-SD); ISO 4217, 17 Sep 2026 (primary)
        bill: "No VAT; bills in three decimals; KNET for online payments",
        records: "Written consent before sharing patient information",
        data: "On the Xale platform with your agreement, or inside Kuwait, arranged for your build",
        ai: "Off until your adviser confirms",
        post: POSTS.kuwait,
      },
      {
        country: "Oman",
        currency: "OMR",
        // Lane D re-read both on 11 Oct 2026 (the decrees' Arabic text on qanoon.om, a legal database): the VAT Law, Royal
        // Decree 121/2020, Art. 47 exempts "healthcare services and related goods and services"; the Personal Data
        // Protection Law, Royal Decree 6/2022, Art. 5 bars processing health data "except after obtaining a permit from
        // the Ministry". rules.md §6 had both as [search only] (CMS, 11 Feb 2026, secondary). ISO 4217 (primary)
        bill: "Healthcare is exempt from VAT; bills in three decimals",
        records: "A permit before processing health data",
        data: "On the Xale platform, with your agreement",
        ai: "Off until your adviser confirms",
        post: POSTS.rules,
      },
      {
        country: "Bahrain",
        currency: "BHD",
        // NBR's healthcare VAT guide v1.2, 31 Mar 2026; Law No. 30 of 2018, Arts. 12, 13 (primary). The data cell names no
        // host's region since 13 Oct 2026 (it said which one we would not use): where the data lives is agreed first
        bill: "0% VAT for treatment, 10% for whitening; bills in three decimals",
        records: "Sending data abroad needs a listed country, the authority's approval or the patient's consent",
        data: "Agreed with you before the build",
        ai: "Off until your adviser confirms",
        post: POSTS.rules,
      },
    ],
    note: "In the Gulf, your price is Core plus your country's pack, quoted: in the UAE, hosting inside the UAE, and NABIDH in Dubai or Malaffi with ADHICS in Abu Dhabi; in Saudi Arabia, ZATCA e-invoicing and hosting in the Kingdom.",
  },

  // Plan §5.5.12 (rules.md §9 and §12 for the hosting card's sentence on UAE law). The hosting card since 13 Oct 2026:
  // the host by name with its label, xale.in's words on the workspace and on Xale's team, then the law and our promise
  tech: [
    {
      title: "A phone app, no app store needed",
      body: "Odanta installs from the browser. On Android, open the link in Chrome, tap the menu, then Install. On iPhone, open it in Safari, tap Share, then Add to Home Screen.",
    },
    {
      title: "A desktop web app for the front desk and the chair",
      body: "The front desk works in any browser; dentists chart on a desktop or a tablet at the chair. One system, one set of data.",
    },
    {
      title: "Hosted in your country where the law asks",
      body: "Odanta runs on the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team). Your workspace is kept apart from every other, and Xale's team helps inside your workspace when you ask for onboarding or support, as xale.in describes it. UAE law does not allow health data from care given in the UAE to be stored or processed abroad except in a few narrow cases. So where your country's law asks, hosting inside your country, with backups and call recordings there too, is arranged for your build and confirmed in your quote, in writing, before you sign. We have set up none yet.",
    },
    {
      title: "Daily backups of your data and your files",
      body: "Your records and the files you upload (X-rays, PDFs) are backed up every day, and we test a restore.",
    },
    {
      title: "Safe logins and a full record of changes",
      body: "Two-step login, a login for each person, roles that decide what each person sees, and a record of who opened or changed what. A change to a clinical note keeps the original and asks for a reason.",
    },
    {
      title: "Your data is always yours",
      body: "Everything in Odanta is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your clinic's name.",
    },
  ],

  // Plan §5.5.13
  customise: {
    title: "Anything and everything can be customised",
    body: "Every part of Odanta can be changed to fit the way your clinic works. Tell us how you work today, and we build Odanta around it.",
    points: [
      "Screens and fields: add, remove or rename any of them",
      "Your price list, tax settings and bill numbers",
      "The reminder rules and message templates",
      "Roles: who sees what, and who can change it",
      "Reports with the numbers you need",
      "Your clinic's name and logo on the patient app, messages and calls; Odanta stays a small “Runs on Odanta” line in the staff app, which you can remove",
      "Arabic screens and documents as an extra; the patient app and messages already come in English and Malayalam",
    ],
  },

  // Plan §5.5.14; the other three designs since SEO release 1 (plan 4.1.6: this page linked only SafarDesk)
  otherSoftware: {
    title: "We can build other software too",
    body: "Based on your needs, we can build other software for your clinic or group: a website with online booking, a CRM for enquiries, an app, HR and payroll, or an ERP for a hospital group.",
    links: [
      { label: "Custom software", href: "/services/custom-software-development" },
      { label: "CRM development", href: "/services/crm-development" },
      { label: "ERP development", href: "/services/erp-development" },
      { label: "App development", href: "/services/app-development" },
      { label: "AI automation", href: "/services/ai-automation" },
      { label: "Tailora, our proposal for pet care businesses", href: "/proposals/pet-care-management-software" },
      { label: "Lintora, our proposal for construction companies", href: "/proposals/construction-erp-software" },
      { label: "SafarDesk, our proposal for a school transport company in Kuwait", href: "/proposals/school-transport-management-system-kuwait" },
    ],
  },

  // Plan §5.5.15: each `what` is SafarDesk's card word for word (`reused`, marked by the template); Xale's AI lines
  // follow in `more`, in xale.in's words (AG-P1, P6, P14 with P15, P20)
  work: [
    {
      name: "Xale CRM",
      label: "Built by the team behind Marketlube",
      what: "Xale is a CRM for study abroad consultancies and academies, made by Xale Private Limited in Kozhikode. It runs as a web app and an Android app. Each staff role has its own follow-ups. Access is set by stage, branch and field. Students follow their applications in a portal, and every number in a report opens the leads behind it.",
      reused: true,
      more: `${XALE_AI} Each answer shows what it looked up and the filters it used, so a number can be checked. ${XALE_TELECALLER} Xale's customers use Xale AI every day, by text or by voice (reported by our team).`,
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
    {
      name: "ZAJEL",
      label: "A customs portal, an app and a new website for a Dubai courier",
      what: "ZAJEL is a courier in Dubai. We designed the portal its clients use for customs documents with Dubai Customs, and supported its development. We designed the ZAJEL app, where people book a delivery, track it and follow the rider live on a map, and supported its build. We also designed and built its new website.",
      reused: true,
      image: {
        src: "/case-studies/zajel/zajel-customs-portal-login.webp",
        alt: "Sign-in screen of ZAJEL's Dubai Customs Portal: the ZAJEL logo in collaboration with Dubai Customs, username and password fields, a Login button and a Register now link, beside an illustration of a ZAJEL counter and the line One Portal for All Customs Documents",
        width: 1600,
        height: 900,
      },
      href: "/case-studies/zajel",
    },
  ],

  // Plan §5.5.16 (C6); the add-ons' times as prices.ts words them
  timeline: [
    { when: "Within 7 to 10 days", what: "The first draft, on your price list, chairs and dentists, for you to try." },
    {
      when: "Weeks 2 to 4",
      what: "Odanta Core in full: the phone app, the desktop web app, every role; your WhatsApp and SMS templates sent for approval (Meta, and DLT in India).",
    },
    { when: "Week 5", what: "Testing with your team; your patients, appointments and balances imported." },
    { when: "By week 6", what: "Go-live, and a walkthrough, role by role." },
    {
      when: "Then",
      what: `Add-ons on their own timelines: Ask Odanta ${takes("ai-assistant")}; Odanta Voice ${takes("ai-voice")}; Arabic ${takes("dental-arabic")}; NABIDH, Malaffi, NPHIES and e-invoicing on the authority's onboarding timeline.`,
    },
  ],

  // Plan §5.5.17 and §6.2: the template prints every figure from these ids, and computes the ladder and the call set
  prices: {
    core: "dental-core",
    rows: ["dental-branch", "dental-care"],
    ladder: [
      { label: "Core", ids: ["dental-core"] },
      { label: "with Ask Odanta", ids: ["dental-core", "ai-assistant"] },
      { label: "with Odanta Voice's first flow", ids: ["dental-core", "ai-assistant", "ai-voice"] },
      {
        label: "with all five call flows",
        ids: ["dental-core", "ai-assistant", "ai-voice", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow"],
      },
    ],
    callSet: {
      label: "Odanta Voice with all five dental flows (incoming calls, confirmations, next sittings and recalls, balances, after-surgery check-ins)",
      ids: ["ai-voice", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow", "dental-voice-flow"],
    },
    // the second sentence is the founder's two ways to pay (12 Oct 2026): a product's subscription is quoted, so no figure
    why: "The platform, the design and the scope are ready, so you pay for setting Odanta up around your clinic. One fee as priced here, or as a subscription, quoted on request.",
    includes: { text: "Odanta Core includes every core area in the coverage table, for one branch.", link: { label: "the coverage table", href: "#coverage" } },
    gulfPack:
      "In the Gulf, your country's pack is quoted on top: hosting in your country where the law asks, and the exchange or e-invoicing your licence needs (NABIDH in Dubai, Malaffi in Abu Dhabi, ZATCA in Saudi Arabia).",
    gulfCare: "once a shared deployment runs in your country; quoted until then",
    payment: "Payment: 50% advance to start, and 50% on completion and testing approval.",
  },

  // Plan §6.3: the priced add-ons in order (their "from" figures and timelines print from prices.ts), then the quoted ones
  extras: [
    {
      name: "Ask Odanta, the AI assistant",
      detail: "Answers from your own records, shows what it looked up, acts after you confirm; drafts rules from a sentence; the owner's briefing; English or Malayalam",
      price: "ai-assistant",
      note: "UAE clinics: only on a model route that keeps processing in the UAE, confirmed first. Elsewhere in the Gulf: after your adviser confirms where patient data may be processed.",
    },
    {
      name: "Odanta Voice, the AI receptionist: first call flow",
      detail: "One call flow in one language (English or Malayalam), on your existing telephony, then a 30-day pilot; the default first flow is incoming reception",
      price: "ai-voice",
      note: "In the UAE, AI calls run only on a voice service hosted in the UAE. Elsewhere in the Gulf, they start only after your telecom provider and adviser confirm. An Arabic voice would be our first: it is added for your build and tested on your own calls first.",
    },
    {
      name: "Each further call flow",
      detail: "Confirmations, next sittings and recalls, balances due, after-surgery check-ins: one flow each, which with incoming reception makes the five dental flows. Missed-call returns can be a sixth, at the same price",
      price: "dental-voice-flow",
      note: "Outgoing calls go only to your own patients about their own visits and bills, inside your hours. Never offers by AI call.",
    },
    {
      name: "WhatsApp booking assistant",
      detail: "On the official API: books, moves and confirms visits, answers your approved questions, hands over to a person",
      price: "ai-whatsapp",
      note: "Meta's WhatsApp terms (section 4.7, updated 23 September 2026) allow a clinic's own assistant, but not general-purpose AI bots.",
    },
    {
      name: "Voice notes",
      detail: "The dentist speaks; AI drafts the note into the procedure's template; nothing is saved until the dentist signs",
      price: "ai-step",
      note: "English first; Malayalam after tests on your own recordings.",
    },
    {
      name: "Arabic for staff and patients",
      detail: "Right-to-left staff screens and the patient app; Arabic and English prescriptions, bills, receipts and consent forms; written with a native Arabic writer",
      price: "dental-arabic",
      note: "Never machine-translated. Dubai consent forms must be in Arabic and English (DHA GU-05, in force from 27 May 2024). No Arabic voice in this price.",
    },
    {
      name: "Online payments, one gateway",
      detail: "Pay links on WhatsApp and in the patient app, deposits on online booking, payments matched to the bill: UPI and cards in India, KNET in Kuwait, cards in the Gulf",
      price: "dental-paylink",
      note: "In Kuwait, KNET runs through a gateway licensed by the Central Bank of Kuwait (Tap Payments, MyFatoorah, UPayments or Hesabe). Gateway fees at cost. Odanta Core already prints a UPI QR on every bill.",
    },
    {
      name: "Patient app in the stores",
      detail: "The same patient app, published in the App Store and Google Play under your clinic's name from your own developer accounts, with notifications",
      price: "dental-apps",
      note: `Store fees at cost. Apple's guideline 4.2.6 rejects template apps that a provider submits for its clients, so the apps go out from your own accounts. It is the same patient app, not a new one: a new app starts from ${fromIn("app", "INR")}.`,
    },
    {
      name: "Insurance e-claims",
      detail: "Claims on one payer platform: eClaimLink in Dubai, Shafafiya in Abu Dhabi or NPHIES in Saudi Arabia",
      note: "Each platform onboards and tests the connection, and we have connected to none yet. The American Dental Association's code licence for Dubai claims is billed at cost.",
      quoted: true,
    },
    {
      name: "Your country's pack",
      detail: "The UAE; Dubai with NABIDH; Abu Dhabi with Malaffi and ADHICS; the northern emirates with Riayati; Saudi Arabia with ZATCA and Saudi hosting; Kuwait; Qatar",
      note: "Each connection is approved for your clinic by the authority, so we set it up with you and their onboarding team, on their timeline.",
      quoted: true,
    },
    {
      name: "Telephony on its own",
      detail: "Click to call from the patient's record through a cloud phone number, with calls logged",
      note: "Odanta Voice includes it; you need this only without Odanta Voice.",
      quoted: true,
    },
    {
      name: "A dedicated server",
      detail: "A server for your clinic alone, in place of the shared platform",
      note: "Also quoted: Abu Dhabi's set-up under ADHICS (hosting in the UAE, keys held by you, and support from inside the UAE or under an exemption from the Department of Health) and hosting inside Kuwait.",
      quoted: true,
    },
  ],

  // Plan §5.5.19 (the care plan with an AI add-on: C7 and §6.4; the .com figure is a third-party cost, SafarDesk's)
  included: [
    "The phone app and the desktop web app",
    "Every core area in the coverage table, for one branch, any number of chairs and dentists",
    "Logins for every role, and the patient app",
    "Your price list, chairs, dentists, roles and message templates, set up",
    "One import of your patients, appointments and balances from Excel or your current software",
    "WhatsApp, SMS and email connected to your clinic's own accounts",
    "The 27 starter rules, switched on with you",
    "Hosting for the first 3 months",
    "Daily backups of your data and files",
    "Testing with your team, and a walkthrough",
  ],
  notIncluded: [
    `Care with hosting from month 4: from ${fromIn("dental-care", "INR")}, or from ${fromIn("care-sw", "INR")} with Ask Odanta or Odanta Voice`,
    "Usage, billed at cost in your clinic's name: WhatsApp, SMS and email fees, call minutes, AI model usage, payment gateway fees",
    "File storage above the allowance in your quote, at cost (X-rays and CBCT scans are large)",
    "A new domain, if you want one: about INR 1,000 to 2,000 a year for a .com",
    "The AI parts and the extras, each priced above; e-claims and the country packs, quoted",
    "New features and changes after approval, quoted before we start",
  ],

  // Plan §5.5.20
  terms: [
    "Payment: 50% advance to start, and 50% on completion and testing approval (each build and each add-on).",
    `Prices reviewed on ${REVIEWED}. Your written quote fixes your price.`,
    "Changes asked for after approval are quoted separately.",
    "Your data and your configuration are yours, exportable any time, in a workspace in your clinic's name. Everything in Odanta is customisable.",
    "From month 4, care covers hosting, daily backups, security updates and fixes. New features are quoted separately.",
    "Usage is billed at cost, in your clinic's name.",
    "The AI parts go live country by country: in India at launch, with the receptionist's outgoing calls once your telecom provider has your declaration of automated calls; in the UAE only on voice and model services hosted in the UAE; elsewhere in the Gulf once your adviser and telecom provider confirm.",
    "Your accountant confirms the tax settings, and your adviser the consent wording and record periods, before go-live. Nothing on this page is legal or tax advice.",
  ],

  // Plan §5.5.21: what a clinic owner asks (no FAQ markup: the answers are about our own offer). Running costs: Meta's
  // rates from 1 Oct 2026 as resellers publish them, and our own estimate of 9 Oct 2026 (ai-agents facts.md §3.2, §5.4);
  // support hours from site.ts ("Mo-Sa 09:30-18:30" IST)
  faqs: [
    {
      q: "Is Odanta a ready product?",
      // The review of 12 Oct 2026: the answer opens as the line under the H1 does (a ready product on the Xale platform,
      // reported by our team), not "Its platform is.", and still says in its second sentence that no one runs it yet
      a: "Yes, as a product on the Xale platform (reported by our team): the platform runs today, and Odanta's own modules are configured and added for your clinic before go-live. No clinic runs it yet. What runs today is Xale's workspaces, roles, automations, reports and AI, as xale.in describes them. Odanta's modules are set up on your chairs, dentists, price list and roles, and go-live is within 6 weeks. You see a first working draft in about 7 to 10 days, and you pay the second half only after your team has tested it and approved it.",
    },
    {
      q: "What does it cost in India and in the Gulf?",
      a: `Odanta Core starts from ${fromIn("dental-core", "INR")} in India. In the Gulf, the starting price is ${orList(gulfParts("dental-core"))}. Prices are before tax and include the first 3 months of hosting. From month 4, care with hosting starts from ${fromIn("dental-care", "INR")}, or from ${fromIn("care-sw", "INR")} with Ask Odanta or Odanta Voice. The AI parts are priced in the extras. Insurance claims and each country's pack are quoted, and a Gulf clinic needs its country's pack: in the UAE, that means hosting inside the UAE, and NABIDH or Malaffi.`,
    },
    {
      q: "Who owns the data and the code?",
      a: "Your data and your configuration are yours, in a workspace in your clinic's name, and you can export your data to Excel at any time. Everything in Odanta is customisable: fields, pipelines, roles, modules, automations and reports. The platform under it is Xale, made by Xale Private Limited.",
    },
    {
      q: "Where is our data kept?",
      // the founder, 13 Oct 2026: where the platform is hosted (our team's report), how a workspace is kept to itself
      // and who at Xale works in it (xale.in/platform's words, read 13 Oct 2026), then each country's rule and our promise
      a: "On the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team); the aim is zero downtime. Your workspace is kept to itself, as xale.in describes it: every read and write carries your workspace's ID, and the database is backed up every hour to off-site storage. In xale.in's words, “Xale's own team operates the platform and its backups, and helps inside your workspace when you ask for onboarding or support.” Where the law keeps patient data in your country, as UAE law does for records, backups and call recordings, hosting there is arranged for your build and confirmed in your quote, in writing, before you sign. In Abu Dhabi, support must also come from inside the UAE or under an exemption from the Department of Health, and we plan that with you before we start. If your contract needs the hosting location in writing, ask and we get it from Xale. This is our reading of each country's rules in October 2026, not legal advice; your adviser confirms it before go-live.",
    },
    {
      q: "Does the AI receptionist say it is an AI? When does a person take over?",
      a: "Yes, at the start of every call. It opens with your clinic's name, says it is the clinic's AI assistant and that the call is recorded. Saying “staff” or pressing 0 reaches a person at any time. It hands the call to your team when the caller asks, when it is unsure, when a caller mentions pain, swelling, bleeding or an injury, raises a complaint or a billing dispute, or speaks a language it isn't set up for. Its outgoing calls go only between 9 am and 6 pm local time; if a patient doesn't answer, it tries at most once a day and twice a week, and it never calls again after a “no”. It makes no offer or marketing calls. You keep your own phone number: calls go to the receptionist only when you choose.",
    },
    {
      q: "Can the AI read X-rays or decide treatment?",
      a: "No. The AI works on your schedule, bills, stock and messages. It does not read X-rays, and it never suggests a finding, a treatment or a medicine: those are your dentists' calls.",
    },
    {
      q: "Can patients see their prescriptions, visits and bills?",
      a: "Yes, in the patient app. Patients log in with their phone number and a one-time code. One login covers the family, and a parent manages a child's record.",
    },
    {
      q: "Does it work in Malayalam and Arabic?",
      a: "The patient app, patient messages and the printed fee list come in English and Malayalam with Odanta Core, and Ask Odanta takes questions in English or Malayalam. A native speaker checks every Malayalam line before it is printed. Arabic screens, prescriptions, invoices and consent forms are an extra, written with a native Arabic writer and never machine-translated. An Arabic voice for Odanta Voice would be our first: it is added for your build and tested on your own calls before it goes live.",
    },
    {
      q: "Are NABIDH, Malaffi, Riayati, NPHIES or ZATCA included?",
      a: "Not in the core. Insurance claims on eClaimLink, Shafafiya or NPHIES, and NABIDH, Malaffi, Riayati or ZATCA with your country's pack, are quoted once the authority's steps are known. Odanta is designed to connect to them. Each connection is approved for your clinic by the authority, so we set it up with you and their onboarding team. We have not yet connected a system to NABIDH, Malaffi or NPHIES, and we plan the authority's testing into the timeline.",
    },
    {
      q: "What do WhatsApp messages and calls cost?",
      a: "They are billed at cost, in your clinic's name. In India, a WhatsApp message costs about INR 0.115 for a reminder and INR 0.8631 for a marketing message, plus GST. In the UAE, about AED 0.0576 and AED 0.2115, plus VAT. These are Meta's rates from 1 October 2026, as resellers publish them, and Meta decides whether each message template counts as a reminder or as marketing. AI calls cost about INR 1.78 to 2.39 a minute in India on our build, by our own estimate of 9 October 2026.",
    },
    {
      q: "Does it work when the internet drops?",
      a: "Odanta is cloud software, so saving needs a connection, and normal mobile data is enough. If your connection drops often, we can scope an offline view of today's list, with changes kept and sent when the connection comes back.",
    },
    {
      q: "Can we move our records from our current software or Excel?",
      a: "Yes. One import from Excel or your current software is part of Odanta Core: your patients, appointments and balances.",
    },
    {
      q: "How long does it take, and what support follows?",
      a: "Odanta goes live within 6 weeks, with a first working draft in about 7 to 10 days. After that, care covers hosting, backups, security updates and fixes. Reach us on WhatsApp, by phone or by email, Monday to Saturday, 9:30 am to 6:30 pm India time (8:00 am to 5:00 pm in the UAE and Oman; 7:00 am to 4:00 pm in Qatar, Kuwait, Saudi Arabia and Bahrain). Sunday is a working day in Kuwait, Qatar, Saudi Arabia, Oman and Bahrain but not one of our support days, so a Gulf quote says how an outage on a Sunday is handled.",
    },
    // SEO release 1 (plan section 6; 4.1.1 M): the one neutral choosing question, which carries the buyer's phrase
    // (tracker row K251) and ranks nobody. Its India facts are this design's own: the bill lines and the fee list
    {
      q: "How do you choose the best dental software for a clinic in India?",
      a: "Start from how your clinic works, not from a list. Check five things with any seller, us included. Bills: the GST lines your accountant sets, a UPI QR, and in Kerala the fee list in Malayalam and English. Dentists: whether a visiting dentist's share is worked out for you. Treatment: sittings, advances and part payments on one ledger. Patients: the languages they read. Money: what five years cost, and whether your data leaves with you. If you run one branch with one to five chairs and simple billing, a monthly plan is the better buy.",
      link: { label: "Who Odanta is the right choice for", href: "#fit" },
    },
    // SEO release 1 (plan 4.1.1 E): one line and a link; the section says it in full
    {
      q: "Why trust a team with no dental client yet?",
      a: "Judge us on the platform Odanta is made on, which runs today, and on what we say is added on top for your build.",
      link: { label: "Who builds it: on the platform already, and added for you", href: "#builder" },
    },
    {
      q: "Can we change things later?",
      a: "Yes. Fixes are part of care. New features, or changes after you approve the plan, are quoted before we start.",
    },
  ],

  // Plan §5.5.22 (the advance: half of Odanta Core's rupee figure, computed)
  nextSteps: [
    "Tell us about your clinic on WhatsApp or by email: chairs, dentists, branches and country.",
    `Approve the written quote and pay the 50% advance (${inrCode(figureIn("dental-core", "INR")! / 2)} for Odanta Core).`,
    "Join a kick-off call: your price list, roles, templates and reminders.",
    "See the first draft within 7 to 10 days.",
  ],

  // SEO release 1 (plan 4.1.1 L): the step before payment, printed as step 2, and the second call to action there.
  // The design only, on a call or at our office (PS20's default)
  walkthrough: {
    step: "See the design on a 20-minute call, or at our office in HiLITE Business Park.",
    cta: { label: "Ask for a walk-through", href: whatsappHref("a 20-minute walk-through of Odanta (the dental clinic software proposal)") },
  },

  pdf: { href: `/proposals/${SLUG}.pdf`, label: "Download the proposal (PDF)" },

  // Plan §5.5.23 (screen only): the four wave A posts by their titles (DN7's since its retitle of 12 Oct 2026), and
  // the other three designs
  related: [
    { label: "Custom software development", href: "/services/custom-software-development" },
    { label: "CRM development", href: "/services/crm-development" },
    { label: "ERP development", href: "/services/erp-development" },
    { label: "AI automation", href: "/services/ai-automation" },
    { label: "App development", href: "/services/app-development" },
    { label: "Pricing", href: "/pricing" },
    { label: "Dental Clinic Software in Kerala: Kochi to Calicut", href: "/blog/dental-clinic-software-kerala" },
    { label: "Dental Software in Dubai and the UAE: What It Must Do", href: "/blog/dental-software-dubai-uae" },
    DECISION_POST,
    { label: "Dental Software Cost in India (2026): Plans and Custom", href: "/blog/dental-software-cost-india" },
    { label: "Tailora, our proposal for pet care businesses", href: "/proposals/pet-care-management-software" },
    { label: "Lintora, our proposal for construction companies", href: "/proposals/construction-erp-software" },
    { label: "SafarDesk, our proposal for a school transport company in Kuwait", href: "/proposals/school-transport-management-system-kuwait" },
    { label: "Xale CRM case study", href: "/case-studies/xale" },
    { label: "ReelsBuddy case study", href: "/case-studies/reelsbuddy" },
    { label: "ZAJEL case study", href: "/case-studies/zajel" },
  ],

  keywords: [
    "dental clinic management software",
    "custom dental clinic software",
    "dental clinic software",
    "dental practice management software",
    "ai receptionist for dental clinics",
  ],
};
