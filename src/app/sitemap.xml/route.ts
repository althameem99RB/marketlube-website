/**
 * Sitemap index: segmented child sitemaps for per-section Search Console
 * debugging. Each child's lastmod is the newest real date among its URLs
 * (omitted when none is known). Source: the indexable-URL registry.
 * Regenerated hourly, so the blog child's lastmod moves on a post's day.
 */
import { SITEMAP_GROUPS, indexableUrlsIn } from "@/lib/indexable";
import { sitemapIndex, xmlResponse } from "@/lib/sitemap";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  return xmlResponse(sitemapIndex(SITEMAP_GROUPS.map((name) => ({ name, entries: indexableUrlsIn(name) }))));
}
