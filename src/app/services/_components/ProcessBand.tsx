/**
 * The process as a full-bleed flat colour band in the service's own colour
 * with ink type: a plain heading, the sign-off promise, then the steps as
 * an ordered row of columns split by ink hairlines — title and what
 * happens. Order is carried by the list itself, not decorative numbers.
 * From sm each step is a two-row subgrid: the titles share one row, so the
 * bodies under them start on one line however the titles wrap.
 * Phones: the same list with tighter gaps (≈ 1.3 screens for five steps).
 */
import Link from "@/components/ui/IntentLink";
import type { Step } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { numberWord } from "./service-meta";
import { TONES, type Look } from "./looks";

/** Literal classes per step count (Tailwind needs whole class names) */
const COLS: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
  6: "sm:grid-cols-2 lg:grid-cols-3",
};

const HAIR = "border-[color-mix(in_srgb,currentColor_22%,transparent)]";

export function ProcessBand({ steps, look }: { steps: Step[]; look: Look }) {
  if (!steps.length) return null;
  const t = TONES[look.tone];

  return (
    <section aria-labelledby="process-title" className="section-y" style={{ background: t.c, color: t.ink }}>
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 id="process-title" className="max-w-[14ch] text-display-l lg:col-span-7">
            {numberWord(steps.length)} {steps.length === 1 ? "step" : "steps"}.{" "}
            <span className="opacity-[0.55]">No surprises.</span>
          </h2>
          <div data-lint-template="" className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[44ch] text-lead opacity-80">
              Every stage has an owner, a deliverable and a sign-off, all agreed with you before it starts.
            </p>
            <Link
              href="/contact"
              className="group/pb mt-4 inline-flex min-h-11 items-center gap-2 text-[1rem] font-semibold underline decoration-[color-mix(in_srgb,currentColor_40%,transparent)] decoration-[1.5px] underline-offset-[6px] transition-[text-decoration-color] duration-hover ease-hover hover:decoration-current"
            >
              Book a discovery call
              <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/pb:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>

        <Reveal
          as="ol"
          stagger={0.07}
          // phones: a tighter stack (desktop spacing unchanged)
          className={cn("mt-12 grid gap-x-8 gap-y-9 max-sm:mt-8 max-sm:gap-y-6 md:mt-16", COLS[Math.min(steps.length, 6)] ?? COLS[6])}
        >
          {steps.map((s) => (
            // sm+: each step is a two-row subgrid, so every title shares one row height and every body starts on one line
            // (gap-y-0: the list's row gap stays between rows of steps, not between a title and its body; h3 is balanced in globals.css)
            <li
              key={s.title}
              className={cn("min-w-0 border-t-[1.5px] pt-5 max-sm:pt-4 sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:gap-y-0", HAIR)}
            >
              <h3 className="text-h3">{s.title.replace(/ & /g, " &\u00a0")}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed opacity-80 max-sm:mt-2">{s.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
