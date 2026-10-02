"use client";

/**
 * Arms a block for a CSS entrance and flips it on once it scrolls into view.
 * Pre-states are written against `[data-armed]:not([data-in])` (see
 * case.module.css), so SSR, no-JS and reduced-motion users always get the
 * finished block. Blocks already on screen at hydration are never armed —
 * no hide-then-show flash. One rect read at mount, no per-frame work.
 */
import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

export function InView({
  as: Tag = "div",
  children,
  className,
  style,
  id,
  attrs,
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  /** extra DOM attributes (e.g. data-rail-track / aria-label for a phone rail) */
  attrs?: Record<string, string | number | undefined>;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // A block still waiting to render (CvDefer, phones) is off screen by definition: arm it
    // without a rect read, which would force its skipped layout now
    const waiting = typeof el.checkVisibility === "function" && !el.checkVisibility({ contentVisibilityAuto: true });
    if (!waiting && el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.setAttribute("data-in", "");
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} style={style} id={id} {...attrs}>
      {children}
    </Tag>
  );
}
