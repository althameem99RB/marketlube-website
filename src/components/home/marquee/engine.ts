/**
 * Velocity marquee engine (the home client strip): one row drifting left
 * forever, pushed by page scroll speed (down = faster, up = the other way),
 * leaning with a sprung skewX, easing to a stop under the mouse, a keyboard
 * focus or the pause button.
 *
 * Since 30 Sep 2026 it is a thin call to the shared drift engine
 * (src/components/work-slider/drift.ts) with the strip's own settings:
 * scroll boost and lean on, 88 / 61 px/s. Same cost model as before: a
 * compositor animation at rest, gsap.ticker only while scrolling or easing,
 * asleep offscreen and in hidden tabs. The lean lives on its own wrapper
 * layer, not on the moving track (a skew on the translated track
 * re-layerized it every frame).
 */
import { createDrift, type Drift } from "@/components/work-slider/drift";

/**
 * Resting drift in px/s, fixed so adding or removing clients never changes
 * the pace. Two values because the row itself is smaller below 768px
 * (marquee.module.css: 0.84 zoom, tighter gaps); both match the pace the
 * row was tuned at (about 88.5 and 61 px/s, measured at 1440 and 390).
 */
const SPEED_WIDE = 88;
const SPEED_NARROW = 61;
const WIDE = "(min-width: 768px)";

export type HoldKey = "hover" | "focus" | "pause";

export type Engine = Pick<Drift, "hold" | "focusItem" | "destroy">;

export function createEngine({
  root,
  track,
  lean,
  paused = false,
  onCopies,
}: {
  root: HTMLElement;
  track: HTMLElement;
  /** the track's wrapper: carries the skewX lean */
  lean: HTMLElement;
  paused?: boolean;
  /** How many copies of the row are needed to cover the root at any offset */
  onCopies: (n: number) => void;
}): Engine {
  const wide = window.matchMedia(WIDE);
  return createDrift({
    root,
    track,
    lean,
    axis: "x",
    direction: -1,
    speed: () => (wide.matches ? SPEED_WIDE : SPEED_NARROW),
    boost: true,
    paused,
    onCopies,
  });
}
