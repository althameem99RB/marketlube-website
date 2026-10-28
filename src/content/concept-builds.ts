/**
 * Concept builds (founder, 27 Oct 2026: "add some real looking projects ... car rental companies in dubai, saudi,
 * college websites ... academy websites, or construction company websites ... with live preview link from
 * marketlube.in/projects"). Each is a real, working website that Marketlube designed and built for a FICTIONAL
 * brand, to show what we build for one industry in one market.
 *
 * Honesty rules (docs/research/gcc-web-2026-10-27/plan.md §2):
 *   - Never client work: not in /work, the case studies or any proof list, and never counted as proof. The one gate
 *     that reads them is the Gulf country pages' substance check (src/lib/gates.ts gccWebPageIndexable), where a
 *     concept build counts only as "something to open" beside the sourced needs, never as a client. No metrics,
 *     testimonials, ratings, awards or results, here or in the demos (a demo's own figures are part of the fiction).
 *   - Labelled everywhere: the write-up's title, hero, alt text, share card and schema say "concept build", and
 *     every demo page carries the kit's bar ("Concept build by Marketlube. <Brand> is not a real company.").
 *   - The demos (public/demos/<slug>/, shown at /projects/<slug>/live) are noindex on every host
 *     (next.config.ts); only the write-ups at /projects/<slug> and the hub at /projects are indexable.
 *   - Brand names were checked against real businesses in each market (the briefs record the searches:
 *     docs/research/gcc-web-2026-10-27/concepts/<slug>.md). Contact details in the demos cannot reach anyone.
 */
import type { FAQ } from "@/content/types";
import shots from "./concept-builds/shots.json";
import carRentalDubai from "./concept-builds/car-rental-website-dubai";
import collegeDubai from "./concept-builds/college-website-dubai";
import schoolAbuDhabi from "./concept-builds/school-website-abu-dhabi";
import restaurantDubai from "./concept-builds/restaurant-website-dubai";
import realEstateDubai from "./concept-builds/real-estate-website-dubai";
import carRentalRiyadh from "./concept-builds/car-rental-website-riyadh";
import buildJeddah from "./concept-builds/construction-company-website-jeddah";
import abayaRiyadh from "./concept-builds/abaya-store-website-riyadh";
import fitoutDoha from "./concept-builds/contracting-company-website-doha";
import lawDoha from "./concept-builds/law-firm-website-doha";
import carRentalKuwait from "./concept-builds/car-rental-website-kuwait";
import gymKuwait from "./concept-builds/gym-website-kuwait";
import trainingBahrain from "./concept-builds/training-academy-website-bahrain";
import jewelleryBahrain from "./concept-builds/jewellery-website-bahrain";
import buildMuscat from "./concept-builds/construction-company-website-muscat";
import resortSalalah from "./concept-builds/resort-website-salalah";
import collegeKochi from "./concept-builds/college-website-kochi";
import coachingCalicut from "./concept-builds/coaching-academy-website-calicut";
import buildersCalicut from "./concept-builds/builders-website-calicut";
import clinicKochi from "./concept-builds/clinic-website-kochi";
import travelKerala from "./concept-builds/travel-agency-website-kerala";
import ayurvedaKerala from "./concept-builds/ayurveda-centre-website-kerala";

export type ConceptMarket = "uae" | "ksa" | "qatar" | "kuwait" | "bahrain" | "oman" | "kerala";

export type ConceptShot = {
  /** public path of the picture */
  src: string;
  width: number;
  height: number;
};

export type ConceptBuild = {
  /** The write-up's path (/projects/<slug>) and the demo's folder (public/demos/<slug>/) */
  slug: string;
  /** The fictional brand */
  brand: string;
  /** Its Arabic name (Gulf concepts) */
  brandAr?: string;
  /** The brand's own tagline, as it appears on the demo */
  tagline: string;
  /** "Car rental", "College", "Construction" ... (the hub's filter) */
  industry: string;
  /** What the site is, in the H1's kicker and the titles: "car rental website" */
  kind: string;
  city: string;
  country: string;
  market: ConceptMarket;
  /** <title> (with " | Marketlube" appended unless too long) and the H1 kicker */
  title: string;
  description: string;
  kicker: string;
  /** Two or three sentences: what we built, for whom, and that it is a concept build */
  summary: string;
  /** The design decisions, in plain words */
  decisions: { title: string; body: string }[];
  /** The homepage's sections, top to bottom */
  sections: string[];
  /** The interactions and features worth naming */
  features: string[];
  languages: string[];
  palette: { hex: string; name: string }[];
  fonts: string[];
  /** Libraries and techniques, with versions */
  stack: string[];
  /** Pictures for the write-up (public/concept-builds/<slug>/) */
  shots: {
    /** 1440 x 900, the top of the desktop page (also the hub card and the share card) */
    cover: ConceptShot;
    /** the share card source (JPEG, for next/og) */
    coverJpg: string;
    desktop: ConceptShot;
    mobile: ConceptShot;
    mobileTop: ConceptShot;
  };
  /** Pages of the demo besides index.html (for example ar.html) */
  extraPages?: { label: string; href: string }[];
  /** The country web development page this concept belongs to, when there is one */
  countryPage?: string;
  faqs?: FAQ[];
  /** ISO date the build was added */
  added: string;
};

/** A build's own entry (src/content/concept-builds/<slug>.ts); its pictures come from shots.json */
export type ConceptEntry = Omit<ConceptBuild, "shots">;

/**
 * The entries, in the hub's order within each market. A build is listed only once its pictures exist
 * (scripts/agent-tools/concept-shots.mjs writes shots.json), so a page never renders without them.
 */
const ENTRIES: ConceptEntry[] = [
  carRentalDubai,
  collegeDubai,
  schoolAbuDhabi,
  restaurantDubai,
  realEstateDubai,
  carRentalRiyadh,
  buildJeddah,
  abayaRiyadh,
  fitoutDoha,
  lawDoha,
  carRentalKuwait,
  gymKuwait,
  trainingBahrain,
  jewelleryBahrain,
  buildMuscat,
  resortSalalah,
  collegeKochi,
  coachingCalicut,
  buildersCalicut,
  clinicKochi,
  travelKerala,
  ayurvedaKerala,
];

const SHOTS = shots as Record<string, ConceptBuild["shots"] | undefined>;

export const conceptBuilds: ConceptBuild[] = ENTRIES.flatMap((e) => {
  const s = SHOTS[e.slug];
  return s ? [{ ...e, shots: s }] : [];
});

export const MARKET_NAMES: Record<ConceptMarket, string> = {
  uae: "UAE",
  ksa: "Saudi Arabia",
  qatar: "Qatar",
  kuwait: "Kuwait",
  bahrain: "Bahrain",
  oman: "Oman",
  kerala: "Kerala",
};

/** The market as it reads inside a sentence ("businesses in the UAE") */
export const MARKET_IN: Record<ConceptMarket, string> = { ...MARKET_NAMES, uae: "the UAE" };

export function getConceptBuild(slug: string): ConceptBuild | undefined {
  return conceptBuilds.find((c) => c.slug === slug);
}

/** "a" or "an" before a build's kind ("an abaya store website", "a car rental website"); every kind starts with a plain letter */
export const article = (word: string) => (/^[aeiou]/i.test(word.trim()) ? "an" : "a");
/** The same, capitalised, to open a sentence */
export const Article = (word: string) => (article(word) === "an" ? "An" : "A");

/** The live demo's public path */
export const livePath = (slug: string) => `/projects/${slug}/live`;
