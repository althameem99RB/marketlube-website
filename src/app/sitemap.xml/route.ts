/**
 * Sitemap index: segmented child sitemaps for per-section Search Console
 * debugging. Each child's lastmod is the newest real date among its URLs
 * (omitted when none is known). Source: the indexable-URL registry.
 * Regenerated hourly, so the blog child's lastmod moves on a post's day.
 * Last, the video sitemap (/sitemap-videos.xml, added 7 Oct 2026) while any
 * indexable page carries VideoObjects; no lastmod (it repeats pages the
 * other children already date).
 */
import { SITEMAP_GROUPS, indexableUrlsIn } from "@/lib/indexable";
import { sitemapIndex, xmlResponse } from "@/lib/sitemap";
import { videoSitemapPages } from "@/lib/video-objects";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  const children = SITEMAP_GROUPS.map((name) => ({ name, entries: indexableUrlsIn(name) }));
  const videos = videoSitemapPages().length ? [{ name: "videos", entries: [] }] : [];
  return xmlResponse(sitemapIndex([...children, ...videos]));
}
