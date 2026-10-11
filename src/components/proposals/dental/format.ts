/**
 * Number, date, time and motion helpers for Odanta's sample screens.
 *
 * Written by hand (no Intl), so the server, the browser and the tour recorder
 * always print the same text: rupees with Indian grouping (₹12,48,600),
 * Kuwaiti dinars with three decimals (12.500), dates as the screens write
 * them ("Mon 26 Oct", "3 Nov"), 12-hour times ("4:30 pm").
 *
 * Pure TypeScript: the kit's sums test (scripts/dental-kit.test.mjs) loads
 * this file under Node, so it imports nothing.
 */

/* ———————————————— Numbers ———————————————— */

/** Western grouping: 3486 → "3,486"; with 3 decimals 12.5 → "12.500" */
export function num(value: number, decimals = 0): string {
  const fixed = Math.abs(value).toFixed(decimals);
  const [int, dec] = fixed.split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const sign = value < 0 && Number(fixed) !== 0 ? "−" : "";
  return sign + grouped + (dec ? `.${dec}` : "");
}

/** Indian grouping (thousand, lakh, crore): 1248600 → "12,48,600"; 48350 → "48,350"; 950 → "950" */
export function indian(value: number, decimals = 0): string {
  const fixed = Math.abs(value).toFixed(decimals);
  const [int, dec] = fixed.split(".");
  let grouped = int;
  if (int.length > 3) {
    const head = int.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    grouped = `${head},${int.slice(-3)}`;
  }
  const sign = value < 0 && Number(fixed) !== 0 ? "−" : "";
  return sign + grouped + (dec ? `.${dec}` : "");
}

/** Rupees, Indian grouping: 48350 → "₹48,350"; 16.33 with 2 decimals → "₹16.33"; −1200 → "−₹1,200" */
export function inr(value: number, decimals = 0): string {
  const body = indian(Math.abs(value), decimals);
  return (value < 0 && body !== indian(0, decimals) ? "−" : "") + `₹${body}`;
}

/** An axis tick or a short total in lakhs: 1500000 → "15 lakh"; 1248600 → "12.5 lakh"; 0 → "0" */
export function lakh(value: number, decimals = 1): string {
  if (value === 0) return "0";
  const v = value / 100000;
  const s = v.toFixed(decimals).replace(/\.0+$/, "").replace(/(\.\d*?)0+$/, "$1");
  return `${s} lakh`;
}

/** Kuwaiti dinars on a sample screen keep three decimals (fils): 12.5 → "12.500" */
export const kwd3 = (value: number) => num(value, 3);

/** A share as a percentage: 0.164 with 1 decimal → "16.4%"; 0.635 → "64%" */
export const pct = (ratio: number, decimals = 0) => `${(ratio * 100).toFixed(decimals)}%`;

/** part of whole as a percentage: pctOf(49, 812, 1) → "6.0%" */
export const pctOf = (part: number, whole: number, decimals = 0) => pct(whole ? part / whole : 0, decimals);

/** A masked sample phone number: masked("214") → "+91 98••• ••214" */
export const masked = (tail: string, head = "+91 98") => `${head}••• ••${tail}`;

/* ———————————————— Dates (ISO days, read in UTC so no time zone moves them) ———————————————— */

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DOW_LONG = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** "2026-10-26" → { y: 2026, m: 10, d: 26, dow: 1 (Monday) } */
export function parseDay(iso: string): { y: number; m: number; d: number; dow: number } {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d, dow: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}

/** The weekday of a day, 0 (Sunday) to 6 (Saturday) */
export const weekday = (iso: string) => parseDay(iso).dow;

/** "Mon 26 Oct" */
export function dayShort(iso: string): string {
  const { m, d, dow } = parseDay(iso);
  return `${DOW[dow]} ${d} ${MON[m - 1]}`;
}

/** "3 Nov" */
export function dayMonth(iso: string): string {
  const { m, d } = parseDay(iso);
  return `${d} ${MON[m - 1]}`;
}

/** "26 Oct 2026" */
export function dayMonthYear(iso: string): string {
  const { y, m, d } = parseDay(iso);
  return `${d} ${MON[m - 1]} ${y}`;
}

/** "Monday, 26 October 2026" */
export function dayLong(iso: string): string {
  const { y, m, d, dow } = parseDay(iso);
  return `${DOW_LONG[dow]}, ${d} ${MONTH[m - 1]} ${y}`;
}

/** Short weekday names from Monday, for calendars that start the week on Monday */
export const WEEKDAYS_MON = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
/** The month's name: monthName(10) → "October" */
export const monthName = (m: number) => MONTH[m - 1];
/** The short weekday name: dowName(1) → "Mon" */
export const dowName = (dow: number) => DOW[dow];

/** Whole days from a to b: daysBetween("2026-10-26", "2026-11-15") → 20 */
export function daysBetween(a: string, b: string): number {
  const A = parseDay(a);
  const B = parseDay(b);
  return Math.round((Date.UTC(B.y, B.m - 1, B.d) - Date.UTC(A.y, A.m - 1, A.d)) / 86400000);
}

/** The ISO day n days after (or before) a day */
export function addDays(iso: string, n: number): string {
  const { y, m, d } = parseDay(iso);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  const mm = String(t.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(t.getUTCDate()).padStart(2, "0");
  return `${t.getUTCFullYear()}-${mm}-${dd}`;
}

/** Days in a month: daysIn(2026, 10) → 31 */
export const daysIn = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

/* ———————————————— Times ("HH:MM", 24-hour, in the data) ———————————————— */

/** Minutes since midnight: mins("16:30") → 990 */
export function mins(hm: string): number {
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

/** Back from minutes: fromMins(990) → "16:30" */
export const fromMins = (total: number) => `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;

/** "16:30" → "4:30 pm"; "09:00" → "9:00 am"; "12:00" → "12:00 pm" */
export function t12(hm: string): string {
  const [h, m] = hm.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")} ${suffix}`;
}

/** "16:30" → "4:30" (lists that already say the part of the day) */
export function hm12(hm: string): string {
  const [h, m] = hm.split(":").map(Number);
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, "0")}`;
}

/** "4:30 pm" → "16:30" (reads the screens' own wording back) */
export function from12(text: string): string {
  const m = /^(\d{1,2}):(\d{2})\s*(am|pm)$/i.exec(text.trim());
  if (!m) throw new Error(`not a 12-hour time: ${text}`);
  let h = Number(m[1]) % 12;
  if (m[3].toLowerCase() === "pm") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
}

/* ———————————————— Motion (pure functions of a progress, so print and the tour stay still) ———————————————— */

export const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** Progress of `t` through [a, b], clamped to 0..1 */
export const span = (t: number, a: number, b: number) => (b <= a ? (t >= b ? 1 : 0) : clamp01((t - a) / (b - a)));

export const easeOutCubic = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
export const easeInOutCubic = (x: number) => {
  const v = clamp01(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};
export const easeOutQuint = (x: number) => 1 - Math.pow(1 - clamp01(x), 5);

/** A CSS cubic-bezier(x1, y1, x2, y2) timing curve as a function of x in 0..1 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dsx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  const solve = (x: number) => {
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x;
      if (Math.abs(e) < 1e-7) return t;
      const d = dsx(t);
      if (Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    let lo = 0;
    let hi = 1;
    t = x;
    for (let i = 0; i < 48; i++) {
      const v = sx(t);
      if (Math.abs(v - x) < 1e-7) return t;
      if (x > v) lo = t;
      else hi = t;
      t = (lo + hi) / 2;
    }
    return t;
  };
  return (x: number) => {
    const c = clamp01(x);
    if (c === 0 || c === 1) return c;
    return sy(solve(c));
  };
}

/** The tour's camera ease, cubic-bezier(0.16, 1, 0.3, 1) (plan §8.6): fast out, long settle */
export const camEase = cubicBezier(0.16, 1, 0.3, 1);

/** A count-up value: `to` reached when p = 1, eased out */
export const countUp = (to: number, p: number, from = 0) => from + (to - from) * easeOutCubic(p);

/** A whole-number count-up (counters never show fractions) */
export const countInt = (to: number, p: number, from = 0) => Math.round(countUp(to, p, from));
