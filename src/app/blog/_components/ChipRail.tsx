"use client";

/**
 * The chip row's scroll container. On phones the row is a single swipe
 * line, so on mount it scrolls the current category chip into view
 * (horizontally only — the page never moves). Links stay server-rendered
 * children. The row's edges fade only where there is more to see:
 * `data-scrolled` (something off the left edge) and `data-end` (nothing
 * more on the right, or the row fits) are set on mount, on resize and at
 * most once a frame while it scrolls; CategoryChips styles them.
 */
import { useEffect, useRef, type ReactNode } from "react";

export function ChipRail({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = ref.current;
    if (!ul) return;
    const active = ul.querySelector<HTMLElement>('[aria-current="page"]');
    if (active && ul.scrollWidth > ul.clientWidth) {
      const li = active.parentElement ?? active;
      ul.scrollLeft = Math.max(0, li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2);
    }
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = ul.scrollWidth - ul.clientWidth;
      ul.toggleAttribute("data-scrolled", max > 2 && ul.scrollLeft > 2);
      ul.toggleAttribute("data-end", ul.scrollLeft >= max - 2);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const ro = new ResizeObserver(paint);
    ro.observe(ul);
    ul.addEventListener("scroll", onScroll, { passive: true });
    paint();
    return () => {
      ro.disconnect();
      ul.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
