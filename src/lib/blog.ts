/**
 * Blog loader — markdown posts in src/content/blog/*.md with YAML
 * frontmatter. Validated with zod at build time (bad SEO fields fail the
 * build). Server-only: zero client bytes.
 *
 * Scheduled publishing (src/lib/publish.ts): every export below returns
 * PUBLISHED posts only (`date` at 09:00 IST, or `publishAt`, has passed), so
 * the index, topics, related lists, reading lists, person pages, sitemaps,
 * llms.txt and markup never see a post before its time. Scheduled posts
 * still load and validate on every build. A link to a post that is not
 * public yet (scheduled, or planned and not written) renders as plain text
 * until its day: in a post's body (components/blog/scheduled-links.ts, with
 * publicSlugs()) and in page copy (isHeldPost: LinkedText, CopyLink).
 */
import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import { z } from "zod";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import type { BlogPost, IndustrySlug, SegmentSlug, ServiceSlug } from "@/content/types";
import { AUTHOR_KEYS } from "@/content/site";
import { reading, type ReadingList } from "@/content/reading";
import { postSlugOf } from "@/components/blog/scheduled-links";
import { ISO_WITH_OFFSET, isPublished, istDay, istLabel, publishNow, publishTime } from "@/lib/publish";
// the site's route list, planned posts included (relative: no alias reaches scripts/)
import routes from "../../scripts/routes.json";

const DIR = path.join(process.cwd(), "src/content/blog");

const CATEGORY = z.enum([
  "performance-marketing",
  "social-and-video",
  "seo-and-ai-search",
  "branding-and-design",
  "websites-and-ecommerce",
  "crm-and-automation",
  // push 25 (IT plan §17.4.14): custom software, ERPs and apps
  "software-erp-and-apps",
  "playbooks",
]);

/**
 * Real authors only (SEO-PRACTICES §4, BRIEF A2): a key of the authors
 * registry in content/site.ts (scripts/validate-posts.mjs mirrors the list),
 * with no default, so every post names the person who approved it.
 */
const AUTHOR = z.enum(AUTHOR_KEYS);

const Frontmatter = z.object({
  title: z.string().min(10).max(70),
  description: z.string().min(110).max(170),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** Optional exact go-live time on `date` (src/lib/publish.ts); without it, 09:00 IST */
  publishAt: z.string().regex(ISO_WITH_OFFSET).optional(),
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  category: CATEGORY,
  tags: z.array(z.string()).default([]),
  keyword: z.string(),
  author: AUTHOR,
  cover: z.object({
    from: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    to: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    motif: z.enum(["rings", "grid", "bars", "orbit", "wave", "prism"]),
  }),
  services: z.array(z.string()).optional(),
  industries: z.array(z.string()).optional(),
  featured: z.boolean().optional(),
}).refine((f) => !f.publishAt || istDay(Date.parse(f.publishAt) || 0) === f.date, {
  message: "publishAt must be a real time on the post's date in India: it sets the hour, `date` sets the day",
  path: ["publishAt"],
});

function extractHeadings(markdown: string) {
  const slugger = new GithubSlugger();
  const headings: BlogPost["headings"] = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (line.trim().startsWith("```")) inFence = !inFence;
    if (inFence) continue;
    const m = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/\*\*|__|`|\[(.*?)\]\(.*?\)/g, "$1").trim();
    headings.push({ id: slugger.slug(text), text, level: m[1].length as 2 | 3 });
  }
  return headings;
}

function load(file: string): BlogPost {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { frontmatter, strippedSource } = getFrontmatter<Record<string, unknown>>(raw);
  const parsed = Frontmatter.safeParse(frontmatter);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in ${file}: ${parsed.error.message}`);
  }
  const content = strippedSource.trim();
  return {
    ...(parsed.data as Omit<BlogPost, "slug" | "content" | "readingMinutes" | "headings">),
    slug: file.replace(/\.md$/, ""),
    content,
    readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    headings: extractHeadings(content),
  };
}

/**
 * Topics that open with a post (push 25 round 1; IT plan §6 and §17.4.14). "Software, ERP and Apps" goes
 * public in IT1's week, inside the weekly budget, not on the release day: until its opening post is public,
 * the posts moved into it (their front matter, IT plan §17.4.14) show the topic they had, so the topic has no
 * public post. Its page stays noindex and out of the sitemap and the topic tabs, and its intro, which names
 * IT1's subject ("what an Android and iOS app costs by feature"), is never read before IT1 is. On the opening
 * post's day (its `date` at 09:00 IST, or its `publishAt`) everything moves at once, with no deploy: the
 * publish tick revalidates all of /blog. It follows the opening post if its date moves; a post that publishes
 * into the topic directly may not go public before it, and the opening post must be on disk (the build fails
 * otherwise). An entry does nothing once its day has passed: delete it then.
 */
const TOPIC_OPENINGS: readonly {
  topic: BlogPost["category"];
  /** The post whose go-live opens the topic */
  opensWith: string;
  /** Each post moved into the topic, and the topic it shows until then */
  heldIn: Readonly<Record<string, BlogPost["category"]>>;
}[] = [
  {
    topic: "software-erp-and-apps",
    opensWith: "app-development-cost-india", // IT1, 20 Oct 2026
    heldIn: {
      "custom-software-development-cost-india": "crm-and-automation",
      "custom-erp-vs-odoo-zoho": "crm-and-automation",
      "ai-in-erp": "crm-and-automation",
      "low-code-vs-custom-software": "crm-and-automation",
      "uae-e-invoicing": "crm-and-automation",
      "pwa-vs-native-app": "websites-and-ecommerce",
      "how-to-choose-software-development-company": "playbooks",
      "outsource-software-development-india-uae": "playbooks",
    },
  },
];

/** The posts as they show at `t`: a moved post keeps its old topic while the topic it moved to is closed */
function withTopicOpenings(posts: BlogPost[], t: number): BlogPost[] {
  const closed = TOPIC_OPENINGS.filter((o) => {
    const opener = posts.find((p) => p.slug === o.opensWith);
    if (!opener) throw new Error(`src/lib/blog.ts TOPIC_OPENINGS: "${o.opensWith}", which opens "${o.topic}", is not a post in src/content/blog`);
    for (const p of posts)
      if (p.category === o.topic && p !== opener && !(p.slug in o.heldIn) && publishTime(p) < publishTime(opener))
        throw new Error(
          `${p.slug} goes public in "${o.topic}" (${istLabel(publishTime(p))}) before ${o.opensWith}, which opens that topic (${istLabel(publishTime(opener))}): move one of the dates (src/lib/blog.ts TOPIC_OPENINGS)`,
        );
    return !isPublished(opener, t);
  });
  if (!closed.length) return posts;
  return posts.map((p) => {
    const o = closed.find((c) => c.topic === p.category && p.slug in c.heldIn);
    return o ? { ...p, category: o.heldIn[p.slug] } : p;
  });
}

/** Every post on disk, published or scheduled, newest first, each in the topic it shows now (TOPIC_OPENINGS) */
const loadAll = cache((): BlogPost[] => {
  if (!fs.existsSync(DIR)) return [];
  const posts = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(load)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));
  return withTopicOpenings(posts, now());
});

/** One "now" per render, so a post can't be published in one list and scheduled in the next */
const now = cache(() => publishNow());

/** The published posts, newest first: what every page, sitemap and feed reads */
export const getAllPosts = cache((): BlogPost[] => loadAll().filter((p) => isPublished(p, now())));

/** Slugs of the public posts: a link to any other /blog/<slug> (scheduled, or not written yet) is held */
export const publicSlugs = cache((): ReadonlySet<string> => new Set(getAllPosts().map((p) => p.slug)));

/**
 * Every /blog/<slug> page copy may link: a post on disk (published or
 * scheduled), or a planned one with no file yet (a /blog/ route in
 * scripts/routes.json, as scripts/validate-posts.mjs accepts in a post's
 * body). Bundled with the server code, so it holds on Vercel too.
 */
const linkableSlugs = cache(
  (): ReadonlySet<string> =>
    new Set([
      ...loadAll().map((p) => p.slug),
      ...routes.flatMap((route) => {
        const slug = postSlugOf(route);
        return slug ? [slug] : [];
      }),
    ]),
);

/**
 * Whether `href` is one of our /blog/<slug> URLs whose post is not public
 * yet (scheduled, or not written yet). Page copy shows such a link as its
 * plain text until the post's day, as a post's body does: LinkedText,
 * CopyLink, and the case-study and brand-study link rows, which leave the
 * row out. A slug that is neither a post nor a planned one (a typo in the
 * copy) throws, so the build fails instead of the link silently never
 * appearing, as LinkedText fails when its linked words are missing.
 * Server components only.
 */
export function isHeldPost(href: string): boolean {
  const slug = postSlugOf(href);
  if (slug === undefined) return false;
  if (!linkableSlugs().has(slug)) {
    throw new Error(
      `page copy links ${href}, but "${slug}" is not a post in src/content/blog or a planned one in scripts/routes.json`,
    );
  }
  return !publicSlugs().has(slug);
}

/** A published post (a scheduled one is undefined until its time, so its route 404s) */
export const getPost = cache((slug: string): BlogPost | undefined =>
  getAllPosts().find((p) => p.slug === slug),
);

export function postsByCategory(category: string) {
  return getAllPosts().filter((p) => p.category === category);
}

export function relatedPosts(post: BlogPost, count = 3) {
  const score = (p: BlogPost) =>
    (p.category === post.category ? 3 : 0) +
    p.tags.filter((t) => post.tags.includes(t)).length +
    (p.services ?? []).filter((s) => (post.services ?? []).includes(s)).length;
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}

/**
 * Related reading for a service page, an industry page and the home page:
 * the hand-picked list in src/content/reading.ts. Its picks (the end state)
 * in their order, then its fallbacks, skipping every post that is not public
 * yet (isPublished, src/lib/publish.ts), up to as many posts as it has picks:
 * a scheduled pick takes its place on its day and the last fallback steps
 * out. Every slug, picks and fallbacks alike, must be a post in
 * src/content/blog or a planned one in scripts/routes.json (push 25: a list
 * may name a post before its file is written; it waits, as a scheduled one
 * does, and the SEO lint notes it), or the build fails. A page with no list gets the posts
 * whose frontmatter names it, the ones that name it first (their main
 * subject) ahead, then newest, then A to Z, up to `count`.
 */
function picked(list: ReadingList, where: string): BlogPost[] {
  const max = list.picks.length;
  const onDisk = new Map(loadAll().map((p) => [p.slug, p]));
  const shown: BlogPost[] = [];
  for (const slug of [...list.picks, ...(list.fallbacks ?? [])]) {
    const post = onDisk.get(slug);
    // a planned post with no file yet (a /blog/ route in scripts/routes.json) waits like a scheduled one
    if (!post && linkableSlugs().has(slug)) continue;
    if (!post)
      throw new Error(
        `src/content/reading.ts: ${where} lists "${slug}", which is not a post in src/content/blog or a planned one in scripts/routes.json`,
      );
    if (shown.length < max && isPublished(post, now()) && !shown.includes(post)) shown.push(post);
  }
  return shown;
}

function tagged(slug: string, of: (p: BlogPost) => readonly string[] | undefined, count: number) {
  return getAllPosts()
    .filter((p) => (of(p) ?? []).includes(slug))
    .map((p, i) => ({ p, i, rank: (of(p) ?? []).indexOf(slug) }))
    .sort((a, b) => a.rank - b.rank || a.i - b.i)
    .slice(0, count)
    .map(({ p }) => p);
}

export function postsForService(service: ServiceSlug, count = 3) {
  const list = reading.services[service];
  return list ? picked(list, `services["${service}"]`) : tagged(service, (p) => p.services, count);
}

export function postsForIndustry(industry: IndustrySlug, count = 3) {
  const list = reading.industries[industry];
  return list ? picked(list, `industries["${industry}"]`) : tagged(industry, (p) => p.industries, count);
}

/**
 * A buyer page's reading (push 23): its hand-picked list in
 * src/content/reading.ts `segments` ("education/study-abroad-consultancies"),
 * by the same rules as the others; a buyer page without one shows its
 * industry's list.
 */
export function postsForSegment(industry: IndustrySlug, segment: SegmentSlug, count = 3) {
  const key = `${industry}/${segment}` as const;
  const list = reading.segments[key];
  return list ? picked(list, `segments["${key}"]`) : postsForIndustry(industry, count);
}

/** The home page's "Field notes" (featured posts first, then newest, without a list) */
export function postsForHome(count = 3) {
  if (reading.home.picks.length) return picked(reading.home, "home");
  const all = getAllPosts();
  return [...all.filter((p) => p.featured), ...all.filter((p) => !p.featured)].slice(0, count);
}

/**
 * The newest public posts, for the home page's "Latest" row beside the
 * hand-picked "Field notes": latest go-live time first (`publishAt`, else
 * `date` at 09:00 IST), the blog index's own order (A to Z) within the same
 * time, skipping `exclude` (the picks already on the page). Published posts
 * only, as everywhere: a scheduled or held post never shows before its time.
 */
export function latestPosts(count = 3, exclude: readonly string[] = []) {
  return getAllPosts()
    .filter((p) => !exclude.includes(p.slug))
    .map((p, i) => ({ p, i, at: publishTime(p) }))
    .sort((a, b) => b.at - a.at || a.i - b.i)
    .slice(0, count)
    .map(({ p }) => p);
}
