/**
 * The blog index, shared by /blog (page 1) and /blog/page/[n] — laid out
 * like a magazine front: nameplate → the featured story (big cover beside
 * a display title) → topic tabs → the feed (two large stories, a 3-up
 * grid, then a hairline list) → pagination → CTA. Later pages drop the
 * featured story. The featured post (frontmatter `featured`, else the
 * newest) is pulled out of the paginated list so it never repeats.
 * Schema: CollectionPage + ItemList (+ BreadcrumbList via the crumbs).
 */
import { CTABand } from "@/components/sections/CTABand";
import { PostCard } from "@/components/cards/PostCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { BlogHero } from "@/app/blog/_components/BlogHero";
import { CategoryChips } from "@/app/blog/_components/CategoryChips";
import { Pagination, pageHref } from "@/app/blog/_components/Pagination";
import { PostFeed } from "@/app/blog/_components/PostGrid";
import { PAGE_SIZE } from "@/components/blog/meta";
import { blogCategories } from "@/content/site";
import { getAllPosts } from "@/lib/blog";
import { collectionPageJsonLd } from "@/lib/seo";

export const BLOG_TITLE = "Marketing Insights for India & Gulf Brands";
export const BLOG_DESCRIPTION =
  "Marketing insights for Kerala, India and GCC brands: price guides, Meta and Google ads, SEO, CRMs and websites. Practical playbooks from Marketlube.";

/** Featured post + the paginated remainder */
export function blogPages() {
  const all = getAllPosts();
  const featured = all.find((p) => p.featured) ?? all[0];
  const rest = all.filter((p) => p !== featured);
  return { all, featured, rest, total: Math.max(1, Math.ceil(rest.length / PAGE_SIZE)) };
}

export function BlogIndex({ page }: { page: number }) {
  const { all, featured, rest, total } = blogPages();
  const posts = rest.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const first = page === 1;
  const path = pageHref(page);
  const topics = blogCategories.filter((c) => all.some((p) => p.category === c.slug)).length;
  const latest = all[0]?.date;

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: first ? "Marketlube blog" : `Marketlube blog, page ${page}`,
          description: BLOG_DESCRIPTION,
          path,
          items: [...(first && featured ? [featured] : []), ...posts].map((p) => ({
            name: p.title,
            path: `/blog/${p.slug}`,
          })),
        })}
      />

      <BlogHero page={page} total={total} path={path} stats={{ articles: all.length, topics, latest }} />

      {first && featured && (
        <section aria-label="Featured article" className="container-x pt-10 md:pt-14">
          <PostCard post={featured} featured />
        </section>
      )}

      <section aria-labelledby="latest-articles" className="container-x pb-[var(--space-section)] pt-14 sm:pt-20 md:pt-28">
        <div className="mb-8 sm:mb-10 md:mb-14">
          <h2 id="latest-articles" className="mb-4 text-h3 text-fg md:mb-5">
            {first ? "Latest" : "More articles"}
          </h2>
          <CategoryChips />
        </div>

        {posts.length > 0 ? (
          <PostFeed posts={posts} />
        ) : (
          <p className="max-w-[52ch] text-lead text-fg-2">
            More guides are on the way, covering pricing, CRM playbooks and Gulf launch plans. Browse a topic above in the meantime.
          </p>
        )}

        <Pagination page={page} total={total} className="mt-10 sm:mt-16 md:mt-20" />
      </section>

      <CTABand
        eyebrow="Put it to work"
        title="Rather we just do it for you?"
        lead="Tell us what you're trying to grow. A strategist replies within one working day, and after a short call your written plan (the channels, the budget and the first 90 days) follows within 48 hours."
      />
    </>
  );
}
