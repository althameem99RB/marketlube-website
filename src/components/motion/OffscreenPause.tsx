"use client";

/**
 * Pauses every CSS keyframe animation inside page sections that are well
 * off screen. Chrome keeps ticking CSS animations it can't see: measured on
 * the home page, offscreen loops (stat comets, pulses, scanners, marquees,
 * bobbing mockups) cost a style recalc every frame, ~400+/s, wherever you
 * were parked. One IntersectionObserver watches the top-level blocks
 * (`#main > *` and the site footer) and toggles `data-offscreen` on them.
 *
 * Only the elements that are actually animating get paused: on the way out
 * each running CSS animation's element gets `data-anim-paused` (globals.css
 * sets `animation-play-state: paused` on it and its ::before/::after), and
 * loses it on the way back; a loop that only starts while its block is away
 * is caught by its animationstart. The old `[data-offscreen] *` rule
 * restyled the whole block to pause one loop (home hero: 468 elements, 6 ms
 * on an M1 and 23–34 ms on a slow phone, mid-scroll).
 *
 * Only CSS animations are affected — GSAP, Motion (WAAPI/JS) and
 * transitions are not. A block counts as offscreen once it's more than
 * half a viewport away, so anything scrolling in is already running.
 * Opt a subtree out with `data-anim-always`.
 */
import { useEffect } from "react";
import { afterPaint } from "@/lib/gsap";

const PAUSED = "data-anim-paused";

export function OffscreenPause() {
  // Wakes after first paint, in idle time: nothing is off screen yet that
  // needs pausing, and it keeps the observer setup out of hydration.
  useEffect(() => {
    let stop: (() => void) | undefined;
    const cancel = afterPaint(() => {
      stop = start();
    });
    return () => {
      cancel();
      stop?.();
    };
  }, []);

  return null;
}

function start(): (() => void) | undefined {
  const main = document.getElementById("main");
  if (!main || !("IntersectionObserver" in window)) return undefined;
  const canList = typeof Element.prototype.getAnimations === "function" && typeof CSSAnimation !== "undefined";

  /** block → the elements this block's pause marked */
  const marked = new Map<Element, Element[]>();
  const pause = (block: Element) => {
    if (!canList || marked.has(block)) return;
    const els = new Set<Element>();
    for (const a of block.getAnimations({ subtree: true })) {
      if (!(a instanceof CSSAnimation) || a.playState !== "running") continue;
      const t = (a.effect as KeyframeEffect | null)?.target;
      if (t instanceof Element && !t.closest("[data-anim-always]")) els.add(t);
    }
    for (const el of els) el.setAttribute(PAUSED, "");
    marked.set(block, [...els]);
  };
  const resume = (block: Element) => {
    const els = marked.get(block);
    if (!els) return;
    marked.delete(block);
    for (const el of els) el.removeAttribute(PAUSED);
  };

  // A loop that starts once its block is already off screen (a client-only
  // mount, an animation-delay) is caught as it starts
  const onStart = (ev: AnimationEvent) => {
    const t = ev.target;
    if (!(t instanceof Element) || t.hasAttribute(PAUSED)) return;
    const block = t.closest("[data-offscreen]");
    const els = block ? marked.get(block) : undefined;
    if (!els || t.closest("[data-anim-always]")) return;
    t.setAttribute(PAUSED, "");
    els.push(t);
  };
  if (canList) document.addEventListener("animationstart", onStart);

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) {
          delete el.dataset.offscreen;
          resume(el);
        } else {
          el.dataset.offscreen = "";
          pause(el);
        }
      }
    },
    { rootMargin: "50% 0px 50% 0px" },
  );

  const watched = new Set<Element>();
  const sync = () => {
    const now = new Set<Element>([
      ...Array.from(main.children),
      ...Array.from(document.querySelectorAll("[data-site-footer]")),
    ]);
    for (const el of watched) {
      if (!now.has(el)) {
        io.unobserve(el);
        watched.delete(el);
        resume(el);
      }
    }
    for (const el of now) {
      if (!watched.has(el)) {
        io.observe(el);
        watched.add(el);
      }
    }
  };
  sync();

  // Route changes (and pin-spacers) swap main's children: re-observe
  const mo = new MutationObserver(sync);
  mo.observe(main, { childList: true });

  return () => {
    document.removeEventListener("animationstart", onStart);
    mo.disconnect();
    io.disconnect();
    for (const el of watched) {
      delete (el as HTMLElement).dataset.offscreen;
      resume(el);
    }
  };
}
