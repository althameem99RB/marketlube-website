/**
 * Industries — 12 vertical landing pages (display order = array order).
 */
import type { Industry } from "@/content/types";
import { industriesPart1 } from "@/content/industries/part-1";
import { industriesPart2 } from "@/content/industries/part-2";

export const industries: Industry[] = [...industriesPart1, ...industriesPart2];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
