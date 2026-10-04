"use client";

/**
 * One-at-a-time reel player. Wraps a list whose items hold
 * <video data-reel data-src poster preload="none">. Only ONE video ever
 * loads/decodes: the "current" reel among those at least 60% on screen.
 * When it ends, the next visible reel takes over; hovering a phone
 * (fine pointers) plays that one at once. Nothing plays offscreen or
 * under reduced motion (posters only), and everything pauses while the
 * tab is hidden. The playing <li> gets [data-playing]; its scrub bar
 * follows `timeupdate` (≈4 Hz, no rAF). No per-frame layout reads —
 * visibility comes from IntersectionObserver. Nothing plays while the film
 * viewer is open (viewer-state.ts).
 */
import { useEffect, useRef, type ReactNode } from "react";
import { FILM_VIEWER_EVENT, filmViewerOpen } from "@/components/film/viewer-state";

export function ReelsPlayer({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    root.setAttribute("data-armed", "");

    const vids = Array.from(root.querySelectorAll<HTMLVideoElement>("video[data-reel]"));
    const items = vids.map((v) => v.closest("li") as HTMLElement | null);
    const bars = items.map((li) => li?.querySelector<HTMLElement>("[data-scrub]") ?? null);
    const visible = new Set<number>();
    let inView = false;
    let current = -1;
    let hovered = -1;

    const play = (i: number) => {
      vids.forEach((v, k) => {
        if (k !== i && !v.paused) v.pause();
        items[k]?.toggleAttribute("data-playing", k === i && inView);
      });
      const v = vids[i];
      if (!v || !inView) return;
      if (!v.getAttribute("src") && v.dataset.src) v.setAttribute("src", v.dataset.src);
      v.muted = true;
      v.play().catch(() => {});
    };

    const pick = (after: number) => {
      if (hovered >= 0) return hovered;
      const vis = [...visible].sort((a, b) => a - b);
      if (!vis.length) return -1;
      return vis.find((i) => i > after) ?? vis[0];
    };

    const update = (advanceFrom?: number) => {
      const keep = current >= 0 && visible.has(current);
      const next =
        hovered >= 0 ? hovered : advanceFrom !== undefined ? pick(advanceFrom) : keep ? current : pick(current);
      if (next !== current) {
        const old = vids[current];
        if (old) old.pause();
        current = next;
      }
      if (current >= 0 && inView) play(current);
      else vids.forEach((v, k) => {
        v.pause();
        items[k]?.removeAttribute("data-playing");
      });
    };

    const itemIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = vids.indexOf(e.target as HTMLVideoElement);
          if (i < 0) continue;
          if (e.intersectionRatio >= 0.6) visible.add(i);
          else visible.delete(i);
        }
        update();
      },
      { threshold: [0, 0.6] },
    );
    vids.forEach((v) => itemIO.observe(v));

    let onScreen = false;
    const sync = () => {
      inView = onScreen && !document.hidden && !filmViewerOpen();
      root.toggleAttribute("data-live", inView);
      update();
    };
    const rootIO = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    rootIO.observe(root);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener(FILM_VIEWER_EVENT, sync);

    const cleanups: (() => void)[] = [];
    vids.forEach((v, i) => {
      const onEnded = () => {
        v.currentTime = 0;
        if (i === current) {
          if (hovered === i) v.play().catch(() => {});
          else update(i);
        }
      };
      const onTime = () => {
        const b = bars[i];
        if (b && v.duration) b.style.transform = `scaleX(${Math.min(1, v.currentTime / v.duration)})`;
      };
      v.addEventListener("ended", onEnded);
      v.addEventListener("timeupdate", onTime);
      cleanups.push(() => {
        v.removeEventListener("ended", onEnded);
        v.removeEventListener("timeupdate", onTime);
      });

      const li = items[i];
      if (!li) return;
      const enter = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        hovered = i;
        update();
      };
      const leave = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        if (hovered === i) hovered = -1;
      };
      li.addEventListener("pointerenter", enter);
      li.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        li.removeEventListener("pointerenter", enter);
        li.removeEventListener("pointerleave", leave);
      });
    });

    return () => {
      itemIO.disconnect();
      rootIO.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener(FILM_VIEWER_EVENT, sync);
      cleanups.forEach((c) => c());
      vids.forEach((v) => v.pause());
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
