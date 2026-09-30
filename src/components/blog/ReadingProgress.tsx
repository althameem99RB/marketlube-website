"use client";

/**
 * Article reading-progress bar — a 2px rule in the topic colour pinned to
 * the top edge, scaled (transform only) by how far the wrapped article has
 * been read. Geometry is cached (ResizeObserver) so a scroll only does
 * arithmetic + one transform write per frame; nothing runs while the page
 * isn't scrolling. Wraps the server-rendered article; children stay
 * Server Components.
 */
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export function ReadingProgress({
  children,
  className,
  color = "var(--acc, #f5f7ff)",
  style,
}: {
  children: ReactNode;
  className?: string;
  color?: string;
  style?: CSSProperties;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const b = bar.current;
    if (!el || !b) return;
    let start = 0;
    let span = 1;
    let raf = 0;

    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress runs from the article top at 35% of the viewport to its end at 85%
      start = r.top + window.scrollY - vh * 0.35;
      span = Math.max(1, r.height - vh * 0.5);
      paint();
    };
    const paint = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, (window.scrollY - start) / span));
      b.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <>
      <div
        ref={bar}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[2px] origin-left"
        style={{ background: color, transform: "scaleX(0)" }}
      />
      <div ref={wrap} className={className} style={style}>
        {children}
      </div>
    </>
  );
}
