import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { reading, type ReadingList } from "@/content/reading";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { segmentPath, segments } from "@/content/industries/segments";
import { locations } from "@/content/locations";
import { cityPages } from "@/content/city-pages";
import { authors } from "@/content/site";
import type { BlogPost } from "@/content/types";
import { getAllPosts } from "@/lib/blog";
import { segmentIndexable } from "@/lib/gates";
import { computeIsLive } from "@/lib/env";
import { clockPinned, istLabel, publishNow, publishTime } from "@/lib/publish";
import { SITE_URL } from "@/lib/seo";

/**
 * GET /api/publish-tick — the daily tick for scheduled blog posts
 * (src/lib/publish.ts). Posts are merged ahead of their day and go public at
 * their `date` 09:00 IST (or `publishAt`) by themselves: the blog routes and
 * every page that lists posts revalidate hourly (ISR), so a post appears
 * within about an hour even if this never runs. The tick makes it prompt and
 * tells search engines:
 *
 * 1. Finds the posts that went public in the last 26 hours. Nothing else is
 *    stored, so it is idempotent: a quiet day does nothing, and a re-run, a
 *    duplicate cron delivery or a manual call repeats the same harmless work.
 *    Each post is handled on its day and again the next morning, so one
 *    missed cron run loses nothing.
 * 2. Revalidates (revalidatePath) every page that shows them: all of /blog
 *    (the index and its pages, the topics, every post's related list and
 *    in-body links, the new post itself), home, the service, industry and
 *    person pages that list them, the sitemaps and llms.txt, and the pages
 *    whose copy can link a post (COPY_PATHS: until its day such a link is
 *    plain text). Each page is regenerated on its next visit.
 * 3. Submits their URLs to IndexNow (Bing, plus Yandex, Seznam and Naver),
 *    the request scripts/agent-tools/indexnow-submit.mjs sends, with the key
 *    whose file is live at /<key>.txt (docs/launch/indexnow.md). Live site
 *    only. A dry run (nothing sent, the URLs listed) when INDEXNOW_DRY_RUN=1
 *    or BLOG_NOW is set: a simulated day is never announced.
 *
 * Schedule: vercel.json "crons", "0 4 * * *" (04:00 UTC, 09:30 IST). Vercel
 * Hobby fires a daily cron at any minute of its hour, so it runs between
 * 09:30 and 10:29 IST, always after the 09:00 publish time (a 03:30 UTC
 * schedule would run before it about half the time); 26 hours covers two
 * runs up to 25 hours apart.
 *
 * Safe for anyone to call: GET with no input, nothing secret in the answer,
 * a few revalidatePath calls and at most one IndexNow request (8 s timeout).
 * When CRON_SECRET is set (recommended; Vercel then sends it as
 * "Authorization: Bearer <CRON_SECRET>"), any other request gets 401.
 * Without it, an instance does the work at most once per 15 minutes.
 *
 * Test against a local production build (docs/CONTENT-AUTHORING.md §9):
 *   BLOG_NOW=2026-10-06T10:00:00+05:30 INDEXNOW_DRY_RUN=1 npx next start -p 3660
 *   curl -s localhost:3660/api/publish-tick
 */

export const dynamic = "force-dynamic";

/** How far back "newly published" reaches */
const WINDOW_MS = 26 * 3600_000;
/** Without CRON_SECRET: the least time between two runs that do work, per instance */
const OPEN_GAP_MS = 15 * 60_000;
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
/** The IndexNow key: public by design, its file public/<key>.txt is live on marketlube.in */
const INDEXNOW_KEY = process.env.INDEXNOW_KEY?.trim() || "07ad96a8e4dfed8de119c2c6bdb31895";

let lastOpenRun = 0;

function authorised(request: Request, secret: string) {
  const got = Buffer.from(request.headers.get("authorization") ?? "");
  const want = Buffer.from(`Bearer ${secret}`);
  return got.length === want.length && timingSafeEqual(got, want);
}

/** Pages outside /blog that list a post: home, its person page, and the service, industry and buyer pages that show it */
function listingPaths(post: BlogPost): string[] {
  // a page with a hand-picked list shows posts from that list only (its picks, then its fallbacks
  // while picks wait for their day); one without shows the posts that name it
  const lists = (list: ReadingList | undefined, named: readonly string[] | undefined, slug: string) =>
    list ? [...list.picks, ...(list.fallbacks ?? [])].includes(post.slug) : (named ?? []).includes(slug);
  return [
    "/",
    ...(authors[post.author as keyof typeof authors]?.page ? [`/people/${post.author}`] : []),
    ...services
      .filter((s) => lists(reading.services[s.slug], post.services, s.slug))
      .map((s) => `/services/${s.slug}`),
    ...industries
      .filter((i) => lists(reading.industries[i.slug], post.industries, i.slug))
      .map((i) => `/industries/${i.slug}`),
    // a buyer page without its own list shows its industry's (postsForSegment, src/lib/blog.ts)
    ...openSegments()
      .filter((g) =>
        lists(reading.segments[`${g.industry}/${g.slug}`] ?? reading.industries[g.industry], post.industries, g.industry),
      )
      .map(segmentPath),
  ];
}

/** The buyer pages that are open (indexable): a gated one is noindex and out of every list (push 23) */
function openSegments() {
  return segments.filter(segmentIndexable);
}

/**
 * Pages whose copy can link a post (isHeldPost in src/lib/blog.ts): the
 * market pages' notes, the industry pages' challenges and buyer blocks, the
 * buyer pages under an industry (push 23) and, since release 16,
 * the service pages' deliverables and FAQ answers (LinkedText), and the
 * /ai-videos intro (CopyLink). A link to a post that is not public yet
 * is plain text there, so they re-render on every publish day, whichever
 * post went live (a few pages, once a day; the industry pages are hourly
 * anyway). Static routes and dynamicParams = true routes only (see
 * services/[slug]/page.tsx): the case-study and work pages are
 * dynamicParams = false, so a link row there that waits for a post shows on
 * their own daily regeneration (the root layout's revalidate) instead.
 */
const COPY_PATHS = [
  "/ai-videos",
  ...locations.map((l) => `/${l.slug}`),
  // the city-service pages' notes, reasons and FAQ answers (LinkedText), as the market pages'
  ...cityPages.map((c) => `/${c.slug}`),
  ...industries.map((i) => `/industries/${i.slug}`),
  // the buyer pages' sections and FAQ answers link posts ahead of their days (MultiLinkedText, LinkedText; push 23)
  ...openSegments().map(segmentPath),
  ...services.map((s) => `/services/${s.slug}`),
  // its topic blocks link the consultant posts (CopyLink) ahead of their days
  "/business-consultation",
  // its sections link the cost guides, IT1 (app-development-cost-india) ahead of its day (MultiLinkedText; push 25)
  "/pricing",
  // the person pages' consulting topics and FAQ link posts by either co-founder (CopyLink, LinkedText), so
  // each re-renders whoever wrote the day's post (listingPaths adds only the author's own page)
  ...Object.entries(authors)
    .filter(([, a]) => a.page)
    .map(([key]) => `/people/${key}`),
];

async function indexNow(urls: string[]) {
  if (!computeIsLive(process.env)) return { skipped: "not the live site" };
  if (clockPinned() || process.env.INDEXNOW_DRY_RUN === "1") return { dryRun: true, wouldSubmit: urls };
  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
      signal: AbortSignal.timeout(8000),
    });
    // 200 submitted, 202 accepted (key check pending); 403 key file, 422 host or key mismatch, 429 too many
    return { submitted: urls, status: res.status, ok: res.status === 200 || res.status === 202 };
  } catch (e) {
    return { submitted: [], error: e instanceof Error ? e.name : "request failed" };
  }
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  if (secret && !authorised(request, secret)) return new Response("Unauthorized", { status: 401 });

  const now = publishNow();
  const fresh = getAllPosts().filter((p) => publishTime(p) > now - WINDOW_MS);
  const published = fresh.map((p) => ({ slug: p.slug, url: `${SITE_URL}/blog/${p.slug}`, at: istLabel(publishTime(p)) }));
  if (!fresh.length) {
    return Response.json({ now: istLabel(now), published, note: "nothing went public in the last 26 hours" });
  }

  if (!secret) {
    const t = Date.now();
    if (t - lastOpenRun < OPEN_GAP_MS) {
      return Response.json(
        { now: istLabel(now), published, note: "already ran on this instance in the last 15 minutes" },
        { status: 429, headers: { "Retry-After": String(Math.ceil((lastOpenRun + OPEN_GAP_MS - t) / 1000)) } },
      );
    }
    lastOpenRun = t;
  }

  // every page under /blog (index, pages, topics, posts), then the rest by path
  revalidatePath("/blog", "layout");
  const paths = [
    ...new Set([
      ...fresh.map((p) => `/blog/${p.slug}`),
      ...fresh.flatMap(listingPaths),
      ...COPY_PATHS,
      "/sitemap.xml",
      "/sitemap-blog.xml",
      "/sitemap-pages.xml",
      "/llms.txt",
    ]),
  ];
  for (const path of paths) revalidatePath(path);

  return Response.json({
    now: istLabel(now),
    published,
    revalidated: ["/blog (layout: every page under it)", ...paths],
    indexnow: await indexNow(published.map((p) => p.url)),
  });
}
