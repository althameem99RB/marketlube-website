/**
 * GSAP for the site's motion, fetched after first paint. Import ONLY from
 * "use client" code. (No "use client" here: the directive would turn these
 * exports into client references for server importers.)
 *
 * Nothing in this file imports GSAP itself (B6: scroll-animation libraries
 * stay out of every route's first-load JS). Imported here at module level,
 * GSAP + ScrollTrigger (44.6 KB gz) rode in the root layout's bundle, so
 * every route downloaded and ran them before its first paint, and
 * Lighthouse's simulated LCP counted them (r4 perf gate: /services/branding
 * 3715 ms against a 3598 budget, 3543 with that chunk blocked). Now
 * loadGsap() fetches ./gsap-core (registration and defaults included) once,
 * when the first motion that needs it asks, after the page has painted.
 * Routes with no GSAP motion never fetch it.
 *
 * The API keeps its names, so call sites are unchanged:
 * - useGSAP / useGSAPAfterPaint: same contract as @gsap/react's useGSAP (one
 *   gsap.context per component, scope, dependencies, revert on unmount);
 *   the setup runs once GSAP is in. Anything visible at first paint must not
 *   depend on it (it never did): [data-reveal] and [data-split] blocks are
 *   shown as is under reduced motion, without JS (layout.tsx noscript) and
 *   when the chunk fails to load (data-motion-failed, globals.css).
 * - gsap, ScrollTrigger: live bindings, set the moment GSAP lands. Use them
 *   inside those setups, after `await loadGsap()`, or in code that can only
 *   run later than both. Until then `gsap` is undefined, and `ScrollTrigger`
 *   is a stand-in whose refresh() and update() do nothing (no trigger
 *   exists yet to re-measure; a trigger measures the page when it is made).
 * - addTick / removeTick: one RAF for per-frame work (Lenis, a drift's
 *   drag): GSAP's ticker once GSAP is in, a shared requestAnimationFrame
 *   loop before that; callbacks move over on their own. Use deltaMs, not
 *   time (the clock changes at the switch).
 * - afterPaint: needs no GSAP.
 *
 * SplitText (and CustomEase, which nothing uses today) load on first use
 * through loadSplitText() / loadCustomEase().
 */
import { useEffect, useLayoutEffect, useRef } from "react";
import type { ScrollTrigger as ScrollTriggerClass } from "gsap/ScrollTrigger";
import type { SplitText as SplitTextClass } from "gsap/SplitText";
import type { CustomEase as CustomEaseClass } from "gsap/CustomEase";

export type SplitText = SplitTextClass;
/** Instance type, as with the class export this module used to re-export */
export type ScrollTrigger = ScrollTriggerClass;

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

/** One callback's error must not strand the rest (rethrown outside, so it still reaches the console) */
function runSafe(fn: () => void) {
  try {
    fn();
  } catch (err) {
    setTimeout(() => {
      throw err;
    });
  }
}

function pump(deadline?: { timeRemaining(): number; didTimeout: boolean }) {
  pumping = false;
  const t0 = performance.now();
  const left = () =>
    deadline && !deadline.didTimeout ? deadline.timeRemaining() > 4 : performance.now() - t0 < SLICE_MS;
  do {
    const job = jobs.shift();
    if (!job) return;
    runSafe(job);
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

/* ——— The loader ——— */
export interface GsapCore {
  gsap: GSAP;
  ScrollTrigger: typeof ScrollTriggerClass;
}

/** Until GSAP lands: re-measuring is a no-op while no trigger exists */
const ST_STAND_IN = { refresh() {}, update() {} };

/** Live binding: undefined until GSAP lands (see the header) */
export let gsap = undefined as unknown as GSAP;
/** Live binding: a stand-in (refresh/update only) until GSAP lands (see the header) */
export let ScrollTrigger = ST_STAND_IN as unknown as typeof ScrollTriggerClass;

let core: GsapCore | undefined;
let loading: Promise<GsapCore> | undefined;
const waiting = new Set<(c: GsapCore) => void>();

/** GSAP if it is already in; never fetches it */
export function gsapIfLoaded(): GsapCore | undefined {
  return core;
}

/**
 * Fetch GSAP + ScrollTrigger (memoized; after a failed fetch the next call
 * tries again). Call it after first paint: whenGsap() and the hooks do.
 */
export function loadGsap(): Promise<GsapCore> {
  if (core) return Promise.resolve(core);
  if (!loading) {
    loading = import("./gsap-core").then((mod) => {
      const c: GsapCore = { gsap: mod.gsap, ScrollTrigger: mod.ScrollTrigger };
      core = c;
      gsap = c.gsap;
      ScrollTrigger = c.ScrollTrigger;
      moveTicks(c);
      for (const cb of [...waiting]) {
        waiting.delete(cb);
        runSafe(() => cb(c));
      }
      return c;
    });
    loading.catch(() => {
      loading = undefined;
      // whatever was waiting for GSAP to reveal it is shown as is (globals.css)
      if (typeof document !== "undefined") document.documentElement.setAttribute("data-motion-failed", "");
    });
  }
  return loading;
}

/** Call `cb` the moment GSAP lands (right away if it is in). Never fetches it. Returns an unsubscribe. */
export function onGsap(cb: (c: GsapCore) => void): () => void {
  if (core) {
    cb(core);
    return () => {};
  }
  waiting.add(cb);
  return () => {
    waiting.delete(cb);
  };
}

/**
 * Run `cb` with GSAP: right away if it is in, else once loadGsap() (started
 * after first paint, in idle time) has fetched it. Returns a cancel function.
 */
export function whenGsap(cb: (c: GsapCore) => void): () => void {
  if (core) {
    cb(core);
    return () => {};
  }
  const off = onGsap(cb);
  const cancel = afterPaint(() => {
    loadGsap().catch(() => {}); // a failure is handled in loadGsap; a later call retries
  });
  return () => {
    off();
    cancel();
  };
}

/* ——— One RAF ——— */
export type Tick = (time: number, deltaMs: number) => void;
const ownTicks = new Set<Tick>();
let rafId = 0;
let lastT = 0;

function ownLoop(now: number) {
  const dt = lastT ? now - lastT : 1000 / 60;
  lastT = now;
  for (const fn of [...ownTicks]) runSafe(() => fn(now / 1000, dt));
  rafId = ownTicks.size ? requestAnimationFrame(ownLoop) : 0;
  if (!rafId) lastT = 0;
}

function moveTicks(c: GsapCore) {
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  lastT = 0;
  for (const fn of ownTicks) c.gsap.ticker.add(fn);
  ownTicks.clear();
}

/** Run `fn` every frame: on gsap.ticker once GSAP is in, on a shared RAF loop before (moved over when it lands) */
export function addTick(fn: Tick): void {
  if (core) {
    core.gsap.ticker.add(fn);
    return;
  }
  ownTicks.add(fn);
  if (!rafId && typeof requestAnimationFrame === "function") rafId = requestAnimationFrame(ownLoop);
}

export function removeTick(fn: Tick): void {
  if (ownTicks.delete(fn)) return;
  core?.gsap.ticker.remove(fn);
}

/* ——— Hooks ——— */
type ContextSafe = <T extends Function>(func: T) => T;
type GSAPFn = (context: gsap.Context, contextSafe?: ContextSafe) => unknown;
interface GSAPConfig {
  scope?: { current: Element | null } | Element | string;
  dependencies?: unknown[];
  revertOnUpdate?: boolean;
}

const useIsoLayoutEffect = typeof document !== "undefined" ? useLayoutEffect : useEffect;
const NO_DEPS: unknown[] = [];

/**
 * @gsap/react's useGSAP, minus the static GSAP import: everything the
 * callback creates (tweens, ScrollTriggers, matchMedia, SplitText) and any
 * function it returns belong to the component's gsap.context, reverted on
 * unmount (and on each dependency change when there are no dependencies or
 * revertOnUpdate is set, as in @gsap/react). The callback runs inside the
 * layout effect when GSAP is already in (a client-side navigation), else as
 * soon as it lands; an unmount before then cancels it.
 */
export function useGSAP(callback: GSAPFn, config: GSAPConfig | unknown[] = {}): void {
  const cfg: GSAPConfig = Array.isArray(config) ? { dependencies: config } : config;
  const { scope, revertOnUpdate } = cfg;
  const dependencies = cfg.dependencies ?? NO_DEPS;
  const ctx = useRef<gsap.Context | null>(null);
  const deferCleanup = dependencies.length > 0 && !revertOnUpdate;

  // Unmount: revert everything (declared first, so it is in place before the setup can run)
  useIsoLayoutEffect(
    () => () => {
      ctx.current?.revert();
      ctx.current = null;
    },
    NO_DEPS,
  );

  useIsoLayoutEffect(() => {
    const cancel = whenGsap((c) => {
      ctx.current ??= c.gsap.context(() => {}, scope);
      ctx.current.add(callback, scope);
    });
    return () => {
      cancel();
      if (!deferCleanup) ctx.current?.revert();
    };
    // the caller's dependencies, as in @gsap/react
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}

/**
 * useGSAP whose setup also waits for afterPaint(). Same contract: everything
 * the setup creates and any cleanup it returns belong to the component's
 * context and are reverted on unmount; an unmount before the setup ran
 * cancels it. Use it for below-the-fold / scroll-driven motion only:
 * anything visible at first paint must not depend on JS at all.
 */
export function useGSAPAfterPaint(setup: GSAPFn, config: GSAPConfig = {}): void {
  useGSAP((context, contextSafe) => {
    const run = contextSafe!(() => setup(context, contextSafe));
    return afterPaint(() => void run());
  }, config);
}

let splitText: Promise<typeof SplitTextClass> | undefined;
/** SplitText on demand (registered once, cached; brings GSAP in if it is not yet) */
export function loadSplitText(): Promise<typeof SplitTextClass> {
  splitText ??= Promise.all([loadGsap(), import("gsap/SplitText")]).then(([c, { SplitText }]) => {
    c.gsap.registerPlugin(SplitText);
    return SplitText;
  });
  splitText.catch(() => (splitText = undefined)); // allow a retry after a failed chunk load
  return splitText;
}

let customEase: Promise<typeof CustomEaseClass> | undefined;
/** CustomEase on demand; also defines ease: "apple" (Apple's UI curve) */
export function loadCustomEase(): Promise<typeof CustomEaseClass> {
  customEase ??= Promise.all([loadGsap(), import("gsap/CustomEase")]).then(([c, { CustomEase }]) => {
    c.gsap.registerPlugin(CustomEase);
    CustomEase.create("apple", "0.28,0.11,0.32,1");
    return CustomEase;
  });
  customEase.catch(() => (customEase = undefined));
  return customEase;
}
