/**
 * Related reading — compact editorial rows (cover thumb, category, title,
 * dek, read time; no line clamp on the title) so 1–4 posts sit comfortably beside the header instead
 * of a lonely card in a 3-column grid. The posts are hand-picked per industry (src/content/reading.ts).
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/content/types";
import { BlogCover } from "@/components/art/BlogCover";
import { SectionIntro, TextLink } from "@/app/industries/_components/SectionIntro";
import { Reveal } from "@/components/motion/Reveal";
import { blogCategories } from "@/content/site";

export function ReadingList({ title, posts }: { title: string; posts: BlogPost[] }) {
  if (!posts.length) return null;
  const category = (slug: string) => blogCategories.find((c) => c.slug === slug)?.name ?? slug;

  return (
    // template for the SEO lint's overlap check: post titles and descriptions, the same on every page that lists them
    <section data-lint-template="" className="container-x section-y border-t border-line">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionIntro label="Playbooks & guides" title={title} className="mb-4 md:mb-6" />
          <TextLink href="/blog">All articles</TextLink>
        </div>

        <Reveal as="ul" stagger={0.08} className="border-t border-line">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="group grid grid-cols-[96px_1fr] items-center gap-5 border-b border-line py-5 [outline-offset:-2px] sm:grid-cols-[176px_1fr_auto] sm:gap-7 md:py-6"
              >
                <div className="relative aspect-[16/11] overflow-hidden rounded-[6px]">
                  <div className="absolute inset-0 transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]">
                    <BlogCover cover={post.cover} title={post.title} />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-[0.8125rem] font-medium text-fg-3">
                    {category(post.category)}
                  </p>
                  <h3 className="mt-1.5 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em] text-fg sm:text-h4 sm:font-semibold">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg-2 max-sm:hidden">
                    {post.description}
                  </p>
                  <p className="mt-2 text-[0.8125rem] text-fg-3">{post.readingMinutes} min read</p>
                </div>
                <ArrowRight
                  aria-hidden
                  strokeWidth={1.75}
                  className="hidden size-5 shrink-0 text-fg-3 transition-[color,transform] duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1 group-hover:text-fg sm:block"
                />
              </Link>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
