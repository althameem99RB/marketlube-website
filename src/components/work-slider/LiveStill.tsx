/**
 * Living stills (founder, 30 Sep 2026, R5: "make these creatives move
 * animated, like website scrolling animation or something instead of just
 * stagnant, across all pages"): a still of a website we built comes alive
 * over itself. Server markup only: a page's first load carries none of the
 * motion code (docs/progress/work-slider-spec.md 10, #8).
 *
 *   <section data-live-group="">              one group: one site scrolls at a time
 *     <div className="relative overflow-hidden">
 *       <Image ... />                         the still: poster, alt text, LCP, untouched
 *       <LiveSlot live={live} sizes="..." />  an empty layer over it (aria-hidden)
 *     </div>
 *     <LivePause />                           the group's Pause, invisible until something moves
 *     <LiveStillIsland />                     the tiny client island (./LiveStillIsland.tsx)
 *   </section>
 *
 * A section that already runs a relay island ([data-motion-group] with its
 * StaticControl) needs no data-live-group and no LivePause: the island joins
 * that group and its Pause holds both.
 *
 * Resolve `live` with src/lib/live-stills.ts (it applies the ZAJEL and hold
 * gates and only pairs a still with the capture of the same page), never by
 * hand. A slot outside a group stays empty, so a shared card can always
 * carry one: only the placements that host an island bring it to life.
 *
 * The island does nothing under reduced motion, on a still device
 * (motion-store.ts stillDevice: Data Saver, 2 GB) or without JavaScript:
 * the still shows as before. Otherwise, once the page has loaded and gone
 * idle and the group is about a screen away, ./live-still-runtime.ts fills
 * each slot with the site's capture in a bare frame, fades it in once its
 * image has decoded (the first screen of the same page, so the still seems
 * to come to life) and scrolls the slots one at a time (scroll-motion.ts,
 * a relay core): hover or keyboard focus scroll a tile at once, offscreen it stops,
 * a phone runs one mover in view (motion-budget.ts).
 */
import { Pause, Play } from "lucide-react";
import type { ClientSite } from "@/lib/work-slides";
import { cn } from "@/lib/cn";
import s from "./work-slider.classes";

/**
 * The living layer over a still: fills the still's own positioned box (never a bigger paint,
 * never a shift). `sizes`: the still's own. A `swap` (a device mockup of the page) crossfades
 * slower: the page takes the mockup's place instead of matching it pixel for pixel. `chip`: the
 * still's own caption chip ("Clarix Education · SEO"), drawn again over the living page so the
 * caption stays the same when the layer covers the still.
 */
export function LiveSlot({
  live,
  sizes,
  chip,
  className,
}: {
  live: { site: ClientSite; swap?: boolean };
  sizes: string;
  chip?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      data-live={JSON.stringify(chip ? { ...live.site, label: chip } : live.site)}
      data-chip={chip ? "" : undefined}
      data-sizes={sizes}
      className={cn(
        "absolute inset-0 block opacity-0 transition-opacity ease-linear",
        live.swap ? "duration-[700ms]" : "duration-[260ms]",
        className,
      )}
      // No children and no dangerouslySetInnerHTML: React 19 re-sets innerHTML whenever that prop's object
      // changes, and every RSC refresh hands a server component a new one, which would wipe the frame the
      // runtime builds here. With no children React never touches the box's contents.
    />
  );
}

const FROM = { sm: s.upSm, md: s.upMd, lg: s.upLg } as const;

/**
 * The group's Pause / Play (WCAG 2.2.2), as server HTML in the look of
 * MotionControl: 13 px text, a 10 px glyph, a 44 px target that adds no
 * height. In the markup from the first paint but invisible (so it can't be
 * focused or read out) until the runtime starts, its width reserved, so
 * nothing moves when it appears. Reduced motion and still devices hide it
 * outright (work-slider.css .ws-ctrl). Its own marker (data-live-ctrl), so
 * a relay island in the same section never wires it twice.
 */
export function LivePause({
  label = "the site previews",
  from,
  className,
}: {
  label?: string;
  /** shown only from this width (where the living stills run) */
  from?: keyof typeof FROM;
  className?: string;
}) {
  return (
    <button type="button" data-live-ctrl="" className={cn(s.ctrl, s.staticCtrl, "invisible", from && FROM[from], className)}>
      <Pause aria-hidden fill="currentColor" strokeWidth={0} data-g="pause" />
      <Play aria-hidden fill="currentColor" strokeWidth={0} data-g="play" />
      <span>
        <span data-t="">Pause</span>
        <span className="sr-only"> {label}</span>
      </span>
    </button>
  );
}
