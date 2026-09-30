/**
 * Disclosure (Server Component, zero JS) — a fold-out on native
 * <details>/<summary>. Mobile plan §5.2. Closed content is still in the
 * HTML (indexed; FAQ JSON-LD keeps matching), find-in-page opens it, and it
 * works before hydration or without JS.
 *
 *   <Disclosure summary="Services" name="footer-links" openFrom="md" headingAs="h2">
 *     <ul>…links…</ul>
 *   </Disclosure>
 *
 *   <Disclosure variant="more" summary="Read the full Dubai brief" summaryOpen="Show less">
 *     <p>…the rest of the copy…</p>
 *   </Disclosure>
 *
 * Props
 *   summary       the row label (required) — plain text or inline nodes
 *   summaryOpen   optional label shown instead while open ("Show less")
 *   children      the folded content
 *   name          exclusive group: only one <details> with the same name is
 *                 open at a time (native; older browsers allow several)
 *   defaultOpen   rendered open
 *   openFrom      "sm" | "md" | "lg" — closed on phones, always open from that
 *                 width up with the summary reading as a plain heading (chevron
 *                 hidden, not clickable). Uses ::details-content; browsers
 *                 without it keep a working fold-out on desktop.
 *   headingAs     wrap the label in h2/h3/h4 (keeps the page's heading outline
 *                 when a section title becomes a fold-out row)
 *   variant       "row" (default): ≥ 56 px row, hairline under it, chevron
 *                 right · "more": a compact 44 px "Read more" row, accent text
 *   className · summaryClassName · contentClassName
 *
 * Motion: the chevron turns in 180 ms; the body fades in with a 6 px drop
 * (opacity + transform only — no height animation). Reduced motion: instant.
 */
import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export function Disclosure({
  summary,
  summaryOpen,
  children,
  name,
  defaultOpen,
  openFrom,
  headingAs: Heading,
  variant = "row",
  id,
  className,
  summaryClassName,
  contentClassName,
}: {
  summary: ReactNode;
  summaryOpen?: ReactNode;
  children: ReactNode;
  name?: string;
  defaultOpen?: boolean;
  openFrom?: "sm" | "md" | "lg";
  headingAs?: "h2" | "h3" | "h4";
  variant?: "row" | "more";
  id?: string;
  className?: string;
  summaryClassName?: string;
  contentClassName?: string;
}) {
  const more = variant === "more";

  const text = summaryOpen ? (
    <>
      <span className="group-open/dis:hidden">{summary}</span>
      <span className="hidden group-open/dis:inline">{summaryOpen}</span>
    </>
  ) : (
    summary
  );

  const labelCls = more ? "min-w-0" : "min-w-0 flex-1";
  const label = Heading ? <Heading className={labelCls}>{text}</Heading> : <span className={labelCls}>{text}</span>;

  return (
    <details
      id={id}
      name={name}
      open={defaultOpen}
      data-open-from={openFrom}
      className={cn("group/dis", !more && "border-b border-line", className)}
    >
      <summary
        data-more={more ? "" : undefined}
        className={cn(
          "flex cursor-pointer list-none items-center [&::-webkit-details-marker]:hidden",
          more
            ? "min-h-11 w-fit gap-1.5 py-2 text-[0.9375rem] font-medium text-blue-300 underline decoration-current/35 underline-offset-4"
            : "min-h-14 justify-between gap-4 py-3 text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-fg",
          summaryClassName,
        )}
      >
        {label}
        <ChevronDown
          data-chevron=""
          aria-hidden
          strokeWidth={1.75}
          className={cn(
            "shrink-0 transition-transform duration-[180ms] ease-hover group-open/dis:rotate-180 motion-reduce:transition-none",
            more ? "size-4" : "size-5 text-fg-3",
          )}
        />
      </summary>
      <div
        className={cn(
          "group-open/dis:animate-[disclose_0.22s_var(--ease-out-quint)_both]",
          more ? "pt-2" : "pb-5",
          contentClassName,
        )}
      >
        {children}
      </div>
    </details>
  );
}
