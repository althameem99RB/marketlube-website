"use client";

/**
 * A row or a column of real work drifting at a slow, constant pace
 * (docs/progress/work-slider-spec.md 3.2), on the shared drift engine
 * (./drift.ts): a compositor animation at rest, asleep offscreen and in
 * hidden tabs, easing to a stop under the mouse (from the first real move),
 * on keyboard focus (the focused piece eases to mid-frame) and on Pause.
 * Rows follow a finger (touch and pen) and glide back into the drift.
 *
 * The first copy is the accessible one (links, real alt text); copies the
 * engine asks for are aria-hidden and inert. Every picture has its size
 * before it loads (height and ratio from the data), so the engine never
 * re-measures mid-drift and nothing shifts.
 *
 * Reduced motion, still devices (motionOff) and widths below `from`: no engine, one
 * still copy you can swipe or scroll (a column shows its first pieces).
 * Phones: joins the one-mover budget (./motion-budget.ts).
 *
 * The server can't know the width or the device, so until the first effect
 * decides (`still` null) a row that will move is laid out per width by CSS
 * (.ws-auto, work-slider.css): from `from` up as the drift, below it as the
 * still row. Hydration then changes nothing on screen (the still row's edge
 * padding dropping at hydration moved the /about strip at 1920 px: CLS
 * 0.0017, 3 Oct 2026).
 */
import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { afterPaint } from "@/lib/gsap";
import { inSentence } from "@/lib/lower";
import type { Drift } from "./drift";
import { MotionControl, MotionGroup, motionOff, onGroupHold, useMotionStore } from "./MotionGroup";
import { onHover, whenNear } from "./motion-util";
import { unpackSrc } from "./pack";
import s from "./work-slider.classes";

export type DriftSlide = {
  id?: string;
  src: string;
  ratio: number;
  label: string;
  alt?: string;
  href?: string;
  focus?: string;
};

/** A flat colour word tile in the run (the /about strip's "strategy." and friends) */
export type DriftWord = { id: string; word: string; bg: string; fg: string; ratio: number; note?: string };

export type DriftItem = DriftSlide | DriftWord;

const isWord = (it: DriftItem): it is DriftWord => "word" in it;

type Bp = { lg?: number; sm?: number; base: number };

const BREAK = { sm: "(min-width: 640px)", md: "(min-width: 768px)", lg: "(min-width: 1024px)", xl: "(min-width: 1280px)" };

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));


function bpValue(bp: Bp): number {
  if (bp.lg != null && window.matchMedia(BREAK.lg).matches) return bp.lg;
  if (bp.sm != null && window.matchMedia(BREAK.sm).matches) return bp.sm;
  return bp.base;
}

export function WorkDrift(props: {
  items: DriftItem[];
  variant?: "row" | "column";
  /** row: forward = leftward; column: forward = upward */
  direction?: "forward" | "reverse";
  /** px/s, fixed, so adding work never speeds it up */
  speed: Bp;
  /** row: slide height in px per breakpoint (widths = height x clamped ratio) */
  height?: Bp;
  /** row widths use the ratio clamped to this range; columns clamp heights to 0.8 to 1.5 */
  ratioClamp?: [number, number];
  gap?: Bp;
  radius?: number;
  captions?: "below" | "chip" | "none";
  /** slides link to their work (first copy only) */
  links?: boolean;
  /** rows only: touch swipe */
  drag?: boolean;
  /** names the list for assistive tech, and the Pause control */
  label: string;
  /** "inline": its own caption line with the control; "external": a surrounding MotionGroup's control */
  control?: "inline" | "external";
  /** the quiet line left of an inline control */
  caption?: ReactNode;
  /** below this width: a still row, no engine */
  from?: "sm" | "md" | "lg" | "xl";
  /** the whole drift is decoration (the closing card): aria-hidden, no links */
  decorative?: boolean;
  /** columns: the `sizes` of a slide (the column's width) */
  sizes?: string;
  /** the first N pictures load eagerly (a still row that is a page's LCP on phones) */
  eager?: number;
  className?: string;
  /** the caption line's own class (the /about strip aligns it with the site edge: "container-x") */
  headClassName?: string;
  tileBg?: string;
}) {
  if (props.control === "inline") {
    return (
      <MotionGroup>
        <DriftInner {...props} />
      </MotionGroup>
    );
  }
  return <DriftInner {...props} />;
}

function DriftInner({
  items,
  variant = "row",
  direction = "forward",
  speed,
  height = { base: 176, sm: 280, lg: 340 },
  ratioClamp = [0.62, 1.45],
  gap = { base: 8, sm: 12 },
  radius = 8,
  captions = "below",
  links = false,
  drag = variant === "row",
  label,
  control = "external",
  caption,
  from,
  decorative = false,
  sizes,
  eager = 0,
  className,
  headClassName,
  tileBg,
}: Parameters<typeof WorkDrift>[0]) {
  const column = variant === "column";
  const store = useMotionStore();
  const rootRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const eng = useRef<Drift | null>(null);
  const [copies, setCopies] = useState(1);
  // null: not decided yet (the server render and hydration), laid out per width by .ws-auto
  const [still, setStill] = useState<boolean | null>(null);
  const moving = items.length >= 4;

  useEffect(() => {
    const root = rootRef.current;
    const view = viewRef.current;
    const track = trackRef.current;
    if (!root || !view || !track || !moving) return;
    const fromMq = from ? window.matchMedia(BREAK[from]) : null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stopHold: (() => void) | undefined;
    let stopHover: (() => void) | undefined;
    let stopBudget: (() => void) | undefined;
    let cancelBoot: (() => void) | undefined;
    let stopNear: (() => void) | undefined;

    const teardown = () => {
      cancelBoot?.();
      stopNear?.();
      stopHold?.();
      stopHover?.();
      stopBudget?.();
      eng.current?.destroy();
      eng.current = null;
      setCopies(1);
    };
    const boot = () => {
      teardown();
      const ok = !motionOff() && (!fromMq || fromMq.matches);
      setStill(!ok);
      if (!ok) return;
      // boot after first paint, and only once the drift is within about a screen of view
      stopNear = whenNear(root, () => {
        // the engine loads on demand (never in the page's first load), then boots after paint
        let dead = false;
        cancelBoot = () => {
          dead = true;
        };
        void Promise.all([import("./drift"), import("./motion-budget")]).then(([{ createDrift }, { joinBudget }]) => {
          if (dead) return;
          cancelBoot = afterPaint(() => {
            const e = createDrift({
              root: view,
              track,
              axis: column ? "y" : "x",
              direction: direction === "forward" ? -1 : 1,
              speed: () => bpValue(speed),
              drag: drag && !column,
              paused: store?.held ?? false,
              onCopies: setCopies,
            });
            eng.current = e;
            stopHold = onGroupHold(store, (h) => e.hold("pause", h));
            stopHover = onHover(view, (on) => e.hold("hover", on));
            stopBudget = joinBudget([view], (h) => e.hold("budget", h));
          });
        });
      });
    };
    boot();
    fromMq?.addEventListener("change", boot);
    reduce.addEventListener("change", boot);
    return () => {
      fromMq?.removeEventListener("change", boot);
      reduce.removeEventListener("change", boot);
      teardown();
    };
  }, [moving, from, direction, column, drag, speed, store]);

  const vars = {
    "--h-base": `${height.base}px`,
    "--h-sm": `${height.sm ?? height.base}px`,
    "--h-lg": `${height.lg ?? height.sm ?? height.base}px`,
    "--g-base": `${gap.base}px`,
    "--g-sm": `${gap.sm ?? gap.base}px`,
    "--radius": `${radius}px`,
    ...(tileBg ? { "--tile-bg": tileBg } : {}),
  } as CSSProperties;

  const list = (dup: boolean) => (
    <ul
      className={s.copy}
      aria-hidden={dup || undefined}
      inert={dup || undefined}
      aria-label={dup || decorative ? undefined : label}
    >
      {items.map((it, i) => (
        <li key={it.id ?? i} className={cn(s.item, isWord(it) && s.wordItem)} style={itemStyle(it, column, ratioClamp)} aria-hidden={isWord(it) || undefined}>
          {isWord(it) ? (
            <WordTile w={it} caption={captions === "below"} />
          ) : (
            <Slide
              it={it}
              i={i}
              dup={dup}
              captions={captions}
              link={links && !decorative && !dup}
              sizes={column ? (sizes ?? "300px") : rowSizes(height, clampRatio(it.ratio, ratioClamp))}
              w={Math.round((height.lg ?? height.base) * clampRatio(it.ratio, ratioClamp))}
              h={height.lg ?? height.base}
              eager={!dup && i < eager}
            />
          )}
        </li>
      ))}
    </ul>
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        s.drift,
        column ? s.column : s.row,
        (still !== false || !moving) && s.still,
        still === null && moving && s.auto,
        "drift-vars",
        className,
      )}
      style={vars}
      aria-hidden={decorative || undefined}
      data-drift=""
      data-from={moving ? (from ?? "base") : undefined}
    >
      {control === "inline" && (
        <div className={cn(s.head, headClassName)}>
          <p>{caption}</p>
          {moving && <MotionControl label={inSentence(label)} from={from === "xl" ? "lg" : from} />}
        </div>
      )}
      <div
        ref={viewRef}
        className={s.viewport}
        onFocus={(e) => {
          const a = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
          // the whole piece (picture and caption) eases to mid-frame
          if (a && a.matches(":focus-visible")) eng.current?.focusItem(a.closest<HTMLElement>("li") ?? a);
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) eng.current?.focusItem(null);
        }}
      >
        <div ref={trackRef} className={s.track}>
          {list(false)}
          {Array.from({ length: Math.max(0, copies - 1) }, (_, k) => (
            <Fragment key={k}>{list(true)}</Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function clampRatio(r: number, [lo, hi]: [number, number]) {
  return clamp(r, lo, hi);
}

function itemStyle(it: DriftItem, column: boolean, rc: [number, number]): CSSProperties {
  const r = column ? clamp(it.ratio, 0.8, 1.5) : clampRatio(it.ratio, rc);
  return { "--r": r.toFixed(3) } as CSSProperties;
}

function rowSizes(h: Bp, r: number) {
  const lg = Math.round((h.lg ?? h.sm ?? h.base) * r);
  const sm = Math.round((h.sm ?? h.base) * r);
  const base = Math.round(h.base * r);
  return `(min-width: 1024px) ${lg}px, (min-width: 640px) ${sm}px, ${base}px`;
}

function Slide({
  it,
  i,
  dup,
  captions,
  link,
  sizes,
  w,
  h,
  eager,
}: {
  it: DriftSlide;
  i: number;
  dup: boolean;
  captions: "below" | "chip" | "none";
  link: boolean;
  sizes: string;
  w: number;
  h: number;
  eager: boolean;
}) {
  const [client, craft] = splitLabel(it.label);
  const media = (
    <span className={cn(s.media, "drift-media")}>
      {/* only a link zooms on hover: a decorative piece carries no transform at all (fewer layers to update) */}
      <span className={cn(s.layer, link && it.href && s.zoomable)}>
        <Image
          src={unpackSrc(it.src)}
          alt={dup || !it.alt ? "" : it.alt}
          width={w}
          height={h}
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager && i === 0 ? "high" : undefined}
          draggable={false}
          className={s.img}
          style={it.focus ? { objectPosition: it.focus } : undefined}
        />
      </span>
      {captions === "chip" && (
        <span className={s.chip} aria-hidden>
          {client}
          {craft ? <span className={s.chipKind}> · {craft}</span> : null}
        </span>
      )}
    </span>
  );
  const cap =
    captions === "below" ? (
      <span className={s.cap}>
        {craft ? (
          <>
            <strong>{client}</strong> · {craft}
          </>
        ) : (
          client
        )}
      </span>
    ) : null;
  if (!link || !it.href) {
    return (
      <span className={s.link}>
        {media}
        {cap}
      </span>
    );
  }
  return (
    <a href={it.href} data-i={i} className={s.link} draggable={false}>
      {media}
      {cap}
    </a>
  );
}

/** A flat colour word tile (the hero wall's language); its note sits under it like a caption */
function WordTile({ w, caption }: { w: DriftWord; caption: boolean }) {
  return (
    <span className={s.link}>
      <span className={cn(s.media, s.word)} style={{ background: w.bg, color: w.fg }}>
        <span className={s.wordText}>{w.word}</span>
      </span>
      {caption && w.note ? <span className={s.cap}>{w.note}</span> : null}
    </span>
  );
}

/** "Damascas · brand guidelines" → ["Damascas", "brand guidelines"]; "Reel" → ["Reel", ""] */
function splitLabel(label: string): [string, string] {
  const k = label.indexOf(" · ");
  return k < 0 ? [label, ""] : [label.slice(0, k), label.slice(k + 3)];
}
