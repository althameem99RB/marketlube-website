/**
 * The closing card's asking tile (docs/progress/work-slider-spec.md 5.5):
 * "hi." then one short question per service, lower case to match the tile.
 * A service without an entry here gets its own question automatically (its
 * name, lower-cased, with "?"), so a new service is asked about with no
 * change here. "\n" is the line break.
 *
 * Each phrase is sized on the server from Poppins 600 advance widths
 * (measured in Chrome, 30 Sep 2026), in container units, so the tile never
 * changes size and nothing around it moves.
 */
import type { Service, ServiceSlug } from "@/content/types";

export type Need = "grow" | "brand" | "build";

export type Ask = {
  key: string;
  lines: string[];
  /** pre-picks this need block on /contact (?need=) after a pointer click */
  need?: Need;
  /** CSS font-size in container units */
  size: string;
};

/** Curated questions ("it support?" in lower case would read as the pronoun: a helpdesk) */
export const ASK_BY_SERVICE: Partial<Record<ServiceSlug, string>> = {
  "video-production": "need\nvideos?",
  seo: "seo?",
  "web-development": "a new\nwebsite?",
  branding: "a brand?",
  "performance-marketing": "ads that\npay back?",
  "ecommerce-development": "an online\nstore?",
  "packaging-design": "packaging?",
  "social-media-marketing": "social\nmedia?",
  "crm-development": "a crm?",
  "ai-video-production": "ai\nvideos?",
  // "saas videos?" alone reads like the soap opera (research, 4 Oct 2026): what the films are
  "saas-explainer-videos": "explainer\nvideos?",
  "ai-automation": "ai\nautomation?",
  "app-development": "an app?",
  "ui-ux-design": "ui/ux\ndesign?",
  "custom-software-development": "custom\nsoftware?",
  "erp-development": "an erp?",
  "it-support": "a helpdesk?",
};

/** Asking order: the pillars alternate. Unlisted services follow in services.ts order. */
export const ASK_ORDER: ServiceSlug[] = [
  "video-production",
  "seo",
  "web-development",
  "branding",
  "performance-marketing",
  "ecommerce-development",
  "packaging-design",
  "social-media-marketing",
  "crm-development",
  "ai-video-production",
  "ai-automation",
  "saas-explainer-videos",
  "app-development",
  "ui-ux-design",
  "custom-software-development",
  "erp-development",
  "it-support",
];

/** Poppins 600 advance widths in em (canvas, 1000 px, Chrome, 30 Sep 2026); unknown characters count 0.62 */
const ADV: Record<string, number> = {
  a: 0.678, b: 0.678, c: 0.602, d: 0.678, e: 0.617, f: 0.345, g: 0.678, h: 0.661, i: 0.278, j: 0.278,
  k: 0.584, l: 0.278, m: 1.048, n: 0.661, o: 0.638, p: 0.678, q: 0.678, r: 0.404, s: 0.545, t: 0.388,
  u: 0.661, v: 0.599, w: 0.844, x: 0.54, y: 0.605, z: 0.483, " ": 0.238, "?": 0.538, ".": 0.26, "/": 0.486,
};
const TRACK = -0.05;
const lineEm = (s: string) => [...s].reduce((sum, ch) => sum + (ADV[ch] ?? 0.62) + TRACK, 0);

/** Fit to the tile: the widest line within 84% of the width, all lines within 78% of the height */
function sized(key: string, text: string, need?: Need): Ask {
  const lines = text.split("\n");
  const em = Math.max(...lines.map(lineEm));
  const byH = 78 / (lines.length * 0.92);
  const byW = Math.min(84 / em, 70);
  return { key, lines, need, size: `min(${byH.toFixed(1)}cqh,${byW.toFixed(1)}cqw)` };
}

/** A question for a service with no curated one: "Influencer Marketing" → "influencer / marketing?" */
export function fallbackAsk(name: string): string {
  let t = name.toLowerCase();
  const amp = t.indexOf(" & ");
  if (amp > 0) t = t.slice(0, amp);
  t = t.replace(/\s+services$/, "").trim() + "?";
  if (lineEm(t) <= 5 || !t.includes(" ")) return t;
  // break at the space nearest the middle
  const mid = t.length / 2;
  let at = -1;
  for (let i = 0; i < t.length; i++) if (t[i] === " " && (at < 0 || Math.abs(i - mid) < Math.abs(at - mid))) at = i;
  return `${t.slice(0, at)}\n${t.slice(at + 1)}`;
}

/** "hi." then one question per service (gated services too: the tile asks, it doesn't link to their pages) */
export function ctaAsks(list: readonly Service[]): Ask[] {
  const rank = (s: Service) => {
    const i = ASK_ORDER.indexOf(s.slug);
    return i < 0 ? ASK_ORDER.length + list.indexOf(s) : i;
  };
  const ordered = [...list].sort((a, b) => rank(a) - rank(b));
  return [sized("hi", "hi."), ...ordered.map((s) => sized(s.slug, ASK_BY_SERVICE[s.slug] ?? fallbackAsk(s.name), s.pillar))];
}
