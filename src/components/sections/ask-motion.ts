/**
 * The asking tile's cycle (docs/progress/work-slider-spec.md 5.4 to 5.8):
 * loaded on demand when the closing card nears the viewport, so no page
 * carries it in its first load. "hi." then one short question per service,
 * each held about 1.9 s ("hi." 2.4 s). A change: the old phrase lifts 5%
 * and fades out in 150 ms, then the new letters rise through their line
 * masks (320 ms each, a small stagger): transforms and opacity only.
 */
import { motionOff, onGroupHold, type MotionStore } from "@/components/work-slider/motion-store";
import { onFocusWithin, onHover, onPageHidden, watch } from "@/components/work-slider/motion-util";
import type { Ask } from "./cta-asks";
import s from "./cta.module.css";

const EASE_OUT = "cubic-bezier(0.19, 1, 0.22, 1)";
const EASE_IN = "cubic-bezier(0.5, 0, 0.75, 0)";
/** 2D transforms: always present (no layout when an animation starts or stops), never a layer per letter */
export const REST = "translate(0px, 0px)";
/** Parked under the padded line mask (it reaches 0.24em below the line box); at 1.5em nothing peeks, not even the "/" */
const PARK = "translate(0px, 1.5em)";
const HOLD = 1900;
const HOLD_HI = 2400;
const EXIT = 150;
const LAG = 90;
const RISE = 320;

function makePhrase(a: Ask): HTMLElement {
  const layer = document.createElement("span");
  layer.className = s.askLayer;
  layer.style.transform = REST;
  const p = document.createElement("span");
  p.className = s.askPhrase;
  p.style.fontSize = a.size;
  for (const line of a.lines) {
    const m = document.createElement("span");
    m.className = `split-line-mask ${s.askLine}`;
    for (const ch of line) {
      const c = document.createElement("span");
      c.dataset.ch = "";
      c.className = s.askCh;
      c.style.transform = PARK;
      c.textContent = ch === " " ? "\u00a0" : ch;
      m.append(c);
    }
    p.append(m);
  }
  layer.append(p);
  return layer;
}

type Idle = Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };

/** Idle time (a short timeout where there is no idle callback); returns the cancel */
function idle(fn: () => void): () => void {
  const w = window as Idle;
  if (w.requestIdleCallback) {
    const id = w.requestIdleCallback(fn, { timeout: 800 });
    return () => w.cancelIdleCallback?.(id);
  }
  const id = setTimeout(fn, 120);
  return () => clearTimeout(id);
}

/**
 * Start the cycle on a tile; `shown` learns which phrase is on screen (the
 * click pre-picks its need). Returns the stop.
 *
 * Only two phrases exist as letters at any time: the one on show and the
 * next. The previous phrase is removed once it has left, and the next one
 * goes in in the same task (the first, after "hi.", in idle time during its
 * hold): one layout of the size-contained tile per change, nothing outside it. Every letter carries a 2D transform, so a tile
 * with a whole alphabet of parked letters would give the page's per-frame
 * paint and layerize work a hundred more nodes; two phrases keep it to
 * about thirty.
 */
export function runAsk(el: HTMLElement, stage: HTMLElement, asks: Ask[], store: MotionStore | null, shown: { current: number }): () => void {
  const layers: (HTMLElement | null)[] = asks.map(() => null);
  // the server's "hi."
  layers[0] = stage.firstElementChild as HTMLElement | null;
  let k = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let cancelPre: (() => void) | undefined;
  let visible = false;
  let hover = false;
  let focus = false;
  let held = false;
  let hidden = document.hidden;
  let off = motionOff();
  let busy = false;
  let alive = true;
  const running = () => alive && visible && !hover && !focus && !held && !hidden && !off;

  /** The phrase's layer, built on first need (its letters parked under their masks) */
  const ensure = (i: number): HTMLElement => {
    let layer = layers[i];
    if (!layer) {
      layer = makePhrase(asks[i]);
      stage.append(layer);
      layers[i] = layer;
    }
    return layer;
  };
  const letters = (layer: HTMLElement) => Array.from(layer.querySelectorAll<HTMLElement>("[data-ch]"));
  /** During the hold: the next phrase, in idle time */
  const prebuild = () => {
    cancelPre?.();
    cancelPre = undefined;
    const n = (k + 1) % asks.length;
    if (!layers[n]) cancelPre = idle(() => alive && ensure(n));
  };

  const schedule = () => {
    clearTimeout(timer);
    if (!running() || busy) return;
    prebuild();
    timer = setTimeout(change, k === 0 ? HOLD_HI : HOLD);
  };

  const change = () => {
    if (!running() || busy) return;
    busy = true;
    const prev = k;
    const next = (k + 1) % asks.length;
    const from = ensure(prev);
    const to = ensure(next);
    // the old phrase: one animation on its layer
    const out = from.animate(
      [
        { opacity: 1, transform: REST },
        { opacity: 0, transform: "translate(0px, -5%)" },
      ],
      { duration: EXIT, easing: EASE_IN, fill: "forwards" },
    );
    const inn = letters(to);
    const stagger = Math.min(18, 80 / Math.max(1, inn.length - 1));
    const anims = inn.map((c, i) =>
      c.animate([{ transform: PARK }, { transform: REST }], {
        duration: RISE,
        delay: LAG + i * stagger,
        easing: EASE_OUT,
        fill: "both",
      }),
    );
    const seen = setTimeout(() => (shown.current = next), EXIT);
    void Promise.all(anims.map((a) => a.finished)).then(
      () => {
        // settle: the new letters at rest; the old phrase has left, so it goes (never a visibility toggle)
        for (const c of inn) c.style.transform = REST;
        for (const a of anims) a.cancel();
        out.cancel();
        if (prev !== next) {
          from.remove();
          layers[prev] = null;
        }
        // the phrase after this one goes in now, in the same task as the removal: one layout
        // of the (size-contained) tile per change instead of two
        const after = (next + 1) % asks.length;
        if (alive && !layers[after]) ensure(after);
        k = next;
        shown.current = next;
        busy = false;
        schedule();
      },
      () => {
        clearTimeout(seen);
        busy = false;
      },
    );
  };

  const unwatch = watch(
    el,
    (e) => {
      visible = e.isIntersecting && e.intersectionRatio >= 0.35;
      schedule();
    },
    { threshold: [0, 0.35] },
  );
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onMq = () => {
    off = motionOff();
    schedule();
  };
  mq.addEventListener("change", onMq);
  const offs = [
    onHover(el, (on) => {
      hover = on;
      schedule();
    }),
    onFocusWithin(el, (on) => {
      focus = on;
      schedule();
    }),
    onPageHidden((h) => {
      hidden = h;
      schedule();
    }),
    onGroupHold(store, (h) => {
      held = h;
      schedule();
    }),
  ];
  return () => {
    alive = false;
    clearTimeout(timer);
    cancelPre?.();
    unwatch();
    mq.removeEventListener("change", onMq);
    for (const o of offs) o();
  };
}
