/**
 * Proof gates — the ONE place that decides whether a page may be indexed
 * (docs/SEO-BUILD-BRIEF.md A8, SEO-PRACTICES.md §2.4, SEO-KEYWORDS.md §1.4 /
 * §1.5). Pages read these for their robots meta; the indexable-URL registry
 * (src/lib/indexable.ts) reads them for the sitemaps, llms.txt and the lint.
 * Same function on both sides, so a noindexed page can never be listed.
 *
 * Rules:
 *   - Concept projects (real: false) NEVER count toward any gate.
 *   - Industry: ≥2 real projects in the industry, OR ≥1 indexable case study
 *     or brand study for it (brand studies are published case studies).
 *   - Market / city pages: open unless the page is marked
 *     `gate: "local-proof"`. A gated India city page needs ≥3 real projects
 *     whose client location is VERIFIED and is that city (Calicut ≡
 *     Kozhikode; Kochi ≡ Cochin ≡ Ernakulam). A gated Gulf page needs ≥3 real
 *     projects with a verified location in the page's own market(s).
 *   - Nothing counts as a verified location until `locationVerified: true`
 *     is set on the project (the founder confirms client cities).
 *   - City-service pages (src/content/city-pages.ts, BRIEF A13; the Calicut
 *     web page since 7 Oct 2026): ≥3 published case studies for the page's
 *     service whose client place, as the case study prints it from the
 *     client's own site or listing, is the city or its region (Calicut
 *     counts Malabar, SEO-KEYWORDS §1.3). The founder's confirmation of
 *     those cities is tracked in FOUNDER-CHECKLIST W3P-1.
 *
 * Pure: imports content only (no React, no Next, no env), so every server
 * module can use it. Never import it into a "use client" file.
 */
import type { CityPage, CityProof, IndustrySlug, Location, Market, Project, Service } from "@/content/types";
import { realProjects } from "@/content/projects/real";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { brandStudies, type BrandStudy } from "@/content/brand-studies";

/* ———————————————— thresholds ———————————————— */

/** SEO-KEYWORDS §1.4: ≥2 real projects or one published case study at launch */
export const INDUSTRY_MIN_REAL = 2;
/** SEO-PRACTICES §2.4 / KEYWORDS §1.3: ≥3 real projects with a verified local client location */
export const LOCAL_MIN_REAL = 3;
/** SEO-PRACTICES §2.2 / KEYWORDS §1.5: cap on indexed commercial city/market pages on .in */
export const MAX_INDEXED_GEO_PAGES = 12;

/** A real project whose client location the founder has confirmed */
export function hasVerifiedLocation(p: Project): boolean {
  return p.real === true && p.locationVerified === true;
}

/* ———————————————— place matching ———————————————— */

const GULF: readonly Market[] = ["uae", "ksa", "qatar", "oman", "bahrain", "kuwait"];

/** Equivalent place names (SEO-PRACTICES §2.4) */
const PLACE_ALIASES: string[][] = [
  ["calicut", "kozhikode"],
  ["kochi", "cochin", "ernakulam"],
];

/** Every spelling that means the same place as `city` (lower case) */
export function placeNames(city: string): string[] {
  const c = city.trim().toLowerCase();
  return PLACE_ALIASES.find((group) => group.includes(c)) ?? [c];
}

/** Does a project's free-text location ("Kochi, Kerala") name this city? */
export function locationMatches(location: string, city: string): boolean {
  const words = location.toLowerCase().split(/[^a-z]+/).filter(Boolean);
  return placeNames(city).some((name) => words.includes(name));
}

/* ———————————————— gates ———————————————— */

/**
 * A /work page may be indexed: real work only, and not when the project's
 * proof lives on a case study (`caseStudy` set → that page owns the intent,
 * one intent → one URL). No project is held back (founder, 1 Oct 2026: "dont
 * hold from launch for furnix, no projects need hold back").
 */
export function projectIndexable(p: Project): boolean {
  return p.real === true && !p.caseStudy;
}

export function caseStudyIndexable(c: CaseStudy): boolean {
  return !c.noindex;
}

export function brandStudyIndexable(b: BrandStudy): boolean {
  return !b.noindex;
}

/** App development stays out until 2 shipped apps are documented (BRIEF A11) */
export function serviceIndexable(s: Service): boolean {
  return s.indexable !== false;
}

/** Real projects in an industry (concepts never count) */
export function realIndustryProjects(slug: IndustrySlug): Project[] {
  return realProjects.filter((p) => p.real === true && !p.industryUnconfirmed && p.industry === slug);
}

/** Indexable case studies + brand studies filed under an industry */
export function industryStudies(slug: IndustrySlug): number {
  return (
    caseStudies.filter((c) => caseStudyIndexable(c) && c.industry.slug === slug).length +
    brandStudies.filter((b) => brandStudyIndexable(b) && b.industry.slug === slug).length
  );
}

export function industryIndexable(slug: IndustrySlug): boolean {
  return realIndustryProjects(slug).length >= INDUSTRY_MIN_REAL || industryStudies(slug) >= 1;
}

/** Page is marked as needing local proof before it may be indexed */
export function locationGated(loc: Location): boolean {
  return loc.gate === "local-proof";
}

function isGulfPage(loc: Location): boolean {
  return loc.markets.length > 0 && loc.markets.every((m) => GULF.includes(m));
}

/** Real projects with a verified client location that count for this page */
export function localProof(loc: Location): Project[] {
  const verified = realProjects.filter(hasVerifiedLocation);
  if (isGulfPage(loc)) return verified.filter((p) => loc.markets.includes(p.market));
  return verified.filter((p) => locationMatches(p.location, loc.city));
}

/** Real projects with a verified location in a city (future city-service pages, A13) */
export function verifiedCityProjects(city: string): Project[] {
  return realProjects.filter((p) => hasVerifiedLocation(p) && locationMatches(p.location, city));
}

export function locationIndexable(loc: Location): boolean {
  if (!locationGated(loc)) return true;
  return localProof(loc).length >= LOCAL_MIN_REAL;
}

/* ———————————————— city-service pages (BRIEF A13) ———————————————— */

/**
 * The places a city-service page may count a client from: the city itself,
 * and for Calicut the rest of Malabar too (SEO-KEYWORDS §1.3: "a verified
 * Calicut/Malabar client location"; content-wave-3-plan §6.5).
 */
const CITY_REGION: Record<string, string[]> = {
  calicut: ["calicut", "kozhikode", "malappuram", "manjeri", "kannur", "kasaragod", "wayanad"],
};

/**
 * A city-service page's proof that counts (src/content/city-pages.ts): rows
 * whose case study is published (indexable), lists the page's service, and
 * whose client place, as the case study prints it, names the city or its
 * region. The places come from the case studies' own client facts (the
 * clients' sites and listings), recorded with their source on each row.
 */
export function cityPageProof(page: CityPage): CityProof[] {
  const region = CITY_REGION[page.city.trim().toLowerCase()] ?? placeNames(page.city);
  return page.proof.filter((row) => {
    const cs = caseStudies.find((c) => c.slug === row.caseStudy);
    if (!cs || !caseStudyIndexable(cs) || !cs.services.includes(page.service)) return false;
    const words = row.place.toLowerCase().split(/[^a-z]+/).filter(Boolean);
    return words.some((w) => region.includes(w));
  });
}

/** Below ≥ 3 counted proofs the page renders noindex and leaves the sitemap, llms.txt and the footer */
export function cityPageIndexable(page: CityPage): boolean {
  return cityPageProof(page).length >= LOCAL_MIN_REAL;
}
