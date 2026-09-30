"use client";

/**
 * The sideways-scrolling region around an article table (see Table in
 * mdx-components). While more of the table sits off the right edge it sets
 * `data-more` on its parent, which fades that edge in (opacity only); at
 * the end the fade goes. A passive scroll listener schedules one rAF read
 * of scrollLeft per frame at most; widths come from a ResizeObserver, never
 * per frame. Without JS the table still scrolls and the phone hint shows.
 */
import { useEffect, useRef, type ReactNode } from "react";

export function TableScroll({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const box = el?.parentElement;
    if (!el || !box) return;
    let raf = 0;
    let max = 0;
    const paint = () => {
      raf = 0;
      box.toggleAttribute("data-more", max > 2 && el.scrollLeft < max - 2);
    };
    const measure = () => {
      max = el.scrollWidth - el.clientWidth;
      paint();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      role="region"
      aria-label="Table (scrolls sideways on small screens)"
      tabIndex={0}
      className={className}
    >
      {children}
    </div>
  );
}
