"use client";

/**
 * Motion + interaction layer for the home work wall. The tiles arrive as
 * server-rendered children already sitting in their SSR positions; this
 * component only moves them (transform/opacity):
 *  - the plane drifts on a slow Lissajous path, pans opposite the pointer
 *    (lerped) and lags a little on the way out (scroll parallax)
 *  - a pointer lens (fine pointers): tiles near the cursor swell, far ones
 *    recede and tilt like the skin of a sphere; the hovered tile lights up
 *    and its title/discipline shows bottom-right
 *  - shuffle: a new justified layout; tiles glide there via CSS transitions
 *    from known coordinates (FLIP without measuring the DOM)
 * Touch: drift + a slow spotlight. Reduced motion: static wall, CSS hover.
 *
 * Cost model — the wall must never tax scrolling:
 *  - DRIFT runs on the compositor: two WAAPI sine loops on wrapper layers.
 *    The lens reads their clocks, so the maths still knows where every
 *    tile is, but idle drift is zero main-thread work.
 *  - PAN + PARALLAX: one transform on the plane's wrapper (not the plane:
 *    see .pan in wall.module.css), written only when it changes.
 *    Copy/fade hand-off only while the hero scrolls; scrolling away under a
 *    resting pointer holds the lens (no per-tile writes, no hit-test).
 *  - LENS: per-tile maths is a few flops; styles are written only for
 *    on-stage tiles and only when the quantised value changes. On-stage
 *    tiles are promoted (will-change) and demoted again as they drift off.
 *  - The rAF loop runs only while the pointer moves, values settle, the
 *    hero scrolls or a shuffle flies. Once settled it sleeps; a 1s "glide"
 *    tick re-targets the lens one second ahead and 1s linear transitions
 *    (compositor) carry the tiles across the curved surface in between.
 *  - REELS (WallReel) join the site-wide playback budget: ≤2 play, the
 *    rest rest on lazy posters; sources sized ≈ rendered width × DPR.
 *  - LAZY IMAGES: tiles about to drift on stage are promoted to eager.
 *  - LAYERS: the plane, the two drift wrappers and playing reels; on fine
 *    pointers also each on-stage lens + veil. The tile entrance fills
 *    backwards only, so a landed tile keeps no layer (touch: ~1 layer).
 * Everything sleeps while the hero is off screen or the tab is hidden.
 */
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Shuffle } from "lucide-react";
import { ease } from "@/components/motion/MotionProvider";
import { cn } from "@/lib/cn";
import { afterPaint } from "@/lib/gsap";
import { deal, layoutRows, partition, type WallBox } from "./layout";
import styles from "./wall.module.css";

interface HoverInfo {
  i: number;
  title: string;
  cat: string;
  kind: string;
}

const SHUFFLE_MS = 1250;
const DIM = 0.5;
/** Lissajous periods (ms): ~70s and ~52s loops */
const PERIOD_X = 70_000;
const PERIOD_Y = 52_000;
/** idle glide step — must match the 1s transitions in wall.module.css */
const GLIDE_MS = 1000;
/** pointer still for this long (and values settled) → the loop may sleep */
const IDLE_MS = 350;
/** quarter-wave sine easings: 0→peak decelerates, peak→0 accelerates */
const OUT_SINE = "cubic-bezier(0.61, 1, 0.88, 1)";
const IN_SINE = "cubic-bezier(0.12, 0, 0.39, 0)";

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const inOut = (p: number) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);

/** One full sine period (0 → +a → 0 → −a → 0) along one axis */
function sineKeys(axis: "x" | "y", a: number): Keyframe[] {
  const tf = (v: number) => (axis === "x" ? `translate3d(${v}px,0,0)` : `translate3d(0,${v}px,0)`);
  return [
    { offset: 0, transform: tf(0), easing: OUT_SINE },
    { offset: 0.25, transform: tf(a), easing: IN_SINE },
    { offset: 0.5, transform: tf(0), easing: OUT_SINE },
    { offset: 0.75, transform: tf(-a), easing: IN_SINE },
    { offset: 1, transform: tf(0) },
  ];
}

export function WallStage({
  aspects,
  words,
  anchor,
  rows,
  width,
  height,
  children,
}: {
  aspects: number[];
  /** which tiles are word tiles (the shuffle keeps them spread out) */
  words: boolean[];
  /** tile that always re-lands in the first view ("hi"), or -1 */
  anchor: number;
  /** first-paint row grouping (tile indices) */
  rows: number[][];
  /** wall size in row heights */
  width: number;
  height: number;
  children: ReactNode;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const driftXRef = useRef<HTMLDivElement>(null);
  const driftYRef = useRef<HTMLDivElement>(null);
  const panRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<HoverInfo | null>(null);
  const [active, setActive] = useState(false);
  const [turns, setTurns] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** set by the engine: wake the loop / refresh media after a shuffle */
  const onShuffle = useRef<() => void>(() => {});

  // Layout the lens math reads; `from` is set while a shuffle is in flight
  const eng = useRef<{ boxes: WallBox[]; from: WallBox[] | null; t0: number }>(null);
  if (!eng.current) eng.current = { boxes: layoutRows(aspects, rows, width).boxes, from: null, t0: 0 };

  const report = useCallback((i: number, el: HTMLElement | null) => {
    if (i < 0 || !el) {
      setActive(false);
      return;
    }
    const { title = "", cat = "", kind = "work" } = el.dataset;
    setHover({ i, title, cat, kind });
    setActive(true);
  }, []);

  useEffect(() => {
    // The engine wakes after first paint, in idle time: its setup (drift
    // loops, observers, measurements, lazy-tile promotion) was part of the
    // ~200 ms post-hydration effects task on a 4×-throttled phone. The SSR
    // wall already shows every tile in place; nothing here is needed for
    // the first frame.
    let stop: (() => void) | undefined;
    const cancel = afterPaint(() => {
      const off = start();
      if (typeof off === "function") stop = off;
    });
    return () => {
      cancel();
      stop?.();
    };

    function start(): (() => void) | void {
      const stage = stageRef.current;
      const xWrap = driftXRef.current;
      const yWrap = driftYRef.current;
      const pan = panRef.current;
      const plane = planeRef.current;
      const e = eng.current;
      if (!stage || !xWrap || !yWrap || !pan || !plane || !e) return;
      const section = stage.closest("section") ?? stage;
      const copy = section.querySelector<HTMLElement>("[data-wall-copy]");
      const fade = section.querySelector<HTMLElement>("[data-wall-fade]");
      const tiles = Array.from(plane.querySelectorAll<HTMLElement>("[data-tile]"));
      const lenses = tiles.map((t) => t.querySelector<HTMLElement>("[data-lens]")!);
      const dims = tiles.map((t) => t.querySelector<HTMLElement>("[data-dim]")!);
      const lazy = tiles.map((t) => t.querySelector<HTMLImageElement>('img[loading="lazy"]'));
      const index = new Map(tiles.map((t, i) => [t, i] as const));
      const rest = tiles.map((t) => parseFloat(t.style.getPropertyValue("--rest")) || DIM);
      const n = tiles.length;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const lensOn = fine && !reduce;

      if (reduce) {
        // Static wall (the playback budget keeps reels on posters): native :hover lights tiles
        plane.setAttribute("data-static", "");
        if (!fine) return () => plane.removeAttribute("data-static");
        const over = (ev: PointerEvent) => {
          const tile = (ev.target as Element).closest<HTMLElement>("[data-tile]");
          report(tile ? (index.get(tile) ?? -1) : -1, tile);
        };
        const out = () => report(-1, null);
        plane.addEventListener("pointerover", over);
        plane.addEventListener("pointerleave", out);
        return () => {
          plane.removeAttribute("data-static");
          plane.removeEventListener("pointerover", over);
          plane.removeEventListener("pointerleave", out);
        };
      }
      plane.setAttribute(lensOn ? "data-lens-on" : "data-touch", "");

      /* ——— drift: compositor-driven sine loops, created paused ——— */
      const driftX = xWrap.animate(sineKeys("x", 0), { duration: PERIOD_X, iterations: Infinity });
      const driftY = yWrap.animate(sineKeys("y", 0), { duration: PERIOD_Y, iterations: Infinity });
      driftX.pause();
      driftY.pause();
      let ax = 0;
      let ay = 0;
      let dx = 0;
      let dy = 0;
      /** drift offset `ahead` ms from now (exact sine; the CSS curve is within ~1%) */
      const driftAt = (ahead: number) => {
        const tx = (Number(driftX.currentTime) || 0) + ahead;
        const ty = (Number(driftY.currentTime) || 0) + ahead;
        dx = ax * Math.sin((tx / PERIOD_X) * Math.PI * 2);
        dy = ay * Math.sin((ty / PERIOD_Y) * Math.PI * 2);
      };

      /* ——— measurements (resize only) ——— */
      let rh = 1;
      let vw = 1;
      let vh = 1;
      let slackX = 0;
      let slackY = 0;
      let top = 0;
      let persp = 0;

      /* ——— pointer (client coords) and its smoothed follower ——— */
      const ptr = { x: 0, y: 0, in: false, t: -1e9, moved: false };
      const sm = { x: 0, y: 0, nx: 0, ny: 0, h: 0 };

      /* ——— per-tile animated state; k* = last written (quantised), NaN = none ——— */
      const st = tiles.map((_, i) => ({ s: 1, rx: 0, ry: 0, dim: rest[i], ks: NaN, kx: 0, ky: 0, o: -1, z: -1, up: false }));
      const live: WallBox[] = e.boxes.map((b) => ({ ...b }));
      let hovered = -1;
      /** the tile the pointer just left (its veil settles at the hover rate) */
      let left = -1;
      let hitAt = 0;
      let panX = 0;
      let panY = 0;
      let planeT = "";
      let copyT = "";
      let fadeO = "";
      let lastSc = -1;

      let raf = 0;
      let last = 0;
      let running = false;
      let inView = false;
      let glideOn = false;
      let tickT = 0;
      let spotT = 0;
      let spot = -1;
      let mediaAt = 0;

      const measure = () => {
        vw = stage.clientWidth || 1;
        vh = stage.clientHeight || 1;
        rh = plane.offsetWidth / width || 1;
        slackX = Math.max(0, (width * rh - vw) / 2 - 4);
        slackY = Math.max(0, (height * rh - vh) / 2 - 4);
        top = section.getBoundingClientRect().top + window.scrollY;
        persp = Math.round(rh * 3.1);
        if (!ptr.in) {
          sm.x = vw / 2;
          sm.y = vh / 2;
        }
        // pan (≤ .42 slack) + drift (≤ .55 / .5 slack) never pass the wall's edge
        const nx = Math.round(slackX * 0.55 * 10) / 10;
        const ny = Math.round(slackY * 0.5 * 10) / 10;
        if (nx !== ax) {
          ax = nx;
          (driftX.effect as KeyframeEffect).setKeyframes(sineKeys("x", ax));
        }
        if (ny !== ay) {
          ay = ny;
          (driftY.effect as KeyframeEffect).setKeyframes(sineKeys("y", ay));
        }
        for (const s of st) s.ks = NaN; // perspective depends on rh → rewrite
        lastSc = -1;
        wake();
      };

      /* ——— hover: hit-test at most every 100ms unless the pointer moved ——— */
      const hitTest = (now: number, force = false) => {
        if (!force && !ptr.moved && now - hitAt < 100) return;
        ptr.moved = false;
        hitAt = now;
        let hit = -1;
        let el: HTMLElement | null = null;
        if (ptr.in) {
          el = document.elementFromPoint(ptr.x, ptr.y)?.closest<HTMLElement>("[data-tile]") ?? null;
          hit = el ? (index.get(el) ?? -1) : -1;
        }
        if (hit !== hovered) {
          left = hovered;
          hovered = hit;
          report(hit, el);
        }
      };

      /**
       * Lens pass over every tile (cheap maths), writing styles only for the
       * ones on stage and only when a quantised value changes. `kT`/`kD` are
       * lerp factors (1 = snap to target), `kH` the snappier veil rate of the
       * hovered tile and the one just left (hover = snappy: ~190ms, not
       * ~330ms); `ahead` ms predicts the drift. Returns the largest change
       * still pending on stage, in write quanta.
       */
      const lens = (kT: number, kD: number, kH: number, ahead: number): number => {
        driftAt(ahead);
        const R = Math.hypot(vw, vh) * 0.5;
        const ox = vw / 2 + dx + panX - (width * rh) / 2;
        const oy = vh / 2 + dy + panY - (height * rh) / 2;
        const bx = vw / 2 + (sm.x - vw / 2) * sm.h;
        const by = vh / 2 + (sm.y - vh / 2) * sm.h;
        const power = 0.8 + 0.35 * sm.h;
        let pending = 0;
        for (let i = 0; i < n; i++) {
          const b = live[i];
          const cx = ox + (b.x + b.w / 2) * rh;
          const cy = oy + (b.y + 0.5) * rh;
          const ux = (cx - bx) / R;
          const uy = (cy - by) / R;
          const f = Math.exp(-(ux * ux + uy * uy) * 3.2);
          const on = i === hovered;
          const s = st[i];
          const tS = 1 + power * (0.11 * f - 0.09 * (1 - f)) + (on ? 0.035 : 0);
          const tY = Math.tanh(ux * 1.5) * 21 * power;
          const tX = -Math.tanh(uy * 1.5) * 17 * power;
          const tD = on ? 0 : Math.max(0.12, rest[i] - 0.24 * f * sm.h);
          s.s += (tS - s.s) * kT;
          s.ry += (tY - s.ry) * kT;
          s.rx += (tX - s.rx) * kT;
          s.dim += (tD - s.dim) * (on || i === left ? kH : kD);

          const lensEl = lenses[i];
          const hw = (b.w * rh) / 2 + 24;
          if (cx + hw < 0 || cx - hw > vw || cy + rh * 0.6 < 0 || cy - rh * 0.6 > vh) {
            // Off stage: drop the transform and the layer until it drifts back
            if (s.up) {
              lensEl.style.transform = "";
              lensEl.style.willChange = "";
              dims[i].style.willChange = "";
              s.up = false;
              s.ks = NaN;
            }
            continue;
          }
          if (!s.up) {
            lensEl.style.willChange = "transform";
            dims[i].style.willChange = "opacity";
            s.up = true;
          }
          pending = Math.max(
            pending,
            Math.abs(tS - s.s) * 1000,
            Math.abs(tY - s.ry) * 10,
            Math.abs(tX - s.rx) * 10,
            Math.abs(tD - s.dim) * 100,
          );
          const qs = Math.round(s.s * 1000);
          const qx = Math.round(s.rx * 10);
          const qy = Math.round(s.ry * 10);
          if (qs !== s.ks || qx !== s.kx || qy !== s.ky) {
            lensEl.style.transform = `perspective(${persp}px) rotateX(${qx / 10}deg) rotateY(${qy / 10}deg) scale(${qs / 1000})`;
            s.ks = qs;
            s.kx = qx;
            s.ky = qy;
          }
          const o = Math.round(s.dim * 100);
          if (o !== s.o) {
            dims[i].style.opacity = String(o / 100);
            s.o = o;
          }
          const z = on ? 40 : Math.round(f * 30);
          if (z !== s.z) {
            tiles[i].style.zIndex = String(z);
            s.z = z;
          }
        }
        return pending;
      };

      /* ——— lazy images: promote tiles about to drift on stage (analytic
         geometry — no dependence on when IO notices compositor motion) ——— */
      let pendingLazy = lazy.some(Boolean);
      const refreshMedia = () => {
        if (!pendingLazy) return;
        driftAt(0);
        const ox = vw / 2 + dx + panX - (width * rh) / 2;
        const oy = vh / 2 + dy + panY - (height * rh) / 2;
        // Touch walls only drift (≤ ~20 px/s) and this runs every second, so
        // a thin ring is enough there; the pointer pan can sweep much faster.
        // (0.75 on a phone fetched a whole off-screen ring of ~14 tiles at load.)
        const pad = rh * (lensOn ? 0.75 : 0.3);
        pendingLazy = false;
        for (let i = 0; i < n; i++) {
          const img = lazy[i];
          if (!img) continue;
          const b = e.boxes[i];
          const x0 = ox + b.x * rh;
          const y0 = oy + b.y * rh;
          if (x0 + b.w * rh > -pad && x0 < vw + pad && y0 + rh > -pad && y0 < vh + pad) {
            img.loading = "eager";
            lazy[i] = null;
          } else pendingLazy = true;
        }
      };

      /* ——— the loop: only while something is moving ——— */
      const frame = (now: number) => {
        raf = 0;
        if (!running) return;
        const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
        last = now;
        const scrollY = window.scrollY;
        const stageTop = top - scrollY;
        const sc = clamp(scrollY - top, 0, vh);
        let busy = sc !== lastSc;
        lastSc = sc;
        // Scrolling away under a resting pointer: the lens holds its shape (no
        // per-tile tilt / veil / z-index writes, no hit-test) while the plane
        // keeps its pan + parallax and the copy lifts. Those ~21 tile writes a
        // frame were most of the wall's cost in the hero → logos hand-off.
        // Moving the mouse, or scrolling back to the top, hands it back.
        const hold = sc > 0.5 && now - ptr.t >= IDLE_MS && !e.from && !released;

        if (lensOn) {
          // 1 — hover, while layout is still clean from last frame
          if (!hold) hitTest(now);
          // 2 — pointer smoothing (frame-rate independent); snaps once settled
          const px = ptr.x;
          const py = ptr.y - stageTop;
          const tx = ptr.in ? px : vw / 2;
          const ty = ptr.in ? py : vh / 2;
          const tnx = ptr.in ? clamp(px / vw, 0, 1) * 2 - 1 : 0;
          const tny = ptr.in ? clamp(py / vh, 0, 1) * 2 - 1 : 0;
          const th = ptr.in ? 1 : 0;
          const kPos = 1 - Math.exp(-dt * 5);
          const kPan = 1 - Math.exp(-dt * 1.8);
          sm.h += (th - sm.h) * (1 - Math.exp(-dt * 2.5));
          sm.x += (tx - sm.x) * kPos;
          sm.y += (ty - sm.y) * kPos;
          sm.nx += (tnx - sm.nx) * kPan;
          sm.ny += (tny - sm.ny) * kPan;
          const settled =
            Math.abs(th - sm.h) < 0.003 &&
            Math.abs(tx - sm.x) < 0.5 &&
            Math.abs(ty - sm.y) < 0.5 &&
            Math.abs(tnx - sm.nx) * slackX < 0.6 &&
            Math.abs(tny - sm.ny) * slackY < 0.6;
          if (settled) {
            sm.h = th;
            sm.x = tx;
            sm.y = ty;
            sm.nx = tnx;
            sm.ny = tny;
          } else busy = true;
        }

        // 3 — plane: opposite-the-pointer pan + scroll parallax (drift is on
        // the wrappers). Pan ≤ .42 slack + drift ≤ .55 slack stays in bounds.
        panX = -sm.nx * slackX * 0.42;
        panY = -sm.ny * slackY * 0.42 + sc * 0.35;
        const pt = `translate3d(${panX.toFixed(1)}px,${panY.toFixed(1)}px,0)`;
        if (pt !== planeT) {
          pan.style.transform = pt;
          planeT = pt;
        }
        if (copy) {
          const ct = sc > 0.5 ? `${(-sc * 0.18).toFixed(1)}|${(1 - clamp(sc / (vh * 0.45), 0, 1)).toFixed(3)}` : "";
          if (ct !== copyT) {
            const [ty, op] = ct ? ct.split("|") : ["", ""];
            copy.style.transform = ty ? `translate3d(0,${ty}px,0)` : "";
            copy.style.opacity = op;
            // Chrome still paints composited text at ~1% opacity — and an
            // invisible CTA shouldn't catch clicks — so hide it outright
            copy.style.visibility = op && +op < 0.03 ? "hidden" : "";
            copyT = ct;
          }
        }
        if (fade) {
          // hand off to the next section: the wall sinks into the page colour
          const fo = sc > 0.5 ? clamp((sc / vh) * 1.3, 0, 0.9).toFixed(3) : "";
          if (fo !== fadeO) {
            fade.style.opacity = fo;
            fadeO = fo;
          }
        }

        // Touch: nothing else is continuous — scroll events wake the next frame
        if (!lensOn) return;

        // 4 — shuffle in flight: follow the same curve the CSS transition uses
        if (e.from) {
          busy = true;
          const p = (now - e.t0) / SHUFFLE_MS;
          const k = inOut(clamp(p, 0, 1));
          for (let i = 0; i < n; i++) {
            const a = e.from[i];
            const b = e.boxes[i];
            live[i].x = a.x + (b.x - a.x) * k;
            live[i].y = a.y + (b.y - a.y) * k;
            live[i].w = a.w + (b.w - a.w) * k;
          }
          if (p >= 1.15) e.from = null;
        } else if (live[0] !== undefined && live[0].x !== e.boxes[0].x) {
          for (let i = 0; i < n; i++) Object.assign(live[i], e.boxes[i]);
        }

        // 5 — lens, frame-rate-independent lerps (held while scrolling away;
        // one pass on the way back in re-applies the tilt the release dropped)
        const pending = hold ? 0 : lens(1 - Math.exp(-dt * 7), 1 - Math.exp(-dt * 9), 1 - Math.exp(-dt * 16), 0);
        released = false;
        if (now - ptr.t < IDLE_MS || pending > 3) busy = true;
        if (now - mediaAt > 500) {
          mediaAt = now;
          refreshMedia();
        }

        if (busy) raf = requestAnimationFrame(frame);
        else {
          // settled: sleep, and let the glide carry the lens as the wall drifts
          last = 0;
          glideOn = true;
          plane.setAttribute("data-glide", "");
          tick();
        }
      };

      const wake = () => {
        if (!running || raf) return;
        if (glideOn) {
          // cancel the glide transitions (values land on their 1s-ahead
          // targets — a hair's difference) and hand back to the loop
          glideOn = false;
          plane.removeAttribute("data-glide");
        }
        raf = requestAnimationFrame(frame);
      };

      /** 1s heartbeat while on screen: glide step (idle lens) + media */
      const tick = () => {
        clearTimeout(tickT);
        tickT = 0;
        if (!running) return;
        if (lensOn && glideOn && !raf) {
          hitTest(performance.now(), true); // the wall drifts under a resting pointer
          lens(1, 1, 1, GLIDE_MS);
        }
        refreshMedia();
        tickT = window.setTimeout(tick, GLIDE_MS);
      };

      // Touch: no hover, so a slow spotlight lights one visible tile at a time
      const spotlight = () => {
        spotT = window.setTimeout(spotlight, 2800);
        if (n < 2) return;
        driftAt(0);
        const ox = vw / 2 + dx + panX - (width * rh) / 2;
        const oy = vh / 2 + dy + panY - (height * rh) / 2;
        const picks: number[] = [];
        for (let i = 0; i < n; i++) {
          const b = e.boxes[i];
          const cx = ox + (b.x + b.w / 2) * rh;
          const cy = oy + (b.y + 0.5) * rh;
          if (i !== spot && cx > rh * 0.4 && cx < vw - rh * 0.4 && cy > vh * 0.14 && cy < vh * 0.5) picks.push(i);
        }
        if (spot >= 0) {
          const prev = dims[spot];
          prev.style.opacity = "";
          // keep the veil on its own layer only while it fades back
          window.setTimeout(() => {
            if (prev.style.opacity === "") prev.style.willChange = "";
          }, 1500);
        }
        spot = picks.length ? picks[Math.floor(Math.random() * picks.length)] : -1;
        if (spot >= 0) {
          dims[spot].style.willChange = "opacity";
          dims[spot].style.opacity = "0";
        }
      };

      /* ——— layers: the lens tilt is a 3D transform, so every on-stage tile
         keeps a compositor layer (~80 with their veils) even without
         will-change. Once the hero is off screen they only slow down every
         later frame, so drop them — at idle, not in the scroll frame that
         took the hero away. The loop rebuilds them on its first frame back. */
      let releaseT = 0;
      let released = false;
      const release = () => {
        releaseT = 0;
        if (running) return;
        released = true;
        for (let i = 0; i < n; i++) {
          const s = st[i];
          if (!s.up) continue;
          lenses[i].style.transform = "";
          lenses[i].style.willChange = "";
          dims[i].style.willChange = "";
          s.up = false;
          s.ks = NaN;
        }
      };
      const ric = typeof window.requestIdleCallback === "function";
      const idle = (cb: () => void): number =>
        ric ? window.requestIdleCallback(cb, { timeout: 1500 }) : window.setTimeout(cb, 400);
      const unidle = (id: number) => (ric ? window.cancelIdleCallback(id) : window.clearTimeout(id));

      const sync = () => {
        const go = inView && !document.hidden;
        if (go === running) return;
        running = go;
        if (releaseT) {
          unidle(releaseT);
          releaseT = 0;
        }
        if (go) {
          driftX.play();
          driftY.play();
          last = 0;
          lastSc = -1;
          wake();
          tick();
          if (!lensOn) spotT = window.setTimeout(spotlight, 1400);
        } else {
          driftX.pause();
          driftY.pause();
          cancelAnimationFrame(raf);
          raf = 0;
          clearTimeout(tickT);
          clearTimeout(spotT);
          if (glideOn) {
            glideOn = false;
            plane.removeAttribute("data-glide");
          }
          if (lensOn) releaseT = idle(release);
        }
      };

      const onMove = (ev: PointerEvent) => {
        if (ev.pointerType !== "mouse") return;
        ptr.x = ev.clientX;
        ptr.y = ev.clientY;
        ptr.in = true;
        ptr.t = performance.now();
        ptr.moved = true;
        wake();
      };
      const onLeave = () => {
        ptr.in = false;
        ptr.moved = true;
        // The page scrolled the hero out from under a still pointer (Chrome
        // fires pointerleave with no movement): keep holding the lens rather
        // than replaying the hover fade-out mid-scroll. A real exit (the
        // pointer was just moving) or one at the top relaxes it as before.
        const now = performance.now();
        if (lastSc <= 0.5 || now - ptr.t < IDLE_MS) ptr.t = now;
        wake();
      };
      const onScroll = () => {
        if (running && clamp(window.scrollY - top, 0, vh) !== lastSc) wake();
      };

      onShuffle.current = () => {
        refreshMedia(); // start loading whatever lands on stage
        wake();
        window.setTimeout(refreshMedia, SHUFFLE_MS + 200);
      };

      measure();
      const io = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        sync();
      });
      io.observe(section);
      const ro = new ResizeObserver(measure);
      ro.observe(stage);
      document.addEventListener("visibilitychange", sync);
      window.addEventListener("scroll", onScroll, { passive: true });
      if (lensOn) {
        section.addEventListener("pointermove", onMove, { passive: true });
        section.addEventListener("pointerleave", onLeave);
      }

      return () => {
        running = false;
        cancelAnimationFrame(raf);
        clearTimeout(tickT);
        clearTimeout(spotT);
        if (releaseT) unidle(releaseT);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", sync);
        window.removeEventListener("scroll", onScroll);
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerleave", onLeave);
        onShuffle.current = () => {};
        driftX.cancel();
        driftY.cancel();
        plane.removeAttribute("data-lens-on");
        plane.removeAttribute("data-touch");
        plane.removeAttribute("data-glide");
        pan.style.transform = "";
        tiles.forEach((t, i) => {
          t.style.zIndex = "";
          lenses[i].style.transform = "";
          lenses[i].style.willChange = "";
          dims[i].style.opacity = "";
          dims[i].style.willChange = "";
        });
        if (fade) fade.style.opacity = "";
        if (copy) {
          copy.style.transform = "";
          copy.style.opacity = "";
          copy.style.visibility = "";
        }
      };
    }
  }, [width, height, report]);

  const shuffle = useCallback(() => {
    const plane = planeRef.current;
    const e = eng.current;
    if (!plane || !e) return;
    const tiles = Array.from(plane.querySelectorAll<HTMLElement>("[data-tile]"));
    if (!tiles.length) return;
    const order = deal(words, anchor);
    const next = layoutRows(aspects, partition(order, aspects, rows.length), width).boxes;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Snapshot where tiles are now (mid-flight if shuffled twice)
    const now = performance.now();
    if (e.from) {
      const k = inOut(clamp((now - e.t0) / SHUFFLE_MS, 0, 1));
      e.from = e.from.map((a, i) => ({
        x: a.x + (e.boxes[i].x - a.x) * k,
        y: a.y + (e.boxes[i].y - a.y) * k,
        w: a.w + (e.boxes[i].w - a.w) * k,
      }));
    } else {
      e.from = e.boxes;
    }
    e.boxes = next;
    e.t0 = now;

    if (!reduce) plane.setAttribute("data-shuffling", "");
    tiles.forEach((el, i) => {
      const b = next[i];
      const delay = Math.round(Math.random() * 140);
      el.style.setProperty("--sd", `${delay}ms`);
      el.style.setProperty("--x", b.x.toFixed(4));
      el.style.setProperty("--y", b.y.toFixed(4));
      el.style.setProperty("--w", b.w.toFixed(4));
      if (!reduce) {
        // a little "lift" while cards fly, so the deal reads as depth
        el.querySelector<HTMLElement>("[data-face]")?.animate(
          [{ transform: "scale(1)" }, { transform: "scale(0.9)", offset: 0.45 }, { transform: "scale(1)" }],
          { duration: SHUFFLE_MS, delay, easing: "cubic-bezier(0.65,0,0.35,1)" },
        );
      }
    });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => plane.removeAttribute("data-shuffling"), SHUFFLE_MS + 250);
    onShuffle.current();
    setTurns((v) => v + 1);
  }, [aspects, words, anchor, rows.length, width]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const verb = hover?.kind === "contact" ? "Say hello" : hover?.kind === "service" ? "Explore service" : "View project";

  return (
    <>
      <div ref={stageRef} aria-hidden className={cn("absolute inset-0 z-0", styles.stage)}>
        <div ref={driftXRef} className={styles.drift}>
          <div ref={driftYRef} className={styles.drift}>
            <div ref={panRef} className={styles.pan}>
              <div
                ref={planeRef}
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
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Shuffle — right edge on desktop (like a contact-sheet tool), under the nav on phones; landscape
          phones (≤ 500 px tall) centre it too, where the one-line kicker runs right under the nav */}
      <button
        type="button"
        onClick={shuffle}
        aria-label="Shuffle the work wall"
        className="glass-chip hero-fade group/sh absolute right-[var(--gutter)] top-[calc(var(--nav-h)+1rem)] z-20 flex size-12 flex-col items-center justify-center gap-1 rounded-md text-fg transition-[background-color,transform] duration-200 ease-[var(--ease-out-quint)] hover:bg-white/[0.12] active:scale-95 md:top-1/2 md:h-16 md:w-16 md:-translate-y-1/2 [@media(orientation:landscape)_and_(max-height:500px)]:top-1/2 [@media(orientation:landscape)_and_(max-height:500px)]:-translate-y-1/2"
        style={{ "--d": "0.9s" } as CSSProperties}
      >
        <Shuffle
          aria-hidden
          strokeWidth={1.75}
          className={cn("size-[18px]", styles.spin, turns % 2 === 1 && styles.spinning)}
        />
        <span className="hidden text-[0.6875rem] font-medium tracking-[0.02em] text-fg-2 group-hover/sh:text-fg md:block">
          shuffle
        </span>
      </button>

      {/* Hover label — fine pointers, wide enough to clear the CTA row */}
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
