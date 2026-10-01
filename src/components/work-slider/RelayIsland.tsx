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

export function RelayIsland(props: RelayIslandData) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-motion-group]");
    if (!root) return;
    const unwire = wireControls(root);
    let stop: (() => void) | undefined;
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
        void import("./island-runtime").then(({ bootRelayIsland }) => {
          if (!dead) stop = bootRelayIsland(root, props);
        });
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(root);
    return () => {
      dead = true;
      io.disconnect();
      unwire();
      stop?.();
    };
    // the island's data comes from the server and never changes on the client
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <span ref={ref} hidden />;
}
