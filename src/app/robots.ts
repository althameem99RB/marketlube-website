/**
 * robots.txt — allow every crawler, and name the AI crawlers explicitly so
 * the welcome survives any future blanket rule (AI answers are a real
 * agency discovery channel). Only machine routes (/api) and the future CMS
 * (/admin) are closed (SEO-PRACTICES §5.2).
 *
 * Internal previews (/dev/*) are NOT disallowed: they return 404 in
 * production (src/app/dev/layout.tsx), and a disallowed URL is never
 * fetched, so its noindex would never be seen. The same file is served in
 * every environment; non-live deployments are kept out of the index by the
 * X-Robots-Tag header (next.config.ts), never by robots.txt.
 */
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

const DISALLOW = ["/api/", "/admin"];

/** Search + answer-engine crawlers (training and live retrieval) */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "Meta-ExternalAgent",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
