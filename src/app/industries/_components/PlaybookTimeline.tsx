/**
 * Playbook — the engagement in steps: one column per step on lg (a row of
 * hairline-topped columns), stacked rows below. A small "Step n" label and
 * a square in the industry's colour mark the sequence; no glowing rail,
 * no scrubbed fill. Server Component (the entrance is a shared Reveal).
 */
import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SwipeRail } from "@/components/ui/SwipeRail";

export function PlaybookTimeline({
  steps,
  colour,
}: {
  steps: { title: string; body: string }[];
  /** Industry signal colour for the step markers */
  colour: string;
}) {
  if (!steps.length) return null;

  return (
    <div style={{ "--n": steps.length } as CSSProperties}>
    {/* phones: a SwipeRail with a step counter; sm: stacked as before; lg: one row */}
    <Reveal y={16}>
      <SwipeRail
        label="The playbook, step by step"
        counter
        grid={{ from: "sm", cols: 2 }}
        listClassName="sm:grid-cols-1 sm:gap-y-8 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-x-8"
      >
        {steps.map((step, i) => (
          <div key={step.title} className="border-t border-line pt-5">
            <p className="flex items-center gap-2.5 text-[0.8125rem] font-medium text-fg-3">
              <span aria-hidden className="size-2 rounded-[1px]" style={{ backgroundColor: colour }} />
              Step {i + 1}
            </p>
            <h3 className="mt-4 text-h4 font-semibold text-fg max-sm:mt-3">{step.title}</h3>
            <p className="mt-2 max-w-[40ch] text-[0.9375rem] leading-relaxed text-fg-2">{step.body}</p>
          </div>
        ))}
      </SwipeRail>
    </Reveal>
    </div>
  );
}
