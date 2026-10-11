/**
 * The construction kit's formats and small maths: rupees with Indian grouping (1,30,000) and the short lakh and
 * crore forms (34.5 L, 1.2 Cr), the Gulf currencies (dinars and rials to three decimals), areas in sq ft and sq m,
 * percentages, dates and times, the tour's easing, and a seeded random for the art. Plain TypeScript, no JSX, so a
 * sums test can import it.
 */

/* ———————————————— numbers and money ———————————————— */

/** 124500 → "1,24,500" (the last three digits, then pairs); `decimals` fixes the fraction (default: paise only when any) */
export function indian(n: number, decimals?: number): string {
  const neg = n < 0;
  const [whole, frac] = Math.abs(n).toFixed(decimals ?? 2).split(".");
  const last3 = whole.slice(-3);
  const rest = whole.slice(0, -3);
  const grouped = rest ? `${rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${last3}` : last3;
  const out = decimals === undefined ? (frac === "00" ? grouped : `${grouped}.${frac}`) : frac ? `${grouped}.${frac}` : grouped;
  return neg ? `-${out}` : out;
}

/** 5000 → "5,000" */
export const western = (n: number, decimals = 0): string => n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Rupees as the screens print them: ₹1,24,500 (paise only when there are any) */
export const inr = (n: number): string => (n < 0 ? `-₹${indian(-n)}` : `₹${indian(n)}`);

const trim = (s: string) => s.replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");

/**
 * The short Indian form, without the sign: 1,20,00,000 → "1.2 Cr", 34,50,000 → "34.5 L", 85,000 → "85,000"
 * (under a lakh it stays whole). `digits` caps the decimals (default 1; 2 for crores over 10 reads "12.45 Cr").
 */
export function lakhCr(n: number, digits = 1): string {
  const a = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (a >= 1e7) return `${sign}${trim((a / 1e7).toFixed(digits))} Cr`;
  if (a >= 1e5) return `${sign}${trim((a / 1e5).toFixed(digits))} L`;
  return `${sign}${indian(Math.round(a))}`;
}

/** Rupees, short: "₹1.2 Cr", "₹34.5 L", "₹85,000" */
export const inrShort = (n: number, digits = 1): string => (n < 0 ? `-₹${lakhCr(-n, digits)}` : `₹${lakhCr(n, digits)}`);

/** Axis ticks in lakhs or crores ("₹20 L", "₹1 Cr", "0") */
export const inrAxis = (n: number): string => (n === 0 ? "0" : inrShort(n, 1));

export type Currency = "INR" | "AED" | "QAR" | "SAR" | "KWD" | "OMR" | "BHD";

/** Any of the seven currencies, house style: dinars and rials to three decimals ("KWD 12.500") */
export function money(n: number, c: Currency): string {
  if (c === "INR") return inr(n);
  if (c === "KWD" || c === "OMR" || c === "BHD") return `${c} ${western(n, 3)}`;
  return `${c} ${western(n, 2)}`;
}

/* ———————————————— areas ———————————————— */

export const SQM_PER_SQFT = 0.09290304;
export const toSqm = (sqft: number) => sqft * SQM_PER_SQFT;
export const toSqft = (sqm: number) => sqm / SQM_PER_SQFT;

/** An area in its unit, Indian grouping: "2,400 sq ft", "1,25,000 sq ft", "223 sq m" */
export function area(n: number, unit: "sqft" | "sqm" = "sqft", decimals = 0): string {
  return `${indian(n, decimals)} ${unit === "sqft" ? "sq ft" : "sq m"}`;
}

/** Both units, the second in brackets: "2,400 sq ft (223 sq m)" */
export const areaBoth = (sqft: number): string => `${area(sqft, "sqft")} (${area(Math.round(toSqm(sqft)), "sqm")})`;

/** A rate per area: "₹2,850 per sq ft" */
export const perSqft = (rupees: number): string => `${inr(rupees)} per sq ft`;

/* ———————————————— percentages ———————————————— */

/** A share as a percent of a whole ("80%") */
export const pct = (part: number, whole: number, digits = 0): string => `${trim(((100 * part) / (whole || 1)).toFixed(digits))}%`;

/** A fraction (0 to 1) as a percent: 0.625 → "63%", with digits 1 → "62.5%" */
export const percent = (x: number, digits = 0): string => `${trim((100 * x).toFixed(digits))}%`;

/** A signed change in points or percent: +4.2%, −3.1% (a true minus sign), 0% */
export function signedPct(x: number, digits = 1): string {
  const v = trim(Math.abs(x).toFixed(digits));
  if (Number(v) === 0) return "0%";
  return `${x > 0 ? "+" : "−"}${v}%`;
}

/* ———————————————— dates and times ———————————————— */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;

/** "2026-10-11" → a UTC date (no time zone drift) */
export const parseDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const isoOf = (d: Date) => d.toISOString().slice(0, 10);

/** "2026-10-11" → "11 Oct" */
export const dayMonth = (iso: string) => {
  const d = parseDay(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};
/** "2026-10-11" → "Sun 11 Oct" */
export const dayShort = (iso: string) => `${DAYS[parseDay(iso).getUTCDay()]} ${dayMonth(iso)}`;
/** "2026-10-11" → "11 Oct 2026" */
export const dateLong = (iso: string) => `${dayMonth(iso)} ${parseDay(iso).getUTCFullYear()}`;
/** "2026-10" → "Oct 2026"; "2026-10-11" → "Oct 2026" */
export const monthYear = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};
export const weekday = (iso: string) => DAYS[parseDay(iso).getUTCDay()];
export const addDays = (iso: string, n: number) => isoOf(new Date(parseDay(iso).getTime() + n * 86400000));
export const daysBetween = (a: string, b: string) => Math.round((parseDay(b).getTime() - parseDay(a).getTime()) / 86400000);

/** Minutes after midnight → "11:40 am" */
export function clock(min: number): string {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  const ap = h >= 12 ? "pm" : "am";
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(m).padStart(2, "0")} ${ap}`;
}

/** Minutes after midnight → "14:05" (a camera's clock) */
export const clock24 = (min: number): string => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

/** "9:30" → 570 */
export function mins(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

/** A duration in days, house style: "1 day", "14 days" */
export const days = (n: number) => `${n} ${Math.abs(n) === 1 ? "day" : "days"}`;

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

/* ———————————————— seeds (the art is deterministic) ———————————————— */

/** A small deterministic hash (FNV-1a) of a string or a number */
export function hashSeed(seed: string | number): number {
  const s = String(seed);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** A seeded random in [0, 1) (mulberry32): the same seed always draws the same picture */
export function rng(seed: string | number): () => number {
  let a = hashSeed(seed);
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
