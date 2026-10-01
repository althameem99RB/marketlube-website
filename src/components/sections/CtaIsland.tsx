"use client";

/**
 * The closing card's only first-load JavaScript (the card itself is server
 * HTML, CTABand.tsx). It does three small things at hydration:
 *   - the card's one short entrance (opacity and transform, 0.6 s), armed
 *     only while the card is still below the fold, so it is never blanked;
 *     the movers' gate opens 700 ms after it has played;
 *   - wires the card's Pause button (an early press is never lost);
 *   - once the card is about a screen away, loads the movers
 *     (./cta-runtime.ts) and hands them their data.
 * Renders one hidden span.
 */
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { setGate, wireControls } from "@/components/work-slider/motion-store";
import type { ClientSite } from "@/lib/work-slides";
import type { Ask } from "./cta-asks";
import type { MoreSlide } from "./cta-runtime";

export function CtaIsland({
  phones,
  asks,
  more = [],
  sizes = "",
}: {
  phones: ClientSite[];
  asks: Ask[];
  /** the column's pieces past the server HTML's first few (the runtime adds them) */
  more?: MoreSlide[];
  /** the column's image sizes */
  sizes?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const router = useRouter();

  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-cta]");
    if (!root) return;
    const unwire = wireControls(root);
    let dead = false;
    let stop: (() => void) | undefined;
    let t: ReturnType<typeof setTimeout> | undefined;
    const open = (ms: number) => {
      clearTimeout(t);
      t = setTimeout(() => setGate(root, false), ms);
    };

    // the entrance (CSS in cta.module.css: [data-armed] hides, [data-on] shows)
    let entrance: IntersectionObserver | undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setGate(root, false);
    else {
      let first = true;
      const io = new IntersectionObserver(
        ([e]) => {
          if (first) {
            first = false;
            // armed only while the card is still below the fold; on screen or scrolled past, it stays put
            if (!e.isIntersecting && e.boundingClientRect.top > 0) root.setAttribute("data-armed", "");
            else {
              io.disconnect();
              open(700);
            }
            return;
          }
          if (!e.isIntersecting) return;
          root.setAttribute("data-on", "");
          io.disconnect();
          open(700);
        },
        { threshold: 0.2 },
      );
      io.observe(root);
      entrance = io;
    }

    // the movers load only when the card is about a screen away (never in the first load)
    const near = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        near.disconnect();
        void import("./cta-runtime").then(({ bootCta }) => {
          if (!dead) stop = bootCta(root, { phones, asks, more, sizes }, (href) => router.push(href));
        });
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(root);

    return () => {
      dead = true;
      entrance?.disconnect();
      near.disconnect();
      clearTimeout(t);
      unwire();
      stop?.();
    };
    // server data, fixed for the page; the router is stable
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <span ref={ref} hidden />;
}
