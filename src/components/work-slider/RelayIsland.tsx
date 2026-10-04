"use client";

/**
 * The lazy island for a relay section (docs/progress/work-slider-spec.md
 * 3.3, section 10 #8): the section's markup is server HTML (./static.tsx:
 * each cell's first piece, a living capture's first screen, the Pause
 * button), and this tiny component is all the page loads up front. It
 * wires the Pause button at hydration and, once the section is about a
 * screen away, loads the relay and site-scroll runtime (./island-runtime.ts)
 * and hands it the rest of the work as data. Renders one hidden span.
 *
 * Put it inside the element that carries `data-motion-group`: every
 * [data-relay-i] cell, [data-site-i] frame and static Pause button inside
 * that element belongs to this group.
 *
 * `afterLoad` (a group in the first screen, like a hero wall): the runtime
 * loads only after the page's load event and an idle moment, so it never
 * competes with the page's own first paint and hydration.
 */
import { useEffect, useRef } from "react";
import type { ClientSite } from "@/lib/work-slides";
import type { LayerSlide } from "./relay";
import { wireControls } from "./motion-store";

export type RelayIslandData = {
  /** each cell's slides, by its data-relay-i */
  cells: LayerSlide[][];
  /** each living frame's sites, by its data-site-i (one scrolls at a time) */
  sites?: ClientSite[][];
  /** ms between changes */
  interval?: number;
  /** ms before the first change once a cell is in view */
  start?: number;
};

type Idle = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };

/** `fn` once the page has loaded and gone idle; returns the cancel */
function afterLoadIdle(fn: () => void): () => void {
  const w = window as Idle;
  let id = 0;
  let t: ReturnType<typeof setTimeout> | undefined;
  const idle = () => {
    if (w.requestIdleCallback) id = w.requestIdleCallback(fn, { timeout: 2000 });
    else t = setTimeout(fn, 300);
  };
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
  return () => {
    window.removeEventListener("load", idle);
    if (id) w.cancelIdleCallback?.(id);
    clearTimeout(t);
  };
}

export function RelayIsland({ afterLoad = false, ...props }: RelayIslandData & { afterLoad?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-motion-group]");
    if (!root) return;
    const unwire = wireControls(root);
    let stop: (() => void) | undefined;
    let cancelWait: (() => void) | undefined;
    let dead = false;
    // the movers load only when the section is about a screen away (never in the first load)
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        // deferred first frames (RelayFrame `defer`) get their pictures now: sizes and srcset before src
        for (const img of Array.from(root.querySelectorAll<HTMLImageElement>("img[data-src]"))) {
          const { src = "", srcset, sizes } = img.dataset;
          if (sizes) img.sizes = sizes;
          if (srcset) img.srcset = srcset;
          img.src = src;
          img.removeAttribute("data-src");
          img.removeAttribute("data-srcset");
          img.removeAttribute("data-sizes");
        }
        const boot = () =>
          void import("./island-runtime").then(({ bootRelayIsland }) => {
            if (!dead) stop = bootRelayIsland(root, props);
          });
        if (afterLoad) cancelWait = afterLoadIdle(boot);
        else boot();
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(root);
    return () => {
      dead = true;
      io.disconnect();
      cancelWait?.();
      unwire();
      stop?.();
    };
    // the island's data comes from the server and never changes on the client
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <span ref={ref} hidden />;
}

/**
 * The lazy island for a group of living stills (./LiveStill.tsx: LiveSlot,
 * LivePause). It lives in this module, which every page with a relay wall
 * already loads, so a page that renders none (its sections show no website
 * we built) adds no chunk and no request to its first load (/services/branding
 * paid 1.4 KB gz and a request for it, perf budget 2 Oct 2026); where it
 * renders, ./live-still-island.ts loads right after hydration and does the
 * rest (the group, its Pause, the runtime after load and idle). Renders one
 * hidden span. Remount it (React `key`) when the slots in its group change
 * (a filtered grid): the old runtime stops and the new one fills the new slots.
 */
export function LiveStillIsland() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let dead = false;
    let stop: (() => void) | undefined;
    void import("./live-still-island").then(({ bootLiveIsland }) => {
      if (!dead && ref.current) stop = bootLiveIsland(ref.current);
    });
    return () => {
      dead = true;
      stop?.();
    };
  }, []);
  return <span ref={ref} hidden />;
}
