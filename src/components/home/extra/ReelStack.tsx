"use client";

/**
 * Stack of landscape films that crossfade into each other. Only ONE clip
 * ever loads/decodes/plays — the active one — and only while the stack
 * is at least half on screen and the tab is visible; never under reduced
 * motion (poster only). Sources are
 * picked on mount: a sharper 1600w/q:good cut on desktop, 960w below.
 * The progress rAF runs only while the active clip is actually playing
 * and in view; it hands time to the parent (which writes straight to
 * the DOM — no re-render per frame). Inactive layers are visibility-
 * hidden after their fade so they drop out of compositing. Nothing plays
 * while the film viewer is open (viewer-state.ts).
 */
import { useEffect, useRef, useState } from "react";
import { FILM_VIEWER_EVENT, filmViewerOpen } from "@/components/film/viewer-state";
import { cn } from "@/lib/cn";
import { isGone } from "@/lib/gone-media";

export type Clip = { src: string; srcLg: string; poster: string; alt: string };

export function ReelStack({
  clips,
  active,
  onEnded,
  onTime,
  onInView,
  className,
}: {
  clips: Clip[];
  active: number;
  onEnded: () => void;
  onTime?: (t: number, duration: number) => void;
  onInView?: (inView: boolean) => void;
  className?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const st = useRef({ active, inView: false, reduce: false, lg: false, raf: 0 });
  const cb = useRef({ onEnded, onTime, onInView });
  cb.current = { onEnded, onTime, onInView };
  // Posters load only for clips that have been shown (the first one up front),
  // and only once the stack is within a viewport of the screen: a <video
  // poster> is fetched at page load wherever it sits (the 1280w showreel
  // poster was ~43 KB of a phone's pre-scroll bytes, three sections down).
  const [seen, setSeen] = useState<Set<number>>(() => new Set([active]));
  const [near, setNear] = useState(false);

  const stopLoop = () => {
    cancelAnimationFrame(st.current.raf);
    st.current.raf = 0;
  };
  const startLoop = () => {
    if (st.current.raf || !cb.current.onTime) return;
    const loop = () => {
      const v = vids.current[st.current.active];
      if (!v || v.paused || !st.current.inView) {
        st.current.raf = 0;
        return;
      }
      if (v.duration) cb.current.onTime?.(v.currentTime, v.duration);
      st.current.raf = requestAnimationFrame(loop);
    };
    st.current.raf = requestAnimationFrame(loop);
  };

  const sync = () => {
    const s = st.current;
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === s.active && s.inView && !s.reduce) {
        const src = s.lg ? clips[i].srcLg : clips[i].src;
        // a film whose file went with Cloudinary (src/lib/gone-media.ts) stays on its poster block
        if (isGone(src)) return;
        if (!v.getAttribute("src")) v.setAttribute("src", src);
        v.play().catch(() => {});
      } else if (!v.paused) {
        v.pause();
      }
    });
  };

  useEffect(() => {
    const s = st.current;
    s.reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    s.lg = window.matchMedia("(min-width: 1024px)").matches;
    const el = wrap.current;
    if (!el) return;
    // Plays only while at least half on screen (so it never overlaps the
    // next section's reel) and the tab is visible
    let half = false;
    const apply = () => {
      const live = half && !document.hidden && !filmViewerOpen();
      if (live === s.inView) return;
      s.inView = live;
      cb.current.onInView?.(live);
      if (!live) stopLoop();
      sync();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        half = e.isIntersecting && e.intersectionRatio >= 0.5;
        apply();
      },
      { threshold: [0, 0.5] },
    );
    io.observe(el);
    const nearIo = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        nearIo.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    nearIo.observe(el);
    document.addEventListener("visibilitychange", apply);
    window.addEventListener(FILM_VIEWER_EVENT, apply);
    return () => {
      io.disconnect();
      nearIo.disconnect();
      document.removeEventListener("visibilitychange", apply);
      window.removeEventListener(FILM_VIEWER_EVENT, apply);
      stopLoop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    st.current.active = active;
    setSeen((prev) => (prev.has(active) ? prev : new Set(prev).add(active)));
    const v = vids.current[active];
    if (v && v.getAttribute("src")) v.currentTime = 0;
    cb.current.onTime?.(0, 1);
    sync();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return (
    <div ref={wrap} className={cn("relative", className)}>
      {clips.map((c, i) => {
        const on = i === active;
        return (
          <video
            key={c.srcLg}
            ref={(el) => {
              vids.current[i] = el;
            }}
            className={cn(
              "absolute inset-0 size-full object-cover transition-[opacity,visibility] duration-500 ease-[var(--ease-out-quint)]",
              on ? "visible opacity-100" : "invisible opacity-0",
            )}
            poster={near && seen.has(i) ? c.poster : undefined}
            muted
            playsInline
            preload="none"
            aria-label={c.alt}
            aria-hidden={!on}
            onPlay={() => {
              if (i === st.current.active) startLoop();
            }}
            onEnded={() => {
              if (i !== st.current.active) return;
              if (clips.length > 1) cb.current.onEnded();
              else {
                const v = vids.current[i];
                if (v) {
                  v.currentTime = 0;
                  v.play().catch(() => {});
                }
              }
            }}
          />
        );
      })}
    </div>
  );
}
