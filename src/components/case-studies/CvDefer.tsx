"use client";

/**
 * First-load deferral for long pages on phones (speed follow-up, 1 Oct 2026).
 *
 * Blocks marked `cv-defer` (globals.css) skip their layout, paint and image
 * loads while they sit more than about a screen and a half below the
 * screen (content-visibility: auto, phones only). A cold load then lays out
 * and fetches the first screens first: the chapter captures, films and
 * tiles further down no longer compete with the hero image, the fonts and
 * the page's JavaScript, which is what Lighthouse mobile counted in the LCP
 * of the case-study template and /work. A block that nears the screen
 * renders as usual (the browser does that on its own).
 *
 * The deferral is for the first load only. Mount this once per page; it
 * renders nothing. From the first touch, click, wheel or page scroll it
 * releases the blocks one per idle slice, top to bottom (each lays out in
 * its own frame, so there is no long task), and the page ends up exactly as
 * it always was. Not on a timer: a release paints, and a paint during the
 * first seconds would make a fading hero line (/work's intro) a late LCP
 * candidate; after the first input the browser no longer records one.
 * It releases everything at once, for the rest of the visit, by setting
 * data-cv-done on <html>:
 *  - on any link click (an in-page jump such as the chapter rail or "Jump
 *    to the proof", or a client navigation), on any history step and on the
 *    first key press (Tab, arrows), so a jump target, a restored scroll
 *    position or a focus ring always works on the real layout, never on
 *    placeholder heights or a clipped box;
 *  - at once when the page was reached by a client navigation, opened at a
 *    #fragment, reloaded or loaded from history (back/forward);
 *  - before printing.
 * <html> persists across client navigations, so later pages never defer.
 */
import { useLayoutEffect } from "react";

const DONE = "data-cv-done";
const ON = "data-cv-on";
let armed = false;

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
};

export function CvDefer() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (armed || root.hasAttribute(DONE)) return;
    const finish = () => root.setAttribute(DONE, "");
    const nav = performance.getEntriesByType?.("navigation")[0] as PerformanceNavigationTiming | undefined;
    const bare = (url: string) => url.split("#")[0];
    // a reload restores the scroll position too
    if (!nav || bare(nav.name) !== bare(location.href) || location.hash || nav.type !== "navigate") {
      finish();
      return;
    }
    armed = true;

    const w = window as IdleWindow;
    const later = (fn: () => void) => {
      if (w.requestIdleCallback) w.requestIdleCallback(fn, { timeout: 1000 });
      else window.setTimeout(fn, 50);
    };
    const INPUT = ["pointerdown", "touchstart", "wheel"] as const;
    const quiet = () => {
      document.removeEventListener("click", onClick, true);
      for (const t of INPUT) window.removeEventListener(t, begin, true);
      window.removeEventListener("scroll", begin);
      window.removeEventListener("keydown", stop, true);
      window.removeEventListener("popstate", stop);
      window.removeEventListener("hashchange", stop);
      window.removeEventListener("beforeprint", stop);
    };
    function stop() {
      finish();
      quiet();
    }
    function onClick(e: MouseEvent) {
      if ((e.target as Element | null)?.closest?.("a[href]")) stop();
    }
    // One block per idle slice: an idle callback posted from an idle callback waits for the
    // next idle period, so each block lays out in its own frame
    const step = () => {
      if (root.hasAttribute(DONE)) return;
      const next = document.querySelector<HTMLElement>(`.cv-defer:not([${ON}])`);
      if (!next) return stop();
      next.setAttribute(ON, "");
      later(step);
    };
    let started = false;
    function begin() {
      if (started) return;
      started = true;
      for (const t of INPUT) window.removeEventListener(t, begin, true);
      window.removeEventListener("scroll", begin);
      later(step);
    }

    // capture phase on document: ahead of Lenis's anchor handler (window, bubble), which
    // measures the jump target
    document.addEventListener("click", onClick, true);
    for (const t of INPUT) window.addEventListener(t, begin, { capture: true, passive: true });
    // the page's own scroll (not a rail's: element scrolls don't bubble), e.g. a scripted pass
    // that then captures the full page
    window.addEventListener("scroll", begin, { passive: true });
    window.addEventListener("keydown", stop, true);
    window.addEventListener("popstate", stop);
    window.addEventListener("hashchange", stop);
    window.addEventListener("beforeprint", stop);
  }, []);
  return null;
}
