/**
 * Child sitemap: proposals (10 Oct 2026, docs/research/proposals-2026-10-10/plan.md).
 * Each published proposal page (/proposals/<slug>), lastmod its own date; the
 * /proposals hub joins once it lists 3 proposals (src/content/proposals).
 * Reads the indexable-URL registry (src/lib/indexable.ts), the same list
 * that feeds llms.txt and the SEO lint; lastmod only from real dates.
 */
import { indexableUrlsIn } from "@/lib/indexable";
import { urlset, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  return xmlResponse(urlset(indexableUrlsIn("proposals")));
}
