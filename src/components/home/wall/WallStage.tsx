"use client";

/**
 * The home work wall: the cards (server-rendered with the page in their
 * first-paint places), the Shuffle and Pause / Play controls and the hover
 * label. Everything that moves the cards (the drift, the pointer lens, the
 * deals by hand and of their own, films, living sites, the rest of the work
 * queue) is the engine (engine.ts, where its behaviour and cost model are
 * written up): a chunk of its own, loaded once the page has loaded and gone
 * idle, or at once when someone reaches for the wall (a pointer move, touch
 * or keyboard focus in the hero, a press of Shuffle). Nothing in it is
 * needed for the first paint, so the page's first download carries only
 * this file.
 *
 * FIRST PAINT: the server deals the newest work centre stage. Laptops: the
 * first card (a wide still, row 2) is preloaded from the head and settles
 * without a fade, so it stays the first view's largest paint; the rest load
 * as they are laid out. Phones, where the copy is the largest paint: the
 * wall's pictures start a quarter second after the first frame (WorkWall's
 * boot script), the rows under the copy and the top row on the first
 * scroll, tap or key (or just before the first deal), and each card fades
 * in only when its picture is in (wall.module.css), so no picture ever
 * turns into a late largest paint.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Pause, Play, Shuffle } from "lucide-react";
import type { WallDeck, WallPiece } from "@/content/wall";
import { ease } from "@/components/motion/MotionProvider";
import { afterLoad } from "@/components/work-slider/motion-util";
import { cn } from "@/lib/cn";
import type { HoverInfo, WallEngine, WallHost, WallLayout } from "./engine";
import { idle } from "./idle";
import { entranceDelay, isDeferred, placeRows } from "./layout";
import { WallTile } from "./WallTile";
import styles from "./wall.module.css";

const PAUSE_KEY = "ml:wall-paused";
const PHONE = "(max-width: 767px)";
const NONE: ReadonlySet<number> = new Set();
/** Someone reaching for the wall: the engine loads at once instead of after the page has loaded */
const INTENT = ["pointermove", "touchstart", "focusin"] as const;

let engineChunk: Promise<(h: WallHost) => WallEngine> | null = null;
/** The engine's chunk, fetched once per page (again after a failed fetch) */
const loadEngine = () =>
  (engineChunk ??= import("./engine").then(
    (mod) => mod.startWall,
    (err) => {
      engineChunk = null;
      throw err;
    },
  ));

export function WallStage({ deck }: { deck: WallDeck }) {
  const { cards, width, height } = deck;
  const aspects = useMemo(() => cards.map((c) => c.a), [cards]);
  const boxes0 = useMemo(() => placeRows(aspects, deck.rows, width), [aspects, deck.rows, width]);

  const stageRef = useRef<HTMLDivElement>(null);
  const driftXRef = useRef<HTMLDivElement>(null);
  const driftYRef = useRef<HTMLDivElement>(null);
  const panRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<HoverInfo | null>(null);
  const [active, setActive] = useState(false);
  const [turns, setTurns] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const [assign, setAssign] = useState(deck.assign);
  const assignRef = useRef(deck.assign);
  const [live, setLive] = useState<ReadonlySet<number>>(NONE);
  /** Every piece the cards may show: the page's, then the rest of the queue (the engine appends; the array is never replaced) */
  const [pieces] = useState<WallPiece[]>(() => [...deck.pieces]);
  /** The cards' places (the engine deals them; kept here so an engine restart picks up where it was) */
  const layout = useRef<WallLayout>(null);
  if (!layout.current) layout.current = { boxes: boxes0, from: null, t0: 0 };
  const engine = useRef<WallEngine | null>(null);
  /** Shuffle pressed before the engine came: it deals as soon as it starts */
  const wantDeal = useRef(false);
  /** start the engine now (someone reached for the wall) */
  const wake = useRef<() => void>(() => {});
  /** let a phone's deferred pictures in (see the effect that sets it) */
  const ready = useRef<() => void>(() => {});

  useEffect(() => {
    const stage = stageRef.current;
    const xWrap = driftXRef.current;
    const yWrap = driftYRef.current;
    const pan = panRef.current;
    const plane = planeRef.current;
    if (!stage || !xWrap || !yWrap || !pan || !plane || !layout.current) return;
    const section = stage.closest("section") ?? stage;
    const host: WallHost = {
      stage,
      xWrap,
      yWrap,
      pan,
      plane,
      deck,
      pieces,
      layout: layout.current,
      assign: () => assignRef.current,
      setAssign: (next) => {
        assignRef.current = next;
        flushSync(() => setAssign(next));
      },
      setLive,
      hover: (info) => {
        if (info) setHover(info);
        setActive(!!info);
      },
      dealt: () => setTurns((v) => v + 1),
      paused: () => pausedRef.current,
      ready: () => ready.current(),
    };
    let alive = true;
    let eng: WallEngine | null = null;
    let cancel = () => {};
    const off = () => {
      cancel();
      INTENT.forEach((ev) => section.removeEventListener(ev, go));
    };
    function go() {
      off();
      loadEngine().then(
        (start) => {
          if (!alive || eng) return;
          eng = start(host);
          engine.current = eng;
          if (wantDeal.current) {
            wantDeal.current = false;
            eng.shuffle(false);
          }
        },
        () => {
          /* the chunk didn't come (offline): the wall stays as it was dealt */
        },
      );
    }
    wake.current = go;
    // after the page has loaded and gone idle (never in the way of its first paint), or at once when
    // someone reaches for the wall
    cancel = afterLoad(() => {
      cancel = idle(go, 2000);
    });
    INTENT.forEach((ev) => section.addEventListener(ev, go, { passive: true }));
    return () => {
      alive = false;
      off();
      wake.current = () => {};
      eng?.stop();
      engine.current = null;
    };
  }, [deck, pieces]);

  const shuffle = useCallback(() => {
    if (engine.current) return engine.current.shuffle(false);
    wantDeal.current = true;
    wake.current();
  }, []);

  const togglePause = useCallback(() => {
    const p = !pausedRef.current;
    pausedRef.current = p;
    setPaused(p);
    try {
      if (p) window.localStorage.setItem(PAUSE_KEY, "1");
      else window.localStorage.removeItem(PAUSE_KEY);
    } catch {
      /* storage blocked: the choice lasts this page view */
    }
    engine.current?.pause(p);
  }, []);

  // A visitor who paused the wall finds it paused on the next visit too
  useEffect(() => {
    let stored = false;
    try {
      stored = window.localStorage.getItem(PAUSE_KEY) === "1";
    } catch {
      /* storage blocked */
    }
    if (stored && !pausedRef.current) {
      pausedRef.current = true;
      setPaused(true);
      engine.current?.pause(true);
    }
  }, []);

  // `data-ready`: a phone's deferred pictures (the rows under the copy and the top row, wall.module.css
  // [data-defer]) come in on the first scroll, tap or key, or just before the wall first deals itself
  // (ready.current, from the engine), never with the page: they are barely seen until then. Laptops
  // defer nothing; there the flag only lets the engine prefetch tiles drifting on stage, after load.
  useEffect(() => {
    const plane = planeRef.current;
    if (!plane) return;
    // A client-side visit: WorkWall's boot script never saw this plane, so no card waits for its
    // picture, and the first frame is long past. (On a first visit the boot script sets the flag
    // itself, a quarter second after the first frame, whenever this runs.)
    if ((window as Window & { __wallPlane?: Element | null }).__wallPlane !== plane) {
      document.documentElement.setAttribute("data-wall-painted", "");
      plane.querySelectorAll("[data-wait]").forEach((f) => f.removeAttribute("data-wait"));
    }
    const WAKE = ["scroll", "touchstart", "pointerdown", "keydown"] as const;
    let undo = () => {};
    let late = 0;
    const go = () => {
      plane.setAttribute("data-ready", "");
      WAKE.forEach((ev) => window.removeEventListener(ev, go, true));
      clearTimeout(late);
    };
    ready.current = go;
    if (!window.matchMedia(PHONE).matches) {
      const off = afterLoad(() => {
        undo = idle(go, 1200);
      });
      return () => {
        off();
        undo();
      };
    }
    WAKE.forEach((ev) => window.addEventListener(ev, go, { capture: true, passive: true }));
    // reduced motion deals nothing of its own: let them in after a while all the same
    late = window.setTimeout(go, 20_000);
    return () => {
      WAKE.forEach((ev) => window.removeEventListener(ev, go, true));
      clearTimeout(late);
    };
  }, []);

  const verb = hover?.kind === "contact" ? "Say hello" : hover?.kind === "service" ? "Explore service" : "View project";
  const chip =
    "glass-chip group/sh flex size-12 flex-col items-center justify-center gap-1 rounded-md text-fg transition-[background-color,transform] duration-200 ease-[var(--ease-out-quint)] hover:bg-white/[0.12] active:scale-95 md:size-16";
  const chipText = "hidden text-[0.6875rem] font-medium tracking-[0.02em] text-fg-2 group-hover/sh:text-fg md:block";

  return (
    <>
      <div ref={stageRef} aria-hidden className={cn("absolute inset-0 z-0", styles.stage)}>
        <div ref={driftXRef} className={styles.drift}>
          <div ref={driftYRef} className={styles.drift}>
            <div ref={panRef} className={styles.pan}>
              <div
                ref={planeRef}
                data-wall-plane
                className={styles.plane}
                style={
                  {
                    width: `calc(${width.toFixed(4)} * var(--rh))`,
                    height: `calc(${height.toFixed(4)} * var(--rh))`,
                    marginLeft: `calc(${(width / -2).toFixed(4)} * var(--rh))`,
                    marginTop: `calc(${(height / -2).toFixed(4)} * var(--rh))`,
                  } as CSSProperties
                }
              >
                {cards.map((card, i) => {
                  const p = assign[i];
                  return (
                    <WallTile
                      key={i}
                      card={card}
                      piece={card.word ? undefined : pieces[p]}
                      box={boxes0[i]}
                      delay={entranceDelay(boxes0[i], width, height)}
                      // the first view loads as the page lays it out; a piece a shuffle brought in is decoded already
                      eager={p !== deck.assign[i]}
                      defer={isDeferred(boxes0[i], width, height)}
                      lead={i === deck.lead}
                      live={live.has(i)}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shuffle and Pause: the right edge on desktop (like a contact-sheet tool), under the nav on
          phones; landscape phones (≤ 500 px tall) centre them too, where the one-line kicker runs right
          under the nav. Shuffle first, on screen as in the tab order (left to right, top to bottom). */}
      <div
        className="hero-fade absolute right-[var(--gutter)] top-[calc(var(--nav-h)+1rem)] z-20 flex gap-2 md:top-1/2 md:-translate-y-1/2 md:flex-col [@media(orientation:landscape)_and_(max-height:500px)]:top-1/2 [@media(orientation:landscape)_and_(max-height:500px)]:-translate-y-1/2"
        style={{ "--d": "0.9s" } as CSSProperties}
      >
        <button type="button" onClick={shuffle} aria-label="Shuffle the work wall" className={chip}>
          <Shuffle aria-hidden strokeWidth={1.75} className={cn("size-[18px]", styles.spin, turns % 2 === 1 && styles.spinning)} />
          <span className={chipText}>shuffle</span>
        </button>
        {/* WCAG 2.2.2: the wall deals itself every few seconds and drifts; this stops all of it.
            Nothing moves under reduced motion, so it isn't needed there. */}
        <button
          type="button"
          onClick={togglePause}
          aria-label={paused ? "Play the work wall" : "Pause the work wall"}
          className={cn(chip, "motion-reduce:hidden")}
        >
          {paused ? (
            <Play aria-hidden strokeWidth={1.75} className="size-[18px]" />
          ) : (
            <Pause aria-hidden strokeWidth={1.75} className="size-[18px]" />
          )}
          <span className={chipText}>{paused ? "play" : "pause"}</span>
        </button>
      </div>

      {/* Hover label: fine pointers, wide enough to clear the CTA row */}
      <div
        aria-hidden
        className="hero-fade pointer-events-none absolute bottom-[calc(var(--space-wall-b)+0.25rem)] right-[var(--gutter)] z-20 hidden min-w-[16rem] text-right xl:[@media(hover:hover)_and_(pointer:fine)]:block"
      >
        <div className="relative h-[3.6rem] overflow-hidden">
          <AnimatePresence initial={false}>
            {hover ? (
              <m.div
                key={hover.i}
                initial={{ y: "70%", opacity: 0 }}
                animate={{ y: 0, opacity: active ? 1 : 0.55 }}
                exit={{ y: "-50%", opacity: 0 }}
                transition={{ duration: 0.25, ease: ease.expo }}
                className="absolute inset-x-0 bottom-0"
              >
                <p className="text-[1.375rem] font-semibold leading-tight tracking-[-0.025em] text-fg">{hover.title}</p>
                <p className="mt-1 flex items-center justify-end gap-1.5 text-[0.8125rem] text-fg-3">
                  <span>{hover.cat}</span>
                  <span aria-hidden className="text-fg-4">·</span>
                  <span className="text-blue-300">{verb}</span>
                  <ArrowUpRight aria-hidden className="size-3.5 text-blue-300" />
                </p>
              </m.div>
            ) : (
              <m.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                // its own dark ground: the shuffle can deal a bright word tile ("videos") under it
                className="absolute bottom-0 right-0 rounded-[4px] bg-[#04060e]/75 px-2 py-0.5 text-[0.8125rem] text-fg-3"
              >
                Move across the wall · click any tile
              </m.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}
