/**
 * Industry website pages (founder, 28 Oct 2026: "based on these websites, plan seo pages like how we did for crm, then make
 * that live too"). One page per industry, the website counterpart of the software proposals (/proposals): what a site in
 * that industry has to do and what we build for each need, the concept builds as live samples (labelled as concept
 * builds, never as clients), real client work in that industry in its own case study's words, notes for the Gulf and
 * Kerala with dated sources, prices from src/content/prices.ts, what is included, the process and informational FAQs.
 *
 * Each page owns the industry head term ("car rental website design"); the concept write-ups at /projects/<slug> keep the
 * city terms ("car rental website design dubai") and sit under it as samples. Indexable while its substance holds
 * (gates.ts industryWebPageIndexable). Plan: docs/research/gcc-web-2026-10-27/plan.md §7.
 */
import type { FAQ, Step } from "@/content/types";
import type { PriceId } from "@/content/prices";
import type { GccSource } from "@/content/gcc-web";
import carRental from "./car-rental";
import college from "./college";
import school from "./school";
import coaching from "./coaching";
import construction from "./construction";
import realEstate from "./real-estate";
import restaurant from "./restaurant";
import hotel from "./hotel";
import clinic from "./clinic";
import jewellery from "./jewellery";
import lawFirm from "./law-firm";
import gym from "./gym";
import travel from "./travel";
import ayurveda from "./ayurveda";

export interface IndustryWebPage {
  /** Route segment at the root, e.g. "car-rental-website-design" */
  slug: string;
  /** "Car rental", "Colleges and universities" */
  industry: string;
  keyword: string;
  /** The SEO-KEYWORDS row's title, verbatim; 47 characters or fewer gets " | Marketlube", at most 60 */
  title: string;
  metaDescription: string;
  /** Footer and link label ("Car rental websites") */
  navLabel: string;
  eyebrow: string;
  /** The big display lines of the H1 */
  tagline: string[];
  /** The keyword line inside the H1 */
  h1: string;
  /** Answer capsule: what we build for this industry, for whom (Gulf and Kerala), from where (Calicut) */
  summary: string;
  /**
   * The hero's "At a glance" block, 5 or 6 rows, values short (aim for under 40 characters). Every page has a "Samples"
   * row (names the builds and says concept build or concept builds) and a "Team" row ("Calicut, Kerala; no Gulf office")
   */
  facts: { label: string; value: string }[];
  introTitle: string;
  /** Paragraphs separated by a blank line */
  intro: string;
  needsTitle: string;
  /**
   * Like the proposals' needs: what the business needs, the feature we build, and what you get.
   *   need     the h3: a short headline, 80 characters or fewer (aim for 40 to 65), one claim, no citation
   *   why      optional: the reasoning, rule or citation behind it, shown under the headline as body text
   *   feature  "What we build:", a sentence that ends with a full stop
   * (scripts/industry-web.test.mjs holds the length and full-stop rules)
   */
  needs: { need: string; why?: string; feature: string; youGet: string[]; source?: GccSource }[];
  pagesTitle: string;
  /** The site map we usually build for this industry */
  pages: { name: string; body: string }[];
  marketsTitle: string;
  /** What changes in the Gulf and in Kerala, sourced where it is a rule */
  markets: { market: string; body: string; source?: GccSource }[];
  samplesTitle: string;
  /** Concept build slugs (src/content/concept-builds.ts) that show this industry */
  concepts: string[];
  /**
   * Real client work in this industry only (case-study slugs), one line each in the case study's own words. `position`
   * is the picture's CSS object-position where it is cropped (the hero wall's tiles, and the 16:10 cards when a page has
   * two or more); left out, the wall crops from the top left and a card from the top centre. A page's only item is
   * shown whole, in its own ratio (a portrait picture keeps the 16:10 frame and its position).
   */
  work?: { caseStudy: string; line: string; image: { src: string; alt: string; width: number; height: number; position?: string } }[];
  workTitle?: string;
  pricesTitle: string;
  prices: PriceId[];
  /** One or two sentences under the prices: tax, what the quote lists, what moves the price for this industry */
  priceNote: string;
  included: string[];
  notIncluded: string[];
  process: Step[];
  faqs: FAQ[];
  /** Further reading on our site: posts, country pages, service pages (internal paths only) */
  related: { text: string; href: string }[];
  /** Further sources beyond the needs' and markets' own (they are listed automatically) */
  sources: GccSource[];
  /** ISO date of the last described content change */
  updated?: string;
}

/* The pages, one file each (written in parallel, 28 Oct 2026); the order is the hub's and llms.txt's */
export const industryWebPages: IndustryWebPage[] = [carRental, college, school, coaching, construction, realEstate, restaurant, hotel, clinic, jewellery, lawFirm, gym, travel, ayurveda];

export function getIndustryWebPage(slug: string): IndustryWebPage | undefined {
  return industryWebPages.find((p) => p.slug === slug);
}

/**
 * The word on the hero wall's colour tile and the share card ("car rental", "colleges"). Construction says "builders":
 * "construction" ran almost edge to edge on the tile (design review, 28 Oct 2026)
 */
const WORDS: Record<string, string> = {
  "car-rental-website-design": "car rental",
  "college-website-design": "colleges",
  "school-website-design": "schools",
  "coaching-centre-website-design": "coaching",
  "construction-website-design": "builders",
  "real-estate-website-design": "real estate",
  "restaurant-website-design": "restaurants",
  "hotel-website-design": "hotels",
  "clinic-website-design": "clinics",
  "jewellery-website-design": "jewellery",
  "law-firm-website-design": "law firms",
  "gym-website-design": "gyms",
  "travel-agency-website-design": "travel",
  "ayurveda-website-design": "ayurveda",
};

export const industryWord = (page: IndustryWebPage): string => WORDS[page.slug] ?? page.industry.split(/[\s,]+/)[0].toLowerCase();
