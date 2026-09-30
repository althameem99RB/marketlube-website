"use client";

/**
 * Drives the process story (lg and up) with two IntersectionObservers — no
 * scroll listeners, no per-frame layout reads:
 *   • reveal:  a chapter gets [data-on] the first time it enters the
 *              viewport (its colour block + pictures animate in, once);
 *   • current: the chapter crossing a thin band at the middle of the
 *              screen gets [data-current]; the index rail mirrors it
 *              (on / done / next).
 * Arms the section only when motion is allowed, so reduced-motion and
 * no-JS users get every visual in its final state. Nothing loops.
 * Below lg the chapters are a swipe rail shown in their final state (the
 * reveal and focus styles are lg-only), so the tracker stays asleep there
 * and wakes if the window grows past lg.
 */
import { useEffect, useRef, type ReactNode } from "react";

const WIDE = "(min-width: 1024px)";

/** Arms the story; returns its cleanup */
function arm(root: HTMLElement): (() => void) | undefined {
  const chapters = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
  const items = Array.from(root.querySelectorAll<HTMLElement>("[data-rail-item]"));
  if (!chapters.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    chapters.forEach((c) => c.setAttribute("data-on", ""));
    return;
  }
  root.setAttribute("data-armed", "");

  let active = -1;
  const setActive = (i: number) => {
    if (i === active || i < 0) return;
    active = i;
    chapters.forEach((c, k) => c.toggleAttribute("data-current", k === i));
    items.forEach((it, k) => it.setAttribute("data-state", k < i ? "done" : k === i ? "on" : "next"));
  };

  const reveal = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.setAttribute("data-on", "");
        reveal.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );
  const band = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) setActive(chapters.indexOf(e.target as HTMLElement));
      }
    },
    { rootMargin: "-46% 0px -53% 0px", threshold: 0 },
  );
  chapters.forEach((c) => {
    reveal.observe(c);
    band.observe(c);
  });
  setActive(0);

  return () => {
    reveal.disconnect();
    band.disconnect();
    root.removeAttribute("data-armed");
  };
}

export function ProcessTracker({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const wide = window.matchMedia(WIDE);
    let off: (() => void) | undefined;
    const sync = () => {
      off?.();
      off = wide.matches ? arm(root) : undefined;
    };
    sync();
    wide.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      off?.();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
