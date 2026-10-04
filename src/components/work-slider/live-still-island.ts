/**
 * What a LiveStillIsland does (./RelayIsland.tsx renders the island; this
 * module loads only where one renders, right after hydration, so a page whose
 * sections show no living still never fetches it: /services/branding's first
 * load, perf budget 2 Oct 2026). It finds the island's group, wires the
 * group's own Pause and, only where motion is allowed, waits for the page's
 * load event, an idle moment and the group being about a screen away before
 * it loads ./live-still-runtime.ts. A capture therefore never competes with
 * the page's own first load, and the stills stay the posters and the LCP.
 *
 * Its group: the closest [data-motion-group] when the section already runs
 * a relay island (RelayIsland wires that group's Pause; the living stills
 * follow the same Pause, so a section keeps one control), else the closest
 * [data-live-group] with its own LivePause. The Pause stays invisible until
 * the runtime starts (LivePause), so wiring it here, a moment after
 * hydration, never loses a press.
 */
import { PAUSE_EVENT, motionOff } from "./motion-store";

type Idle = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/** Save-Data or a reduced-data preference: the stills stay stills (no tall captures over a metered link) */
function lowData(): boolean {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(c?.saveData) || window.matchMedia("(prefers-reduced-data: reduce)").matches;
}

/**
 * The group's own Pause buttons ([data-live-ctrl]): a press flips data-paused
 * on the group and the buttons (their word and glyph follow it, work-slider.css
 * .ws-staticCtrl) and tells the runtime's store (motion-store.ts bindStore).
 */
function wire(root: HTMLElement): () => void {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-live-ctrl]"));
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

/** Boot the island whose (hidden) span is `self`; returns the stop */
export function bootLiveIsland(self: HTMLElement): () => void {
  const root = self.closest<HTMLElement>("[data-motion-group]") ?? self.closest<HTMLElement>("[data-live-group]");
  if (!root || !root.querySelector("[data-live]") || lowData()) return () => {};
  const unwire = wire(root);
  const w = window as Idle;
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  let dead = false;
  let armed = false;
  let idle = 0;
  let timer = 0;
  let io: IntersectionObserver | null = null;
  let stop: (() => void) | undefined;
  const boot = () => {
    if (dead) return;
    void import("./live-still-runtime").then(({ bootLiveStills }) => {
      if (!dead) stop = bootLiveStills(root);
    });
  };
  // after the load event and an idle moment (the LiveLayer rule): the page's own first load comes first
  const afterLoad = () => {
    if (w.requestIdleCallback) idle = w.requestIdleCallback(boot, { timeout: 1500 });
    else timer = window.setTimeout(boot, 300);
  };
  const arm = () => {
    if (armed || motionOff()) return;
    armed = true;
    mq.removeEventListener("change", arm);
    io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io?.disconnect();
        if (document.readyState === "complete") afterLoad();
        else window.addEventListener("load", afterLoad, { once: true });
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(root);
  };
  // reduced motion now: nothing loads; switched off later, the stills come alive then
  if (motionOff()) mq.addEventListener("change", arm);
  else arm();
  return () => {
    dead = true;
    mq.removeEventListener("change", arm);
    io?.disconnect();
    window.removeEventListener("load", afterLoad);
    if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
    window.clearTimeout(timer);
    unwire();
    stop?.();
  };
}
