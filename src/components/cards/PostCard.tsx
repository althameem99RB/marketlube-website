/**
 * Blog post card (Server Component — hover is pure CSS).
 *   <PostCard post={post} variant? featured? headingAs? showDek? sizes? className? />
 * Editorial, not boxed: the cover sits on the page with a small radius,
 * the meta line carries the topic's colour square, and the title is plain
 * type. Hover = a 1.03 zoom on the cover and the title shifting to the
 * topic's tint (transform + colour only).
 *   "card"     — 3:2 cover, meta, title (never clamped), optional dek
 *   "large"    — the same, bigger title + dek (two-up rows)
 *   "wide"     — cover left, copy right (category leads)
 *   "row"      — list row: copy left, small cover right, hairline below
 *   "featured" — the cover story: big cover beside a display title
 * `featured` (boolean) is kept as an alias of variant="featured".
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import type { BlogPost } from "@/content/types";
import { BlogCover } from "@/components/art/BlogCover";
import { authorOf, categoryName, formatDate } from "@/components/blog/meta";
import { topicOf } from "@/components/blog/topics";
import { cn } from "@/lib/cn";

type Heading = "h2" | "h3" | "h4";
type Variant = "card" | "large" | "wide" | "row" | "featured";

export function PostCard({
  post,
  variant,
  featured,
  headingAs,
  showDek,
  sizes,
  className,
}: {
  post: BlogPost;
  variant?: Variant;
  /** Alias of variant="featured" */
  featured?: boolean;
  /** Card title level — h3 under a section H2 (default); h2 for the featured story */
  headingAs?: Heading;
  /** Show the description under the title (full text, never clamped) */
  showDek?: boolean;
  /** next/image sizes for the cover */
  sizes?: string;
  className?: string;
}) {
  const v = variant ?? (featured ? "featured" : "card");
  const H = headingAs ?? (v === "featured" ? "h2" : "h3");
  if (v === "featured") return <Featured post={post} Heading={H} className={className} />;
  if (v === "wide") return <Wide post={post} Heading={H} className={className} showDek={showDek ?? true} />;
  if (v === "row") return <Row post={post} Heading={H} className={className} showDek={showDek ?? true} />;
  return (
    <Card
      post={post}
      Heading={H}
      className={className}
      showDek={showDek ?? v === "large"}
      sizes={sizes}
      large={v === "large"}
    />
  );
}

/** Topic colour custom props for a card */
function tone(post: BlogPost): CSSProperties {
  const t = topicOf(post.category);
  return { "--acc": t.accent, "--acc-text": t.text } as CSSProperties;
}

/** Cover frame: rounded-media (the featured cover: rounded-panel), no border/shadow; `isolate` keeps the zoom clipped in Safari */
const frame = "relative isolate overflow-hidden rounded-media bg-[#12151c]";
const zoom =
  "absolute inset-0 transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover/post:scale-[1.03] motion-reduce:transition-none";
const titleHover = "transition-colors duration-150 group-hover/post:text-[var(--acc-text)]";

function Topic({ post, long }: { post: BlogPost; long?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 text-fg-2">
      <span aria-hidden className="size-2 shrink-0 rounded-[2px] bg-[var(--acc)]" />
      {long ? categoryName(post.category) : topicOf(post.category).short}
    </span>
  );
}

/**
 * Topic · date · read time. `compact` (narrow list rows) shows only the
 * topic on phones, so the line never wraps with a dangling dot.
 */
function Meta({
  post,
  className,
  long,
  compact,
}: {
  post: BlogPost;
  className?: string;
  long?: boolean;
  compact?: boolean;
}) {
  const hide = cn("contents", compact && "max-sm:hidden");
  return (
    <p className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-fg-3", className)}>
      <Topic post={post} long={long} />
      <span className={hide}>
        <span aria-hidden className="text-fg-4">
          ·
        </span>
        <time dateTime={post.date} className="whitespace-nowrap">
          {formatDate(post.date)}
        </time>
      </span>
      <span className={hide}>
        <span aria-hidden className="text-fg-4">
          ·
        </span>
        <span className="whitespace-nowrap">{post.readingMinutes} min read</span>
      </span>
    </p>
  );
}

function Card({
  post,
  Heading,
  showDek,
  sizes,
  large,
  className,
}: {
  post: BlogPost;
  Heading: Heading;
  showDek?: boolean;
  sizes?: string;
  large?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={tone(post)}
      className={cn("group/post flex h-full flex-col [outline-offset:6px]", className)}
    >
      <div className={cn(frame, "aspect-[3/2]")}>
        <div className={zoom}>
          <BlogCover
            slug={post.slug}
            category={post.category}
            sizes={
              sizes ??
              (large ? "(min-width: 640px) 46vw, 92vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw")
            }
          />
        </div>
      </div>
      <Meta post={post} className="mt-4" />
      <Heading
        className={cn(
          "mt-2.5 text-pretty font-semibold text-fg",
          large
            ? "max-w-[24ch] text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)] leading-[1.14] tracking-[-0.028em]"
            : "text-[1.1875rem] leading-[1.28] tracking-[-0.018em] md:text-[1.25rem]",
          titleHover,
        )}
      >
        {post.title}
      </Heading>
      {showDek && (
        <p className="mt-3 max-w-[56ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{post.description}</p>
      )}
    </Link>
  );
}

function Wide({
  post,
  Heading,
  showDek,
  className,
}: {
  post: BlogPost;
  Heading: Heading;
  showDek: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={tone(post)}
      className={cn(
        "group/post grid items-center gap-6 [outline-offset:6px] md:grid-cols-[1.2fr_1fr] md:gap-12 lg:gap-16",
        className,
      )}
    >
      <div className={cn(frame, "aspect-[3/2]")}>
        <div className={zoom}>
          <BlogCover slug={post.slug} category={post.category} sizes="(min-width: 768px) 54vw, 92vw" />
        </div>
      </div>
      <div>
        <Meta post={post} />
        <Heading
          className={cn(
            "mt-4 max-w-[22ch] text-balance text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-fg",
            titleHover,
          )}
        >
          {post.title}
        </Heading>
        {showDek && (
          <p className="mt-4 max-w-[52ch] text-pretty leading-relaxed text-fg-2 md:text-[1.0625rem]">
            {post.description}
          </p>
        )}
        <ReadLink className="mt-6" />
      </div>
    </Link>
  );
}

function Row({
  post,
  Heading,
  showDek,
  className,
}: {
  post: BlogPost;
  Heading: Heading;
  showDek: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={tone(post)}
      className={cn(
        "group/post grid grid-cols-[minmax(0,1fr)_7.5rem] items-start gap-5 border-b border-line py-6 [outline-offset:4px] sm:grid-cols-[minmax(0,1fr)_13rem] sm:gap-10 md:py-8 lg:grid-cols-[minmax(0,1fr)_16rem]",
        className,
      )}
    >
      <div className="min-w-0">
        <Meta post={post} compact />
        <Heading
          className={cn(
            "mt-2.5 max-w-[46ch] text-pretty text-[1.125rem] font-semibold leading-[1.25] tracking-[-0.018em] text-fg sm:text-[1.375rem]",
            titleHover,
          )}
        >
          {post.title}
        </Heading>
        {showDek && (
          <p className="mt-2.5 max-w-[62ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2 max-sm:hidden">
            {post.description}
          </p>
        )}
      </div>
      <div className={cn(frame, "aspect-[3/2]")}>
        <div className={zoom}>
          <BlogCover
            slug={post.slug}
            category={post.category}
            sizes="(min-width: 1024px) 256px, (min-width: 640px) 208px, 120px"
          />
        </div>
      </div>
    </Link>
  );
}

function Featured({ post, Heading, className }: { post: BlogPost; Heading: Heading; className?: string }) {
  const author = authorOf(post.author);
  const t = topicOf(post.category);
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={tone(post)}
      className={cn(
        "group/post grid gap-7 [outline-offset:8px] lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-14",
        className,
      )}
    >
      <div className={cn(frame, "aspect-[4/3] rounded-panel sm:aspect-[3/2]")}>
        <div className={zoom}>
          <BlogCover slug={post.slug} category={post.category} priority sizes="(min-width: 1024px) 60vw, 94vw" />
        </div>
      </div>
      <div className="lg:pb-1">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.8125rem] text-fg-3">
          <span className="font-medium uppercase tracking-[0.14em] text-fg">Featured</span>
          <span aria-hidden className="text-fg-4">
            /
          </span>
          <Topic post={post} long />
        </p>
        <Heading
          className={cn(
            "mt-5 max-w-[18ch] text-balance text-[clamp(2rem,1.3rem+2.2vw,3.25rem)] font-semibold leading-[1.04] tracking-[-0.038em] text-fg",
            titleHover,
          )}
        >
          {post.title}
        </Heading>
        <p className="mt-5 max-w-[48ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2">{post.description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-5 border-t border-line pt-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full text-[0.8125rem] font-semibold"
              style={{ background: t.accent, color: t.ink }}
            >
              {author.initials}
            </span>
            <span className="leading-tight">
              <span className="block text-[0.9375rem] font-medium text-fg">{author.name}</span>
              <span className="mt-1 block text-[0.8125rem] text-fg-3">
                <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.readingMinutes} min read
              </span>
            </span>
          </div>
          <ReadLink />
        </div>
      </div>
    </Link>
  );
}

/** "Read the guide →" — plain type, the arrow nudges on hover */
function ReadLink({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[0.9375rem] font-medium text-fg", className)}>
      <span className="underline decoration-[var(--acc)] decoration-2 underline-offset-[6px]">Read the guide</span>
      <span
        aria-hidden
        className="transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover/post:translate-x-1 motion-reduce:transition-none"
      >
        →
      </span>
    </span>
  );
}
