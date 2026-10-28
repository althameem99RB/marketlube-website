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
 *   - Our own ventures and stakes never count toward a city or market gate
 *     (SpiderWorks plan 24b-3, D53d): products (case studies of kind
 *     "Product": Xale, ReelsBuddy) never count on a city-service page, and
 *     projects flagged `ownStake` (Xale's /work row; The Healthy Sugar
 *     Company, in which our co-founder is a small partner) never count
 *     toward localProof, even once their location is verified.
 *   - City-service pages (src/content/city-pages.ts, BRIEF A13; the Calicut
 *     web page since 7 Oct 2026): ≥3 published case studies for the page's
 *     service whose client place, as the case study prints it from the
 *     client's own site or listing, is the city or its region (Calicut
 *     counts Malabar, SEO-KEYWORDS §1.3). The founder's confirmation of
 *     those cities is tracked in FOUNDER-CHECKLIST W3P-1.
 *   - Service pages with `proofGate` (push 25: the ERP and app pages, and
 *     every new service page from now on): ≥3 distinct proof subjects, the
 *     published case studies that list the service and the page's own proof
 *     notes, each subject once (serviceProof). Own builds count there,
 *     labelled as ours (D54), never toward a city or market gate.
 *   - Buyer pages under an industry (src/content/industries/segments.ts,
 *     push 23; PRACTICES §2.4, KEYWORDS §1.4a): an indexable industry, a
 *     recorded intent check, ≥2 published CLIENT case studies in the
 *     industry tagged with the buyer, and ≥3 proof points in all: those case
 *     studies, the real projects that are part of them and their published
 *     brand studies. Concepts, proposals, products (Xale) and Xale's
 *     customers never count.
 *
 * Pure: imports content only (no React, no Next, no env), so every server
 * module can use it. Never import it into a "use client" file.
 */
import type { CityPage, CityProof, IndustrySegment, IndustrySlug, Location, Market, Project, Service } from "@/content/types";
import { realProjects } from "@/content/projects/real";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { conceptBuilds } from "@/content/concept-builds";
import { brandStudies, brandStudyPath, type BrandStudy } from "@/content/brand-studies";
import { getSegment, segmentOfPath } from "@/content/industries/segments";
import type { GccWebPage } from "@/content/gcc-web";
import type { IndustryWebPage } from "@/content/industry-web";

/* ———————————————— thresholds ———————————————— */

/** SEO-KEYWORDS §1.4: ≥2 real projects or one published case study at launch */
export const INDUSTRY_MIN_REAL = 2;
/** SEO-PRACTICES §2.4 / KEYWORDS §1.3: ≥3 real projects with a verified local client location */
export const LOCAL_MIN_REAL = 3;
/** SEO-PRACTICES §2.2 / KEYWORDS §1.5: cap on indexed commercial city/market pages on .in */
export const MAX_INDEXED_GEO_PAGES = 12;
/** PRACTICES §2.4 / KEYWORDS §1.4a: published client case studies a buyer page needs, tagged with its buyer */
export const SEGMENT_MIN_CLIENTS = 2;
/** ...and proof points in all (those case studies, their real projects and their published brand studies) */
export const SEGMENT_MIN_PROOF = 3;

/** A real project whose client location the founder has confirmed */
export function hasVerifiedLocation(p: Project): boolean {
  return p.real === true && p.locationVerified === true;
}

/** A verified-location project that may count toward a city or market gate: never our own venture or stake (24b-3, D53d) */
export function countsTowardLocalGate(p: Project): boolean {
  return hasVerifiedLocation(p) && !p.ownStake;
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

/**
 * A service page's distinct proof subjects (push 25, IT plan §17.3; Critic,
 * proof 6: count subjects, not rows, so a project with both a case study
 * and a proof note counts once): each published case study that lists the
 * service, keyed by its URL, then each of the page's `proofNotes` not
 * already counted, keyed by its `href` (a note with no `href` is its own
 * subject). Own builds count here, labelled as ours (D54), and never
 * toward a city or market gate (cityPageProof and localProof don't read
 * them). Concepts never count: they are neither case studies nor notes.
 */
export const SERVICE_MIN_PROOF = 3;
export function serviceProof(s: Service): number {
  const keys = new Set<string>();
  for (const c of caseStudies) if (caseStudyIndexable(c) && c.services.includes(s.slug)) keys.add(`/case-studies/${c.slug}`);
  for (const n of s.proofNotes ?? []) keys.add(n.href ?? `note:${n.title}`);
  return keys.size;
}

/**
 * Whether a service page may be indexed. `indexable: false` holds a page
 * out whatever its proof. A page with `proofGate` (every new service page
 * from push 25: the ERP and app pages) is indexable only at
 * SERVICE_MIN_PROOF distinct subjects (serviceProof). The app page's gate is
 * D22's (founder, 8 Oct 2026): three app builds described on the page with
 * their labels, each counted once; ZAJEL counts for its published
 * development support, and UI design alone is not app development. Older
 * pillars keep today's rule: open unless held.
 */
export function serviceIndexable(s: Service): boolean {
  if (s.indexable === false) return false;
  return s.proofGate ? serviceProof(s) >= SERVICE_MIN_PROOF : true;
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
  const verified = realProjects.filter(countsTowardLocalGate);
  if (isGulfPage(loc)) return verified.filter((p) => loc.markets.includes(p.market));
  return verified.filter((p) => locationMatches(p.location, loc.city));
}

/** Real projects with a verified location in a city (future city-service pages, A13) */
export function verifiedCityProjects(city: string): Project[] {
  return realProjects.filter((p) => countsTowardLocalGate(p) && locationMatches(p.location, city));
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
    // a client case study only: our own products (Xale, ReelsBuddy) never count toward a city gate (24b-3, D53d)
    if (!cs || cs.kind !== "Client" || !caseStudyIndexable(cs) || !cs.services.includes(page.service)) return false;
    const words = row.place.toLowerCase().split(/[^a-z]+/).filter(Boolean);
    return words.some((w) => region.includes(w));
  });
}

/** Below ≥ 3 counted proofs the page renders noindex and leaves the sitemap, llms.txt and the footer */
export function cityPageIndexable(page: CityPage): boolean {
  return cityPageProof(page).length >= LOCAL_MIN_REAL;
}

/* ———————————————— buyer pages under an industry (push 23) ———————————————— */

/** Two names for one client: one's words start the other's ("Clarix Education" and "Clarix Education") */
const sameClient = (a: string, b: string) => {
  const [x, y] = [a, b].map((s) => s.toLowerCase().trim());
  return x.startsWith(y) || y.startsWith(x);
};

/**
 * What counts toward a buyer page's gate: `clients`, the published client
 * case studies in its industry tagged with its buyer (CaseStudy.segments),
 * and `points`, the paths of every proof point: those case studies, the
 * real projects that are part of them (`caseStudy` or `story`) and the
 * published brand studies of the same clients. Concepts (real: false),
 * proposals and products never count, and neither do Xale's customers
 * (Xale is a product: its "Used by" list is never a client of ours).
 */
export function segmentProof(seg: Pick<IndustrySegment, "industry" | "slug">): { clients: CaseStudy[]; points: string[] } {
  const clients = caseStudies.filter(
    (c) => caseStudyIndexable(c) && c.kind === "Client" && c.industry.slug === seg.industry && (c.segments ?? []).includes(seg.slug),
  );
  const ids = new Set<string>(clients.map((c) => c.slug));
  const projects = realProjects.filter(
    (p) => p.real === true && ((p.caseStudy !== undefined && ids.has(p.caseStudy)) || (p.story !== undefined && ids.has(p.story))),
  );
  const books = brandStudies.filter(
    (b) => brandStudyIndexable(b) && !b.proposal && clients.some((c) => sameClient(b.name, c.name)),
  );
  return {
    clients,
    points: [
      ...clients.map((c) => `/case-studies/${c.slug}`),
      ...projects.map((p) => `/work/${p.slug}`),
      ...books.map((b) => brandStudyPath(b.slug)),
    ],
  };
}

/**
 * A buyer page may be indexed: its industry is, its intent check is
 * recorded, and its proof holds (≥ 2 tagged client case studies, ≥ 3 proof
 * points). Below it the page renders noindex and leaves the sitemaps,
 * llms.txt, the hub's card, /industries and every case study's credits.
 */
export function segmentIndexable(seg: IndustrySegment): boolean {
  const { clients, points } = segmentProof(seg);
  return (
    industryIndexable(seg.industry) &&
    /^\d{4}-\d{2}-\d{2}$/.test(seg.intentCheck.date) &&
    clients.length >= SEGMENT_MIN_CLIENTS &&
    points.length >= SEGMENT_MIN_PROOF
  );
}

/**
 * Whether copy that links `href` must show it as plain text because it is a
 * buyer page below its gate (LinkedText, MultiLinkedText, CopyLink, the
 * hub's buyer blocks), as a post that isn't public yet is held. A buyer
 * page's address with no entry in src/content/industries/segments.ts (a typo,
 * or a page not built) throws, so the build fails instead of linking a 404.
 */
export function isHeldSegmentPath(href: string): boolean {
  const at = segmentOfPath(href);
  if (!at) return false;
  const seg = getSegment(at.industry, at.slug);
  if (!seg)
    throw new Error(
      `page copy links ${href}, but /industries/${at.industry}/${at.slug} is not a buyer page in src/content/industries/segments.ts`,
    );
  return !segmentIndexable(seg);
}

/**
 * The Gulf country web development pages (src/content/gcc-web/; founder, 27 Oct 2026). Indexable by his decision,
 * which set aside for these six pages the local-proof rule the market and city pages keep (LOCAL_MIN_REAL; SEO-KEYWORDS
 * rules 4 and 5). What stays a gate is substance, so a thin twin never ships: at least five needs with a dated source,
 * at least one note per place it names, and either real work or a concept build to show. Concept builds still never
 * count as proof: they are shown as concept builds, and no other gate reads them.
 */
export function gccWebPageIndexable(page: GccWebPage): boolean {
  const sourced = page.needs.filter((n) => n.source && n.source.url.startsWith("https://")).length;
  const shows = page.concepts.length > 0 || (page.work?.length ?? 0) > 0;
  return sourced >= 5 && page.placeNotes.length >= Math.min(page.places.length, 3) && shows;
}

/**
 * The industry website pages (src/content/industry-web/; founder, 28 Oct 2026). Not location pages, so no local-proof
 * rule applies; the gate is substance, so a thin twin never ships: at least six needs, at least three facts with a dated
 * https source (needs, market notes and further sources together), a site map of six pages or more, four FAQs or more,
 * a price row, and either real work or a concept build to show. Concept builds still never count as proof. Only what
 * the page can render counts as something to show: a concept slug with a build in src/content/concept-builds.ts, and
 * work whose case study exists (the template drops the rest).
 */
export function industryWebPageIndexable(page: IndustryWebPage): boolean {
  const sources = [...page.needs.map((n) => n.source), ...page.markets.map((m) => m.source), ...page.sources];
  const sourced = sources.filter((s) => s && s.url.startsWith("https://")).length;
  const concepts = page.concepts.filter((slug) => conceptBuilds.some((c) => c.slug === slug)).length;
  const work = (page.work ?? []).filter((w) => caseStudies.some((c) => c.slug === w.caseStudy)).length;
  const shows = concepts > 0 || work > 0;
  return page.needs.length >= 6 && sourced >= 3 && page.pages.length >= 6 && page.faqs.length >= 4 && page.prices.length > 0 && shows;
}
