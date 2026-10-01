"use client";

/**
 * Driver for a block of AI video tiles (the /ai-videos grid, the home rail).
 * Only tiles with a real film ([data-aiv-film]) have a <video>:
 * - mouse: a film plays muted while the pointer is on it;
 * - touch: the film nearest the middle of the screen plays;
 * - the full-tile toggle (tap / click / Enter) plays or pauses by hand, and
 *   is the only way anything plays under reduced motion;
 * - one film at a time across the page; paused in hidden tabs; the poster
 *   shows until the video is really "playing" (preload="none" = no video
 *   bytes until then).
 * Also arms a one-time entrance per row of tiles (tiles sharing a top): only
 * rows that start below the fold, each playing when it scrolls in, with a
 * short stagger inside the row (never hides SSR / no-JS / reduced-motion
 * content; a grid whose top is on screen still gets its lower rows).
 */
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

let current: HTMLVideoElement | null = null;

function start(v: HTMLVideoElement) {
  if (current && current !== v) halt(current);
  current = v;
  v.muted = true;
  v.play()?.catch(() => {
    if (current === v) current = null;
  });
}

function halt(v: HTMLVideoElement) {
  v.pause();
  if (current === v) current = null;
}

export function AiVideoPlayer({
  as: Tag = "div",
  id,
  className,
  children,
  reveal = true,
}: {
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
  reveal?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Save-Data (or reduced data): no preview starts by itself, on scroll or on hover; the tap toggle still plays one
    const lessData =
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) ||
      window.matchMedia("(prefers-reduced-data: reduce)").matches;
    const cleanups: (() => void)[] = [];

    /* ——— one-time entrance, per row (one rect read per tile at mount) ——— */
    if (reveal && !reduce) {
      const fold = window.innerHeight * 0.92;
      const rows: HTMLElement[][] = [];
      let rowTop = -Infinity;
      for (const el of Array.from(root.children) as HTMLElement[]) {
        const r = el.getBoundingClientRect();
        if (!r.height || r.top < fold) continue; // filtered out, or already on screen: never armed
        if (Math.abs(r.top - rowTop) > 8) {
          rows.push([]);
          rowTop = r.top;
        }
        rows[rows.length - 1].push(el);
      }
      if (rows.length) {
        // any tile of a row coming into view plays the whole row (a rail's
        // off-screen tiles too; a filter that hides a row's first tile can't strand the rest)
        const rowOf = new Map<Element, HTMLElement[]>();
        const io = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              rowOf.get(e.target)?.forEach((el, k) => {
                if (el.hasAttribute("data-in")) return;
                el.style.setProperty("--rd", `${Math.min(k, 6) * 55}ms`);
                el.setAttribute("data-in", "");
                io.unobserve(el);
              });
            }
          },
          { rootMargin: "0px 0px -8% 0px" },
        );
        for (const row of rows) {
          for (const el of row) {
            el.setAttribute("data-armed", "");
            rowOf.set(el, row);
            io.observe(el);
          }
        }
        cleanups.push(() => io.disconnect());
      }
    }

    /* ——— playback ——— */
    const films = Array.from(root.querySelectorAll<HTMLElement>("[data-aiv-film]"));
    if (films.length) {
      const ac = new AbortController();
      const { signal } = ac;
      const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
      const videoOf = new Map<HTMLElement, HTMLVideoElement>();
      const visible = new Set<HTMLElement>();
      const heldPaused = new WeakSet<HTMLVideoElement>(); // paused by hand: no auto-restart until it leaves
      let chosen: HTMLVideoElement | null = null; // started by hand: keeps playing while on screen
      let raf = 0;

      const pick = () => {
        raf = 0;
        if (mouse.matches || reduce || lessData || document.hidden) return;
        if (chosen) {
          const tile = chosen.closest<HTMLElement>("[data-aiv-film]");
          if (tile && visible.has(tile)) return;
          chosen = null;
        }
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        let best: HTMLVideoElement | null = null;
        let bestD = Infinity;
        for (const tile of visible) {
          const r = tile.getBoundingClientRect();
          if (!r.width) continue;
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          if (cx < 0 || cx > vw || Math.abs(cy - vh / 2) > vh * 0.3) continue;
          const d = Math.hypot(cx - vw / 2, cy - vh / 2);
          if (d < bestD) {
            bestD = d;
            best = videoOf.get(tile) ?? null;
          }
        }
        if (best && !heldPaused.has(best)) {
          if (best !== current || best.paused) start(best);
        } else if (current && root.contains(current)) {
          halt(current);
        }
      };
      const schedule = () => {
        if (!raf) raf = requestAnimationFrame(pick);
      };

      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const tile = e.target as HTMLElement;
            if (e.isIntersecting) visible.add(tile);
            else {
              visible.delete(tile);
              const v = videoOf.get(tile);
              if (v) heldPaused.delete(v);
            }
          }
          schedule();
        },
        { threshold: [0, 0.5, 1] },
      );

      for (const tile of films) {
        const v = tile.querySelector("video");
        const btn = tile.querySelector("button");
        if (!v) continue;
        videoOf.set(tile, v);
        io.observe(tile);
        v.addEventListener(
          "playing",
          () => {
            tile.setAttribute("data-playing", "");
            btn?.setAttribute("aria-pressed", "true");
          },
          { signal },
        );
        v.addEventListener(
          "pause",
          () => {
            tile.removeAttribute("data-playing");
            btn?.setAttribute("aria-pressed", "false");
          },
          { signal },
        );
        tile.addEventListener(
          "pointerenter",
          (e) => {
            if (e.pointerType === "mouse" && !reduce && !lessData) start(v);
          },
          { signal },
        );
        tile.addEventListener(
          "pointerleave",
          (e) => {
            if (e.pointerType === "mouse" && chosen !== v) halt(v);
          },
          { signal },
        );
        btn?.addEventListener(
          "click",
          () => {
            if (v.paused) {
              heldPaused.delete(v);
              chosen = v;
              start(v);
            } else {
              heldPaused.add(v);
              if (chosen === v) chosen = null;
              halt(v);
            }
          },
          { signal },
        );
      }

      window.addEventListener("scroll", schedule, { passive: true, capture: true, signal });
      window.addEventListener("resize", schedule, { passive: true, signal });
      document.addEventListener(
        "visibilitychange",
        () => {
          if (document.hidden) {
            if (current && root.contains(current)) halt(current);
          } else schedule();
        },
        { signal },
      );

      cleanups.push(() => {
        ac.abort();
        io.disconnect();
        cancelAnimationFrame(raf);
        if (current && root.contains(current)) halt(current);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [reveal]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
