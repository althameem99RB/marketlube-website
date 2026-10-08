/**
 * A page's absolute URL, spelled in ONE place for every spot the site states
 * one: the canonical and og:url (seo.ts buildMetadata), JSON-LD `url` and
 * breadcrumb items (seo.ts), sitemap <loc> (sitemap.ts) and llms.txt.
 *
 * The homepage is "https://marketlube.in/" WITH its trailing slash; every
 * other path has none ("https://marketlube.in/about"), as the site serves
 * them (next.config trailingSlash stays off). Why the slash (7 Oct 2026):
 * Google chose "https://marketlube.in/" as the homepage's canonical, and
 * Search Console's URL Inspection of that URL said "No referring sitemaps
 * detected" while sitemap-pages.xml listed the bare origin
 * (docs/research/cowork-report-2026-10-07.md). The fixed @ids
 * ("https://marketlube.in/#organization") are not page URLs and never change.
 */
import { site } from "@/content/site";

/** The homepage's absolute URL: the origin plus "/" */
export const HOME_URL = `${site.url}/`;

/** Absolute URL of a site path ("/" → HOME_URL, "/about" → "https://marketlube.in/about") */
export function pageUrl(path: string): string {
  return path === "/" ? HOME_URL : `${site.url}${path}`;
}
