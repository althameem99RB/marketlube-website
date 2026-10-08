/**
 * Picture fit (crop fix, work plan 2.5): a picture is placed and drawn by
 * what it shows, not by its frame. Every picture carries the part that must
 * stay whole (its `keep` box, src/content/media-fit.ts); from it and the
 * picture's ratio and anchor comes its fit, the box aspects it survives under
 * object-fit: cover. A layout gives a picture a box inside its fit; where a
 * box can't change, the picture is drawn whole, centred, on a mat of its own
 * edge colours (the safety net, `drawFor`).
 *
 * Pure and client safe: no content imports. Every class string below is a
 * literal, so Tailwind finds it.
 */

/** The part of a picture that must stay whole, as fractions of its width and height: [x0, y0, x1, y1] */
export type Keep = readonly [x0: number, y0: number, x1: number, y1: number];

/** The box aspects (width / height) a picture survives under object-fit: cover, from its anchor: [lo, hi] */
export type Fit = readonly [lo: number, hi: number];

/** A box's aspect range at one breakpoint tier: [narrowest, widest] */
export type AspectRange = readonly [lo: number, hi: number];

/** Breakpoint tiers: phones (< 768), md (768 to 1023), lg (1024 and up), as Tailwind's md and lg */
export type Tier = "base" | "md" | "lg";
export const TIERS: readonly Tier[] = ["base", "md", "lg"];

/** A box per tier (a fixed 4:3 box has the same range on every tier) */
export type Boxes = Record<Tier, AspectRange>;

/** The whole picture */
export const WHOLE: Keep = [0, 0, 1, 1];

/**
 * Fits every box: a flat block, a code-drawn mockup, a master made for any box. Finite, so it survives
 * serialisation into client props.
 */
export const ANY_FIT: Fit = [0, 99];

/**
 * A box may run this far past a picture's fit and still take it under cover: the keep boxes carry their
 * own margin, and box sizes move by a few pixels with the scrollbar.
 */
export const FIT_TOL = 0.03;

const KEYWORD: Record<string, number> = { left: 0, top: 0, center: 0.5, right: 1, bottom: 1 };

/** One CSS position value as a share of the free space (0 = start, 1 = end); undefined when unknown */
function share(v: string | undefined): number | undefined {
  if (v === undefined) return undefined;
  if (v in KEYWORD) return KEYWORD[v];
  const m = /^(-?\d+(?:\.\d+)?)%$/.exec(v);
  return m ? Math.min(1, Math.max(0, Number(m[1]) / 100)) : undefined;
}

/**
 * A CSS object-position ("left top", "left 30%", "50% 0%", "center", "top") as [x, y] shares of the free
 * space, the way object-fit: cover places the picture. Centred where it says nothing.
 */
export function anchorOf(position?: string): [x: number, y: number] {
  const parts = (position ?? "").trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!parts.length) return [0.5, 0.5];
  if (parts.length === 1) {
    const [p] = parts;
    if (p === "top" || p === "bottom") return [0.5, KEYWORD[p]];
    return [share(p) ?? 0.5, 0.5];
  }
  let [a, b] = parts;
  // "top left" names the vertical first
  if (a === "top" || a === "bottom" || b === "left" || b === "right") [a, b] = [b, a];
  return [share(a) ?? 0.5, share(b) ?? 0.5];
}

/**
 * The smallest share of one side a cover crop may keep, with its window anchored at `p` (0 to 1 of the
 * free space), and still hold [k0, k1]: the window starts at (1 - s) * p and ends s later.
 */
function minShare(k0: number, k1: number, p: number): number {
  let s = k1 - k0;
  if (p > 0) s = Math.max(s, 1 - k0 / p);
  if (p < 1) s = Math.max(s, (k1 - p) / (1 - p));
  return Math.min(1, Math.max(s, 0.01));
}

const r3 = (n: number) => Math.round(n * 1000) / 1000;

/**
 * The box aspects a picture survives under cover: [ratio × the width share it needs, ratio ÷ the height
 * share it needs], each measured from the picture's anchor. A centred phone on a square canvas (keep
 * [0.29, 0.07, 0.71, 0.92]) gives [0.42, 1.18]; a site screenshot anchored left top that keeps its left
 * 62% and top 55% gives [0.99, 2.91] at 1.6.
 */
export function fitRange(ratio: number, keep: Keep = WHOLE, position?: string): Fit {
  const [px, py] = anchorOf(position);
  const u = minShare(keep[0], keep[2], px);
  const v = minShare(keep[1], keep[3], py);
  return [r3(ratio * u), r3(ratio / v)];
}

/** A box range sits inside a fit (with FIT_TOL's give): cover keeps the whole subject at every size in it */
export function covers(fit: Fit, box: AspectRange): boolean {
  return box[0] >= fit[0] * (1 - FIT_TOL) && box[1] <= fit[1] * (1 + FIT_TOL);
}

/**
 * How much wider than its box a picture is drawn under cover (1 when the box is wider than the picture):
 * a 2:1 master in a 3:4 box is drawn 2.67 box widths wide, so its `sizes` must ask for that much.
 */
export function drawnWidth(ratio: number, box: number): number {
  return box >= ratio ? 1 : r3(ratio / box);
}

/**
 * The widest drawing a picture gets in a box range at one tier: cover where the range sits inside its fit,
 * else whole (contain), never wider than the box
 */
export function drawnWidthIn(ratio: number, fit: Fit, range: AspectRange): number {
  return covers(fit, range) ? drawnWidth(ratio, range[0]) : 1;
}

/** Where a picture is drawn whole at a tier, and which way its mat runs: "x" bands left and right, "y" above and below */
export type Whole = Partial<Record<Tier, "x" | "y">>;

/** The tiers a picture drawn whole in these boxes, with the side its mat paints */
export function wholeTiers(fit: Fit, boxes: Boxes): Whole {
  const out: Whole = {};
  for (const t of TIERS) {
    const box = boxes[t];
    if (covers(fit, box)) continue;
    // past the wide limit the picture leaves bands at its sides; under the narrow one, above and below
    const over = box[1] / (fit[1] * (1 + FIT_TOL));
    const under = (fit[0] * (1 - FIT_TOL)) / box[0];
    out[t] = over >= under ? "x" : "y";
  }
  return out;
}

/*
 * The safety net, per tier and mat side: the box's pictures and films drawn whole (contain), centred (over
 * any anchor the picture names inline), on the mat. Each tier's classes apply only inside that tier
 * (max-md, md:max-lg, lg), so nothing has to be undone at the next one. The mat utilities (globals.css
 * mat-x, mat-y) paint the box in --mat-l/--mat-r or --mat-t/--mat-b, the picture's own edge colours; a
 * picture with no sample keeps the tile's ink. HoverReel's own object-cover loses to the box's
 * [&_video] rule, so a reel previews whole wherever its poster is drawn whole.
 */
const WHOLE_CLASSES: Record<Tier, Record<"x" | "y", string>> = {
  base: {
    x: "max-md:[&_img]:object-contain max-md:[&_video]:object-contain max-md:[&_img]:object-center! max-md:[&_video]:object-center! max-md:mat-x",
    y: "max-md:[&_img]:object-contain max-md:[&_video]:object-contain max-md:[&_img]:object-center! max-md:[&_video]:object-center! max-md:mat-y",
  },
  md: {
    x: "md:max-lg:[&_img]:object-contain md:max-lg:[&_video]:object-contain md:max-lg:[&_img]:object-center! md:max-lg:[&_video]:object-center! md:max-lg:mat-x",
    y: "md:max-lg:[&_img]:object-contain md:max-lg:[&_video]:object-contain md:max-lg:[&_img]:object-center! md:max-lg:[&_video]:object-center! md:max-lg:mat-y",
  },
  lg: {
    x: "lg:[&_img]:object-contain lg:[&_video]:object-contain lg:[&_img]:object-center! lg:[&_video]:object-center! lg:mat-x",
    y: "lg:[&_img]:object-contain lg:[&_video]:object-contain lg:[&_img]:object-center! lg:[&_video]:object-center! lg:mat-y",
  },
};

/**
 * A living layer (a site scrolling over its still, LiveSlot) is hidden wherever its still is drawn whole:
 * a full-bleed page over a picture on a mat would break the "still comes to life" match. A hidden slot
 * never intersects, so the island never wakes it (work plan 2.5 rule 8).
 */
const LIVE_HIDDEN: Record<Tier, string> = { base: "max-md:hidden", md: "md:max-lg:hidden", lg: "lg:hidden" };

export interface Draw {
  /** for the media box: the whole-on-a-mat rules at the tiers that need them ("" when cover fits everywhere) */
  className: string;
  /** for the box around a living layer: hidden where the still is drawn whole */
  liveClassName: string;
  whole: Whole;
}

/** The draw rules for a picture with this fit in these boxes (work plan 2.5 rule 2, the safety net) */
export function drawFor(fit: Fit, boxes: Boxes): Draw {
  const whole = wholeTiers(fit, boxes);
  const tiers = TIERS.filter((t) => whole[t]);
  return {
    className: tiers.map((t) => WHOLE_CLASSES[t][whole[t]!]).join(" "),
    liveClassName: tiers.map((t) => LIVE_HIDDEN[t]).join(" "),
    whole,
  };
}

/** One fixed box on every tier (the 4:3 rails, the 300 × 225 index preview) */
export const sameBox = (aspect: number): Boxes => ({ base: [aspect, aspect], md: [aspect, aspect], lg: [aspect, aspect] });

/** A picture's four edge colours, sampled once (src/lib/mat-colors.json): the mat it is drawn whole on */
export interface Mat {
  l?: string;
  r?: string;
  t?: string;
  b?: string;
}

/** The mat as the custom properties the mat-x / mat-y utilities read (inline on the media box) */
export function matStyle(mat?: Mat): Record<string, string> | undefined {
  if (!mat) return undefined;
  const out: Record<string, string> = {};
  if (mat.l) out["--mat-l"] = mat.l;
  if (mat.r) out["--mat-r"] = mat.r;
  if (mat.t) out["--mat-t"] = mat.t;
  if (mat.b) out["--mat-b"] = mat.b;
  return Object.keys(out).length ? out : undefined;
}
