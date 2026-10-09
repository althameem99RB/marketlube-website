/**
 * /blog/category/[slug] — one blog topic (seo-architecture §3.1, §5.3):
 * a solid topic-colour masthead (H1 = category name + keyword kicker; on
 * desktop also the intro's first paragraph and the pillar page(s) this
 * category links up to, which sit under the block on phones) →
 * topic tabs → the lead post wide, the rest in a 3-up grid (one or two:
 * hairline rows, so no row is left two-thirds empty) → the rest of the
 * 150–250 word intro ("About these guides") → CTA. Proof before prose: the
 * articles start within two phone screens and on a laptop's first screen,
 * and every word of the intro stays visible in the HTML. Empty categories
 * render a short note and stay out of the index (noindex).
 * Revalidated hourly: a scheduled post joins its topic on its day, and a
 * topic's first post makes it indexable (src/lib/publish.ts).
 * Schema: CollectionPage + ItemList + BreadcrumbList (via the crumbs).
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CTABand } from "@/components/sections/CTABand";
import { HeroTitle } from "@/components/motion/HeroTitle";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostCard } from "@/components/cards/PostCard";
import { CategoryChips } from "@/app/blog/_components/CategoryChips";
import { Crumbs } from "@/app/blog/_components/Crumbs";
import { PostGrid, PostRows } from "@/app/blog/_components/PostGrid";
import { categoryIntro, categoryMeta, categoryPillars } from "@/app/blog/_components/category-meta";
import { categoryHref } from "@/components/blog/meta";
import { topicOf } from "@/components/blog/topics";
import { blogCategories } from "@/content/site";
import type { BlogCategory } from "@/content/types";
import { postsByCategory } from "@/lib/blog";
import { buildMetadata, collectionPageJsonLd } from "@/lib/seo";
import { cn } from "@/lib/cn";

// true, not false: the publish tick revalidates this page (revalidatePath), and a self-hosted server
// answers 404 for a revalidated path of a dynamicParams = false route (NoFallbackError). Unknown slugs
// still 404 through notFound() below.
export const dynamicParams = true;
// hourly: scheduled posts go public at 09:00 IST with no deploy (src/lib/publish.ts)
export const revalidate = 3600;

export function generateStaticParams() {
  return blogCategories.map((c) => ({ slug: c.slug }));
}

type Props = { params: Promise<{ slug: string }> };

const findCategory = (slug: string) => blogCategories.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = findCategory((await params).slug);
  if (!category) return {};
  const title = `${category.name} Guides & Insights`;
  return buildMetadata({
    title,
    absoluteTitle: title.length > 47,
    description: categoryMeta[category.slug].description,
    path: categoryHref(category.slug),
    noindex: postsByCategory(category.slug).length === 0,
  });
}

export default async function BlogCategoryPage({ params }: Props) {
  const category = findCategory((await params).slug);
  if (!category) notFound();

  const slug = category.slug as BlogCategory;
  const posts = postsByCategory(slug);
  const intro = categoryIntro(slug);
  const pillars = categoryPillars(slug);
  const path = categoryHref(slug);

  const topic = topicOf(slug);
  const [lead, ...others] = posts;
  // the intro's first paragraph opens the page; the rest follows the articles
  const [opening, ...more] = intro;
  // list rows already end on a hairline, so the intro's rest needs no second rule after them
  const afterRows = others.length > 0 && others.length <= 2;

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: `${category.name} · Marketlube blog`,
          description: categoryMeta[slug].description,
          path,
          items: posts.map((p) => ({ name: p.title, path: `/blog/${p.slug}` })),
        })}
      />

      <section className="container-x pt-[calc(var(--nav-h)+2rem)] md:pt-[calc(var(--nav-h)+3rem)]">
        <Crumbs
          items={[
            { name: "Blog", path: "/blog" },
            { name: category.name, path },
          ]}
          className="hero-fade mb-8 md:mb-12"
        />

        {/* The topic's colour as one flat block. Desktop: title + intro side by
            side inside it. Below lg only the title sits on the colour, so
            phones get a compact block and the intro reads as page text. */}
        <div
          className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-x-16 lg:rounded-[12px] lg:bg-[var(--acc)] lg:px-14 lg:pb-14 lg:pt-12 lg:text-[var(--ink)]"
          style={{ "--acc": topic.accent, "--ink": topic.ink } as CSSProperties}
        >
          <div className="flex flex-col rounded-[12px] bg-[var(--acc)] px-6 pb-9 pt-8 text-[var(--ink)] md:px-12 md:pb-12 md:pt-10 lg:rounded-none lg:bg-transparent lg:p-0">
            <p className="text-[0.8125rem] font-medium">
              Blog · {posts.length} {posts.length === 1 ? "article" : "articles"}
            </p>
            <h1 className="mt-10 md:mt-14 lg:mt-auto lg:pt-16">
              <HeroTitle as="span" lines={[category.name]} className="block max-w-[14ch] text-display-l" />
              <span
                className="hero-fade mt-5 block max-w-[30ch] text-balance text-h4 font-medium md:text-h3 md:font-medium"
                style={{ ["--d" as string]: "0.25s" }}
              >
                {" "}
                {categoryMeta[slug].kicker}
              </span>
            </h1>
          </div>
          <div className="hero-fade mt-8 space-y-4 md:mt-10 lg:mt-0 lg:self-end lg:pb-1" style={{ ["--d" as string]: "0.35s" }}>
            {opening && (
              <p className="max-w-[62ch] text-pretty text-[1rem] leading-relaxed text-fg-2 lg:max-w-[52ch] lg:text-[var(--ink)] lg:opacity-80">
                {opening}
              </p>
            )}
            {pillars.length > 0 && (
              <ul className="flex flex-wrap gap-x-6 gap-y-1 pt-2">
                {pillars.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group/l inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-fg lg:text-[var(--ink)]"
                    >
                      <span className="underline decoration-[var(--acc)] underline-offset-[5px] transition-[text-decoration-color] duration-150 group-hover/l:decoration-current lg:decoration-current/35 lg:group-hover/l:decoration-current">
                        {l.name}
                      </span>
                      <span aria-hidden className="transition-transform duration-200 group-hover/l:translate-x-1">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section aria-label={`${category.name} articles`} className="container-x pb-[var(--space-section)] pt-14 md:pt-20">
        <CategoryChips active={slug} className="mb-10 md:mb-14" />

        {lead ? (
          <div className="space-y-16 md:space-y-24">
            <PostCard post={lead} variant="wide" headingAs="h2" />
            {others.length > 2 ? (
              <PostGrid posts={others} headingAs="h2" />
            ) : (
              <PostRows posts={others} headingAs="h2" />
            )}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-5 border-y border-line py-10 md:py-14">
            <p className="max-w-[48ch] text-lead text-fg-2">
              {/* capitalised words in lower case, acronyms kept ("software, ERP and apps", not "software, erp and apps") */}
              {`The first ${category.name.replace(/\b[A-Z][a-z]+\b/g, (w) => w.toLowerCase())} guides are being written. Meanwhile, the latest articles are on the blog home.`}
            </p>
            <Link href="/blog" className="group/a inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg">
              <span className="underline decoration-line-3 underline-offset-[6px] group-hover/a:decoration-fg">All articles</span>
              <span aria-hidden className="transition-transform duration-200 group-hover/a:translate-x-1">
                →
              </span>
            </Link>
          </div>
        )}

        {more.length > 0 && (
          <div
            className={cn(
              "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)] lg:gap-x-16",
              afterRows ? "mt-10 md:mt-14" : "mt-16 border-t border-line pt-8 md:mt-24 md:pt-10",
            )}
          >
            <h2 className="text-[0.8125rem] font-medium text-fg-3">About these guides</h2>
            <div className="mt-4 space-y-4 lg:mt-0">
              {more.map((p, i) => (
                <p key={i} className="max-w-[62ch] text-pretty text-[1rem] leading-relaxed text-fg-2">
                  {p}
                </p>
              ))}
            </div>
          </div>
        )}
      </section>

      <CTABand
        eyebrow="Put it to work"
        title="Rather we just do it for you?"
        lead="Tell us what you're trying to grow. A strategist replies within one working day, and after a short call your written plan (the channels, the budget and the first 90 days) follows within 48 hours."
      />
    </>
  );
}
