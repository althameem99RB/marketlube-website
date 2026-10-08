/**
 * Child sitemap: locations. Market pages (/digital-marketing-agency-*). Pages marked gate: "local-proof" join only with ≥3 real projects at a verified client location.
 * Also the city-service pages (/web-design-company-calicut, content/city-pages.ts), each only while ≥3 published case studies place a client in its city or region (gates.ts cityPageIndexable).
 * Reads the indexable-URL registry (src/lib/indexable.ts), the same list
 * that feeds llms.txt and the SEO lint; lastmod only from real dates.
 */
import { indexableUrlsIn } from "@/lib/indexable";
import { urlset, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  return xmlResponse(urlset(indexableUrlsIn("locations")));
}
