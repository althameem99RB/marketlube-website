"use client";

/**
 * useHeaderHidden — the shared "is the site header tucked away?" signal.
 *
 *   const hidden = useHeaderHidden();          // React: true while hidden
 *   const off = subscribeHeaderHidden((h) => …) // DOM code: returns unsubscribe
 *   isHeaderHidden()                            // last known value
 *
 * The header (Header.tsx) is the single source of truth: its Lenis scroll
 * handler toggles `data-hidden` (scrolled down past 240 px) and `data-open`
 * (a mega panel or the phone sheet is open — never hidden then). This module
 * watches those two attributes with ONE MutationObserver shared by every
 * consumer: no scroll listener, no rAF loop, no layout reads, and consumers
 * re-render only when the value flips. Sticky bars therefore move in step
 * with the header instead of re-deriving their own thresholds.
 *
 * CSS-only alternative (no JS at all): stick with `top: var(--chrome-top)`.
 * globals.css flips that token from nav height + safe-area to the safe-area
 * alone while `header[data-hidden]` is set.
 *
 * Usage (a sticky filter bar that follows the header):
 *   const hidden = useHeaderHidden();
 *   <div className={cn("sticky top-0 transition-transform duration-[420ms] ease-[var(--ease-apple)]",
 *     hidden ? "translate-y-0" : "translate-y-[var(--nav-h)]")}>…</div>
 */
import { useSyncExternalStore } from "react";

type Listener = (hidden: boolean) => void;

const listeners = new Set<Listener>();
let hidden = false;
let observer: MutationObserver | null = null;
let header: HTMLElement | null = null;

function findHeader(): HTMLElement | null {
  return (
    document.querySelector<HTMLElement>("header[data-site-header]") ?? document.querySelector<HTMLElement>("body header")
  );
}

function read(el: HTMLElement) {
  return el.hasAttribute("data-hidden") && !el.hasAttribute("data-open");
}

function start() {
  header = findHeader();
  if (!header) return;
  hidden = read(header);
  observer = new MutationObserver(() => {
    const next = header ? read(header) : false;
    if (next === hidden) return;
    hidden = next;
    listeners.forEach((fn) => fn(hidden));
  });
  observer.observe(header, { attributes: true, attributeFilter: ["data-hidden", "data-open"] });
}

function stop() {
  observer?.disconnect();
  observer = null;
  header = null;
}

/** Subscribe outside React. The callback gets the new value on every flip. */
export function subscribeHeaderHidden(fn: Listener): () => void {
  listeners.add(fn);
  if (!observer) start();
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0) stop();
  };
}

/** Last known value (false until something subscribes, and on the server). */
export function isHeaderHidden() {
  return hidden;
}

const getServerSnapshot = () => false;

/** True while the site header is hidden (scrolled down, nothing open). */
export function useHeaderHidden(): boolean {
  return useSyncExternalStore(subscribeHeaderHidden, isHeaderHidden, getServerSnapshot);
}
