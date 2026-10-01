/**
 * /services hero index — the three pillars as plain jump links: a small
 * flat colour square, the pillar name and its services in one line of
 * text. Hairlines between rows, no cards. Each row is a ≥ 44 px target.
 * Phones (mobile plan §6): the hero index steps aside for `PillarJump`, a
 * 44 px three-segment jump row that sticks under the header
 * (`--chrome-top`, CSS only) while you're inside the pillars.
 */
import { Fragment } from "react";
import type { Service } from "@/content/types";
import { pillars, type PillarKey } from "@/content/site";
import { PILLAR_BLOCK } from "./PillarSection";

export function PillarIndex({ groups }: { groups: { key: PillarKey; items: Service[] }[] }) {
  return (
    <nav aria-label="Service pillars" className="max-sm:hidden">
      <ul className="border-b border-line">
        {groups.map(({ key, items }) => (
          <li key={key} className="border-t border-line">
            <a
              href={`#${key}`}
              className="group/pi grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300"
            >
              <span aria-hidden className="mt-1 size-4 rounded-[3px]" style={{ background: PILLAR_BLOCK[key] }} />
              <span>
                <span className="flex items-baseline justify-between gap-3">
                  <span className="text-h4 font-semibold text-fg">{pillars[key].label}</span>
                  <span
                    aria-hidden
                    className="text-fg-3 transition-[color,transform] duration-hover-move ease-hover group-hover/pi:translate-y-0.5 group-hover/pi:text-fg"
                  >
                    ↓
                  </span>
                </span>
                <span className="mt-1 block text-[0.875rem] leading-relaxed text-fg-3 transition-colors duration-hover ease-hover group-hover/pi:text-fg-2">
                  {/* whole names only ("AI Video Production", "UI/UX Design"; one wraps inside only when wider than the line), each dot on the line of the name before it */}
                  {items.map((s, i) => (
                    <Fragment key={s.slug}>
                      {i > 0 && " "}
                      <span className="inline-block">
                        {s.name}
                        {i < items.length - 1 && " ·"}
                      </span>
                    </Fragment>
                  ))}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Phones only: Grow · Brand · Build as one sticky 44 px jump row */
export function PillarJump({ groups }: { groups: { key: PillarKey; items: Service[] }[] }) {
  return (
    <nav
      aria-label="Jump to a pillar"
      className="sticky top-[var(--chrome-top)] z-30 border-y border-line bg-bg sm:hidden"
    >
      <ul className="container-x grid grid-cols-3">
        {groups.map(({ key, items }) => (
          <li key={key} className="min-w-0">
            <a
              href={`#${key}`}
              className="flex min-h-11 items-center justify-center gap-2 text-[0.9375rem] font-medium text-fg [outline-offset:-2px]"
            >
              <span aria-hidden className="size-2.5 shrink-0 rounded-[2px]" style={{ background: PILLAR_BLOCK[key] }} />
              {pillars[key].label}
              <span className="tnum text-[0.8125rem] font-normal text-fg-3">{items.length}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
