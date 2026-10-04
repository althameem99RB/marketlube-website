/**
 * Child sitemap: pages. Core pages: home, hubs, people, company and legal pages.
 * Reads the indexable-URL registry (src/lib/indexable.ts), the same list
 * that feeds llms.txt and the SEO lint; lastmod only from real dates.
 * Regenerated hourly: /blog's lastmod is its newest published post's date.
 */
import { indexableUrlsIn } from "@/lib/indexable";
import { urlset, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  return xmlResponse(urlset(indexableUrlsIn("pages")));
}
