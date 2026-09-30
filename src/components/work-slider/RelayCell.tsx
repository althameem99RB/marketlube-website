"use client";

/**
 * One mosaic cell of a relay (docs/progress/work-slider-spec.md 3.3). The
 * first slide is server HTML (the srcset next/image would write, lazy,
 * exact `sizes`); later slides are data until their turn, then fetched and
 * decoded off the DOM 1.2 s ahead, so a change never shows a blank layer.
 * The cell keeps exactly two layers (the second and every chip are built
 * once, in idle time, the first time the cell is in view): a change points
 * the parked layer at the decoded picture and slides it in over the other
 * (900 ms, transforms only), and the chips fade in turn. Nothing is
 * inserted, removed or re-laid out by a change. The behaviour lives in
 * ./relay-runtime.ts (shared with the lazy islands).
 *
 * The layers live inside a `dangerouslySetInnerHTML` box on purpose: React
 * never reconciles its children, so the relay may replace them.
 */
import { useEffect, useMemo, useRef } from "react";
import { cn } from "@/lib/cn";
import { useRelay } from "./RelayGroup";
import { layerHtml, type LayerSlide } from "./relay";
import { attachCell } from "./relay-runtime";
import s from "./work-slider.module.css";

type Direction = "left" | "up";

export function RelayCell({
  slides,
  sizes,
  direction = "left",
  narrow,
  chip = true,
  decorative = false,
  fit = "cover",
  eager = false,
  from,
  className,
}: {
  slides: LayerSlide[];
  /** the cell's CSS width, exactly (per breakpoint) */
  sizes: string;
  /** where the next slide comes from: "left" = in from the right, "up" = in from below */
  direction?: Direction;
  /** the direction below lg (inside a horizontal swipe rail, slide vertically) */
  narrow?: Direction;
  /** the "Client · craft" chip on each picture */
  chip?: boolean;
  /** the tile around it already names it (a link, a figcaption): images get alt="" */
  decorative?: boolean;
  fit?: "cover" | "contain";
  eager?: boolean;
  /** relay only from this width up (below: its first piece, still) */
  from?: "sm" | "md" | "lg";
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const relay = useRelay();
  const first = slides[0];
  // one object for the cell's life: React 19 re-sets innerHTML whenever the prop object changes, which
  // would wipe the layers and chips the relay built
  const inner = useMemo(
    () => ({ __html: first ? layerHtml(first, { sizes, chip, alt: !decorative, eager }) : "" }),
    [first, sizes, chip, decorative, eager],
  );

  useEffect(() => {
    const el = ref.current;
    if (!relay || !el || slides.length < 2) return;
    return attachCell(el, slides, { sizes, direction, narrow, chip, from }, relay);
  }, [relay, slides, sizes, direction, narrow, chip, from]);

  if (!first) return null;
  return (
    <span ref={ref} data-relay="" className={cn(s.relay, fit === "contain" && s.contain, className)}>
      <span
        className={s.layers}
        aria-hidden={decorative || undefined}
        // eslint-disable-next-line react/no-danger -- server-built <img> layer the relay replaces (see header)
        dangerouslySetInnerHTML={inner}
      />
    </span>
  );
}
