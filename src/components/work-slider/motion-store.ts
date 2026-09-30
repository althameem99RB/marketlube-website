/**
 * The pause state of a group of movers (a card or a section), no React.
 * MotionGroup.tsx puts one in React context for client components; the lazy
 * islands (server markup + a small client island that loads the movers on
 * demand) bind one to their group's element instead, so the group's server-
 * rendered Pause button and its movers share it (bindStore below).
 */

type Listener = () => void;

export class MotionStore {
  paused = false;
  gated = false;
  private subs = new Set<Listener>();
  get held() {
    return this.paused || this.gated;
  }
  setPaused(p: boolean) {
    if (p === this.paused) return;
    this.paused = p;
    this.emit();
  }
  setGated(g: boolean) {
    if (g === this.gated) return;
    this.gated = g;
    this.emit();
  }
  subscribe(fn: Listener) {
    this.subs.add(fn);
    return () => {
      this.subs.delete(fn);
    };
  }
  private emit() {
    for (const fn of this.subs) fn();
  }
}

/** Subscribe a mover to its group's hold (paused or gated); calls back at once with the current value */
export function onGroupHold(store: MotionStore | null, fn: (held: boolean) => void): () => void {
  if (!store) {
    fn(false);
    return () => {};
  }
  let last: boolean | undefined;
  const run = () => {
    if (store.held === last) return;
    last = store.held;
    fn(store.held);
  };
  run();
  return store.subscribe(run);
}

/** Reduced motion, a lite device or ?motion=off (the verifiers' switch): nothing auto-moves */
export function motionOff(): boolean {
  if (typeof window === "undefined") return true;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.dataset.perf === "lite" ||
    new URLSearchParams(window.location.search).get("motion") === "off"
  );
}

/* ———————— Island groups: the store lives on the group's element ———————— */

/** The group root's attributes: data-paused (the Pause is pressed), data-gated (movers wait) */
export const PAUSE_EVENT = "motionpause";
export const GATE_EVENT = "motiongate";

/**
 * A store that follows an island group's element: its server-rendered Pause
 * buttons toggle `data-paused` on the root (wired by the island at
 * hydration, before any mover loads, so an early press is never lost) and
 * its owner opens `data-gated`. Returns the store and the unbind.
 */
export function bindStore(root: HTMLElement): { store: MotionStore; unbind: () => void } {
  const store = new MotionStore();
  const sync = () => {
    store.setPaused(root.hasAttribute("data-paused"));
    store.setGated(root.hasAttribute("data-gated"));
  };
  sync();
  root.addEventListener(PAUSE_EVENT, sync);
  root.addEventListener(GATE_EVENT, sync);
  return {
    store,
    unbind: () => {
      root.removeEventListener(PAUSE_EVENT, sync);
      root.removeEventListener(GATE_EVENT, sync);
    },
  };
}

/**
 * Wire a group's server-rendered Pause buttons ([data-motion-ctrl][data-static]):
 * a press flips `data-paused` on the root, the button's word and glyph.
 * Tiny on purpose: it runs at hydration, in the page's first load.
 */
export function wireControls(root: HTMLElement): () => void {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-motion-ctrl][data-static]"));
  const press = () => {
    const p = !root.hasAttribute("data-paused");
    root.toggleAttribute("data-paused", p);
    for (const b of buttons) {
      b.toggleAttribute("data-paused", p);
      const t = b.querySelector("[data-t]");
      if (t) t.textContent = p ? "Play" : "Pause";
    }
    root.dispatchEvent(new Event(PAUSE_EVENT));
  };
  for (const b of buttons) b.addEventListener("click", press);
  return () => {
    for (const b of buttons) b.removeEventListener("click", press);
  };
}

/** Open (or close) an island group's gate */
export function setGate(root: HTMLElement, gated: boolean) {
  if (root.hasAttribute("data-gated") === gated) return;
  root.toggleAttribute("data-gated", gated);
  root.dispatchEvent(new Event(GATE_EVENT));
}
