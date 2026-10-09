/**
 * The one way the site prints a published price (founder, 4 Oct 2026: the
 * SaaS explainer videos' three-video pack, "prices for 3 video packages
 * starts at just 10K inr, equivalent round figure aed as well"; the first
 * fixed pack price on a service page). Every place that shows it, the hero's price
 * line, the #pricing block, the capsule, the meta description, the FAQs,
 * llms.txt and the JSON-LD Offers, builds it from Service.pricing through
 * these, so a price change is one edit and never leaves a stale figure.
 *
 * Push 25 (IT plan §17.1): the IT price list (src/content/prices.ts) prints
 * through the same formatters, plus qar() and sar() for the Gulf columns,
 * lakh() for the copy's "₹2 lakh" form and fromLine() for a whole "from"
 * phrase. The formatters are plain functions; fromLine() reads prices.ts,
 * which imports nothing at runtime, so services.ts can use all of them.
 */
import { getPrice, type Price, type PriceId } from "@/content/prices";

/** Indian digit grouping: 10000 → "10,000", 150000 → "1,50,000" */
function indian(n: number): string {
  const s = String(Math.round(n));
  if (s.length <= 3) return s;
  return `${s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${s.slice(-3)}`;
}

/** Western digit grouping: 1500 → "1,500" */
function western(n: number): string {
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** "₹10,000" (the site's own form, as in "₹1,999") */
export const inr = (n: number) => `₹${indian(n)}`;

/** "AED 400" (the house form, as in "AED 3,500") */
export const aed = (n: number) => `AED ${western(n)}`;

/** "QAR 8,000" (push 25: /pricing's Qatar column) */
export const qar = (n: number) => `QAR ${western(n)}`;

/** "SAR 8,000" (push 25: /pricing's Saudi Arabia column) */
export const sar = (n: number) => `SAR ${western(n)}`;

/** A Gulf figure without its currency ("8,000"), for a column whose heading names it */
export const gulfFigure = (n: number) => western(n);

/**
 * Rupees as the copy says them: "₹60,000" below a lakh, "₹2 lakh",
 * "₹1.2 lakh", "₹12 lakh" from a lakh up (at most two decimals, trailing
 * zeros dropped). The price lint reads both forms.
 */
export function lakh(n: number): string {
  if (n < 100000) return inr(n);
  const v = Math.round((n / 100000) * 100) / 100;
  return `₹${String(v)} lakh`;
}

/** "three" for the pack sizes the copy spells out; digits past ten */
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
export const countWord = (n: number) => WORDS[n] ?? String(n);

/* ———————————————— the IT price list (push 25) ———————————————— */

/** The markets a "from" phrase names: India, then the UAE (the Gulf figure is the same in QAR and SAR) */
export type PriceMarket = "in" | "ae" | "qa" | "sa";

const per = (p: Price) => (p.unit === "month" ? " a month" : "");

/** One price in one market: "₹2 lakh", "₹3,000 a month", "AED 8,000", "QAR 500 a month" */
export function priceIn(id: PriceId, market: PriceMarket, { lakhs = true }: { lakhs?: boolean } = {}): string {
  const p = getPrice(id);
  const figure =
    market === "in"
      ? lakhs
        ? lakh(p.from.inr)
        : inr(p.from.inr)
      : market === "ae"
        ? aed(p.from.aed)
        : market === "qa"
          ? qar(p.from.qar)
          : sar(p.from.sar);
  return `${figure}${per(p)}`;
}

/**
 * A whole "from" phrase from the price list (IT plan §17.1):
 *   fromLine("web-site")                     → "from ₹60,000 (AED 8,000 in the UAE)"
 *   fromLine("care-web")                     → "from ₹3,000 a month (AED 500 a month in the UAE)"
 *   fromLine("erp-first", ["in"])            → "from ₹4 lakh"
 *   fromLine("app", ["ae"])                  → "from AED 20,000"
 *   fromLine("app", ["in", "ae", "qa", "sa"]) → "from ₹4 lakh (AED, QAR or SAR 20,000 in the Gulf)"
 * Rupees in the copy's lakh form (`lakhs: false` for "₹4,00,000").
 */
export function fromLine(id: PriceId, markets: readonly PriceMarket[] = ["in", "ae"], { lakhs = true }: { lakhs?: boolean } = {}): string {
  const p = getPrice(id);
  const gulf = markets.filter((m) => m !== "in");
  const india = markets.includes("in") ? priceIn(id, "in", { lakhs }) : undefined;
  let gulfText: string | undefined;
  if (gulf.length === 1) {
    const where = { ae: "in the UAE", qa: "in Qatar", sa: "in Saudi Arabia" }[gulf[0] as "ae" | "qa" | "sa"];
    gulfText = india ? `${priceIn(id, gulf[0])} ${where}` : priceIn(id, gulf[0]);
  } else if (gulf.length > 1) {
    const codes = gulf.map((m) => ({ ae: "AED", qa: "QAR", sa: "SAR" })[m as "ae" | "qa" | "sa"]);
    const list = codes.length === 2 ? codes.join(" or ") : `${codes.slice(0, -1).join(", ")} or ${codes.at(-1)}`;
    gulfText = `${list} ${gulfFigure(p.from.aed)}${per(p)}${india ? " in the Gulf" : ""}`;
  }
  if (india && gulfText) return `from ${india} (${gulfText})`;
  return `from ${india ?? gulfText ?? ""}`;
}

/** An add-on in words: "₹5,000 a page (500 in AED, QAR or SAR)", "₹600 a user a month (60 in AED, QAR or SAR)" */
export function extraLine(id: PriceId): string | undefined {
  const p = getPrice(id);
  if (!p.extra) return undefined;
  return `${inr(p.extra.inr)} a ${p.extra.per}${per(p)} (${gulfFigure(p.extra.gulf)} in AED, QAR or SAR)`;
}
