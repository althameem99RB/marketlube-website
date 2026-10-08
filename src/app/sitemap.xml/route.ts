/**
 * Sitemap index: segmented child sitemaps for per-section Search Console
 * debugging. Source: the indexable-URL registry. Regenerated hourly, so the
 * blog child's lastmod moves on a post's day. A child's lastmod is only ever
 * a real date (SEO-PRACTICES §5.2), never the build date:
 * - pages, services, industries, locations, work, case-studies, blog: the
 *   newest lastmod among the child's own URLs (a post's date or `updated`, a
 *   case study's `modified`, a page's `updated` set alongside a described
 *   content change), omitted when none of its URLs has one.
 * - locations (the market pages and the city-service pages): the same rule,
 *   so it carries the newest `updated` in src/content/locations.ts and
 *   src/content/city-pages.ts (the first one recorded: the Kerala page's new
 *   office address, live 8 Oct 2026). Were none recorded, it would stay
 *   empty: these pages have no other real date (no publication or review
 *   date, and a build or deploy date is not a content change).
 * - videos (/sitemap-videos.xml, added 7 Oct 2026, listed last while any
 *   indexable page carries VideoObjects): the newest publication_date it
 *   lists (each film's uploadDate, newestVideoDay), so a new film moves it.
 */
import { SITEMAP_GROUPS, indexableUrlsIn } from "@/lib/indexable";
import { newestVideoDay, sitemapIndex, xmlResponse } from "@/lib/sitemap";
import { videoSitemapPages } from "@/lib/video-objects";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  const children = SITEMAP_GROUPS.map((name) => ({ name, entries: indexableUrlsIn(name) }));
  const videoPages = videoSitemapPages();
  const videos = videoPages.length ? [{ name: "videos", lastmod: newestVideoDay(videoPages) }] : [];
  return xmlResponse(sitemapIndex([...children, ...videos]));
}
