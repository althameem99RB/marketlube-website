/**
 * /blog/page/[n] — later pages of the blog index. Page 1 lives at /blog, so
 * only n = 2..total are generated (SEO-BUILD-BRIEF A14): /blog/page/1 is
 * never a static page. The permanent /blog/page/1 → /blog redirect lives in
 * next.config (A14b); the guard below stays as a second line of defence.
 * Unknown pages 404. Each page carries its own self-referencing canonical
 * and a unique title and description.
 * Scheduled publishing (src/lib/publish.ts): revalidated hourly, and a page
 * the build did not have (the blog grew past it since) renders on its
 * first request (dynamicParams) once the posts reach it.
 */
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { BlogIndex, BLOG_TITLE, blogPages } from "@/app/blog/_components/BlogIndex";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = true;
// hourly: scheduled posts go public at 09:00 IST with no deploy (src/lib/publish.ts)
export const revalidate = 3600;

export function generateStaticParams() {
  const { total } = blogPages();
  // n = 2..total (page 1 is /blog itself)
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({ n: String(i + 2) }));
}

function parse(n: string) {
  const page = Number(n);
  return Number.isInteger(page) && page >= 1 && String(page) === n ? page : null;
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const page = parse((await params).n);
  if (!page) return {};
  const title = `${BLOG_TITLE} (Page ${page})`;
  return buildMetadata({
    title,
    absoluteTitle: title.length > 47,
    description: `Page ${page} of Marketlube's marketing insights: price guides, ad strategy, SEO, CRMs and websites for growing brands across Kerala, India and the GCC.`,
    path: `/blog/page/${page}`,
  });
}

export default async function BlogPaged({ params }: { params: Promise<{ n: string }> }) {
  const page = parse((await params).n);
  if (page === 1) permanentRedirect("/blog");
  if (!page || page > blogPages().total) notFound();
  return <BlogIndex page={page} />;
}
