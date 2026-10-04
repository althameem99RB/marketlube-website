/**
 * /blog/[slug] — one article, statically generated from
 * src/content/blog/*.md. Layout + schema live in _components/ArticleView.
 * Title: the raw post title (≤ 60), with " | Marketlube" only when it fits.
 *
 * Scheduled publishing (src/lib/publish.ts): the build generates the posts
 * already public. A scheduled post 404s (getPost knows only published
 * posts), and once its time passes it renders on its first request
 * (dynamicParams) and stays static. Hourly ISR keeps related posts and
 * in-body links in step with the schedule, with no deploy.
 */
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleView } from "@/app/blog/_components/ArticleView";
import { authorOf, categoryName } from "@/components/blog/meta";
import { site } from "@/content/site";
import { getAllPosts, getPost, relatedPosts } from "@/lib/blog";
import { buildMetadata, isoDate, SITE_URL } from "@/lib/seo";

export const dynamicParams = true;
// hourly, like every page that lists posts: a post goes public at 09:00 IST with no deploy
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const author = authorOf(post.author);
  // ≤ 60 chars in the SERP: keep " | Marketlube" only while it still fits
  const absolute = `${post.title} | ${site.name}`.length > 60;
  const meta = buildMetadata({
    title: post.title,
    absoluteTitle: absolute,
    description: post.description,
    path: `/blog/${post.slug}`,
    type: "article",
  });
  return {
    ...meta,
    // the real author and their page (/people/… or the founders block on /about)
    authors: [{ name: author.name, url: `${SITE_URL}${author.url}` }],
    openGraph: {
      ...meta.openGraph,
      type: "article",
      // with India's time zone, as in the BlogPosting markup
      publishedTime: isoDate(post.date),
      modifiedTime: isoDate(post.updated ?? post.date),
      section: categoryName(post.category),
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return <ArticleView post={post} related={relatedPosts(post, 3)} />;
}
