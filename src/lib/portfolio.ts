/**
 * The portfolio as one list (work plan 2.1): every piece of work the site
 * publishes, one entry per canonical page, so a new project, case study,
 * brand book or film reaches /work and every surface that reads this list
 * with no surface change.
 *
 * Sources, in this order: real projects that are not folded into a case
 * study; every linkable case study (ZAJEL keeps its one switch); every brand
 * study (the Welt proposal shown apart, never counted); one card for the AI
 * films page; concept projects on the review copy only.
 *
 * Decisions (plan 2.1, D1 to D9):
 *  - One card per canonical page (D1): cards link the page itself, no new
 *    URLs. /work stays the canonical; ?type= and ?industry= stay UI only.
 *  - Fold (D2): a project that is a chapter of a case study (`caseStudy`, or
 *    `story` while FOLD_STORY is on) shows through that study's card, which
 *    links the study. The chapter pages stay live, indexed and linked.
 *  - Chips (D4) come from each entry's own services through SERVICE_CHIP; a
 *    project keeps its hand-set categories (held to its services by the
 *    tests); a folded project adds its own; a case study whose branding its
 *    own brand book tells (`related`) leaves Branding to the book (D3); a
 *    chip whose service page is gated stays hidden (D5: Apps).
 *  - Order (D8): newest first by the day the work went on the site, spread
 *    so no two neighbours share a primary chip and one client never sits
 *    twice in a row; stable (no daily rotation: /work's HTML is cached).
 *  - Counted (D9): every real entry but the proposal. "Portfolio projects"
 *    is the length of countedEntries(), one number site-wide (stats.ts), and
 *    rises by itself when a case study or brand book is added.
 *
 * Data only, on purpose: it reads projects, case studies, brand studies,
 * locations, services and the AI films, never the slide library or a
 * picture, so stats.ts and the SEO lint can recount from it cheaply. The
 * pictures per entry live in src/lib/portfolio-art.ts. Server only by
 * convention (IS_LIVE through projects.ts and linkable.ts): no "use client"
 * module may import it.
 */
import type { IndustrySlug, Market, Project, ProjectCategory, ServiceSlug } from "@/content/types";
import { projects, projectIndustry, projectYear } from "@/content/projects";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { brandStudies, brandStudyPath, type BrandStudy } from "@/content/brand-studies";
import { aiVideos, isLiveAiVideo } from "@/content/ai-videos";
import { locations } from "@/content/locations";
import { services } from "@/content/services";
import { projectCategories } from "@/content/site";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";

export type EntryKind = "project" | "case" | "brand" | "films";

/** The AI films card's numbers, counted from ai-videos.ts (never typed) */
export interface FilmsCount {
  /** live films on /ai-videos */
  total: number;
  /** of them, films made for a named client */
  forClients: number;
  /** those clients, in the films' order */
  clients: string[];
  /**
   * films with no client: our own concept work, which /ai-videos captions "Marketlube concept" (the lounge
   * chair film today), so the card's line accounts for every film it counts (D7)
   */
  concepts: number;
}

export interface PortfolioEntry {
  /** "p:<slug>" · "c:<slug>" · "b:<slug>" · "f:ai" */
  id: string;
  kind: EntryKind;
  /** the source's own slug (project, case study, brand study), "ai" for the films card */
  slug: string;
  /** the canonical page, never a new URL */
  href: string;
  /** card title: a brand book by its short name ("TBJ"), a case study by its name */
  title: string;
  /** the client as the slide library names it (work-slides clientOf): undefined for mixed work and the films card */
  client?: string;
  /** the /work filters it shows under */
  chips: ProjectCategory[];
  /** the caption's discipline */
  primary: ProjectCategory;
  /** "Case study" · "Brand guidelines" · a project's category label · "AI films" */
  label: string;
  /** confirmed only (projectIndustry's rule) */
  industry?: IndustrySlug;
  markets: Market[];
  /** its own services, plus those of the projects folded into it */
  services: ServiceSlug[];
  /** ISO day it went on the site: a project's `added`, a case study's `published`, a brand study's `added`, the newest live film */
  added: string;
  /** only where projectYear() shows one */
  year?: number;
  /** false for concept projects (review copy only) */
  real: boolean;
  /** in the "Real work" grid's count: real work, never a concept or the proposal */
  counted: boolean;
  /** the brand proposal (Welt): its own row under the grid, noindex, never counted */
  proposal?: boolean;
  /** project slugs shown through this card */
  folds: string[];
  /** a case study's word tile (Deep dives' words and colours): what a chip shows when the study has no picture of it */
  word?: { big: string; small: string; color: string; ink: string };
  /** the films card's numbers */
  films?: FilmsCount;
}

/**
 * Chapter pages (Skymark website and reels, Hiline website, Big Deals social, Willmount social) show
 * through their case study's card (D2). false brings them back as cards of their own; their pages are
 * live either way.
 */
export const FOLD_STORY = true;

/** Service → the /work chip that proves it (D4). AI automation and IT support have no chip. */
export const SERVICE_CHIP: Partial<Record<ServiceSlug, ProjectCategory>> = {
  "web-development": "websites",
  "ecommerce-development": "ecommerce",
  "crm-development": "crm-software",
  "custom-software-development": "crm-software",
  "app-development": "apps",
  "ui-ux-design": "ui-ux",
  branding: "branding",
  "packaging-design": "packaging-print",
  "social-media-marketing": "social",
  "performance-marketing": "performance",
  "video-production": "video",
  "ai-video-production": "video",
  "saas-explainer-videos": "video",
  seo: "seo",
};

/** Chip → the service page whose gate decides whether the chip shows (D5) */
const CHIP_PAGE: Record<ProjectCategory, ServiceSlug> = {
  websites: "web-development",
  ecommerce: "ecommerce-development",
  "crm-software": "crm-development",
  apps: "app-development",
  "ui-ux": "ui-ux-design",
  branding: "branding",
  "packaging-print": "packaging-design",
  social: "social-media-marketing",
  performance: "performance-marketing",
  video: "video-production",
  seo: "seo",
};

const GATED = new Set<ServiceSlug>(services.filter((s) => s.indexable === false).map((s) => s.slug));

/** A chip shows while its service page is open (Apps waits for the app development page's gate) */
export const chipOpen = (c: ProjectCategory) => !GATED.has(CHIP_PAGE[c]);

const CHIP_ORDER = projectCategories.map((c) => c.slug);
const byChipOrder = (a: ProjectCategory, b: ProjectCategory) => CHIP_ORDER.indexOf(a) - CHIP_ORDER.indexOf(b);

/** The chips a list of services maps to, in the services' own order (the first is the primary) */
export function chipsOf(list: readonly ServiceSlug[]): ProjectCategory[] {
  return [...new Set(list.map((s) => SERVICE_CHIP[s]).filter((c): c is ProjectCategory => Boolean(c)))].filter(chipOpen);
}

const categoryLabel = (c: ProjectCategory) => projectCategories.find((x) => x.slug === c)?.label ?? c;

/** The client as the slide library names it (work-slides.ts clientOf): a case study's name, never "various" */
function projectClient(p: Project): string | undefined {
  if (p.caseStudy) return caseStudies.find((c) => c.slug === p.caseStudy)?.name;
  if (/\b(various|mixed)\b/i.test(p.client)) return undefined;
  return p.client.includes("(") || p.client.length > 28 ? p.title : p.client;
}

/** Where a project's proof lives when it folds: its case study (caseStudy), or the story it is a chapter of */
function foldHost(p: Project): string | undefined {
  const host = p.caseStudy ?? (FOLD_STORY ? p.story : undefined);
  return host && isCaseStudyLinkable(host) ? host : undefined;
}

const iso = (d: string | undefined, fallback: string) => (d && /^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(0, 10) : fallback);

/** A brand study without its own `added`: the day the first five went up */
const BRAND_STUDIES_ADDED = "2026-09-29";

/** A location page's markets, by its path (a brand study's `market.href`) */
const MARKETS_AT = new Map(locations.map((l) => [`/${l.slug}`, l.markets]));

function projectEntry(p: Project): PortfolioEntry {
  const chips = (p.categories.length ? p.categories : [p.category]).filter(chipOpen).sort(byChipOrder);
  const primary = chipOpen(p.category) ? p.category : (chips[0] ?? p.category);
  const year = projectYear(p);
  return {
    id: `p:${p.slug}`,
    kind: "project",
    slug: p.slug,
    href: `/work/${p.slug}`,
    title: p.title,
    client: projectClient(p),
    chips,
    primary,
    label: categoryLabel(p.category),
    industry: projectIndustry(p),
    markets: [p.market],
    services: [...p.services],
    added: iso(p.added, `${p.year}-07-01`),
    ...(year !== undefined ? { year } : {}),
    real: p.real,
    counted: p.real,
    folds: [],
  };
}

function caseEntry(cs: CaseStudy, folded: Project[], book?: BrandStudy): PortfolioEntry {
  const own = chipsOf(cs.services);
  let chips = [...new Set([...own, ...folded.flatMap((p) => p.categories).filter(chipOpen)])];
  // its own brand book tells its branding: the Branding chip is the book's (D3)
  if (book) chips = chips.filter((c) => !chipsOf(book.services).includes(c));
  // the caption names what the cover pictures (cover.shows), else the first of its own services' chips
  const shown = cs.cover.shows && chips.includes(cs.cover.shows) ? cs.cover.shows : undefined;
  const primary = shown ?? own.find((c) => chips.includes(c)) ?? chips[0] ?? "websites";
  return {
    id: `c:${cs.slug}`,
    kind: "case",
    slug: cs.slug,
    href: `/case-studies/${cs.slug}`,
    title: cs.name,
    client: cs.name,
    chips: chips.sort(byChipOrder),
    primary,
    label: "Case study",
    industry: cs.industry.slug,
    markets: [...cs.markets],
    services: [...new Set([...cs.services, ...folded.flatMap((p) => p.services)])],
    added: iso(cs.published, "2026-01-01"),
    real: true,
    counted: true,
    folds: folded.map((p) => p.slug),
    word: { big: cs.word.big, small: cs.word.small, color: cs.color, ink: cs.ink },
  };
}

function brandEntry(b: BrandStudy): PortfolioEntry {
  const proposal = Boolean(b.proposal || b.noindex);
  const chips = chipsOf(b.services).sort(byChipOrder);
  return {
    id: `b:${b.slug}`,
    kind: "brand",
    slug: b.slug,
    href: brandStudyPath(b.slug),
    // the short name a tile carries ("TBJ", not "TBJ (The Baby Jean)")
    title: b.name.replace(/\s*\(.*\)$/, ""),
    client: b.name.replace(/\s*\(.*\)$/, ""),
    chips,
    primary: "branding",
    label: b.kind,
    industry: b.industry.slug,
    markets: [...(b.market ? (MARKETS_AT.get(b.market.href) ?? []) : [])],
    services: [...b.services],
    added: iso(b.added, BRAND_STUDIES_ADDED),
    real: true,
    counted: !proposal,
    ...(proposal ? { proposal: true } : {}),
    folds: [],
  };
}

/** The live films, as the AI films page shows them (never a sample slot) */
const liveFilms = () => aiVideos.filter((v) => isLiveAiVideo(v) && !v.placeholder);

/** The AI films card's numbers (D7) */
export function filmsCount(): FilmsCount {
  const live = liveFilms();
  const withClient = live.filter((v) => v.client);
  return {
    total: live.length,
    forClients: withClient.length,
    clients: [...new Set(withClient.map((v) => v.client as string))],
    // a film with no client is captioned "Marketlube concept" on /ai-videos (AiVideoTile), flag or not
    concepts: live.length - withClient.length,
  };
}

function filmsEntry(): PortfolioEntry | undefined {
  const live = liveFilms();
  if (!live.length) return undefined;
  return {
    id: "f:ai",
    kind: "films",
    slug: "ai",
    href: "/ai-videos",
    title: "AI films",
    chips: chipsOf(["ai-video-production"]),
    primary: "video",
    label: "AI films",
    markets: [],
    services: ["ai-video-production"],
    added: live.map((v) => iso(v.date, "2025-01-01")).sort().at(-1)!,
    real: true,
    counted: true,
    folds: [],
    films: filmsCount(),
  };
}

let memo: PortfolioEntry[] | undefined;

/** Every portfolio entry, in source order (not grid order). Memoised per build. */
export function portfolioEntries(): PortfolioEntry[] {
  if (memo) return memo;
  const folded = new Map<string, Project[]>();
  const open: Project[] = [];
  for (const p of projects.filter((x) => x.real)) {
    const host = foldHost(p);
    if (host) folded.set(host, [...(folded.get(host) ?? []), p]);
    else open.push(p);
  }
  // a case study whose branding its own brand book tells: the book's `related` points at the study
  const bookFor = new Map<string, BrandStudy>();
  for (const b of brandStudies) {
    const m = b.related?.href.match(/^\/case-studies\/([^/]+)$/);
    if (m && !(b.proposal || b.noindex)) bookFor.set(m[1], b);
  }
  const films = filmsEntry();
  memo = [
    ...open.map(projectEntry),
    ...caseStudies.filter((cs) => isCaseStudyLinkable(cs.slug)).map((cs) => caseEntry(cs, folded.get(cs.slug) ?? [], bookFor.get(cs.slug))),
    ...brandStudies.map(brandEntry),
    ...(films ? [films] : []),
    // concept projects: review copy only (projects.ts drops them on the live site)
    ...projects.filter((p) => !p.real).map(projectEntry),
  ];
  return memo;
}

/**
 * Grid order (D8): newest first by `added` (the source order among equals), then spread: each place takes
 * the first entry within the next few that neither shares the previous entry's primary chip nor its
 * client; failing that, one that only changes client; failing that, the next.
 */
export function orderEntries(list: readonly PortfolioEntry[]): PortfolioEntry[] {
  const rank = new Map(list.map((e, i) => [e.id, i]));
  const rest = [...list].sort((a, b) => b.added.localeCompare(a.added) || rank.get(a.id)! - rank.get(b.id)!);
  const out: PortfolioEntry[] = [];
  const WINDOW = 6;
  while (rest.length) {
    const prev = out.at(-1);
    const near = rest.slice(0, WINDOW);
    const sameClient = (e: PortfolioEntry) => Boolean(prev?.client && e.client && prev.client === e.client);
    let i = near.findIndex((e) => !prev || (e.primary !== prev.primary && !sameClient(e)));
    if (i < 0) i = near.findIndex((e) => !sameClient(e));
    out.push(rest.splice(Math.max(i, 0), 1)[0]);
  }
  return out;
}

let counted: PortfolioEntry[] | undefined;

/** The "Real work" grid in grid order: every counted entry. Its length is the site's projects number. */
export function countedEntries(): PortfolioEntry[] {
  counted ??= orderEntries(portfolioEntries().filter((e) => e.counted));
  return counted;
}

/** The brand proposal row (Welt), never counted */
export function proposalEntries(): PortfolioEntry[] {
  return portfolioEntries().filter((e) => e.proposal);
}

/** Concept projects (review copy only), in grid order */
export function conceptEntries(): PortfolioEntry[] {
  return orderEntries(portfolioEntries().filter((e) => !e.real));
}

/** The entry a project shows through: its own card, or the case study it folds into */
export function entryForProject(slug: string): PortfolioEntry | undefined {
  return portfolioEntries().find((e) => e.id === `p:${slug}` || e.folds.includes(slug));
}
