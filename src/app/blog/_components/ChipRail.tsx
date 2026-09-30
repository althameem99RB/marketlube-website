"use client";

/**
 * The chip row's scroll container. On phones the row is a single swipe
 * line, so on mount it scrolls the current category chip into view
 * (horizontally only — the page never moves). Links stay server-rendered
 * children.
 */
import { useEffect, useRef, type ReactNode } from "react";

export function ChipRail({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = ref.current;
    const active = ul?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!ul || !active || ul.scrollWidth <= ul.clientWidth) return;
    const li = active.parentElement ?? active;
    ul.scrollLeft = Math.max(0, li.offsetLeft - (ul.clientWidth - li.offsetWidth) / 2);
  }, []);

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
