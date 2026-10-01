/**
 * About — how we work. The engagement steps from company.ts as one plain
 * row of hairline columns (order reads left to right; no numerals, no
 * cards), stacked on phones. The first rule is lime — where every
 * engagement starts.
 * Phones (< 640): each step is a native fold-out row (title + chevron, the
 * body under it — still in the HTML); from sm up the <details> is always
 * open and its row reads as the plain heading it was (globals.css
 * data-open-from), so tablet/desktop are unchanged.
 */
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { Step } from "@/content/types";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { numberWord } from "@/components/home/format";
import { cn } from "@/lib/cn";

export function HowWeWork({ steps }: { steps: Step[] }) {
  if (!steps.length) return null;
  const count = numberWord(steps.length);
  const n = steps.length;
  const lgCols = n >= 5 ? "lg:grid-cols-5" : n === 4 ? "lg:grid-cols-4" : n === 3 ? "lg:grid-cols-3" : "";

  return (
    <section className="container-x section-y border-t border-line">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <SplitHeading className="max-w-[13ch] text-display-l text-fg lg:col-span-7">
          <span className="block">{count ? `${count} steps.` : "Clear steps."}</span>{" "}
          <span className="block text-fg-3">No black boxes.</span>
        </SplitHeading>
        <p className="max-w-[44ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
          Every engagement runs the same way, so you always know what happens next, who owns it and what it costs.{" "}
          <Link
            href="/contact"
            className="group/tl inline-flex items-center gap-1 whitespace-nowrap font-medium text-fg underline decoration-white/25 underline-offset-4 transition-colors duration-hover ease-hover hover:text-[#c6f432] hover:decoration-[#c6f432] max-sm:mt-1 max-sm:flex max-sm:min-h-11 max-sm:w-fit sm:pointer-coarse:-my-[9px] sm:pointer-coarse:min-h-11"
          >
            Start with a call
            <ArrowUpRight
              aria-hidden
              strokeWidth={2}
              className="size-3.5 transition-transform duration-hover-move ease-hover group-hover/tl:-translate-y-0.5 group-hover/tl:translate-x-0.5"
            />
          </Link>
        </p>
      </div>

      <Reveal
        as="ol"
        stagger={0.06}
        className={cn("mt-6 grid gap-x-8 sm:mt-10 sm:grid-cols-2 sm:gap-y-8 md:mt-14", lgCols)}
      >
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={cn(
              "border-t sm:pt-5",
              i === 0 ? "border-[#c6f432]" : "border-line-2",
              "max-sm:last:border-b",
              n % 2 === 1 && i === n - 1 && "sm:max-lg:col-span-2",
            )}
          >
            <details data-open-from="sm" className="group/st">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 sm:block sm:min-h-0 sm:py-0 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.25rem] font-semibold leading-tight tracking-[-0.03em] text-fg sm:text-[1.5rem] md:text-[1.75rem]">
                  {s.title}
                </h3>
                <ChevronDown
                  data-chevron=""
                  aria-hidden
                  strokeWidth={1.75}
                  className="size-5 shrink-0 text-fg-3 transition-transform duration-[180ms] ease-hover group-open/st:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="max-w-[40ch] pb-5 text-[0.9375rem] leading-relaxed text-fg-2 group-open/st:max-sm:animate-[disclose_0.22s_var(--ease-out-quint)_both] sm:mt-3 sm:pb-0">
                {s.body}
              </p>
            </details>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
