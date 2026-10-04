"use client";

/**
 * One RAF for everything: Lenis runs on addTick (@/lib/gsap), i.e. on a
 * shared requestAnimationFrame loop until GSAP lands and on GSAP's ticker
 * from then on, and Lenis feeds ScrollTrigger. GSAP is fetched after first
 * paint by the first motion that needs it (never here: B6), so a route
 * without GSAP motion keeps Lenis on the plain loop. Lenis keeps native
 * scroll, so position:sticky and IntersectionObserver keep working.
 *
 * Feel: lerp 0.16 (was 0.1). Measured with real wheel bursts in Chrome
 * (scratchpad lenis-ab.js): settle after the last wheel event 570 → ~300 ms,
 * the page trails the wheel by ~40% less, and mouse-notch steps are still
 * smoothed ~7× vs native. 0.18+ starts to show the notches again.
 * Touch devices keep native scrolling (syncTouch off), and Lenis's touch
 * listeners are passive (passiveTouch below), so a swipe never waits on
 * script before the page moves. Reduced motion turns
 * wheel smoothing off entirely (Lenis only makes *programmatic* scrolls
 * instant on its own).
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis, { type LenisOptions, type ScrollCallback } from "lenis";
import { LenisContext, useLenis } from "lenis/react";
import { addTick, afterPaint, onGsap, removeTick, ScrollTrigger } from "@/lib/gsap";
import { applyPerfLite } from "@/components/motion/perf";

const REDUCE = "(prefers-reduced-motion: reduce)";

function LenisGsapBridge() {
  const lenis = useLenis(); // undefined on first render, then the instance
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!lenis) return;

    // Lenis rewrites <html>'s class list at every scroll start and stop
    // (lenis-scrolling / lenis-smooth; on touch, 400 ms after the last scroll
    // event). A class change on <html> restyles the whole document here
    // (~2,500 elements, 20–38 ms on an M1, ~95 ms on a 4×-throttled phone:
    // the typography plugin's `[class~=not-prose] *` selectors make Chrome
    // invalidate the entire subtree on any class change), so every gesture
    // started and ended with a dropped frame. Only lenis-stopped /
    // lenis-locked do anything (globals.css): html is already
    // scroll-behavior: auto and the site has no <iframe>, so the
    // scrolling/smooth classes are never mirrored, and a class is only
    // touched when it really flips. (If an iframe is ever embedded, give it
    // pointer-events: none while scrolling from a Lenis "scroll" listener.)
    const inst = lenis as unknown as { updateClassName: () => void };
    const ownClassWriter = Object.prototype.hasOwnProperty.call(inst, "updateClassName")
      ? inst.updateClassName
      : undefined;
    const cl = lenis.rootElement.classList;
    const setClass = (name: string, on: boolean) => {
      if (cl.contains(name) !== on) cl.toggle(name, on);
    };
    inst.updateClassName = () => {
      setClass("lenis", true);
      setClass("lenis-stopped", lenis.isStopped);
      setClass("lenis-locked", lenis.isLocked);
    };
    inst.updateClassName();
    setClass("lenis-scrolling", false);
    setClass("lenis-smooth", false);

    // Lenis feeds ScrollTrigger once GSAP is in (its frame moves onto
    // gsap.ticker by itself: addTick in SmoothScroll below)
    let offScroll: (() => void) | undefined;
    const offGsap = onGsap((c) => {
      offScroll = lenis.on("scroll", c.ScrollTrigger.update);
      c.gsap.ticker.lagSmoothing(0);
    });

    // Reduced motion → native wheel scrolling; follows live OS changes
    const mq = window.matchMedia(REDUCE);
    const syncMotionPref = () => {
      lenis.options.smoothWheel = !mq.matches;
    };
    syncMotionPref();
    mq.addEventListener("change", syncMotionPref);

    return () => {
      offGsap();
      offScroll?.();
      mq.removeEventListener("change", syncMotionPref);
      if (ownClassWriter) inst.updateClassName = ownClassWriter;
      else delete (inst as { updateClassName?: () => void }).updateClassName;
    };
  }, [lenis]);

  // Route change → jump to top and re-measure every trigger. Skips the first
  // page (keeps reload scroll restoration and #hash landings intact) and any
  // navigation that lands on a #hash (Next scrolls to it natively).
  // (ScrollTrigger.refresh() is a no-op until GSAP is in: no trigger exists.)
  useEffect(() => {
    if (!lenis) return;
    if (lastPath.current === null || lastPath.current === pathname) {
      lastPath.current = pathname;
      return;
    }
    lastPath.current = pathname;
    if (!window.location.hash) lenis.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [pathname, lenis]);

  useEffect(() => {
    // Low-end devices: no backdrop blur / WebGL (usually already set by the
    // inline <head> script in layout.tsx)
    applyPerfLite();
    // Poppins landing changes line lengths → re-measure once, only if the
    // fonts weren't already in when we mounted
    const fonts = document.fonts;
    if (!fonts || fonts.status === "loaded") return;
    let live = true;
    fonts.ready.then(() => {
      if (live) ScrollTrigger.refresh();
    });
    return () => {
      live = false;
    };
  }, []);

  return null;
}

/**
 * Lenis provider. Same context as lenis/react's <ReactLenis root> (so
 * useLenis() works unchanged everywhere), but the instance is created after
 * first paint, in idle time (afterPaint): creating it inside the hydration
 * effects forced the page's first full style recalc (~43 ms on a
 * 4×-throttled phone, `get actualScroll`) and re-rendered every useLenis()
 * consumer in the same long task. Until it exists the page scrolls natively
 * and consumers see `undefined`, exactly as on ReactLenis's first render.
 */
const LENIS_OPTIONS: LenisOptions = {
  autoRaf: false, // addTick drives it (one RAF: the shared loop, then gsap.ticker)
  lerp: 0.16,
  smoothWheel: true,
  syncTouch: false, // phones keep native momentum scrolling
  anchors: true,
  stopInertiaOnNavigate: true,
};

type Entry = { callback: ScrollCallback; priority: number };

/** Lenis's touch input (its VirtualScroll: private in the types, a plain field at runtime) */
type TouchInput = {
  element: EventTarget;
  onTouchStart: (e: TouchEvent) => void;
  onTouchMove: (e: TouchEvent) => void;
  onTouchEnd: (e: TouchEvent) => void;
};

/**
 * A vertical swipe scrolls the page at once, wherever it starts (founder, 3 Oct 2026: the home
 * case-study rail and the closing card "sticking" on an iPhone). Lenis listens to touchstart and
 * touchmove on window with { passive: false }, only so it can cancel them (syncTouch, off here,
 * or while it is stopped). A non-passive touch listener on window makes every touch wait for the
 * main thread before the page may scroll (WebKit asks the page first, Chrome blocks too), so a
 * swipe that lands while a section boots its movers or decodes a capture stuck under the finger.
 * The same handlers go back on as passive listeners: Lenis still learns that a touch took over
 * (it stops a running scrollTo), and a touch never waits on script. While Lenis is stopped (the
 * menu sheet, a lightbox) a touch skips it, so it never tries to cancel a passive event: those
 * layers scroll themselves (data-lenis-prevent) and html.lenis-stopped holds the page.
 * Returns the undo (run it before lenis.destroy()).
 */
function passiveTouch(lenis: Lenis): () => void {
  const vs = (lenis as unknown as { virtualScroll?: Partial<TouchInput> }).virtualScroll;
  const el = vs?.element;
  if (!el || !vs.onTouchStart || !vs.onTouchMove || !vs.onTouchEnd) return () => {};
  const handlers: [string, (e: TouchEvent) => void][] = [
    ["touchstart", vs.onTouchStart],
    ["touchmove", vs.onTouchMove],
    ["touchend", vs.onTouchEnd],
  ];
  const added: [string, EventListener][] = [];
  for (const [type, fn] of handlers) {
    el.removeEventListener(type, fn as EventListener, false);
    const passive = ((e: TouchEvent) => {
      if (!lenis.isStopped && !lenis.isLocked) fn(e);
    }) as EventListener;
    el.addEventListener(type, passive, { passive: true });
    added.push([type, passive]);
  }
  return () => {
    for (const [type, fn] of added) el.removeEventListener(type, fn, false);
  };
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis>();
  const callbacks = useRef<Entry[]>([]);

  const addCallback = useCallback((callback: ScrollCallback, priority: number) => {
    callbacks.current = [...callbacks.current, { callback, priority }].sort((a, b) => a.priority - b.priority);
  }, []);
  const removeCallback = useCallback((callback: ScrollCallback) => {
    callbacks.current = callbacks.current.filter((c) => c.callback !== callback);
  }, []);

  useEffect(() => {
    let inst: Lenis | undefined;
    let undoTouch = () => {};
    // One clock across the switch from the shared loop to gsap.ticker
    // (their `time` arguments differ): Lenis only needs its deltas
    const tick = () => inst?.raf(performance.now());
    const cancel = afterPaint(() => {
      inst = new Lenis(LENIS_OPTIONS);
      undoTouch = passiveTouch(inst);
      addTick(tick);
      setLenis(inst);
    });
    return () => {
      cancel();
      removeTick(tick);
      undoTouch();
      inst?.destroy();
      setLenis(undefined);
    };
  }, []);

  useEffect(() => {
    if (!lenis) return;
    const onScroll: ScrollCallback = (l) => {
      for (const { callback } of callbacks.current) callback(l);
    };
    lenis.on("scroll", onScroll);
    return () => lenis.off("scroll", onScroll);
  }, [lenis]);

  // lenis/react types the instance as always present; it is undefined until created, as in ReactLenis
  const value = useMemo(
    () => ({ lenis: lenis as Lenis, addCallback, removeCallback }),
    [lenis, addCallback, removeCallback],
  );

  return (
    <LenisContext.Provider value={value}>
      <LenisGsapBridge />
      {children}
    </LenisContext.Provider>
  );
}
