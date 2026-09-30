/**
 * Sitemap XML — one shared writer for every child sitemap and the index
 * (SEO-BUILD-BRIEF B1). `lastmod` is written only when a real date exists
 * (a content `updated` field, a post's date, a case study's `modified`);
 * otherwise it is omitted (SEO-PRACTICES §5.2: never an invented date).
 */
import { SITE_URL } from "@/lib/seo";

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

/** Absolute URL for a path ("/" → the bare origin, no trailing slash) */
export function absoluteUrl(path: string) {
  return `${SITE_URL}${path === "/" ? "" : path}`;
}

function node(tag: "url" | "sitemap", loc: string, lastmod?: string) {
  const mod = lastmod ? `\n    <lastmod>${esc(lastmod)}</lastmod>` : "";
  return `  <${tag}>\n    <loc>${esc(loc)}</loc>${mod}\n  </${tag}>`;
}

/** <urlset> document */
export function urlset(entries: SitemapEntry[]): string {
  const body = entries.map((e) => node("url", absoluteUrl(e.path), e.lastmod)).join("\n");
  return `${XML_HEAD}\n<urlset ${NS}>\n${body}\n</urlset>\n`;
}

/** Newest date in a list, or undefined when none is known */
export function newest(dates: (string | undefined)[]): string | undefined {
  return dates.filter((d): d is string => Boolean(d)).sort().at(-1);
}

/** <sitemapindex> document; each child's lastmod = its newest entry, or omitted */
export function sitemapIndex(children: { name: string; entries: SitemapEntry[] }[]): string {
  const body = children
    .map((c) => node("sitemap", `${SITE_URL}/sitemap-${c.name}.xml`, newest(c.entries.map((e) => e.lastmod))))
    .join("\n");
  return `${XML_HEAD}\n<sitemapindex ${NS}>\n${body}\n</sitemapindex>\n`;
}

export function xmlResponse(xml: string) {
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
