/**
 * /blog — page 1 of the blog index (see _components/BlogIndex.tsx).
 * Title "Marketing Insights for India & Gulf Brands" (seo-architecture §5.3).
 * Revalidated hourly, so a scheduled post joins the list on its day.
 */
import { BlogIndex, BLOG_DESCRIPTION, BLOG_TITLE } from "@/app/blog/_components/BlogIndex";
import { buildMetadata } from "@/lib/seo";

// hourly: scheduled posts go public at 09:00 IST with no deploy (src/lib/publish.ts)
export const revalidate = 3600;

export const metadata = buildMetadata({
  title: BLOG_TITLE,
  // " | Marketlube" keeps it ≤ 60; fall back to absolute if edited longer
  absoluteTitle: BLOG_TITLE.length > 47,
  description: BLOG_DESCRIPTION,
  path: "/blog",
});

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
