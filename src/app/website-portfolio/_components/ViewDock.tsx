"use client";

/**
 * The two-view switch: Page | Slides, a pill with a sliding thumb. On the landing page it floats at the bottom
 * once the hero's own button has scrolled away (Dock); in the slides it sits in the top bar (DeckTools). The hero's
 * "Play as slides" opens the deck on its first slide. Hovering any of them fetches the slides' code early.
 */
import { useEffect, useState } from "react";
import { GalleryHorizontalEnd, Play, ScrollText } from "lucide-react";
import { cn } from "@/lib/cn";
import { openSlides, useView } from "./view";

export const preloadSlides = () => void import("./Slides");

export function ViewSwitch({
  value,
  onPage,
  onSlides,
  className,
}: {
  value: "page" | "slides";
  onPage: () => void;
  onSlides: () => void;
  className?: string;
}) {
  return (
    <div className={cn("pf-switch", className)} role="group" aria-label="View" data-value={value}>
      <span className="pf-switch-thumb" aria-hidden />
      <button type="button" aria-pressed={value === "page"} onClick={value === "page" ? undefined : onPage}>
        <ScrollText aria-hidden />
        <span>Page</span>
      </button>
      <button type="button" aria-pressed={value === "slides"} onClick={value === "slides" ? undefined : onSlides} onPointerEnter={preloadSlides} onFocus={preloadSlides}>
        <GalleryHorizontalEnd aria-hidden />
        <span>Slides</span>
      </button>
    </div>
  );
}

export function PlayButton() {
  return (
    <button type="button" className="pf-btn pf-btn-ink" onClick={() => openSlides(0)} onPointerEnter={preloadSlides} onFocus={preloadSlides}>
      <Play aria-hidden fill="currentColor" strokeWidth={0} />
      <span>Play as slides</span>
    </button>
  );
}

/** The floating switch, from the moment the hero's buttons leave the screen */
export function Dock() {
  const view = useView();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".pfl-actions");
    if (!hero) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <div className="pf-dock" data-shown={shown && !view.slides ? "" : undefined} inert={!shown || view.slides}>
      <ViewSwitch value="page" onPage={() => {}} onSlides={() => openSlides()} />
    </div>
  );
}
