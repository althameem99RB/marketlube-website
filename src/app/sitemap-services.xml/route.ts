/**
 * Child sitemap: services. Service pillars that pass their gate (app development stays out until 2 shipped apps are documented, BRIEF A11).
 * Reads the indexable-URL registry (src/lib/indexable.ts), the same list
 * that feeds llms.txt and the SEO lint; lastmod only from real dates.
 */
import { indexableUrlsIn } from "@/lib/indexable";
import { urlset, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  return xmlResponse(urlset(indexableUrlsIn("services")));
}
