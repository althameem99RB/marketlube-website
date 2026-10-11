/**
 * Crawlable pagination — real <a href> links (page 1 = /blog, then
 * /blog/page/2 …), prev/next with rel hints, aria-current on the page in
 * view. Plain type on a hairline; renders nothing for a single page.
 * Phones (below sm): only the page in view and its two neighbours show, so
 * the row fits 360 px; every page link stays in the HTML (push 24b).
 */
import Link from "next/link";
import { cn } from "@/lib/cn";

export const pageHref = (n: number) => (n <= 1 ? "/blog" : `/blog/page/${n}`);

export function Pagination({ page, total, className }: { page: number; total: number; className?: string }) {
  if (total <= 1) return null;
  const pages = Array.from({ length: total }, (_, i) => i + 1);
  const edge = "group/p inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium";
  // phones (below sm): the page in view and its two neighbours show (three 44 px targets), so the row fits 360 px beside "Newer" and "Older"; every page link stays in the HTML for crawlers (push 24a reviewers, 10 Oct 2026)
  const lo = Math.max(1, Math.min(page - 1, total - 2));
  const hi = Math.min(total, lo + 2);

  return (
    <nav aria-label="Blog pages" className={cn("flex items-center justify-between gap-3", className)}>
      {page > 1 ? (
        <Link href={pageHref(page - 1)} rel="prev" className={cn(edge, "text-fg")}>
          <span aria-hidden className="transition-transform duration-200 group-hover/p:-translate-x-1">
            ←
          </span>
          <span>
            Newer<span className="max-sm:hidden"> articles</span>
          </span>
        </Link>
      ) : (
        <span aria-hidden className={cn(edge, "text-fg-4")}>
          <span>←</span>
          <span>
            Newer<span className="max-sm:hidden"> articles</span>
          </span>
        </span>
      )}

      <ol className="flex items-center gap-1">
        {pages.map((n) => (
          <li key={n} className={n < lo || n > hi ? "max-sm:hidden" : undefined}>
            <Link
              href={pageHref(n)}
              aria-current={n === page ? "page" : undefined}
              aria-label={`Page ${n}`}
              className={cn(
                "tnum relative grid size-11 place-items-center text-[0.9375rem] font-medium transition-colors duration-200",
                n === page
                  ? "text-fg after:absolute after:inset-x-3 after:bottom-1.5 after:h-[2px] after:bg-fg"
                  : "text-fg-3 hover:text-fg",
              )}
            >
              {n}
            </Link>
          </li>
        ))}
      </ol>

      {page < total ? (
        <Link href={pageHref(page + 1)} rel="next" className={cn(edge, "text-fg")}>
          <span>
            Older<span className="max-sm:hidden"> articles</span>
          </span>
          <span aria-hidden className="transition-transform duration-200 group-hover/p:translate-x-1">
            →
          </span>
        </Link>
      ) : (
        <span aria-hidden className={cn(edge, "text-fg-4")}>
          <span>
            Older<span className="max-sm:hidden"> articles</span>
          </span>
          <span>→</span>
        </span>
      )}
    </nav>
  );
}
