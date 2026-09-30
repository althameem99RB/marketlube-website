/**
 * Velocity marquee engine: one row drifting left forever, pushed by page
 * scroll speed (down = faster, up = the other way), leaning with a sprung
 * skewX, easing to a stop under the mouse, a keyboard focus or the pause
 * button.
 *
 * Cost model
 * - At rest the steady drift is a Web Animations transform animation, so
 *   the compositor runs it and the main thread does nothing per frame.
 * - Scrolling, hover, focus or pause hand the row to a gsap.ticker callback
 *   (the same RAF that drives Lenis). It writes the track's translate (and
 *   the lean wrapper's skew) per frame
 *   and reads nothing from layout: scroll velocity is sampled in the passive
 *   scroll listener (window.scrollY, once per scroll event), and the copy
 *   width comes from a ResizeObserver. When the row settles back to its
 *   resting speed, the compositor animation resumes from the same offset.
 * - The lean (skewX) lives on its own wrapper layer, not on the moving
 *   track: a skew on the translated 7,000 px track re-layerized it every
 *   frame (Layerize 64–79 ms over a short scroll vs 6–7 ms split). Same
 *   pixels — a horizontal shear commutes with a horizontal move, and both
 *   boxes are the track's height, so the shear pivots on the same line.
 * - Everything sleeps while the row is offscreen or the tab is hidden.
 */
import { gsap } from "@/lib/gsap";

/**
 * Resting drift in px/s, fixed so adding or removing clients never changes
 * the pace. Two values because the row itself is smaller below 768px
 * (marquee.module.css: 0.84 zoom, tighter gaps); both match the pace the
 * row was tuned at (about 88.5 and 61 px/s, measured at 1440 and 390).
 */
const SPEED_WIDE = 88;
const SPEED_NARROW = 61;
const WIDE = "(min-width: 768px)";
/** Row px/s gained per px/s of page scroll */
const BOOST = 0.3;
const MAX_BOOST = 1400;
/** Lean: degrees per px/s of extra speed, clamped */
const SKEW_PER = 0.0055;
const MAX_SKEW = 4;

export type HoldKey = "hover" | "focus" | "pause";

export interface Engine {
  hold(key: HoldKey, on: boolean): void;
  /** Keyboard focus landed on this item (null = focus left the row) */
  focusItem(el: HTMLElement | null): void;
  destroy(): void;
}

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
/** Frame-rate independent lerp factor for a time constant tau (s) */
const ease = (dt: number, tau: number) => 1 - Math.exp(-dt / tau);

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
  const first = track.firstElementChild as HTMLElement;
  // One read at boot (the SSR'd track is untransformed); ResizeObserver after.
  // Fractional on purpose: a rounded width drifts a pixel at every wrap.
  let W = first.getBoundingClientRect().width || 1;
  let rootW = root.clientWidth;
  const wide = window.matchMedia(WIDE);
  const speed = () => (wide.matches ? SPEED_WIDE : SPEED_NARROW);
  let base = speed(); // px/s at rest (the row moves left, so velocity is -base)

  let x = 0; // track offset, kept in (-W, 0]
  let vel = -base;
  let skew = 0;
  let skewV = 0;
  let calm = 0;
  let focusX: number | null = null;
  /** Picking back up after a hover/focus/pause stop (quick, and no lean) */
  let resuming = false;

  // Page-scroll velocity, sampled by the scroll listener
  let lastY = window.scrollY;
  let lastT = performance.now();
  let rawV = 0; // px/s at the last scroll event (down > 0)
  let sv = 0; // smoothed

  const holds: Record<HoldKey, boolean> = { hover: false, focus: false, pause: paused };
  let visible = false;
  let hidden = document.hidden;
  let anim: Animation | null = null;
  let ticking = false;
  let written = "";
  let leaned = "";

  const held = () => holds.hover || holds.focus || holds.pause;
  const running = () => visible && !hidden;
  const wrap = (v: number) => {
    v %= W;
    return v > 0 ? v - W : v;
  };
  const duration = () => (W / base) * 1000;

  function write() {
    const t = `translate3d(${x.toFixed(2)}px,0,0)`;
    if (t !== written) {
      track.style.transform = t;
      written = t;
    }
    const k = Math.abs(skew) > 0.005 ? `skewX(${skew.toFixed(2)}deg)` : "";
    if (k !== leaned) {
      lean.style.transform = k;
      leaned = k;
    }
  }

  /** Read the compositor's current offset back into x */
  function syncFromAnim() {
    if (!anim) return;
    const d = duration();
    const t = Number(anim.currentTime) || 0;
    x = wrap(-((t % d) / d) * W);
  }

  /** Hand the resting drift to the compositor */
  function toIdle() {
    stopTick();
    vel = -base;
    skew = skewV = sv = 0;
    resuming = false;
    anim?.cancel();
    track.style.transform = "";
    written = "";
    lean.style.transform = "";
    leaned = "";
    anim = track.animate([{ transform: "translate3d(0,0,0)" }, { transform: `translate3d(${-W}px,0,0)` }], {
      duration: duration(),
      iterations: Infinity,
    });
    anim.currentTime = (-x / W) * duration();
    if (!running()) anim.pause();
  }

  /** Take the row onto the main-thread ticker (scroll boost, hover, focus, pause) */
  function toLive() {
    if (anim) {
      syncFromAnim();
      anim.cancel();
      anim = null;
      write();
    }
    startTick();
  }

  function startTick() {
    if (ticking || !running()) return;
    ticking = true;
    gsap.ticker.add(tick);
  }
  function stopTick() {
    if (!ticking) return;
    ticking = false;
    gsap.ticker.remove(tick);
  }

  function tick(_time: number, deltaMs: number) {
    const dt = clamp(deltaMs, 1, 50) / 1000;
    // No scroll event for a few frames = the page has stopped
    if (performance.now() - lastT > 90) rawV = 0;
    sv += (rawV - sv) * ease(dt, 0.08);

    const hold = held();
    const boost = hold ? 0 : clamp(sv * BOOST, -MAX_BOOST, MAX_BOOST);
    const target = hold ? 0 : -(base + boost);
    // A scroll push begins with the scroll itself
    if (resuming && Math.abs(sv) > 40) resuming = false;
    // Hover/focus/pause stop — and pick back up — in ~200 ms (tau × 3). A
    // scroll push lands fast and lets go slowly, like momentum.
    const tau = hold ? 0.07 : resuming ? 0.08 : Math.abs(target + base) > Math.abs(vel + base) ? 0.1 : 0.45;
    vel += (target - vel) * ease(dt, tau);

    if (focusX !== null) {
      vel = 0;
      x += (focusX - x) * ease(dt, 0.12);
      if (Math.abs(focusX - x) < 0.05) x = focusX;
    } else {
      x = wrap(x + vel * dt);
    }

    // Lean with the extra speed on a slightly under-damped spring
    const skewTarget = hold || resuming ? 0 : clamp(-(vel + base) * SKEW_PER, -MAX_SKEW, MAX_SKEW);
    skewV += (170 * (skewTarget - skew) - 22 * skewV) * dt;
    skew += skewV * dt;

    write();

    if (hold) {
      calm = 0;
      const still =
        Math.abs(vel) < 0.3 && Math.abs(skew) < 0.01 && Math.abs(skewV) < 0.05 && (focusX === null || x === focusX);
      if (still) {
        vel = skew = skewV = 0;
        write();
        stopTick(); // asleep until hover/focus/pause changes
      }
      return;
    }
    const settled =
      Math.abs(vel + base) < base * 0.02 && Math.abs(skew) < 0.02 && Math.abs(skewV) < 0.05 && Math.abs(sv) < 4;
    calm = settled ? calm + 1 : 0;
    if (calm > 6) {
      calm = 0;
      toIdle();
    }
  }

  function sync() {
    if (running()) {
      track.style.willChange = "transform";
      lean.style.willChange = "transform";
      if (anim) anim.play();
      else startTick();
    } else {
      track.style.willChange = "";
      lean.style.willChange = "";
      stopTick();
      // Park at the resting drift: a row that leaves mid-boost shouldn't come
      // back still leaning. (toIdle pauses its animation while not running.)
      if (!anim && !held()) toIdle();
      else anim?.pause();
    }
  }

  const onScroll = () => {
    if (!running()) return; // offscreen: don't even read the scroll position
    const now = performance.now();
    const y = window.scrollY;
    const dtMs = now - lastT;
    // Two events in one frame: keep the last estimate. Long gaps restart it.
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

  const io = new IntersectionObserver(
    (entries) => {
      // A batch can hold several records for the root; the last one is now
      visible = entries[entries.length - 1].isIntersecting;
      sync();
    },
    { rootMargin: "80px 0px" },
  );
  const ro = new ResizeObserver((entries) => {
    for (const e of entries) {
      const w = e.borderBoxSize?.[0]?.inlineSize ?? e.contentRect.width;
      if (e.target === root) {
        rootW = w;
      } else if (w > 0 && Math.abs(w - W) > 0.01) {
        syncFromAnim();
        const p = x / W;
        W = w;
        base = speed(); // the breakpoint that changes the speed also resizes the copy
        x = wrap(p * W);
        if (anim) toIdle();
        else write();
      }
    }
    onCopies(Math.max(2, Math.ceil(rootW / W) + 1));
  });

  if (holds.pause) write();
  else toIdle();
  io.observe(root);
  ro.observe(first);
  ro.observe(root);
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);

  function hold(key: HoldKey, on: boolean) {
    if (holds[key] === on) return;
    holds[key] = on;
    if (!held()) resuming = true;
    if (on && anim) toLive();
    else startTick(); // no-op while idle, ticking or offscreen
  }

  return {
    hold,
    focusItem(el) {
      if (!el) {
        focusX = null;
        hold("focus", false);
        return;
      }
      if (anim) toLive();
      // one read per focus event; offsetLeft ignores the track's transform
      const fx = Math.max(-W, Math.min(0, rootW / 2 - (el.offsetLeft + el.offsetWidth / 2)));
      // Far jumps cut instead of whooshing across the whole row
      if (Math.abs(fx - x) > rootW) {
        x = fx;
        write();
      }
      focusX = fx;
      holds.focus = true;
      startTick();
    },
    destroy() {
      stopTick();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      anim?.cancel();
      anim = null;
      track.style.transform = "";
      track.style.willChange = "";
      lean.style.transform = "";
      lean.style.willChange = "";
    },
  };
}
