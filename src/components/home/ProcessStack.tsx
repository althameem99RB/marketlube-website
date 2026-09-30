/**
 * Process — sticky header on the left, stacking step cards on the right
 * (big fg-4 step numbers). Mobile: a plain stack with the same visuals.
 */
import { Button } from "@/components/ui/Button";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { StackScrub } from "@/components/home/StackScrub";
import { processSteps } from "@/content/company";
import { numberWord } from "@/components/home/format";

/* Sticky tops (px) — keep in sync with <StackScrub top step> */
const TOP = 104;
const STEP = 16;

export function ProcessStack() {
  const steps = processSteps;
  if (!steps.length) return null;
  const count = numberWord(steps.length);

  return (
    <section className="relative bg-bg">
      <div className="container-x section-y grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-[104px] lg:self-start">
          <p className="eyebrow mb-4">How we work</p>
          <SplitHeading className="max-w-[14ch] text-display-l text-fg">
            {count ? `${count} steps.` : "Clear steps."} No black boxes.
          </SplitHeading>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-[42ch] text-lead text-fg-2">
              Every engagement runs the same way, whether it&apos;s a logo or a lead engine. That way you
              always know what happens next, who owns it and what it costs.
            </p>
            <div className="mt-8">
              <Button href="/contact" arrow>
                Start with a discovery call
              </Button>
            </div>
          </Reveal>
        </div>

        <StackScrub top={TOP} step={STEP} className="flex flex-col gap-4 lg:gap-8">
          {steps.map((s, i) => (
            <li key={s.title} className="stack-card lg:sticky" style={{ top: `${TOP + i * STEP}px` }}>
              <div className="stack-inner card relative origin-top overflow-hidden p-6 shadow-deep md:p-9">
                <div className="flex items-start justify-between gap-6">
                  <div className="min-w-0 pt-1">
                    <h3 className="text-h3 text-fg">{s.title}</h3>
                    <p className="mt-3 max-w-[46ch] leading-relaxed text-fg-2">{s.body}</p>
                  </div>
                  <span
                    aria-hidden
                    className="tnum shrink-0 text-[clamp(3.5rem,2.5rem+3.5vw,6rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-fg-4"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-8 flex items-center gap-3 md:mt-12">
                  {steps.map((_, k) => (
                    <span
                      key={k}
                      aria-hidden
                      className={k <= i ? "h-1 flex-1 rounded-full bg-blue-400" : "h-1 flex-1 rounded-full bg-white/[0.07]"}
                    />
                  ))}
                  <span className="sr-only">
                    Step {i + 1} of {steps.length}
                  </span>
                </div>
                <div aria-hidden className="stack-dim pointer-events-none absolute inset-0 bg-void opacity-0" />
              </div>
            </li>
          ))}
        </StackScrub>
      </div>
    </section>
  );
}
