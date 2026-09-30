/**
 * GSAP registration — import ONLY from "use client" components.
 * (No "use client" here: registration is SSR-safe, and the directive would
 * turn these exports into client references for server importers.)
 *
 * The shared bundle carries only core + ScrollTrigger + useGSAP. SplitText
 * (and CustomEase, which nothing uses today) load on first use through
 * loadSplitText() / loadCustomEase(), so they stay out of every route's
 * first-load JS.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { SplitText as SplitTextClass } from "gsap/SplitText";
import type { CustomEase as CustomEaseClass } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: "expo.out", duration: 0.9 });

// Don't recalc every trigger when the mobile URL bar shows/hides
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, useGSAP };
export type SplitText = SplitTextClass;

/** Media query every scroll/text animation must live under */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/* ——— After-paint queue ———
 * useGSAP runs in a layout effect, i.e. inside React's hydration commit: on
 * the home page that put ~20 ScrollTrigger/SplitText setups (with their
 * forced style + layout) into one 170 ms task on a 4×-throttled phone.
 * Setups queued here run once the page has painted, in idle time, a few
 * per task and in queue order (= document order, which keeps pins ahead
 * of the triggers below them). The browser's own first style/layout pass
 * then happens in its rendering step instead of being forced inside ours.
 * Worst case (a busy main thread) a setup waits TIMEOUT ms. */
type Job = () => void;
const jobs: Job[] = [];
let pumping = false;
const TIMEOUT = 500;
/** keep each slice well under a 50 ms long task on a slow phone */
const SLICE_MS = 12;

type IdleWindow = Window & {
  requestIdleCallback?: (cb: (d: { timeRemaining(): number; didTimeout: boolean }) => void, o?: { timeout: number }) => number;
};

function pump(deadline?: { timeRemaining(): number; didTimeout: boolean }) {
  pumping = false;
  const t0 = performance.now();
  const left = () =>
    deadline && !deadline.didTimeout ? deadline.timeRemaining() > 4 : performance.now() - t0 < SLICE_MS;
  do {
    const job = jobs.shift();
    if (!job) return;
    try {
      job();
    } catch (err) {
      // one broken setup must not strand the rest of the queue
      setTimeout(() => {
        throw err;
      });
    }
  } while (jobs.length && left());
  schedule();
}

function schedule() {
  if (pumping || !jobs.length) return;
  pumping = true;
  const w = window as IdleWindow;
  if (w.requestIdleCallback) w.requestIdleCallback(pump, { timeout: TIMEOUT });
  else setTimeout(pump, 16); // Safari: no requestIdleCallback
}

/** Run `job` after first paint, in idle time (FIFO). Returns a cancel function. */
export function afterPaint(job: Job): () => void {
  if (typeof window === "undefined") return () => {};
  let live = true;
  jobs.push(() => {
    if (live) job();
  });
  schedule();
  return () => {
    live = false;
  };
}

type GSAPFn = (context: gsap.Context, contextSafe?: <T extends Function>(func: T) => T) => unknown;

/**
 * useGSAP whose setup waits for afterPaint(). Same contract: everything the
 * setup creates (tweens, ScrollTriggers, matchMedia, SplitText) and any
 * cleanup it returns belong to the component's context and are reverted on
 * unmount; an unmount before the setup ran cancels it. Use it for below-the-
 * fold / scroll-driven motion only — anything visible at first paint must
 * not depend on JS at all.
 */
export function useGSAPAfterPaint(setup: GSAPFn, config: Parameters<typeof useGSAP>[1] = {}) {
  return useGSAP((context, contextSafe) => {
    const run = contextSafe!(() => setup(context, contextSafe));
    return afterPaint(() => void run());
  }, config);
}

let splitText: Promise<typeof SplitTextClass> | undefined;
/** SplitText on demand (registered once, cached) */
export function loadSplitText(): Promise<typeof SplitTextClass> {
  splitText ??= import("gsap/SplitText").then(({ SplitText }) => {
    gsap.registerPlugin(SplitText);
    return SplitText;
  });
  splitText.catch(() => (splitText = undefined)); // allow a retry after a failed chunk load
  return splitText;
}

let customEase: Promise<typeof CustomEaseClass> | undefined;
/** CustomEase on demand; also defines ease: "apple" (Apple's UI curve) */
export function loadCustomEase(): Promise<typeof CustomEaseClass> {
  customEase ??= import("gsap/CustomEase").then(({ CustomEase }) => {
    gsap.registerPlugin(CustomEase);
    CustomEase.create("apple", "0.28,0.11,0.32,1");
    return CustomEase;
  });
  customEase.catch(() => (customEase = undefined));
  return customEase;
}
