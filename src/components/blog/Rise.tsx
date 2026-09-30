"use client";

/**
 * Once-only entrance for a list/grid: arms the host, then one shared
 * IntersectionObserver flips `data-in` the first time it is seen (CSS in
 * rise.module.css animates the children — transform/opacity only).
 * Reduced motion never arms. Hosts already on screen skip the entrance.
 */
import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import s from "./rise.module.css";

let io: IntersectionObserver | null = null;
const seen = (entries: IntersectionObserverEntry[]) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    e.target.setAttribute("data-in", "");
    io?.unobserve(e.target);
  }
};

export function Rise({ as: Tag = "div", className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // one read at mount: content already in view never hides
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    io ??= new IntersectionObserver(seen, { rootMargin: "0px 0px -8% 0px" });
    el.setAttribute("data-armed", "");
    io.observe(el);
    return () => io?.unobserve(el);
  }, []);

  return (
    <Tag ref={ref} className={cn(s.host, className)}>
      {children}
    </Tag>
  );
}
