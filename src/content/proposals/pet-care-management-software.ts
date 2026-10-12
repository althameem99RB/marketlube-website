/**
 * Tailora, the pet care business software proposal (11 October 2026): an
 * open proposal, a ready product on the Xale platform (reported by our team;
 * no pet business runs it yet), offered to any vet clinic, grooming salon,
 * boarding and daycare centre or pet shop, priced "from" by
 * src/content/prices.ts ids. Plan: docs/research/pets-2026-10-11/plan.md
 * (the copy, the facts and their sources); the sample day and its sums are
 * the kit's (src/components/proposals/pets/data.ts). The page, its PDF and
 * the tests read this file, so they never disagree. Copy: very easy English,
 * for an owner reading on a phone, written new for this page (the
 * proposal-family lint measures what it shares with Odanta and SafarDesk).
 *
 * Calls made in this copy:
 * - Honesty first: no pet business runs Tailora yet. The page sells the Xale
 *   platform set up for a pet business, with its scope and price, never a
 *   product with users, results or ratings. The screens, the tour and the
 *   day are made-up data.
 * - The name (plan §1, decision W1): the brief's name, Wagly, is taken by pet
 *   software (wagly.in, an App Store pet health record app, a Google Play
 *   daycare app) and a registered US mark for pet boarding and grooming, so
 *   the brief's first fallback, Tailora, is used. No web address is ever
 *   printed for it.
 * - Prices: every figure of ours comes from prices.ts through
 *   src/lib/price.ts (fromIn, marketsLine, figureIn, inrCode); none is typed.
 *   The only typed money is other firms' costs (Meta's message rates, call
 *   minutes), each dated and never after "from", and sample amounts in the
 *   sample day.
 * - Proof: Xale CRM only in xale.in's words (AG-P1, AG-P14 always with
 *   AG-P15; docs/research/ai-agents-2026-10-09/proof.md), ReelsBuddy's ERP in
 *   the words SafarDesk's page publishes (`reused`), and SafarDesk and Odanta
 *   named as our other proposals, never as delivered work.
 * - Care decisions belong to vets: the AI finds, lists, drafts, books and
 *   reminds; it never gives a diagnosis, reads an X-ray or suggests a
 *   medicine or a dose. The vet's own assessment is typed by the vet. Calls
 *   follow Odanta's call rules (rules.md §8): 9 am to 6 pm local time, an
 *   unanswered pet parent at most once a day and twice a week, never again
 *   after a "no", no offer calls by AI.
 * - Countries (rules.md; the build of 11 Oct 2026 saw every source as a
 *   search extract of the official page, and §11 lists what is unverified):
 *   every cell is our reading, not legal or tax advice. GST on grooming,
 *   boarding and goods is left to the accountant (sources disagree); only
 *   the vet treatment exemption is printed. Bahrain and Oman pet rules were
 *   not researched, so their rows say so plainly.
 * - The review of 12 Oct 2026 (rules.md §13 has each source and the day it
 *   was read): three cells that still rested on pages nobody had opened now
 *   say only what was read (Dubai: no line on the clinics' own system;
 *   Qatar and Kuwait: the rules are checked with the buyer before a quote).
 *   The store fees are Apple's and Google's own pages. The five call flows
 *   are named once, the same in the ladder, the call set, the extras and
 *   prices.ts; a grooming reminder is a WhatsApp rule, never an AI call.
 *   Arabic sits in the Add-on column (it is a priced extra: W9), with Saudi
 *   e-invoicing in the Saudi pack, so the counts read 166, 44, 21 and 1.
 *   The cover card and the price block say "Next price review" for the
 *   9 January 2027 date (the shared template's default, "Prices reviewed",
 *   reads as a day that has passed).
 * - SEO release 1 (12 Oct 2026; docs/research/product-seo-pages-2026-10-11/
 *   plan.md 4.1.1 A to M, 4.1.2, 4.1.3 and 4.2): the title, H1 and
 *   description are the plan's exact text (59 and 152 characters), phrase
 *   first and name last. "pet care management software" is printed four
 *   times and no more: the title, the H1, the first paragraph of "In short"
 *   and the H2 over the module blocks. Four module blocks carry the buyer's
 *   words as their H3, each with an anchor the coverage table links
 *   (#veterinary-clinic, #pet-grooming, #boarding-kennel, #pet-shop-billing).
 *   The page is NOT re-aimed at "veterinary": that waits for the Planner run
 *   (plan 4.1.4, PS24); the word is in one H3 and in the FAQ's one choosing
 *   question (the tracker's "best veterinary software in india", K240).
 *   Section D (`fit`): every number is the sample's own (data.ts) or
 *   prices.ts; no vendor is named and no vendor price is printed, because
 *   every pet care vendor fact on file is a search extract. Section E
 *   (`builder`) takes the place of the "Who builds it" paragraph in "In
 *   short" and of the FAQ's long trust answer: Xale and ReelsBuddy's ERP in
 *   their case studies' published words, ReelsBuddy's dashboard counts dated
 *   28 September 2026, never ZAJEL (this page has no ZAJEL card). The two AI
 *   rows are the approved sentences Odanta's page prints too (`reused`).
 *   Nothing that waits on the founder is printed: no line on what protects
 *   the advance (PS15), no price-gap answer (PS19), no Gulf year-one totals
 *   (release 2), and the walk-through shows the design only (PS20).
 * - Xale as the platform (12 Oct 2026; docs/research/xale-platform-2026-10-12/
 *   plan.md 2.2, 2.3 and 4.8, narrative.md 3.6 and section 6, links.md). No
 *   title, H1, description, anchor, price or screen changed. Tailora is a
 *   ready product on the Xale platform, "reported by our team" on its first
 *   use (the line under the H1) and again in section E, the AI proof and the
 *   first question. The platform exists and runs today, as xale.in describes
 *   it; Tailora's own modules are configured and added for each business in
 *   the weeks to go-live; no pet business runs it yet. No sentence says that
 *   only a design exists, and none says a module of Tailora's runs anywhere.
 *   Section E's left column is what the platform already has (xale.in's
 *   words, or the Xale case study's), and its right column is Tailora's own
 *   modules and what a build adds on top; ReelsBuddy's ERP is our team's
 *   other work, never the platform, so it backs two lines on the right.
 *   Ownership (rule 7): no source-code promise; the business's data and
 *   configuration are its own, in a workspace in its name. Two ways to pay:
 *   one sentence under the price, no figure. Links to xale.in: three, one
 *   per target, each in section E's "Check it" line.
 * - Hosting (the founder, 13 Oct 2026): the Xale platform is hosted on Amazon
 *   Web Services (AWS), "reported by our team", in the hosting card, which
 *   names no region and no city and promises no uptime. That a workspace is
 *   kept apart, and that Xale's team comes into it only for support, are
 *   xale.in/platform's words (read 13 Oct 2026). Hosting inside a country is
 *   our promise for a build, never a place that exists today: "arranged for
 *   your build and confirmed in your quote, in writing, before you sign",
 *   and "We have set up none yet". The country table's cells say the same.
 */
import { REVIEW_ON, getPrice, type Currency, type PriceId } from "@/content/prices";
import { figureIn, fromIn, inrCode, marketsLine } from "@/lib/price";
import { whatsappHref } from "@/lib/whatsapp";
import type { Proposal } from "./types";

const SLUG = "pet-care-management-software";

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

/** The next price review day (REVIEW_ON), printed "Next price review" on the cover card, in the price block and in the terms */
const REVIEWED = dayText(REVIEW_ON);

/**
 * The five Tailora Voice call flows, named once (the ladder's last step, the call set, the extras row and the
 * pets-voice-flow scope in prices.ts all say these five). Incoming calls is the first flow (ai-voice); each of the
 * other four is one further flow (pets-voice-flow). A grooming reminder is not one of them: it goes by WhatsApp
 * (rule AR-11), because an AI call that offers a groom is an offer call, which Tailora Voice never makes.
 */
const FURTHER_FLOWS = "visit confirmations, vaccine reminders, boarding pickups, after-surgery checks";
/** What else can be a call flow, at the same price each (both run in the sample screens) */
const MORE_FLOWS = "Unpaid bill calls and missed-call returns can be further flows, at the same price each";

/** How long a priced part takes, as prices.ts words it */
const takes = (id: PriceId): string => getPrice(id).timeline;

/** The tour's scene lines (14 scenes, about 70 seconds): the film's captions now, the lead's voice-over script later */
const TOUR_LINES = [
  "Meet Tailora. Every tail, every visit, every bill.",
  "Vet visits, grooms, boarding and today's money, on one screen.",
  "Tailora Voice answers the phone, books the visit and hands over to your team.",
  "The booking lands in the calendar. Drag to move it.",
  "Every pet in one record: weight, microchip, allergies and vaccines.",
  "The vet writes the notes and the plan. Vaccines due show in one grid.",
  "Grooming moves across the board, and the parent gets each step.",
  "Boarding: who is in which kennel, what they eat, and today's report card.",
  "Bills with deposits and part payments, and a UPI code on every one.",
  "Stock with batches and expiry dates, and a counter for the shop.",
  "Every reminder is a rule you can read, on WhatsApp, SMS, email or an AI call.",
  "Ask Tailora answers from your records and acts only after you confirm.",
  "Pet parents get their own app, in English and Malayalam.",
  "Built for your pet business, by Marketlube.",
];

/** Xale's telecaller in xale.in's words: AG-P14, always with AG-P15 beside it (never one without the other) */
const XALE_TELECALLER =
  "Xale's telecaller is an AI voice agent built into Xale CRM that runs the call in Malayalam or English, as xale.in describes it. Someone on the team opens it on one student and hands the phone over. In xale.in's words, 'It is a call with that person, not a list being dialled.'";

/** Xale AI in xale.in's words (AG-P1) */
const XALE_AI = "Xale AI, the assistant inside Xale CRM, answers by chat or on a live voice call, as xale.in describes it.";

/**
 * Where a buyer can check what section E says, labelled as Odanta's page labels them: the two case studies, and
 * xale.in's own pages on the platform, on its assistant and on its voice agent (links.md, the Products row: three
 * links to xale.in on the page, one per target). The voice agent's page has an address that holds a word this file
 * prints only inside the approved sentences: the test names that one address as the exception, and its label here
 * does not carry the word. Our AI page stays beside it
 */
const CHECK = {
  xale: { label: "Xale case study", href: "/case-studies/xale" },
  reelsbuddy: { label: "ReelsBuddy case study", href: "/case-studies/reelsbuddy" },
  platform: { label: "the Xale platform", href: "https://www.xale.in/platform" },
  // the story's home on our own site (xale-platform plan 4.1 and 9.3: each page that names Xale as its base links it once)
  chapter: { label: "the platform's chapter in the Xale case study", href: "/case-studies/xale#built-on-xale" },
  xaleAi: { label: "xale.in/ai-crm", href: "https://www.xale.in/ai-crm" },
  xaleVoice: { label: "Xale's page on its voice agent", href: "https://www.xale.in/ai-telecaller" },
  aiPage: { label: "AI automation", href: "/services/ai-automation" },
} as const;

/** The posts the country table and the related links name (each linked only while its post is public; the template checks) */
const POSTS = {
  kerala: { label: "Pet Dog Licence in Kerala: Steps on K-SMART", href: "/blog/pet-dog-licence-kerala" },
  dubai: { label: "Pet Registration in Dubai: What Clinics and Boarders Check", href: "/blog/pet-registration-dubai" },
  vaccines: { label: "Dog and Cat Vaccine Reminders in India: A Calendar", href: "/blog/pet-vaccine-reminder-calendar-india" },
  grooming: { label: "Grooming Salon Software Cost in India: A Rupee Breakdown", href: "/blog/pet-grooming-software-cost-india" },
} as const;

export const proposal: Proposal = {
  kind: "open",
  slug: SLUG,
  productName: "Tailora",
  title: "Pet Care Management Software for Vets and Groomers: Tailora",
  metaDescription: `Tailora, pet care software we build to order, from ${fromIn("pets-core", "INR")}: one pet record and one bill across clinic, grooming, boarding and shop. Not in use yet.`,
  h1: "Pet care management software for vet clinics, groomers, boarding and pet shops: Tailora",
  subtitle:
    "Bookings, pet records, vaccines, grooming, boarding stays, bills, stock and a pet parent app, with reminders and an AI assistant and receptionist, for India and the Gulf",
  kicker: "Proposal · Custom pet care business software",
  // The first sentence is the status line, unchanged; the second says what Tailora is, with the label on this first
  // use of the platform claim (the Xale platform release)
  honesty: "No pet business runs Tailora yet. It is a ready product on the Xale platform (reported by our team), set up for your business.",
  preparedFor: "Vet clinics, grooming salons, boarding and daycare centres and pet shops in India and the Gulf",
  preparedBy: "Althameem Ali, co-founder, Marketlube",
  date: "11 October 2026",
  validUntil: REVIEWED,
  // the review day is still to come, so the page says "Next price review" (the template's default label reads as past)
  reviewLabel: "Next price review",
  reviewLine: `Next price review: ${REVIEWED}.`,

  brand: {
    wordmark: "tailora",
    tagline: "Every tail, every visit, every bill.",
    nameStory: "Tailora starts with tail, and it ends close to tailored: one system for the whole pet business, shaped around the way yours runs.",
    logo: {
      mark: `/proposals/${SLUG}/mark.svg`,
      lockup: `/proposals/${SLUG}/logo.svg`,
      lockupOnDark: `/proposals/${SLUG}/lockup-on-dark.svg`,
    },
    colors: { accent: "#FF8A3D", onAccent: "#241C33", ai: "#7CC4FF", onAi: "#241C33", bar: "#241C33", onBar: "#FFF9F2", barCurrent: "#FF8A3D" },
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
    needs: "What pet care management software has to do, and where Tailora does it",
    needsLead: "The jobs a vet clinic, a grooming salon, a boarding centre and a pet shop do every day, and the part of Tailora that does each one.",
    needLabel: "The job",
    faqs: "Questions pet business owners ask",
  },

  cta: {
    start: { label: "Start this project", href: whatsappHref("starting the Tailora project (the pet care software proposal)") },
    contact: { label: "Contact us", href: "/contact?need=build" },
  },

  // The film (the lead records it on the Mac and adds tailoraTour to src/content/films.ts; until then no tour section)
  tour: {
    filmId: "tailora-tour",
    name: "Tailora product tour: pet care management software",
    caption:
      "A short tour of Tailora's sample screens: today's dashboard, a call the AI receptionist answers, the calendar, a pet's record and visit notes, the grooming board, the kennels, a bill, the stock and shop counter, the automations, the AI assistant and the pet parent app, all with made-up data.",
    description:
      "A 70-second tour of Tailora on sample data: dashboard, AI receptionist, calendar, pet records, grooming, boarding, bills, stock, automations and AI assistant.",
    transcript: TOUR_LINES.join(" "),
  },

  atAGlance: [
    { label: "Made for", value: "Vet clinics, grooming salons, boarding and daycare, and pet shops, in India and the Gulf" },
    { label: "Price", value: `From ${marketsLine("pets-core")}` },
    { label: "Go-live", value: "Within 6 weeks; a first working draft in about 7 to 10 days" },
    { label: "Care and hosting", value: `From ${fromIn("pets-care", "INR")}, from month 4` },
    { label: "AI", value: `Assistant from ${fromIn("ai-assistant", "INR")} · receptionist from ${fromIn("ai-voice", "INR")}` },
    { label: "Status", value: "A ready product on the Xale platform. No pet business runs it yet" },
  ],

  summary: [
    "Tailora is pet care management software, one system for the whole business: vet visits and records, vaccines, grooming, boarding and daycare, bills, stock and the shop counter, a pet parent app, and reminders that run as rules. An AI assistant and an AI phone receptionist can be added. It is a ready product on the Xale platform, which runs today. Tailora's own modules are configured and added around your business before go-live, and no pet business runs it yet.",
    `Price: Tailora Core starts at ${fromIn("pets-core", "INR")} for an Indian business, three months of hosting included, and at ${orList(gulfParts("pets-core"))} in the Gulf. A draft you can click through arrives in about 7 to 10 days; the whole build is live inside 6 weeks. After the third month, hosting and care start at ${fromIn("pets-care", "INR")}. Half up front, half after your own staff have tested it.`,
    // "Who builds it" is section E now (`builder`), straight under section D. The hours are site.ts's ("Mo-Sa 09:30-18:30" IST)
    "We are in Calicut, Kerala. Gulf clients work with us online. Support runs Monday to Saturday, 9:30 am to 6:30 pm India time. Pet businesses in Kozhikode, Kochi and across Kerala can meet us.",
  ],

  // The jump row under "At a glance" (plan 4.1.1 F): the same five links on every open proposal
  jump: [
    { label: "Who it is for", id: "fit" },
    { label: "Features", id: "needs" },
    { label: "Screens", id: "screens" },
    { label: "Price", id: "price" },
    { label: "Who builds it", id: "builder" },
  ],

  // Section D (plan 4.1.1 D, 4.2.1). Every number is the sample's own (src/components/proposals/pets/data.ts: VET_TODAY,
  // BOARDING_TODAY, DAYCARE_TODAY, SHIFT, DUE_THIS_WEEK, OPEN_BILLS, SIMBA_BILL; the 32 starter rules) or prices.ts.
  // No vendor is named and no vendor price printed: every pet care vendor fact on file is a search extract (strengths.md
  // 3.3), so there are no dated counts of ours yet either. The decision post (P5) is not written, so `other` has no link
  fit: {
    points: [
      {
        title: "A business with more than one service",
        body: "A clinic that also has a salon, kennels or a shop keeps one record for each pet and sends one bill. On the sample day, 14 vet visits, 9 grooms, 16 boarding pets and 11 daycare dogs sit on the same records, and one sample bill carries a surgery and a cone collar from the shop.",
        screens: ["pet-profile", "money"],
      },
      {
        title: "A clinic with several vets, or a salon with several groomers",
        body: `Tailora Core starts from ${fromIn("pets-core", "INR")} for one branch, however many vets, groomers, rooms and kennels it has. There is no fee per vet and no fee per login. The sample centre, with 10 staff and room for 20 boarding pets, is one branch.`,
        screens: ["today"],
      },
      {
        title: "A salon, kennels or daycare where pets mix",
        body: "Tailora shows any overdue vaccine at booking and at check-in, and every pet's due and overdue doses sit in one grid. In the sample week, 17 vaccines fall due and 6 are overdue. Your own vets decide which vaccines count.",
        screens: ["today", "consultation"],
      },
      {
        title: "A business whose pet parents use WhatsApp, in English or Malayalam",
        body: "Reminders are rules you can read: 32 starter rules, each with a run log, consent, quiet hours and a weekly limit. The pet parent app opens from a WhatsApp link, in English or Malayalam, with no app store needed.",
        screens: ["automations", "parent-app"],
      },
      {
        title: "A business that takes deposits and part payments",
        body: "A boarding stay takes a deposit at booking and the rest at check-out, and a surgery can be paid in parts. Every bill prints a UPI QR with the amount. The sample shows 23 open bills, sorted by how old each one is.",
        screens: ["money"],
      },
    ],
    other: {
      title: "When a monthly plan is the better buy",
      body: [
        "A business with one service, a salon only or a shop only, is well served by one app on a monthly plan. You pay by the month, and you do not pay for the joins between services that Tailora is built around.",
        "Tailora makes sense once a second service shares the same pets and the same bill. We print no other seller's price here, because we have not yet read each one on the seller's own page.",
      ],
    },
  },

  // Section E (plan 4.1.1 E, 4.2.2), as the Xale platform release tells it (xale-platform plan 4.8; narrative 3.6).
  // The lead is the deck's paragraph, then whose software Xale and ReelsBuddy's ERP are, as the consent register words
  // it: Xale "built by the team behind Marketlube", ReelsBuddy "a Marketlube company". Left, "On the platform
  // already": what the Xale platform brings to each part of Tailora, in xale.in's words (the workspace line:
  // xale.in/platform, read 12 Oct 2026; AG-P1; AG-P14 with AG-P15) or the Xale case study's. Odanta's page prints the
  // same sentences, so every row is `reused`. Right, "Set up and added for you": Tailora's own modules, and what a
  // build adds on top of the platform. Nothing there is said to run today. ReelsBuddy's ERP is our team's other work,
  // not the platform (its counts are its dashboard's, read 28 Sep 2026). No ZAJEL line (this page has no ZAJEL card).
  // Nothing on what protects the advance until PS15 is answered
  builder: {
    lead: "Tailora is a ready product on the Xale platform (reported by our team): a pet business's bookings, boarding, grooming, reminders and pet records configured on the same workspaces, roles, automations and AI that run Xale CRM. That is why it goes live within 6 weeks. No pet business runs it yet. It rests on Xale CRM, made by Xale Private Limited and built by the team behind Marketlube. The same team built the ERP that ReelsBuddy, a Marketlube company, runs on.",
    builtBefore: [
      {
        part: "A workspace for your business alone",
        built: "The Xale platform keeps each workspace to itself, with backups and exports, as xale.in describes it.",
        check: [CHECK.platform],
        reused: true,
      },
      { part: "Today's follow-ups, a list for each role", built: "Xale CRM: each staff role has its own follow-ups.", check: [CHECK.xale], reused: true },
      { part: "A login for each role", built: "Xale CRM: five-level access per stage, branch and field.", check: [CHECK.xale], reused: true },
      { part: "Reminders as rules, each with a run log", built: "Xale CRM: 26 automation actions, retried and logged in plain English.", check: [CHECK.xale], reused: true },
      { part: "The pet parent app", built: "Xale CRM: a student portal to follow each application.", check: [CHECK.xale], reused: true },
      { part: "Ask Tailora, the AI assistant (an add-on)", built: XALE_AI, check: [CHECK.xaleAi], reused: true },
      { part: "Tailora Voice, the AI receptionist (an add-on)", built: XALE_TELECALLER, check: [CHECK.xaleVoice, CHECK.aiPage], reused: true },
    ],
    newForYou: [
      "Tailora's own modules, shaped on the platform around your business: visit notes and the vaccine grid, the grooming board, the kennel map, bills, the shop counter and stock by batch. No pet business runs them yet, and none is our client.",
      "The grooming board and the bills: our team built a board and billing like these once, in ReelsBuddy's ERP. Its production board, where every sold video is a card that moves across stages, held 423 cards on 28 September 2026. The invoicing we have built so far runs in India.",
      "Added on top of the platform when your build needs them: a link to a lab machine (quoted for your machine's make and model), Arabic screens and an Arabic voice, and hosting inside the UAE, Saudi Arabia or another Gulf country.",
      "An AI phone call that a rule starts, added on top for Tailora Voice. Xale's telecaller is a call a person starts with one student.",
    ],
    checks: [
      {
        text: "Read the platform's chapter in the Xale case study, then the ReelsBuddy case study. ReelsBuddy's ERP is private: its case study shows screens from the live system with names blurred, and the system itself is not open to visitors.",
        links: [CHECK.chapter, CHECK.reelsbuddy],
      },
      {
        text: "Click through the sample screens on this page. They are samples with made-up data, not a pet business's live system.",
        links: [{ label: "sample screens", href: "#screens" }],
      },
      {
        text: "Ask for a 20-minute walk-through of the design, on a call or at our office, before you pay anything.",
        links: [{ label: "a 20-minute walk-through", href: "#next-steps" }],
      },
      { text: "Pay the second half only after your own staff have tested your system and approved it." },
    ],
  },

  // SEO release 1 (plan 4.1.3): four blocks carry the buyer's search words as their H3 (`heading`), with an anchor the
  // coverage table links and a first line that says the block is part of Tailora Core. `module` stays the short label
  needs: [
    {
      need: "See the whole day at once: vet visits, grooms, boarding and money",
      module: "Today",
      youGet: [
        "Today's vet visits, grooms, check-ins, check-outs and daycare pets, each with its status",
        "How full the kennels are, now and tonight",
        "Collected today, still to collect, and vaccines due this week",
        "Who is on shift, and what is running low",
        "Today's follow-ups: visits to confirm, vaccines and grooms due, unpaid bills and calls, each with one tap",
      ],
    },
    {
      need: "Book by vet, groomer, room or kennel without clashes",
      module: "Calendar",
      youGet: [
        "A day view with a column for each vet, groomer and room; week and month views",
        "A colour for each service, with the service in words",
        "Drag a booking to move it; clashes are stopped",
        "Walk-ins with a token, and one family's pets booked back to back",
        "Repeat bookings: a groom every 6 weeks, daycare three days a week",
      ],
    },
    {
      need: "Keep each pet's record, with the parent and the family",
      module: "Pets and parents",
      youGet: [
        "Species, breed, sex, age, weight chart and microchip number",
        "Allergies and alerts on every screen (bites, anxious with nail trims)",
        "A vaccine and deworming timeline with each due date",
        "Several pets for one parent, and a second person allowed to pick up",
        "Documents, old records and photos, kept by visit",
      ],
    },
    {
      need: "Write visit notes, plans and prescriptions",
      module: "Clinical",
      heading: "Veterinary clinic software: visits, vaccines and prescriptions",
      anchor: "veterinary-clinic",
      partOf: "Part of Tailora Core, however many vets you have.",
      youGet: [
        "Visit notes in four parts (what the parent says, what the vet finds, the vet's assessment, the plan) with vitals",
        "Treatment plans with an estimate the parent approves",
        "Prescriptions on your letterhead with the vet's registration number, sent on WhatsApp",
        "Lab and X-ray files on the visit, surgery and ward notes, consent forms signed on screen",
        "A vaccine and deworming grid: every pet's due and overdue doses in one view",
      ],
    },
    {
      need: "Run the grooming salon",
      module: "Grooming",
      heading: "Pet grooming software: the board from booked to picked up",
      anchor: "pet-grooming",
      partOf: "Part of Tailora Core, however many groomers you have.",
      youGet: [
        "A board from booked to picked up: checked in, bath, dry, style, ready",
        "A groomer for each pet, with each groomer's day",
        "Prices by size and coat, add-ons, and prepaid packages",
        "Before and after photos sent to the parent",
        "Each groomer's commission, worked out every month",
      ],
    },
    {
      need: "Run boarding and daycare",
      module: "Boarding and daycare",
      heading: "Pet boarding and kennel software",
      anchor: "boarding-kennel",
      partOf: "Part of Tailora Core, however many kennels you have.",
      youGet: [
        "A kennel map: who is where, who leaves today, who arrives",
        "Check-in with a vaccine check, belongings and the pickup person",
        "Feeding and medicine times, with who gave what",
        "A daily report card with a photo and notes on WhatsApp",
        "Deposits at booking, the rest at check-out; daycare passes",
      ],
    },
    {
      need: "Bill, collect and know what is left to collect",
      module: "Money",
      youGet: [
        "One bill for the vet visit, the groom, the stay and the shop",
        "Advances, deposits and part payments by UPI, cash or card",
        "A UPI QR with the amount on every bill",
        "Unpaid bills by age, packages and memberships",
        "GST lines, expenses, profit by month, cash and bank, groomer commissions",
      ],
    },
    {
      need: "Keep medicines, vaccines and shop stock right",
      module: "Stock and shop",
      heading: "Pet shop billing and stock",
      anchor: "pet-shop-billing",
      partOf: "Part of Tailora Core. A shop sale goes on the same bill as a visit, a groom or a stay.",
      youGet: [
        "Batches and expiry dates; the oldest batch is used first",
        "A shop counter that adds the sale to the pet's record",
        "Low-stock alerts and purchase orders",
        "A reminder to the parent before the food bag runs out",
      ],
    },
    {
      need: "Send reminders without someone remembering to",
      module: "Automations",
      youGet: [
        "Every reminder is a rule: what starts it, who gets it, the channel, the timing, and a log of each run",
        "32 starter rules: vaccines, deworming, grooming, pickups, unpaid bills, after-surgery checks",
        "WhatsApp, SMS and email in the core; AI calls with Tailora Voice",
        "Consent, quiet hours and a weekly limit on every rule",
      ],
    },
    {
      need: "Let pet parents see their pets and pay",
      module: "Pet parent app",
      youGet: [
        "Login with a phone number and a one-time code",
        "My pets, the vaccine card and the next visits",
        "Book a groom, a stay or a vet visit",
        "Today's boarding photo, bills and payments, messages",
        "English and Malayalam; opens from a link and installs from the browser",
      ],
    },
    {
      need: "Ask the records a question in plain words",
      module: "Ask Tailora",
      youGet: [
        "Answers from your own records, with what it looked up",
        "Books, moves or sends a reminder only after you press Confirm",
        "Every question and action kept in a log",
      ],
      addOn: true,
    },
    {
      need: "Answer the phone and make reminder calls",
      module: "Tailora Voice",
      youGet: [
        "Answers calls: books, moves and confirms visits, grooms and stays",
        "Calls your own pet parents about vaccines due, pickups and after-surgery checks",
        "Says it is an AI, and hands the call to your team when asked or unsure",
      ],
      addOn: true,
    },
  ],

  ai: {
    title: "The AI desk: Ask Tailora, Tailora Voice and Automations",
    lead: "Four parts that share one set of records. Each says when it is an AI, keeps a log, and leaves every decision about a pet's health to your vets.",
    blocks: [
      {
        name: "Ask Tailora",
        sub: "the AI assistant",
        tone: "accent",
        does: [
          "Answers questions from your own records: “Which dogs are due for rabies boosters this month?”, “Who is in boarding tonight?”, “How much is still to collect?”",
          "Shows what it looked up and the filters it used under each answer",
          "Books, moves or sends reminders only after you press Confirm: “Book Bruno for grooming on Saturday at 11”",
          "Keeps to each login's role: a groomer cannot ask about profit",
          "Takes questions in English or Malayalam, typed or spoken",
          "Logs every question and every action for the owner",
        ],
        never: ["Diagnoses, reads X-rays or lab results, or suggests a medicine or a dose", "Acts without a Confirm", "Makes up an answer when the records do not have one"],
        price: `Add-on, from ${fromIn("ai-assistant", "INR")}`,
        priceIds: ["ai-assistant"],
      },
      {
        name: "Tailora Voice",
        sub: "the AI receptionist",
        tone: "ai",
        does: [
          "Answers your calls when you choose (after hours, when the line is busy, or always): books, moves and confirms vet visits, grooms and stays, and answers timings, address and fees from your price list",
          "Calls your own pet parents about vaccines due, boarding pickups, after-surgery checks and unpaid bills, between 9 am and 6 pm",
          "Opens each call with your business's name, then says it is an AI assistant and that the call is recorded",
          "Passes the call to a person if the caller wants one, if it is not sure, or the moment a sick, injured or poisoned pet, a bite or a complaint comes up",
          "Writes a short summary and the next step on the pet's record",
        ],
        never: [
          "Pretends to be a person",
          "Gives advice about a pet's health",
          "Calls someone who said no, or more than once a day and twice a week when no one answers",
          "Makes offer or marketing calls, or offers animals for sale",
        ],
        price: `Add-on, from ${fromIn("ai-voice", "INR")} for the first call flow; each further flow from ${fromIn("pets-voice-flow", "INR")}`,
        priceIds: ["ai-voice", "pets-voice-flow"],
      },
      {
        name: "Automations",
        tone: "plain",
        route: "/automations",
        does: [
          "Every reminder is a rule in four parts: When (what starts it) · If (who it is for) · Send (WhatsApp, SMS, email or an AI call) · At (the timing), with quiet hours and limits",
          // a line the Automations screen's own log holds (data.ts VACCINE_RULE.log: Snowy's reminder, 7 days before the
          // due date). The first example (Bruno, due Mon 2 Nov, "booked for Sat 31 Oct") was no line of the sample: his
          // reminder went on Mon 26 Oct, his booster is not booked yet, and Sat 31 Oct is his groom
          "A run log in plain words (“Rabies booster due Wed 4 Nov for Snowy. WhatsApp sent 9:00 am. Booked by the parent for Tue 3 Nov.”)",
          "32 starter rules, each one on or off",
        ],
        never: ["Messages a parent who has not agreed to that channel", "Lists puppies or kittens for sale on WhatsApp, which WhatsApp's rules do not allow"],
        price: "In Tailora Core (WhatsApp, SMS, email); AI call steps need Tailora Voice",
      },
      {
        name: "Today's follow-ups",
        tone: "plain",
        does: [
          "One list on the dashboard: visits to confirm, vaccines due, grooms due, unpaid bills, calls to make and missed calls to return",
          "A status on each, and one tap: Call, Let AI call, WhatsApp, Book, Pay link, Done",
        ],
        never: ["Hides a follow-up because a rule already ran: a person can always see what is still open"],
        price: "In Tailora Core",
      },
    ],
    // rules.md §8 (Odanta's call rules, reused) and §7 (TRAI and the UAE); the vaccine post explains the reminder costs
    rulesNote: {
      text: "Each country sets its own calling rules. Indian businesses tell their telecom provider about automated calls before Tailora Voice rings anyone (TRAI's rules of 18 September 2026). The UAE fixes the hours for marketing calls and messages, and Tailora Voice never makes those. In the other Gulf countries the AI parts wait for your adviser and phone provider; message reminders by WhatsApp, SMS and email work from the first day.",
      link: POSTS.vaccines,
    },
    // the register's line stays; the platform line beside it is the founder's report, so it carries the label
    proof: ["Built by the team behind Xale CRM.", "On the Xale platform (reported by our team).", XALE_AI, XALE_TELECALLER],
    proofLink: { label: "See our AI work", href: "/services/ai-automation" },
    // the telecaller's sentence is the approved one, word for word; the platform sentence after it does not name it
    gap: "Xale's telecaller is a call a person starts with one student. Tailora Voice's outgoing calls start from your rules, so we only describe them as calls to your own pet parents about their own pets' visits, reminders and bills, inside the hours you set. The two share one platform (reported by our team), and the rule-started call is added on top when you order it.",
  },

  roles: [
    { role: "Owner", login: "The staff app", sees: ["Everything", "Money and profit", "Reports", "Automations", "The AI log"] },
    { role: "Front desk", login: "The staff app", sees: ["Calendar", "Pets and parents", "Follow-ups", "Bills and the shop counter", "No profit and loss"] },
    { role: "Vet", login: "The staff app", sees: ["Their day", "Visit notes and vitals", "Plans, prescriptions and vaccines", "Lab and X-ray files", "No money totals"] },
    { role: "Groomer", login: "The staff app", sees: ["The grooming board", "Their pets for the day", "Before and after photos", "Their own commission"] },
    { role: "Boarding staff", login: "The staff app", sees: ["The kennel map", "Feeding and medicine times", "Report cards", "Check-in and check-out"] },
    { role: "Pet parent", login: "The pet parent app", sees: ["Their pets", "Vaccine cards", "Visits and bookings", "Bills and payments", "Boarding photos"] },
    {
      role: "Tailora Voice",
      login: "A limited system role",
      sees: ["Free slots", "Bookings and confirmations", "Balances, after the caller is checked", "Follow-ups", "Never visit notes"],
      addOn: true,
    },
  ],

  // The viewer's twelve screens, in order (src/components/proposals/pets); captions match what each screen draws
  screens: [
    {
      id: "today",
      role: "Owner",
      title: "Today",
      caption: "Vet visits, grooms, boarding check-ins and check-outs and daycare at a glance, with kennels, money, vaccines due, staff, low stock and today's follow-ups.",
    },
    {
      id: "ask-tailora",
      role: "Owner",
      title: "Ask Tailora",
      caption: "Plain questions answered from your records, with what it looked up. It books or reminds only after you press Confirm.",
      addOn: true,
    },
    {
      id: "money",
      role: "Owner",
      title: "Bills and money",
      caption: "Bills with deposits and part payments, a UPI QR on each, what is still to collect and how old it is, and last month's profit.",
    },
    {
      id: "calendar",
      role: "Front desk",
      title: "Calendar",
      caption: "The day by vet, groomer and room, coloured by service. Drag a booking to move it, or open one to see the pet and the parent.",
    },
    {
      id: "tailora-voice",
      role: "Front desk",
      title: "AI receptionist",
      caption: "It answers and makes calls about visits, vaccines and pickups. It says it is an AI and hands over to your team.",
      addOn: true,
      proof: `Xale CRM is built by the team behind Marketlube. ${XALE_TELECALLER}`,
    },
    {
      id: "automations",
      role: "Front desk",
      title: "Automations",
      caption: "Each reminder is a rule: what starts it, who gets it, the channel and the timing, with a log of every run. AI call steps need Tailora Voice.",
    },
    {
      id: "shop",
      role: "Front desk",
      title: "Stock and shop counter",
      caption: "The shop counter on the front desk tablet, and stock with batches, expiry dates and low-stock alerts.",
    },
    {
      id: "pet-profile",
      role: "Vet",
      title: "Pet record",
      caption: "One pet's record: weight over time, microchip, allergies and alerts, vaccines, visits, documents and the rest of the family.",
    },
    {
      id: "consultation",
      role: "Vet",
      title: "Visit notes and vaccines",
      caption: "Visit notes and vitals typed by the vet, the plan and its estimate, and every pet's vaccines and deworming due in one grid.",
    },
    {
      id: "grooming",
      role: "Groomer",
      title: "Grooming board",
      caption: "Today's grooms from booked to picked up, on the salon tablet. Drag a card to the next step and the parent gets a message.",
    },
    {
      id: "boarding",
      role: "Boarding staff",
      title: "Kennels and stays",
      caption: "Who is in each kennel, who leaves and arrives today, feeding and medicine times, and the report cards sent.",
    },
    {
      id: "parent-app",
      role: "Pet parent",
      title: "Pet parent app",
      caption: "Pet parents see their pets, the vaccine card, today's boarding photo, visits and bills, and book a groom or a stay.",
    },
  ],
  screensNote: "The screens show Tailora's core build with the AI add-ons, on a made-up pet care centre in Kozhikode, in rupees. Screens 2 and 5 are add-ons.",

  // The sample centre's Wednesday (data.ts); the amounts are sample amounts, not our prices
  dayNote: "An example Wednesday at the made-up pet care centre in our screens, with the AI add-ons switched on.",
  day: [
    { time: "8:45 am", what: "The owner opens Today: 14 vet visits and 9 grooms booked, 16 pets staying tonight and 11 dogs in daycare." },
    { time: "9:00 am", what: "The vaccine rule sends its WhatsApp reminders, each 7 days before the due date. 17 vaccines fall due this week, and 9 visits wait to be confirmed." },
    { time: "10:00 am", what: "Tailora Voice calls Simba's parent two days after his surgery: eating well, wound dry. It marks the check-in done." },
    { time: "10:30 am", what: "Boarding staff send 9 report cards, each with a photo and a note." },
    { time: "11:00 am", what: "Coco moves from Checked in to Bath on the grooming board, and her parent gets a message." },
    { time: "11:38 am", what: "A new caller books Bella's first visit for 4:30 pm. She mentions that Bella was sick on a walk, so the call goes straight to the front desk." },
    { time: "1:00 pm", what: "An AI call asks Leo's parent to confirm the 3:00 pm visit." },
    { time: "5:00 pm", what: "Oreo goes home after 9 nights: the deposit comes off his bill and the rest is paid by UPI at the desk." },
    { time: "5:30 pm", what: "Tailora Voice calls 3 parents whose pets go home tomorrow, inside the 9 am to 6 pm call window." },
    { time: "8:30 pm", what: "A WhatsApp lands on the owner's phone: today's takings, unpaid bills, tomorrow's bookings and kennels, and what is still open." },
  ],

  // features.md §3 (16 modules, 232 features), with the branch features moved to the add-on as the price list sells
  // them, and "never a diagnosis by AI" counted as a standing rule (plan §3)
  coverage: {
    title: "Every part of a pet care business",
    lead: "What Tailora covers, and what the core build includes.",
    // features.md §3.17 after the review of 12 Oct 2026: the Arabic templates (AU-12) and the Arabic parent app
    // (APP-15) are the priced Arabic extra (W9), so they count as add-ons, not "later": 42 + 2 and 23 - 2
    counts: { core: 166, addOn: 44, later: 21, rule: 1, total: 232 },
    rows: [
      {
        area: "Today",
        core: "Every service's day with its status, kennel occupancy, money cards, alerts, the follow-ups widget, a home screen for each role, meds and feeds due in the next hour",
        addOn: "The Tailora Voice card; the owner's evening summary on WhatsApp; the branch switch (branches)",
        later: "The week ahead: kennels and grooming slots free",
      },
      {
        area: "Calendar",
        core: "Day, week and month by vet, groomer, room or kennel; drag to move; clash checks; walk-ins and tokens; several pets back to back; a vaccine and a groom in one booking; confirmations; online booking; deposits; repeat bookings; holidays and Gulf weekends",
        addOn: "A waitlist that offers freed slots",
        later: "Grooming van routes, video consults, staff calendar sync",
      },
      {
        area: "Pets and parents",
        core: "Fast add; species, breed, sex, age and photo; weight chart; microchip search; allergies and alerts; vaccine and deworming timelines; families; a second pickup person; one timeline; documents; diet; tags; consent per channel; language; merging; a memorial flag that stops every reminder",
        later: "Pet ID tags with a QR code, insurance details, the local licence number",
      },
      {
        area: "Clinical",
        anchor: "veterinary-clinic",
        core: "Visit notes with templates and vitals; the vet's assessment typed by the vet; plans and estimates the parent approves; charges flow to the bill; prescriptions with an allergy check and dispensing from stock; lab and X-ray files; surgery, anaesthesia and ward sheets; consent forms; the vaccine grid; vaccine certificates; discharge notes in English or Malayalam; referral letters",
        addOn: "Voice notes drafted for the vet to check and sign; a form the parent fills before the visit",
        later: "Video consult notes, pet travel paperwork",
      },
      {
        area: "Grooming",
        anchor: "pet-grooming",
        core: "The board, prices by size and coat, add-ons, packages, before and after photos, groom notes, a vaccine check at booking, groomer commissions and workload, a skin or ear concern sent to the vet in one tap",
        addOn: "A grooming report card",
        later: "Tips, grooming van jobs",
      },
      {
        area: "Boarding and daycare",
        anchor: "boarding-kennel",
        core: "The kennel map, stays, deposits, check-in and check-out, feeding and medicine logs, daily report cards, daycare passes and attendance, kennel moves, kennel cards, extras during a stay, an incident log",
        addOn: "Festival and holiday pricing",
        later: "Live camera links, training sessions",
      },
      {
        area: "Money",
        core: "One bill across services, part and split payments, advances, deposits, refunds, unpaid bills by age, packages, memberships, a UPI QR on every bill, pay links, GST bills, day close, expenses, profit and loss, cash and bank, commissions, discounts with limits",
        addOn: "Gulf VAT bills and three-decimal dinars (country packs); e-invoicing in Saudi Arabia (the Saudi pack, quoted); exports to Tally or Zoho Books",
        later: "Loyalty points, card terminals, e-invoicing in the UAE",
      },
      {
        area: "Stock and shop",
        anchor: "pet-shop-billing",
        core: "Medicines, vaccines, food and accessories; batches and expiry; low stock; purchase orders and suppliers; a barcode counter with a UPI QR; sales on the pet's record; stock counts; food reorder reminders",
        addOn: "Stock taken off for each service (shampoo per groom); transfers between branches",
        later: "A controlled medicines register, online orders from the app",
      },
      {
        area: "Automations",
        core: "The rules list and editor, WhatsApp, SMS, email and app messages, a run log for each rule and pet, 32 starter rules, English and Malayalam templates, guards for consent, quiet hours and limits, test mode, escalation",
        addOn: "AI call steps (Tailora Voice); rules drafted from a sentence (Ask Tailora); Arabic templates (the Arabic extra)",
      },
      {
        area: "AI",
        addOn: "Ask Tailora: answers from your records with what it looked up, actions after a Confirm, a pet's history before a visit, reply drafts, Malayalam, role limits, a log. Tailora Voice: calls in and out, booking, hand-over, reminder and check-in calls, summaries, English and Malayalam",
        core: "None: the core runs on rules",
        later: "Never: a diagnosis or a medicine suggested by AI (a standing rule)",
      },
      {
        area: "Pet parent app",
        core: "English and Malayalam, login with a code, my pets, vaccine cards, bookings, prescriptions and visit notes, bills and UPI, boarding report cards and grooming photos, packages left, chat, record uploads, reminders, installs from the browser",
        addOn: "Medicine refill requests; the app in the stores; the app in Arabic (the Arabic extra)",
        later: "Reordering food",
      },
      {
        area: "Reports",
        core: "Revenue by service and person, unpaid bills by age, vaccines due and missed, kennel occupancy, commissions, no-shows, new and returning pets, stock value and expiry, GST summaries, automation results, prepaid packages not yet used, Excel and PDF",
        addOn: "The Tailora Voice report",
        later: "A report builder",
      },
      {
        area: "Branches",
        core: "One branch of any kind (clinic, salon, boarding, shop or a mix)",
        addOn: "Each further branch: one record for each pet, prices, staff, kennels, stock and bill numbers per branch, the owner's view across branches, a branch in a second country",
      },
      {
        area: "Roles and security",
        core: "Owner, front desk, vet, groomer, boarding staff and accounts; custom roles; an audit log; two-step login for owners",
        later: "Staff attendance",
      },
      {
        area: "Settings",
        core: "Business profile and letterhead, services and prices, tax settings, vaccine and deworming schedules set by your vets, templates, hours and holidays, kennels and rooms, the WhatsApp number, export, backups, import from Excel, consent forms",
        addOn: "Hosting in a Gulf country (country packs)",
      },
    ],
  },

  // rules.md §0 to §6 (seen 11 Oct 2026 as search extracts of official pages, unless the comment says otherwise).
  // "Where the data lives" (the founder, 13 Oct 2026): on the Xale platform, or inside the country once that is
  // arranged for a build. No cell names a city or a data centre: we have set up no hosting inside a country yet
  markets: {
    title: "What changes by country",
    // plan 4.1.1 I, word for word: where we are, that no customer in these countries runs it, and whose reading this is
    lead: "We are in Calicut, Kerala, with no office in the Gulf. No customer in any of these countries runs Tailora yet. This is our reading of each country's rules in October 2026, not legal or tax advice.",
    rows: [
      {
        country: "India",
        currency: "INR",
        // Notification 12/2017-Central Tax (Rate), entry 46 (rules.md §1.5); other rates left to the accountant (sources disagree)
        bill: "Vet treatment is GST-exempt; grooming, boarding, food and accessories carry the rates your accountant sets; our fee carries 18% GST",
        // Pet Shop Rules 2018 and Dog Breeding Rules 2017 (rules.md §1.1, §1.2); Kerala dog licences (rules.md §1.3)
        records: "Pet shops and breeders keep the records the 2018 and 2017 rules ask for; Kerala dog licences need a vet's rabies certificate",
        data: "On the Xale platform; its location in writing on request",
        ai: "The assistant and incoming calls at launch; outgoing AI calls once you have declared automated calling to your telecom provider (TRAI)",
        post: POSTS.kerala,
      },
      {
        country: "UAE",
        currency: "AED",
        // VAT 5% (mof.gov.ae); vets not in the healthcare zero rate (our reading, rules.md §2.4); Local Order 11/2003
        // Arts 67(3), 79 and 80 and the Abu Dhabi notice of 14 Jan 2025 were read 12 Oct 2026 (rules.md §13). The line on
        // clinics entering vaccines in the municipality's system is gone: its page (dm.gov.ae) could not be opened
        bill: "5% VAT, by our reading for vet care too",
        records: "Dubai: pets registered with the municipality, with an approved vaccine card; Abu Dhabi: registration through TAMM",
        data: "Inside the UAE as the safer default, arranged for your build and confirmed in your quote",
        ai: "Assistant and calls on services hosted in the UAE; never marketing calls",
        post: POSTS.dubai,
      },
      {
        country: "Saudi Arabia",
        currency: "SAR",
        // ZATCA (rules.md §3); MEWA licences (rules.md §3)
        bill: "15% VAT; e-invoicing in the Saudi pack (quoted)",
        records: "Vets and clinics licensed by MEWA; microchip and rabies vaccine for travel",
        data: "In the Kingdom, arranged for your build and confirmed in your quote",
        ai: "Waits for your adviser's go-ahead",
      },
      {
        country: "Qatar",
        currency: "QAR",
        // gta.gov.qa investors guide (rules.md §4). The licensing page (hukoomi.gov.qa) refused every read on 12 Oct 2026,
        // so the cell says only that a licensing system exists (the portal's own summary) and that we check the steps
        bill: "No VAT",
        records: "Qatar has a licensing system for cats and dogs: we check its steps with you before we quote",
        data: "In Qatar, arranged for your build and confirmed in your quote",
        ai: "Waits for your adviser's go-ahead",
      },
      {
        country: "Kuwait",
        currency: "KWD",
        // PwC (secondary; no Kuwaiti government page seen: rules.md §5, §11); ISO 4217 three decimals. No official page on
        // pet imports was found on 12 Oct 2026 (e.gov.kw lists no pet service), so the cell names no authority
        bill: "No VAT; bills in three decimals",
        records: "Pet rules not confirmed at an official source yet: we check them with you before we quote",
        data: "On the Xale platform, with your agreement",
        ai: "Waits for your adviser's go-ahead",
      },
      {
        country: "Oman",
        currency: "OMR",
        bill: "Bills in three decimals; VAT as your accountant sets it",
        records: "Pet rules not researched yet: we check them with you before we quote",
        data: "On the Xale platform, with your agreement",
        ai: "Waits for your adviser's go-ahead",
      },
      {
        country: "Bahrain",
        currency: "BHD",
        bill: "Bills in three decimals; VAT as your accountant sets it",
        records: "Pet rules not researched yet: we check them with you before we quote",
        data: "Decided together before the build",
        ai: "Waits for your adviser's go-ahead",
      },
    ],
    note: "A Gulf business pays the core price plus a quoted pack for its country, covering Arabic and English bills, VAT, hosting in the country where needed, and Saudi e-invoicing.",
  },

  tech: [
    {
      title: "A web app for the desk, the salon and the kennels",
      body: "The front desk and the vets work in any browser. Groomers and boarding staff use a tablet or a phone. Everyone works on the same records.",
    },
    {
      title: "A pet parent app with no app store needed",
      body: "Parents open a link from WhatsApp and add it to the home screen. On Android: Chrome, the menu, then Install. On iPhone: Safari, Share, then Add to Home Screen.",
    },
    {
      title: "Hosted where it should be",
      // the founder, 13 Oct 2026: the host by name with its label (no region, no city, no promise of uptime), xale.in's
      // words on the workspace and on Xale's team, then our promise for hosting inside a country
      body: "Tailora runs on the Xale platform, hosted on Amazon Web Services (AWS) (reported by our team). Your workspace is kept apart from every other, and Xale's team helps inside your workspace when you ask for onboarding or support, as xale.in describes it. Hosting inside a Gulf country is arranged for your build and confirmed in your quote, in writing, before you sign. We have set up none yet.",
    },
    {
      title: "Backups every day",
      body: "Your records and every photo and file are backed up daily, and we test a restore.",
    },
    {
      title: "Logins that match the job",
      body: "A login for each person, roles that decide what each one sees, two-step login for owners, and a record of who changed what. A signed visit note is never overwritten: changes are added with a reason.",
    },
    {
      title: "Your data stays yours",
      body: "Everything in Tailora is customisable: fields, pipelines, roles, modules, automations and reports. Your data and your configuration are yours, exportable any time, in a workspace in your business's name.",
    },
  ],

  customise: {
    title: "Everything can be customised",
    body: "Each part of Tailora can change to fit how your business runs. Tell us how you work today, and we shape Tailora around it.",
    points: [
      "Any screen or field can be added, dropped or renamed",
      "Your services, prices, packages and tax settings",
      "Kennels, rooms, grooming tables and opening hours",
      "The reminder rules and the message wording",
      "Who sees what, role by role",
      "Your own name and logo on the parent app, the messages and the calls; the small Tailora line in the staff app can go too",
      "Arabic for Gulf businesses, priced as an extra",
    ],
  },

  // The review of 12 Oct 2026: the ERP page is linked here, beside the sentence that names ERPs. The page's only link
  // to it was section E's "Check it" line for the ReelsBuddy accounts row, which the Xale platform release removed
  otherSoftware: {
    title: "We build other software too",
    body: "Pet businesses often need more than one system. We also make booking websites, online shops for food and accessories, enquiry CRMs, apps, and ERPs for groups with several branches.",
    links: [
      { label: "Custom software", href: "/services/custom-software-development" },
      { label: "App development", href: "/services/app-development" },
      { label: "Ecommerce development", href: "/services/ecommerce-development" },
      { label: "CRM development", href: "/services/crm-development" },
      { label: "ERP development", href: "/services/erp-development" },
      { label: "AI automation", href: "/services/ai-automation" },
      { label: "Odanta, our proposal for dental clinics", href: "/proposals/dental-clinic-management-software" },
      { label: "Lintora, our proposal for construction companies", href: "/proposals/construction-erp-software" },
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

  timeline: [
    { when: "Within 7 to 10 days", what: "A first draft with your services, prices, staff, rooms and kennels, for you to try." },
    {
      when: "Weeks 2 to 4",
      what: "The full core: desk, clinic, salon, kennels, shop and the parent app, every login working. Message wording goes to Meta, and in India to the DLT portal, for approval.",
    },
    { when: "Week 5", what: "Your staff try it on real days; the old records come across." },
    { when: "By week 6", what: "Live, with each role shown its own screens." },
    {
      when: "Then",
      what: `Add-ons on their own timelines: Ask Tailora ${takes("ai-assistant")}; Tailora Voice ${takes("ai-voice")}; Arabic ${takes("pets-arabic")}; each further branch ${takes("pets-branch")}.`,
    },
  ],

  prices: {
    core: "pets-core",
    rows: ["pets-branch", "pets-care"],
    ladder: [
      { label: "Core", ids: ["pets-core"] },
      { label: "with Ask Tailora", ids: ["pets-core", "ai-assistant"] },
      { label: "with Tailora Voice's first flow", ids: ["pets-core", "ai-assistant", "ai-voice"] },
      {
        label: "with all five call flows",
        ids: ["pets-core", "ai-assistant", "ai-voice", "pets-voice-flow", "pets-voice-flow", "pets-voice-flow", "pets-voice-flow"],
      },
    ],
    callSet: {
      label: `Tailora Voice with all five pet care flows (incoming calls, ${FURTHER_FLOWS})`,
      ids: ["ai-voice", "pets-voice-flow", "pets-voice-flow", "pets-voice-flow", "pets-voice-flow"],
    },
    // the second sentence is the founder's two ways to pay (12 Oct 2026): a product's subscription is quoted, so no figure
    why: "The platform under Tailora is built, and its design and scope are fixed, so your price pays for shaping it around your business. One fee as priced here, or as a subscription, quoted on request.",
    includes: { text: "Tailora Core includes every core part in the coverage table, for one branch.", link: { label: "the coverage table", href: "#coverage" } },
    gulfPack: "In the Gulf, your country's pack is quoted on top: Arabic and English bills, VAT, hosting in your country where it is needed, and e-invoicing in Saudi Arabia.",
    gulfCare: "once a shared server runs in your country; quoted until then",
    payment: "Payment: 50% advance to start, and 50% on completion and testing approval.",
  },

  extras: [
    {
      name: "Ask Tailora, the AI assistant",
      detail: "Plain questions about your own pets, bookings, bills and stock; a pet's story before the vet goes in; a Confirm before it changes anything",
      price: "ai-assistant",
      note: "In the Gulf, it starts once your adviser confirms where pet parents' data may be processed.",
    },
    {
      name: "Tailora Voice, the AI receptionist: first call flow",
      detail: "Its first job, usually taking incoming calls, in English or Malayalam on your existing number, followed by a month of trial calls",
      price: "ai-voice",
      note: "In India, outgoing calls wait for your declaration to your telecom provider. An Arabic voice would be our first: it is added when a build needs one and trialled on your own calls before going live.",
    },
    {
      name: "Each further call flow",
      detail: `One flow each: ${FURTHER_FLOWS}. With incoming calls, these make the five pet care flows. ${MORE_FLOWS}`,
      price: "pets-voice-flow",
      note: "Only your own pet parents, only about their own pets, only inside your calling hours, and never to sell anything. A grooming reminder goes by WhatsApp, never by an AI call.",
    },
    {
      name: "WhatsApp booking assistant",
      detail: "A chat on your WhatsApp number that books grooms, stays and visits, answers the questions you approve, and passes the chat to staff",
      price: "ai-whatsapp",
      note: "WhatsApp's rules do not allow selling live animals, so it never lists puppies or kittens for sale.",
    },
    {
      name: "Voice notes for vets",
      detail: "The vet talks through the visit, AI fills the note template, and the vet edits and signs before anything is kept",
      price: "ai-step",
      note: "It starts in English; Malayalam follows once it handles your vets' own recordings well.",
    },
    {
      name: "Arabic for staff and pet parents",
      detail: "Staff screens and the parent app read right to left; bills, vaccine cards and consent forms print in Arabic and English",
      price: "pets-arabic",
      note: "A person writes every Arabic line, not a translation tool. The phone voice stays in English or Malayalam at this price.",
    },
    {
      name: "Online payments, one gateway",
      detail: "Parents pay a bill or a boarding deposit from a WhatsApp link or the app, and each payment lands on the right bill: UPI and cards in India, KNET in Kuwait, cards across the Gulf",
      price: "pets-paylink",
      note: "Gateway fees at cost. Tailora Core already prints a UPI QR on every bill.",
    },
    {
      name: "Pet parent app in the stores",
      detail: "The same parent app in the App Store and Google Play under your business's name, from your own developer accounts, with notifications",
      price: "pets-apps",
      // Google Play Console Help, "Get started with Play Console": "There is a US$25 one-time registration fee";
      // Apple, developer.apple.com/support/enrollment: "The Apple Developer Program annual fee is 99 USD" (both read 12 Oct 2026)
      note: `Apple charges a yearly fee for its developer account and Google a one-time fee, both paid by you. Apple refuses template apps that a developer files for its clients, which is why the listing sits under your own accounts. A different, new app starts from ${fromIn("app", "INR")}.`,
    },
    {
      name: "Each further branch",
      detail: "Another clinic, salon, boarding centre or shop on the same records, with its own prices, staff, kennels, stock and bill numbers",
      price: "pets-branch",
      note: "Each pet keeps one record across every branch.",
    },
    {
      name: "Your country's pack",
      detail: "The UAE, Saudi Arabia, Qatar, Kuwait, Oman or Bahrain: Arabic and English bills, VAT, three-decimal dinars, hosting where needed, e-invoicing in Saudi Arabia",
      note: "Quoted after we read your country's rules with your adviser.",
      quoted: true,
    },
    {
      name: "Lab machine links",
      detail: "Results from an in-house blood or urine machine straight into the visit",
      note: "Quoted for your machine's make and model, once its maker shares the connection details.",
      quoted: true,
    },
  ],

  included: [
    "The staff web app for the desk, the salon and the kennels, and the pet parent app",
    "Every core part in the coverage table for one branch, however many vets, groomers, rooms and kennels it has",
    "Separate logins for owner, desk, vets, groomers and boarding staff",
    "Your service menu, grooming and boarding prices, packages, kennels and message wording, entered for you",
    "Parents, pets, vaccine dates, upcoming bookings and open balances brought over once, from a spreadsheet or your old system",
    "Your WhatsApp Business number, SMS sender and email linked up",
    "The 32 starter rules, switched on with you",
    "Three months of hosting from go-live",
    "A backup of every record and photo each night",
    "A test run with your staff, then a role-by-role walkthrough",
  ],
  notIncluded: [
    `Care with hosting from month 4: from ${fromIn("pets-care", "INR")}, or from ${fromIn("care-sw", "INR")} with Ask Tailora or Tailora Voice`,
    "What the providers charge for use: WhatsApp, SMS and email fees, call minutes, AI use, gateway fees, billed to your own accounts",
    "Photos and files beyond the storage your quote allows, at what the host charges",
    "The AI parts and the extras listed above; country packs and lab links are quoted",
    "Anything added after the plan is signed off, with its own quote first",
  ],

  terms: [
    "Payment: 50% advance to start, and 50% on completion and testing approval. The same split applies to every add-on.",
    `These prices hold until our next price review on ${REVIEWED}; the figure in your signed quote is the one that holds.`,
    "Anything new you ask for once the plan is signed off gets its own quote first.",
    "Every record and every setting belongs to the business: your data and your configuration, in a workspace in the business's name, to export whenever you like.",
    "Care, from the fourth month, pays for the server, the daily backups, security patches and bug fixes; new work is priced on its own.",
    "Message, call, AI and gateway charges pass through at what the providers bill, under your own accounts.",
    "Your accountant sets the tax on each service and product, and your adviser confirms the consent wording, before go-live. Nothing on this page is legal or tax advice.",
  ],

  // What a pet business owner asks (seo.md §5.6), answered for this offer; costs are Meta's rates from 1 Oct 2026 as
  // resellers publish them and our own estimate of 9 Oct 2026 (ai-agents facts.md §3.2, §5.4)
  faqs: [
    {
      q: "Is Tailora a ready product?",
      // The review of 12 Oct 2026: the answer opens as the line under the H1 does (a ready product on the Xale platform,
      // reported by our team), not "Its platform is.", and still says in its second sentence that no one runs it yet
      a: "Yes, as a product on the Xale platform (reported by our team): the platform is live today, and Tailora's own modules are configured and added for your business before go-live. No pet business uses it yet. What is live is Xale: its workspaces, roles, automations, reports and AI, as xale.in describes them. Tailora's modules are shaped around your services, staff, rooms and kennels, and go-live is inside 6 weeks. A working draft reaches you in about 7 to 10 days, and the second half is due only when your team has tried it and signed off.",
    },
    {
      q: "Can one system run a vet clinic, a grooming salon, boarding and a shop together?",
      a: "Yes. That is what Tailora is for. One pet has one record, so the vet sees the last groom, the groomer sees an allergy, the boarding team sees the vaccines, and one bill can carry a visit, a groom, a stay and a bag of food. A business with only one of these switches off what it does not need.",
    },
    {
      q: "What does it cost in India and in the Gulf?",
      a: `Tailora Core starts from ${fromIn("pets-core", "INR")} in India and from ${orList(gulfParts("pets-core"))} in the Gulf, before tax, with the first 3 months of hosting. From month 4, care with hosting starts from ${fromIn("pets-care", "INR")}, or from ${fromIn("care-sw", "INR")} with an AI add-on. The AI parts and extras are priced above. A Gulf business also needs its country's pack, which we quote.`,
    },
    {
      q: "Does it send vaccine reminders on WhatsApp, and what does each one cost?",
      a: "Yes. A rule sends each reminder before the due date and stops once the pet is booked. Messages are billed at cost in your name. In India a reminder costs about INR 0.115 plus GST, and in the UAE about AED 0.0576 plus VAT: Meta's rates from 1 October 2026, as resellers publish them. AI calls cost about INR 1.78 to 2.39 a minute in India, by our own estimate of 9 October 2026.",
    },
    {
      q: "Can pet parents book a groom or a boarding stay online?",
      a: "Yes, from the pet parent app or a booking link. You choose which bookings are confirmed at once and which wait for the desk, and a boarding stay can ask for a deposit.",
    },
    {
      q: "Does it check vaccines before a groom or a stay?",
      a: "Yes. At booking and at check-in, Tailora shows any vaccine that is overdue for that pet, so the desk can ask for the card before the pet goes in with others. Which vaccines count is set by your vets.",
    },
    {
      q: "Does the AI give medical advice?",
      a: "No. Ask Tailora and Tailora Voice work on bookings, records, bills, stock and reminders. They never give a diagnosis, read an X-ray or lab result, or suggest a medicine or a dose. A caller who mentions a sick, injured or poisoned pet is handed straight to your team.",
    },
    {
      q: "Does the AI receptionist say it is an AI?",
      a: "Yes, at the start of every call: it opens with your business's name, then says it is an AI assistant and that the call is recorded. Saying “staff” reaches a person at any time. It calls only between 9 am and 6 pm local time, tries an unanswered parent at most once a day and twice a week, never calls again after a “no”, and makes no offer calls.",
    },
    {
      q: "Does it print GST bills in India and VAT bills in the Gulf?",
      a: "Yes. Each service and product has its own tax setting. Vet treatment is set as GST-exempt, and your accountant sets grooming, boarding, food and accessories. Gulf VAT bills, in Arabic and English, come with your country's pack.",
    },
    {
      q: "Does it work in Malayalam and Arabic?",
      a: "The pet parent app and the reminders come in English and Malayalam in the core, and Ask Tailora takes questions in both. A native speaker checks every Malayalam line before it goes out. Arabic screens and documents are an extra, written with a native Arabic writer.",
    },
    {
      q: "Can we move our records from Excel or another app?",
      a: "Yes. Bringing over your parents, pets, vaccine dates, bookings and open balances once, from a spreadsheet or another app, is part of the core build.",
    },
    {
      q: "Who owns the data and the code?",
      a: "The business owns its data and its configuration, in a workspace in its own name, and any record can be downloaded as a spreadsheet whenever you like. Fields, pipelines, roles, modules, automations and reports can all be customised. The platform under Tailora is Xale, made by Xale Private Limited.",
    },
    // plan 4.1.1 G: support hours as site.ts has them ("Mo-Sa 09:30-18:30" IST; the UAE and Oman are 1.5 hours behind
    // India, the other four Gulf states 2.5), and the Sunday gap said plainly, as Odanta's page says it
    {
      q: "When can we reach you after go-live?",
      a: "On WhatsApp, by phone or by email, Monday to Saturday, 9:30 am to 6:30 pm India time. That is 8:00 am to 5:00 pm in the UAE and Oman, and 7:00 am to 4:00 pm in Saudi Arabia, Qatar, Kuwait and Bahrain. Sunday is a working day in the Gulf outside the UAE, and it is not one of our support days, so a Gulf quote says how a fault on a Sunday is handled.",
    },
    // plan 4.1.1 M and section 6: the one neutral choosing question (the tracker's K240 phrase). It ranks nobody, and
    // its answer is a checklist that ends where section D ends: when one app on a monthly plan is the better buy
    {
      q: "How do you choose the best veterinary software in India for a clinic that also grooms and boards?",
      a: "Ask the same five things of any system, ours included. Does one pet have one record across the clinic, the salon and the kennels? Is the price per vet, per branch or per business? Does it show overdue vaccines before a groom or a stay? Can it bill by UPI and send reminders from your own WhatsApp number? Can you take your data out whenever you want? If you run one service only, one app on a monthly plan will serve you well.",
      link: { label: "Who Tailora is the right choice for", href: "#fit" },
    },
    // plan 4.1.1 E: one line, and a link to section E, which says it in full
    {
      q: "Why trust a team with no pet business client yet?",
      a: "Judge us on the platform Tailora is made on, which is live today, and on your own first draft, which you try before the second half is due.",
      link: { label: "Who builds it: on the platform already, and added for you", href: "#builder" },
    },
  ],

  nextSteps: [
    "Tell us about your business on WhatsApp or by email: services, staff, rooms and kennels, branches and country.",
    `Approve the written quote and pay the 50% advance (${inrCode(figureIn("pets-core", "INR")! / 2)} for Tailora Core).`,
    "Join a kick-off call: your price list, roles, kennels and reminders.",
    "Try the first draft within 7 to 10 days.",
  ],

  // The step before payment (plan 4.1.1 L): the template prints it as step 2 and its button beside "Start this project".
  // It shows the design only, on a call or at our office (PS20's default)
  walkthrough: {
    step: "See the design on a 20-minute call, or at our office in HiLITE Business Park.",
    cta: { label: "Ask for a walk-through", href: whatsappHref("a 20-minute walk-through of Tailora (the pet care software proposal)") },
  },

  pdf: { href: `/proposals/${SLUG}.pdf`, label: "Download the proposal (PDF)" },

  related: [
    { label: "Custom software development", href: "/services/custom-software-development" },
    { label: "App development", href: "/services/app-development" },
    { label: "AI automation", href: "/services/ai-automation" },
    { label: "CRM development", href: "/services/crm-development" },
    { label: "Pricing", href: "/pricing" },
    POSTS.kerala,
    POSTS.dubai,
    POSTS.vaccines,
    POSTS.grooming,
    { label: "Odanta, our proposal for dental clinics", href: "/proposals/dental-clinic-management-software" },
    { label: "Lintora, our proposal for construction companies", href: "/proposals/construction-erp-software" },
    { label: "SafarDesk, our proposal for a school transport company in Kuwait", href: "/proposals/school-transport-management-system-kuwait" },
    { label: "Xale CRM case study", href: "/case-studies/xale" },
    { label: "ReelsBuddy case study", href: "/case-studies/reelsbuddy" },
  ],

  keywords: [
    "pet care management software",
    "veterinary practice management software",
    "pet grooming software",
    "pet boarding software",
    "pet shop billing software",
  ],
};
