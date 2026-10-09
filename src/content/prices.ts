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
  | "it-support";

/** The four markets a price is printed for: India in rupees, the Gulf in one figure across dirhams, Qatari riyals and Saudi riyals */
export type Currency = "INR" | "AED" | "QAR" | "SAR";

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
}

/** The source line of every price below */
export const PRICE_SOURCE = "Marketlube IT price list, 9 Oct 2026 (pricing delegated by the founder, 8 Oct 2026)";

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
  { detail, extra }: Pick<Price, "detail" | "extra"> = {},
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
    source: PRICE_SOURCE,
  };
}

/** The price list, in /pricing's order (IT plan §17.2; 21 "from" prices) */
export const prices: readonly Price[] = [
  row("web-site", "web-development", "Business website", "a custom-designed business website, up to 8 pages", 60000, 8000, "once", "4 to 8 weeks", {
    detail: "Custom design, up to 8 pages",
    extra: { per: "page", inr: 5000, gulf: 500 },
  }),
  row("web-nextjs", "web-development", "Next.js website with a CMS", "a custom Next.js site with a headless CMS, up to 15 pages", 200000, 15000, "once", "8 to 14 weeks", {
    detail: "Headless CMS, up to 15 pages",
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
  row(
    "erp-first",
    "erp-development",
    "ERP: first module",
    "the first module with the foundation (users, roles, branches, audit log, backups)",
    400000,
    20000,
    "once",
    "8 to 12 weeks",
    { detail: "Roles, branches, audit log and backups" },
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
  row("ai-step", "ai-automation", "Workflow with an AI step", "a workflow with an AI step and an approval screen", 50000, 2500, "once", "2 to 4 weeks", {
    detail: "With an approval screen",
  }),
  row("ai-whatsapp", "ai-automation", "WhatsApp chatbot", "a WhatsApp chatbot on the official API, with hand-over to a person", 50000, 4000, "once", "2 to 3 weeks", {
    detail: "On the official API, with hand-over to a person",
  }),
  row("ai-assistant", "ai-automation", "Assistant on your own data", "an assistant that answers from your own data", 150000, 8000, "once", "4 to 6 weeks"),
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
    { detail: "One call flow in English or Malayalam, on your existing telephony" },
  ),
  row("care-web", "web-development", "Website care plan", "the website care plan, billed yearly", 3000, 500, "month", "starts within a week", {
    detail: "Billed yearly",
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
    { detail: "On larger builds, typically 15 to 20% of the build a year" },
  ),
  row("it-support", "it-support", "IT support", "IT support for up to 10 users, remote first", 8000, 800, "month", "starts within a week", {
    detail: "Up to 10 users, remote first",
    extra: { per: "user", inr: 600, gulf: 60 },
  }),
];

export function getPrice(id: PriceId): Price {
  const p = prices.find((x) => x.id === id);
  if (!p) throw new Error(`src/content/prices.ts has no price "${id}"`);
  return p;
}

/** Every price id, for the lint and the tests */
export const PRICE_IDS: readonly PriceId[] = prices.map((p) => p.id);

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
