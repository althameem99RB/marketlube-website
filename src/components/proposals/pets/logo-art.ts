/**
 * Tailora's logo as data (docs/research/pets-2026-10-11/brand.md §2): the palette, the paw's geometry, the outlined
 * wordmark and the SVG markup of the files in public/proposals/pet-care-management-software/. Plain TypeScript, no
 * JSX, so the share card, the hub and Node scripts can import it; logo.tsx draws the same art as components.
 */
/** The founder's palette (brand.md §3): text on tangerine, lemon and every tint is ink, never white */
export const TAILORA_COLORS = {
  ink: "#241C33",
  cream: "#FFF9F2",
  tangerine: "#FF8A3D",
  sky: "#7CC4FF",
  lemon: "#FFD84D",
  blush: "#FF9EB5",
  sage: "#8FD6A8",
} as const;

const { ink, cream, tangerine, sky, lemon, blush, sage } = TAILORA_COLORS;

/* The geometry, on the mark's 64-unit grid: the tile 64 by 64 (corner radius 16); the paw scaled 1.12 about (32, 33) */
export const PAW = "translate(32 33) scale(1.12) translate(-32 -33)";
export const PAD = "M32 29C38.6 29 47.2 36.6 47.2 44.2C47.2 49.6 43.2 52.3 38.6 51.4C35.6 50.8 34 50.1 32 50.1C30 50.1 28.4 50.8 25.4 51.4C20.8 52.3 16.8 49.6 16.8 44.2C16.8 36.6 25.4 29 32 29Z";
export const TOES: readonly (readonly [number, number, number])[] = [
  [17.4, 27.2, 4.7],
  [25.6, 18.2, 4.9],
  [38.4, 18.2, 4.9],
  [46.6, 27.2, 4.7],
];
export const TOE_COLORS = [sky, lemon, blush, sage] as const;

/* The wordmark "tailora" in Poppins SemiBold (1,000 units to the em, tracking -15), baseline at 0 */
export const WORDMARK = "M232 -439V-171Q232 -143 245.5 -130.5Q259 -118 291 -118H356V0H268Q91 0 91 -172V-439H25V-554H91V-691H232V-554H356V-439Z M659.0 -563Q721.0 -563 767.5 -538.0Q814.0 -513 842.0 -475V-554H983.0V0H842.0V-81Q815.0 -42 767.5 -16.5Q720.0 9 658.0 9Q588.0 9 530.5 -27.0Q473.0 -63 439.5 -128.5Q406.0 -194 406.0 -279Q406.0 -363 439.5 -428.0Q473.0 -493 530.5 -528.0Q588.0 -563 659.0 -563ZM695.0 -440Q656.0 -440 623.0 -421.0Q590.0 -402 569.5 -365.5Q549.0 -329 549.0 -279Q549.0 -229 569.5 -191.5Q590.0 -154 623.5 -134.0Q657.0 -114 695.0 -114Q734.0 -114 768.0 -133.5Q802.0 -153 822.0 -189.5Q842.0 -226 842.0 -277Q842.0 -328 822.0 -364.5Q802.0 -401 768.0 -420.5Q734.0 -440 695.0 -440Z M1090.0 -702Q1090.0 -737 1114.5 -760.5Q1139.0 -784 1176.0 -784Q1213.0 -784 1237.5 -760.5Q1262.0 -737 1262.0 -702Q1262.0 -667 1237.5 -643.5Q1213.0 -620 1176.0 -620Q1139.0 -620 1114.5 -643.5Q1090.0 -667 1090.0 -702ZM1245.0 -554V0H1105.0V-554Z M1508.0 -740V0H1368.0V-740Z M1596.0 -277Q1596.0 -362 1633.5 -427.0Q1671.0 -492 1736.0 -527.5Q1801.0 -563 1881.0 -563Q1961.0 -563 2026.0 -527.5Q2091.0 -492 2128.5 -427.0Q2166.0 -362 2166.0 -277Q2166.0 -192 2127.5 -127.0Q2089.0 -62 2023.5 -26.5Q1958.0 9 1877.0 9Q1797.0 9 1733.0 -26.5Q1669.0 -62 1632.5 -127.0Q1596.0 -192 1596.0 -277ZM2022.0 -277Q2022.0 -356 1980.5 -398.5Q1939.0 -441 1879.0 -441Q1819.0 -441 1778.5 -398.5Q1738.0 -356 1738.0 -277Q1738.0 -198 1777.5 -155.5Q1817.0 -113 1877.0 -113Q1915.0 -113 1948.5 -131.5Q1982.0 -150 2002.0 -187.0Q2022.0 -224 2022.0 -277Z M2564.0 -562V-415H2527.0Q2461.0 -415 2427.5 -384.0Q2394.0 -353 2394.0 -276V0H2254.0V-554H2394.0V-468Q2421.0 -512 2464.5 -537.0Q2508.0 -562 2564.0 -562Z M2860.0 -563Q2922.0 -563 2968.5 -538.0Q3015.0 -513 3043.0 -475V-554H3184.0V0H3043.0V-81Q3016.0 -42 2968.5 -16.5Q2921.0 9 2859.0 9Q2789.0 9 2731.5 -27.0Q2674.0 -63 2640.5 -128.5Q2607.0 -194 2607.0 -279Q2607.0 -363 2640.5 -428.0Q2674.0 -493 2731.5 -528.0Q2789.0 -563 2860.0 -563ZM2896.0 -440Q2857.0 -440 2824.0 -421.0Q2791.0 -402 2770.5 -365.5Q2750.0 -329 2750.0 -279Q2750.0 -229 2770.5 -191.5Q2791.0 -154 2824.5 -134.0Q2858.0 -114 2896.0 -114Q2935.0 -114 2969.0 -133.5Q3003.0 -153 3023.0 -189.5Q3043.0 -226 3043.0 -277Q3043.0 -328 3023.0 -364.5Q3003.0 -401 2969.0 -420.5Q2935.0 -440 2896.0 -440Z";

/** The lockup's box: the tile 980 units tall from y -830, the wordmark from x 1215 */
export const LOCKUP_VIEWBOX = "0 -830 4400 980";
export const LOCKUP_RATIO = 4400 / 980;
export const TILE_SCALE = 980 / 64;

function pawSvg(pad: string, toes: readonly string[]): string {
  const t = TOES.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${toes[i]}"/>`).join("");
  return `<g transform="${PAW}"><path d="${PAD}" fill="${pad}"/>${t}</g>`;
}

function markInner(edge?: string): string {
  const stroke = edge ? ` stroke="${edge}" stroke-width="1.5"` : "";
  return `<rect x="0" y="0" width="64" height="64" rx="16" fill="${ink}"${stroke}/>${pawSvg(tangerine, TOE_COLORS)}`;
}

const svg = (viewBox: string, inner: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="Tailora"><title>Tailora</title>${inner}</svg>`;

function lockupSvg(word: string, edge?: string): string {
  return svg(
    LOCKUP_VIEWBOX,
    `<g transform="translate(0 -830) scale(${TILE_SCALE.toFixed(4)})">${markInner(edge)}</g><path transform="translate(1215 0)" d="${WORDMARK}" fill="${word}"/>`,
  );
}

/** The files' art (public/proposals/pet-care-management-software/) */
export const TAILORA_MARK_SVG = svg("0 0 64 64", markInner());
export const TAILORA_LOCKUP_SVG = lockupSvg(ink);
export const TAILORA_LOCKUP_ON_DARK_SVG = lockupSvg(cream, "#4A3F5E");
/** On the tangerine accent (the share card, the hub's tile): the colour tile carries itself, the wordmark in ink */
export const TAILORA_LOCKUP_ON_ACCENT_SVG = TAILORA_LOCKUP_SVG;
export const TAILORA_LOCKUP_RATIO = LOCKUP_RATIO;
