/**
 * Home hero "work wall" — a contact sheet of solid-colour WORD tiles
 * (what we do) mixed with REAL WORK tiles (Cloudinary media from
 * media.ts). Authored row by row: this order is the first-paint
 * composition; the shuffle button re-deals it client-side.
 *
 * `a` = tile aspect (width ÷ row height) before its row is justified.
 * Rows should sum to roughly the same aspect (~9.5) so nothing stretches.
 * `dim` = resting veil opacity for media (default .6): lift it for bright
 * white mockups, drop it for dark stage shots, so the wall rests even.
 * The viewport initially shows rows 2–4 around their horizontal middle,
 * so the strongest tiles live there ("hi" sits dead centre of row 2).
 */
import type { MediaKey } from "@/content/media";
import type { ServiceSlug } from "@/content/types";

/** Case-study slugs the wall links to (/work/<slug>) */
type WallProjectSlug =
  | "kursii-seating-brand-identity"
  | "tea-today-brand-identity"
  | "tea-today-packaging"
  | "proteinuts-packaging"
  | "proteinuts-ecommerce"
  | "moto-craze-brand-identity"
  | "moto-craze-website"
  | "evergreen-video-ads-print"
  | "evergreen-social"
  | "skymark-education-website"
  | "skymark-reels"
  | "tailor-on-wheels-social"
  | "hiline-website"
  | "accounts-crm-dashboard";

interface TileBase {
  id: string;
  /** aspect before justification (width in row heights) */
  a: number;
  href: string;
  /** hover label, line 1 */
  title: string;
  /** hover label, line 2 (discipline) */
  cat: string;
}

export interface WordTile extends TileBase {
  kind: "word";
  word: string;
  /** rendered width of `word` in em (Poppins 600, -0.06em tracking) */
  em: number;
  bg: string;
  fg: string;
}

export interface MediaTile extends TileBase {
  kind: "media";
  media: MediaKey;
  /** resting veil opacity (default .6) */
  dim?: number;
}

export type WallTileData = WordTile | MediaTile;

/** Measured in headless Chrome at 100px (Poppins 600, -0.06em) */
const EM: Record<string, number> = {
  hi: 0.819,
  websites: 4.032,
  branding: 4.236,
  videos: 2.995,
  marketing: 4.796,
  crm: 1.874,
  social: 2.659,
  seo: 1.62,
  apps: 2.339,
  design: 3.097,
  reels: 2.161,
  ads: 1.721,
  packaging: 4.975,
  growth: 3.253,
  "ui/ux": 2.326,
};

/* Confident solids that sit well on black-blue */
const C = {
  electric: "#280cf2",
  blue: "#1f48ff",
  cyan: "#4cc9ff",
  lime: "#c6f432",
  tangerine: "#ff6b2c",
  sun: "#ffd23f",
  cream: "#f1ece2",
  white: "#f5f7ff",
  navy: "#0a1873",
  ink: "#0b1024",
} as const;

const svc = (slug: ServiceSlug) => `/services/${slug}`;
const work = (slug: WallProjectSlug) => `/work/${slug}`;

function word(
  w: string,
  a: number,
  bg: string,
  fg: string,
  href: string,
  title: string,
  cat: string,
): WordTile {
  return { kind: "word", id: `w-${w.replace(/\W/g, "")}`, word: w, em: EM[w] ?? w.length * 0.55, a, bg, fg, href, title, cat };
}

function shot(
  media: MediaKey,
  a: number,
  href: string,
  title: string,
  cat: string,
  dim?: number,
): MediaTile {
  return { kind: "media", id: `m-${media}`, media, a, href, title, cat, dim };
}

const KURSII = work("kursii-seating-brand-identity");
const TEA = work("tea-today-brand-identity");
const TEA_PACK = work("tea-today-packaging");
const PNUT_PACK = work("proteinuts-packaging");
const PNUT_SHOP = work("proteinuts-ecommerce");
const MOTO = work("moto-craze-brand-identity");
const MOTO_WEB = work("moto-craze-website");
const EVERGREEN = work("evergreen-video-ads-print");
const EVERGREEN_SOCIAL = work("evergreen-social");
const SKYMARK = work("skymark-education-website");
const SKYMARK_REELS = work("skymark-reels");
const HILINE = work("hiline-website");
const ACCOUNTS = work("accounts-crm-dashboard");
// Bosq's chair films live on its case study (the portfolio entry has no /work page)
const BOSQ = "/case-studies/bosq";

export const wallRows: WallTileData[][] = [
  // 0 — top edge (mostly off-screen until the wall drifts)
  [
    shot("evergreenCover", 1, EVERGREEN, "Evergreen", "Brochure design", 0.7),
    word("packaging", 2.3, C.navy, C.cream, svc("packaging-design"), "Packaging", "Packaging design"),
    shot("proteinMobile", 0.85, PNUT_SHOP, "Proteinuts", "E-commerce", 0.52),
    shot("kursiiFleet", 1.25, KURSII, "Kursii", "Brand rollout", 0.55),
    word("ads", 1.45, C.sun, C.electric, svc("performance-marketing"), "Ads", "Meta & Google ads"),
    shot("teaCup", 0.85, TEA_PACK, "Tea Today", "Packaging", 0.66),
    shot("motoLogo", 1, MOTO, "Moto Craze", "Brand identity", 0.5),
    shot("proteinPineapple", 0.9, PNUT_PACK, "Proteinuts", "Packaging", 0.64),
  ],
  // 1
  [
    shot("teaLogoOrange", 1.28, TEA, "Tea Today", "Brand identity", 0.66),
    shot("hilineMobile", 0.8, HILINE, "Hiline", "First website", 0.55),
    word("design", 1.6, C.white, C.ink, svc("branding"), "Design", "Brand & graphic design"),
    shot("motoIdCards", 1, MOTO, "Moto Craze", "Staff ID system", 0.6),
    shot("reelSkymarkAustria", 0.6, SKYMARK_REELS, "Skymark", "Reels", 0.55),
    word("seo", 1.4, C.cyan, C.navy, svc("seo"), "SEO", "Search engine optimisation"),
    shot("evergreenStationery", 1, EVERGREEN, "Evergreen", "Stationery", 0.64),
    shot("proteinLogo", 0.9, PNUT_PACK, "Proteinuts", "Brand identity", 0.64),
    shot("motoCap", 0.9, MOTO, "Moto Craze", "Merchandise", 0.62),
  ],
  // 2 — top of the first view ("hi" sits here)
  [
    shot("skymarkLaptop", 1.1, SKYMARK, "Skymark", "Website", 0.64),
    word("websites", 1.9, C.cream, C.electric, svc("web-development"), "Websites", "Web development"),
    shot("bosqFilmRed", 0.6, BOSQ, "Bosq", "3D product film", 0.6),
    word("hi", 0.95, C.electric, C.white, "/contact", "Say hi", "Start a project"),
    shot("kursiiHero", 1.43, KURSII, "Kursii", "Brand identity", 0.42),
    shot("teaBoxes", 1.28, TEA_PACK, "Tea Today", "Packaging", 0.55),
    word("social", 1.5, C.sun, C.ink, svc("social-media-marketing"), "Social", "Social media marketing"),
    shot("proteinChoco", 0.9, PNUT_PACK, "Proteinuts", "Packaging", 0.55),
  ],
  // 3 — middle of the first view
  [
    shot("motoWeb", 1, MOTO_WEB, "Moto Craze", "Website", 0.5),
    shot("proteinReel", 1.5, PNUT_PACK, "Proteinuts", "Product film", 0.55),
    word("branding", 2.1, C.tangerine, C.ink, svc("branding"), "Branding", "Brand identity"),
    shot("teaHero", 1.28, TEA, "Tea Today", "Brand identity", 0.45),
    shot("motoSignage", 1, MOTO, "Moto Craze", "Signage", 0.6),
    word("crm", 1.6, C.navy, C.cyan, svc("crm-development"), "CRM", "CRM development"),
    shot("teaLogoArabic", 1.1, TEA, "Tea Today", "Arabic wordmark", 0.66),
  ],
  // 4 — bottom of the first view (left half sits under the headline)
  [
    shot("kursiiBillboard", 1.08, KURSII, "Kursii", "Outdoor", 0.64),
    word("marketing", 2.3, C.lime, C.ink, svc("performance-marketing"), "Marketing", "Performance marketing"),
    shot("accoundingsDash", 1.2, ACCOUNTS, "Branch Accounts CRM", "CRM dashboard", 0.64), // client name unconfirmed: never "Accoundings"
    shot("bosqFilmLime", 0.6, BOSQ, "Bosq", "3D product film", 0.6),
    shot("proteinJar", 1, PNUT_PACK, "Proteinuts", "Packaging", 0.64),
    word("videos", 1.6, C.ink, C.lime, svc("video-production"), "Videos", "Video production"),
    shot("evergreenSpread", 1, EVERGREEN, "Evergreen", "Brochure design", 0.66),
    shot("skymarkMobile", 0.8, SKYMARK, "Skymark", "Website", 0.55),
  ],
  // 5
  [
    shot("socialTailor", 1, work("tailor-on-wheels-social"), "Tailor on Wheels", "Social campaign", 0.66),
    word("growth", 1.7, C.blue, C.lime, svc("performance-marketing"), "Growth", "Growth marketing"),
    shot("hilineLaptop", 1, HILINE, "Hiline", "First website", 0.55),
    shot("reelFestival", 1.6, svc("video-production"), "Festival film", "Video production", 0.55),
    shot("kursiiPattern", 1.43, KURSII, "Kursii", "Brand pattern", 0.5),
    // app development is gated (noindex until 2 shipped apps, KEYWORDS §1.2): the tile points at app UI design
    word("apps", 1.6, C.cream, C.ink, svc("ui-ux-design"), "App UI", "UI/UX design"),
    shot("kursiiStorefront", 0.9, KURSII, "Kursii", "Screen & signage", 0.55),
  ],
  // 6 — bottom edge
  [
    shot("motoHoodies", 1, MOTO, "Moto Craze", "Merchandise", 0.55),
    shot("proteinTablet", 1, PNUT_SHOP, "Proteinuts", "E-commerce", 0.64),
    word("reels", 1.6, C.ink, C.tangerine, svc("social-media-marketing"), "Reels", "Short-form video"),
    shot("evergreenFeed", 1, EVERGREEN_SOCIAL, "Evergreen", "Social campaign", 0.6),
    shot("proteinBillboard", 1, PNUT_PACK, "Proteinuts", "Outdoor", 0.6),
    word("ui/ux", 1.6, C.white, C.electric, svc("ui-ux-design"), "UI/UX", "UI/UX design"),
    shot("teaScooter", 1.3, TEA, "Tea Today", "Brand rollout", 0.62),
    shot("teaSign", 0.9, TEA, "Tea Today", "Signage", 0.6),
  ],
];
