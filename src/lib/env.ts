/**
 * Live vs review — ONE switch for everything that differs between the real
 * marketlube.in and every other deployment (docs/SEO-PRACTICES.md §5.2).
 *
 *   live   = VERCEL_ENV === "production" AND NOINDEX !== "1"  → marketlube.in
 *   review = everything else: the review copy (marketlube-redesign.vercel.app,
 *            which runs VERCEL_ENV=production with NOINDEX=1), previews,
 *            `next dev` and ordinary local/scratchpad builds.
 *
 * What follows the switch:
 *   - concept / placeholder content (real:false projects, placeholder
 *     testimonials and openings, concept stores): hidden when live, shown on
 *     review so the design can still be judged
 *   - the X-Robots-Tag noindex header (next.config.ts) and the robots meta in
 *     the root layout (noindex, nofollow when not live)
 *   - analytics tags (src/components/analytics): only ever load when live
 *
 * Rules:
 *   - SERVER ONLY in practice: import it from server components, content
 *     helpers used by server components, route handlers, next.config.ts and
 *     scripts. Never from a "use client" module (the lint in
 *     scripts/seo-lint.mjs fails the build) — a client bundle would inline a
 *     different value and hydration would disagree with the HTML.
 *   - No path-alias imports and no "server-only" here: next.config.ts and
 *     scripts/seo-lint.mjs (node --experimental-strip-types) import this file
 *     by relative path.
 *   - Evaluated at build time for statically generated pages. To see live
 *     mode locally, build with VERCEL_ENV=production and without NOINDEX.
 */

type Env = Record<string, string | undefined>;

export function computeIsLive(e: Env = process.env): boolean {
  return e.VERCEL_ENV === "production" && e.NOINDEX !== "1";
}

/** true only on the real, indexable marketlube.in deployment */
export const IS_LIVE: boolean = computeIsLive();

/** The one host that may be indexed once live (PRACTICES §5.3: apex) */
export const CANONICAL_HOST = "marketlube.in";
