/**
 * Child sitemap: videos (Google's video extension). One <url> per indexable
 * page whose JSON-LD carries VideoObjects (/ai-videos, the SaaS explainer
 * videos page, the Bosq case study) and one <video:video> per film, built
 * from the same nodes the pages print (src/lib/video-objects.ts), so the
 * titles, descriptions, thumbnails, files, lengths and dates always match.
 * The pages themselves are also in their own child sitemaps: this one adds
 * the video details (allowed: a separate video sitemap may repeat a page).
 * Regenerated hourly, like the others.
 */
import { videoUrlset, xmlResponse } from "@/lib/sitemap";
import { videoSitemapPages } from "@/lib/video-objects";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  return xmlResponse(videoUrlset(videoSitemapPages()));
}
