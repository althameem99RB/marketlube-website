"use client";

/**
 * Which view of the website portfolio shows: the landing page (always in the document, the page Google reads) or
 * the slides over it. One small store the dock, the hero's button and the slides share.
 *
 * The address says which: /website-portfolio?view=slides#7 opens slide 7, so a shared link opens the same view and
 * slide. Opening from the page pushes one history entry (Back returns to the page); closing goes back to it, or,
 * when the slides were the first thing opened, replaces the address. The two views follow each other: the slides
 * open on the section in the middle of the screen ([data-pf-slide] on each landing section) and the page comes back
 * scrolled to the slide you left.
 */
import { useSyncExternalStore } from "react";

export type ViewState = { slides: boolean; /** the slide to open on (0-based) */ at: number; closing: boolean };

let state: ViewState = { slides: false, at: 0, closing: false };
const subs = new Set<() => void>();
const SERVER: ViewState = state;
let pushed = false;

function set(next: Partial<ViewState>) {
  state = { ...state, ...next };
  subs.forEach((f) => f());
}

export function useView(): ViewState {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => state,
    () => SERVER,
  );
}

export const wantsSlides = () => /[?&]view=slides(?:&|$)/.test(location.search);

/** The slide whose landing section holds the middle of the screen (the hero's, 0, at the top) */
export function slideAtScreen(): number {
  const mid = window.innerHeight / 2;
  let best = 0;
  for (const el of document.querySelectorAll<HTMLElement>("[data-pf-slide]")) {
    const r = el.getBoundingClientRect();
    if (r.top <= mid) best = Number(el.dataset.pfSlide) || 0;
    else break;
  }
  return best;
}

export function openSlides(at = slideAtScreen()) {
  if (state.slides) return;
  const url = `${location.pathname}?view=slides${at > 0 ? `#${at + 1}` : ""}`;
  history.pushState(history.state, "", url);
  pushed = true;
  set({ slides: true, at, closing: false });
}

/** Open from the address (a shared ?view=slides link, or Forward) */
export function openFromAddress() {
  if (state.slides) return;
  const n = parseInt(location.hash.slice(1), 10);
  set({ slides: true, at: n >= 1 ? n - 1 : 0, closing: false });
}

/** The slides report where they are, so Back (or a close) lands the page on that slide's section */
export function noteSlide(index: number) {
  // in place on purpose: nothing re-renders for it, it is read when the slides close
  state.at = index;
}

/** Close on the page, scrolled to the section of the slide you were on (after the deck's exit, 0.42 s) */
export function closeSlides(index: number) {
  if (!state.slides || state.closing) return;
  set({ closing: true, at: index });
  const quick = matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(() => {
    if (pushed) {
      pushed = false;
      // back to the page's own entry; SlidesHost's popstate finishes the close
      history.back();
    } else {
      history.replaceState(history.state, "", location.pathname);
      finishClose();
    }
  }, quick ? 0 : 420);
}

/** How the page scrolls to a section: SlidesHost registers Lenis's scrollTo (the page's smooth scroll) */
let scroller: (el: HTMLElement, top: number) => void = (_el, top) => window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
export function setScroller(fn: typeof scroller) {
  scroller = fn;
}

/** The address left ?view=slides (Back, or closeSlides): drop the slides and land on their section */
export function finishClose() {
  // a Back between two places on the page (an anchor) is not ours
  if (!state.slides) return;
  const at = state.at;
  set({ slides: false, closing: false });
  pushed = false;
  // after the deck has gone and the page can scroll again
  requestAnimationFrame(() => {
    const el = document.querySelector<HTMLElement>(`[data-pf-slide="${at}"]`);
    if (!el) return;
    const top = at === 0 ? 0 : Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
    scroller(el, top);
  });
}
