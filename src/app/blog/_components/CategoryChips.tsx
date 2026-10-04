/**
 * Topic tabs — a plain typographic row of real links to /blog and
 * /blog/category/[slug]: a small colour square per topic, its short name
 * (full name as the link title) and a quiet count. The current one is
 * underlined in its topic colour on the row's hairline. One line: fits
 * on desktop, swipes on smaller screens (the row scrolls, never the
 * page). Empty topics are skipped unless they're the one being viewed.
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { blogCategories } from "@/content/site";
import { getAllPosts } from "@/lib/blog";
import { categoryHref } from "@/components/blog/meta";
import { topicOf } from "@/components/blog/topics";
import { ChipRail } from "@/app/blog/_components/ChipRail";
import { cn } from "@/lib/cn";

export function CategoryChips({ active, className }: { active?: string; className?: string }) {
  const posts = getAllPosts();
  const count = (slug: string) => posts.filter((p) => p.category === slug).length;
  const tabs = [
    { slug: "", name: "All", href: "/blog", n: posts.length, color: "#f5f7ff" },
    ...blogCategories.map((c) => ({
      slug: c.slug,
      name: topicOf(c.slug).short,
      full: c.name,
      href: categoryHref(c.slug),
      n: count(c.slug),
      color: topicOf(c.slug).accent,
    })),
  ].filter((c) => c.n > 0 || c.slug === (active ?? ""));

  return (
    <nav aria-label="Blog topics" className={cn("-mx-[var(--gutter)] border-b border-line md:mx-0", className)}>
      {/* edge fades only where the row has more (ChipRail sets data-scrolled / data-end) */}
      <ChipRail
        className={cn(
          "flex gap-x-7 overflow-x-auto overflow-y-hidden px-[var(--gutter)] [scrollbar-width:none] md:gap-x-8 md:px-0 xl:[mask-image:none] [&::-webkit-scrollbar]:hidden",
          "[mask-image:linear-gradient(90deg,#000_86%,transparent)] data-[end]:[mask-image:none]",
          "data-[scrolled]:[mask-image:linear-gradient(90deg,transparent,#000_10%,#000_86%,transparent)] data-[scrolled]:data-[end]:[mask-image:linear-gradient(90deg,transparent,#000_10%)]",
        )}
      >
        {tabs.map((c) => {
          const current = (active ?? "") === c.slug;
          return (
            <li key={c.slug || "all"} className="shrink-0">
              <Link
                href={c.href}
                title={"full" in c && c.full !== c.name ? c.full : undefined}
                aria-current={current ? "page" : undefined}
                style={{ "--c": c.color } as CSSProperties}
                className={cn(
                  "relative inline-flex h-12 items-center gap-2 whitespace-nowrap text-[0.9375rem] transition-colors duration-200 pointer-coarse:min-w-11",
                  "after:absolute after:inset-x-0 after:bottom-0 after:h-[2px] after:origin-left after:bg-[var(--c)] after:transition-transform after:duration-200 after:ease-[var(--ease-out-quint)]",
                  current ? "font-medium text-fg after:scale-x-100" : "text-fg-3 after:scale-x-0 hover:text-fg",
                )}
              >
                {c.slug && <span aria-hidden className="size-2 shrink-0 rounded-[2px] bg-[var(--c)]" />}
                {c.name}
                <span className="tnum text-[0.75rem] text-fg-4">{c.n}</span>
              </Link>
            </li>
          );
        })}
      </ChipRail>
    </nav>
  );
}
