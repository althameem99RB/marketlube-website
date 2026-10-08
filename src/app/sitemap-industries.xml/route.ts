/**
 * Child sitemap: industries. Industry pages at ≥2 real projects or one published case study (gates.ts industryIndexable),
 * each followed by its buyer pages above their gate (gates.ts segmentIndexable; push 23).
 * Reads the indexable-URL registry (src/lib/indexable.ts), the same list
 * that feeds llms.txt and the SEO lint; lastmod only from real dates.
 */
import { indexableUrlsIn } from "@/lib/indexable";
import { urlset, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  return xmlResponse(urlset(indexableUrlsIn("industries")));
}
