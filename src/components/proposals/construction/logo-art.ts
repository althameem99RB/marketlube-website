/**
 * Lintora's logo as data (docs/research/construction-2026-10-11/brand.md §2): the palette, the lintel's geometry, the
 * outlined wordmark and the SVG markup of the files in public/proposals/construction-erp-software/. Plain TypeScript,
 * no JSX, so brand.ts (the kit's rail), the share card, the hub and Node scripts can import it; logo.tsx draws the
 * same art as components.
 */
/** The mark's colours (brand.md §4): text on amber is ink, never white */
export const LINTORA_COLORS = {
  ink: "#15181E",
  night: "#0E1726",
  amber: "#FFB81C",
  white: "#FFFFFF",
  paper: "#F6F5F2",
  blueprint: "#2457D6",
  /** the tile's hairline on night grounds (the rail, the dark lockup) */
  edge: "#34435F",
} as const;

const { ink, night, amber, white, edge } = LINTORA_COLORS;

/* The geometry, on the mark's 64-unit grid. Every edge is on a multiple of 4, so the mark is pixel sharp at 16 px */
export const TILE = 64;
export const TILE_RADIUS = 16;
/** The hairline's width on night grounds, drawn inside the tile */
export const EDGE_WIDTH = 1.5;
/** [x, y, width, height]: the lintel (amber) resting on the two posts (white); the opening between is 16 by 28 */
export type Bar = readonly [number, number, number, number];
export const BEAM: Bar = [12, 12, 40, 12];
export const POSTS: readonly Bar[] = [
  [16, 24, 8, 28],
  [40, 24, 8, 28],
];

const n = (v: number) => String(Math.round(v * 1000) / 1000);

/** A bar as a path, scaled from the 64 grid (s = 0.5 gives the kit's 32 grid) */
export function barD([x, y, w, h]: Bar, s = 1): string {
  return `M${n(x * s)} ${n(y * s)}h${n(w * s)}v${n(h * s)}h${n(-w * s)}z`;
}

/** The tile's hairline as a ring (the outer edge clockwise, the inner one back the other way, so no fill rule is needed) */
export function edgeD(s = 1): string {
  const z = TILE * s;
  const r = TILE_RADIUS * s;
  const e = EDGE_WIDTH * s;
  const q = r - e;
  const outer = `M${n(r)} 0H${n(z - r)}A${n(r)} ${n(r)} 0 0 1 ${n(z)} ${n(r)}V${n(z - r)}A${n(r)} ${n(r)} 0 0 1 ${n(z - r)} ${n(z)}H${n(r)}A${n(r)} ${n(r)} 0 0 1 0 ${n(z - r)}V${n(r)}A${n(r)} ${n(r)} 0 0 1 ${n(r)} 0Z`;
  const inner = `M${n(r)} ${n(e)}A${n(q)} ${n(q)} 0 0 0 ${n(e)} ${n(r)}V${n(z - r)}A${n(q)} ${n(q)} 0 0 0 ${n(r)} ${n(z - e)}H${n(z - r)}A${n(q)} ${n(q)} 0 0 0 ${n(z - e)} ${n(z - r)}V${n(r)}A${n(q)} ${n(q)} 0 0 0 ${n(z - r)} ${n(e)}Z`;
  return `${outer}${inner}`;
}

/** The shapes on the tile, in drawing order, scaled from the 64 grid; `dark` adds the hairline first */
export function markShapes(s = 1, dark = false): { d: string; fill: string }[] {
  const shapes = [{ d: barD(BEAM, s), fill: amber }, ...POSTS.map((p) => ({ d: barD(p, s), fill: white }))];
  return dark ? [{ d: edgeD(s), fill: edge }, ...shapes] : shapes;
}

/* The wordmark "lintora" in Poppins SemiBold (1,000 units to the em, tracking -15), baseline at 0; ink from x 69 to 3167 */
export const WORDMARK = "M209 -740V0H69V-740Z M317.0 -702Q317.0 -737 341.5 -760.5Q366.0 -784 403.0 -784Q440.0 -784 464.5 -760.5Q489.0 -737 489.0 -702Q489.0 -667 464.5 -643.5Q440.0 -620 403.0 -620Q366.0 -620 341.5 -643.5Q317.0 -667 317.0 -702ZM472.0 -554V0H332.0V-554Z M1123.0 -325V0H983.0V-306Q983.0 -372 950.0 -407.5Q917.0 -443 860.0 -443Q802.0 -443 768.5 -407.5Q735.0 -372 735.0 -306V0H595.0V-554H735.0V-485Q763.0 -521 806.5 -541.5Q850.0 -562 902.0 -562Q1001.0 -562 1062.0 -499.5Q1123.0 -437 1123.0 -325Z M1404.0 -439V-171Q1404.0 -143 1417.5 -130.5Q1431.0 -118 1463.0 -118H1528.0V0H1440.0Q1263.0 0 1263.0 -172V-439H1197.0V-554H1263.0V-691H1404.0V-554H1528.0V-439Z M1579.0 -277Q1579.0 -362 1616.5 -427.0Q1654.0 -492 1719.0 -527.5Q1784.0 -563 1864.0 -563Q1944.0 -563 2009.0 -527.5Q2074.0 -492 2111.5 -427.0Q2149.0 -362 2149.0 -277Q2149.0 -192 2110.5 -127.0Q2072.0 -62 2006.5 -26.5Q1941.0 9 1860.0 9Q1780.0 9 1716.0 -26.5Q1652.0 -62 1615.5 -127.0Q1579.0 -192 1579.0 -277ZM2005.0 -277Q2005.0 -356 1963.5 -398.5Q1922.0 -441 1862.0 -441Q1802.0 -441 1761.5 -398.5Q1721.0 -356 1721.0 -277Q1721.0 -198 1760.5 -155.5Q1800.0 -113 1860.0 -113Q1898.0 -113 1931.5 -131.5Q1965.0 -150 1985.0 -187.0Q2005.0 -224 2005.0 -277Z M2547.0 -562V-415H2510.0Q2444.0 -415 2410.5 -384.0Q2377.0 -353 2377.0 -276V0H2237.0V-554H2377.0V-468Q2404.0 -512 2447.5 -537.0Q2491.0 -562 2547.0 -562Z M2843.0 -563Q2905.0 -563 2951.5 -538.0Q2998.0 -513 3026.0 -475V-554H3167.0V0H3026.0V-81Q2999.0 -42 2951.5 -16.5Q2904.0 9 2842.0 9Q2772.0 9 2714.5 -27.0Q2657.0 -63 2623.5 -128.5Q2590.0 -194 2590.0 -279Q2590.0 -363 2623.5 -428.0Q2657.0 -493 2714.5 -528.0Q2772.0 -563 2843.0 -563ZM2879.0 -440Q2840.0 -440 2807.0 -421.0Q2774.0 -402 2753.5 -365.5Q2733.0 -329 2733.0 -279Q2733.0 -229 2753.5 -191.5Q2774.0 -154 2807.5 -134.0Q2841.0 -114 2879.0 -114Q2918.0 -114 2952.0 -133.5Q2986.0 -153 3006.0 -189.5Q3026.0 -226 3026.0 -277Q3026.0 -328 3006.0 -364.5Q2986.0 -401 2952.0 -420.5Q2918.0 -440 2879.0 -440Z";

/** The lockup's box: the tile 980 units tall from y -830, the word's ink 260 units after the tile (x 1240 to 4338) */
export const WORD_X = 1171;
export const LOCKUP_VIEWBOX = "0 -830 4340 980";
export const LOCKUP_RATIO = 4340 / 980;
export const TILE_SCALE = 980 / TILE;

function markInner(dark?: boolean): string {
  const shapes = markShapes(1, dark)
    .map((p) => `<path d="${p.d}" fill="${p.fill}"/>`)
    .join("");
  return `<rect x="0" y="0" width="${TILE}" height="${TILE}" rx="${TILE_RADIUS}" fill="${night}"/>${shapes}`;
}

const svg = (viewBox: string, inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Lintora"><title>Lintora</title>${inner}</svg>`;

function lockupSvg(word: string, dark?: boolean): string {
  return svg(
    LOCKUP_VIEWBOX,
    `<g transform="translate(0 -830) scale(${TILE_SCALE.toFixed(4)})">${markInner(dark)}</g><path transform="translate(${WORD_X} 0)" d="${WORDMARK}" fill="${word}"/>`,
  );
}

/** The files' art (public/proposals/construction-erp-software/) */
export const LINTORA_MARK_SVG = svg("0 0 64 64", markInner());
export const LINTORA_LOCKUP_SVG = lockupSvg(ink);
export const LINTORA_LOCKUP_ON_DARK_SVG = lockupSvg(white, true);
/** On the amber accent (the share card, the hub's tile): the night tile carries itself, the wordmark in ink */
export const LINTORA_LOCKUP_ON_ACCENT_SVG = LINTORA_LOCKUP_SVG;
export const LINTORA_LOCKUP_RATIO = LOCKUP_RATIO;
