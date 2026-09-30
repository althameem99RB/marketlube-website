/**
 * Process — "Five steps. No black boxes." A scroll story: sticky header +
 * a plain step index on the left; on the right each step is a chapter —
 * a flat colour block with the step's timing set big, next to pictures of
 * that kind of work (placeholder photos for research and planning, real
 * Marketlube work for create / launch / scale), then the copy.
 * ProcessTracker reveals each chapter once and marks the current one
 * (IntersectionObserver only).
 * Below lg (mobile plan §6, home row 8): the same five chapters become a
 * SwipeRail — one step card plus a peek of the next, a progress bar and an
 * "01 / 05" counter. Each card keeps its colour block with the timing, the
 * pictures and their caption, the title, the full copy and what you get.
 * From lg the rail turns back into the one-column scroll story.
 */
import type { CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { ProcessTracker } from "./ProcessTracker";
import { StepVisual, STEP_LOOKS } from "./visuals";
import { steps } from "./steps";
import s from "./process.module.css";

export function ProcessStory() {
  return (
    <section className={`${s.section} bg-bg`} aria-labelledby="process-title">
      <ProcessTracker className="container-x section-y grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16 xl:gap-24">
        {/* Left: sticky header + index */}
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
          <p className="text-[0.8125rem] font-medium text-fg-3">How we work</p>
          <SplitHeading
            as="h2"
            className="mt-4 max-w-[12ch] text-[clamp(2.5rem,1.5rem+2.5vw,3.75rem)] font-semibold leading-[1] tracking-[-0.045em] text-fg max-sm:text-[2.25rem]"
          >
            <span id="process-title">Five steps. No black boxes.</span>
          </SplitHeading>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-[40ch] text-lead text-fg-2">
              Whether it&apos;s a logo or a lead engine, every engagement runs the same way, so you always know
              what happens next, who owns it and what it costs.
            </p>
          </Reveal>

          <ol className={`${s.rail} mt-12 hidden lg:block`} aria-label="Process steps">
            {steps.map((st, i) => (
              <li key={st.id} data-rail-item data-state={i === 0 ? "on" : "next"} className={s.railItem}>
                <span
                  aria-hidden
                  className={s.swatch}
                  style={{ "--c": STEP_LOOKS[st.id].colour } as CSSProperties}
                />
                <span className={s.railName}>{st.title}</span>
                <span className={s.railTime}>{st.time}</span>
              </li>
            ))}
          </ol>

          <div className="mt-10 hidden lg:block">
            <Button href="/contact" arrow>
              Start with a discovery call
            </Button>
          </div>
        </div>

        {/* Right: chapters — a swipe rail below lg, the scroll story from lg */}
        <div className="min-w-0">
          <SwipeRail
            label="The five steps"
            counter
            grid={{ from: "lg", cols: 2 }}
            listClassName="lg:grid-cols-1 lg:gap-0"
            itemClassName="flex"
          >
            {steps.map((st) => (
              <article
                key={st.id}
                data-chapter
                className={`${s.chapter} w-full lg:py-[clamp(1.75rem,5vh,3.25rem)]`}
                aria-labelledby={`step-${st.id}`}
                style={{ "--c": STEP_LOOKS[st.id].colour } as CSSProperties}
              >
                <StepVisual step={st} />
                <div className={`${s.copy} mt-5 grid gap-2.5 lg:mt-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-10`}>
                  <h3 id={`step-${st.id}`} className="text-h3 text-fg lg:text-h2">
                    {st.title}
                  </h3>
                  <div>
                    <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2 lg:text-[1.0625rem]">
                      {st.body}
                    </p>
                    <ul
                      aria-label="What you get"
                      className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.875rem] text-fg-2 lg:mt-4 lg:gap-y-2"
                    >
                      {st.outputs.map((o) => (
                        <li key={o} className={s.out}>
                          {o}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </SwipeRail>
          <div className="mt-8 lg:hidden">
            <Button href="/contact" arrow>
              Start with a discovery call
            </Button>
          </div>
        </div>
      </ProcessTracker>
    </section>
  );
}
