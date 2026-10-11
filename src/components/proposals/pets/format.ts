/**
 * Tailora's formats and small maths (docs/research/pets-2026-10-11/brand.md §3): rupees with Indian grouping,
 * the Gulf currencies with western grouping and the dinars to three decimals, times, and the tour's easing.
 * Plain TypeScript, no JSX, so the sums test can import it.
 */

/** 124500 → "1,24,500" (the last three digits, then pairs) */
export function indian(n: number): string {
  const neg = n < 0;
  const [whole, frac] = Math.abs(n).toFixed(2).split(".");
  const last3 = whole.slice(-3);
  const rest = whole.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${last3}` : last3;
  const out = frac === "00" ? grouped : `${grouped}.${frac}`;
  return neg ? `-${out}` : out;
}

/** 5000 → "5,000" */
export const western = (n: number, decimals = 0): string =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Rupees as the screens print them: ₹1,24,500 (paise only when there are any) */
export const inr = (n: number): string => `₹${indian(n)}`;

/** Any of the seven currencies, house style: dinars and rials to three decimals ("KWD 12.500") */
export function money(n: number, c: "INR" | "AED" | "QAR" | "SAR" | "KWD" | "OMR" | "BHD"): string {
  if (c === "INR") return inr(n);
  if (c === "KWD" || c === "OMR" || c === "BHD") return `${c} ${western(n, 3)}`;
  return `${c} ${western(n, 2)}`;
}

/** A share as a whole percent ("80%") */
export const pct = (part: number, whole: number): string => `${Math.round((100 * part) / whole)}%`;

/** Minutes after midnight → "11:40 am" */
export function clock(min: number): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  const ap = h >= 12 ? "pm" : "am";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(m).padStart(2, "0")} ${ap}`;
}

/** "9:30" → 570 */
export function mins(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

/* ———————————————— motion (the viewer's intro and the tour) ———————————————— */

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
/** 0 to 1 across [a, b] */
export const span = (t: number, a: number, b: number) => (b <= a ? (t >= b ? 1 : 0) : clamp01((t - a) / (b - a)));
export const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
export const easeInOutCubic = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};

/** cubic-bezier(0.16, 1, 0.3, 1): the camera's snappy ease-out, solved numerically */
export function camEase(x: number): number {
  const v = clamp01(x);
  if (v === 0 || v === 1) return v;
  const [x1, y1, x2, y2] = [0.16, 1, 0.3, 1];
  const bez = (t: number, a: number, b: number) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (bez(mid, x1, x2) < v) lo = mid;
    else hi = mid;
  }
  return bez((lo + hi) / 2, y1, y2);
}

/** A counter at intro progress p (0 to 1): counts up with an ease-out, whole numbers */
export const countUp = (value: number, p: number) => Math.round(value * easeOutCubic(p));
