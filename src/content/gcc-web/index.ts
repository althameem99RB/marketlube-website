/**
 * The Gulf country web development pages (founder, 27 Oct 2026: "plan more seo based pages for website developers
 * in dubai, in saudi, in different gcc locations"). One page per country, never per city (a grid of city pages is
 * Google's own doorway example): the UAE (Dubai first, with Abu Dhabi and Sharjah), Saudi Arabia (Riyadh, Jeddah,
 * Dammam), Qatar, Kuwait, Bahrain and Oman. Plan: docs/research/gcc-web-2026-10-27/plan.md.
 *
 * Rules every page keeps:
 *   - Honest about where we are: the team is in Calicut, Kerala, and has no office, licence or staff in the Gulf.
 *   - Different in substance from the other five: that country's payments, data law, VAT and e-invoicing, domain
 *     rules, language and working week, each with a dated official source (the Sources list prints them).
 *   - Real work only as real work (ZAJEL is the one Gulf website build); the concept builds appear as concept
 *     builds, never as clients and never as proof. The one gate that reads them is this page's substance check
 *     (gates.ts gccWebPageIndexable), where a concept build satisfies only "something to open".
 *   - Prices come from src/content/prices.ts (the Gulf figure, fixed; dinars only where a row sets them).
 *
 * Indexable by the founder's decision of 27 Oct 2026 (gates.ts gccWebPageIndexable), which set aside for these six
 * pages "proof before page" (SEO-KEYWORDS rule 5), rule 4 (Dubai intents reserved for marketlube.ae) and the IT
 * plan's "no Gulf country pages without clients". Reversal: noindex a page, or 301 the UAE page to marketlube.ae
 * once that site is live.
 */
import type { FAQ, Market, Step } from "@/content/types";
import type { PriceId } from "@/content/prices";
import uae from "./uae";
import ksa from "./ksa";
import qatar from "./qatar";
import kuwait from "./kuwait";
import bahrain from "./bahrain";
import oman from "./oman";

export type GccMarket = Exclude<Market, "kerala" | "india">;

export interface GccSource {
  /** The publisher and page, as a reader would cite it ("ZATCA, E-invoicing") */
  name: string;
  url: string;
  /** The day we read it ("27 Oct 2026") */
  read: string;
}

export interface GccWebPage {
  /** Route segment at the root, e.g. "website-development-company-dubai" */
  slug: string;
  market: GccMarket;
  /** "the United Arab Emirates" reads in sentences; this is the plain name ("United Arab Emirates") */
  country: string;
  /** "UAE", "Saudi Arabia", "Qatar" ... */
  countryShort: string;
  /** The places the page covers, the lead city first */
  places: string[];
  keyword: string;
  /** The SEO-KEYWORDS row's title, verbatim (absolute when it passes 47 characters) */
  title: string;
  metaDescription: string;
  /** Footer and link label ("Website development for the UAE") */
  navLabel: string;
  eyebrow: string;
  /** The big display lines of the H1 */
  tagline: string[];
  /** The keyword line inside the H1 */
  h1: string;
  /** Answer capsule: who builds, for whom, from where (Calicut), what is different */
  summary: string;
  /** The hero's "At a glance" block, 4 to 6 rows (currency, VAT, payments, data law, weekend, language) */
  facts: { label: string; value: string }[];
  introTitle: string;
  /** Paragraphs separated by a blank line */
  intro: string;
  needsTitle: string;
  /** What a business website there must handle, each with its source */
  needs: { title: string; body: string; source?: GccSource }[];
  placesTitle: string;
  placeNotes: { place: string; body: string }[];
  conceptsTitle: string;
  /** Concept build slugs (src/content/concept-builds.ts) for this country */
  concepts: string[];
  /** Real client work only (case-study slugs), with one line each in that case study's own words */
  work?: { caseStudy: string; line: string; image: { src: string; alt: string; width: number; height: number } }[];
  workTitle?: string;
  pricesTitle: string;
  prices: PriceId[];
  /** The page's currency: AED, QAR or SAR print the Gulf figure; KWD, BHD and OMR print it where the row sets dinars */
  currency: "AED" | "SAR" | "QAR" | "KWD" | "BHD" | "OMR";
  /** One or two sentences under the prices (VAT, what the quote lists) */
  priceNote: string;
  process: Step[];
  whyTitle: string;
  whyUs: Step[];
  faqs: FAQ[];
  /** Further sources beyond the needs' own (they are listed automatically) */
  sources: GccSource[];
  /** ISO date of the last described content change */
  updated?: string;
}

/* The pages, one file each (written in parallel, 27 Oct 2026); the order is the footer's */
export const gccWebPages: GccWebPage[] = [uae, ksa, qatar, kuwait, bahrain, oman];

export function getGccWebPage(slug: string): GccWebPage | undefined {
  return gccWebPages.find((p) => p.slug === slug);
}
