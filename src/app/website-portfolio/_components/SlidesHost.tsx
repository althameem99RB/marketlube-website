"use client";

/**
 * Mounts the slides over the landing page unless the address says ?view=page (view.ts), keeps the page's smooth
 * scroll still under them, and lands the page on the slide's section when they close (Back included). The slides'
 * code loads only when they open (or when a switch is hovered: ViewDock preloadSlides).
 */
import { useEffect, useLayoutEffect } from "react";
import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import { finishClose, openFromAddress, setScroller, useView, wantsSlides } from "./view";
import { Dock } from "./ViewDock";
import type { PfData } from "./types";

const Slides = dynamic(() => import("./Slides").then((m) => m.Slides), {
  ssr: false,
  loading: () => <div className="pf-deck-wait" aria-hidden />,
});

export function SlidesHost({ data }: { data: PfData }) {
  const view = useView();
  const lenis = useLenis();

  // the slides are the default view: a portfolio link opens on them, on the slide its #n names
  useLayoutEffect(() => {
    if (wantsSlides()) openFromAddress();
    else document.documentElement.removeAttribute("data-pf-boot");
  }, []);

  // Back / Forward between the page and the slides
  useEffect(() => {
    const onPop = () => {
      const want = wantsSlides();
      if (!want) finishClose();
      else openFromAddress();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    setScroller((_el, top) => {
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
    });
  }, [lenis]);

  useEffect(() => {
    if (!lenis) return;
    if (view.slides) lenis.stop();
    else lenis.start();
  }, [lenis, view.slides]);

  useEffect(() => {
    if (view.slides) {
      // the boot cover (page.tsx) gives way once the deck is in
      const t = setTimeout(() => document.documentElement.removeAttribute("data-pf-boot"), 60);
      return () => clearTimeout(t);
    }
  }, [view.slides]);

  return (
    <>
      <Dock />
      {view.slides && <Slides data={data} closing={view.closing} />}
    </>
  );
}
