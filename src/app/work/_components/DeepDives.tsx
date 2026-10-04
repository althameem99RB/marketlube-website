/**
 * "Deep dives" band on /work — the long-form case studies as flat
 * word tiles in their own colours (the home work-wall language): one big
 * word, the line that explains it, the name. Server Component; hover is a
 * 150 ms colour lift and an arrow nudge. Phones: a SwipeRail of shorter
 * tiles (peek + progress); from md up the same 2 → 4 column grid as before.
 * Only stories the site may link to: on the live site ZAJEL is left out until
 * its written permission is recorded (components/case-studies/linkable).
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { caseStudyPath } from "@/content/case-studies";
import { linkableCaseStudies as caseStudies } from "@/components/case-studies/linkable";

export function DeepDives({ headingAs: Heading = "h3" }: { headingAs?: "h2" | "h3" }) {
  if (!caseStudies.length) return null;
  const names = caseStudies.map((c) => c.name.replace(/ CRM$| Education$/, ""));
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0];

  return (
    <section aria-labelledby="deep-dives">
      <div className="mb-6 flex flex-col gap-3 border-t border-line pt-4 md:mb-9 md:flex-row md:items-baseline md:justify-between md:gap-8">
        <div>
          <Heading id="deep-dives" className="text-[1.125rem] font-medium tracking-[-0.01em] text-fg md:text-[1.25rem]">
            Deep dives
          </Heading>
          <p className="mt-1 max-w-[60ch] text-[0.875rem] leading-snug text-fg-3">
            {list}: the brief, the build and the proof, written up properly.
          </p>
        </div>
        <Link
          href="/case-studies"
          className="group/all -my-2 inline-flex min-h-11 shrink-0 items-center gap-2 text-[0.9375rem] font-medium text-fg"
        >
          <span className="underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover group-hover/all:decoration-fg">
            All case studies
          </span>
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-hover-move ease-hover group-hover/all:translate-x-1"
          />
        </Link>
      </div>

      <SwipeRail label="Deep dives" counter grid={{ from: "md", cols: 2, lgCols: 4 }} listClassName="md:gap-5">
        {caseStudies.map((c) => (
          <Link
            key={c.slug}
            href={caseStudyPath(c.slug)}
            className="group/dd @container relative flex aspect-[3/2] flex-col justify-between overflow-clip rounded-[4px] p-4 md:aspect-[5/6] md:p-6"
            style={{ background: c.color, color: c.ink }}
          >
            {/* 150 ms lift: a white veil, no filters. The big word is sized to the tile too (cqi), so a
                two-word one ("On site") stays on one line in the narrow 4-up tiles at 1024-1150 px;
                overflow-clip (not hidden) lets a tile grow to fit its text rather than cut its footer */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-white opacity-0 transition-opacity duration-hover ease-hover group-hover/dd:opacity-[0.14]"
            />
            <span className="relative text-[0.75rem] font-medium md:text-[0.8125rem]">
              {c.kind === "Product" ? "In-house" : "Client"} · {c.industry.label}
            </span>
            <span className="relative">
              <span className="block text-[clamp(2.25rem,min(1.4rem+3.6vw,28cqi),4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                {c.word.big}
              </span>
              <span className="mt-2 block max-w-[18ch] text-[0.875rem] leading-snug md:text-[0.9375rem]">
                {c.word.small}
              </span>
            </span>
            <span className="relative flex items-center justify-between gap-2 border-t border-current/25 pt-3 text-[0.9375rem] font-semibold md:text-[1.0625rem]">
              {c.name}
              <ArrowRight
                aria-hidden
                className="size-4 shrink-0 transition-transform duration-hover-move ease-hover group-hover/dd:translate-x-1"
              />
            </span>
          </Link>
        ))}
      </SwipeRail>
    </section>
  );
}
