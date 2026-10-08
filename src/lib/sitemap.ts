/**
 * Sitemap XML — one shared writer for every child sitemap and the index
 * (SEO-BUILD-BRIEF B1). `lastmod` is written only when a real date exists
 * (a content `updated` field, a post's date, a case study's `modified`);
 * otherwise it is omitted (SEO-PRACTICES §5.2: never an invented date).
 */
import { SITE_URL } from "@/lib/seo";
import { pageUrl } from "@/lib/page-url";
import type { VideoPage } from "@/lib/video-objects";

export interface SitemapEntry {
  /** route path starting with "/" */
  path: string;
  /** YYYY-MM-DD, only from a real date */
  lastmod?: string;
}

const XML_HEAD = `<?xml version="1.0" encoding="UTF-8"?>`;
const NS = `xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"`;

function esc(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

function node(tag: "url" | "sitemap", loc: string, lastmod?: string) {
  const mod = lastmod ? `\n    <lastmod>${esc(lastmod)}</lastmod>` : "";
  return `  <${tag}>\n    <loc>${esc(loc)}</loc>${mod}\n  </${tag}>`;
}

/** <urlset> document; each <loc> from pageUrl (the homepage keeps its trailing slash) */
export function urlset(entries: SitemapEntry[]): string {
  const body = entries.map((e) => node("url", pageUrl(e.path), e.lastmod)).join("\n");
  return `${XML_HEAD}\n<urlset ${NS}>\n${body}\n</urlset>\n`;
}

/** Google's video sitemap extension (developers.google.com/search/docs/crawling-indexing/sitemaps/video-sitemaps) */
const VIDEO_NS = `xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"`;

/** ISO 8601 duration → whole seconds ("PT1M15S" → 75), the video sitemap's unit; undefined when absent or unreadable */
export function isoSeconds(duration: string | undefined): number | undefined {
  const m = duration ? /^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/.exec(duration) : null;
  if (!m || duration === "PT") return undefined;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
}

/**
 * The video sitemap (/sitemap-videos.xml): one <url> per page whose JSON-LD
 * carries VideoObjects, one <video:video> per VideoObject, in the page's
 * order. Every value is copied from the node the page itself states
 * (src/lib/video-objects.ts), so the two never disagree: thumbnail_loc ←
 * thumbnailUrl, title ← name, description, content_loc ← contentUrl,
 * player_loc ← embedUrl (only when a node has one), duration ← duration in
 * seconds (1 to 28800, else left out), publication_date ← uploadDate (a real
 * day with India's zone). Tags in the schema's order; nothing invented.
 */
export function videoUrlset(pages: VideoPage[]): string {
  const tag = (name: string, value: string | number | undefined) =>
    value === undefined || value === "" ? "" : `\n      <video:${name}>${esc(String(value))}</video:${name}>`;
  const body = pages
    .map(({ path, videos }) => {
      const films = videos
        .map((v) => {
          const sec = isoSeconds(v.duration);
          return (
            `    <video:video>` +
            tag("thumbnail_loc", v.thumbnailUrl) +
            tag("title", v.name) +
            tag("description", v.description) +
            tag("content_loc", v.contentUrl) +
            tag("player_loc", v.embedUrl) +
            tag("duration", sec !== undefined && sec >= 1 && sec <= 28800 ? sec : undefined) +
            tag("publication_date", v.uploadDate) +
            `\n    </video:video>`
          );
        })
        .join("\n");
      return `  <url>\n    <loc>${esc(pageUrl(path))}</loc>\n${films}\n  </url>`;
    })
    .join("\n");
  return `${XML_HEAD}\n<urlset ${NS} ${VIDEO_NS}>\n${body}\n</urlset>\n`;
}

/** Newest date in a list, or undefined when none is known */
export function newest(dates: (string | undefined)[]): string | undefined {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1);
}

/**
 * The newest publication date in the video sitemap (each film's uploadDate,
 * its <video:publication_date>), as that value's own calendar day
 * ("2026-10-05T00:00:00+05:30" → "2026-10-05", India's day for our dates);
 * compared as instants, so a mix of offsets can't reorder them. Undefined
 * when no film states a readable date.
 */
export function newestVideoDay(pages: VideoPage[]): string | undefined {
  let best: { at: number; day: string } | undefined;
  for (const v of pages.flatMap((p) => p.videos)) {
    const day = /^\d{4}-\d{2}-\d{2}/.exec(v.uploadDate)?.[0];
    const at = Date.parse(v.uploadDate);
    if (day && !Number.isNaN(at) && (!best || at > best.at)) best = { at, day };
  }
  return best?.day;
}

/**
 * <sitemapindex> document. Each child's lastmod is its own `lastmod` when
 * given (the video sitemap: newestVideoDay), else the newest lastmod among
 * its entries, else omitted: never the build date or a guess.
 */
export function sitemapIndex(children: { name: string; entries?: SitemapEntry[]; lastmod?: string }[]): string {
  const body = children
    .map((c) =>
      node("sitemap", `${SITE_URL}/sitemap-${c.name}.xml`, c.lastmod ?? newest((c.entries ?? []).map((e) => e.lastmod))),
    )
    .join("\n");
  return `${XML_HEAD}\n<sitemapindex ${NS}>\n${body}\n</sitemapindex>\n`;
}

export function xmlResponse(xml: string) {
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
