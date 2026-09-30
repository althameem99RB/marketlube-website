/**
 * Article masthead, editorial and left-aligned: a quiet trail (Home /
 * Blog / Category), the topic (colour square + name), the LCP-safe CSS
 * word-rise H1, the standfirst, and a byline row on a hairline with
 * published/updated dates and read time. The byline is the post's real
 * author from the site.ts registry (SEO-PRACTICES §4): initials monogram
 * (no placeholder photo), the name linking to their page (rel="author":
 * /people/… or the founders block on /about) and the job title under it.
 * Under the row, the provenance line every post carries — "Drafted with AI
 * tools; researched, edited and approved by {name}." — linking to the
 * editorial policy that explains it. Then the cover as a captioned
 * figure — real Marketlube work is labelled as such, stock photos are
 * credited to their Unsplash photographer. No background glows.
 * BreadcrumbList JSON-LD is rendered by the page (same trail).
 */
import Link from "next/link";
import type { BlogPost } from "@/content/types";
import { HeroTitle } from "@/components/motion/HeroTitle";
import { BlogCover } from "@/components/art/BlogCover";
import { coverCaption, coverFor } from "@/components/blog/covers/config";
import {
  EDITORIAL_POLICY_PATH,
  authorOf,
  categoryHref,
  categoryName,
  formatDate,
  provenanceLine,
} from "@/components/blog/meta";
import { topicOf } from "@/components/blog/topics";

export function ArticleHeader({ post }: { post: BlogPost }) {
  const author = authorOf(post.author);
  const topic = topicOf(post.category);
  const category = categoryName(post.category);
  const updated = post.updated && post.updated !== post.date ? post.updated : undefined;
  const caption = coverCaption(coverFor(post.slug, post.category));
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: category, href: categoryHref(post.category) },
  ];

  return (
    <header className="container-x pt-[calc(var(--nav-h)+2rem)] md:pt-[calc(var(--nav-h)+3rem)]">
      <nav aria-label="Breadcrumb" className="hero-fade mb-8 text-[0.8125rem] text-fg-3 md:mb-12" style={{ ["--d" as string]: "0s" }}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {crumbs.map((c, i) => (
            <li key={c.href} className="flex items-center gap-2">
              <Link href={c.href} className="-mx-2 -my-3 inline-flex min-h-11 items-center px-2 transition-colors duration-200 hover:text-fg">
                {c.name}
              </Link>
              {i < crumbs.length - 1 && (
                <span aria-hidden className="text-fg-4">
                  /
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <Link
        href={categoryHref(post.category)}
        className="hero-fade inline-flex min-h-8 items-center gap-2.5 text-[0.875rem] font-medium text-fg-2 transition-colors duration-200 hover:text-fg pointer-coarse:min-h-11"
        style={{ ["--d" as string]: "0.05s" }}
      >
        <span aria-hidden className="size-2.5 rounded-[2px]" style={{ background: topic.accent }} />
        {category}
      </Link>
      <HeroTitle
        lines={[post.title]}
        className="mt-5 max-w-[21ch] text-balance text-[clamp(2.25rem,1.25rem+3.8vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.042em] text-fg"
      />
      <p className="hero-fade mt-6 max-w-[58ch] text-pretty text-lead text-fg-2 md:mt-8" style={{ ["--d" as string]: "0.3s" }}>
        {post.description}
      </p>

      <div
        className="hero-fade mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-line pt-6 md:mt-12"
        style={{ ["--d" as string]: "0.4s" }}
      >
        <Link href={author.url} rel="author" className="group/au flex min-h-11 items-center gap-3">
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-full text-[0.8125rem] font-semibold"
            style={{ background: topic.accent, color: topic.ink }}
          >
            {author.initials}
          </span>
          <span className="leading-tight">
            <span className="block text-[0.9375rem] font-medium text-fg underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 group-hover/au:decoration-fg">
              {author.name}
            </span>
            <span className="mt-0.5 block text-[0.8125rem] text-fg-3">{author.jobTitle}</span>
          </span>
        </Link>
        <dl className="flex flex-wrap gap-x-8 gap-y-3 text-[0.875rem]">
          <div>
            <dt className="text-[0.75rem] text-fg-3">Published</dt>
            <dd className="mt-0.5 text-fg">
              <time dateTime={post.date}>{formatDate(post.date, true)}</time>
            </dd>
          </div>
          {updated && (
            <div>
              <dt className="text-[0.75rem] text-fg-3">Updated</dt>
              <dd className="mt-0.5 text-fg">
                <time dateTime={updated}>{formatDate(updated, true)}</time>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-[0.75rem] text-fg-3">Reading time</dt>
            <dd className="mt-0.5 whitespace-nowrap text-fg">
              {post.readingMinutes} {post.readingMinutes === 1 ? "minute" : "minutes"}
            </dd>
          </div>
        </dl>
      </div>

      {/* provenance (SEO-PRACTICES §4) — on every post, explained by the editorial policy */}
      <p
        className="hero-fade mt-5 max-w-[100ch] text-pretty text-[0.8125rem] leading-relaxed text-fg-3"
        style={{ ["--d" as string]: "0.45s" }}
      >
        {provenanceLine(author.name)}{" "}
        <Link
          href={EDITORIAL_POLICY_PATH}
          className="whitespace-nowrap text-fg-2 underline decoration-line-3 underline-offset-4 transition-colors duration-150 hover:text-fg hover:decoration-fg"
        >
          Our editorial policy
        </Link>
      </p>

      {/* no entrance on the figure: the cover can be the LCP element */}
      <figure className="mt-10 md:mt-14">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-[#12151c] sm:aspect-[16/9] lg:aspect-[21/9]">
          <BlogCover slug={post.slug} category={post.category} hero priority decorative={false} sizes="(min-width: 1440px) 1360px, 96vw" />
        </div>
        {caption && <figcaption className="mt-3 text-[0.8125rem] leading-snug text-fg-3">{caption}</figcaption>}
      </figure>
    </header>
  );
}
