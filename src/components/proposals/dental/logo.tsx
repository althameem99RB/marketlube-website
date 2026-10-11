/**
 * Odanta's logo, the bento tooth (plan §2.4; source art in
 * docs/research/dental-2026-10-11/brand-logo/): a periwinkle crown block
 * with a cusp notch over two mint root pills, 6 units apart on a 120-unit
 * grid, beside the wordmark "odanta" in Outfit SemiBold, outlined, so no
 * font is needed to show it. The same art ships as files in
 * public/proposals/dental-clinic-management-software/ (mark.svg, logo.svg,
 * lockup-on-dark.svg, mark-mono.svg), equal to the ODANTA_*_SVG strings
 * below, which renderers that can't load Outfit (the share card) draw as
 * images.
 *
 * Server-safe: no hooks, no CSS and nothing imported but React's types,
 * because src/app/proposals/_components/kits.tsx imports this file
 * statically and whatever it imports reaches every proposal page.
 *
 * The rules (plan §2.4), for whoever places it:
 * - Clear space on every side: the crown's height (0.43 of OdantaMark's
 *   `size`; 0.52 of OdantaLockup's `height`).
 * - Never smaller than a 16 px mark or a 96 px wide lockup (smaller values
 *   render at that minimum).
 * - On white or a light ground: the colour mark with the charcoal wordmark
 *   (tone "light"); on charcoal: the colour mark with the white wordmark
 *   (tone "dark"); one colour: all charcoal or all white (`mono`).
 * - On a periwinkle or mint ground (the cover card, the share card's and the
 *   hub's tiles, the AI block headers): all charcoal (`mono="charcoal"`,
 *   ODANTA_LOCKUP_MONO_SVG), because the colour crown vanishes on
 *   periwinkle and the roots on mint, and a white crown there is banned.
 * - Never a white crown on periwinkle, outlines, gradients, glows, shadows,
 *   rotation, periwinkle roots, or the mark inside a circle.
 *
 * Accessible name "Odanta" (role img); pass `decorative` where the name is
 * printed beside it, and the logo is hidden from assistive tech instead.
 *
 * Motion (the tour's title card, the page intro): pass `p`, the intro's
 * progress from 0 to 1. The crown drops into place, then the roots rise
 * into theirs, then the wordmark fades in (about 300 ms each: map 900 ms to
 * `p` for the lockup, 600 ms for the mark). Absent or 1, the logo is still
 * (print, the poster, reduced motion), and it plays once. CSS motion can
 * target the parts instead: data-part="crown", "roots" and "wordmark".
 */
import type { CSSProperties } from "react";

/** The founder's five (plan §2.5.1): periwinkle and mint are fills with charcoal text, never text on white */
export const ODANTA_COLORS = {
  periwinkle: "#9BA0FC",
  mint: "#A1E79F",
  charcoal: "#2A2A2A",
  slate: "#8495AC",
  white: "#FFFFFF",
} as const;

/** One colour: all charcoal, or all white (white only on charcoal grounds) */
export type OdantaMono = "charcoal" | "white";

/*
 * The geometry, on the mark's 120-unit grid: the crown 96 by 52 (corner
 * radius 24) with a notch 11 deep and 28 wide at the centre of its top
 * edge; two 30 by 42 root pills, 16 apart; 6 units between crown and roots.
 */
const CROWN_D =
  "M36 14H46C52 14 54 25 60 25C66 25 68 14 74 14H84A24 24 0 0 1 108 38V42A24 24 0 0 1 84 66H36A24 24 0 0 1 12 42V38A24 24 0 0 1 36 14Z";
const ROOT_X = [22, 68] as const; // each root: y 72, 30 by 42, rx 15
/*
 * The lockup: the mark scaled to 0.76 and set on the wordmark's baseline
 * (y 0), as tall as the wordmark's ascender (0 to 72.96 across, -76 to 0
 * down); the wordmark starts 95 units in, a gap of about a third of the
 * mark's width. Artwork bounds: 0 to 405.6 across, -76 to 1.1 down (the
 * round letters dip 1.1 below the baseline).
 */
const LOCKUP_MARK = "scale(0.76) translate(-12 -114)";
const WORDMARK_AT = "translate(95 0)";
const WORDMARK_D =
  "M28.5 1.1Q21.2 1.1 15.3 -2.3Q9.5 -5.7 6.0 -11.4Q2.6 -17.2 2.6 -24.2Q2.6 -31.4 6.0 -37.0Q9.4 -42.7 15.3 -46.0Q21.2 -49.4 28.4 -49.4Q35.8 -49.4 41.6 -46.0Q47.5 -42.7 50.9 -37.0Q54.3 -31.4 54.3 -24.2Q54.3 -17.2 50.9 -11.4Q47.5 -5.7 41.7 -2.3Q35.8 1.1 28.5 1.1ZM28.4 -11.2Q32.1 -11.2 35.0 -12.9Q37.8 -14.5 39.3 -17.5Q40.9 -20.4 40.9 -24.2Q40.9 -28.0 39.3 -30.9Q37.7 -33.8 34.9 -35.5Q32.1 -37.1 28.4 -37.1Q24.8 -37.1 22.0 -35.4Q19.2 -33.8 17.6 -30.9Q16.0 -28.0 16.0 -24.2Q16.0 -20.4 17.6 -17.5Q19.2 -14.5 22.0 -12.9Q24.8 -11.2 28.4 -11.2ZM81.1 1.0Q74.4 1.0 69.1 -2.3Q63.8 -5.6 60.7 -11.3Q57.7 -16.9 57.7 -24.1Q57.7 -31.3 60.7 -37.0Q63.8 -42.7 69.1 -46.0Q74.3 -49.3 81.1 -49.3Q86.3 -49.3 90.5 -47.2Q94.6 -45.1 97.2 -41.3Q99.8 -37.6 99.9 -32.9L99.9 -15.7Q99.8 -11.0 97.2 -7.2Q94.7 -3.4 90.5 -1.2Q86.3 1.0 81.1 1.0ZM83.3 -11.1Q87.0 -11.1 89.8 -12.8Q92.5 -14.4 94.0 -17.4Q95.6 -20.3 95.6 -24.2Q95.6 -28.0 94.0 -30.9Q92.5 -33.9 89.8 -35.5Q87.0 -37.2 83.4 -37.2Q79.8 -37.2 77.0 -35.5Q74.3 -33.8 72.7 -30.9Q71.1 -28.0 71.1 -24.2Q71.1 -20.3 72.6 -17.4Q74.2 -14.4 77.0 -12.8Q79.8 -11.1 83.3 -11.1ZM107.9 0L94.9 0L94.9 -13.0L97.0 -24.8L94.8 -36.4L94.8 -72.3L107.9 -72.3ZM137.6 1.0Q131.0 1.0 125.8 -2.3Q120.5 -5.6 117.5 -11.3Q114.4 -16.9 114.4 -24.1Q114.4 -31.3 117.5 -37.0Q120.5 -42.7 125.8 -46.0Q131.0 -49.3 137.6 -49.3Q142.8 -49.3 146.9 -47.2Q151.0 -45.1 153.5 -41.3Q156.0 -37.6 156.2 -32.9L156.2 -15.5Q156.0 -10.7 153.6 -7.0Q151.1 -3.2 147.0 -1.1Q142.8 1.0 137.6 1.0ZM140.1 -11.1Q145.6 -11.1 149.0 -14.8Q152.3 -18.4 152.3 -24.2Q152.3 -28.0 150.8 -30.9Q149.3 -33.9 146.5 -35.5Q143.8 -37.2 140.1 -37.2Q136.5 -37.2 133.8 -35.5Q131.0 -33.9 129.4 -30.9Q127.8 -28.0 127.8 -24.2Q127.8 -20.3 129.4 -17.4Q131.0 -14.4 133.7 -12.8Q136.5 -11.1 140.1 -11.1ZM151.7 0L151.7 -13.0L153.8 -24.8L151.7 -36.4L151.7 -48.3L164.7 -48.3L164.7 0ZM206.7 0L206.7 -27.7Q206.7 -32.0 204.0 -34.7Q201.3 -37.4 197.1 -37.4Q194.2 -37.4 192.0 -36.2Q189.8 -35.0 188.6 -32.8Q187.3 -30.6 187.3 -27.7L182.2 -30.3Q182.2 -36.0 184.7 -40.2Q187.1 -44.5 191.5 -46.9Q195.8 -49.3 201.3 -49.3Q206.7 -49.3 210.8 -46.7Q215.0 -44.0 217.4 -39.7Q219.8 -35.5 219.8 -30.6L219.8 0ZM174.2 0L174.2 -48.3L187.3 -48.3L187.3 0ZM234.8 0L234.8 -68.4L248.0 -68.4L248.0 0ZM223.6 -36.8L223.6 -48.3L259.2 -48.3L259.2 -36.8ZM283.6 1.0Q277.0 1.0 271.7 -2.3Q266.4 -5.6 263.4 -11.3Q260.4 -16.9 260.4 -24.1Q260.4 -31.3 263.4 -37.0Q266.4 -42.7 271.7 -46.0Q277.0 -49.3 283.6 -49.3Q288.8 -49.3 292.9 -47.2Q297.0 -45.1 299.5 -41.3Q301.9 -37.6 302.1 -32.9L302.1 -15.5Q301.9 -10.7 299.5 -7.0Q297.1 -3.2 292.9 -1.1Q288.8 1.0 283.6 1.0ZM286.0 -11.1Q291.5 -11.1 294.9 -14.8Q298.3 -18.4 298.3 -24.2Q298.3 -28.0 296.8 -30.9Q295.2 -33.9 292.5 -35.5Q289.7 -37.2 286.1 -37.2Q282.4 -37.2 279.7 -35.5Q276.9 -33.9 275.4 -30.9Q273.8 -28.0 273.8 -24.2Q273.8 -20.3 275.4 -17.4Q276.9 -14.4 279.7 -12.8Q282.4 -11.1 286.0 -11.1ZM297.6 0L297.6 -13.0L299.7 -24.8L297.6 -36.4L297.6 -48.3L310.6 -48.3L310.6 0Z";
const MARK_IN_LOCKUP = 76;
const LOCKUP_W = 405.6;
const LOCKUP_H = 77.1;

const MIN_MARK = 16;
/** The lockup's mark height at its 96 px minimum width */
const MIN_LOCKUP = Math.ceil((96 * MARK_IN_LOCKUP) / LOCKUP_W);

const round2 = (n: number) => Math.round(n * 100) / 100;

/*
 * The files' markup (equal to public/proposals/dental-clinic-management-software/*.svg,
 * which end in one newline more). The lockups keep the source art's viewBox
 * (-4 -84 418 92), a few units of margin around the artwork.
 */
const roots = (fill: string, pad: string) =>
  ROOT_X.map((x) => `${pad}<rect fill="${fill}" x="${x}" y="72" width="30" height="42" rx="15"/>`).join("\n");

const markSvg = (crown: string, root: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="Odanta">
  <title>Odanta</title>
  <path fill="${crown}" d="${CROWN_D}"/>
${roots(root, "  ")}
</svg>`;

const lockupSvg = (crown: string, root: string, word: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -84 418 92" width="836" height="184" role="img" aria-label="Odanta">
  <title>Odanta</title>
  <g transform="${LOCKUP_MARK}">
    <path fill="${crown}" d="${CROWN_D}"/>
${roots(root, "    ")}
  </g>
  <path fill="${word}" transform="${WORDMARK_AT}" d="${WORDMARK_D}"/>
</svg>`;

const { periwinkle, mint, charcoal, white } = ODANTA_COLORS;
/** The colour mark (mark.svg) */
export const ODANTA_MARK_SVG = markSvg(periwinkle, mint);
/** The mark in one colour, charcoal (mark-mono.svg) */
export const ODANTA_MARK_MONO_SVG = markSvg(charcoal, charcoal);
/** The lockup for white and light grounds: colour mark, charcoal wordmark (logo.svg) */
export const ODANTA_LOCKUP_SVG = lockupSvg(periwinkle, mint, charcoal);
/** The lockup for charcoal grounds: colour mark, white wordmark (lockup-on-dark.svg) */
export const ODANTA_LOCKUP_ON_DARK_SVG = lockupSvg(periwinkle, mint, white);
/** The lockup all in charcoal, for periwinkle and mint grounds (the share card's periwinkle tile); no file */
export const ODANTA_LOCKUP_MONO_SVG = lockupSvg(charcoal, charcoal, charcoal);

/** 0 to 1 within step `i` of an intro of `n` equal steps */
const step = (p: number, i: number, n: number) => Math.min(1, Math.max(0, p * n - i));
const easeOut = (t: number) => 1 - (1 - t) ** 3;
/** How far the crown drops and the roots rise, in grid units */
const TRAVEL = 14;

/** A part's move at intro progress t (0 to 1); none once settled */
function move(t: number | undefined, from: 1 | -1) {
  if (t === undefined || t >= 1) return {};
  return { transform: `translate(0 ${round2(from * TRAVEL * (1 - easeOut(t)))})`, opacity: round2(t) };
}

function a11y(decorative: boolean | undefined) {
  return decorative ? { "aria-hidden": true as const } : { role: "img", "aria-label": "Odanta" };
}

/** The crown and the roots, on the 120-unit grid; `crownT` and `rootsT` animate them (absent: still) */
function MarkShapes({ crown, root, crownT, rootsT }: { crown: string; root: string; crownT?: number; rootsT?: number }) {
  return (
    <>
      <path data-part="crown" fill={crown} d={CROWN_D} {...move(crownT, -1)} />
      <g data-part="roots" fill={root} {...move(rootsT, 1)}>
        {ROOT_X.map((x) => (
          <rect key={x} x={x} y={72} width={30} height={42} rx={15} />
        ))}
      </g>
    </>
  );
}

export type OdantaMarkProps = {
  /** The box in px, on the 120-unit grid (the tooth fills 96 by 100 of it); at least 16. Default 32, the rail's size */
  size?: number;
  /** One colour: "charcoal" or "white" (white only on charcoal) */
  mono?: OdantaMono;
  /** The name "Odanta" is printed beside it: hide the mark from assistive tech */
  decorative?: boolean;
  /** Intro progress, 0 to 1: the crown drops, then the roots rise. Absent: still */
  p?: number;
  className?: string;
  style?: CSSProperties;
};

/** The bento tooth on its own (the rail at 32 px, the app icon, favicons at 16) */
export function OdantaMark({ size = 32, mono, decorative, p, className, style }: OdantaMarkProps) {
  const px = Math.max(size, MIN_MARK);
  const one = mono ? ODANTA_COLORS[mono] : undefined;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      width={px}
      height={px}
      className={className}
      style={style}
      {...a11y(decorative)}
    >
      <MarkShapes
        crown={one ?? periwinkle}
        root={one ?? mint}
        crownT={p === undefined ? undefined : step(p, 0, 2)}
        rootsT={p === undefined ? undefined : step(p, 1, 2)}
      />
    </svg>
  );
}

export type OdantaLockupProps = {
  /**
   * The mark's height in px, as the specs give it (the product bar's 24, the
   * cover card's 48, the tour title card's 96). The box is 1.4% taller (the
   * round letters dip below the baseline) and about 5.3 times as wide
   * (24 gives 24.35 by 128.08). At least 18, the 96 px minimum width. Default 32.
   */
  height?: number;
  /** "light" (default): charcoal wordmark, for white and light grounds. "dark": white wordmark, for charcoal */
  tone?: "light" | "dark";
  /** One colour for mark and wordmark: "charcoal" or "white" (white only on charcoal); overrides `tone` */
  mono?: OdantaMono;
  /** The name "Odanta" is printed beside it: hide the lockup from assistive tech */
  decorative?: boolean;
  /** Intro progress, 0 to 1: the crown drops, the roots rise, then the wordmark fades in. Absent: still */
  p?: number;
  className?: string;
  style?: CSSProperties;
};

/** The mark and the wordmark, cropped to the artwork so `height` sizes the mark */
export function OdantaLockup({ height = 32, tone = "light", mono, decorative, p, className, style }: OdantaLockupProps) {
  const h = Math.max(height, MIN_LOCKUP);
  const one = mono ? ODANTA_COLORS[mono] : undefined;
  const word = one ?? (tone === "dark" ? white : charcoal);
  const wordT = p === undefined ? undefined : step(p, 2, 3);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 -${MARK_IN_LOCKUP} ${LOCKUP_W} ${LOCKUP_H}`}
      width={round2((h * LOCKUP_W) / MARK_IN_LOCKUP)}
      height={round2((h * LOCKUP_H) / MARK_IN_LOCKUP)}
      className={className}
      style={style}
      {...a11y(decorative)}
    >
      <g transform={LOCKUP_MARK}>
        <MarkShapes
          crown={one ?? periwinkle}
          root={one ?? mint}
          crownT={p === undefined ? undefined : step(p, 0, 3)}
          rootsT={p === undefined ? undefined : step(p, 1, 3)}
        />
      </g>
      <path
        data-part="wordmark"
        fill={word}
        transform={WORDMARK_AT}
        d={WORDMARK_D}
        opacity={wordT === undefined || wordT >= 1 ? undefined : round2(wordT)}
      />
    </svg>
  );
}
