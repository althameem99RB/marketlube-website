"use client";

/**
 * SwipeRail's client leaf (see SwipeRail.tsx — use that, not this).
 * Progress bar, optional "03 / 08" counter and fine-pointer arrows for the
 * sibling list ([data-rail-track]). It never scrolls on its own: a passive
 * scroll listener schedules one rAF that reads scrollLeft and writes a
 * transform (+ the counter text when it changes). Widths come from a
 * ResizeObserver, not from per-frame reads. Also drops the list's tabIndex
 * while it doesn't overflow (desktop grid mode, or too few items).
 */
import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

const pad = (i: number) => String(i).padStart(2, "0");

export function SwipeRailControls({
  count,
  listId,
  label,
  progress,
  counter,
  arrows,
  estimate,
  className,
}: {
  count: number;
  listId: string;
  label: string;
  progress: boolean;
  counter: boolean;
  arrows: boolean;
  /** share of the rail in view (0–1), used until the first measurement */
  estimate: number;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const step = useRef(1);
  const list = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const box = root.current;
    const el = box?.parentElement?.querySelector<HTMLElement>(":scope > [data-rail-track]") ?? null;
    if (!box || !el) return;
    list.current = el;

    let max = 0;
    let ratio = 1;
    let raf = 0;
    let shown = 1;

    const paint = () => {
      raf = 0;
      const x = el.scrollLeft;
      const p = max > 0 ? Math.min(1, Math.max(0, x / max)) : 0;
      if (thumb.current) thumb.current.style.transform = `translate3d(${p * (1 / ratio - 1) * 100}%,0,0)`;
      if (num.current) {
        const i = p > 0.98 ? count : Math.min(count, Math.round(x / step.current) + 1);
        if (i !== shown) {
          shown = i;
          num.current.textContent = pad(i);
        }
      }
      if (prev.current) prev.current.disabled = x <= 2;
      if (next.current) next.current.disabled = x >= max - 2;
    };

    const measure = () => {
      max = el.scrollWidth - el.clientWidth;
      ratio = Math.max(0.08, Math.min(1, el.scrollWidth ? el.clientWidth / el.scrollWidth : 1));
      const a = el.children[0] as HTMLElement | undefined;
      const b = el.children[1] as HTMLElement | undefined;
      step.current = a && b ? Math.max(1, b.offsetLeft - a.offsetLeft) : el.clientWidth || 1;
      const scrollable = max > 1;
      box.toggleAttribute("data-static", !scrollable);
      if (scrollable) el.setAttribute("tabindex", "0");
      else el.removeAttribute("tabindex");
      if (thumb.current) thumb.current.style.width = `${ratio * 100}%`;
      paint();
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    for (const c of Array.from(el.children)) ro.observe(c);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [count]);

  const go = (dir: 1 | -1) => {
    const el = list.current;
    if (!el) return;
    const perView = Math.max(1, Math.floor((el.clientWidth + 1) / step.current));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * perView * step.current, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div ref={root} className={cn("mt-4 flex items-center gap-4 data-static:hidden", className)}>
      {progress && (
        <span aria-hidden className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-line-2">
          <span
            ref={thumb}
            className="absolute inset-y-0 left-0 rounded-full bg-fg will-change-transform"
            style={{ width: `${estimate * 100}%` }}
          />
        </span>
      )}
      {counter && (
        <span aria-hidden className="tnum shrink-0 text-[0.8125rem] text-fg-3">
          <span ref={num} className="text-fg">
            01
          </span>{" "}
          / {pad(count)}
        </span>
      )}
      {arrows && (
        <span className={cn("hidden shrink-0 gap-2 pointer-fine:flex", !progress && !counter && "ml-auto")}>
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              ref={dir < 0 ? prev : next}
              type="button"
              aria-controls={listId}
              aria-label={`${dir < 0 ? "Previous" : "Next"}: ${label}`}
              disabled={dir < 0}
              onClick={() => go(dir)}
              className="grid size-11 place-items-center rounded-[4px] border border-line-2 text-fg-2 transition-colors duration-hover ease-hover hover:border-line-3 hover:text-fg disabled:pointer-events-none disabled:opacity-35"
            >
              {dir < 0 ? (
                <ArrowLeft aria-hidden className="size-4" />
              ) : (
                <ArrowRight aria-hidden className="size-4" />
              )}
            </button>
          ))}
        </span>
      )}
    </div>
  );
}
