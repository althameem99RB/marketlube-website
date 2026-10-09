/**
 * Work slides: every piece of real Marketlube work a slider may show,
 * chosen by rule from the content files, so a new real project, brand
 * study, AI film, case-study still or site capture appears in every
 * matching slider with no slider change (docs/progress/work-slider-spec.md
 * section 2; reference run of 30 Sep 2026 in section 2.11).
 *
 * Rules, in one place:
 *   - Real work only: projects with `real: true` (on review too, so review
 *     shows what goes live), brand studies that are neither the proposal
 *     nor noindex, live AI films that are neither concepts nor sample
 *     slots, case-study stills a study opts in (CASE_SLIDES_INTERIM until
 *     the `slides` field lands) and the site captures. Never a stock photo,
 *     a mock or an excluded key.
 *   - ZAJEL (publication approved 30 Sep 2026): like every other client,
 *     keyed on the one switch (ZAJEL_LINKABLE / isCaseStudyLinkable): its
 *     real screens and its site capture wherever it may be linked, never
 *     its stock photos or its unreleased site's address; its AI film always
 *     (credit approved, B18).
 *   - Captions name the client as the data does, plus the craft
 *     ("Damascas · brand guidelines"); brand-study application pages always
 *     say "mockup"; an unnamed slide shows the craft alone ("Reel").
 *   - Newest first, with a fair fresh head: the first visible slots of
 *     every placement show work added in the last FRESH_DAYS days, and
 *     which fresh work leads rotates daily (a seed from the date in India
 *     plus the placement's salt). The rest rotates daily too.
 *
 * Server only: it reads IS_LIVE through the content helpers, so a "use
 * client" module must never import it (scripts/seo-lint.mjs "client-env").
 * Client components get plain props (ClientSlide, ClientSite) from it. No
 * `import "server-only"` on purpose: scripts/work-slides.test.mjs imports
 * this file directly under Node.
 */
import { media, cldSrc, type MediaKey } from "@/content/media";
import { projects, projectIndustry } from "@/content/projects";
import { brandStudies, brandStudyPath, coverOf, thumbOf } from "@/content/brand-studies";
import { AI_VIDEO_RATIO, aiVideos, isLiveAiVideo } from "@/content/ai-videos";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { services as allServices } from "@/content/services";
import { industries as allIndustries } from "@/content/industries";
import { marketLabels, projectCategories } from "@/content/site";
import { isCaseStudyLinkable, ZAJEL_LINKABLE } from "@/components/case-studies/linkable";
import { visibleSiteCaptures, type SiteCapture, type SiteCaptureShot } from "@/lib/site-captures";
import { IS_LIVE } from "@/lib/env";
import { packSrc } from "@/components/work-slider/pack";
import type { NavPreviews, NavRecent, NavSlide, NavWord } from "@/components/layout/navTypes";
import type { IndustrySlug, Market, Project, ProjectCategory, ServiceSlug } from "@/content/types";

/* ———————————————————————— Types ———————————————————————— */

export type Craft =
  | "identity"
  | "packaging"
  | "print"
  | "social"
  | "video"
  | "film3d"
  | "aifilm"
  | "website"
  | "store"
  | "crm"
  | "software"
  | "seo"
  | "ads"
  | "ui"
  | "app";

type Source = "case" | "brand" | "film" | "project";

/** One piece of real work, ready for any slider. Built on the server only. */
export type WorkSlide = {
  /** stable: "p:<mediaKey>", "b:<study>", "b:<study>:<n>", "f:<filmId>", "c:<study>:<n>" */
  id: string;
  /** raw src for next/image: a Cloudinary image URL, a Cloudinary video first-frame URL or a /public path */
  src: string;
  /** width / height of the original */
  ratio: number;
  /** the data's own text */
  alt: string;
  /** as the data names it; absent when unnamed */
  client?: string;
  craft: Craft;
  /** chip / caption: "<client> · <craft label>", or the craft alone */
  label: string;
  /** only a target that is linkable on this build */
  href?: string;
  services: ServiceSlug[];
  /** projectIndustry() for projects (unconfirmed industries drop out) */
  industry?: IndustrySlug;
  market: "india" | "gulf" | "any";
  /** ISO date used for newest first */
  added: string;
  source: Source;
  /** tiebreak inside a source (later in the content = newer) */
  order: number;
  /** CSS object-position */
  focus?: string;
  /** project media, so a reel strip can still play the film */
  mediaKey?: MediaKey;
  /** the piece's own name (a project's or a film's title): what a menu shows when there is no client */
  title?: string;
  /** what the piece is, when it says more than its craft's words ("Google result": a ranking proof's crop) */
  words?: string;
};

/**
 * What a client component receives (no services, industry or dates), kept
 * small: these ride in the page's props. `src` has its long prefix packed
 * (work-slider/pack.ts; the components unpack it); `ratio` only where the
 * layout needs it (drifts, the rail), never for relay cells (the cell's box
 * is fixed).
 */
export type ClientSlide = Pick<WorkSlide, "src" | "label"> & Partial<Pick<WorkSlide, "id" | "ratio" | "alt" | "href" | "focus">>;

export type Feed = {
  /** any of */
  crafts?: Craft[];
  /** any of */
  services?: ServiceSlug[];
  /** any of */
  industries?: IndustrySlug[];
  /** this market's work first, then the rest when fewer than `min` */
  market?: "india" | "gulf";
  /** default 3 */
  min?: number;
  /** ids already used in this section */
  exclude?: Set<string>;
  /** landscape or portrait only (e.g. the reels strip: `r < 1`) */
  ratio?: (r: number) => boolean;
  /** only slides that are a film's first frame and keep its media key (a strip that plays the film) */
  video?: boolean;
};

export type OrderOpts = {
  /** placement id (+ page key): different placements rotate differently */
  salt: string;
  /** how many slots are visible at once in this placement */
  head: number;
  /** list length */
  max: number;
  /** cap per client in the list */
  perClient: number;
};

/* ———————————————————————— Rules ———————————————————————— */

const CLOUD = "https://res.cloudinary.com/dihhxzfq3";
const GULF: readonly Market[] = ["uae", "ksa", "qatar", "oman", "bahrain", "kuwait"];
const GULF_LABEL = /saudi|uae|dubai|qatar|oman|bahrain|kuwait|gcc|riyadh/i;

/**
 * Never in a slider: no client to caption (key visuals, Woodux), byte
 * duplicates real.ts says not to use, the tall store captures (site scroll
 * territory), a film whose first seconds are dark (Bosq's grey chair
 * opens in darkness for about 7 s: its first frame would be a black tile),
 * and a client's own figures on screen: Tejori's two stat posts (92%, 90%,
 * 85%) show on its /work page, captioned as Tejori's claims, never in a
 * slider where nothing could say so (as VONA's "guaranteed" frame stays out).
 * and The Healthy Sugar Company's screens: they show its WooCommerce store,
 * which is not our build (founder, 7 Oct 2026: we built its first store, on
 * Shopify, and gave inputs on this one), so they stay on its own /work page,
 * captioned as that store, and never in a wall, rail, menu or slider of our
 * work (the home rail's cards() skips the project too: its cover is here).
 * Its project cards elsewhere (/work, the rails, the industry and city
 * pages) draw a flat block in its accent instead (Project.clientSitePictures,
 * components/art/NameBlock.tsx).
 */
const EXCLUDE = new Set<MediaKey>([
  "performanceDash",
  "brandingKV",
  "videoKV",
  "woodux",
  "accoundingsDashAlt",
  "proteinMobileAlt",
  "hscHome",
  "hscHomeLong",
  "hscHomeMobile",
  "hscProduct",
  "hscProductMobile",
  "hscCollection",
  "furnixrHomeLong",
  "bosqFilmGrey",
  "tejoriFlakeStat",
  "tejoriOilStats",
  // Drillshore Academy's own Instagram profile in a phone (the case study's cover and its /work card): only two of
  // the twelve reels on it are among the ten the founder sent, so it never rides a feed as our work until he says
  // every reel there is ours (DS-4; TasHeel's rule). The study's slides below are frames of the reels we made
  "drillshoreIgReels",
]);

/**
 * Pictures that show in their own market's feeds and in feeds with no market, but never fill in for another
 * market (a Gulf page's card short of Gulf work, `slides()`). The Branch Accounts dashboard waits on G27c: the
 * founder hasn't said whether it is the accounting software he keeps private, so it stays where it is live
 * today (the Kerala page's CRM card among them) and no page starts to show it (CONSENT-REGISTER, "Our
 * accounting software"). Push 25 round 2: the Dubai page's UI/UX card, new in push 25, filled in with it on
 * about two days in three.
 */
const OWN_MARKET_ONLY = new Set<MediaKey>(["accoundingsDash"]);

const CATEGORY_CRAFT: Record<ProjectCategory, Craft> = {
  websites: "website",
  ecommerce: "store",
  "crm-software": "crm",
  apps: "app",
  "ui-ux": "ui",
  branding: "identity",
  "packaging-print": "packaging",
  social: "social",
  performance: "ads",
  video: "video",
  seo: "seo",
};

/** Pictures whose kind differs from their project's category */
const CRAFT_OVERRIDE: Partial<Record<MediaKey, Craft>> = {
  proteinLogo: "identity",
  proteinTruck: "identity",
  proteinBillboard: "identity",
  motoLogo: "identity",
  motoSignage: "identity",
  motoIdCards: "identity",
  motoHoodies: "identity",
  motoCap: "identity",
  motoPolo: "identity",
  evergreenCover: "print",
  evergreenBrochure: "print",
  evergreenSpread: "print",
  evergreenSpreads: "print",
  evergreenStationery: "print",
  // the Branch Accounts CRM's dashboard: a CRM we built, and an operations dashboard (Portals &
  // Custom Software's own deliverable), so it maps in full like any explicit craft
  accoundingsDash: "crm",
};

/** A slide appears in a service's feed through its craft */
export const CRAFT_SERVICES: Record<Craft, ServiceSlug[]> = {
  identity: ["branding"],
  packaging: ["packaging-design", "branding"],
  // brochures and stationery (Evergreen's) are print, served by Packaging Design's print and
  // catalogues; no brand identity is claimed for Evergreen (30 Sep content audit)
  print: ["packaging-design"],
  social: ["social-media-marketing"],
  video: ["video-production", "social-media-marketing"],
  film3d: ["video-production"],
  aifilm: ["ai-video-production"],
  website: ["web-development", "ui-ux-design"],
  store: ["ecommerce-development", "web-development"],
  crm: ["crm-development", "ui-ux-design", "custom-software-development"],
  // a platform or portal is custom software, not a CRM: ZAJEL's customs-documents portal and
  // ReelsBuddy's boards never stand for CRM work (content audit, 30 Sep 2026); the CRM feeds
  // are the real CRMs (craft "crm": Xale, the Branch Accounts CRM, ReelsBuddy's leads screen)
  software: ["custom-software-development", "ui-ux-design"],
  seo: ["seo"],
  ads: ["performance-marketing"],
  ui: ["ui-ux-design"],
  app: ["app-development"],
};

/** Caption words per craft */
export const CRAFT_LABEL: Record<Craft, string> = {
  identity: "brand identity",
  packaging: "packaging",
  print: "print",
  social: "social media",
  video: "reel",
  film3d: "3D product film",
  aifilm: "AI film",
  website: "website",
  store: "online store",
  crm: "CRM",
  software: "platform",
  seo: "SEO page",
  ads: "Meta ad",
  ui: "UI",
  app: "app",
};

/** For variety: never two of one family in a row when avoidable */
const FAMILY: Record<Craft, string> = {
  identity: "brand",
  packaging: "brand",
  print: "brand",
  video: "film",
  film3d: "film",
  aifilm: "film",
  website: "web",
  store: "web",
  ui: "web",
  app: "web",
  crm: "systems",
  software: "systems",
  seo: "growth",
  ads: "growth",
  social: "growth",
};

const SOURCE_RANK: Record<Source, number> = { case: 0, brand: 1, film: 2, project: 3 };

/** A brand study without its own `added` date: the day the first five went up */
const BRAND_STUDIES_ADDED = "2026-09-29";
/** Work added within this many days is "fresh" and leads every placement */
export const FRESH_DAYS = 60;
/**
 * Work added within this many days leads outright (ahead of the rest of the
 * fresh tier) while it is a minority of it: a project added next week opens
 * every placement it belongs to for its first days, while a launch day (30
 * Sep 2026: five brand studies and a dozen case studies at once) still
 * rotates fairly.
 */
export const NEW_DAYS = 3;
/** With fewer fresh pieces than this, the newest ones stand in */
const MIN_FRESH = 4;

/**
 * Case-study stills that are OUR work, until case-studies.ts carries an
 * explicit `slides` list per study (spec 2.9; a study that defines it wins
 * over this table). Looked up by file name inside the study, so alt text and
 * size stay the data's. Never a client's own site, a stock photo or an
 * account capture (VONA's site, bosq.in, ZAJEL's stock photos, TasHeel's account).
 * Flags: "own" maps the craft to the study's own services only; "google" is a
 * verified Google result (rankings[].evidence): "Google result" words, cropped
 * to the client's own result in a tile.
 */
const CASE_SLIDES_INTERIM: Record<string, [file: string, craft: Craft, flag?: "own" | "google"][]> = {
  xale: [
    ["xale-home-hero-desktop.webp", "website"],
    // the CRM's features: Xale is the CRM we built, so it feeds the CRM placements (chip "Xale CRM")
    ["xale-feature-grid.webp", "crm"],
    ["xale-best-study-abroad-crm-page.webp", "seo"],
    ["xale-hyderabad-location-page.webp", "seo"],
    ["xale-whatsapp-crm-section.webp", "crm"],
    // "google": a verified Google result (rankings[].evidence, 2 Oct 2026), SEO proof: chip
    // "Xale CRM · Google result", cropped to the client's own result (bottom left) in a tile
    ["serp-best-study-abroad-industry-crm-2026-10-02.webp", "seo", "google"],
    ["serp-best-edtech-industry-crm-2026-10-02.webp", "seo", "google"],
  ],
  clarix: [
    ["clarix-bca-trivandrum-desktop.webp", "seo"],
    ["clarix-home-desktop.webp", "website"],
    ["clarix-college-profile.webp", "website"],
    ["clarix-bca-kerala-mobile.webp", "seo"],
    ["serp-best-bca-colleges-in-kerala-2026-10-02.webp", "seo", "google"],
    ["serp-best-bba-colleges-in-kerala-2026-10-02.webp", "seo", "google"],
    ["serp-best-college-for-work-integrated-bca-2026-10-02.webp", "seo", "google"],
  ],
  diyes: [
    ["diyes-hero-desktop.webp", "website"],
    ["diyes-programs-desktop.webp", "website"],
  ],
  reelsbuddy: [
    ["projects-board.webp", "software"],
    ["reports.webp", "software"],
    ["leads.webp", "crm"],
    ["hiring.webp", "software"],
  ],
  "vona-school-of-design": [
    ["vona-meta-ad-gcc-placements.webp", "ads"],
    ["vona-meta-ad-opening-hook.webp", "ads"],
    ["vona-meta-ad-admissions-open.webp", "ads"],
    ["vona-meta-ad-mentors-real-projects.webp", "ads"],
  ],
  bosq: [
    ["bosq-three-chairs.webp", "film3d"],
    ["still-red-chair-front.webp", "film3d"],
    ["still-lime-chair-profile.webp", "film3d"],
  ],
  "skymark-education": [
    ["reel-frames.webp", "video"],
    ["site-home-mobile.webp", "website"],
  ],
  willmount: [["willmount-our-grid-2025-01.webp", "social"]],
  // ZAJEL (publication approved 30 Sep 2026): the screens we built, never its stock photos; the
  // case-study pool skips it wherever isCaseStudyLinkable("zajel") is false
  zajel: [
    ["zajel-site-customs-1440.webp", "website"],
    ["zajel-customs-portal-login.webp", "software"],
    ["zajel-app-home.webp", "app"],
    ["zajel-app-track.webp", "app"],
  ],
  // Luxart Builders (30 Sep 2026): the website we designed and built, its pages only (its reels and
  // Instagram covers are the account's own posts, never confirmed as films we shot). "own": the
  // pages feed the study's own services (web development), never a service it doesn't list
  "luxart-builders": [
    ["luxart-site-home-1440.webp", "website", "own"],
    ["luxart-site-project-1440.webp", "website", "own"],
    ["luxart-site-home-390.webp", "website", "own"],
  ],
  // Yesjay Associates (30 Sep 2026): the website we built (its design is not claimed, so never UI/UX)
  yesjay: [
    ["yesjay-site-home-1440.webp", "website", "own"],
    ["yesjay-site-home-390-skyline.webp", "website", "own"],
  ],
  // TasHeel Moral Academy (30 Sep 2026): a frame from the presenter reels we shot and edited on a studio
  // set (founder: videos, organic content creation); never the account's own profile or grid captures
  "tasheel-moral-academy": [["presenter-reel-frame.webp", "video", "own"]],
  // Drillshore Academy (8 Oct 2026): the posters of the reels we made, never its Instagram capture (EXCLUDE).
  // "ads" for reels 10 and 06, which ran as Meta ads (Meta's Ad Library, 7 Oct 2026); "video" for 08 and 03
  "drillshore-academy": [
    ["drillshore-reel-offshore-programme.webp", "ads"],
    ["drillshore-reel-plus-two-results.webp", "video"],
    ["drillshore-reel-classroom.webp", "ads"],
    ["drillshore-reel-offline-classes.webp", "video"],
  ],
};

/** A "google" piece's words: a crop of a real Google search showing the client's page (SEO proof) */
const GOOGLE = "Google result";

/**
 * Brand-study application pages: packaging or social by the caption, until
 * pages carry `craft`. Uniforms are identity first ("Logistics uniform and
 * cartons mockup" is a person in a branded polo, not a pack).
 */
const UNIFORM = /\buniforms?\b/i;
const PACK = /\b(packaging|packs?|cartons?|tubs?|labels?|amenities|pouch(es)?|bottles?|bags?|jars?|boxes)\b/i;
const SOCIAL = /\b(social|instagram|story|stories|post)\b/i;

/**
 * When a project went on the site. `Project` has no `added` field yet (the
 * content patch in docs/progress/work-slider-spec.md 2.9 adds it); until
 * then a project sorts by its year only. Never `updated`: that is a
 * content-edit date (types.ts), and an old project edited today is not new
 * work.
 */
const projectAdded = (p: Project) => iso(p.added, `${p.year}-07-01`);

/**
 * Clients kept out of every feed that rides on every page: the closing card,
 * the mega menu's previews and the phone menu's Recent work. Founder, 30 Sep
 * 2026: production is credited to Marketlube, and the VONA and Skymark case
 * studies never mention ReelsBuddy; those feeds are on those pages too.
 * ReelsBuddy's own work still shows on its case study and in the
 * page-specific placements (home, the service pages).
 */
export const SITEWIDE_HIDDEN: readonly string[] = ["ReelsBuddy"];

/* ———————————————————————— Helpers ———————————————————————— */

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const nameKey = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/**
 * One client, however a source names it: a case study says "Xale CRM" and
 * "Yesjay Associates", the capture manifest "Xale" and "Yesjay", a brand
 * study "Clarix Education (brand book)". Equal, or one is the other plus
 * more words.
 */
export function sameClient(a: string | undefined, b: string | undefined): boolean {
  if (!a || !b) return false;
  const x = nameKey(a);
  const y = nameKey(b);
  if (!x || !y) return false;
  return x === y || x.replace(/ /g, "") === y.replace(/ /g, "") || x.startsWith(`${y} `) || y.startsWith(`${x} `);
}

/** A test for "this client is one of these" (SITEWIDE_HIDDEN, a page's own client) */
export const clientIn = (names: readonly string[]) => (client?: string) => names.some((n) => sameClient(client, n));

/**
 * Clients whose website we designed but did not build: their website pieces
 * say "website design", as their site capture does (siteLabel). Skymark:
 * "We designed skymark.in; the build is not claimed" (docs/research/skymark.md
 * §7, §14).
 */
const DESIGN_ONLY: readonly string[] = ["Skymark Education"];
const designOnly = clientIn(DESIGN_ONLY);

/**
 * Clients whose website we built has since been replaced by another team's: their website pieces
 * say "first website" (Hiline: "Hiline has since moved to a new website built by another team",
 * its case study; content rule "Hiline = its first website").
 */
const FIRST_SITE: readonly string[] = ["Hiline Developers"];
const firstSite = clientIn(FIRST_SITE);

/** A piece's craft words: the craft's own, "website design" for a site we only designed, "first website" for one since replaced */
function craftWords(craft: Craft, client?: string): string {
  if (craft !== "website") return CRAFT_LABEL[craft];
  if (designOnly(client)) return "website design";
  return firstSite(client) ? "first website" : CRAFT_LABEL[craft];
}

/**
 * Chip / caption: "<client> · <craft words>"; the client alone when its name
 * already says the craft ("Xale CRM", never "Xale CRM · CRM"); the craft alone
 * when unnamed ("Reel").
 */
function labelOf(craft: Craft, client?: string, exact?: string): string {
  const words = exact ?? craftWords(craft, client);
  if (!client) return cap(words);
  const k = nameKey(client);
  const w = nameKey(words);
  return k === w || k.endsWith(` ${w}`) ? client : `${client} · ${words}`;
}

/** A derived craft is narrowed to the source's own services; an explicit craft maps in full */
function servicesFor(craft: Craft, own: readonly ServiceSlug[], explicit = false): ServiceSlug[] {
  const all = CRAFT_SERVICES[craft];
  if (explicit) return [...all];
  const both = all.filter((s) => own.includes(s));
  return both.length ? both : all.slice(0, 1);
}

/**
 * The client as the data names it (the project-meta displayName rule; case
 * studies by name). Exported for pages that hide their own client from the
 * closing card (CTABand `hideClients`).
 */
export function projectClient(p: Project): string | undefined {
  return clientOf(p);
}

function clientOf(p: Project): string | undefined {
  if (p.caseStudy) return getCaseStudy(p.caseStudy)?.name;
  if (/\b(various|mixed)\b/i.test(p.client)) return undefined;
  return p.client.includes("(") || p.client.length > 28 ? p.title : p.client;
}

/** A video's first frame through the loader (the form pic.tsx stillSrc already ships) */
const posterRaw = (path: string) => `${CLOUD}/video/upload/so_1/${path.replace(/\.mp4$/, ".jpg")}`;

const marketOf = (m: Market): "india" | "gulf" => (GULF.includes(m) ? "gulf" : "india");

type Found = { src?: string; poster?: string; alt: string; width?: number; height?: number; kind?: string; position?: string };

/** Every image object inside a case study whose src (or poster) is this file */
function findImage(obj: unknown, file: string, out: Found[] = [], seen = new Set<object>()): Found[] {
  if (!obj || typeof obj !== "object" || seen.has(obj)) return out;
  seen.add(obj);
  if (Array.isArray(obj)) {
    for (const o of obj) findImage(o, file, out, seen);
    return out;
  }
  const o = obj as Record<string, unknown>;
  const hit = [o.src, o.poster].some((s) => typeof s === "string" && s.endsWith("/" + file));
  if (hit && typeof o.alt === "string") out.push(o as unknown as Found);
  for (const k of Object.keys(o)) if (o[k] && typeof o[k] === "object") findImage(o[k], file, out, seen);
  return out;
}

/** Every image object inside a case study whose own src passes the test, once per src */
function imagesWhere(obj: unknown, test: (src: string) => boolean, out = new Map<string, Found>(), seen = new Set<object>()): Map<string, Found> {
  if (!obj || typeof obj !== "object" || seen.has(obj)) return out;
  seen.add(obj);
  if (Array.isArray(obj)) {
    for (const o of obj) imagesWhere(o, test, out, seen);
    return out;
  }
  const o = obj as Record<string, unknown>;
  if (typeof o.src === "string" && typeof o.alt === "string" && test(o.src) && !out.has(o.src)) out.set(o.src, o as unknown as Found);
  for (const k of Object.keys(o)) if (o[k] && typeof o[k] === "object") imagesWhere(o[k], test, out, seen);
  return out;
}

/**
 * A phone capture of a page (a screen craft under 0.6:1: the stores', Skymark's, Luxart's, Clarix's, DiYES's
 * and ReelsBuddy's mobile captures) keeps its header and logo when a card crops it: drawn from the top
 * (crop audit, 7 Oct 2026). Reels and ads of the same shape keep their own focus.
 */
const SCREEN_CRAFTS: ReadonlySet<Craft> = new Set(["website", "store", "seo", "ui", "app", "software", "crm"]);
const captureFocus = (craft: Craft, ratio: number) => (SCREEN_CRAFTS.has(craft) && ratio < 0.6 ? "50% 0%" : undefined);

/** Only an ISO date: anything else sorts as very old */
const iso = (d: string | undefined, fallback: string) => (d && /^\d{4}-\d{2}-\d{2}/.test(d) ? d.slice(0, 10) : fallback);

/* ———————————————————————— The library ———————————————————————— */

let memo: WorkSlide[] | undefined;

/** Every slide this build may show, in no particular order. Memoised per build (never anything that uses the date). */
export function library(): WorkSlide[] {
  if (memo) return memo;
  const lib: WorkSlide[] = [];
  const bySrc = new Map<string, WorkSlide & { match?: boolean }>();
  const push = (s: WorkSlide & { match?: boolean }) => {
    const prev = bySrc.get(s.src);
    if (prev) {
      // one picture in two projects: keep the project whose own category matches the picture's craft
      if (s.source === "project" && prev.source === "project" && s.match && !prev.match) Object.assign(prev, s);
      return;
    }
    bySrc.set(s.src, s);
    lib.push(s);
  };

  // 1. Real projects (projects.ts already drops concepts on the live build; `real` keeps review in parity).
  //    Every real project, on both copies: no project is held back (founder, 1 Oct 2026)
  projects.forEach((p, idx) => {
    if (!p.real) return;
    const client = clientOf(p);
    const added = projectAdded(p);
    const href = p.caseStudy ? (isCaseStudyLinkable(p.caseStudy) ? `/case-studies/${p.caseStudy}` : undefined) : `/work/${p.slug}`;
    for (const art of [p.cover, ...p.gallery]) {
      if (art.type !== "media" || EXCLUDE.has(art.key)) continue;
      const item = media[art.key];
      const video = item.kind === "video";
      const craft: Craft =
        CRAFT_OVERRIDE[art.key] ?? (video ? (/\b3D\b/.test(item.alt) ? "film3d" : "video") : CATEGORY_CRAFT[p.category]);
      push({
        id: `p:${art.key}`,
        src: video ? posterRaw(item.path) : cldSrc(item),
        ratio: item.ratio,
        alt: item.alt,
        client,
        craft,
        label: labelOf(craft, client),
        href,
        services: servicesFor(craft, p.services, Boolean(CRAFT_OVERRIDE[art.key])),
        industry: projectIndustry(p),
        market: marketOf(p.market),
        added,
        source: "project",
        order: idx,
        mediaKey: art.key,
        title: p.title,
        match: CATEGORY_CRAFT[p.category] === craft,
        // a desktop site screenshot keeps its logo corner when a card crops it (media.ts `position`), a phone capture its top
        ...(item.position ? { focus: item.position } : video || !captureFocus(craft, item.ratio) ? {} : { focus: captureFocus(craft, item.ratio) }),
      });
    }
  });

  // 2. Brand studies (never the proposal or a noindex study)
  brandStudies.forEach((b, idx) => {
    if (b.proposal || b.noindex) return;
    const name = b.name.replace(/\s*\(.*\)$/, "");
    const market = b.market && GULF_LABEL.test(b.market.label) ? "gulf" : "india";
    const added = iso(b.added, BRAND_STUDIES_ADDED);
    const href = brandStudyPath(b.slug);
    const t = thumbOf(b);
    push({
      id: `b:${b.slug}`,
      src: t.src,
      ratio: t.width / t.height,
      alt: coverOf(b).caption,
      client: name,
      craft: "identity",
      label: `${name} · ${b.kind.toLowerCase()}`,
      href,
      services: servicesFor("identity", b.services),
      industry: b.industry.slug,
      market,
      added,
      source: "brand",
      order: 100 - idx,
      focus: t.position,
    });
    b.pages
      .filter((pg) => !pg.hide && pg.role === "application")
      .forEach((pg, i) => {
        const own = (pg as typeof pg & { craft?: "identity" | "packaging" | "social" }).craft;
        const craft: Craft =
          own ??
          (UNIFORM.test(pg.caption) ? "identity" : PACK.test(pg.caption) ? "packaging" : SOCIAL.test(pg.caption) ? "social" : "identity");
        push({
          id: `b:${b.slug}:${i}`,
          src: pg.src,
          ratio: pg.width / pg.height,
          alt: pg.caption,
          client: name,
          craft,
          label: `${name} · ${craft === "identity" ? "brand" : CRAFT_LABEL[craft]} mockup`,
          href,
          services: servicesFor(craft, b.services),
          industry: b.industry.slug,
          market,
          added,
          source: "brand",
          order: 100 - idx - 0.01 * (i + 1),
        });
      });
  });

  // 3. AI films (live, never a concept or a sample slot)
  aiVideos.forEach((v, idx) => {
    if (!isLiveAiVideo(v) || v.concept || v.placeholder || !v.poster) return;
    push({
      id: `f:${v.id}`,
      src: v.poster,
      ratio: AI_VIDEO_RATIO[v.format],
      alt: `${v.title}, an AI film${v.client ? ` for ${v.client}` : ""}`,
      client: v.client,
      craft: "aifilm",
      label: v.client ? `${v.client} · AI film` : "AI product film",
      href: "/ai-videos",
      services: ["ai-video-production"],
      industry: v.industry,
      market: "any",
      added: iso(v.date, "2025-01-01"),
      source: "film",
      order: -idx,
      title: v.title,
    });
  });

  // 4. Case-study stills a study opts in (its `slides` when present, else the interim table)
  caseStudies.forEach((cs, idx) => {
    if (!isCaseStudyLinkable(cs.slug)) return;
    const own = (cs as typeof cs & { slides?: { image: Found; craft: Craft }[] }).slides;
    const list: [Found | undefined, Craft, ("own" | "google")?][] = own
      ? own.map((s) => [s.image, s.craft])
      : (CASE_SLIDES_INTERIM[cs.slug] ?? []).map(([file, craft, flag]) => [findImage(cs, file)[0], craft, flag]);
    const market = cs.markets.some((m) => GULF.includes(m)) ? "gulf" : "india";
    list.forEach(([img, craft, flag], i) => {
      if (!img || img.kind === "photo") return; // stock never feeds a slider
      const src = img.src && !img.src.endsWith(".mp4") ? img.src : img.poster;
      if (!src || src.startsWith("https://images.unsplash.com/")) return;
      const w = img.width || 16;
      const h = img.height || 10;
      push({
        id: `c:${cs.slug}:${i}`,
        src,
        ratio: w / h,
        alt: img.alt,
        client: cs.name,
        craft,
        label: labelOf(craft, cs.name, flag === "google" ? GOOGLE : undefined),
        href: `/case-studies/${cs.slug}`,
        services: servicesFor(craft, cs.services, flag !== "own"),
        industry: cs.industry.slug,
        market,
        added: iso(cs.published, "2026-01-01"),
        source: "case",
        order: 50 - idx - 0.01 * i,
        // a Google result's crop ends on the client's own result (left aligned): a tile that
        // crops it keeps that result in view
        focus: img.position ?? (flag === "google" ? "0% 100%" : captureFocus(craft, w / h)),
        ...(flag === "google" ? { words: GOOGLE } : {}),
      });
    });
  });

  memo = lib.map(({ match: _m, ...s }: WorkSlide & { match?: boolean }) => s);
  return memo;
}

/**
 * The ids a feed must leave out: SITEWIDE_HIDDEN's work, plus any clients
 * passed (a page's own). For the feeds on every page (`exclude` in a Feed).
 */
export function hiddenIds(clients: readonly string[] = []): Set<string> {
  const hide = clientIn([...SITEWIDE_HIDDEN, ...clients]);
  return new Set(library().filter((s) => hide(s.client)).map((s) => s.id));
}

/* ———————————————————————— Ordering ———————————————————————— */

/** The rotation day: the date in India, read at render time */
export function today(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
}

/** FNV-1a, 32 bit */
export function fnv(str: string): number {
  let h = 0x811c9dc5;
  for (const c of str) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function rotate<T>(a: readonly T[], n: number): T[] {
  if (!a.length) return [...a];
  const k = n % a.length;
  return [...a.slice(k), ...a.slice(0, k)];
}

type Orderable = { id: string; client?: string; craft: Craft; added: string; source: Source; order: number };

/** Never the same client twice in a row; prefer a different craft family too. `prev` = the item before the list. */
export function interleave<T extends Pick<Orderable, "client" | "craft">>(list: readonly T[], prev?: T): T[] {
  const out: T[] = [];
  const rest = [...list];
  let p = prev;
  while (rest.length) {
    const last = p;
    let i = rest.findIndex((s) => !last || (s.client !== last.client && FAMILY[s.craft] !== FAMILY[last.craft]));
    if (i < 0) i = rest.findIndex((s) => !last || s.client !== last.client);
    const [s] = rest.splice(i < 0 ? 0 : i, 1);
    out.push(s);
    p = s;
  }
  return out;
}

/** The first `n` of a list, one per client while it can (then the rest, in order) */
function distinctFirst<T extends { id: string; client?: string }>(list: readonly T[], n: number): T[] {
  const out: T[] = [];
  const seen = new Set<string>();
  for (const s of list) {
    if (out.length >= n) break;
    const k = s.client ?? s.id;
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(s);
  }
  for (const s of list) {
    if (out.length >= n) break;
    if (!out.includes(s)) out.push(s);
  }
  return out;
}

const byNewest = (a: Orderable, b: Orderable) =>
  a.added < b.added ? 1 : a.added > b.added ? -1 : SOURCE_RANK[a.source] - SOURCE_RANK[b.source] || b.order - a.order;

export const daysBetween = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / 864e5;

/**
 * The rotation offsets for a day and a placement. They move in turn, one
 * place a day (the head) or seven (the tail), from a start that differs per
 * placement: so every fresh piece leads once per cycle, fairly, instead of
 * a hash landing on the same few pieces several days running.
 */
function seeds(day: string, salt: string) {
  const n = Math.floor(Date.parse(day) / 864e5);
  return {
    head: (n + fnv(salt)) >>> 0,
    fresh: (n * 3 + fnv(`${salt}:fresh`)) >>> 0,
    tail: (n * 7 + fnv(`${salt}:tail`)) >>> 0,
  };
}

/**
 * Newest first, capped per client, a fresh head rotated daily, then the
 * rest of the fresh tier and the older work, each rotated daily and
 * interleaved (spec 2.5). With fewer fresh pieces than MIN_FRESH, the
 * newest older ones top the fresh tier up, after it: they never lead while
 * genuinely fresh work exists.
 */
export function orderSlides<T extends Orderable>(list: readonly T[], opts: OrderOpts, day = today()): T[] {
  const { salt, head, max, perClient } = opts;
  const seed = seeds(day, salt);
  const sorted = [...list].sort(byNewest);
  const counts = new Map<string, number>();
  const capped = sorted.filter((s) => {
    const k = s.client ?? s.id;
    const n = counts.get(k) ?? 0;
    if (n >= perClient) return false;
    counts.set(k, n + 1);
    return true;
  });
  const named = capped.filter((s) => s.client);
  const fresh = named.filter((s) => daysBetween(s.added, day) <= FRESH_DAYS);
  // too little fresh work: the newest older pieces stand in, after the fresh ones (never rotated ahead of them)
  const topUp = fresh.length < MIN_FRESH ? named.filter((s) => !fresh.includes(s)).slice(0, MIN_FRESH - fresh.length) : [];
  const freshIds = new Set([...fresh, ...topUp].map((s) => s.id));
  const brandNew = fresh.filter((s) => daysBetween(s.added, day) <= NEW_DAYS);
  const lead = brandNew.length * 2 <= fresh.length ? brandNew : [];
  // the visible slots show as many different clients as the fresh tier allows
  const headList = distinctFirst(
    interleave([
      ...rotate(lead, seed.head),
      ...rotate(
        fresh.filter((s) => !lead.includes(s)),
        seed.head,
      ),
      ...topUp,
    ]),
    head,
  );
  const headIds = new Set(headList.map((s) => s.id));
  const tail = interleave(
    [
      ...rotate(
        fresh.filter((s) => !headIds.has(s.id)),
        seed.fresh,
      ),
      ...topUp.filter((s) => !headIds.has(s.id)),
      ...rotate(
        capped.filter((s) => !freshIds.has(s.id)),
        seed.tail,
      ),
    ],
    headList[headList.length - 1],
  );
  return [...headList, ...tail].slice(0, max);
}

/* ———————————————————————— Feeds ———————————————————————— */

function pool(feed: Feed): WorkSlide[] {
  return library().filter(
    (s) =>
      (!feed.crafts || feed.crafts.includes(s.craft)) &&
      (!feed.services || s.services.some((x) => feed.services!.includes(x))) &&
      (!feed.industries || (s.industry != null && feed.industries.includes(s.industry))) &&
      (!feed.ratio || feed.ratio(s.ratio)) &&
      (!feed.video || (s.mediaKey != null && media[s.mediaKey].kind === "video")) &&
      !feed.exclude?.has(s.id),
  );
}

/** A placement's slides, in order (spec 2.6) */
export function slides(feed: Feed, opts: OrderOpts, day = today()): WorkSlide[] {
  const all = pool(feed);
  if (!feed.market) return orderSlides(all, opts, day);
  const mine = all.filter((s) => s.market === feed.market || s.market === "any");
  const first = orderSlides(mine, opts, day);
  if (mine.length >= (feed.min ?? 3)) return first;
  const rest = orderSlides(
    all.filter((s) => !mine.includes(s) && !(s.mediaKey && OWN_MARKET_ONLY.has(s.mediaKey))),
    { ...opts, salt: `${opts.salt}:fill`, head: 0 },
    day,
  );
  return [...first, ...rest].slice(0, opts.max);
}

/**
 * The slides of one service, as a section tile wants them: `exclude` first,
 * reuse when fewer than 2 remain. The tile opens on a piece that is squarely
 * this service's (Branding opens on an identity, not on packaging it also
 * counts), taken from the first few so the fresh head still leads.
 */
export function serviceSlides(
  slug: ServiceSlug,
  opts: OrderOpts,
  exclude?: Set<string>,
  market?: "india" | "gulf",
  day = today(),
): WorkSlide[] {
  let list = slides({ services: [slug], exclude, market }, opts, day);
  if (list.length < 2 && exclude?.size) list = slides({ services: [slug], market }, opts, day);
  // promote a piece that is squarely this service's, but never old work over a fresh lead
  const fresh = (s: WorkSlide) => daysBetween(s.added, day) <= FRESH_DAYS;
  const leadStale = list[0] ? !fresh(list[0]) : false;
  const i = list.findIndex((s) => CRAFT_SERVICES[s.craft][0] === slug && (fresh(s) || leadStale));
  if (i > 0 && i < 4) list = [list[i], ...list.slice(0, i), ...list.slice(i + 1)];
  return list;
}

/**
 * Tiles side by side (a bento band, a location grid) should not open on the
 * same client: when a list's first piece is a client another tile already
 * leads with, the first of its next three pieces with a new client leads
 * instead, never old work over a fresh lead (spec 2.5: the first visible
 * slot shows new work; with no fresh alternative the tile keeps its lead).
 * `leads` collects the clients leading so far (mutated).
 */
export function freshLead<T extends { client?: string; added?: string }>(list: T[], leads: Set<string>, day = today()): T[] {
  const first = list[0]?.client;
  const fresh = (s: T) => !s.added || daysBetween(s.added, day) <= FRESH_DAYS;
  if (first && leads.has(first)) {
    const leadFresh = fresh(list[0]);
    const k = list.slice(1, 4).findIndex((s) => (!s.client || !leads.has(s.client)) && (!leadFresh || fresh(s)));
    if (k >= 0) list = [list[k + 1], ...list.slice(0, k + 1), ...list.slice(k + 2)];
  }
  if (list[0]?.client) leads.add(list[0].client);
  return list;
}

export type CellShape = "wide" | "square" | "tall" | "any";

const suits = (shape: CellShape, r: number) =>
  shape === "wide" ? r >= 1.3 : shape === "tall" ? r <= 0.9 : shape === "square" ? r > 0.72 && r < 1.9 : true;

/**
 * Hands an ordered list to the cells of a mosaic in turn (cell 0 gets items
 * 0, C, 2C...), but a cell with a shape takes the next item in the next
 * few that suits it. Order is kept as far as the shapes allow, so each cell
 * still leads with fresh work.
 *
 * - A shaped cell never takes a piece that doesn't suit it (a 0.56 portrait
 *   in a 2.2:1 cell is a thin band): when nothing in the window suits, the
 *   cell sits the round out and the piece waits for a cell it suits; a
 *   piece no cell suits is dropped.
 * - Cells change one at a time, so a cell's round r shows beside the other
 *   cells' rounds r and r - 1: a cell skips a piece whose client those show
 *   when the window has another (the relay also checks at run time).
 * - A piece no cell suits never enters the window (8 Oct 2026): it would only
 *   be dropped later, and while it waited it took a window slot from a piece
 *   that could avoid a repeat (two 9:16 reel frames in the home process
 *   story's list pushed its side-by-side repeats over the limit).
 */
export function deal<T extends { ratio: number; client?: string }>(list: readonly T[], cells: readonly CellShape[]): T[][] {
  const out: T[][] = cells.map(() => []);
  const rest = list.filter((s) => cells.some((shape) => suits(shape, s.ratio)));
  const window = Math.max(2, cells.length * 2);
  while (rest.length) {
    let placed = 0;
    for (let c = 0; c < cells.length && rest.length; c++) {
      const r = out[c].length;
      // what can sit beside this piece: the other cells' rounds r - 1 and r, and this cell's own last piece
      const near = new Set<string>();
      const prev = out[c][r - 1]?.client;
      if (prev) near.add(prev);
      for (let o = 0; o < cells.length; o++) {
        if (o === c) continue;
        for (const x of [out[o][r - 1], out[o][r]]) if (x?.client) near.add(x.client);
      }
      const look = rest.slice(0, window);
      let i = look.findIndex((s) => suits(cells[c], s.ratio) && !(s.client && near.has(s.client)));
      if (i < 0) i = look.findIndex((s) => suits(cells[c], s.ratio));
      if (i < 0) continue; // nothing here suits this cell: it sits this round out
      out[c].push(rest.splice(i, 1)[0]);
      placed++;
    }
    // the window holds only pieces no cell suits: drop the first and look again
    if (!placed) rest.shift();
  }
  return out;
}

/** Plain props for a client component. `alt: false` drops the alt text (decorative placements). */
export function toClient(
  s: WorkSlide,
  { alt = true, href = true, ratio = true, id = false }: { alt?: boolean; href?: boolean; ratio?: boolean; id?: boolean } = {},
): ClientSlide {
  const out: ClientSlide = { src: packSrc(s.src), label: s.label };
  if (ratio) out.ratio = Math.round(s.ratio * 1000) / 1000;
  if (id) out.id = s.id;
  if (alt) out.alt = s.alt;
  if (href && s.href) out.href = s.href;
  if (s.focus && s.focus !== "50% 50%") out.focus = s.focus;
  return out;
}

/* ———————————————————————— Research and planning (the home process story) ———————————————————————— */

/** A case-study capture of Meta's public Ad Library (a dated lookup of a client's live ads) */
const AD_LIBRARY = /-meta-ad-library-[^/]*$/;
const AD_LIBRARY_WORDS = "Meta Ad Library";

/**
 * "Discover" (founder, 3 Oct 2026: real screens from our work, not a stock
 * photo): the dated checks our case studies record. Each verified Google
 * ranking's screenshot (rankings[].evidence, the founder's own searches:
 * "Google result", cropped to the client's own result) and each capture of
 * Meta's Ad Library in a study ("Meta Ad Library"). Linkable studies only;
 * a stock photo never comes in. Not part of library(): these feed the
 * process story alone, which takes them out of its Scale step.
 */
export function checkSlides(): WorkSlide[] {
  const out: WorkSlide[] = [];
  caseStudies.forEach((cs, idx) => {
    if (!isCaseStudyLinkable(cs.slug)) return;
    const shared = {
      client: cs.name,
      href: `/case-studies/${cs.slug}`,
      industry: cs.industry.slug,
      market: (cs.markets.some((m) => GULF.includes(m)) ? "gulf" : "india") as WorkSlide["market"],
      added: iso(cs.published, "2026-01-01"),
      source: "case" as const,
    };
    cs.rankings.forEach((r, i) => {
      const e = r.evidence;
      if (r.status !== "verified" || !e) return;
      out.push({
        ...shared,
        id: `k:${cs.slug}:${i}`,
        src: e.src,
        ratio: e.width / e.height,
        alt: e.alt,
        craft: "seo",
        label: labelOf("seo", cs.name, GOOGLE),
        services: ["seo"],
        order: 50 - idx - 0.01 * i,
        // the crop ends on the client's own result, left aligned (as in the library)
        focus: "0% 100%",
        words: GOOGLE,
      });
    });
    [...imagesWhere(cs, (src) => AD_LIBRARY.test(src)).values()].forEach((img, i) => {
      if (!img.src || img.kind === "photo") return;
      out.push({
        ...shared,
        id: `k:${cs.slug}:ads:${i}`,
        src: img.src,
        ratio: (img.width || 16) / (img.height || 10),
        alt: img.alt,
        craft: "ads",
        label: labelOf("ads", cs.name, AD_LIBRARY_WORDS),
        services: ["performance-marketing"],
        order: 50 - idx - 0.5 - 0.01 * i,
        focus: img.position ?? "0% 0%",
        words: AD_LIBRARY_WORDS,
      });
    });
  });
  return out;
}

/** A brand-book page that shows the thinking: a logo's concept, or one master brand over its divisions */
const PLAN_PAGE = /\bconcept\b|\bmaster brand\b/i;

/**
 * Where a plan page's crop sits in the process story's picture cell (about
 * 1.18 : 1, so a 1.56 page loses a quarter of its width): past Tagus
 * Global's grey title column, and past Clarix's page titles, so no word is
 * cut at the edge. By file name inside /case-studies/branding/.
 */
const PLAN_FOCUS: Record<string, string> = {
  "tagus-global/03-construction.webp": "70% 50%",
  "tagus-global/04-sub-brands.webp": "70% 50%",
  "clarix-education/04-construction.webp": "75% 50%",
  "clarix-education/05-logo-concept.webp": "100% 50%",
};

/**
 * "Strategise": the pages of our brand books where a brand is thought
 * through before anything is applied. A logo's concept, how each mark is
 * built (every book's construction page) and a brand's architecture (Tagus
 * Global's one master brand over three divisions), labelled for what they
 * are ("Damascas · logo concept"). Never a mockup, a photo, the proposal or
 * a noindex book. Not part of library(): the process story's alone.
 */
export function planSlides(): WorkSlide[] {
  const out: WorkSlide[] = [];
  brandStudies.forEach((b, idx) => {
    if (b.proposal || b.noindex) return;
    const name = b.name.replace(/\s*\(.*\)$/, "");
    const market = b.market && GULF_LABEL.test(b.market.label) ? "gulf" : "india";
    b.pages.forEach((pg, i) => {
      if (pg.hide || pg.role === "application" || pg.role === "photo") return;
      if (pg.role !== "construction" && !PLAN_PAGE.test(pg.caption)) return;
      const words = /\bconcept\b/i.test(pg.caption)
        ? "logo concept"
        : /\bmaster brand\b/i.test(pg.caption)
          ? "brand architecture"
          : "logo construction";
      const focus = PLAN_FOCUS[pg.src.replace(/^.*\/branding\//, "")];
      out.push({
        id: `b:${b.slug}:plan:${i}`,
        src: pg.src,
        ratio: pg.width / pg.height,
        alt: pg.caption,
        client: name,
        craft: "identity",
        label: `${name} · ${words}`,
        href: brandStudyPath(b.slug),
        services: servicesFor("identity", b.services),
        industry: b.industry.slug,
        market,
        added: iso(b.added, BRAND_STUDIES_ADDED),
        source: "brand",
        order: 100 - idx - 0.01 * (i + 1),
        words,
        ...(focus ? { focus } : {}),
      });
    });
  });
  return out;
}

/* ———————————————————————— Site captures ———————————————————————— */

export type SiteKind = "website" | "store";

/**
 * Captures whose manifest entry predates their case study (capture run, 30
 * Sep 2026: "set it in SITES and run --from"). Only used when the manifest
 * has no `caseStudy` and the study exists.
 */
const CAPTURE_STUDY: Record<string, string> = { luxart: "luxart-builders", yesjay: "yesjay" };

function studyOf(c: SiteCapture): string | undefined {
  const slug = c.caseStudy ?? CAPTURE_STUDY[c.slug];
  return slug && getCaseStudy(slug) ? slug : undefined;
}

function kindOf(c: SiteCapture): SiteKind {
  const p = c.project ? projects.find((x) => x.slug === c.project) : undefined;
  return p?.category === "ecommerce" ? "store" : "website";
}

/** Captures this build may show, as the capture manifest's own switches say (site-captures.ts visibleSiteCaptures) */
function visibleCaptures(): SiteCapture[] {
  // home pages only: a capture of one other page (`page`, a ranking guide) is pageCapture()'s alone
  return visibleSiteCaptures({ zajelLinkable: ZAJEL_LINKABLE, live: IS_LIVE }).filter((c) => !c.page);
}

function captureOrderable(c: SiteCapture, i: number) {
  const study = studyOf(c);
  const cs = study ? getCaseStudy(study) : undefined;
  const p = c.project ? projects.find((x) => x.slug === c.project) : undefined;
  const added = iso(cs?.published ?? (p ? projectAdded(p) : undefined), c.captured);
  return { id: c.slug, client: c.brand, craft: (kindOf(c) === "store" ? "store" : "website") as Craft, added, source: "case" as Source, order: -i, c };
}

/** Site captures for a site-scroll placement: newest first by their case study or project, the head rotating daily */
export function sites({
  kind,
  salt,
  max = 8,
  head = 1,
}: {
  kind?: SiteKind;
  /** "desktop" | "mobile": every capture has both today; kept for the API */
  device?: "desktop" | "mobile";
  salt: string;
  max?: number;
  head?: number;
}): SiteCapture[] {
  const list = visibleCaptures()
    .filter((c) => !kind || kindOf(c) === kind)
    .map(captureOrderable);
  return orderSlides(list, { salt: `sites:${salt}`, head, max, perClient: 1 }).map((o) => o.c);
}

/** The one capture linked to a case study or a project (same gates). Never look captures up by hand. */
export function captureFor({ caseStudy, project }: { caseStudy?: string; project?: string }): SiteCapture | undefined {
  return visibleCaptures().find((c) => (caseStudy && studyOf(c) === caseStudy) || (project && c.project === project));
}

/**
 * The capture of one page of a case study's site that is not its home page,
 * by the page's path: the guide a ranking names (case-studies.ts
 * `rankings[].page`), so a proof can scroll the very page its claim is about.
 * Same gates as captureFor(); never in sites() or captureFor().
 */
export function pageCapture({ caseStudy, page }: { caseStudy: string; page: string }): SiteCapture | undefined {
  return visibleSiteCaptures({ zajelLinkable: ZAJEL_LINKABLE, live: IS_LIVE }).find((c) => c.page === page && studyOf(c) === caseStudy);
}

/** What a SiteScroll frame receives: one device's shot, slim */
export type ClientSite = {
  /** capture slug (only where a caller asks for it) */
  id?: string;
  /** chip text: "Xale · website" */
  label: string;
  /** browser-bar label; never for ZAJEL */
  domain?: string;
  src: string;
  /** image px */
  width: number;
  height: number;
  /** the CSS viewport it was captured in: one screen = vh x width / vw image px */
  vw: number;
  vh: number;
  /** colour at the top of the page, for the frame while it loads */
  bg: string;
  /** image px of a solid header the frame may pin (0 = don't) */
  pin: number;
  /** the site's own bottom bar, pinned over the page (image px; see SiteCaptureShot.bar) */
  bar?: { src: string; width: number; height: number; bottom: number };
  /** desktop: the 2x file for wide frames on Retina screens (SiteCaptureShot.hi; site-layer.ts withHi) */
  hi?: { src: string; width: number };
  alt?: string;
};

/** "Xale · website", "Furnixr · online store", Skymark's says design (the manifest's `work`) */
export function siteLabel(c: SiteCapture): string {
  if (/designed by/i.test(c.work) && !/built/i.test(c.work)) return `${c.brand} · website design`;
  return `${c.brand} · ${kindOf(c) === "store" ? "online store" : "website"}`;
}

export function siteProps(
  c: SiteCapture,
  device: "desktop" | "mobile",
  { alt = false, domain = false }: { alt?: boolean; domain?: boolean } = {},
): ClientSite {
  const shot: SiteCaptureShot = c[device];
  const out: ClientSite = {
    label: siteLabel(c),
    src: shot.src,
    width: shot.width,
    height: shot.height,
    vw: shot.viewport.width,
    vh: shot.viewport.height,
    bg: shot.bg,
    pin: shot.pinHeader,
    ...(shot.bar ? { bar: shot.bar } : {}),
    ...(shot.hi ? { hi: { src: shot.hi.src, width: shot.hi.width } } : {}),
  };
  // the browser bar's label only where a browser frame shows it; never ZAJEL's address
  if (domain && c.domain && c.gate !== "zajel") out.domain = c.domain;
  if (alt) out.alt = shot.alt;
  return out;
}

/* ———————————————————————— Home rail cards ———————————————————————— */

export type WorkCard = {
  id: string;
  href: string;
  title: string;
  line: string;
  meta: string;
  image: ClientSlide;
  featured?: boolean;
};

const categoryLabel = (c: ProjectCategory) => projectCategories.find((x) => x.slug === c)?.label ?? c;

/**
 * The home "Proof, not promises" rail: real projects with a /work page and
 * the brand studies (case studies have their own section), newest first,
 * the first `head` fresh, the tail rotating daily; `featured` is a one
 * place boost in the tail, not a filter.
 */
export function cards({ salt = "rail", max = 8, head = 3 }: { salt?: string; max?: number; head?: number } = {}, day = today()): WorkCard[] {
  type C = Orderable & { card: WorkCard };
  const list: C[] = [];
  projects.forEach((p, idx) => {
    if (!p.real || p.caseStudy || p.cover.type !== "media" || EXCLUDE.has(p.cover.key)) return;
    const s = library().find((x) => x.id === `p:${(p.cover as { key: MediaKey }).key}`);
    if (!s) return;
    const client = clientOf(p);
    list.push({
      id: `card:${p.slug}`,
      client,
      craft: s.craft,
      added: projectAdded(p),
      source: "project",
      order: idx,
      card: {
        id: `card:${p.slug}`,
        href: `/work/${p.slug}`,
        title: p.title,
        line: p.tagline,
        meta: `${categoryLabel(p.category)} · ${p.location || marketLabels[p.market]}`,
        image: toClient(s, { href: false }),
        featured: p.featured,
      },
    });
  });
  brandStudies.forEach((b, idx) => {
    if (b.proposal || b.noindex) return;
    const s = library().find((x) => x.id === `b:${b.slug}`);
    if (!s) return;
    list.push({
      id: `card:b:${b.slug}`,
      client: s.client,
      craft: "identity",
      added: s.added,
      source: "brand",
      order: 100 - idx,
      card: {
        id: `card:b:${b.slug}`,
        href: brandStudyPath(b.slug),
        title: b.name.replace(/\s*\(.*\)$/, ""),
        line: b.teaser,
        meta: [b.kind, b.location].filter(Boolean).join(" · "),
        image: toClient(s, { href: false }),
      },
    });
  });
  const ordered = orderSlides(list, { salt, head, max: list.length, perClient: 1 }, day);
  // featured: one place up in the tail (never into the fresh head)
  for (let i = head + 1; i < ordered.length; i++) {
    if (ordered[i].card.featured && !ordered[i - 1].card.featured) [ordered[i - 1], ordered[i]] = [ordered[i], ordered[i - 1]];
  }
  return ordered.slice(0, max).map((c) => c.card);
}

/* ———————————————————————— Navigation ———————————————————————— */

/** Items with no real work keep a colour word and link to their own page */
const NAV_WORDS: Record<string, Pick<NavWord, "word" | "bg"> & { cat?: string }> = {
  // cat: one line in the mega preview's caption (13 px, about 264 px wide): 38 characters at most
  "it-support": { word: "it support", bg: "#3cd282", cat: "Devices, email and backups for teams" },
  // the Xale product films and Xale AI live outside the feed (content/showcase/saas-videos.ts): a word each
  "saas-explainer-videos": { word: "saas", bg: "#3cd282", cat: "Ten films we made for Xale CRM" },
  "ai-automation": { word: "workflows", bg: "#ff5b4a", cat: "Workflows, with AI where it pays" },
  "app-development": { word: "apps", bg: "#4cc9ff" },
  // push 25: until ReelsBuddy's ERP pictures reach the feed under this service, a word (its tile's tangerine)
  "erp-development": { word: "erp", bg: "#ff6b2c", cat: "Sales, projects, HR and accounts" },
  seo: { word: "seo", bg: "#4cc9ff", cat: "Rank on Google, get cited in AI answers" },
  healthcare: { word: "health", bg: "#4cc9ff" },
  jewellery: { word: "gold", bg: "#ffd23f" },
  "beauty-wellness": { word: "beauty", bg: "#ff5b4a" },
};

/** "Brand identity", "3D product film", brand studies their kind */
function navCat(s: WorkSlide): string {
  if (s.source === "brand" && !s.id.slice(2).includes(":")) {
    const b = brandStudies.find((x) => `b:${x.slug}` === s.id);
    if (b) return b.kind;
  }
  if (s.source === "brand") return cap(`${s.craft === "identity" ? "brand" : CRAFT_LABEL[s.craft]} mockup`);
  const l = s.words ?? craftWords(s.craft, s.client);
  return /^[A-Z0-9]/.test(l) ? l : cap(l);
}

/** A menu's title and category for a piece: the client and the craft, or (unnamed) its own name and the craft */
function navTitle(s: WorkSlide): [title: string, cat: string] {
  if (s.client) return [s.client, navCat(s)];
  // an unnamed AI film: "Lounge chair in the round" · "AI product film", never "AI product film" twice
  if (s.craft === "aifilm") return [s.title ?? s.label, "AI product film"];
  return [s.title ?? s.label, navCat(s)];
}

/** Landscape work (brand pages at 1.56, site stills at 1.6) crops its words in a 4:5 frame */
const PORTRAITISH = 1.25;

/**
 * A 4:5 frame's pick: the fresh head stays first; after it, portrait and
 * square pieces (up to 1.3:1) in their order, and landscape pieces only to
 * make up `min`. A landscape piece that stays shows whole on a mat
 * (MegaMenu, the phone sheet's cards).
 */
export function frameFriendly<T extends { ratio: number }>(list: readonly T[], n: number, min = 3): T[] {
  if (list.length < 2) return list.slice(0, n);
  const [head, ...rest] = list;
  const fit = rest.filter((s) => s.ratio <= 1.3);
  const wide = rest.filter((s) => s.ratio > 1.3);
  // landscape pieces only while the list would otherwise be shorter than `min`
  return [head, ...fit, ...wide.slice(0, Math.max(0, min - 1 - fit.length))].slice(0, n);
}

/** The mega menu's sliders: up to this many pieces per item */
export const NAV_MAX = 8;

/**
 * A menu slider's pick from a feed already in order (newest first, the fresh
 * head rotating daily), up to `n`, no piece twice: every fresh client's first
 * piece, then each one's second, then the older work's clients and the rest of
 * the fresh work by turns (a round is each client's next piece, in feed order).
 * So new work leads and repeats first, but one client never fills the slider
 * while others have work, and never shows twice in a row in a slider that
 * shows another client, its last piece and its first included (the slider
 * loops; it ends sooner rather than repeat). An unnamed piece counts as the
 * name the menu shows for it (its project's or its film's own).
 */
export function navPick<T extends { id: string; client?: string; added: string; title?: string }>(
  list: readonly T[],
  n = NAV_MAX,
  day = today(),
): T[] {
  // who a piece is in the menu: its client, or (unnamed) the name the menu shows for it, so the
  // unnamed reels of "Brand Reels" count as one, and two unnamed films with their own names as two
  const who = (s: T) => s.client ?? s.title;
  const rounds = (tier: readonly T[]): T[][] => {
    const queues: { client?: string; q: T[] }[] = [];
    for (const s of tier) {
      const hit = who(s) ? queues.find((x) => sameClient(x.client, who(s))) : undefined;
      if (hit) hit.q.push(s);
      else queues.push({ client: who(s), q: [s] });
    }
    const out: T[][] = [];
    for (let r = 0; queues.some((x) => x.q[r]); r++) out.push(queues.flatMap((x) => (x.q[r] ? [x.q[r]] : [])));
    return out;
  };
  const isFresh = (s: T) => daysBetween(s.added, day) <= FRESH_DAYS;
  const fresh = rounds(list.filter(isFresh));
  const older = rounds(list.filter((s) => !isFresh(s)));
  const order: T[] = [...(fresh[0] ?? []), ...(fresh[1] ?? [])];
  for (let r = 0; r < Math.max(older.length, fresh.length - 2); r++) order.push(...(older[r] ?? []), ...(fresh[r + 2] ?? []));
  const seen = new Set<string>();
  const rest = order.filter((s) => !seen.has(s.id) && Boolean(seen.add(s.id)));
  // one group per client (sameClient: "Xale CRM" is "Xale"); an unnamed piece is its own name's
  const names: (string | undefined)[] = [];
  const groupOf = new Map<string, number>();
  for (const s of list) {
    const c = who(s);
    let k = c ? names.findIndex((x) => x !== undefined && sameClient(x, c)) : -1;
    if (k < 0) k = names.push(c) - 1;
    groupOf.set(s.id, k);
  }
  const g = (s: T) => groupOf.get(s.id) ?? -1;
  // never one client twice in a row while another client still has a piece to show: the next
  // piece in that order with another client comes forward (a round's first piece could follow
  // the same client's last, or one client could be all that is left of a round). Once every
  // fresh client has shown (at once, when nothing is fresh), the client holding most of what
  // is left goes whenever it may, so the others' last pieces still stand between its pieces
  // instead of running out first and leaving its pieces back to back. When only the last
  // client's pieces are left in a slider that has shown another client, it ends there (a
  // one-client slider keeps all its pieces: its client's work is all there is).
  const freshGroups = new Set(list.filter(isFresh).map(g));
  const out: T[] = [];
  const shown = new Set<number>();
  while (out.length < n && rest.length) {
    const prev = out.length ? g(out[out.length - 1]) : undefined;
    let i = prev === undefined ? 0 : rest.findIndex((s) => g(s) !== prev);
    if (i < 0 && out.some((s) => g(s) !== prev)) break;
    if ([...freshGroups].every((k) => shown.has(k))) {
      const count = new Map<number, number>();
      for (const s of rest) count.set(g(s), (count.get(g(s)) ?? 0) + 1);
      const [top, c] = [...count].reduce((a, b) => (b[1] > a[1] ? b : a));
      if (top !== prev && c > rest.length - c) i = rest.findIndex((s) => g(s) === top);
    }
    const s = rest.splice(Math.max(0, i), 1)[0];
    shown.add(g(s));
    out.push(s);
  }
  // The slider loops (the menu steps from its last piece back to its first), so the last piece
  // and the head are neighbours too. When they share a client in a slider that shows another,
  // the last piece moves back to the latest place between two other clients after every fresh
  // client's first piece (new clients still lead); else the next piece in the order whose client
  // is neither neighbour's takes its place (web development: DiYES ... Clarix, then Luxart's
  // second page, not DiYES again); else the slider ends a piece sooner (real estate: Hiline, Big
  // Deals; hotels: six pieces, as Ynad's three need the others' three between them).
  const head = out.length ? g(out[0]) : undefined;
  if (out.length > 2 && g(out[out.length - 1]) === head && out.some((s) => g(s) !== head)) {
    const s = out.pop()!;
    const lead = Math.max(0, ...[...freshGroups].map((k) => out.findIndex((x) => g(x) === k)));
    let at = -1;
    for (let i = out.length - 1; i > lead && at < 0; i--) if (g(out[i - 1]) !== head && g(out[i]) !== head) at = i;
    if (at > 0) out.splice(at, 0, s);
    else {
      const next = rest.find((x) => g(x) !== head && g(x) !== g(out[out.length - 1]));
      if (next) out.push(next);
    }
  }
  return out;
}

/**
 * The mega menu's sliders: per service and industry, up to NAV_MAX pieces of
 * its real work (navPick: newest first, every client before any repeats; the
 * first one shows on a row change), or a word block where there is none; and
 * each menu's idle slider (no row lit): recent work, one piece per client.
 * Served as /nav-previews.json, which the header fetches on the first menu
 * intent (about 100 unique slides).
 */
export function navPreviews(serviceSlugs: readonly string[], day = today()): NavPreviews {
  // on every page: never SITEWIDE_HIDDEN's work
  const exclude = hiddenIds();
  const table: NavSlide[] = [];
  const at = new Map<string, number>();
  const idx = (s: WorkSlide, fallback: string) => {
    let i = at.get(s.id);
    if (i == null) {
      i = table.length;
      at.set(s.id, i);
      const [title, cat] = navTitle(s);
      const row: NavSlide = [packSrc(s.src), title, cat, s.href ?? fallback, Math.round(s.ratio * 100) / 100];
      if (s.focus && s.focus !== "50% 50%") row.push(s.focus);
      table.push(row);
    }
    return i;
  };
  /** an item's slider: its whole feed in order (the fresh head rotating daily), then navPick */
  const pick = (feed: Feed, salt: string) =>
    navPick(slides({ ...feed, exclude }, { salt, head: 1, max: 99, perClient: NAV_MAX }, day), NAV_MAX, day);
  const services: NavPreviews["services"] = {};
  for (const slug of serviceSlugs) {
    const sv = allServices.find((x) => x.slug === slug);
    if (!sv) continue;
    const href = `/services/${slug}`;
    const list = pick({ services: [sv.slug] }, `menu:${slug}`);
    const w = NAV_WORDS[slug];
    services[slug] = list.length
      ? list.map((s) => idx(s, href))
      : { word: w?.word ?? sv.name.toLowerCase(), bg: w?.bg ?? "#4cc9ff", title: sv.name, cat: w?.cat ?? sv.short, href };
  }
  const industries: NavPreviews["industries"] = {};
  for (const ind of allIndustries) {
    const href = `/industries/${ind.slug}`;
    const list = pick({ industries: [ind.slug] }, `menu:${ind.slug}`);
    const w = NAV_WORDS[ind.slug];
    industries[ind.slug] = list.length
      ? list.map((s) => idx(s, href))
      : {
          word: w?.word ?? ind.name.toLowerCase().split(/\s/)[0],
          bg: w?.bg ?? "#4cc9ff",
          title: `${ind.name} playbook`,
          cat: "Channels, budget and the first 90 days",
          href,
        };
  }
  // the idle sliders: recent work, one piece per client, the fresh head rotating daily (each menu its own)
  const recent = (feed: Feed, salt: string) =>
    slides({ ...feed, exclude }, { salt, head: NAV_MAX, max: NAV_MAX, perClient: 1 }, day).map((s) => idx(s, "/work"));
  const idle = {
    services: recent({ services: serviceSlugs.filter((x): x is ServiceSlug => allServices.some((sv) => sv.slug === x)) }, "menu:recent"),
    industries: recent({ industries: allIndustries.map((i) => i.slug) }, "menu:recent:industries"),
  };
  return { slides: table, services, industries, idle };
}

/**
 * The phone menu's "Recent work": six pieces, one per client, newest first,
 * the head rotating daily; portrait and square pieces preferred. Each card
 * takes its piece's shape at one height (ratio 0.8 to 1.6, Header.tsx).
 */
export function recentWork(day = today()): NavRecent[] {
  // on every page: never SITEWIDE_HIDDEN's work
  const pick = frameFriendly(slides({ exclude: hiddenIds() }, { salt: "recent", head: 6, max: 12, perClient: 1 }, day), 6, 6);
  return pick.map((s) => {
    const [title, cat] = navTitle(s);
    return {
      src: s.src,
      alt: s.alt,
      title,
      cat,
      href: s.href ?? "/work",
      ratio: Math.round(s.ratio * 100) / 100,
      ...(s.focus && s.focus !== "50% 50%" ? { focus: s.focus } : {}),
    };
  });
}
