/**
 * Portfolio view-model helpers (server-only by convention — they read the
 * content arrays). Pages turn a full `Project` into slim, serialisable
 * props so client tiles/filters never import content.
 */
import type {
  Art,
  IndustrySlug,
  Project,
  ProjectCategory,
  ServiceSlug,
} from "@/content/types";
import { media, cldSrc, cldVideo, isLocal, type MediaKey } from "@/content/media";
import { mediaFit } from "@/content/media-fit";
import { ANY_FIT, type Fit, type Mat } from "@/lib/fit";
import { matOf } from "@/lib/mats";
import { SITE_URL } from "@/lib/seo";
import { marketLabels, projectCategories } from "@/content/site";
import { getIndustry } from "@/content/industries";
import { getService } from "@/content/services";
import { locations } from "@/content/locations";
import { projectIndustry, projectYear } from "@/content/projects";
import type { ProjectTileData } from "@/app/work/_components/ProjectTile";
import { shapeOfFit, type TileShape } from "@/app/work/_components/archive-layout";

/* ———————————————— Labels (content first, safe fallbacks) ———————————————— */

const INDUSTRY_FALLBACK: Record<IndustrySlug, string> = {
  "real-estate": "Real Estate",
  healthcare: "Healthcare",
  education: "Education",
  "restaurants-cafes": "Restaurants & Cafés",
  "hotels-tourism": "Hotels & Tourism",
  "retail-ecommerce": "Retail & E-commerce",
  jewellery: "Jewellery",
  "construction-interiors": "Construction & Interiors",
  automotive: "Automotive",
  "fashion-textiles": "Fashion & Textiles",
  "fmcg-food-brands": "FMCG & Food Brands",
  "beauty-wellness": "Beauty & Wellness",
};

const SERVICE_FALLBACK: Record<ServiceSlug, string> = {
  "performance-marketing": "Performance Marketing",
  "social-media-marketing": "Social Media Marketing",
  seo: "SEO",
  branding: "Branding",
  "packaging-design": "Packaging Design",
  "video-production": "Video Production",
  "ai-video-production": "AI Video Production",
  "saas-explainer-videos": "SaaS Explainer Videos",
  "web-development": "Web Development",
  "ecommerce-development": "E-commerce Development",
  "ui-ux-design": "UI/UX Design",
  "crm-development": "CRM Development",
  "custom-software-development": "Portals & Custom Software",
  "erp-development": "ERP Development",
  "ai-automation": "AI Automation",
  "app-development": "App Development",
  "it-support": "IT Support & Managed Services",
};

/** Filter chip → the service page that proves it (indexable category page) */
export const CATEGORY_SERVICE: Record<ProjectCategory, ServiceSlug> = {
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

/** Noun used in titles: "[Client]: [Type] for [Industry]" */
const CATEGORY_TYPE: Record<ProjectCategory, string> = {
  websites: "Website Design",
  ecommerce: "E-commerce Store",
  "crm-software": "CRM Software",
  apps: "Mobile App",
  "ui-ux": "UI/UX Design",
  branding: "Brand Identity",
  "packaging-print": "Packaging Design",
  social: "Social Media",
  performance: "Performance Marketing",
  video: "Video Production",
  seo: "SEO",
};

export function categoryLabel(slug: ProjectCategory): string {
  return projectCategories.find((c) => c.slug === slug)?.label ?? slug;
}

export function categoryType(slug: ProjectCategory): string {
  return CATEGORY_TYPE[slug];
}

export function industryName(slug: IndustrySlug): string {
  return getIndustry(slug)?.name ?? INDUSTRY_FALLBACK[slug] ?? slug;
}

export function serviceName(slug: ServiceSlug): string {
  return getService(slug)?.name ?? SERVICE_FALLBACK[slug] ?? slug;
}

/** Only link to pages that exist (other agents' content may still be stubs) */
export function hasIndustryPage(slug: IndustrySlug) {
  return Boolean(getIndustry(slug));
}
export function hasServicePage(slug: ServiceSlug) {
  return Boolean(getService(slug));
}

/**
 * Where a project card links. A project whose proof lives on a case study
 * (`caseStudy`, e.g. the SEO results) has no /work page of its own — one
 * intent, one URL (SEO-BUILD-BRIEF B7) — so its cards open the case study.
 */
export function projectHref(p: Pick<Project, "slug" | "caseStudy">): string {
  return p.caseStudy ? `/case-studies/${p.caseStudy}` : `/work/${p.slug}`;
}

/** Projects that get their own /work/[slug] page (not folded into a case study) */
export function hasWorkPage(p: Pick<Project, "caseStudy">): boolean {
  return !p.caseStudy;
}

/**
 * Market → its landing page, when one covers it. "india" has no page of its
 * own: the Kerala page lists it among its markets for proof, but "Market:
 * India" linking to Kerala reads as a place the project isn't.
 */
export function marketPage(market: Project["market"]) {
  if (market === "india") return null;
  const loc = locations.find((l) => l.markets.includes(market));
  return loc ? { path: `/${loc.slug}`, name: loc.city } : null;
}

/* ———————————————— Ordering + slim props ———————————————— */

/**
 * Curated order: real work first, then concepts. Inside each group the
 * disciplines are spread evenly (Bresenham-style) so eight social grids
 * never stack up in a row, while content order still sets priority.
 */
export function orderProjects(list: Project[]) {
  return [...spread(list.filter((p) => p.real)), ...spread(list.filter((p) => !p.real))];
}

function spread(list: Project[]): Project[] {
  const total = list.length;
  const byCat = new Map<ProjectCategory, number>();
  list.forEach((p) => byCat.set(p.category, (byCat.get(p.category) ?? 0) + 1));
  const seen = new Map<ProjectCategory, number>();
  const scored = list.map((p, i) => {
    const k = seen.get(p.category) ?? 0;
    seen.set(p.category, k + 1);
    const n = byCat.get(p.category) ?? 1;
    // ideal slot for the k-th item of its discipline, nudged by content order
    const ideal = ((k + 0.5) * total) / n;
    return { p, score: ideal * 0.62 + i * 0.38 };
  });
  return scored.sort((a, b) => a.score - b.score).map((s) => s.p);
}

/* ———————————————— Discipline colour (v3 flat palette) ———————————————— */

/**
 * One flat colour per discipline — the active filter, the caption square,
 * the "next project" block. Straight from the v3 palette (lime, green,
 * coral, tangerine, sun, cyan, cream, white, indigo); ink on everything
 * except indigo.
 */
export const CATEGORY_COLOR: Record<ProjectCategory, string> = {
  websites: "#4cc9ff", // cyan
  ecommerce: "#ff6b2c", // tangerine
  "crm-software": "#3cd282", // green
  apps: "#ffffff", // white
  "ui-ux": "#f1ece2", // cream
  branding: "#ff5b4a", // coral
  "packaging-print": "#ffd23f", // sun
  social: "#c6f432", // lime
  performance: "#280cf2", // indigo
  video: "#ff6b2c", // tangerine (shared with e-commerce)
  seo: "#3cd282", // green, like the "from the house of Marketlube" case studies it links to (shared with CRM)
};

export const INK = "#0b0d12";

export function categoryColor(slug: ProjectCategory): string {
  return CATEGORY_COLOR[slug] ?? "#f1ece2";
}

/** Type colour that reads on a discipline colour (white on indigo, ink elsewhere) */
export function inkOn(color: string): string {
  return color.toLowerCase() === "#280cf2" ? "#ffffff" : INK;
}

/* ———————————————— Tile props ———————————————— */

/**
 * Shape the archive grid gives this art (wide / square / tall) on md and phones: a real picture's from the
 * middle of its fit (what it survives under cover, media-fit.ts: a phone on a square canvas is tall, a 2:1
 * phone mockup square, a site wide), a mockup's from its variant
 */
export function tileShape(art: Art): TileShape {
  if (art.type === "media") {
    const item = media[art.key];
    return shapeOfFit(mediaFit(art.key), item.ratio < 0.8 ? "tall" : item.ratio >= 1.25 ? "wide" : "square");
  }
  switch (art.variant) {
    case "phone":
      return "tall";
    case "brand":
    case "packaging":
    case "social":
    case "phones":
      return "square";
    default:
      return "wide";
  }
}

export function toTileData(p: Project): ProjectTileData {
  const item = p.cover.type === "media" ? media[p.cover.key] : null;
  return {
    slug: p.slug,
    href: projectHref(p),
    title: p.title,
    category: categoryLabel(p.category),
    categorySlug: p.category,
    color: categoryColor(p.category),
    year: projectYear(p),
    real: p.real,
    shape: tileShape(p.cover),
    // a line every card of the project prints (HSC's partner disclosure, 24b-6)
    line: p.disclosure,
    // a film cover rests on its poster; the reel plays only on request
    reel:
      item?.kind === "video"
        ? { src: cldVideo(item, 720, 8), poster: posterSrc(item), alt: item.alt }
        : undefined,
  };
}

/**
 * The box aspects a project's cover survives under cover (crop fix, work plan 2.5): a flat block or a
 * code-drawn mockup fits any box; a real picture its keep box's range (media-fit.ts)
 */
export function coverFit(p: Project): Fit {
  if (p.clientSitePictures || p.cover.type !== "media") return ANY_FIT;
  return mediaFit(p.cover.key);
}

/** The cover's width / height as a tile draws it (a mockup or a flat block takes its box's shape: none) */
export function coverRatio(p: Project): number | undefined {
  return p.clientSitePictures || p.cover.type !== "media" ? undefined : media[p.cover.key].ratio;
}

/** The cover's mat: the edge colours of the picture the tile draws (a poster for a film) */
export function coverMat(p: Project): Mat | undefined {
  if (p.clientSitePictures || p.cover.type !== "media") return undefined;
  const item = media[p.cover.key];
  return matOf(item.kind === "video" ? posterSrc(item) : cldSrc(item));
}

/** Loader-friendly first-frame still of a video (the image loader adds format/width) */
export function posterSrc(item: (typeof media)[MediaKey]): string {
  return `https://res.cloudinary.com/dihhxzfq3/video/upload/so_1/${item.path.replace(/\.mp4$/, ".jpg")}`;
}

/** Vertical reels among a project's cover + gallery (for the reel triptych) */
export function projectReels(p: Project): MediaKey[] {
  return [p.cover, ...p.gallery]
    .filter((a): a is Extract<Art, { type: "media" }> => a.type === "media")
    .map((a) => a.key)
    .filter((k) => media[k].kind === "video" && media[k].ratio < 0.8);
}

/* ———————————————— Art helpers ———————————————— */

/** Absolute image URL for JSON-LD / Open Graph (real media only) */
export function artImageUrl(art: Art, width = 1200): string | undefined {
  if (art.type !== "media") return undefined;
  const item = media[art.key];
  if (isLocal(item)) return `${SITE_URL}${item.path}`; // /public still (live-store screenshots)
  const base = "https://res.cloudinary.com/dihhxzfq3";
  return item.kind === "video"
    ? `${base}/video/upload/so_1,f_jpg,q_auto,w_${width}/${item.path.replace(/\.mp4$/, ".jpg")}`
    : `${base}/image/upload/f_jpg,q_auto,w_${width}/${item.path}`;
}

/**
 * The page's share card (og:image): a WebP still's JPEG card when it has one
 * (media.ts `share`; LinkedIn and WhatsApp show no WebP), else the cover as
 * artImageUrl gives it (Cloudinary covers come as JPEG already)
 */
export function artShareImage(art: Art): { url: string; width: number; height?: number; type?: string } | undefined {
  if (art.type !== "media") return undefined;
  const share = media[art.key].share;
  if (share) return { url: `${SITE_URL}${share}`, width: 1200, height: 630, type: "image/jpeg" };
  const url = artImageUrl(art);
  return url ? { url, width: 1200 } : undefined;
}

/* ———————————————— SEO copy ———————————————— */

/** Anonymised or long client names ("… (name withheld)") read badly in titles */
function displayName(p: Project) {
  return p.client.includes("(") || p.client.length > 28 ? p.title : p.client;
}

/** "[Client]: [Type] for [Industry]" — ≤ 47 with suffix, else absolute */
export function projectTitle(p: Project): { title: string; absolute: boolean } {
  const type = categoryType(p.category);
  const name = displayName(p);
  // "Branch Accounts CRM: CRM Software…" → "Branch Accounts CRM for Retail…"
  const echoes = name.toLowerCase().includes(type.split(" ")[0].toLowerCase());
  const ind = projectIndustry(p);
  const full = !ind
    ? echoes
      ? name
      : `${name}: ${type}`
    : echoes
      ? `${name} for ${industryName(ind)}`
      : `${name}: ${type} for ${industryName(ind)}`;
  if (full.length <= 47) return { title: full, absolute: false };
  if (full.length <= 60) return { title: full, absolute: true };
  const short = echoes ? name : `${name}: ${type}`;
  return short.length <= 47
    ? { title: short, absolute: false }
    : { title: short.slice(0, 60), absolute: true };
}

/**
 * The line under a real project's gallery: whose work it is ("our work for
 * Kursii", never "the The Healthy Sugar Company project"), and, where the
 * frames carry an identity or print, that billboards, trucks and packs are
 * presentation mockups, not produced pieces (as the brand studies say).
 */
export function galleryCaption(p: Project): string {
  const who = /\b(various|mixed)\b/i.test(p.client)
    ? `Frames from ${p.title}, made for several brands.`
    : `Frames from our work for ${displayName(p)}.`;
  const mockups = p.categories.some((c) => c === "branding" || c === "packaging-print");
  return mockups ? `${who} Mockups show the designs in use.` : who;
}

/** Lower-case plain Title-case words; keep acronyms/brand caps (CRM, WhatsApp) */
function sentenceCase(text: string, all = false) {
  return text
    .split(" ")
    .map((w, i) => ((i > 0 || all) && /^[A-Z][a-z]+$/.test(w) ? w.toLowerCase() : w))
    .join(" ");
}

/**
 * 140–160 chars (the SEO lint's range): what we built → tagline →
 * deliverables → soft CTA, then at most ONE sign-off. When the tagline
 * doesn't fit beside the full lead (industry + place), the lead drops the
 * industry, so the page's own line is never the part that goes missing.
 */
export function projectDescription(p: Project): string {
  const type = sentenceCase(categoryType(p.category));
  const ind = projectIndustry(p);
  const subject = displayName(p) === p.client ? `${type} for ${p.client}` : `${type}: ${p.title}`;
  const full = `${subject} ${ind ? `(${industryName(ind)}, ${p.location})` : `(${p.location})`}.`;
  const compact = `${subject}, ${p.location}.`;
  const tagline = p.tagline.trim();
  const deliverables = p.deliverables.length
    ? `Deliverables: ${p.deliverables.slice(0, 3).map((d) => sentenceCase(d, true)).join(", ")}.`
    : "";
  const signOffs = ["Made by Marketlube, Calicut.", "Made by Marketlube.", "By Marketlube."];
  const fits = (s: string) => s.length >= 140 && s.length <= 160;

  const build = (lead: string, withTagline: boolean) => {
    let out = lead;
    for (const part of [withTagline ? tagline : "", deliverables, "See the project."]) {
      if (part && (out + " " + part).length <= 160) out += " " + part;
    }
    if (out.length < 140) {
      const sign =
        signOffs.find((f) => fits(`${out} ${f}`)) ?? signOffs.find((f) => (out + " " + f).length <= 160);
      if (sign) out += " " + sign;
    }
    return out;
  };

  const tries = [build(full, true), build(compact, true), build(full, false)];
  const out = tries.find((d) => fits(d) && d.includes(tagline)) ?? tries.find(fits) ?? tries[0];
  return out.length > 160 ? out.slice(0, 157).replace(/\s+\S*$/, "") + "…" : out;
}
