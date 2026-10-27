/**
 * What must stay whole in each media picture (crop fix, work plan 2.5 rule
 * 1): its `keep` box, as fractions of the picture [x0, y0, x1, y1]. With the
 * picture's ratio and anchor it gives the box aspects the picture survives
 * under cover (src/lib/fit.ts fitRange), which the /work packer places by and
 * the safety net draws by. A separate file from media.ts, so edits to the
 * media list on other branches never collide with these boxes.
 *
 * Measured boxes come from the crop audit of 7 Oct 2026
 * (scripts/agent-tools/crop-audit/media-safe.json: subject boxes found from
 * the pictures' edges) for every picture in crops.md section 4, and by eye on
 * a 10% grid for the /work covers, each checked for logos, wordmarks and
 * burned-in type (rule 11). Everything else takes its kind's default
 * (KIND_KEEP): a device on a quiet canvas keeps the device; posts, ads, film
 * posters, Google results, post grids and three-frame pictures keep the whole
 * picture with at most 6% off an edge; a desktop site screenshot keeps its
 * logo and headline corner, drawn from the left top; a phone capture of a site
 * keeps its full width and top 55%, drawn from the top; scenes and product
 * photos keep their middle 80%.
 *
 * A phone mockup made by scripts/agent-tools/phone-mockup (a 2:1 flat ground,
 * the phone centred at 84% of the height) carries the box the renderer prints
 * (rule 12: it fits about 0.41 to 2.38, so it suits any box). Server and
 * client safe (plain data and two helpers; it reads media.ts for ratios).
 */
import { media, isLocal, type MediaKey } from "@/content/media";
import { fitRange, type Fit, type Keep } from "@/lib/fit";

/** The default box per kind of picture */
export const KIND_KEEP = {
  /** a post, an ad, a film poster, a Google result, a post grid, a three-frame picture: whole, at most 6% off an edge */
  whole: [0.06, 0.06, 0.94, 0.94],
  /** a desktop site screenshot: its logo and headline corner (left 62%, top 55%), drawn from the left top */
  site: [0, 0, 0.62, 0.55],
  /** a phone capture of a site: its full width and top 55%, drawn from the top */
  phoneCapture: [0, 0, 1, 0.55],
  /** a scene or product photo: its middle 80% */
  scene: [0.1, 0.1, 0.9, 0.9],
} as const satisfies Record<string, Keep>;

export type PictureKind = keyof typeof KIND_KEEP | "device";

/** Where a kind is drawn from when its picture names no anchor (media.ts `position`) */
const KIND_ANCHOR: Partial<Record<PictureKind, string>> = { site: "left top", phoneCapture: "50% 0%" };

/**
 * The phone on our Instagram profile mockups (square, a violet canvas): the audit's measured box on the 2025
 * mockups (Big Deals' is still one), and the box the stand-ins of 27 Oct 2026 were set into
 */
const IG_PHONE: Keep = [0.29, 0.07, 0.71, 0.92];

/**
 * Measured keep boxes (media-safe.json, rounded out to whole hundredths; by eye where the edge finder saw a
 * busy scene). A key here is a device or a picture whose kind default would cut what matters.
 */
export const KEEP: Partial<Record<MediaKey, Keep>> = {
  // Instagram profiles on a phone, violet canvas (the founder's /work?type=social screenshot)
  socialBigDeals: IG_PHONE,
  socialBlazeemco: IG_PHONE,
  socialDefzen: IG_PHONE,
  socialShine: IG_PHONE,
  socialWillmount: IG_PHONE,
  socialKuruva: IG_PHONE,
  evergreenProfile: IG_PHONE,
  // Tejori's profile on our phone mockup: the phone's box in the 2:1 master, as the renderer printed it
  tejoriProfile: [0.39, 0.08, 0.61, 0.92],
  // Drillshore Academy's own Reels tab on a phone, 2:1 orange ground (its case study's cover): the phone and its shadow
  drillshoreIgReels: [0.39, 0.07, 0.61, 0.94],
  // the Branch Accounts CRM laptop on a glass shelf: the laptop, screen to base
  accoundingsDash: [0.16, 0.24, 0.92, 0.77],
  // laptops, tablets and phones on rock, concrete, stone and tiles: the device and its screen (Skymark's laptop and
  // Hiline's: the audit's hand-set boxes, sheet-mockups; the rest by eye on a 10% grid on the stand-ins of 27 Oct 2026)
  skymarkLaptop: [0.08, 0.22, 0.92, 0.87],
  skymarkMobile: [0.32, 0.09, 0.68, 0.84],
  hilineLaptop: [0.2, 0.24, 0.8, 0.85],
  hilineMobile: [0.34, 0.19, 0.62, 0.81],
  proteinMobile: [0.31, 0.09, 0.69, 0.83],
  proteinMobileAlt: [0.31, 0.09, 0.69, 0.83],
  proteinTablet: [0.08, 0.18, 0.92, 0.81],
  motoWeb: [0.08, 0.17, 0.92, 0.76],
  // the 3D chair films' first frames: the whole chair, headrest to castors (rule 9). The lime chair runs from
  // 0.09 to 0.95 of its frame (measured on the poster): kept to 0.93, so the 3-column large slot (up to
  // 0.65) takes it whole, trimming at most the castors' lowest rim around 1300 px
  bosqFilmLime: [0.07, 0.07, 0.94, 0.93],
  bosqFilmRed: [0.16, 0.17, 0.88, 0.81],
  // identity covers: the mark and its object (Kursii's logo and chair), and by eye on a 10% grid on the stand-ins of
  // 27 Oct 2026, the object and its light (the steaming glass and its spices; the jar in its falling peanuts)
  kursiiHero: [0.22, 0.38, 0.88, 0.88],
  teaHero: [0.3, 0.3, 0.78, 0.85],
  proteinJar: [0.3, 0.2, 0.72, 0.88],
  // a festival film's poster (Brand Reels): the four drummers head to foot and the brass lamp beside them
  reelFestival: [0.1, 0.12, 0.88, 0.94],
  // a store's home page whose headline runs past the site default's left 62%: Furnixr's logo, its menu and the whole
  // "COMFORT" (0.17 to 0.83) with its line (to 0.58), from the left top, with the 3% a fit may give (FIT_TOL) to
  // spare (re-measured 8 Oct 2026: the default left "COMFOR")
  furnixrHome: [0, 0, 0.88, 0.62],
};

/**
 * Measured boxes for stills in /public that carry no keep of their own (case and brand covers carry theirs:
 * CaseImage.keep, BrandPage.keep), by path
 */
export const KEEP_SRC: Record<string, Keep> = {
  // the AI films card's poster: Selvi Furniture's brand film, the couple and the Selvi logo at the bottom right
  "/ai-videos/time-changes-comfort-remains.webp": [0.15, 0.04, 0.95, 0.94],
  // case-study pictures a /work card shows for one discipline (portfolio-art.ts), each drawn from its own anchor:
  // TasHeel's presenter reel frame (from the top): the two caption lines and the presenter under them
  "/case-studies/tasheel-moral-academy/presenter-reel-frame.webp": [0.06, 0.06, 0.94, 0.72],
  // VONA's GCC ad (from 20% down): the VONA logo, the word GCC and the presenter's face; its foot can go
  "/case-studies/vona/vona-meta-ad-gcc-placements.webp": [0.06, 0.04, 0.94, 0.8],
  // Xale's feature grid (from the top): the headline and the first two rows of features, whole (the second row's text
  // ends at 0.72, the third row starts at 0.78; 0.6 let a crop run through the second row's titles)
  "/case-studies/xale/xale-feature-grid.webp": [0.06, 0, 0.94, 0.77],
  // ZAJEL's customs portal login (from the left top): the login panel, and the right panel's headline "One Portal for
  // All Customs Documents" (0.58 to 0.90) with its line (to 0.89), with FIT_TOL's 3% to spare: the site default's left
  // 62% cut that headline mid-phrase
  "/case-studies/zajel/zajel-customs-portal-login.webp": [0, 0, 0.95, 0.94],
};

/** Kinds that the media list can't tell apart by itself */
const KIND: Partial<Record<MediaKey, PictureKind>> = {
  // post grids and posts: whole
  evergreenFeed: "whole",
  socialTailor: "whole",
  socialDark: "whole",
  tejoriHidingScalp: "whole",
  tejoriFlakeStat: "whole",
  tejoriScalpStandard: "whole",
  tejoriSearchSolution: "whole",
  tejoriHairline: "whole",
  tejoriGoodbye: "whole",
  tejoriFace: "whole",
  tejoriGuys: "whole",
  tejoriOilStats: "whole",
  // desktop pages on the site (the SEO results' pages are screenshots, like the stores')
  clarixSeoGuide: "site",
  xaleSeoPage: "site",
};

/** A local desktop screenshot of a page, by its file name */
const SITE_FILE = /(^|[/-])(site|page)[-.]|-desktop(-long)?\.|-page\./;

/** A picture's kind: measured keys are devices; then the list above; then what the media item says */
export function kindOf(key: MediaKey): PictureKind {
  if (KEEP[key]) return "device";
  const set = KIND[key];
  if (set) return set;
  const item = media[key];
  // a film's first frame is its poster: whole
  if (item.kind === "video") return "whole";
  if (isLocal(item)) {
    if (item.ratio < 0.6) return "phoneCapture";
    if (item.ratio >= 1.3 && SITE_FILE.test(item.path)) return "site";
  }
  return "scene";
}

/** The box that must stay whole in a media picture */
export function keepOf(key: MediaKey): Keep {
  return KEEP[key] ?? KIND_KEEP[kindOf(key) as keyof typeof KIND_KEEP];
}

/** Where a media picture is drawn from: its own `position`, else its kind's (a site from the left top) */
export function anchorFor(key: MediaKey): string | undefined {
  const item = media[key];
  const own = "position" in item && typeof item.position === "string" ? item.position : undefined;
  return own ?? KIND_ANCHOR[kindOf(key)];
}

/** The box aspects a media picture survives under cover */
export function mediaFit(key: MediaKey): Fit {
  return fitRange(media[key].ratio, keepOf(key), anchorFor(key));
}
