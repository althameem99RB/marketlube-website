/**
 * Scheduled publishing (founder, 4 Oct 2026: "prepare them, we can publish
 * one by one daily"). ONE rule decides when a blog post goes public, and the
 * blog loader (src/lib/blog.ts) applies it, so every list, route, sitemap,
 * feed and piece of markup sees the same set of posts:
 *
 *   a post is published once now >= its `date` at 09:00 IST (+05:30),
 *   or its `publishAt` when it has one (ISO 8601 with an offset, on the
 *   same day in India: it moves the hour, the `date` sets the day).
 *
 * Posts are merged ahead of their day. Nothing is deployed on the day: the
 * blog routes and every page that lists posts revalidate hourly (ISR), and
 * the daily tick (src/app/api/publish-tick/route.ts) refreshes them and pings
 * IndexNow soon after 09:00. Scheduling, pausing and previewing:
 * docs/CONTENT-AUTHORING.md §9.
 *
 * BLOG_NOW (testing only): an ISO instant the server treats as "now", e.g.
 * BLOG_NOW=2026-10-20T10:00:00+05:30 in a local build shows every post due by
 * then (BLOG_NOW=2099-01-01T00:00:00+05:30 shows them all). Server only (no
 * NEXT_PUBLIC_ prefix), and ignored on the live deployment (Vercel
 * production without NOINDEX=1, see src/lib/env.ts), so a stray value can
 * never put posts on marketlube.in early.
 *
 * Rules (as in src/lib/env.ts): no imports, no path aliases and no
 * "server-only": scripts/seo-lint.mjs (node --experimental-strip-types)
 * imports this file by relative path. scripts/validate-posts.mjs mirrors
 * the rule (it runs on plain node).
 */

type Env = Record<string, string | undefined>;
type Dated = { date: string; publishAt?: string };

/** When a post without `publishAt` goes public on its `date`, India time */
export const PUBLISH_HOUR_IST = "09:00";

const IST_OFFSET = "+05:30";
const IST_MS = 330 * 60_000;

/** An ISO 8601 date-time with an explicit offset: "2026-10-12T18:30:00+05:30", "2026-10-12T13:00:00Z" */
export const ISO_WITH_OFFSET = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:\d{2})$/;

/** The live marketlube.in deployment, on Vercel's own servers (computeIsLive in src/lib/env.ts) */
const onLiveSite = (e: Env) => e.VERCEL === "1" && e.VERCEL_ENV === "production" && e.NOINDEX !== "1";

/** The instant (ms since the epoch) a post goes public */
export function publishTime(post: Dated): number {
  return Date.parse(post.publishAt ?? `${post.date}T${PUBLISH_HOUR_IST}:00${IST_OFFSET}`);
}

/** The calendar day of an instant in India, "YYYY-MM-DD" */
export function istDay(ms: number): string {
  return new Date(ms + IST_MS).toISOString().slice(0, 10);
}

/** "2026-10-06 09:00 IST" (logs, the tick's answer, lint notes) */
export function istLabel(ms: number): string {
  return `${new Date(ms + IST_MS).toISOString().slice(0, 16).replace("T", " ")} IST`;
}

/** BLOG_NOW when it applies (set, and not the live site), else undefined */
function pinned(env: Env): string | undefined {
  const value = env.BLOG_NOW?.trim();
  return value && !onLiveSite(env) ? value : undefined;
}

/**
 * "Now" for publishing, in ms: the real clock, or BLOG_NOW where it applies.
 * Read on every call (never at module load), so a long-running server sees
 * each new day. A BLOG_NOW that doesn't parse throws: a typo must not
 * silently show the wrong set of posts.
 */
export function publishNow(env: Env = process.env): number {
  const value = pinned(env);
  if (!value) return Date.now();
  const ms = Date.parse(value);
  if (!ISO_WITH_OFFSET.test(value) || Number.isNaN(ms)) {
    throw new Error(`BLOG_NOW="${value}" is not an ISO date-time with an offset, e.g. 2026-10-20T10:00:00+05:30`);
  }
  return ms;
}

/** Whether BLOG_NOW is in effect (the publish tick never announces a simulated day to search engines) */
export function clockPinned(env: Env = process.env): boolean {
  return pinned(env) !== undefined;
}

export function isPublished(post: Dated, now: number = publishNow()): boolean {
  return publishTime(post) <= now;
}
