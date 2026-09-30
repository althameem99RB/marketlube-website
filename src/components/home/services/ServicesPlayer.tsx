"use client";

/**
 * Tiny driver for the home services section (no per-frame work):
 * - arms the section ([data-sb-armed]) only when motion is allowed, so
 *   reduced-motion and no-JS users see every tile immediately;
 * - one IntersectionObserver marks each tile [data-sb-seen] once (CSS runs
 *   the reveal);
 * - hosts the section's relay (one tile changes at a time) and the living
 *   sites' relay (one site scrolls at a time), with one Pause for both;
 * - pauses a video tile, if one ever returns, while the tab is hidden.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { afterPaint } from "@/lib/gsap";
import { RelayGroup } from "@/components/work-slider/RelayGroup";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";

export function ServicesPlayer({
  children,
  className,
  labelledBy,
}: {
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  // Arms after first paint, in idle time: the on-screen check below forces a
  // layout, which cost ~15 ms inside a 4×-throttled phone's hydration task.
  // The section sits below the hero, so it is never on screen that early.
  useEffect(() => {
    let stop: (() => void) | undefined;
    const cancel = afterPaint(() => {
      if (ref.current) stop = arm(ref.current);
    });
    return () => {
      cancel();
      stop?.();
    };
  }, []);

  // One relay for the section (one tile changes at a time) and one living site at a time (Web, E-commerce)
  return (
    <section ref={ref} aria-labelledby={labelledBy} className={className}>
      <RelayGroup>
        <SiteScrollGroup mode="relay">{children}</SiteScrollGroup>
      </RelayGroup>
    </section>
  );
}

function arm(root: HTMLElement): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cells = Array.from(root.querySelectorAll<HTMLElement>("[data-sb-cell]"));
  const videos = Array.from(root.querySelectorAll<HTMLVideoElement>("video"));
  const inView = new WeakSet<Element>();

  if (!reduce) {
    // Tiles already on screen when we arm show at once (no flash)
    const vh = window.innerHeight;
    cells.forEach((c) => {
      const r = c.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) c.setAttribute("data-sb-seen", "");
    });
    root.setAttribute("data-sb-armed", "");
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          inView.add(e.target);
          e.target.setAttribute("data-sb-seen", "");
        } else {
          inView.delete(e.target);
        }
      }
    },
    { threshold: 0.25 },
  );
  cells.forEach((c) => io.observe(c));

  const onVisibility = () => {
    videos.forEach((v) => {
      if (document.hidden) v.pause();
      else if (!reduce && inView.has(v.closest("[data-sb-cell]") ?? v)) v.play().catch(() => {});
    });
  };
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    io.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
  };
}
