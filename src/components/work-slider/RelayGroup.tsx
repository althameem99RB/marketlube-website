"use client";

/**
 * Relay conductor for a section (docs/progress/work-slider-spec.md 3.3):
 * one setTimeout chain, no animation-frame loop. Every `interval` it picks
 * the next cell in DOM order (round robin) that is at least 35% in view,
 * revealed, not under the pointer or keyboard focus, and has 2 or more
 * slides; that cell slides to its next piece of work once the picture has
 * decoded (fetched 1.2 s before its turn). So a section never changes more
 * than one thing at a time, and nothing happens between changes.
 *
 * Asleep while the group's Pause is pressed, the tab is hidden, no cell is
 * in view, and always under reduced motion or on a still device (motionOff).
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MotionGroup, motionOff, onGroupHold, useMotionStore } from "./MotionGroup";
import { onPageHidden } from "./motion-util";
import { RELAY_INTERVAL, RELAY_START } from "./motion-constants";
import { RelayConductor } from "./relay-runtime";

export type { RelayCellApi } from "./relay-runtime";
export { RelayConductor } from "./relay-runtime";

const Ctx = createContext<RelayConductor | null>(null);

export function useRelay(): RelayConductor | null {
  return useContext(Ctx);
}

function Conductor({ interval, start, children }: { interval: number; start: number; children: ReactNode }) {
  const store = useMotionStore();
  const [conductor] = useState(() => new RelayConductor(interval, start));
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => conductor.setOff(motionOff());
    sync();
    mq.addEventListener("change", sync);
    const unHold = onGroupHold(store, (h) => conductor.setHeld(h));
    const unHidden = onPageHidden((h) => conductor.setHidden(h));
    return () => {
      mq.removeEventListener("change", sync);
      unHold();
      unHidden();
      conductor.sleep();
    };
  }, [conductor, store]);
  return <Ctx.Provider value={conductor}>{children}</Ctx.Provider>;
}

/**
 * One relay for a section. Put a <MotionControl /> anywhere inside it (or
 * in an outer <MotionGroup>, whose store it shares).
 */
export function RelayGroup({
  children,
  interval = RELAY_INTERVAL,
  start = RELAY_START,
}: {
  children: ReactNode;
  /** ms between changes */
  interval?: number;
  /** ms before the first change once a cell is in view */
  start?: number;
}) {
  return (
    <MotionGroup>
      <Conductor interval={interval} start={start}>
        {children}
      </Conductor>
    </MotionGroup>
  );
}
