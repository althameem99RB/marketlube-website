"use client";

/**
 * The "Meet the team" deck (<MeetTheTeam>): a pile of tilted prints on a
 * flat colour block, the top one on show. The Onam reel leads (FilmPlayer:
 * muted in view, its own sound toggle and pause), then the two photos.
 * - Drag or flick the top print (pointer events, so mouse, pen and touch;
 *   touch-action: pan-y leaves vertical scrolling to the page): past about a
 *   quarter of its width, or flicked, it flies off that side and tucks in at
 *   the back of the pile; short of that it springs back. "Next" (a real
 *   button for the keyboard and screen readers) does the same.
 * - Under the pile: the counter ("1 / 3") and the top print's caption, a
 *   polite live region (read as "1 of 3: …"). The covered prints are inert
 *   and hidden from assistive tech, so focus and reading stay on the one on
 *   show; the reel plays, and shows its controls, only while it is on top.
 * - A mouse over the pile fans it out a little (220 ms).
 * - Transform only: the fly-out 240 ms on --ease-out-quint (after a drag it
 *   carries on from where the print was let go), the settle 600 ms on
 *   --ease-out-expo (quick start, soft landing); a press during the settle
 *   retargets from wherever the prints are.
 * - Reduced motion: no fly-out, settle or fan, the order changes at once;
 *   the reel never starts on its own (FilmPlayer).
 * - The reel's controls are small icon chips in its bottom-right corner
 *   (FilmPlayer); the last, "Watch full screen", opens it in the site-wide
 *   film viewer (a link, so a press on it never drags the print).
 * The server markup is the resting pile, so nothing moves at hydration.
 */
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { FilmPlayer, type FilmData } from "@/components/film/FilmPlayer";
import type { FilmItem } from "@/components/film/film-link";
import { cn } from "@/lib/cn";

export type DeckCard =
  | { kind: "film"; id: string; caption: string; film: FilmData; viewer?: FilmItem }
  | {
      kind: "photo";
      id: string;
      caption: string;
      photo: { src: string; width: number; height: number; alt: string; pos?: string };
    };

type Pose = { x: number; y: number; r: number };
/** Each slot's resting pose (translate in % of the print's own size, rotate in deg), top first */
const REST: Pose[] = [
  { x: 0, y: 0, r: -2 },
  { x: 5, y: -3, r: 4 },
  { x: -6, y: 2.5, r: -6 },
];
/** The same, fanned out under a mouse */
const FAN: Pose[] = [
  { x: 0, y: -1.5, r: -1 },
  { x: 10, y: -4.5, r: 7 },
  { x: -11, y: 3.5, r: -9 },
];
const pose = (slot: number, fan: boolean) => (fan ? FAN : REST)[Math.min(slot, REST.length - 1)];
/** One transform shape everywhere (drag px, then the pose), so every change interpolates cleanly */
const tf = (p: Pose, dx = 0, dy = 0, dr = 0) =>
  `translate(${dx}px, ${dy}px) translate(${p.x}%, ${p.y}%) rotate(${p.r + dr}deg)`;

/** Past this share of the print's width (or a flick faster than FLICK px/ms), it goes */
const THROW = 0.25;
const FLICK = 0.45;

export function TeamDeck({
  cards,
  label,
  tone,
  className,
}: {
  cards: DeckCard[];
  /** The pile's accessible name */
  label: string;
  /** The block's flat colour */
  tone: string;
  className?: string;
}) {
  const [order, setOrder] = useState(() => cards.map((_, i) => i));
  const [fan, setFan] = useState(false);
  const [quick, setQuick] = useState(false);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const orderRef = useRef(order);
  orderRef.current = order;
  const fanRef = useRef(fan);
  fanRef.current = fan;
  const busy = useRef(false);
  const still = useRef(false);
  const timer = useRef(0);
  const drag = useRef<{
    pid: number;
    el: HTMLDivElement;
    x0: number;
    y0: number;
    dx: number;
    dy: number;
    moved: boolean;
    pts: { t: number; x: number }[];
  } | null>(null);

  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => {
      still.current = q.matches;
      if (q.matches) setFan(false);
    };
    read();
    q.addEventListener("change", read);
    return () => {
      q.removeEventListener("change", read);
      window.clearTimeout(timer.current);
    };
  }, []);

  /**
   * The top print flies off `dir` (−1 left, 1 right) and tucks in at the back.
   * `from`: how far a drag already took it (px); the fly-out carries on past
   * that, never back toward the pile.
   */
  const next = (dir = -1, from = 0) => {
    if (busy.current) return;
    const ord = orderRef.current;
    const top = ord[0];
    const el = els.current[top];
    const after = [...ord.slice(1), top];
    setQuick(false);
    if (still.current || !el) {
      setOrder(after);
      return;
    }
    busy.current = true;
    const p = pose(0, fanRef.current);
    el.style.transitionDuration = "240ms";
    el.style.transitionTimingFunction = "var(--ease-out-quint)";
    const far = Math.max(el.offsetWidth * 0.8, Math.abs(from) + el.offsetWidth * 0.3);
    el.style.transform = tf(p, dir * far, -0.04 * el.offsetHeight, dir * Math.max(10, Math.abs(from) * 0.04));
    timer.current = window.setTimeout(() => {
      // back to the settle transition (CSS), then the new order moves every print to its slot
      el.style.transitionDuration = "";
      el.style.transitionTimingFunction = "";
      busy.current = false;
      setOrder(after);
    }, 200);
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (busy.current || drag.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    const el = els.current[orderRef.current[0]];
    const target = e.target as Element;
    if (!el || !el.contains(target) || target.closest("button, a")) return;
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* a pointer the browser no longer tracks: the moves still bubble here */
    }
    el.style.transitionDuration = "0s";
    drag.current = {
      pid: e.pointerId,
      el,
      x0: e.clientX,
      y0: e.clientY,
      dx: 0,
      dy: 0,
      moved: false,
      pts: [{ t: e.timeStamp, x: e.clientX }],
    };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.pid) return;
    d.dx = e.clientX - d.x0;
    d.dy = e.clientY - d.y0;
    if (!d.moved && Math.hypot(d.dx, d.dy) < 4) return;
    d.moved = true;
    d.pts.push({ t: e.timeStamp, x: e.clientX });
    while (d.pts.length > 2 && e.timeStamp - d.pts[0].t > 100) d.pts.shift();
    d.el.style.transform = tf(pose(0, fanRef.current), d.dx, d.dy * 0.3, d.dx * 0.04);
  };

  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.pid) return;
    drag.current = null;
    d.el.style.transitionDuration = "";
    if (!d.moved) return;
    const a = d.pts[0];
    const b = d.pts[d.pts.length - 1];
    const vx = (b.x - a.x) / Math.max(1, b.t - a.t);
    const thrown =
      e.type !== "pointercancel" &&
      (Math.abs(d.dx) > d.el.offsetWidth * THROW || (Math.abs(vx) > FLICK && Math.abs(d.dx) > 16));
    if (thrown) {
      next(Math.sign(d.dx || vx) || -1, d.dx);
    } else {
      // springs back (at once under reduced motion: motion-reduce:transition-none)
      d.el.style.transform = tf(pose(0, fanRef.current));
    }
  };

  const onEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || still.current || drag.current) return;
    setQuick(true);
    setFan(true);
  };
  const onLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || drag.current) return;
    setQuick(true);
    setFan(false);
  };

  const top = order[0];
  const n = cards.length;

  return (
    <div className={cn("mx-auto w-full max-w-[26rem] sm:max-w-[38rem] lg:max-w-none", className)}>
      <div
        role="group"
        aria-label={label}
        data-quick={quick ? "" : undefined}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        className="group/deck grid aspect-[4/5] place-items-center rounded-[12px] [grid-template-areas:'pile'] sm:aspect-[5/4]"
        style={{ backgroundColor: tone }}
      >
        {cards.map((c, i) => {
          const slot = order.indexOf(i);
          const onTop = slot === 0;
          return (
            <div
              key={c.id}
              ref={(el) => {
                els.current[i] = el;
              }}
              data-card={c.id}
              data-top={onTop ? "" : undefined}
              aria-hidden={onTop ? undefined : true}
              inert={!onTop}
              className={cn(
                "relative touch-pan-y select-none rounded-[3px] bg-[#fbfaf6] p-2 [grid-area:pile] sm:p-2.5 lg:p-3",
                "shadow-[0_1px_2px_rgb(11_13_18/0.18),0_12px_28px_-16px_rgb(11_13_18/0.55)]",
                "transition-transform duration-[600ms] ease-[var(--ease-out-expo)] will-change-transform motion-reduce:transition-none",
                "group-data-[quick]/deck:duration-[220ms] group-data-[quick]/deck:ease-[var(--ease-out-quint)]",
                c.kind === "film" ? "aspect-[9/16] h-[80%]" : "aspect-[3/2] w-[82%] sm:w-[70%]",
                onTop && "cursor-grab active:cursor-grabbing",
              )}
              style={{ transform: tf(pose(slot, fan)), zIndex: n - slot }}
            >
              <div className="relative size-full overflow-hidden bg-[#0b0d12]">
                {c.kind === "film" ? (
                  <FilmPlayer
                    film={c.film}
                    name="the Onam reel"
                    viewer={c.viewer}
                    sizes={{ wide: "(min-width: 1024px) 300px, 220px" }}
                    // covered, it pauses, goes quiet and hides its controls (they peeked out below the top print)
                    active={onTop}
                    className="absolute inset-0"
                  />
                ) : (
                  <Image
                    src={c.photo.src}
                    alt={c.photo.alt}
                    fill
                    draggable={false}
                    sizes="(min-width: 1024px) 36vw, (min-width: 640px) 27rem, 80vw"
                    className="pointer-events-none object-cover"
                    style={{ objectPosition: c.photo.pos }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between gap-4 sm:mt-5">
        {/* read as "1 of 3: caption" (the visible "1 / 3 · " is hidden from screen readers) */}
        <p aria-live="polite" aria-atomic="true" className="min-w-0 text-[0.875rem] leading-snug text-fg-2">
          <span aria-hidden className="tnum font-medium text-fg">
            {top + 1} / {n}
          </span>
          <span className="sr-only">{`${top + 1} of ${n}: `}</span>
          <span aria-hidden className="text-fg-3">
            {" · "}
          </span>
          {cards[top].caption}
        </p>
        <button
          type="button"
          onClick={() => next(-1)}
          className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-pill border border-white/28 px-5 text-[0.9375rem] font-medium text-fg transition-[background-color,color,border-color,scale] duration-hover ease-hover hover:border-white hover:bg-white hover:text-[#0b0d12] active:scale-[0.97]"
        >
          Next
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-hover-move ease-hover group-hover:translate-x-0.5"
          />
        </button>
      </div>
    </div>
  );
}
