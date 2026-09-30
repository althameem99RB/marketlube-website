/**
 * Article markdown → React on the server (next-mdx-remote-client RSC).
 * Plain markdown (format "md": no JSX in posts), GFM tables/lists and
 * rehype-slug ids that match the loader's `post.headings` (both use
 * github-slugger). Styled by .prose.prose-ml + article.module.css +
 * mdx-components; topic colour arrives as --acc from the <article>.
 */
import { MDXRemote } from "next-mdx-remote-client/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { mdxComponents } from "@/components/blog/mdx-components";
import { cn } from "@/lib/cn";
import s from "./article.module.css";

export function ArticleBody({ source, className }: { source: string; className?: string }) {
  return (
    <div className={cn("prose prose-ml max-w-[68ch]", s.body, className)}>
      <MDXRemote
        source={source}
        options={{ mdxOptions: { format: "md", remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
        components={mdxComponents}
      />
    </div>
  );
}
