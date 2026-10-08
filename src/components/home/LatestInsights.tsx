/**
 * Latest insights — an editorial spread, not a card grid. The first of the
 * home page's hand-picked posts (src/content/reading.ts; every post shares
 * one date, so "newest" picked A to Z) runs big on the left; the heading,
 * the next two posts (hairline rows with small covers) and the "All
 * insights" link stack on the right.
 * Covers come from <BlogCover>: flat signal-colour word tiles against
 * real work or natural placeholder photography — no rendered art.
 * Each topic shows in its own colour as plain text. Hovers: cover zoom
 * 1.03 and a title colour shift, both settling in ~200 ms.
 * 1–2 posts collapse cleanly; an empty blog renders nothing.
 * Phones (< sm, mobile plan §6 home row 10): the heading, then all three
 * posts as list rows with 72 px square covers — the lead post keeps its
 * description; nothing is hidden.
 * Under the picks, a compact "Latest" row (Cowork check-up 2, 8 Oct 2026):
 * the three newest public posts the picks don't already show (latestPosts,
 * src/lib/blog.ts), so the most-crawled page links each new post on its day
 * (the page revalidates hourly, and the publish tick refreshes it). Text
 * links only, no covers: topic and date, then the title; three columns from
 * sm, a swipe rail on phones (the home's 14.5-screen budget at 390 px has
 * no room for three more rows). Server-rendered like the rest, so nothing
 * shifts. Scheduled and held posts are never public, so never here.
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { BlogCover } from "@/components/art/BlogCover";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { formatDate } from "@/components/blog/meta";
import { topicOf } from "@/components/blog/topics";
import { latestPosts, postsForHome } from "@/lib/blog";
import type { BlogPost } from "@/content/types";

const tone = (post: BlogPost) => ({ "--t": topicOf(post.category).text }) as CSSProperties;

const zoom =
  "absolute inset-0 transition-transform duration-[220ms] ease-[var(--ease-out-quint)] group-hover/post:scale-[1.03]";
const titleHover = "transition-colors duration-150 group-hover/post:text-[var(--t)]";

/**
 * Topic in its own colour, then the date (+ read time on the lead post).
 * Two flex pieces, so a narrow column wraps between them — never mid-date,
 * never leaving a stray separator at a line end.
 */
function Kicker({ post, readTime = true }: { post: BlogPost; readTime?: boolean }) {
  return (
    <p className="flex flex-wrap items-baseline gap-x-3 text-[0.8125rem] leading-snug text-fg-3">
      <span className="font-medium text-[var(--t)]">{topicOf(post.category).short}</span>
      <span className="whitespace-nowrap">
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {readTime && (
          <>
            <span aria-hidden className="mx-2 text-fg-4">
              ·
            </span>
            {`${post.readingMinutes} min read`}
          </>
        )}
      </span>
    </p>
  );
}

function LeadPost({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={tone(post)}
      className="group/post grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-4 [outline-offset:6px] sm:block"
    >
      <div className="relative aspect-square overflow-hidden rounded-[6px] bg-surface-1 sm:aspect-[16/10] sm:rounded-[8px]">
        <div className={zoom}>
          <BlogCover
            slug={post.slug}
            sizes="(min-width: 1360px) 760px, (min-width: 1024px) 56vw, (min-width: 640px) 100vw, 72px"
          />
        </div>
      </div>
      <div className="min-w-0 sm:mt-5 md:mt-6">
        <Kicker post={post} />
        <h3
          className={`mt-2 max-w-[24ch] text-[1.0625rem] font-semibold leading-[1.3] tracking-[-0.015em] text-fg sm:mt-3 sm:text-[clamp(1.5rem,1.15rem+1.25vw,2.375rem)] sm:leading-[1.1] sm:tracking-[-0.03em] ${titleHover}`}
        >
          {post.title}
        </h3>
        <p className="mt-2 max-w-[58ch] text-[0.9375rem] leading-relaxed text-fg-2 sm:mt-3 sm:text-base">
          {post.description}
        </p>
      </div>
    </Link>
  );
}

function RowPost({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={tone(post)}
      className="group/post grid grid-cols-[4.5rem_minmax(0,1fr)] items-start gap-4 [outline-offset:6px] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] sm:gap-5"
    >
      {/* phones: a 72 px square thumb (list row, mobile plan §6); sm+: 4:3 */}
      <div className="relative aspect-square overflow-hidden rounded-[6px] bg-surface-1 sm:aspect-[4/3]">
        <div className={zoom}>
          <BlogCover slug={post.slug} sizes="(min-width: 1024px) 200px, (min-width: 640px) 38vw, 72px" />
        </div>
      </div>
      <div className="min-w-0">
        <Kicker post={post} readTime={false} />
        <h3
          className={`mt-2 text-[1.0625rem] font-semibold leading-[1.3] tracking-[-0.015em] text-fg sm:text-[1.1875rem] ${titleHover}`}
        >
          {post.title}
        </h3>
      </div>
    </Link>
  );
}

/** A "Latest" entry: topic and date, then the title, as one text link */
function LatestPost({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} style={tone(post)} className="group/post block [outline-offset:4px]">
      <Kicker post={post} readTime={false} />
      <span
        className={`mt-1 block text-[0.9375rem] font-medium leading-[1.35] tracking-[-0.01em] text-fg sm:mt-1.5 sm:text-base ${titleHover}`}
      >
        {post.title}
      </span>
    </Link>
  );
}

export function LatestInsights() {
  const posts = postsForHome(3);
  if (!posts.length) return null;
  const [lead, ...rest] = posts;
  const latest = latestPosts(3, posts.map((p) => p.slug));

  return (
    <section aria-label="Latest insights" className="bg-bg">
      <div className="container-x section-y grid sm:gap-10 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-10">
        {/* Heading — first in the DOM (phones read it first), top of the right column on desktop */}
        <div className="max-sm:mb-6 lg:col-span-5 lg:col-start-8 lg:row-start-1">
          <SplitHeading className="max-w-[14ch] text-h2 text-fg">Field notes. No fluff.</SplitHeading>
          <p className="mt-4 max-w-[44ch] leading-relaxed text-fg-2">
            Playbooks on ads, SEO, CRMs and brand-building for Kerala and Gulf markets, written by the people
            running the campaigns.
          </p>
        </div>

        <Reveal className="max-sm:border-t max-sm:border-line max-sm:py-4 lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <LeadPost post={lead} />
        </Reveal>

        <div className="lg:col-span-5 lg:col-start-8 lg:row-start-2">
          {rest.length > 0 && (
            <Reveal stagger={0.08} as="ul" className="border-t border-line">
              {rest.map((p) => (
                <li key={p.slug} className="border-b border-line py-4 sm:py-6">
                  <RowPost post={p} />
                </li>
              ))}
            </Reveal>
          )}
          <Link
            href="/blog"
            className="group mt-2 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] sm:mt-4 font-medium text-fg transition-colors duration-150 hover:text-[#c6f432]"
          >
            All insights
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* The newest posts, under the picks: a hairline row like "Where we work" (label left from lg).
            Phones: a swipe rail (one post and a peek of the next), so the row costs one line of posts,
            not three, and the home stays inside its 14.5-screen budget at 390 px (tight phone spacing: 24 px trimmed, 8 Oct) */}
        {latest.length > 0 && (
          <div className="mt-2 border-t border-line pt-2 sm:mt-0 sm:pt-4 md:pt-5 lg:col-span-12 lg:row-start-3 lg:grid lg:grid-cols-12 lg:gap-x-12">
            <h3 className="text-[0.875rem] font-medium text-fg-3 lg:col-span-2">Latest</h3>
            <SwipeRail
              label="Latest posts"
              grid={{ from: "sm", cols: 3 }}
              arrows={false}
              className="mt-1 sm:mt-4 lg:col-span-10 lg:mt-0"
              listClassName="sm:gap-x-8 lg:gap-x-12"
              controlsClassName="mt-2"
            >
              {latest.map((p) => (
                <LatestPost key={p.slug} post={p} />
              ))}
            </SwipeRail>
          </div>
        )}
      </div>
    </section>
  );
}
