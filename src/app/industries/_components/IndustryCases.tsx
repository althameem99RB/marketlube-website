/**
 * Case studies for one industry (e.g. Xale CRM + Clarix on education) —
 * shown first in the page's "work" section, before the project grid.
 * Same editorial language as IndustryWork: the real capture beside a flat
 * colour word tile in the case study's own colour, then a plain caption
 * (label, name, one line). Whole entry is one link. Hovers settle in
 * ≤ 250 ms: capture zoom 1.03, name colour shift, arrow nudge.
 * An odd count of three or more opens with one entry
 * across both columns, its word tile kept to the half-grid tile's width,
 * so the 2-up rows below close even (no orphan in the last row).
 * Server Component; the entrance is the shared Reveal stagger.
 */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { Reveal } from "@/components/motion/Reveal";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { cn } from "@/lib/cn";

/** Fewer characters → bigger type, in container units of the word tile */
const fit = (big: string) => `${Math.min(34, 96 / Math.max(big.length, 2))}cqw`;

function label(cs: CaseStudy) {
  const who = cs.kind === "Product" ? "Our own product" : "Client";
  return `Case study · ${who}${cs.status === "In progress" ? " · In progress" : ""}`;
}

export function IndustryCases({ cases }: { cases: CaseStudy[] }) {
  if (!cases.length) return null;
  const feature = cases.length > 2 && cases.length % 2 === 1;

  return (
    // below md: a SwipeRail (one case study + a peek); md up: two columns as before
    <Reveal y={16} className="mb-6 border-b border-line pb-6 sm:mb-12 sm:pb-12 md:mb-16 md:pb-16">
      <SwipeRail
        label="Case studies"
        grid={{ from: "md", cols: 2 }}
        listClassName={cn("md:gap-x-3 md:gap-y-10", feature && "md:[&>li:first-child]:col-span-2")}
      >
      {cases.map((cs, n) => (
          <Link
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className="group block rounded-[6px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white"
          >
            <div
              className={cn(
                "grid h-[clamp(13rem,24vw,22rem)] grid-cols-[minmax(0,1fr)_36%] gap-2 max-sm:h-[9rem]",
                feature && n === 0 && "md:grid-cols-[minmax(0,1fr)_calc(18%-0.25rem)]",
              )}
            >
              <div className="relative overflow-hidden rounded-[6px] bg-[#141925]">
                <Image
                  src={cs.cover.src}
                  alt={cs.cover.alt}
                  fill
                  sizes={
                    feature && n === 0
                      ? "(min-width: 1360px) 1000px, (min-width: 768px) 78vw, 52vw"
                      : "(min-width: 1360px) 420px, (min-width: 768px) 30vw, 52vw"
                  }
                  className="object-cover transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
                  // the wide feature crop shows the middle of the capture (its headline), not a strip off the top
                  style={{
                    objectPosition:
                      feature && n === 0
                        ? "center"
                        : (cs.cover.position ?? (cs.cover.kind === "photo" ? "center" : "left top")),
                  }}
                />
              </div>
              <div
                className="@container flex flex-col justify-between overflow-hidden rounded-[6px] p-3.5 sm:p-4"
                style={{ backgroundColor: cs.color, color: cs.ink }}
              >
                <p className="text-[0.8125rem] font-medium leading-snug opacity-75">{cs.word.small}</p>
                <p
                  className="font-semibold leading-[0.9] tracking-[-0.05em]"
                  style={{ fontSize: fit(cs.word.big) } as CSSProperties}
                >
                  {cs.word.big}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[0.8125rem] text-fg-3 max-sm:mt-3">{label(cs)}</p>
            <div className="mt-1 flex items-center gap-2">
              <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-fg transition-colors duration-150 group-hover:text-blue-300">
                {cs.name}
              </h3>
              <ArrowRight
                aria-hidden
                strokeWidth={2}
                className="size-4 shrink-0 text-fg transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1 group-focus-visible:translate-x-1"
              />
            </div>
            <p className="mt-1 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{cs.oneLiner}</p>
          </Link>
      ))}
      </SwipeRail>
    </Reveal>
  );
}
