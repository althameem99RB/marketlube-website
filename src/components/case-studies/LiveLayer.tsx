"use client";

/**
 * A website we built, alive over its own still (docs/progress/site-scroll-api.md
 * section 6, the founder's H19): the case-study hero and the hub cards.
 *
 * The still underneath stays the poster, the alt text and the LCP, exactly
 * as before. This layer adds the living capture (SiteScroll, frame "bare")
 * only after the page's load event plus an idle moment, and never under
 * reduced motion, on lite devices or with Save-Data (they keep the still).
 * It fills the still's own box, so it can never be a larger paint than the
 * still and never shifts the layout, and it stays invisible until its
 * capture has decoded, then fades in (the first screen of the same page, so
 * the swap reads as the page coming to life). Decorative: aria-hidden.
 *
 * LiveControl: the quiet Pause for the caption line, visible only while a
 * living layer can run, its space held from the start (put both inside one
 * MotionGroup).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import type { ClientSite } from "@/lib/work-slides";
import { cn } from "@/lib/cn";
import { MotionControl, motionOff } from "@/components/work-slider/MotionGroup";
import { SiteScroll } from "@/components/work-slider/SiteScroll";

type Idle = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

function saveData(): boolean {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(c?.saveData) || window.matchMedia("(prefers-reduced-data: reduce)").matches;
}

/** true once the page has loaded and gone idle, where motion is allowed */
function useLiveOn(): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (motionOff() || saveData()) return;
    const w = window as Idle;
    let idle = 0;
    let timer = 0;
    const arm = () => {
      if (w.requestIdleCallback) idle = w.requestIdleCallback(() => setOn(true), { timeout: 1500 });
      else timer = window.setTimeout(() => setOn(true), 300);
    };
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
    return () => {
      window.removeEventListener("load", arm);
      if (idle && w.cancelIdleCallback) w.cancelIdleCallback(idle);
      window.clearTimeout(timer);
    };
  }, []);
  return on;
}

export function LiveLayer({ site, sizes, className }: { site: ClientSite; sizes: string; className?: string }) {
  const on = useLiveOn();
  const ref = useRef<HTMLDivElement>(null);
  // Rendered once and never again: a re-render would hand SiteScroll a fresh
  // innerHTML object, and React would swap the page image out from under
  // the running scroll. So the reveal below touches the DOM, not state.
  const scroll = useMemo(() => <SiteScroll site={site} frame="bare" aspect="fill" sizes={sizes} />, [site, sizes]);

  useEffect(() => {
    const box = on ? ref.current : null;
    const img = box?.querySelector("img");
    if (!box || !img) return;
    let dead = false;
    const reveal = () => {
      if (!dead) box.style.opacity = "1";
    };
    const ready = () => {
      img.decode().then(reveal, () => {
        if (img.complete && img.naturalWidth > 0) reveal();
      });
    };
    if (img.complete && img.naturalWidth > 0) ready();
    else img.addEventListener("load", ready, { once: true });
    return () => {
      dead = true;
      img.removeEventListener("load", ready);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div
      ref={ref}
      aria-hidden
      className={cn("absolute inset-0 opacity-0 transition-opacity duration-[260ms] ease-linear", className)}
    >
      {scroll}
    </div>
  );
}

/**
 * The caption line's Pause / Play, usable only where a living layer runs.
 * It is in the markup from the first paint, invisible (so it can't be
 * focused or read out) until the layer can run: its width is reserved, so
 * the caption never re-wraps and nothing below it moves when it appears.
 * Reduced motion and lite devices hide it outright (.ctrl display: none).
 */
export function LiveControl({ className }: { className?: string }) {
  const on = useLiveOn();
  return <MotionControl label="the site preview" className={cn(className, !on && "invisible")} />;
}
