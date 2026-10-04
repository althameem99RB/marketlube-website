"use client";

/**
 * Chapter chip rail for case studies on phones and tablets (< lg; mobile
 * plan §6, /case-studies/[slug] row 2). A sticky bar of 44 px jump links —
 * the story's chapters, then Tools · Proof · Presence · Inside — that
 * sits under the header and slides to the very top when the header hides.
 * It moves by its sticky `top` (globals.css --chrome-top, flipped by the
 * header's data-hidden), not a transform: a transform would also lift the
 * bar while it is still in flow and lay it over the content above it (the
 * "Used by" note on /case-studies/xale). Unstuck, it never moves. The chip
 * for the part you're reading lights up (one IntersectionObserver, no
 * scroll listener) and the rail scrolls it into view.
 *
 * Zero in-flow height: the bar overlays the story section's top padding
 * until it sticks, so it adds nothing to the page length. Desktop (lg up)
 * never renders it. Plain anchors, so it works before hydration too.
 */
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export interface ChapterLink {
  id: string;
  label: string;
}

export function ChapterRail({ items, label }: { items: ChapterLink[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const ids = items.map((i) => i.id).join("|");

  // Which part is in the reading band (a thin strip ~45% down the screen)
  useEffect(() => {
    if (!window.matchMedia("(max-width: 1023.98px)").matches) return;
    const targets = ids
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [ids]);

  // Keep the lit chip inside the rail (reads offsets only when it changes)
  useEffect(() => {
    const el = rail.current;
    const chip = active ? el?.querySelector<HTMLElement>(`[data-chip="${active}"]`) : null;
    if (!el || !chip) return;
    const left = chip.offsetLeft - 16;
    const right = chip.offsetLeft + chip.offsetWidth - el.clientWidth + 16;
    if (el.scrollLeft > left) el.scrollTo({ left, behavior: "smooth" });
    else if (el.scrollLeft < right) el.scrollTo({ left: right, behavior: "smooth" });
  }, [active]);

  if (items.length < 2) return null;

  return (
    <div
      // --chrome-top: nav height + safe area, or the safe area alone while the header hides
      className="sticky top-[var(--chrome-top)] z-30 h-0 transition-[top] duration-[420ms] ease-[var(--ease-apple)] lg:hidden"
    >
      <nav aria-label={label} className="border-b border-line bg-bg">
        <div
          ref={rail}
          className="no-scrollbar container-wide flex gap-1 overflow-x-auto overflow-y-hidden overscroll-x-contain py-1.5"
        >
          {items.map((it) => {
            const on = active === it.id;
            return (
              <a
                key={it.id}
                href={`#${it.id}`}
                data-chip={it.id}
                aria-current={on ? "location" : undefined}
                onClick={() => setActive(it.id)}
                className={cn(
                  "flex h-11 shrink-0 items-center whitespace-nowrap rounded-[4px] px-3.5 text-[0.875rem] font-medium transition-colors duration-hover ease-hover",
                  on ? "bg-fg text-[#0b0d12]" : "text-fg-2 hover:text-fg",
                )}
              >
                {it.label}
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
