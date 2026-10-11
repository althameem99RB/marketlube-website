/**
 * An open proposal's computed lines (the dental build manifest §6.B item 3;
 * plan §5.5.10, §5.5.17, §6.2, §6.3): every figure from src/content/prices.ts
 * through src/lib/price.ts, never typed, and the coverage table's counts
 * line from the content's counts. The page's price block, extras and
 * coverage table print these, and scripts/proposals.test.mjs reads the same
 * functions, so the page, the PDF and the tests can't disagree.
 *
 * Pure functions over plain data (no React), so the tests load them under
 * node --experimental-strip-types.
 */
import { getPrice, REVIEW_ON, type Currency, type PriceId } from "@/content/prices";
import type { OpenPrices, ProposalCoverage } from "@/content/proposals/types";
import { figureIn, gulfFigure, inrCode, marketsFor, sumIn } from "@/lib/price";

/** Each market as the price table and its switch name it, in the order they print (India first) */
export const MARKET_NAMES: Record<Currency, string> = {
  INR: "India",
  AED: "UAE",
  QAR: "Qatar",
  SAR: "Saudi Arabia",
  KWD: "Kuwait",
  OMR: "Oman",
  BHD: "Bahrain",
};

/** The markets a set of rows prints in, in the table's order: every currency any of them prints */
export function tableMarkets(ids: readonly PriceId[]): Currency[] {
  const order: Currency[] = ["INR", "AED", "QAR", "SAR", "KWD", "OMR", "BHD"];
  const used = new Set(ids.flatMap((id) => [...marketsFor(id)]));
  return order.filter((c) => used.has(c));
}

/** A care row that includes hosting, outside India: its figure carries the Gulf care note (prices.gulfCare) */
export const gulfCareCell = (id: PriceId, c: Currency) => Boolean(getPrice(id).includesHosting) && c !== "INR";

/** "AED", "AED or QAR", "AED, QAR or SAR" */
const codeList = (codes: readonly string[]) => (codes.length <= 2 ? codes.join(" or ") : `${codes.slice(0, -1).join(", ")} or ${codes.at(-1)}`);
const family = (c: Currency) => (c === "INR" ? "inr" : c === "KWD" || c === "OMR" || c === "BHD" ? "dinar" : "gulf");

/** Each step's total, in one currency (a row may repeat: four further call flows) */
const stepTotals = (ladder: OpenPrices["ladder"], c: Currency) => ladder.map((s) => s.ids.reduce((t, id) => t + (figureIn(id, c) ?? NaN), 0));

/**
 * The add-on ladder as one line (plan §6.2), computed from the rows:
 *   "Core INR 1,00,000 · with Ask Odanta INR 2,50,000 · with Odanta Voice's first flow INR 4,50,000 · with all five call
 *   flows INR 6,50,000; in the Gulf AED, QAR or SAR 5,000 · 13,000 · 23,000 · 33,000; KWD 400 · 1,050 · 1,850 · 2,650;
 *   OMR or BHD 500 · 1,300 · 2,300 · 3,300"
 * Rupees with each step's label (sumIn); then each Gulf figure set once with every currency of its family whose steps
 * are the same numbers, so no market is missing on paper. A step a market can't price (a row it lacks) leaves that
 * market out.
 */
export function ladderLine(prices: OpenPrices): string {
  const markets = marketsFor(prices.core);
  const parts: string[] = [];
  if (markets.includes("INR")) parts.push(prices.ladder.map((s) => `${s.label} ${sumIn(s.ids, "INR")}`).join(" · "));
  const groups: { codes: Currency[]; totals: number[] }[] = [];
  for (const c of markets) {
    if (c === "INR") continue;
    const totals = stepTotals(prices.ladder, c);
    if (totals.some((n) => !Number.isFinite(n))) continue;
    const same = groups.find((g) => family(g.codes[0]) === family(c) && g.totals.every((n, i) => n === totals[i]));
    if (same) same.codes.push(c);
    else groups.push({ codes: [c], totals });
  }
  if (groups.length) {
    const gulf = groups.map((g) => `${codeList(g.codes)} ${g.totals.map(gulfFigure).join(" · ")}`).join("; ");
    parts.push(parts.length ? `in the Gulf ${gulf}` : gulf);
  }
  return parts.join("; ");
}

/**
 * The full call set as one computed line (plan §6.3): "<label> starts at INR 4,00,000 (AED 20,000)". "starts at", never
 * "from": a sum of list rows, never a list price of its own
 */
export function callSetLine(prices: OpenPrices): string | undefined {
  const set = prices.callSet;
  if (!set) return undefined;
  return `${set.label} starts at ${sumIn(set.ids, "INR")} (${sumIn(set.ids, "AED")})`;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2027-01-09" → "9 January 2027" */
export function dayWords(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : iso;
}

/** The price block's last line: "Prices reviewed on 9 January 2027." (REVIEW_ON, prices.ts) */
export const reviewedLine = () => `Prices reviewed on ${dayWords(REVIEW_ON)}.`;

/** The advance for a build, half its rupee figure ("INR 50,000" for Odanta Core): the next steps' figure, computed */
export const halfIn = (id: PriceId) => inrCode((figureIn(id, "INR") ?? 0) / 2);

/** "199 of 282 features are in the core build; 33 are add-ons, 48 come later, and 2 are standing rules." */
export function coverageCountsLine(c: ProposalCoverage["counts"]): string {
  const n = (k: number, one: string, many: string) => `${k} ${k === 1 ? one : many}`;
  return `${c.core} of ${c.total} features are in the core build; ${n(c.addOn, "is an add-on", "are add-ons")}, ${n(c.later, "comes later", "come later")}, and ${n(c.rule, "is a standing rule", "are standing rules")}.`;
}
