"use client";

/**
 * Index view — the whole archive as one plain table: Project · Discipline ·
 * Industry · Year. The "Real work" cards first, then the brand proposal
 * (tagged, never counted), then the concepts on the review copy. The
 * Discipline column is the grid's caption (a case study names the chosen
 * chip: "Case study · Social Media"). Rows answer the pointer at once (150 ms): the title
 * brightens, the rest of the list steps back, and on fine pointers a small
 * print of the cover follows the cursor. Touch gets a plain list. The print's
 * 4:3 box takes the grid's safety net: a cover it would cut is drawn whole on
 * its mat (src/lib/fit.ts).
 */
import Link from "@/components/ui/IntentLink";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { m, useSpring } from "motion/react";
import type { ExplorerItem } from "@/app/work/_components/WorkExplorer";
import { drawFor, matStyle, sameBox } from "@/lib/fit";
import { cn } from "@/lib/cn";

const follow = { stiffness: 520, damping: 40, mass: 0.5 };
const PREVIEW = { w: 300, h: 225, gap: 28 };
const PREVIEW_BOX = sameBox(PREVIEW.w / PREVIEW.h);
const COLS = "grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.2fr)_4rem]";

export function IndexList({ items }: { items: ExplorerItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);
  const [seen, setSeen] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);
  const x = useSpring(0, follow);
  const y = useSpring(0, follow);

  useEffect(() => setMounted(true), []);

  /** Preview sits right of the cursor, clamped inside the viewport */
  function place(e: React.PointerEvent, jump = false) {
    const px = Math.min(e.clientX + PREVIEW.gap, window.innerWidth - PREVIEW.w - 16);
    const py = Math.min(Math.max(e.clientY - PREVIEW.h / 2, 16), window.innerHeight - PREVIEW.h - 16);
    if (jump) {
      x.jump(px);
      y.jump(py);
    } else {
      x.set(px);
      y.set(py);
    }
  }

  function onRowEnter(slug: string, e: React.PointerEvent) {
    if (e.pointerType !== "mouse") return;
    if (!visible) place(e, true);
    setActive(slug);
    setVisible(true);
    // keep the last few covers mounted so moving back is instant
    setSeen((s) => (s.includes(slug) ? s : [...s.slice(-5), slug]));
  }

  const bySlug = new Map(items.map((i) => [i.slug, i]));

  return (
    <div onPointerMove={(e) => e.pointerType === "mouse" && place(e)} onPointerLeave={() => setVisible(false)}>
      <div aria-hidden className={cn("hidden gap-6 pb-3 text-[0.8125rem] text-fg-3 md:grid", COLS)}>
        <span>Project</span>
        <span>Discipline</span>
        <span>Industry</span>
        <span className="text-right">Year</span>
      </div>

      <ol className="group/list border-t border-line">
        {items.map((it) => (
          <li key={it.slug} className="border-b border-line">
            <Link
              href={it.href}
              onPointerEnter={(e) => onRowEnter(it.slug, e)}
              className={cn(
                "group/row grid min-h-[4.25rem] items-center gap-3 py-3.5 transition-opacity duration-hover ease-hover [outline-offset:-2px] md:gap-6 md:py-4",
                "pointer-fine:group-hover/list:opacity-45 pointer-fine:hover:opacity-100! focus-visible:opacity-100!",
                COLS,
              )}
            >
              <span className="min-w-0">
                <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="text-[clamp(1.0625rem,0.95rem+0.55vw,1.4375rem)] font-medium leading-snug tracking-[-0.02em] text-fg">
                    {it.title}
                  </span>
                  {!it.real && <span className="text-[0.75rem] text-fg-3">Concept</span>}
                  {it.proposal && <span className="text-[0.75rem] text-fg-3">Proposal, not counted</span>}
                </span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[0.8125rem] text-fg-3 md:hidden">
                  <span aria-hidden className="size-2 shrink-0" style={{ background: it.color }} />
                  {it.category}
                  {it.industryLabel && (
                    <>
                      <span aria-hidden className="text-fg-4">·</span>
                      {it.industryLabel}
                    </>
                  )}
                </span>
              </span>
              <span className="hidden items-center gap-2 text-[0.9375rem] text-fg-2 md:flex">
                <span aria-hidden className="size-2 shrink-0" style={{ background: it.color }} />
                {it.category}
              </span>
              <span className="hidden text-[0.9375rem] text-fg-2 md:block">{it.industryLabel}</span>
              <span className="tnum text-right text-[0.875rem] text-fg-3">{it.year}</span>
            </Link>
          </li>
        ))}
      </ol>

      {mounted &&
        createPortal(
          <m.div
            aria-hidden
            style={{ x, y }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden pointer-fine:block"
          >
            <div
              className={cn(
                "relative overflow-hidden rounded-[4px] bg-[#11141c] transition-[opacity,transform] duration-hover-move ease-hover",
                visible && active ? "scale-100 opacity-100" : "scale-95 opacity-0",
              )}
              style={{ width: PREVIEW.w, height: PREVIEW.h }}
            >
              {seen.map((slug) => {
                const it = bySlug.get(slug);
                if (!it) return null;
                const draw = it.fit ? drawFor(it.fit, PREVIEW_BOX).className : "";
                return (
                  <div
                    key={slug}
                    className={cn("absolute inset-0 transition-opacity duration-hover ease-hover", draw)}
                    style={{ opacity: slug === active ? 1 : 0, ...(draw ? matStyle(it.mat) : undefined) }}
                  >
                    {it.art}
                  </div>
                );
              })}
            </div>
          </m.div>,
          document.body,
        )}
    </div>
  );
}
