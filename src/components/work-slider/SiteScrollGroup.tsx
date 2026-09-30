"use client";

/**
 * Coordinates living captures (docs/progress/site-scroll-api.md 3.5):
 *   relay: one member scrolls at a time in a section (the most visible
 *          starts; at its bottom hold the baton passes to the next member in
 *          view, in page order); members waiting show their top, still.
 *   sync:  a desktop and a phone frame of the same page start, hold, change
 *          site and restart together, each travelling its own distance in
 *          the same time. The pair counts as one mover everywhere.
 * The group follows the nearest MotionGroup's Pause (control="external").
 *
 * The engine (./scroll-motion.ts) is loaded on demand, when the first frame
 * nears the viewport: no page carries it in its first load.
 */
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { motionOff, onGroupHold, useMotionStore } from "./MotionGroup";
import type { Core, CoreMode } from "./scroll-motion";

/** Wire a core to motion settings, the page and a group's Pause; returns the cleanup */
export function runCore(core: Core, store: ReturnType<typeof useMotionStore>): () => void {
  core.start();
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sync = () => core.setOff(motionOff());
  sync();
  mq.addEventListener("change", sync);
  const unHold = onGroupHold(store, (h) => core.setUser(h));
  return () => {
    mq.removeEventListener("change", sync);
    unHold();
    core.destroy();
  };
}

/** What members see: the group's core, once the engine has loaded */
export class ScrollGroup {
  private core: Core | null = null;
  private waiters: ((c: Core) => void)[] = [];
  private loading = false;
  constructor(
    readonly mode: Exclude<CoreMode, "solo">,
    private boot: () => void,
  ) {}
  /** A member is near the viewport: load the engine (once) and hand over the core */
  ready(): Promise<Core> {
    if (this.core) return Promise.resolve(this.core);
    if (!this.loading) {
      this.loading = true;
      this.boot();
    }
    return new Promise((r) => this.waiters.push(r));
  }
  set(core: Core | null) {
    this.core = core;
    if (!core) {
      this.loading = false;
      return;
    }
    const w = this.waiters;
    this.waiters = [];
    for (const f of w) f(core);
  }
}

const Ctx = createContext<ScrollGroup | null>(null);

export function useScrollGroup(): ScrollGroup | null {
  return useContext(Ctx);
}

export function SiteScrollGroup({ mode = "relay", children }: { mode?: Exclude<CoreMode, "solo">; children: ReactNode }) {
  const store = useMotionStore();
  const [want, setWant] = useState(0);
  const [group] = useState(() => new ScrollGroup(mode, () => setWant((n) => n + 1)));
  useEffect(() => {
    if (!want) return;
    let dead = false;
    let stop: (() => void) | undefined;
    void import("./scroll-motion").then(({ Core }) => {
      if (dead) return;
      const core = new Core(mode);
      stop = runCore(core, store);
      group.set(core);
    });
    return () => {
      dead = true;
      group.set(null);
      stop?.();
    };
  }, [want, group, mode, store]);
  return <Ctx.Provider value={group}>{children}</Ctx.Provider>;
}
