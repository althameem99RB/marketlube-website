/** Small copy helpers for home section headlines */

const WORDS = [
  "Zero", "One", "Two", "Three", "Four", "Five", "Six",
  "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
];

/** 11 → "Eleven"; empty string outside 1–12 so callers can fall back */
export function numberWord(n: number) {
  return n >= 1 && n <= 12 ? WORDS[n] : "";
}
