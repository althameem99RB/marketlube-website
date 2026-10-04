/**
 * The one way the site prints a published price (founder, 4 Oct 2026: the
 * SaaS explainer videos' three-video pack, "prices for 3 video packages
 * starts at just 10K inr, equivalent round figure aed as well"; the first
 * fixed pack price on a service page). Every place that shows it, the hero's price
 * line, the #pricing block, the capsule, the meta description, the FAQs,
 * llms.txt and the JSON-LD Offers, builds it from Service.pricing through
 * these, so a price change is one edit and never leaves a stale figure.
 *
 * Plain functions, no imports: services.ts uses them for its copy.
 */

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

/** "three" for the pack sizes the copy spells out; digits past ten */
const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
export const countWord = (n: number) => WORDS[n] ?? String(n);
