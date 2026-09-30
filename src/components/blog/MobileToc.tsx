/**
 * Table of contents for phones/tablets (the desktop rail is <ArticleToc>):
 * a server-rendered <details> between two hairlines — links stay in the
 * DOM for crawlers and work without JS. Rows are ≥ 44 px tap targets;
 * jumps land below the header ([id] scroll-margin-top in globals.css).
 */
import { ChevronDown } from "lucide-react";
import type { TocItem } from "@/components/blog/ArticleToc";
import { cn } from "@/lib/cn";

export function MobileToc({ items, className }: { items: TocItem[]; className?: string }) {
  if (items.length < 2) return null;
  return (
    <details className={cn("group/toc border-y border-line", className)}>
      <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-4 text-[0.9375rem] font-medium text-fg [&::-webkit-details-marker]:hidden">
        <span>
          On this page <span className="ml-1 font-normal text-fg-3">· {items.length} sections</span>
        </span>
        <ChevronDown
          aria-hidden
          className="size-4 text-fg-3 transition-transform duration-200 ease-[var(--ease-out-quint)] group-open/toc:rotate-180"
        />
      </summary>
      <ol className="pb-4">
        {items.map((h) => (
          <li key={h.id} className={cn(h.level === 3 && "pl-4")}>
            <a
              href={`#${h.id}`}
              className={cn(
                "flex min-h-11 items-center py-2 leading-snug transition-colors hover:text-fg",
                h.level === 3 ? "text-[0.875rem] text-fg-3" : "text-[0.9375rem] text-fg-2",
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}
