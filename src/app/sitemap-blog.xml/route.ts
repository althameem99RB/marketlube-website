/**
 * Child sitemap: blog. Every post (lastmod = updated ?? date) and every category page that has posts.
 * Reads the indexable-URL registry (src/lib/indexable.ts), the same list
 * that feeds llms.txt and the SEO lint; lastmod only from real dates.
 * Published posts only, regenerated hourly: a scheduled post is listed from
 * its day (src/lib/publish.ts).
 */
import { indexableUrlsIn } from "@/lib/indexable";
import { urlset, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  return xmlResponse(urlset(indexableUrlsIn("blog")));
}
