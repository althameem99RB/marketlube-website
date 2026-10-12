/**
 * The article layout behind /blog/[slug] (≤ 8 sections):
 * masthead (trail, topic, H1, standfirst, byline, captioned cover) →
 * 68ch reading column with a sticky right-rail ToC on desktop (a
 * <details> ToC on phones) and a 2px topic-colour reading-progress rule →
 * related links, the ask, author note → three related posts → CTABand.
 * The post's topic colour rides down the page as --acc / --acc-text.
 * Schema: BlogPosting (author = the registry Person by @id, name, url and
 * jobTitle; image = the cover photos, the first also the WebPage's
 * primaryImageOfPage) + BreadcrumbList (+ FAQPage when the post has an FAQ
 * section with 2+ questions).
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import type { BlogPost } from "@/content/types";
import { ArticleHeader } from "@/components/blog/ArticleHeader";
import { ArticleBody } from "@/components/blog/ArticleBody";
import { ArticleFooter } from "@/components/blog/ArticleFooter";
import { ArticleToc } from "@/components/blog/ArticleToc";
import { MobileToc } from "@/components/blog/MobileToc";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { extractFaqs } from "@/components/blog/faq";
import { coverFor, coverPhotos } from "@/components/blog/covers/config";
import { authorOf, categoryHref, categoryName } from "@/components/blog/meta";
import { topicOf } from "@/components/blog/topics";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { PostGrid } from "@/app/blog/_components/PostGrid";
import { blogPostingJsonLd, breadcrumbJsonLd, faqJsonLd, SITE_URL } from "@/lib/seo";
import { xaleEntityOf } from "@/lib/xale-links";

export function ArticleView({ post, related }: { post: BlogPost; related: BlogPost[] }) {
  const path = `/blog/${post.slug}`;
  const category = categoryName(post.category);
  const topic = topicOf(post.category);
  const faqs = extractFaqs(post.content);
  // Xale's node on xale.in: `about` only when the title names Xale, else `mentions` (src/lib/xale-links.ts)
  const xale = xaleEntityOf(post);
  const toc = tocItems(post.headings);
  const tone = { "--acc": topic.accent, "--acc-text": topic.text } as CSSProperties;
  // the cover's photos (real work or captioned stock) for the markup; a cover of words only keeps the share card
  const photos = coverPhotos(coverFor(post.slug, post.category)).map((p) => `${SITE_URL}${p.src}`);

  return (
    <>
      <JsonLd
        data={[
          blogPostingJsonLd({
            headline: post.title,
            description: post.description,
            path,
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            // the real author: Person with the registry's @id (the layout's site graph declares it)
            author: (({ id, name, url, jobTitle }) => ({ id, name, url, jobTitle }))(authorOf(post.author)),
            // Google prefers a real picture to an image of text (SEO-V2 §5.2 #13): the cover photos where the
            // post has them; the text card stays the og:image either way (opengraph-image.tsx)
            image: photos.length ? photos : `${SITE_URL}${path}/opengraph-image`,
            primaryImage: photos[0],
            // Xale's own entity (xale.in declares it): a post whose title names Xale is about it; any other
            // post that is tagged "xale" or links xale.in only mentions it (it has a subject of its own). One
            // entity whose home is xale.in, so these posts send the search engines and AI answers to xale.in
            // for "Xale", never to a second Xale declared here.
            about: xale.about,
            mentions: xale.mentions,
          }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: category, path: categoryHref(post.category) },
            { name: post.title, path },
          ]),
          // a post's FAQ is informational by nature (PRACTICES §3), so every item counts
          ...(faqs.length >= 2 ? [faqJsonLd(faqs, { all: true })] : []),
        ]}
      />

      <ReadingProgress color={topic.accent} style={tone}>
        <article>
          <ArticleHeader post={post} />

          <div className="container-x mt-12 md:mt-20">
            <div className="grid gap-x-16 lg:grid-cols-[minmax(0,68ch)_minmax(0,15rem)] lg:justify-between">
              <div className="min-w-0">
                <MobileToc items={toc} className="mb-10 lg:hidden" />
                <ArticleBody source={post.content} />
                <ArticleFooter post={post} />
              </div>
              {toc.length > 0 && (
                <aside className="hidden lg:block">
                  {/* the list scrolls inside the rail (fading at the edge that has
                      more) and "Back to top" stays whole below it */}
                  <div className="sticky top-[calc(var(--nav-h)+2.5rem)] flex max-h-[calc(100svh-var(--nav-h)-5rem)] flex-col pb-6">
                    <ArticleToc items={railItems(toc)} className="min-h-0" />
                    <a
                      href="#main"
                      className="mt-6 inline-flex min-h-11 shrink-0 items-center gap-2 self-start pl-4 text-[0.8125rem] text-fg-3 transition-colors hover:text-fg"
                    >
                      <span aria-hidden>↑</span>
                      Back to top
                    </a>
                  </div>
                </aside>
              )}
            </div>
          </div>
        </article>
      </ReadingProgress>

      {related.length > 0 && (
        <section aria-labelledby="keep-reading" className="container-x section-y" style={tone}>
          <div className="mb-10 flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between md:mb-14">
            <h2 id="keep-reading" className="text-h3 text-fg">
              Keep reading
            </h2>
            <Link
              href={categoryHref(post.category)}
              className="group/c inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg-2 transition-colors hover:text-fg"
            >
              All {category} articles
              <span aria-hidden className="transition-transform duration-200 group-hover/c:translate-x-1">
                →
              </span>
            </Link>
          </div>
          <PostGrid posts={related} />
        </section>
      )}

      <CTABand
        eyebrow="Start a project"
        title="Want this working for your brand?"
        lead="Tell us what you're growing and where. A strategist replies within one working day, and after a short call your written plan (the channels, the budget and the first 90 days) follows within 48 hours."
      />
    </>
  );
}

/**
 * ToC entries: every H2 plus its H3s, except the question H3s under an
 * FAQ section (they'd double the rail's length). Hidden below 2 H2s.
 */
function tocItems(headings: BlogPost["headings"]) {
  let inFaq = false;
  const items = headings.filter((h) => {
    if (h.level === 2) inFaq = /\b(faqs?|frequently asked)\b/i.test(h.text);
    return h.level === 2 || !inFaq;
  });
  return items.filter((h) => h.level === 2).length >= 2 ? items : [];
}

/**
 * The desktop rail is a sticky column on short laptop screens (1366×768),
 * so past 10 entries it lists the H2s only; the phone ToC keeps the H3s.
 */
function railItems(items: ReturnType<typeof tocItems>) {
  return items.length > 10 ? items.filter((h) => h.level === 2) : items;
}
