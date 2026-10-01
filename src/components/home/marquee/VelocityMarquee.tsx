"use client";

/**
 * Client-logo row shell: a quiet caption line with the pause control, the
 * server-built list plus copies hidden from assistive tech, and the
 * velocity engine (./engine.ts). Reduced motion boots no engine at all;
 * CSS turns the row into a static, centred, wrapped list.
 *
 * Mouse hover stops the row on the first real pointer *move* over it, not
 * on pointerenter: when the page scrolls the row under a resting cursor,
 * Chrome fires pointerenter/over with no movement at all, and the row used
 * to brake to a stop, dim every other mark and restart mid-scroll.
 * `data-hover` (set here) gates the dimming the same way.
 */
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Engine } from "./engine";
import s from "./marquee.module.css";

export function VelocityMarquee({
  list,
  dup,
  caption,
  className,
}: {
  /** The accessible list: the only copy screen readers and Tab reach */
  list: ReactNode;
  /** Same marks, aria-hidden, links out of the tab order */
  dup: ReactNode;
  /** Quiet line above the row (left), next to the pause control (right) */
  caption?: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const leanRef = useRef<HTMLDivElement>(null);
  const eng = useRef<Engine | null>(null);
  const fine = useRef(false);
  const hovering = useRef(false);
  const pausedRef = useRef(false);
  const [copies, setCopies] = useState(2);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const lean = leanRef.current;
    if (!root || !track || !lean) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let dead = false;
    // the engine (the shared drift engine) loads on demand: the row paints still first, then drifts
    const boot = () => {
      eng.current?.destroy();
      eng.current = null;
      if (reduce.matches) return;
      void import("./engine").then(({ createEngine }) => {
        if (dead || reduce.matches || eng.current) return;
        eng.current = createEngine({ root, track, lean, paused: pausedRef.current, onCopies: setCopies });
      });
    };
    const onPointer = () => (fine.current = pointer.matches);
    boot();
    onPointer();
    reduce.addEventListener("change", boot);
    pointer.addEventListener("change", onPointer);
    return () => {
      dead = true;
      reduce.removeEventListener("change", boot);
      pointer.removeEventListener("change", onPointer);
      eng.current?.destroy();
      eng.current = null;
    };
  }, []);

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setPaused(next);
    eng.current?.hold("pause", next);
  };

  return (
    <div ref={rootRef} data-mq className={cn(s.root, className)}>
      <div className={cn("container-x", s.head)}>
        <p className={s.caption}>{caption}</p>
        {/* no aria-pressed: the word itself says what a press does ("Pause" / "Play" client logos) */}
        <button type="button" onClick={togglePause} className={s.ctrl}>
          {paused ? <Play aria-hidden className="size-2.5" fill="currentColor" strokeWidth={0} /> : <Pause aria-hidden className="size-2.5" fill="currentColor" strokeWidth={0} />}
          <span>
            {paused ? "Play" : "Pause"}
            <span className="sr-only"> client logos</span>
          </span>
        </button>
      </div>
      <div
        className={s.viewport}
        onPointerMove={(e) => {
          if (hovering.current || e.pointerType !== "mouse" || !fine.current) return;
          hovering.current = true;
          e.currentTarget.setAttribute("data-hover", "");
          eng.current?.hold("hover", true);
        }}
        onPointerLeave={(e) => {
          hovering.current = false;
          e.currentTarget.removeAttribute("data-hover");
          eng.current?.hold("hover", false);
        }}
        onFocus={(e) => {
          const el = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
          if (el && el.matches(":focus-visible")) eng.current?.focusItem(el);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) eng.current?.focusItem(null);
        }}
      >
        <div ref={leanRef} className={s.lean}>
          <div ref={trackRef} className={s.track}>
            {list}
            {Array.from({ length: copies - 1 }, (_, k) => (
              <Fragment key={k}>{dup}</Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
