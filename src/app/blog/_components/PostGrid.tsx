/**
 * Post layouts for the blog.
 *   <PostGrid posts />  — plain 3-up grid (2-up tablet); phones: list rows
 *   <PostRows posts />  — hairline list rows at every width (1–2 posts)
 *   <PostFeed posts />  — the index's editorial rhythm: two large stories
 *                         side by side, then a 3-up grid of six, then the
 *                         rest as a hairline list with small covers.
 *                         Phones: the first story stays a card and every
 *                         other post is a list row.
 * Cards size to their content (titles are never clamped).
 *
 * Phone rows (mobile plan §6 "/blog"): below 640 px a "card"/"large"
 * PostCard is laid out as a compact list row — copy left, an 88 px cover
 * right, a hairline under it — by PHONE_ROW, a class set on the card's
 * link; the feed's variant="row" posts get the same compact size by
 * ROW_COMPACT, so every phone row matches. Same DOM and links at every width (SEO parity); from sm up
 * the classes do nothing, so tablet/desktop are unchanged. The dek and the
 * date · read-time are display:none on phones only (still in the HTML),
 * exactly as the row variant does.
 *
 * Phone fold (plan §3.3: an index list ≤ 2 screens): below md the feed
 * shows the lead card + 8 rows (FEED_SHOWN posts); the rest of the page's
 * posts sit in one "More articles" fold-out (native <details>, links still
 * in the HTML, pagination untouched). From md up the fold is always open
 * and its row is hidden — where ::details-content works; elsewhere it stays
 * a working fold-out rather than hiding posts.
 */
import type { BlogPost } from "@/content/types";
import { PostCard } from "@/components/cards/PostCard";
import { Rise } from "@/components/blog/Rise";
import { Disclosure } from "@/components/ui/Disclosure";
import { cn } from "@/lib/cn";

/** Posts shown above the phone fold: the lead card + 8 rows */
const FEED_SHOWN = 9;

type H = "h2" | "h3";

/** Card link children: 1 cover div · 2 meta p · 3 heading · 4 dek p (optional) */
const PHONE_ROW = cn(
  "max-sm:grid max-sm:grid-cols-[minmax(0,1fr)_5.5rem] max-sm:items-start max-sm:gap-x-4 max-sm:border-b max-sm:border-line max-sm:py-4",
  // cover → right column, small radius
  "max-sm:[&>div:first-child]:col-start-2 max-sm:[&>div:first-child]:row-span-2 max-sm:[&>div:first-child]:row-start-1 max-sm:[&>div:first-child]:rounded-[6px]",
  // meta → topic only (date · read time hidden, as in the row variant)
  "max-sm:[&>p:nth-child(2)]:col-start-1 max-sm:[&>p:nth-child(2)]:row-start-1 max-sm:[&>p:nth-child(2)]:mt-0 max-sm:[&>p:nth-child(2)>.contents]:hidden",
  // title → 17 px under the meta
  "max-sm:[&>:is(h2,h3)]:col-start-1 max-sm:[&>:is(h2,h3)]:row-start-2 max-sm:[&>:is(h2,h3)]:mt-1.5 max-sm:[&>:is(h2,h3)]:text-[1.0625rem] max-sm:[&>:is(h2,h3)]:leading-[1.25] max-sm:[&>:is(h2,h3)]:tracking-[-0.016em]",
  // dek → hidden on phones (the row variant does the same)
  "max-sm:[&>p:nth-child(4)]:hidden",
);

/** PostCard variant="row" at the same compact phone size (link > copy div + cover div) */
const ROW_COMPACT = cn(
  "max-sm:grid-cols-[minmax(0,1fr)_5.5rem] max-sm:gap-4 max-sm:py-4",
  "max-sm:[&>div:last-child]:rounded-[6px]",
  "max-sm:[&_:is(h2,h3)]:mt-1.5 max-sm:[&_:is(h2,h3)]:text-[1.0625rem] max-sm:[&_:is(h2,h3)]:tracking-[-0.016em]",
);

/** next/image sizes for a card that is an 88 px row cover on phones */
const CARD_SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 88px";
const LARGE_SIZES = "(min-width: 640px) 46vw, 88px";

export function PostGrid({ posts, headingAs = "h3", className }: { posts: BlogPost[]; headingAs?: H; className?: string }) {
  if (!posts.length) return null;
  return (
    <Rise
      as="ul"
      className={cn("grid gap-x-6 gap-y-12 max-sm:gap-y-0 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16", className)}
    >
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard post={post} headingAs={headingAs} className={PHONE_ROW} sizes={CARD_SIZES} />
        </li>
      ))}
    </Rise>
  );
}

/**
 * One or two posts as hairline list rows (a category whose lead leaves only
 * one or two: in the 3-up grid they left a row one or two thirds empty).
 * Phones get the same compact row as every other list.
 */
export function PostRows({ posts, headingAs = "h3", className }: { posts: BlogPost[]; headingAs?: H; className?: string }) {
  if (!posts.length) return null;
  return (
    <Rise as="ul" className={cn("border-t border-line max-sm:border-t-0", className)}>
      {posts.map((post) => (
        <li key={post.slug}>
          <PostCard post={post} variant="row" headingAs={headingAs} className={ROW_COMPACT} />
        </li>
      ))}
    </Rise>
  );
}

export function PostFeed({ posts, headingAs = "h3", className }: { posts: BlogPost[]; headingAs?: H; className?: string }) {
  if (!posts.length) return null;
  const lead = posts.slice(0, 2);
  const grid = posts.slice(2, 8);
  const list = posts.slice(8, FEED_SHOWN);
  const folded = posts.slice(Math.max(8, FEED_SHOWN));
  const rows = (items: BlogPost[]) =>
    items.map((post) => (
      <li key={post.slug}>
        <PostCard post={post} variant="row" headingAs={headingAs} className={ROW_COMPACT} />
      </li>
    ));
  return (
    <div className={cn("space-y-16 max-sm:space-y-0 md:space-y-24", className)}>
      <Rise as="ul" className="grid gap-x-8 gap-y-12 max-sm:gap-y-0 sm:grid-cols-2 lg:gap-x-10">
        {lead.map((post, i) => (
          <li key={post.slug} className={cn(i === 0 && "max-sm:border-b max-sm:border-line max-sm:pb-7")}>
            <PostCard
              post={post}
              variant="large"
              headingAs={headingAs}
              className={i === 0 ? undefined : PHONE_ROW}
              sizes={i === 0 ? undefined : LARGE_SIZES}
            />
          </li>
        ))}
      </Rise>
      {grid.length > 0 && <PostGrid posts={grid} headingAs={headingAs} />}
      {list.length + folded.length > 0 && (
        <div className="border-t border-line max-sm:border-t-0">
          {list.length > 0 && <Rise as="ul">{rows(list)}</Rise>}
          {folded.length > 0 && (
            <Disclosure
              summary={
                <>
                  More articles <span className="tnum ml-1 font-normal text-fg-3">{folded.length}</span>
                </>
              }
              openFrom="md"
              className="border-b-0"
              summaryClassName="border-b border-line supports-[selector(::details-content)]:md:hidden"
              contentClassName="pb-0"
            >
              <Rise as="ul">{rows(folded)}</Rise>
            </Disclosure>
          )}
        </div>
      )}
    </div>
  );
}
