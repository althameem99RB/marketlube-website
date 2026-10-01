/**
 * Display type that must fit its column: word widths in em for Poppins 600
 * (the site's display weight), so a server-rendered heading can size itself
 * with CSS alone (no JS, LCP-safe). Advances measured from Poppins-SemiBold.ttf
 * (hmtx / unitsPerEm); Poppins has no kerning that changes these words'
 * widths. A browser check at 344 px (Chromium, 1 Oct 2026) matched them to
 * three decimals: "Industries." 4.71, "Imagined." 4.681, "Performance." 6.223.
 */
const ADV: Record<string, number> = {
  " ": 0.238, "!": 0.354, '"': 0.364, "#": 0.887, $: 0.654, "%": 0.829, "&": 0.778, "'": 0.195, "(": 0.485, ")": 0.485,
  "*": 0.518, "+": 0.674, ",": 0.254, "-": 0.583, ".": 0.26, "/": 0.486, "0": 0.646, "1": 0.362, "2": 0.574, "3": 0.599,
  "4": 0.661, "5": 0.644, "6": 0.64, "7": 0.548, "8": 0.643, "9": 0.626, ":": 0.263, ";": 0.324, "?": 0.538, "@": 1.051,
  A: 0.716, B: 0.643, C: 0.768, D: 0.717, E: 0.532, F: 0.53, G: 0.768, H: 0.717, I: 0.278, J: 0.57, K: 0.663, L: 0.459,
  M: 0.899, N: 0.735, O: 0.785, P: 0.608, Q: 0.787, R: 0.641, S: 0.609, T: 0.577, U: 0.697, V: 0.711, W: 1.024, X: 0.686,
  Y: 0.636, Z: 0.576, a: 0.678, b: 0.678, c: 0.602, d: 0.678, e: 0.617, f: 0.345, g: 0.678, h: 0.661, i: 0.278, j: 0.278,
  k: 0.584, l: 0.278, m: 1.048, n: 0.661, o: 0.638, p: 0.678, q: 0.678, r: 0.404, s: 0.545, t: 0.388, u: 0.661, v: 0.599,
  w: 0.844, x: 0.54, y: 0.605, z: 0.483, "’": 0.275, "‘": 0.275, "“": 0.477, "”": 0.477, "–": 0.702, "·": 0.27, "₹": 0.611,
  "é": 0.617,
};

/** Rendered width of a run of text in em at a tracking (letter-spacing, em) applied after every glyph */
export function poppinsEm(text: string, tracking: number): number {
  let w = 0;
  for (const ch of text) w += (ADV[ch] ?? 0.72) + tracking;
  return Math.max(w, 0.5);
}

/** The widest single word of some lines, in em: what must fit when lines may wrap only at spaces */
export function widestWordEm(lines: readonly string[], tracking: number): number {
  let w = 0;
  for (const line of lines) for (const word of line.split(/\s+/)) if (word) w = Math.max(w, poppinsEm(word, tracking));
  return w;
}

/**
 * A font-size that never lets the widest word outgrow its container: the
 * type's own size, or less where a word would be wider than `100cqw` (the
 * nearest `container-type: inline-size` ancestor's content box). 2% spare
 * covers engine rounding. Browsers without container units keep `size`.
 */
export function fitFontSize(size: string, lines: readonly string[], tracking: number): string {
  const em = widestWordEm(lines, tracking) * 1.02;
  return `min(${size}, calc(100cqw / ${em.toFixed(3)}))`;
}
