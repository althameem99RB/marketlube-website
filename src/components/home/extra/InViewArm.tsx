"use client";

/**
 * Arms a block for CSS-driven motion, the same contract as the process
 * story: pre-animation states only apply under [data-armed] (motion
 * allowed + JS ran), [data-play] is set once the block scrolls into view
 * (entrances run once), and [data-live] toggles while it is on screen so
 * looping animations pause offscreen. Reduced motion / no JS: final state.
 */
import { useEffect, useRef, type ReactNode } from "react";

export function InViewArm({
  children,
  className,
  threshold = 0.3,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  threshold?: number;
  as?: "div" | "dl" | "section" | "ul";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.setAttribute("data-play", "");
      return;
    }
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.setAttribute("data-play", "");
        el.toggleAttribute("data-live", e.isIntersecting);
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} className={className}>
      {children}
    </Tag>
  );
}
