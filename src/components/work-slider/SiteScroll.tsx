"use client";

/**
 * A website we built, its whole page scrolling slowly in a frame
 * (docs/progress/site-scroll-api.md). Server components choose the capture
 * (captureFor() / sites() in src/lib/work-slides.ts apply the ZAJEL and
 * hold gates) and pass `siteProps(capture, device)`: plain, slim props.
 *
 *   <SiteScroll site={siteProps(cap, "desktop")} frame="browser" sizes="..." />
 *
 * One Web Animations transform per pass (hold the first screen, a calm
 * reader's scroll, hold the end, fade back to the top). It starts only when
 * 35% in view, after window load and once its image has decoded; it pauses
 * offscreen, in hidden tabs and on its Pause control (eased); under the
 * pointer or keyboard focus it scrolls at once and rests at the end.
 * Reduced motion and still devices see the top of the page,
 * still. Lazy, exact `sizes`, width and height from the manifest: never the
 * LCP, no layout shift.
 */
import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";
import { useState } from "react";
import type { ClientSite } from "@/lib/work-slides";
import { cn } from "@/lib/cn";
import { MotionControl, MotionGroup, useMotionStore } from "./MotionGroup";
import { runCore, useScrollGroup } from "./SiteScrollGroup";
import { whenNear } from "./motion-util";
import { HOLD_BOTTOM, HOLD_TOP, siteLayerHtml, type HiRes, type StageClasses } from "./site-layer";
import ss from "./site-scroll.classes";
import ws from "./work-slider.classes";

const CLS: StageClasses = { layer: ss.layer, track: ss.track, shot: ss.shot, pin: ss.pin, bar: ss.siteBar, chip: ws.chip, kind: ws.chipKind };

/**
 * One site for a frame: siteProps() output, plus the desktop shot's 2x file (`hi`, the
 * manifest's) when the caller passes it. Frames wider than 600 CSS px on a Retina screen then
 * load the 1920 px file; every other screen and frame keeps the 1200 px one (site-layer.ts withHi).
 */
export type FrameSite = ClientSite & { hi?: HiRes };

export type SiteFrameProps = {
  sites: FrameSite[];
  frame?: "browser" | "phone" | "bare";
  /** the frame's CSS width, exactly */
  sizes: string;
  /**
   * "viewport": one screen of the captured page (default) · a number: w/h ·
   * "fill": fill the parent tile · "parent": the className places and sizes the frame
   */
  aspect?: "viewport" | "fill" | "parent" | number;
  /** px/s of the rendered capture; "auto" = 0.16 x the frame height, 32 to 80 */
  speed?: "auto" | number;
  /** scroll at most this many frame heights (tiles: 4) */
  maxScreens?: number;
  holdTop?: number;
  holdBottom?: number;
  /** pin the site's own solid header (only where the capture has one) */
  pin?: boolean;
  /** the "Brand · website" chip on the picture */
  chip?: boolean;
  transition?: "slide" | "fade";
  /** pause / play: in the browser bar, below the frame, or a section's own control */
  control?: "bar" | "below" | "external";
  /**
   * The capture's alt text on the image. Defaults to on when the site props
   * carry alt text (siteProps(cap, device, { alt: true })) and off when they
   * don't; pass false inside a link that already names the site.
   */
  alt?: boolean;
  /** browser frame bleeding off its panel: square bottom corners */
  bleed?: boolean;
  className?: string;
  screenClassName?: string;
};

export function SiteFrame(props: SiteFrameProps) {
  const { control = "external" } = props;
  if (control !== "external") {
    return (
      <MotionGroup>
        <Frame {...props} />
      </MotionGroup>
    );
  }
  return <Frame {...props} />;
}

function Frame({
  sites,
  frame = "bare",
  sizes,
  aspect = "viewport",
  speed = "auto",
  maxScreens = 6,
  holdTop = HOLD_TOP,
  holdBottom = HOLD_BOTTOM,
  pin = false,
  chip = false,
  transition = "slide",
  control = "external",
  alt,
  bleed = false,
  className,
  screenClassName,
}: SiteFrameProps) {
  const group = useScrollGroup();
  const store = useMotionStore();
  const frameRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const first = sites[0];
  const withAlt = alt ?? Boolean(first?.alt);
  // one object for the frame's life: React 19 re-sets innerHTML whenever the prop object changes, which
  // would wipe the layers the driver built (a re-render mid-pass would restart the page)
  const inner = useMemo(
    () => ({ __html: first ? siteLayerHtml(first, CLS, { sizes, alt: withAlt, chip, pin }) : "" }),
    [first, sizes, withAlt, chip, pin],
  );

  useEffect(() => {
    const screen = screenRef.current;
    const el = frameRef.current;
    const box = screen?.firstElementChild as HTMLElement | null;
    if (!screen || !el || !box || !first) return;
    let dead = false;
    let cleanup: (() => void) | undefined;
    // the engine loads only when the frame is about a screen away (never in the first load)
    const boot = async () => {
      const mod = await import("./scroll-motion");
      if (dead) return;
      const core = group ? await group.ready() : new mod.Core("solo");
      if (dead) return;
      const host = (el.closest("a, [data-relay-hold]") as HTMLElement | null) ?? el;
      const stage = new mod.Stage({
        screen,
        box,
        host,
        sites,
        sizes,
        cls: CLS,
        maxScreens,
        speed,
        holdTop,
        holdBottom,
        chip,
        pin,
        transition,
      });
      const leave = core.add(stage);
      const stop = group ? undefined : runCore(core, store);
      cleanup = () => {
        leave();
        stop?.();
      };
    };
    const stopNear = whenNear(el, () => void boot());
    return () => {
      dead = true;
      stopNear();
      cleanup?.();
    };
  }, [group, store, sites, first, sizes, maxScreens, speed, holdTop, holdBottom, chip, pin, transition]);

  if (!first) return null;
  const ratio = aspect === "viewport" ? `${first.vw} / ${first.vh}` : typeof aspect === "number" ? String(aspect) : undefined;
  return (
    <div
      ref={frameRef}
      data-site-scroll=""
      className={cn(
        ss.frame,
        frame === "browser" && ss.browser,
        frame === "phone" && ss.phone,
        bleed && ss.bleed,
        aspect === "fill" && ss.fill,
        aspect === "parent" && ss.parent,
        className,
      )}
    >
      {frame === "browser" && (
        <div className={ss.bar} aria-hidden={control !== "bar" || undefined}>
          <span className={ss.dots} aria-hidden>
            <i />
            <i />
            <i />
          </span>
          {first.domain && (
            <span className={ss.url} aria-hidden>
              {first.domain}
            </span>
          )}
          {control === "bar" && <BarControl />}
        </div>
      )}
      <div
        ref={screenRef}
        className={cn(ss.screen, screenClassName)}
        style={{ background: first.bg, ...(ratio ? { aspectRatio: ratio } : {}) } as CSSProperties}
      >
        <div
          className={ss.layers}
          // eslint-disable-next-line react/no-danger -- server-built capture layer the driver may replace (next site)
          dangerouslySetInnerHTML={inner}
        />
      </div>
      {control === "below" && (
        <div className={ss.below}>
          <MotionControl label="the site preview" />
        </div>
      )}
    </div>
  );
}

/** The browser bar's pause glyph: a 10 px mark, a 44 px target */
function BarControl() {
  const store = useMotionStore();
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!store) return;
    setPaused(store.paused);
    return store.subscribe(() => setPaused(store.paused));
  }, [store]);
  if (!store) return null;
  return (
    <button
      type="button"
      className={ss.barCtrl}
      // no aria-pressed: the label says what a press does
      aria-label={paused ? "Play the site preview" : "Pause the site preview"}
      onClick={() => store.setPaused(!store.paused)}
    >
      {paused ? <Play aria-hidden fill="currentColor" strokeWidth={0} /> : <Pause aria-hidden fill="currentColor" strokeWidth={0} />}
    </button>
  );
}

/** One site in one frame */
export function SiteScroll({ site, ...rest }: Omit<SiteFrameProps, "sites"> & { site: FrameSite }) {
  const sites = useMemo(() => [site], [site]);
  return <SiteFrame sites={sites} {...rest} />;
}
