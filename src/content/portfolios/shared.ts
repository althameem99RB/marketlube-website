/**
 * What every category portfolio says the same way: who we are in numbers (site.ts: since 2022, 33 brands, India and
 * the six GCC states, the website portfolio's three), and small helpers for the definitions.
 */
import { getCaseStudy } from "@/content/case-studies";
import type { PkImage, PkStat } from "./types";

// site.ts (33 brands, since 2022), areaServed IN AE SA QA OM BH KW
export const WHO_STATS: [PkStat, PkStat, PkStat] = [
  { value: 2022, label: "Growing brands since", tone: "electric" },
  { value: 33, label: "Brands we've partnered with", tone: "sun", count: true },
  { value: 7, label: "Countries we work across: India and the six GCC states", tone: "lime", count: true },
];

/** Pictures in one folder, all one size: [file, alt] pairs */
export const shots = (dir: string, width: number, height: number, list: [string, string][]): PkImage[] =>
  list.map(([file, alt]) => ({ src: `${dir}/${file}`, width, height, alt }));

/**
 * A figure a case study publishes, read from its own stats (value, source and date) by its label, so a portfolio
 * never types a client's number: when the case study's constant changes, or the figure is withdrawn, the portfolio
 * follows or the build fails here.
 */
export function caseStat(slug: string, label: RegExp): { value: string; label: string; source: string; asOf: string } {
  const stat = getCaseStudy(slug)?.stats?.find((x) => label.test(x.label));
  if (!stat) throw new Error(`portfolio: the ${slug} case study has no stat matching ${label}`);
  return stat;
}
