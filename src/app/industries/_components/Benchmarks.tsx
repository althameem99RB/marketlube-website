/**
 * Targets we plan against — a flat band in the industry's signal colour
 * with the three numbers set big in its type colour. Clearly labelled as
 * typical planning targets, never client results.
 * Phones: each target is one figure-and-label row (sm up: columns as before).
 * Durations are written out ("6–18 months", "< 15 minutes"), so the unit
 * word is set smaller than the figure, on its baseline, to keep every
 * value on one line in a three-column band.
 */
import type { CSSProperties } from "react";
import type { Stat } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";

const UNIT = /^(.*\d)\s+(seconds?|minutes?|hours?|days?|weeks?|months?|years?)$/;

/** "6–18 months" → big "6–18" + a smaller "months"; anything else as is */
function Figure({ value }: { value: string }) {
  const m = UNIT.exec(value);
  if (!m) return <>{value}</>;
  return (
    <>
      {m[1]}
      <span className="text-[0.62em] font-medium tracking-[-0.02em] sm:text-[0.36em]">{` ${m[2]}`}</span>
    </>
  );
}

export function Benchmarks({
  stats,
  name,
  bg,
  fg,
}: {
  stats: Stat[];
  name: string;
  bg: string;
  fg: string;
}) {
  if (!stats.length) return null;
  const rule = { borderColor: "color-mix(in srgb, currentColor 22%, transparent)" } as CSSProperties;
  return (
    <Reveal y={16} className="mt-10 sm:mt-14 md:mt-20">
      <div style={{ backgroundColor: bg, color: fg }} className="rounded-[6px] p-5 sm:p-7 md:p-10">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
          <p className="text-[1rem] font-semibold">Targets we plan against</p>
          <p className="text-[0.8125rem] opacity-75">Typical {name} planning goals, not guaranteed results</p>
        </div>
        <dl className="mt-5 grid gap-3.5 sm:mt-8 sm:auto-cols-fr sm:gap-6 sm:grid-flow-col sm:gap-8 md:mt-12">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end gap-2 border-t pt-4 max-sm:flex-row-reverse max-sm:items-baseline max-sm:gap-4 max-sm:pt-3.5" style={rule}>
              <dt className="max-w-[30ch] text-[0.9375rem] leading-snug opacity-80 max-sm:min-w-0 max-sm:flex-1 max-sm:text-[0.875rem]">{s.label}</dt>
              <dd className="tnum text-[clamp(2.5rem,1.9rem+2.6vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] max-sm:min-w-[38%] max-sm:shrink-0 max-sm:whitespace-nowrap max-sm:text-[1.625rem]">
                <Figure value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}
