/**
 * Marketlube's IT price list (push 25; IT plan §15 and §17.2, pricing.md
 * §0): the ONE source of every IT "from" price the site prints. The service
 * pages' cost FAQs, /pricing's tables, the Calicut web page, the posts' "our
 * price" lines, llms.txt and the JSON-LD Offers (src/lib/offers.ts) all
 * build from this file or print what it holds, through src/lib/price.ts, and
 * the SEO lint fails any "from ₹…" or "from AED …" figure on those pages
 * that isn't one of these numbers (scripts/lib/it-lint.mjs, price
 * consistency). A price change is one edit here.
 *
 * Authority: the founder delegated pricing on 8 Oct 2026, 23:58 IST ("You
 * can decide pricing on your own"; docs/research/it-founder-answers-2026-
 * 10-08.md, round 2). How each number was set (pricing.md §0.2, never
 * printed: pricing.md §1 says never "the price depends on your country"):
 * India = the smallest scope we'd sell at ₹1 lakh a person-month, the floor
 * of the lean Kerala team rate our cost guide publishes; Gulf software =
 * India × 1.3, Gulf websites, stores, chatbots and care = the Gulf
 * market floor; one figure across AED, QAR and SAR, fixed, never a live
 * conversion. Printed ranges keep their floors; IT support, the care plans,
 * the ERP modules, the quotation tool and every Gulf care and support price
 * are new (D56; Critic, proof 11). Usage is always billed at cost, in the
 * client's name (AT_COST). Before tax everywhere (TAX_LINE).
 *
 * Never printed until the founder sets them (G27o): the care plan's hour of
 * small edits, IT support's monthly report; nor any payment schedule,
 * rounds of changes, validity or discount (terms never invented).
 *
 * Review: REVIEW_ON, or sooner if we win more than 6 of the first 10 Gulf
 * software proposals at the floor, or no Gulf buyer questions the price in
 * 10 enquiries (IT plan §15.1, item 5).
 *
 * The dental proposal (11 Oct 2026, docs/research/dental-2026-10-11/plan.md
 * §6): seven rows after it-support for Odanta, the dental clinic system, a
 * ready product on the Xale platform (dental-core, dental-branch, dental-care,
 * dental-voice-flow, dental-arabic, dental-paylink, dental-apps), and fixed
 * Kuwaiti dinar, Omani rial and Bahraini dinar figures (`dinar`, set by
 * DINAR_RULE) on the rows the proposal prints in all seven markets. Only
 * dental-core and dental-care are listed on /pricing (`listedOn`); the
 * other five print on the proposal alone (`page`). The 21 IT rows print
 * exactly as before.
 *
 * The pet care proposal (11 Oct 2026, docs/research/pets-2026-10-11/plan.md
 * §6): seven more rows after the dental ones for Tailora, the pet care
 * business system, a ready product on the Xale platform (pets-core, pets-branch,
 * pets-care, pets-voice-flow, pets-arabic, pets-paylink, pets-apps), on
 * Odanta's ladder and with the same dinar figures. Every one prints on the
 * Tailora proposal alone (`listedOn: "proposal"`) until the founder lists
 * Tailora on /pricing (plan §11, decision W10).
 *
 * The construction ERP proposal (11 Oct 2026, docs/research/construction-
 * 2026-10-11/pricing.md §7): ten more rows after the pet care ones for
 * Lintora, the construction ERP, a ready product on the Xale platform
 * (construction-core, construction-care, construction-branch,
 * construction-company, construction-site-view, construction-payroll-gcc,
 * construction-arabic, construction-sales, construction-paylink,
 * construction-apps). The core is the founder's from USD 1,500
 * (INR 1,40,000; AED, QAR or SAR 5,500); the rest sit on Odanta's ladder or
 * the list's own rungs, with dinar figures by DINAR_RULE. Every one prints
 * on the Lintora proposal alone (`listedOn: "proposal"`) until the founder
 * releases the page (pricing.md §8, PD13).
 *
 * Xale as the platform (the founder, 13 Oct 2026: "Pricing keep to what
 * xale says, also for enterprise custom deployement and enterprise pricing
 * on request is also available."): a build has two ways to pay. One fee:
 * every row below, unchanged. Or a subscription, which runs on one of
 * Xale's own plans: priced per workspace, with every feature included and
 * no per-user licence, in xale.in/pricing's own words (read 13 Oct 2026:
 * "CRM pricing per workspace, every feature included."; "No per-user
 * licence, no per-feature add-ons, no per-message markup."). The
 * subscription has NO row and NO figure here: Xale's plan prices change,
 * and xale.in/pricing is their one source, so a page prints
 * SUBSCRIPTION_LINE with a link to that page, and ENTERPRISE_LINE for an
 * enterprise deployment. The row `xale-saas` of 12 Oct 2026 (INR 1,000 a
 * user a month, 50 in the Gulf) is withdrawn with every sentence built on
 * it; the list holds no price charged for each user, and none of Xale's
 * plan figures is ever printed on this site.
 */
import type { ServiceSlug } from "@/content/types";

export type PriceId =
  | "web-site"
  | "web-nextjs"
  | "store-shopify"
  | "store-custom"
  | "sw-portal"
  | "sw-tool"
  | "app"
  | "crm-focused"
  | "crm-whatsapp"
  | "erp-first"
  | "erp-module"
  | "erp-suite"
  | "docs-auto"
  | "ai-workflow"
  | "ai-step"
  | "ai-whatsapp"
  | "ai-assistant"
  | "ai-voice"
  | "care-web"
  | "care-sw"
  | "it-support"
  | "dental-core"
  | "dental-branch"
  | "dental-care"
  | "dental-voice-flow"
  | "dental-arabic"
  | "dental-paylink"
  | "dental-apps"
  | "pets-core"
  | "pets-branch"
  | "pets-care"
  | "pets-voice-flow"
  | "pets-arabic"
  | "pets-paylink"
  | "pets-apps"
  | "construction-core"
  | "construction-care"
  | "construction-branch"
  | "construction-company"
  | "construction-site-view"
  | "construction-payroll-gcc"
  | "construction-arabic"
  | "construction-sales"
  | "construction-paylink"
  | "construction-apps";

/**
 * The markets a price is printed for: India in rupees; the Gulf in one figure across dirhams, Qatari riyals and
 * Saudi riyals; Kuwait, Oman and Bahrain in their own fixed figures (`dinar`), which only an open proposal prints
 */
export type Currency = "INR" | "AED" | "QAR" | "SAR" | "KWD" | "OMR" | "BHD";

export interface Price {
  id: PriceId;
  /** The service page this price belongs to (its FAQ prints it, its Service JSON-LD offers it) */
  service: ServiceSlug;
  /** A short name for the table's first column, the Offer and llms.txt ("Business website") */
  name: string;
  /** What the "from" price buys, as a phrase ("a custom-designed business website, up to 8 pages"): the Offers, llms.txt */
  scope: string;
  /**
   * The short line under the row's name in /pricing's tables ("Custom design, up to 8 pages"): what the price buys
   * beyond the name, never the name again (push 25 round 1: the scope under its own name read machine-made, and
   * on a phone those lines took half the rows' height). None where the name says it all ("Focused lead CRM"). About 40
   * characters at most where it can, so it holds one line beside the price at 390 px (round 2: the CRM and ERP table).
   */
  detail?: string;
  /** Starting prices before tax: rupees for India; AED, QAR and SAR the same figure (fixed, never a live conversion) */
  from: Record<"inr" | "aed" | "qar" | "sar", number>;
  /** "once" = a build; "month" = a plan billed monthly (the website care plan is billed yearly, at its monthly rate) */
  unit: "once" | "month";
  /** "4 to 8 weeks", "starts within a week" */
  timeline: string;
  /** A per-page or per-user add-on: rupees, and the one Gulf figure */
  extra?: { per: "page" | "user"; inr: number; gulf: number };
  /** Where the number comes from (editors only, never rendered) */
  source: string;
  /** Kuwait, Oman, Bahrain: fixed figures from the Gulf value by DINAR_RULE */
  dinar?: { kwd: number; omr: number; bhd: number };
  /** The currencies a page prints this row in (default: INR, AED, QAR, SAR, plus the dinars when `dinar` is set) */
  markets?: readonly Currency[];
  /** "pricing" (default: /pricing prints it and its OfferCatalog offers it) or "proposal" (only `page` prints it) */
  listedOn?: "pricing" | "proposal";
  /** The open proposal that sells the row (its Offer url and the lint's allowed page) */
  page?: string;
  /** Care that includes hosting: pages print AT_COST_USAGE instead of AT_COST */
  includesHosting?: true;
}

/** The source line of every price below */
export const PRICE_SOURCE = "Marketlube IT price list, 9 Oct 2026 (pricing delegated by the founder, 8 Oct 2026)";

/** The source line of the dental proposal's rows and the dinar figures (plan §6, priced 11 Oct 2026 under the same delegation) */
export const DENTAL_PRICE_SOURCE =
  "Odanta proposal prices, 11 Oct 2026 (docs/research/dental-2026-10-11/plan.md §6; INR 1,00,000 and the 50/50 terms are the founder's, the rest set under his pricing delegation of 8 Oct 2026)";

/** The source line of the pet care proposal's rows (plan §6, 11 Oct 2026: the core and care figures and the 50/50 terms are the founder's build brief; the rest on Odanta's ladder under the same delegation) */
export const PETS_PRICE_SOURCE =
  "Tailora proposal prices, 11 Oct 2026 (docs/research/pets-2026-10-11/plan.md §6; INR 1,00,000, INR 2,000 a month and the 50/50 terms are the founder's build brief, the rest on Odanta's ladder under his pricing delegation of 8 Oct 2026)";

/** The source line of the construction ERP rows (pricing.md, 11 Oct 2026) */
export const CONSTRUCTION_PRICE_SOURCE =
  "Lintora proposal prices, 11 Oct 2026 (docs/research/construction-2026-10-11/pricing.md; the core's from USD 1,500 is the founder's brief, set at FBIL's INR 96.7733 a dollar of 8 Oct 2026 and the dirham's 3.6725 peg; the rest on Odanta's ladder under his pricing delegation of 8 Oct 2026)";

/** The options a row may carry beyond its figures: the line under its name, its add-on, and the open proposal's fields */
type RowOptions = Pick<Price, "detail" | "extra" | "dinar" | "markets" | "listedOn" | "page" | "includesHosting"> & { source?: string };

/** One row of the list: the Gulf figure is the same number in AED, QAR and SAR (pricing.md §0.2, rule 3) */
function row(
  id: PriceId,
  service: ServiceSlug,
  name: string,
  scope: string,
  inr: number,
  gulf: number,
  unit: Price["unit"],
  timeline: string,
  { detail, extra, dinar, markets, listedOn, page, includesHosting, source }: RowOptions = {},
): Price {
  return {
    id,
    service,
    name,
    scope,
    ...(detail ? { detail } : {}),
    from: { inr, aed: gulf, qar: gulf, sar: gulf },
    unit,
    timeline,
    ...(extra ? { extra } : {}),
    source: source ?? PRICE_SOURCE,
    ...(dinar ? { dinar } : {}),
    ...(markets ? { markets } : {}),
    ...(listedOn ? { listedOn } : {}),
    ...(page ? { page } : {}),
    ...(includesHosting ? { includesHosting } : {}),
  };
}

/** The open proposal that sells the dental rows (each row's `page`) */
const ODANTA = "/proposals/dental-clinic-management-software";
/** The open proposal that sells the pet care rows (each row's `page`) */
const TAILORA = "/proposals/pet-care-management-software";
/** The open proposal that sells the construction rows (each row's `page`; seo.md §5.1) */
const CONSTRUCTION = "/proposals/construction-erp-software";
/** Every market: India, the three Gulf currencies of one figure, and the three dinar and rial figures */
const SEVEN = ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"] as const;
/** The six Gulf markets (a row never printed in rupees: Arabic, for Gulf clinics only) */
const GULF6 = ["AED", "QAR", "SAR", "KWD", "OMR", "BHD"] as const;

/** The price list, in /pricing's order (IT plan §17.2; 21 "from" prices) */
export const prices: readonly Price[] = [
  row("web-site", "web-development", "Business website", "a custom-designed business website, up to 8 pages", 60000, 8000, "once", "4 to 8 weeks", {
    detail: "Custom design, up to 8 pages",
    extra: { per: "page", inr: 5000, gulf: 500 },
    // dinar figures by DINAR_RULE (27 Oct 2026), for the Kuwait, Bahrain and Oman web pages (src/content/gcc-web)
    dinar: { kwd: 650, omr: 800, bhd: 800 },
  }),
  row("web-nextjs", "web-development", "Next.js website with a CMS", "a custom Next.js site with a headless CMS, up to 15 pages", 200000, 15000, "once", "8 to 14 weeks", {
    detail: "Headless CMS, up to 15 pages",
    dinar: { kwd: 1250, omr: 1550, bhd: 1500 }, // DINAR_RULE, 27 Oct 2026 (the Gulf web pages)
  }),
  row("store-shopify", "ecommerce-development", "Shopify store", "a Shopify store, up to 50 products set up", 120000, 12000, "once", "6 to 10 weeks", {
    detail: "Up to 50 products set up",
  }),
  row("store-custom", "ecommerce-development", "Custom online store", "a custom store on WooCommerce or a headless build", 150000, 15000, "once", "8 to 12 weeks", {
    detail: "On WooCommerce or a headless build",
  }),
  row("sw-portal", "custom-software-development", "Web app or customer portal", "a web app or customer portal: two roles, one integration", 400000, 20000, "once", "about 12 weeks", {
    detail: "Two user roles, one integration",
  }),
  row("sw-tool", "custom-software-development", "Internal tool", "a small internal tool that replaces one spreadsheet", 200000, 10000, "once", "6 to 10 weeks", {
    detail: "Replaces one spreadsheet",
  }),
  row("app", "app-development", "Mobile app", "one app on Android and iOS from one codebase, with an admin dashboard", 400000, 20000, "once", "10 to 16 weeks", {
    detail: "Android and iOS from one codebase, with an admin dashboard",
  }),
  row("crm-focused", "crm-development", "Focused lead CRM", "a focused lead CRM", 200000, 10000, "once", "6 to 12 weeks"),
  row("crm-whatsapp", "crm-development", "CRM with a WhatsApp inbox", "a CRM with a WhatsApp API inbox and automations", 500000, 25000, "once", "10 to 16 weeks", {
    detail: "On the official API, with automations",
  }),
  // Xale as the platform (the reviewer, 12 Oct 2026): the foundation is not built for each client, it is the
  // platform's, as the ERP service page says ("A first module, on the foundation the platform already has ...").
  // The scope and the detail say so; the id, the figures, the unit and the timeline are as they were
  row(
    "erp-first",
    "erp-development",
    "ERP: first module",
    "the first module, on the foundation the platform already has (users, roles, branches, audit log, backups)",
    400000,
    20000,
    "once",
    "8 to 12 weeks",
    { detail: "On the platform's roles, branches, audit log and backups" },
  ),
  row("erp-module", "erp-development", "ERP: each further module", "each further module", 200000, 10000, "once", "4 to 8 weeks"),
  row("erp-suite", "erp-development", "ERP: four to six modules", "four to six linked modules with data migration", 1200000, 60000, "once", "5 to 8 months, in phases", {
    detail: "Linked, with data migration",
  }),
  // Critic (proof 2): was `ai-docs` under AI automation; never called AI until G27e says a model drafts them
  row(
    "docs-auto",
    "erp-development",
    "Quotations and invoices",
    "quotations and automatic invoices on your CRM or ERP data, one module",
    100000,
    5000,
    "once",
    "3 to 5 weeks",
    { detail: "Invoices raised automatically, one module" },
  ),
  row("ai-workflow", "ai-automation", "Logged workflow", "a logged workflow (one trigger, two or three actions)", 25000, 1500, "once", "1 to 2 weeks", {
    detail: "One trigger, two or three actions",
  }),
  // the dinar and rial figures (here and on ai-whatsapp, ai-assistant, ai-voice and care-sw) print only on the dental
  // proposal (11 Oct 2026, plan §6.1, DINAR_RULE); /pricing and the service pages print the four currencies as before
  row("ai-step", "ai-automation", "Workflow with an AI step", "a workflow with an AI step and an approval screen", 50000, 2500, "once", "2 to 4 weeks", {
    detail: "With an approval screen",
    dinar: { kwd: 200, omr: 250, bhd: 250 },
  }),
  row("ai-whatsapp", "ai-automation", "WhatsApp chatbot", "a WhatsApp chatbot on the official API, with hand-over to a person", 50000, 4000, "once", "2 to 3 weeks", {
    detail: "On the official API, with hand-over to a person",
    dinar: { kwd: 330, omr: 400, bhd: 400 },
  }),
  row("ai-assistant", "ai-automation", "Assistant on your own data", "an assistant that answers from your own data", 150000, 8000, "once", "4 to 6 weeks", {
    dinar: { kwd: 650, omr: 800, bhd: 800 },
  }),
  // Critic (proof 11): the scope names one call flow in one language
  row(
    "ai-voice",
    "ai-automation",
    "AI voice agent or receptionist",
    "an AI voice agent or AI receptionist: one call flow in one language (English or Malayalam), on your existing telephony",
    200000,
    10000,
    "once",
    "4 to 6 weeks, then a 30-day pilot",
    { detail: "One call flow in English or Malayalam, on your existing telephony", dinar: { kwd: 800, omr: 1000, bhd: 1000 } },
  ),
  row("care-web", "web-development", "Website care plan", "the website care plan, billed yearly", 3000, 500, "month", "starts within a week", {
    detail: "Billed yearly",
    dinar: { kwd: 40, omr: 50, bhd: 50 }, // DINAR_RULE, 27 Oct 2026 (the Gulf web pages)
  }),
  // Critic (proof 11): ₹10,000, B11's own planning floor for keeping a CRM or ERP stable (was ₹5,000 in pricing.md).
  // Push 25 final pass: "typically 15 to 20% of the build a year" belongs to larger builds only, since the floor is 30 to
  // 60% of a ₹2 to 4 lakh build a year; wherever the line prints it says so, beside the "from" price
  row(
    "care-sw",
    "custom-software-development",
    "Software and AI care plan",
    "the software and AI care plan (on larger builds, typically 15 to 20% of the build a year)",
    10000,
    500,
    "month",
    "from launch",
    { detail: "On larger builds, typically 15 to 20% of the build a year", dinar: { kwd: 40, omr: 50, bhd: 50 } },
  ),
  row("it-support", "it-support", "IT support", "IT support for up to 10 users, remote first", 8000, 800, "month", "starts within a week", {
    detail: "Up to 10 users, remote first",
    extra: { per: "user", inr: 600, gulf: 60 },
  }),

  /* the dental proposal, Odanta (11 Oct 2026, plan §6.7): in /pricing's order; only dental-core and dental-care are
     listed on /pricing, the other five print on the proposal alone. Insurance e-claims and the country packs are
     quoted, so they have no row (the review, C25) */
  row(
    "dental-core",
    "custom-software-development",
    "Odanta Core",
    "a dental clinic system, a ready product on the Xale platform: one branch, the phone and desktop apps, 3 months of hosting",
    100000,
    5000,
    "once",
    "within 6 weeks",
    {
      detail: "One branch, on the Xale platform",
      dinar: { kwd: 400, omr: 500, bhd: 500 },
      markets: SEVEN,
      listedOn: "pricing",
      page: ODANTA,
      source: DENTAL_PRICE_SOURCE,
    },
  ),
  row(
    "dental-branch",
    "custom-software-development",
    "Odanta: each further branch",
    "each further branch: its chairs, dentists, prices, stock and bill numbers, one patient record",
    25000,
    1500,
    "once",
    "about 1 week",
    { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: ODANTA, source: DENTAL_PRICE_SOURCE },
  ),
  row(
    "dental-care",
    "custom-software-development",
    "Odanta care with hosting",
    "care and hosting for one clinic: hosting in your country's region, daily backups of data and files, security updates and fixes; file storage above the quoted allowance at cost",
    2000,
    500,
    "month",
    "from month 4",
    {
      detail: "Hosting included, one clinic",
      dinar: { kwd: 40, omr: 50, bhd: 50 },
      markets: SEVEN,
      listedOn: "pricing",
      page: ODANTA,
      includesHosting: true,
      source: DENTAL_PRICE_SOURCE,
    },
  ),
  row(
    "dental-voice-flow",
    "ai-automation",
    "Odanta Voice: each further call flow",
    "each further call flow (confirmations, next sittings and recalls, balances, after-surgery check-ins), in the first flow's language",
    50000,
    2500,
    "once",
    "1 to 2 weeks each",
    { dinar: { kwd: 200, omr: 250, bhd: 250 }, markets: SEVEN, listedOn: "proposal", page: ODANTA, source: DENTAL_PRICE_SOURCE },
  ),
  // its rupee figure is never printed (Arabic is for Gulf clinics; quoted on request in India): GULF6
  row(
    "dental-arabic",
    "custom-software-development",
    "Odanta in Arabic",
    "Arabic for staff and patients: right-to-left screens, Arabic and English prescriptions, bills and consent forms, with a native Arabic writer",
    100000,
    5000,
    "once",
    "3 to 4 weeks",
    { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: GULF6, listedOn: "proposal", page: ODANTA, source: DENTAL_PRICE_SOURCE },
  ),
  row(
    "dental-paylink",
    "custom-software-development",
    "Online payments",
    "pay links and online payments through one licensed gateway (UPI and cards in India, KNET in Kuwait, cards in the Gulf)",
    25000,
    1500,
    "once",
    "1 to 2 weeks",
    { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: ODANTA, source: DENTAL_PRICE_SOURCE },
  ),
  row(
    "dental-apps",
    "app-development",
    "Patient app in the stores",
    "the same patient app in the App Store and Google Play, from the clinic's own developer accounts, with notifications",
    100000,
    5000,
    "once",
    "3 to 5 weeks, with store review",
    { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: SEVEN, listedOn: "proposal", page: ODANTA, source: DENTAL_PRICE_SOURCE },
  ),

  /* the pet care proposal, Tailora (11 Oct 2026, docs/research/pets-2026-10-11/plan.md §6): Odanta's ladder, every row
     printed on the Tailora proposal alone (`listedOn: "proposal"`) until the founder lists it on /pricing (W10). The
     country packs, insurance and lab connections are quoted, so they have no row */
  row(
    "pets-core",
    "custom-software-development",
    "Tailora Core",
    "a pet care business system, a ready product on the Xale platform: one branch, the staff web app and the pet parent app, 3 months of hosting",
    100000,
    5000,
    "once",
    "within 6 weeks",
    {
      detail: "One branch, on the Xale platform",
      dinar: { kwd: 400, omr: 500, bhd: 500 },
      markets: SEVEN,
      listedOn: "proposal",
      page: TAILORA,
      source: PETS_PRICE_SOURCE,
    },
  ),
  row(
    "pets-branch",
    "custom-software-development",
    "Tailora: each further branch",
    "each further branch: its rooms, kennels, staff, prices, stock and bill numbers, with one record for each pet",
    25000,
    1500,
    "once",
    "about 1 week",
    { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: TAILORA, source: PETS_PRICE_SOURCE },
  ),
  row(
    "pets-care",
    "custom-software-development",
    "Tailora care with hosting",
    "care and hosting for one pet care business: hosting in your country's region, daily backups of data and photos, security updates and fixes; storage above the quoted allowance at cost",
    2000,
    500,
    "month",
    "from month 4",
    {
      detail: "Hosting included, one business",
      dinar: { kwd: 40, omr: 50, bhd: 50 },
      markets: SEVEN,
      listedOn: "proposal",
      page: TAILORA,
      includesHosting: true,
      source: PETS_PRICE_SOURCE,
    },
  ),
  row(
    "pets-voice-flow",
    "ai-automation",
    "Tailora Voice: each further call flow",
    "each further call flow (visit confirmations, vaccine reminders, boarding pickups, after-surgery checks; unpaid bill calls and missed-call returns at the same price), in the first flow's language",
    50000,
    2500,
    "once",
    "1 to 2 weeks each",
    { dinar: { kwd: 200, omr: 250, bhd: 250 }, markets: SEVEN, listedOn: "proposal", page: TAILORA, source: PETS_PRICE_SOURCE },
  ),
  // its rupee figure is never printed (Arabic is for Gulf businesses; quoted on request in India): GULF6
  row(
    "pets-arabic",
    "custom-software-development",
    "Tailora in Arabic",
    "Arabic for staff and pet parents: right-to-left screens, Arabic and English bills, vaccine cards and consent forms, with a native Arabic writer",
    100000,
    5000,
    "once",
    "3 to 4 weeks",
    { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: GULF6, listedOn: "proposal", page: TAILORA, source: PETS_PRICE_SOURCE },
  ),
  row(
    "pets-paylink",
    "custom-software-development",
    "Tailora online payments",
    "pay links, boarding deposits and online payments through one licensed gateway (UPI and cards in India, KNET in Kuwait, cards in the Gulf)",
    25000,
    1500,
    "once",
    "1 to 2 weeks",
    { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: TAILORA, source: PETS_PRICE_SOURCE },
  ),
  row(
    "pets-apps",
    "app-development",
    "Pet parent app in the stores",
    "the same pet parent app in the App Store and Google Play, from the business's own developer accounts, with notifications",
    100000,
    5000,
    "once",
    "3 to 5 weeks, with store review",
    { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: SEVEN, listedOn: "proposal", page: TAILORA, source: PETS_PRICE_SOURCE },
  ),

  /* the construction ERP proposal, Lintora (11 Oct 2026, docs/research/construction-2026-10-11/pricing.md §7): the core
     is the founder's from USD 1,500, the rest on Odanta's ladder or the list's rungs; every row printed on the Lintora
     proposal alone (`listedOn: "proposal"`) until the founder releases the page (PD13). The e-invoicing connections,
     Kuwait's payroll file and hosting inside a Gulf country are quoted, so they have no row */
  row(
    "construction-core",
    "erp-development",
    "Lintora Core",
    "a construction ERP, a ready product on the Xale platform: one company and office, any number of projects, sites and users, the staff, site and client web apps, live view at one site, 3 months of hosting",
    140000,
    5500,
    "once",
    "within 8 weeks",
    {
      detail: "One company, on the Xale platform",
      dinar: { kwd: 450, omr: 550, bhd: 550 },
      markets: SEVEN,
      listedOn: "proposal",
      page: CONSTRUCTION,
      source: CONSTRUCTION_PRICE_SOURCE,
    },
  ),
  row(
    "construction-care",
    "erp-development",
    "Lintora care with hosting",
    "care and hosting for one company: hosting in your country's region, daily backups of data and files, security updates and fixes, live view at one site; storage above the quoted allowance at cost",
    3000,
    500,
    "month",
    "from month 4",
    {
      detail: "Hosting included, one company",
      dinar: { kwd: 40, omr: 50, bhd: 50 },
      markets: SEVEN,
      listedOn: "proposal",
      page: CONSTRUCTION,
      includesHosting: true,
      source: CONSTRUCTION_PRICE_SOURCE,
    },
  ),
  row(
    "construction-branch",
    "erp-development",
    "Lintora: each further branch",
    "each further branch or region: its number series, stores, bank accounts, staff and reports, with one view across branches",
    25000,
    1500,
    "once",
    "about 1 week",
    { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
  row(
    "construction-company",
    "erp-development",
    "Lintora: each further company",
    "each further company in your group: its own books, tax numbers, letterheads and number series, with shared lists and one login",
    50000,
    2500,
    "once",
    "1 to 2 weeks",
    { dinar: { kwd: 200, omr: 250, bhd: 250 }, markets: SEVEN, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
  row(
    "construction-site-view",
    "erp-development",
    "Live site view: each further site",
    "live view from the site's own cameras for each further active site: on demand, snapshots, time-lapse and a viewing log, up to 8 cameras on one recorder; the relay box at cost",
    1000,
    250,
    "month",
    "from the month the site connects",
    { dinar: { kwd: 20, omr: 25, bhd: 25 }, markets: SEVEN, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
  // its rupee figure is never printed (Gulf payroll only; India's statutory payroll is in the core): GULF6
  row(
    "construction-payroll-gcc",
    "erp-development",
    "Gulf payroll pack, one country",
    "one Gulf country's payroll: its wage protection salary file, end of service gratuity, leave salary, air tickets and the summer midday window in attendance",
    100000,
    5000,
    "once",
    "3 to 4 weeks, with a test file at your bank",
    { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: GULF6, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
  // its rupee figure is never printed (Arabic is for Gulf companies; quoted on request in India): GULF6
  row(
    "construction-arabic",
    "erp-development",
    "Lintora in Arabic",
    "Arabic for staff, site teams and clients: right-to-left screens, Arabic and English quotations, orders, payment certificates, statements and letters, with a native Arabic writer",
    200000,
    10000,
    "once",
    "4 to 6 weeks",
    { dinar: { kwd: 800, omr: 1000, bhd: 1000 }, markets: GULF6, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
  row(
    "construction-sales",
    "erp-development",
    "Developer sales",
    "unit sales for developers: the unit grid, bookings, payment plans, demand letters after each certified stage, buyer ledger, brokers and the buyer portal; RERA reports in India",
    200000,
    10000,
    "once",
    "4 to 6 weeks",
    { dinar: { kwd: 800, omr: 1000, bhd: 1000 }, markets: SEVEN, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
  row(
    "construction-paylink",
    "erp-development",
    "Lintora online payments",
    "pay links and online payments for client bills through one licensed gateway (UPI and cards in India, KNET in Kuwait, cards in the Gulf)",
    25000,
    1500,
    "once",
    "1 to 2 weeks",
    { dinar: { kwd: 120, omr: 150, bhd: 150 }, markets: SEVEN, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
  row(
    "construction-apps",
    "app-development",
    "Client app in the stores",
    "the same client app in the App Store and Google Play, from the company's own developer accounts, with notifications",
    100000,
    5000,
    "once",
    "3 to 5 weeks, with store review",
    { dinar: { kwd: 400, omr: 500, bhd: 500 }, markets: SEVEN, listedOn: "proposal", page: CONSTRUCTION, source: CONSTRUCTION_PRICE_SOURCE },
  ),
];

export function getPrice(id: PriceId): Price {
  const p = prices.find((x) => x.id === id);
  if (!p) throw new Error(`src/content/prices.ts has no price "${id}"`);
  return p;
}

/** Every price id, for the lint and the tests */
export const PRICE_IDS: readonly PriceId[] = prices.map((p) => p.id);

/** The rows /pricing prints and its OfferCatalog offers (every row but those only an open proposal prints) */
export const listedPrices: readonly Price[] = prices.filter((p) => p.listedOn !== "proposal");

/** A service's prices, in the list's order */
export const pricesFor = (service: ServiceSlug): Price[] => prices.filter((p) => p.service === service);

/**
 * The one "from" price per IT service that a single line names (llms.txt's
 * IT prices block): the smallest build each page sells, IT support's plan
 */
export const LEAD_PRICE: Partial<Record<ServiceSlug, PriceId>> = {
  "web-development": "web-site",
  "ecommerce-development": "store-shopify",
  "custom-software-development": "sw-tool",
  "app-development": "app",
  "crm-development": "crm-focused",
  "erp-development": "erp-first",
  "ai-automation": "ai-workflow",
  "it-support": "it-support",
};

/* ———————————————— shared lines (IT plan §17.2) ———————————————— */

/** Every price is before tax */
export const TAX_LINE = "before GST (18%) in India and before VAT where it applies in the Gulf";

/** Beside AED prices (D38) */
export const AED_VAT_NOTE = "excl. UAE VAT where applicable";

/** What is never in a price: usage, billed at cost in the client's name */
export const AT_COST =
  "Hosting, domains, store and app fees, Meta's message fees, call minutes, model usage and licences are billed at cost, in your name.";

/** The next price review (D56; IT plan §15.1) */
export const REVIEW_ON = "2027-01-09";

/**
 * Beside the SAR figures of the CRM, ERP and quotation rows on /pricing
 * (Critic, proof 5). Read 9 Oct 2026 on zatca.gov.sa: the Wave 25 news item
 * of 24 Jul 2026 ("all taxpayers whose revenues subject to VAT exceeded (SAR
 * 187,500) during 2022, 2023, 2024 or 2025", integrated "by no later than
 * February 1, 2027") and the VAT Implementing Regulations (ZATCA's English
 * translation, eighth edition, 9 Nov 2021), Article 53(5): "A Tax Invoice
 * must include the following details in Arabic, in addition to any other
 * language also shown on the Tax Invoice as a translation" (and Article
 * 66(2)). Re-read both before the date or threshold is printed anywhere else.
 */
export const SAR_EINVOICE_NOTE =
  "Saudi Arabia: tax invoices must be in Arabic, and VAT-registered businesses whose VAT-subject revenue passed SAR 187,500 in any year from 2022 to 2025 must connect to ZATCA's Fatoora platform by 1 February 2027 (ZATCA, read 9 Oct 2026). We scope both with your e-invoicing provider and a native Arabic writer before we quote.";

/** The one Gulf sentence under /pricing's first table (Critic, proof 12 and SEO 4) */
export const GULF_PRICE_NOTE =
  "Gulf prices are fixed figures set for Gulf projects, the same number in dirhams, Qatari riyals and Saudi riyals, never a live conversion of the rupee price. Your quote lists what the project includes, such as meetings in UAE hours, the payment gateways it needs and the VAT fields on its invoices.";

/* ———————————————— the two ways to pay (Xale as the platform; the founder, 13 Oct 2026) ———————————————— */

/**
 * The second way to pay, in words alone (the founder, 13 Oct 2026: "Pricing keep to what xale says"): a build taken
 * as a subscription runs on one of Xale's own plans. "Per workspace", "every feature included" and "no per-user
 * licence" are xale.in/pricing's own words (read 13 Oct 2026). Never a figure, of ours or of Xale's. The page that
 * prints it links "Xale's pricing page" to https://www.xale.in/pricing, once (scripts/data/xale-urls.txt).
 */
export const SUBSCRIPTION_LINE =
  "As a subscription, it runs on one of Xale's own plans: priced per workspace, with every feature included and no per-user licence, as Xale's pricing page lists them.";

/** The founder's line for an enterprise deployment (13 Oct 2026): never a figure, printed after SUBSCRIPTION_LINE */
export const ENTERPRISE_LINE = "Enterprise custom deployment and enterprise pricing are available on request.";

/* ———————————————— the dental proposal's lines (11 Oct 2026, plan §6.1, §6.4, §6.7) ———————————————— */

/**
 * How every dinar and rial figure is set (plan §6.1; a unit test, scripts/it-services.test.mjs, reproduces each
 * one from its AED figure): the AED figure's dollar value (AED / 3.6725, the dirham's peg) at each currency's
 * rate to the dollar, rounded down to the first of `steps` that lands within `maxBelow` (5%) of the exact value:
 *   exact = (aed / 3.6725) * usdPegs[c]; for step of [50, 10, 5]: v = floor(exact / step) * step; if (v >= exact * 0.95) return v
 * Fixed figures, never a live conversion: re-set only at the price review (REVIEW_ON).
 * kwd: the Central Bank of Kuwait's rate, 308.150 fils (KWD 0.308150) to the US dollar, "Exchange Rates, Updated:
 * Thu 08.10.2026" on cbk.gov.kw's home page, read on 11 Oct 2026 (the build day). At 0.305 to 0.309 every printed
 * KWD figure holds (core KWD 400); at 0.310 the core would become KWD 420. OMR and BHD are pegged (0.3845, 0.376).
 */
export const DINAR_RULE = {
  set: "2026-10-11",
  usdPegs: { omr: 0.3845, bhd: 0.376, kwd: 0.30815 },
  steps: [50, 10, 5],
  maxBelow: 0.05,
} as const;

/** Beside an open proposal's seven-market table (plan §6.1 item 4): never "the price depends on your country" */
export const GULF_DINAR_NOTE =
  "Gulf prices are fixed figures set for Gulf projects, never a live conversion of the rupee price: one value across the Gulf, the same number in dirhams, Qatari riyals and Saudi riyals, and its own figure in Kuwaiti dinars, Omani rials and Bahraini dinars.";

/** Where care includes hosting (`includesHosting`, Odanta's care): usage only, in place of AT_COST (plan §6.4, site.md S4) */
export const AT_COST_USAGE =
  "Meta's message fees, SMS and email fees, call minutes, AI model usage and payment gateway fees are billed at cost, in your name.";
