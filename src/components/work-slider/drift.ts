/**
 * Drift engine: a row (or column) of items moving at a steady pace
 * forever. The home client strip's velocity engine, generalised for work
 * sliders (docs/progress/work-slider-engine.md; measured better than
 * Embla and a CSS marquee, section 2 there).
 *
 * Cost model
 * - At rest the drift is one Web Animations transform animation: the
 *   compositor runs it and the main thread does nothing per frame.
 * - A hold (hover, the Pause control, the closing card's turn, its entrance
 *   gate) eases the drift to a stop, and its release eases it back in, with
 *   short compositor animations (glides): no main-thread frame at any
 *   point, so a hold that changes while the page scrolls (the card's gate
 *   opening as it comes into view) costs nothing per frame.
 * - Only direct input runs on a per-frame tick (addTick: the RAF that
 *   already drives Lenis, gsap.ticker once GSAP is in): a finger drag and
 *   its fling, keyboard focus easing a piece to mid-frame, the optional
 *   scroll boost (client strip only). Once settled it goes back to the
 *   compositor (or to sleep, when held).
 * - The phone budget's hold is a hard stop, like leaving the screen: the
 *   compositor animation pauses where it is, no ticker, no easing (it
 *   changes while the page scrolls, when nothing may run per frame).
 * - `boost: false` (work sliders) means no scroll listener at all: the page
 *   scrolls, the compositor keeps the row moving.
 * - Asleep offscreen (IntersectionObserver, 80 px margin) and in hidden
 *   tabs. `will-change` is set once, for the drift's life: toggling it at
 *   every edge crossing re-rasterised and re-layerised the whole track.
 *
 * The track's items must have their size before their images load (width
 * and height on every image, or a fixed box): the copy is measured once and
 * then by a ResizeObserver, which restarts the drift when it changes.
 */
import { addTick, removeTick } from "@/lib/gsap";
import { watch } from "./motion-util";

const BOOST = 0.3;
/** A turn (the closing card: one continuous mover at a time) eases out and back in on the compositor */
const GLIDE_MS = 600;
/** Hover, Pause and the entrance gate: a quicker stop and start, on the compositor too */
const HOLD_MS = 320;
/** ease-out (0, 0, 0.58, 1) starts, and ease-in (0.42, 0, 1, 1) ends, at 1 / 0.58 x the glide's mean speed */
const GLIDE_SHARE = 0.58;
const MAX_BOOST = 1400;
const SKEW_PER = 0.0055;
const MAX_SKEW = 4;
const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
/** Frame-rate independent lerp factor for a time constant tau (s) */
const ease = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);

/**
 * hover, pause, turn (a group that runs one continuous mover at a time),
 * idle (no input for a while: the closing card): eased out and back in by
 * short compositor animations, never the ticker.
 * focus: keyboard, set by focusItem (the focused piece eases to mid-frame on
 * the ticker). budget (phones): a hard stop.
 */
export type DriftHold = "hover" | "focus" | "pause" | "budget" | "turn" | "idle";

export interface Drift {
  hold(key: DriftHold, on: boolean): void;
  /** Keyboard focus landed on this item (null = focus left the track) */
  focusItem(el: HTMLElement | null): void;
  destroy(): void;
}

export interface DriftOptions {
  root: HTMLElement;
  track: HTMLElement;
  /** Wrapper that carries the skewX lean (client strip only) */
  lean?: HTMLElement | null;
  axis?: "x" | "y";
  /** -1: left / up (default), +1: right / down */
  direction?: -1 | 1;
  /** px/s at rest, read again on resize: fixed, so adding items never changes the pace */
  speed: number | (() => number);
  /** Page-scroll push (client strip only): adds a scroll listener */
  boost?: boolean;
  /** Start held by the Pause control */
  paused?: boolean;
  /**
   * Rows only: a touch or pen swipe across moves the row (touch-action: pan-y keeps the page's
   * vertical scroll native). Ignored on a column: a vertical swipe is always the page's scroll.
   */
  drag?: boolean;
  /** How many copies of the list are needed to cover the root at any offset */
  onCopies?: (n: number) => void;
}

export function createDrift({
  root,
  track,
  lean = null,
  axis = "x",
  direction = -1,
  speed,
  boost = false,
  paused = false,
  drag: dragWanted = false,
  onCopies,
}: DriftOptions): Drift {
  const Y = axis === "y";
  // Never on a column: it would need touch-action: pan-x, which hands every vertical swipe to the
  // drift, so the page could not scroll from it (a vertical swipe is always the page's, 3 Oct 2026)
  const dragOn = dragWanted && !Y;
  const first = track.firstElementChild as HTMLElement;
  // One read at boot (the server-rendered track is untransformed); ResizeObserver after.
  // Fractional on purpose: a rounded size drifts a pixel at every wrap.
  const r0 = first.getBoundingClientRect();
  let W = (Y ? r0.height : r0.width) || 1;
  let rootW = Y ? root.clientHeight : root.clientWidth;
  const speedOf = typeof speed === "function" ? speed : () => speed;
  let base = Math.max(1, speedOf());
  const dir = direction < 0 ? -1 : 1;

  let x = 0; // offset, kept in (-W, 0]
  let vel = dir * base;
  let skew = 0;
  let skewV = 0;
  let calm = 0;
  let focusX: number | null = null;
  /** Picking back up after a stop (quick, no lean) */
  let resuming = false;

  let lastY = window.scrollY;
  let lastT = performance.now();
  let rawV = 0;
  let sv = 0;

  const holds: Record<DriftHold | "drag", boolean> = { hover: false, focus: false, pause: paused, budget: false, turn: false, idle: false, drag: false };
  let visible = false;
  let hidden = document.hidden;
  let anim: Animation | null = null;
  /** a hold's ease out (to a stop) or its release's ease in (to the resting speed), on the compositor */
  let glide: { a: Animation; from: number; to: number; out: boolean; ms: number } | null = null;
  let ticking = false;
  let destroyed = false;
  let written = "";
  let leaned = "";

  // idle too: without it a turn let go during idle (the closing card) set the column drifting until the next input
  const held = () => holds.hover || holds.focus || holds.pause || holds.budget || holds.turn || holds.idle || holds.drag;
  const running = () => visible && !hidden;
  const wrap = (v: number) => {
    v %= W;
    return v > 0 ? v - W : v;
  };
  const duration = () => (W / base) * 1000;
  const tr = (v: number | string) => (Y ? `translate3d(0,${v}px,0)` : `translate3d(${v}px,0,0)`);

  function write() {
    const t = tr(x.toFixed(2));
    if (t !== written) {
      track.style.transform = t;
      written = t;
    }
    if (!lean) return;
    const k = Math.abs(skew) > 0.005 ? `skewX(${skew.toFixed(2)}deg)` : "skewX(0deg)";
    if (k !== leaned) {
      lean.style.transform = k;
      leaned = k;
    }
  }

  // progress p in [0, 1) of the resting animation <-> offset x
  const xAt = (p: number) => wrap(dir < 0 ? -p * W : -W + p * W);
  const pAt = (v: number) => (dir < 0 ? -v / W : (v + W) / W);

  /** Read the compositor's current offset back into x */
  function syncFromAnim() {
    if (!anim) return;
    const d = duration();
    const t = Math.max(0, Number(anim.currentTime) || 0);
    x = xAt((t % d) / d);
  }

  /** Hand the resting drift to the compositor */
  function toIdle() {
    stopTick();
    vel = dir * base;
    skew = skewV = sv = 0;
    resuming = false;
    anim?.cancel();
    // keep a transform at rest (never toggle "has a transform": that costs a layout)
    track.style.transform = tr(x.toFixed(2));
    written = "";
    if (lean) lean.style.transform = "skewX(0deg)";
    leaned = "";
    const kf = dir < 0 ? [tr(0), tr(-W)] : [tr(-W), tr(0)];
    anim = track.animate([{ transform: kf[0] }, { transform: kf[1] }], { duration: duration(), iterations: Infinity });
    anim.currentTime = pAt(x) * duration();
    if (!running() || holds.budget) anim.pause();
  }

  /** Take the track onto the main-thread ticker (a hold easing in or out, a drag, a scroll push) */
  function toLive() {
    if (anim) {
      syncFromAnim();
      anim.cancel();
      anim = null;
      write();
    }
    startTick();
  }
  /**
   * Cut a turn's glide short where it is (another hold, a drag, a resize):
   * the offset and speed from its progress, the ticker takes over from there.
   */
  function stopGlide() {
    if (!glide) return;
    const { a, from, to, out, ms } = glide;
    const p = clamp((Number(a.currentTime) || 0) / ms, 0, 1);
    x = wrap(from + (to - from) * (out ? 1 - (1 - p) * (1 - p) : p * p));
    vel = dir * base * (out ? 1 - p : p);
    a.cancel();
    glide = null;
    // a glide in has the resting loop waiting behind it
    anim?.cancel();
    anim = null;
    write();
  }

  /** A hold: ease from the resting speed to a stop in `ms`, then sit still (no ticker at any point) */
  function glideOut(ms: number) {
    stopGlide(); // a glide in still under way: from where it is
    stopTick();
    if (!anim || anim.playState !== "running") {
      // not moving on the compositor (paused offscreen, or eased by the ticker): stop where it is
      if (anim) syncFromAnim();
      anim?.cancel();
      anim = null;
      vel = 0;
      write();
      return;
    }
    syncFromAnim();
    anim.cancel();
    anim = null;
    const from = x;
    const to = from + dir * base * (ms / 1000) * GLIDE_SHARE;
    x = wrap(to);
    vel = 0;
    track.style.transform = tr(x.toFixed(2)); // where it rests once the glide ends
    written = "";
    const a = track.animate([{ transform: tr(from.toFixed(2)) }, { transform: tr(to.toFixed(2)) }], {
      duration: ms,
      easing: "cubic-bezier(0, 0, 0.58, 1)",
    });
    glide = { a, from, to, out: true, ms };
    a.onfinish = () => {
      if (glide?.a === a) glide = null;
    };
  }

  /** A release: ease in to the resting speed in `ms`, the resting loop taking over exactly at its end */
  function glideIn(ms: number) {
    stopTick();
    stopGlide();
    anim?.cancel();
    focusX = null;
    const from = x;
    const to = from + dir * base * (ms / 1000) * GLIDE_SHARE;
    x = wrap(to);
    vel = dir * base;
    skew = skewV = sv = 0;
    resuming = false;
    track.style.transform = tr(x.toFixed(2));
    written = "";
    const a = track.animate([{ transform: tr(from.toFixed(2)) }, { transform: tr(to.toFixed(2)) }], {
      duration: ms,
      easing: "cubic-bezier(0.42, 0, 1, 1)",
    });
    glide = { a, from, to, out: false, ms };
    a.onfinish = () => {
      if (glide?.a === a) glide = null;
    };
    // the loop sits in its "before" phase (no effect) until the glide ends, then runs from `to`
    const kf = dir < 0 ? [tr(0), tr(-W)] : [tr(-W), tr(0)];
    anim = track.animate([{ transform: kf[0] }, { transform: kf[1] }], { duration: duration(), iterations: Infinity });
    anim.currentTime = pAt(x) * duration() - ms;
  }

  /** The last hold let go: glide in if nothing else holds it (asleep otherwise, as those holds leave it) */
  function resume(ms: number) {
    if (held()) return;
    if (!running()) toIdle(); // parked, paused: it plays when it comes back on screen
    else glideIn(ms);
  }

  function startTick() {
    if (ticking || !running()) return;
    ticking = true;
    addTick(tick);
  }
  function stopTick() {
    if (!ticking) return;
    ticking = false;
    removeTick(tick);
  }

  function tick(_t: number, deltaMs: number) {
    const dt = clamp(deltaMs, 1, 50) / 1000;
    if (boost) {
      if (performance.now() - lastT > 90) rawV = 0;
      sv += (rawV - sv) * ease(dt, 0.08);
    }
    const hold = held();
    const b = hold || !boost ? 0 : clamp(sv * BOOST, -MAX_BOOST, MAX_BOOST);
    const target = hold ? 0 : dir * (base + b);
    if (resuming && Math.abs(sv) > 40) resuming = false;
    // Holds stop, and pick back up, in about 0.2 s (tau x 3). A scroll push lands
    // fast and lets go slowly (the client strip); a fling glides back in about 0.3 s.
    const tau = hold
      ? 0.07
      : resuming
        ? 0.08
        : Math.abs(target - dir * base) > Math.abs(vel - dir * base)
          ? 0.1
          : boost
            ? 0.45
            : 0.1;
    vel += (target - vel) * ease(dt, tau);

    if (focusX !== null) {
      vel = 0;
      x += (focusX - x) * ease(dt, 0.12);
      if (Math.abs(focusX - x) < 0.05) x = focusX;
    } else {
      x = wrap(x + vel * dt);
    }
    if (lean) {
      const st = hold || resuming ? 0 : clamp(-(vel - dir * base) * SKEW_PER, -MAX_SKEW, MAX_SKEW);
      skewV += (170 * (st - skew) - 22 * skewV) * dt;
      skew += skewV * dt;
    }
    write();

    if (hold) {
      calm = 0;
      const still =
        Math.abs(vel) < 0.3 && Math.abs(skew) < 0.01 && Math.abs(skewV) < 0.05 && (focusX === null || x === focusX);
      if (still) {
        vel = skew = skewV = 0;
        write();
        stopTick(); // asleep until the hold changes
      }
      return;
    }
    const settled =
      Math.abs(vel - dir * base) < base * 0.02 && Math.abs(skew) < 0.02 && Math.abs(skewV) < 0.05 && Math.abs(sv) < 4;
    calm = settled ? calm + 1 : 0;
    if (calm > 6) {
      calm = 0;
      toIdle();
    }
  }

  function sync() {
    if (running()) {
      if (holds.budget) return; // stopped hard: it stays where it is until the budget lets it go
      if (anim) anim.play();
      // back in view with nothing easing: straight onto the compositor (never the ticker while the page scrolls)
      else if (!held() && !ticking && focusX === null) glideIn(HOLD_MS);
      // still easing when it left (a fling, a focus move): finish on the ticker; held at rest: asleep
      else if (!held() || vel !== 0 || focusX !== null) startTick();
    } else {
      stopTick();
      // park at the resting drift (toIdle pauses its animation while not running)
      if (!anim && !held()) toIdle();
      else anim?.pause();
    }
  }

  const onScroll = () => {
    if (!running()) return;
    const now = performance.now();
    const y = window.scrollY;
    const dtMs = now - lastT;
    if (dtMs > 4) rawV = dtMs > 120 ? 0 : ((y - lastY) / dtMs) * 1000;
    lastY = y;
    lastT = now;
    if (held()) return;
    if (anim) toLive();
    else startTick();
  };
  const onVisibility = () => {
    hidden = document.hidden;
    sync();
  };

  // one shared observer for every drift on the page (motion-util watch)
  let unwatch = () => {};
  const ro = new ResizeObserver((entries) => {
    for (const e of entries) {
      const bs = e.borderBoxSize?.[0];
      const w = bs ? (Y ? bs.blockSize : bs.inlineSize) : Y ? e.contentRect.height : e.contentRect.width;
      if (e.target === root) rootW = w;
      else if (w > 0 && Math.abs(w - W) > 0.01) {
        stopGlide();
        syncFromAnim();
        const p = x / W;
        W = w;
        base = Math.max(1, speedOf()); // the breakpoint that changes the speed also resizes the copy
        x = wrap(p * W);
        // not held and not on the ticker: back to the resting drift (a glide cut short here, whose
        // release was waiting on it, used to leave the drift standing still with nothing holding it)
        if (anim || (!held() && !ticking)) toIdle();
        else write();
      }
    }
    onCopies?.(Math.max(2, Math.ceil(rootW / W) + 1));
  });

  /* ——— Swipe (touch and pen only): the finger moves the track, a fling glides back into the drift ——— */
  let drag: { id: number; a0: number; c0: number; p0: number; last: number; t: number; v: number; on: boolean } | null = null;
  let draggedAt = 0;
  const along = (e: PointerEvent) => (Y ? e.clientY : e.clientX);
  const across = (e: PointerEvent) => (Y ? e.clientX : e.clientY);
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" || !e.isPrimary) return;
    drag = { id: e.pointerId, a0: along(e), c0: across(e), p0: 0, last: 0, t: e.timeStamp, v: 0, on: false };
  };
  const onMove = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const a = along(e) - drag.a0;
    if (!drag.on) {
      const c = across(e) - drag.c0;
      if (Math.abs(a) < 8 && Math.abs(c) < 8) return;
      if (Math.abs(c) > Math.abs(a)) {
        drag = null; // a page scroll: leave it to the browser
        return;
      }
      drag.on = true;
      stopGlide();
      if (anim) {
        syncFromAnim();
        anim.cancel();
        anim = null;
      }
      stopTick();
      focusX = null;
      holds.drag = true;
      drag.p0 = x - a;
      drag.last = a;
      drag.t = e.timeStamp;
      root.setPointerCapture?.(e.pointerId);
    }
    const dt = e.timeStamp - drag.t;
    if (dt > 0) drag.v = drag.v * 0.25 + ((a - drag.last) / dt) * 1000 * 0.75;
    drag.last = a;
    drag.t = e.timeStamp;
    x = wrap(drag.p0 + a);
    write();
  };
  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (!d.on) return;
    draggedAt = performance.now();
    holds.drag = false;
    resuming = false;
    vel = clamp(d.v, -2500, 2500); // glide from the fling speed back into the drift
    if (held()) vel = 0;
    startTick();
  };
  const onClick = (e: MouseEvent) => {
    // a tap straight after a drag is not a click
    if (performance.now() - draggedAt < 300) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  if (dragOn) {
    // a row: the browser keeps vertical pans (the page scrolls) and pinch zoom; a swipe across is the drift's
    root.style.touchAction = "pan-y pinch-zoom";
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("click", onClick, true);
  }

  // held from the start (the Pause, the closing card's entrance gate): still, at rest, nothing to ease
  if (holds.pause) {
    vel = 0;
    write();
  } else toIdle();
  // one compositor layer for the drift's whole life (removed in destroy)
  track.style.willChange = "transform";
  if (lean) lean.style.willChange = "transform";
  unwatch = watch(
    root,
    (e) => {
      visible = e.isIntersecting;
      sync();
    },
    { rootMargin: "80px" },
  );
  ro.observe(first);
  ro.observe(root);
  if (boost) window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  /** Leave the budget's hard stop for the ordinary held state (no animation, the offset written) */
  function thaw() {
    if (!anim) return;
    syncFromAnim();
    anim.cancel();
    anim = null;
    vel = 0;
    write();
  }

  function hold(key: DriftHold, on: boolean) {
    if (holds[key] === on) return;
    const was = held();
    holds[key] = on;
    if (key !== "budget") {
      if (holds.budget) return; // stopped hard: the other holds apply when the budget lets go
      const ms = key === "turn" ? GLIDE_MS : HOLD_MS;
      if (on) {
        // the first hold eases it to a stop on the compositor; another one changes nothing
        if (!was) glideOut(ms);
        return;
      }
      if (held()) return; // still held by another
      if (glide?.out) {
        // let the ease out land, then ease back in from where it stopped
        const g = glide.a;
        void g.finished.then(
          () => resume(ms),
          // cut short: whatever cut it took over (another hold, a glide in), unless nothing did
          () => {
            if (!destroyed && !glide && !anim && !ticking) resume(ms);
          },
        );
      } else resume(ms);
      return;
    }
    // the phone budget
    if (on) {
      // a hard stop where it is: the compositor animation pauses, nothing ticks
      stopGlide();
      stopTick();
      if (!anim && !(holds.hover || holds.focus || holds.pause || holds.turn || holds.idle || holds.drag)) toIdle();
      anim?.pause();
    } else if (held()) {
      thaw(); // still held by hover, focus or Pause: asleep, as those holds leave it
    } else if (running()) {
      if (anim) anim.play();
      else toIdle();
    }
  }

  return {
    hold,
    focusItem(el) {
      if (!el) {
        focusX = null;
        hold("focus", false);
        return;
      }
      stopGlide();
      if (holds.budget) thaw();
      else if (anim) toLive();
      // one read per focus event, relative to the track (whatever the item's offsetParent);
      // the track's own transform cancels out
      const r = el.getBoundingClientRect();
      const t = track.getBoundingClientRect();
      const off = Y ? r.top - t.top + r.height / 2 : r.left - t.left + r.width / 2;
      const fx = Math.max(-W, Math.min(0, rootW / 2 - off));
      // far jumps cut instead of whooshing across the whole row
      if (Math.abs(fx - x) > rootW) {
        x = fx;
        write();
      }
      focusX = fx;
      holds.focus = true;
      startTick();
    },
    destroy() {
      destroyed = true;
      glide?.a.cancel();
      glide = null;
      stopTick();
      unwatch();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("click", onClick, true);
      if (dragOn) root.style.touchAction = "";
      anim?.cancel();
      anim = null;
      track.style.transform = "";
      track.style.willChange = "";
      if (lean) {
        lean.style.transform = "";
        lean.style.willChange = "";
      }
    },
  };
}
