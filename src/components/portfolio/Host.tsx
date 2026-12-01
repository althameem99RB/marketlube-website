"use client";

/**
 * Mounts a portfolio's slides over its landing page unless the address says ?view=page, keeps the page's smooth
 * scroll still under them and lands the page on the slide's section when they close (the website portfolio's
 * SlidesHost, for this engine's slides). The slides' code loads only when they open or a switch is hovered.
 */
import { useEffect, useLayoutEffect } from "react";
import dynamic from "next/dynamic";
import { useLenis } from "lenis/react";
import { finishClose, openFromAddress, resetView, setScroller, useView, wantsSlides } from "@/app/website-portfolio/_components/view";
import { Dock } from "./Dock";
import type { PkData } from "./types";

const Slides = dynamic(() => import("./Slides").then((m) => m.Slides), {
  ssr: false,
  loading: () => <div className="pf-deck-wait" aria-hidden />,
});

export function Host({ data }: { data: PkData }) {
  const view = useView();
  const lenis = useLenis();

  // the slides are the default view: a portfolio link opens on them, on the slide its #n names
  useLayoutEffect(() => {
    if (wantsSlides()) openFromAddress();
    else document.documentElement.removeAttribute("data-pf-boot");
    // leaving for another page: the shared store forgets this portfolio's slides
    return () => resetView();
  }, []);

  // Back / Forward between the page and the slides
  useEffect(() => {
    const onPop = () => {
      if (!wantsSlides()) finishClose();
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
      // the boot cover (PortfolioPage) gives way once the deck is in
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
