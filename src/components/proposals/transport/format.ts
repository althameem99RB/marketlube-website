/**
 * Number helpers for SafarDesk's sample screens. Written by hand (no Intl) so
 * the server, the browser and the tour recorder always print the same text.
 */

/** 16480 → "16,480"; 16480.5 with 3 decimals → "16,480.500" */
export function num(value: number, decimals = 0): string {
  const fixed = Math.abs(value).toFixed(decimals);
  const [int, dec] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const sign = value < 0 && Number(fixed) !== 0 ? "-" : "";
  return sign + grouped + (dec ? `.${dec}` : "");
}

/** Kuwaiti dinars always carry three decimals (fils): 25 → "25.000" */
export const kwd = (value: number) => num(value, 3);

/** "KWD 25.000" */
export const kwdText = (value: number) => `KWD ${kwd(value)}`;

export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Progress of `t` through [a, b], clamped to 0..1 */
export const span = (t: number, a: number, b: number) => (b <= a ? (t >= b ? 1 : 0) : clamp01((t - a) / (b - a)));

export const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
export const easeInOutCubic = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};
export const easeOutQuint = (x: number) => 1 - Math.pow(1 - clamp01(x), 5);

/** A count-up value: `to` reached when p = 1, eased out */
export const countUp = (to: number, p: number, from = 0) => from + (to - from) * easeOutCubic(p);
