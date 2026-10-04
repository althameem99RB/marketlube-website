/**
 * Server markup for the lazy islands (no "use client", no hooks): a relay
 * cell's first piece, a living capture's first screen and a group's Pause
 * button, exactly as the client components render them, so a section can
 * ship its first frame as plain HTML and load the movers only when it nears
 * the viewport (RelayIsland, the closing card). The page's first load then
 * carries none of the slider code (docs/progress/work-slider-spec.md 10, #8).
 *
 * Markers the island runtimes read:
 *   [data-relay-i]   a relay cell: index into the island's `cells`
 *   img[data-src]    a deferred first frame (RelayFrame `defer`): RelayIsland sets its src
 *   [data-site-i]    a living capture frame: index into the island's `sites`
 *   [data-motion-ctrl][data-static]   the group's Pause button(s)
 */
import type { CSSProperties } from "react";
import { getImageProps } from "next/image";
import { Pause, Play } from "lucide-react";
import type { ClientSite } from "@/lib/work-slides";
import { cn } from "@/lib/cn";
import { unpackSrc } from "./pack";
import { layerHtml, type LayerSlide } from "./relay";
import { siteLayerHtml, type StageClasses } from "./site-layer";
import ss from "./site-scroll.classes";
import s from "./work-slider.classes";

const SITE_CLS: StageClasses = { layer: ss.layer, track: ss.track, shot: ss.shot, pin: ss.pin, bar: ss.siteBar, chip: s.chip, kind: s.chipKind };

/** A relay cell's first piece (the island's runtime relays the rest) */
export function RelayFrame({
  i,
  slides,
  sizes,
  direction = "left",
  narrow,
  chip = true,
  decorative = false,
  fit = "cover",
  eager = false,
  defer = false,
  from,
  className,
}: {
  /** index of this cell's slides in the island's `cells` */
  i: number;
  slides: LayerSlide[];
  sizes: string;
  direction?: "left" | "up";
  narrow?: "left" | "up";
  chip?: boolean;
  decorative?: boolean;
  fit?: "cover" | "contain";
  eager?: boolean;
  /** the picture loads when the island wakes (the section about a screen away), never with the page; RelayIsland sections only */
  defer?: boolean;
  from?: "sm" | "md" | "lg";
  className?: string;
}) {
  const first = slides[0];
  if (!first) return null;
  return (
    <span
      data-relay=""
      data-relay-i={slides.length > 1 ? i : undefined}
      data-dir={direction === "up" ? "up" : undefined}
      data-narrow={narrow}
      data-from={from}
      data-chip={chip ? undefined : "off"}
      className={cn(s.relay, fit === "contain" && s.contain, className)}
    >
      <span
        className={s.layers}
        aria-hidden={decorative || undefined}
        // eslint-disable-next-line react/no-danger -- server-built <img> layer the relay replaces
        dangerouslySetInnerHTML={{ __html: layerHtml(first, { sizes, chip, alt: !decorative, eager, defer }) }}
      />
    </span>
  );
}

/** A living capture's first screen in a tile (bare frame, filling its parent) */
export function SiteTile({
  i,
  sites,
  sizes,
  chip = true,
  alt,
  className,
}: {
  /** index of this frame's sites in the island's `sites` */
  i: number;
  sites: ClientSite[];
  sizes: string;
  chip?: boolean;
  alt?: boolean;
  className?: string;
}) {
  const first = sites[0];
  if (!first) return null;
  return (
    <div data-site-scroll="" data-site-i={i} className={cn(ss.frame, ss.fill, className)}>
      <div className={ss.screen} style={{ background: first.bg } as CSSProperties}>
        <div
          className={ss.layers}
          // eslint-disable-next-line react/no-danger -- server-built capture layer the driver may replace (next site)
          dangerouslySetInnerHTML={{
            __html: siteLayerHtml(first, SITE_CLS, { sizes, alt: alt ?? Boolean(first.alt), chip, pin: false }),
          }}
        />
      </div>
    </div>
  );
}

const FROM = { sm: s.upSm, md: s.upMd, lg: s.upLg } as const;

/**
 * The group's Pause / Play button as server HTML (same look as
 * MotionControl). The island wires it at hydration; its word and glyph
 * follow `data-paused`. No aria-pressed: the word says what a press does.
 */
export function StaticControl({
  label = "the moving work in this section",
  tone = "dark",
  from,
  className,
}: {
  label?: string;
  tone?: "dark" | "cream";
  from?: keyof typeof FROM;
  className?: string;
}) {
  return (
    <button
      type="button"
      data-motion-ctrl=""
      data-static=""
      className={cn(s.ctrl, s.staticCtrl, tone === "cream" && s.ctrlCream, from && FROM[from], className)}
    >
      <Pause aria-hidden fill="currentColor" strokeWidth={0} data-g="pause" />
      <Play aria-hidden fill="currentColor" strokeWidth={0} data-g="play" />
      <span>
        <span data-t="">Pause</span>
        <span className="sr-only"> {label}</span>
      </span>
    </button>
  );
}

/** A piece of work in a drifting column: its ratio sets the slide's height */
export type ColumnSlide = { id?: string; src: string; ratio: number; label: string; focus?: string };

/**
 * A decorative column of work (the closing card), the drift's markup as
 * server HTML: one copy, each slide the column's width and a clamped
 * 0.8 to 1.5 ratio tall, a chip naming the client. The card's runtime adds
 * the copies and drifts it; without it (no JS, reduced motion) it is a
 * still column showing its first pieces. No transform on any slide (a
 * decorative piece has no hover zoom), so the page's per-frame work never
 * counts them.
 */
/** A chip's text: the client, then " · craft" in a span that hides in a narrow tile (.chipKind) */
export function ChipText({ label }: { label: string }) {
  const k = label.indexOf(" · ");
  if (k < 0) return <>{label}</>;
  return (
    <>
      {label.slice(0, k)}
      <span className={s.chipKind}>{label.slice(k)}</span>
    </>
  );
}

export function DriftColumn({
  items,
  sizes,
  gap = 8,
  radius = 8,
  tileBg,
  className,
}: {
  items: ColumnSlide[];
  sizes: string;
  gap?: number;
  radius?: number;
  tileBg?: string;
  className?: string;
}) {
  const vars = {
    "--g-base": `${gap}px`,
    "--g-sm": `${gap}px`,
    "--radius": `${radius}px`,
    ...(tileBg ? { "--tile-bg": tileBg } : {}),
  } as CSSProperties;
  return (
    <div className={cn(s.drift, s.column, "drift-vars", className)} style={vars} aria-hidden data-drift="">
      <div className={s.viewport}>
        <div className={s.track}>
          <ul className={s.copy}>
            {items.map((it, i) => {
              const r = Math.min(1.5, Math.max(0.8, it.ratio));
              const { props } = getImageProps({
                src: unpackSrc(it.src),
                alt: "",
                width: 300,
                height: Math.round(300 / r),
                sizes,
                loading: "lazy",
              });
              return (
                <li key={it.id ?? i} className={s.item} style={{ "--r": r.toFixed(3) } as CSSProperties}>
                  <span className={s.link}>
                    <span className={cn(s.media, "drift-media")}>
                      <span className={s.layer}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- getImageProps: the same srcset as next/image, no client runtime */}
                        <img
                          {...props}
                          alt=""
                          draggable={false}
                          className={s.img}
                          style={{ ...props.style, ...(it.focus ? { objectPosition: it.focus } : {}) }}
                        />
                      </span>
                      <span className={s.chip} aria-hidden>
                        <ChipText label={it.label} />
                      </span>
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
