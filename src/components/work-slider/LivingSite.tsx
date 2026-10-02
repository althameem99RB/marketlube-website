/**
 * A website we built, alive: its home page scrolling in a browser window,
 * the same page on a phone beside it scrolling in step (a sync pair: one
 * mover), a caption line with the capture's date and a quiet Pause.
 * Server component: pass a capture chosen with captureFor() (src/lib/
 * work-slides.ts applies the ZAJEL and hold gates). Below md only the
 * browser window shows. Used on /work/<slug>; the case-study pages can use
 * it the same way (docs/progress/site-scroll-api.md 6).
 *
 * Crisp at 2x: a capture with a 2x desktop file (the manifest's `hi`, 1920
 * px) fills its column on a Retina screen, which loads that file (site-
 * layer.ts withHi); 1x screens keep the 1200 px file. A capture without one
 * stops at 600 CSS px on a 2x screen (the 1200 px file's own width, halved;
 * the phone beside it at 185, the same height). The page is described once
 * (the browser window's alt); the phone beside it is the same page,
 * decorative. The figure is named by its caption text alone
 * (aria-labelledby), not by the Pause beside it.
 */
import type { ReactNode } from "react";
import type { SiteCapture } from "@/lib/site-captures";
import { siteProps } from "@/lib/work-slides";
import { cn } from "@/lib/cn";
import { MotionControl, MotionGroup } from "./MotionGroup";
import { SiteScroll, type FrameSite } from "./SiteScroll";
import { SiteScrollGroup } from "./SiteScrollGroup";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "furnixr.com, September 2026 · scrolling through the home page"; ZAJEL: brand only, never a domain */
export function livingCaption(c: SiteCapture): string {
  const [y, m] = c.captured.split("-").map(Number);
  const when = `${MONTHS[(m || 1) - 1]} ${y}`;
  if (c.gate === "zajel" || !c.domain) return `${c.brand} · new website (in progress), ${when}`;
  return `${c.domain}, ${when} · scrolling through the home page`;
}

/**
 * A capture without a 2x file, on a 2x screen: the 1200 px capture's own width, halved (Tailwind
 * can't express a resolution query inline)
 */
const CRISP = "[@media(min-width:768px)_and_(min-resolution:2dppx)]:grid-cols-[minmax(0,600px)_minmax(0,185px)] [@media(min-width:768px)_and_(min-resolution:2dppx)]:justify-start";
/** ...and the figure as wide as the two frames (600 + 24 + 185), so the caption and its Pause end
 *  under the phone instead of running the whole container beside 470 px of empty space */
const CRISP_FIG = "[@media(min-width:768px)_and_(min-resolution:2dppx)]:max-w-[809px]";

export function LivingSite({ capture, caption, className }: { capture: SiteCapture; caption?: ReactNode; className?: string }) {
  const hi = capture.desktop.hi;
  // the 2x file, for this browser window on a Retina screen (siteProps passes the shot's 1x file)
  const desktop: FrameSite = { ...siteProps(capture, "desktop", { alt: true, domain: true }), ...(hi ? { hi: { src: hi.src, width: hi.width } } : {}) };
  const mobile = siteProps(capture, "mobile");
  const capId = `living-${capture.slug}-caption`;
  // no 2x file: hold the window to the width its 1200 px file stays sharp at
  const halve = !hi;
  return (
    <MotionGroup>
      {/* named by its caption alone (the Pause beside it is its own control) */}
      <figure className={cn(halve && CRISP_FIG, className)} aria-labelledby={capId}>
        <SiteScrollGroup mode="sync">
          <div className={cn("grid items-end gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.3fr)] lg:gap-6", halve && CRISP)}>
            <SiteScroll
              site={desktop}
              frame="browser"
              sizes="(min-width: 1360px) 940px, (min-width: 768px) 70vw, 100vw"
              maxScreens={6}
            />
            {/* a plain wrapper: Tailwind's layered utilities can't hide the frame's own (module) display */}
            <div className="max-md:hidden">
              <SiteScroll site={mobile} frame="phone" sizes="(min-width: 1360px) 290px, (min-width: 768px) 22vw, 1px" maxScreens={6} />
            </div>
          </div>
        </SiteScrollGroup>
        <figcaption className="mt-3 flex items-center justify-between gap-4 text-[0.8125rem] leading-snug text-fg-3">
          <span id={capId}>{caption ?? livingCaption(capture)}</span>
          <MotionControl label="the site preview" />
        </figcaption>
      </figure>
    </MotionGroup>
  );
}
