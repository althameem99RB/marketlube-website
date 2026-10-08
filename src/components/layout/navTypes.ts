import type { PillarKey } from "@/content/site";

/**
 * Slim nav props the server layout passes to the client header: only the
 * fields the header and the mega menu read (they ride in every page's RSC
 * payload; `short` and `icon` were sent and never used until 7 Oct 2026)
 */
export interface NavService {
  slug: string;
  name: string;
  pillar: PillarKey;
}
export interface NavIndustry {
  slug: string;
  name: string;
}
export interface NavMarket {
  href: string;
  label: string;
}

/** The two desktop menus */
export type MenuKey = "services" | "industries";

/**
 * One piece of work in a menu preview, packed small (/nav-previews.json):
 * [src, title, cat, href, ratio, focus, mat]. `src` is the raw image src
 * with its long prefix packed (work-slider/pack.ts); the menu turns it into
 * the exact 640 px URL with the site loader, the one it decodes and shows.
 * `ratio` (width / height) lets the 4:5 frame show a landscape piece whole
 * on a mat instead of cropping its words; `focus` is its object-position
 * when not centred ("" when only `mat` follows). `mat`, only on a piece
 * shown whole: its own top and bottom edge colours ("#rrggbb", or
 * "#rrggbb #rrggbb" when they differ), sampled once by
 * scripts/agent-tools/nav-preview-colors.mjs and attached by
 * src/app/nav-previews.json/route.ts, so the bands continue the picture.
 */
export type NavSlide = [src: string, title: string, cat: string, href: string, ratio?: number, focus?: string, mat?: string];

/** Wider than this (width / height), a piece shows whole in the menu's 4:5 frame, on its mat */
export const WHOLE_OVER = 1.25;

/** An item with no real work: a flat colour word, as before */
export interface NavWord {
  word: string;
  bg: string;
  fg?: string;
  title: string;
  cat: string;
  href: string;
}

/**
 * Built on the server (src/lib/work-slides.ts navPreviews) and served as /nav-previews.json
 * (src/app/nav-previews.json/route.ts); the Header fetches it on the first menu intent.
 */
export interface NavPreviews {
  /** one shared table, no duplicates */
  slides: NavSlide[];
  /** per item: its slider, up to 8 indexes into `slides` (the first shows at once), or a word block */
  services: Record<string, number[] | NavWord>;
  industries: Record<string, number[] | NavWord>;
  /** each menu's idle slider (no row lit): recent work, one piece per client, up to 8 */
  idle?: { services: number[]; industries: number[] };
}

/** The phone sheet's "Recent work" rail (recentWork() in work-slides.ts) */
export interface NavRecent {
  src: string;
  alt: string;
  title: string;
  cat: string;
  href: string;
  focus?: string;
  /** width / height: a landscape piece shows whole on a mat in the 4:5 card */
  ratio?: number;
}
