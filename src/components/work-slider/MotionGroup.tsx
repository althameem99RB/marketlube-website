"use client";

/**
 * A pause context for a card or a section with several movers (drifts,
 * relays, site scrolls, the asking tile), plus its one visible Pause / Play
 * control (WCAG 2.2.2). Renders no element of its own, so it can wrap any
 * server-rendered markup.
 *
 * `gated`: movers wait while the group is gated (the closing card holds its
 * movers until 700 ms after its entrance has played).
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { MotionStore, motionOff } from "./motion-store";
import s from "./work-slider.classes";

// the store and its helpers are plain TS (./motion-store.ts), shared with the lazy islands
export { MotionStore, onGroupHold, motionOff } from "./motion-store";

const Ctx = createContext<MotionStore | null>(null);

/** The nearest group's store (null outside any group) */
export function useMotionStore(): MotionStore | null {
  return useContext(Ctx);
}

export function MotionGroup({ children, gated = false }: { children: ReactNode; gated?: boolean }) {
  const outer = useContext(Ctx);
  // `gated` is the starting value only; the owner flips it on the store
  const [own] = useState(() => {
    const st = new MotionStore();
    st.gated = gated;
    return st;
  });
  // a nested group shares the outer group's store, so one control pauses everything in it
  return <Ctx.Provider value={outer ?? own}>{children}</Ctx.Provider>;
}

/**
 * The group's Pause / Play button: 13 px text with a 10 px glyph, a 44 px
 * target that adds no height, a hidden suffix naming what it pauses.
 * Hidden under reduced motion and on a still device (Data Saver, 2 GB:
 * motion-store.ts stillDevice), where nothing moves.
 */
const FROM = { sm: s.upSm, md: s.upMd, lg: s.upLg } as const;

export function MotionControl({
  label = "the moving work in this section",
  tone = "dark",
  from,
  className,
}: {
  /** what it pauses, read after "Pause" / "Play" */
  label?: string;
  tone?: "dark" | "cream";
  /** shown only from this width (where the group moves) */
  from?: keyof typeof FROM;
  className?: string;
}) {
  const store = useMotionStore();
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!store) return;
    setPaused(store.paused);
    return store.subscribe(() => setPaused(store.paused));
  }, [store]);
  if (!store) return null;
  return (
    <button
      type="button"
      data-motion-ctrl=""
      // no aria-pressed: the label itself says what a press does ("Pause ..." / "Play ...")
      onClick={() => store.setPaused(!store.paused)}
      className={cn(s.ctrl, tone === "cream" && s.ctrlCream, from && FROM[from], className)}
    >
      {paused ? (
        <Play aria-hidden fill="currentColor" strokeWidth={0} />
      ) : (
        <Pause aria-hidden fill="currentColor" strokeWidth={0} />
      )}
      <span>
        {paused ? "Play" : "Pause"}
        <span className="sr-only"> {label}</span>
      </span>
    </button>
  );
}

/** Runs `boot` now (unless motion is off) and again whenever reduced motion flips; returns the cleanup */
export function whenMotion(boot: () => (() => void) | void): () => void {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let stop: (() => void) | void;
  const sync = () => {
    stop?.();
    stop = motionOff() ? undefined : boot();
  };
  sync();
  mq.addEventListener("change", sync);
  return () => {
    mq.removeEventListener("change", sync);
    stop?.();
  };
}
