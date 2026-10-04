/**
 * The home work wall's engine. WallStage loads it (a chunk of its own)
 * once the page has loaded, or as soon as someone reaches for the wall:
 * the server renders the first deal in place, so nothing here is needed
 * for the first paint, and none of it rides in the page's first download.
 * It moves the cards with transform/opacity only:
 *  - the plane drifts on a slow Lissajous path, pans opposite the pointer
 *    (lerped) and lags a little on the way out (scroll parallax)
 *  - a pointer lens (fine pointers): tiles near the cursor swell, far ones
 *    recede and tilt like the skin of a sphere; the hovered tile lights up
 *    and its title/discipline shows bottom-right; a site we built scrolls
 *    its living capture while it is hovered
 *  - shuffle: a new deal; cards glide there via CSS transitions on
 *    `transform` (every card keeps its width, so a flight is compositor
 *    work only) from known coordinates (FLIP without measuring the DOM).
 *    Each shuffle also brings in the next pieces of the work queue: they
 *    are fetched and decoded in idle time beforehand, put on cards of their
 *    own shape that are off screen at that moment, and dealt centre stage
 *    (newest first). Beyond a phone the first two of every shape decode
 *    ahead too, so every deal finds new work for whichever cards are off
 *    screen (see preparePlan). The page carries the queue's first few
 *    pieces; the rest is /wall-deck.json, fetched once the page has settled.
 *  - auto-shuffle: about every 7 s (8 s on phones) of time the wall is
 *    actually watched: only after the page has loaded and gone idle (never
 *    before the largest paint), while the hero is on screen and the tab
 *    visible, never while the pointer is on the wall, keyboard focus is in
 *    the hero (Shuffle, Pause, the two buttons) or a finger just touched
 *    it, never under reduced motion. The Shuffle button restarts the count;
 *    Pause / Play (WCAG 2.2.2) stops the deals, the drift, the touch
 *    spotlight and the wall's films.
 * Touch: drift + a slow spotlight. Reduced motion: static wall, CSS hover,
 * the Shuffle button re-deals without motion.
 *
 * Cost model: the wall must never tax scrolling:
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
 *  - FILMS (WallReel) join the site-wide playback budget, and the wall
 *    picks which may play at all: the two nearest the middle (one on a
 *    phone), within a per-visit allowance of distinct films (6; on a phone
 *    1 until the first scroll or tap, then 3; the AI films' larger files
 *    not before that on a phone), so a shuffle every few seconds never
 *    turns into a stream of downloads. The rest rest on their first frame.
 *  - LAZY IMAGES: tiles about to drift on stage are promoted to eager.
 *  - LAYERS: the plane, the two drift wrappers and playing reels; on fine
 *    pointers also each on-stage lens + veil. The tile entrance fills
 *    backwards only, so a landed tile keeps no layer (touch: ~1 layer).
 * Everything sleeps while the hero is off screen or the tab is hidden.
 */
import type { WallDeck, WallPiece, WallQueuePiece } from "@/content/wall";
import { afterLoad, decodeImage } from "@/components/work-slider/motion-util";
import { getImageProps } from "next/image";
import { faceImg, shapeWidth } from "./face";
import { idle } from "./idle";
import { dealOrder, dealRows } from "./deal";
import { placeRows, type WallBox } from "./layout";

export interface HoverInfo {
  i: number;
  title: string;
  cat: string;
  kind: string;
}

/** The cards' places, kept by the page across engine restarts; `from` is set while a deal is in flight */
export interface WallLayout {
  boxes: WallBox[];
  from: WallBox[] | null;
  t0: number;
}

/** What the engine gets from WallStage */
export interface WallHost {
  stage: HTMLElement;
  xWrap: HTMLElement;
  yWrap: HTMLElement;
  pan: HTMLElement;
  plane: HTMLElement;
  deck: WallDeck;
  /** every piece the cards may show: the page's, then the rest of the queue (the engine appends) */
  pieces: WallPiece[];
  layout: WallLayout;
  /** the cards' pieces right now */
  assign(): number[];
  /** a deal gave cards new pieces: render them now (the cards fly in this frame) */
  setAssign(next: number[]): void;
  setLive(live: ReadonlySet<number>): void;
  /** the hovered card's label (null: the pointer left the wall) */
  hover(info: HoverInfo | null): void;
  /** a deal happened (the Shuffle icon turns) */
  dealt(): void;
  paused(): boolean;
  /** let a phone's deferred pictures in */
  ready(): void;
}

export interface WallEngine {
  shuffle(auto: boolean): void;
  pause(paused: boolean): void;
  stop(): void;
}

/** Where the plane sits in the stage right now (drift + pan included), for "is this card on screen" */
type Geo = { vw: number; vh: number; rh: number; ox: number; oy: number };

const SHUFFLE_MS = 1250;
/** Watched time between two deals of their own: a calm wall that rests most of the time */
const AUTO_MS = 7000;
const AUTO_MS_PHONE = 8000;
/** A finger on the wall (about to tap a tile?) holds the next deal this long */
const TOUCH_HOLD = 4000;
/**
 * Deals of its own in a row with nobody touching the page (about a minute and a half): then the
 * wall only drifts until the next scroll, touch, key or pointer move. A tab left open on the hero
 * stops fetching new pieces and spends no more battery on deals.
 */
const AUTO_RUN = 12;
/** Pieces a deal brings in (phones show about half the cards a laptop does) */
const SWAP = 8;
const SWAP_PHONE = 5;
/** Beyond a phone, pieces of every shape decoded ahead besides the next in line (see preparePlan) */
const SHAPE_AHEAD = 2;
/** Distinct films the wall may load in one visit (see the header) */
const FILM_CAP = 6;
const FILM_CAP_PHONE = 3;
const PHONE = "(max-width: 767px)";
const DIM = 0.5;
/** Lissajous periods (ms): ~70s and ~52s loops */
const PERIOD_X = 70_000;
const PERIOD_Y = 52_000;
/** idle glide step: must match the 1s transitions in wall.module.css */
const GLIDE_MS = 1000;
/** pointer still for this long (and values settled) → the loop may sleep */
const IDLE_MS = 350;
/** a site we built: hover this long before its page starts to scroll */
const SITE_HOLD = 450;
/** quarter-wave sine easings: 0→peak decelerates, peak→0 accelerates */
const OUT_SINE = "cubic-bezier(0.61, 1, 0.88, 1)";
const IN_SINE = "cubic-bezier(0.12, 0, 0.39, 0)";
const NONE: ReadonlySet<number> = new Set();

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const inOut = (p: number) => (p < 0.5 ? 8 * p ** 4 : 1 - (-2 * p + 2) ** 4 / 2);
const sameSet = (a: ReadonlySet<number>, b: ReadonlySet<number>) => a.size === b.size && [...a].every((x) => b.has(x));
/** An element's current vertical translate (px), mid-animation included */
const shiftOf = (el: Element) => {
  const t = getComputedStyle(el).transform;
  return t && t !== "none" ? new DOMMatrixReadOnly(t).m42 : 0;
};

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

/** A piece from /wall-deck.json, checked before it may join the queue */
const isPiece = (x: unknown): x is WallQueuePiece => {
  const p = x as WallQueuePiece | null;
  return !!p && typeof p.id === "string" && typeof p.s === "string" && typeof p.href === "string" && typeof p.r === "number" && [0, 1, 2, 3].includes(p.q);
};

export function startWall(h: WallHost): WallEngine {
  const { stage, plane, deck, pieces } = h;
  const { cards, width, height, anchor } = deck;
  const rowCount = deck.rows.length;
  const aspects = cards.map((c) => c.a);
  const mediaCards = cards.flatMap((c, i) => (c.word ? [] : [i]));
  const wordCards = cards.flatMap((c, i) => (c.word ? [i] : []));
  const e = h.layout;
  const section = stage.closest("section") ?? stage;
  const tiles = Array.from(plane.querySelectorAll<HTMLElement>("[data-tile]"));
  const n = tiles.length;
  const index = new Map(tiles.map((t, i) => [t, i] as const));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const phoneMq = window.matchMedia(PHONE);
  const lensOn = fine && !reduce;
  let stopped = false;

  /** The hover label: the card's words from the deck */
  const report = (i: number) => {
    if (i < 0) return h.hover(null);
    const w = cards[i].word;
    const pc = w ? undefined : pieces[h.assign()[i]];
    h.hover({
      i,
      title: w ? w.t : (pc?.t ?? ""),
      cat: w ? w.c : (pc?.c ?? ""),
      kind: w ? (w.href === "/contact" ? "contact" : "service") : "work",
    });
  };

  /* ——— the work queue: pieces not on a card, newest first; the next ones decode ahead ——— */
  const onCards = new Set(h.assign().filter((p) => p >= 0));
  let queue = pieces.flatMap((_, p) => (onCards.has(p) ? [] : [p]));
  /** pieces that have been on a card (a piece fetched later goes in before them) */
  const had = new Set(onCards);
  let plan: { p: number; ready: boolean }[] = [];
  /** shuffle count when each card last took a new piece (the longest-shown go first) */
  const swappedAt = cards.map(() => 0);
  let deals = 0;
  /** films granted a download this visit (piece ids) */
  const films = new Set<string>();
  let settled = false;

  /**
   * Decode the next pieces in idle time (the srcset and sizes their card will ask for): the next in
   * line and, beyond a phone, the first SHAPE_AHEAD of every shape. A deal puts a piece only on a
   * card of its own shape that is off screen. A laptop sees most of the wall: at its first deal the
   * cards off screen are the outer ring of the first paint, which deals the newest work (mostly wide)
   * centre stage, and the next in line are often all wide too (2 Oct: ten wide pieces and not one
   * wide card off screen at 1440x900, so the first deal brought nothing new). A phone sees about a
   * third of the wall, with cards of every shape off screen at each deal: the next in line are
   * enough there. Never more than 3 x SHAPE_AHEAD beyond the next in line (they hold some shape
   * twice at least).
   */
  const preparePlan = () => {
    const phone = phoneMq.matches;
    const want = (phone ? SWAP_PHONE : SWAP) + 2;
    const each = phone ? 0 : SHAPE_AHEAD;
    const most = want + 3 * each;
    const have = new Set(plan.map((x) => x.p));
    const shapes = [0, 0, 0, 0];
    queue.forEach((p, k) => {
      const q = pieces[p].q;
      if (k >= want && shapes[q] >= each) return;
      shapes[q]++;
      if (have.has(p) || plan.length >= most) return;
      const item = { p, ready: false };
      plan.push(item);
      idle(() => {
        if (stopped) return;
        const pc = pieces[p];
        decodeImage(faceImg(pc, shapeWidth(pc.q)), "").ready.then((ok) => {
          item.ready = ok;
          if (ok) return;
          // a picture that won't load waits at the back of the queue (its place goes to the next one)
          plan = plan.filter((x) => x !== item);
          queue = [...queue.filter((x) => x !== p), p];
        });
      }, 4000);
    });
  };

  /** The rest of the queue (/wall-deck.json): every piece the page does not carry, by id, in the file's order */
  let fetched = false;
  const fetchQueue = () => {
    if (fetched) return;
    fetched = true;
    fetch("/wall-deck.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { pieces?: unknown[] } | null) => {
        if (stopped || !Array.isArray(j?.pieces)) return;
        const known = new Set(pieces.map((pc) => pc.id));
        const add: number[] = [];
        for (const pc of j.pieces) {
          if (!isPiece(pc) || known.has(pc.id)) continue;
          known.add(pc.id);
          add.push(pieces.push({ ...pc, alt: "" }) - 1);
        }
        if (!add.length) return;
        // newer than anything that has had its turn: in before those
        const k = queue.findIndex((p) => had.has(p));
        queue.splice(k < 0 ? queue.length : k, 0, ...add);
        if (settled) preparePlan();
      })
      .catch(() => {
        /* offline or blocked: the wall keeps cycling the pieces it has */
      });
  };

  /** Plane geometry without the drift and pan (reduced motion): centred */
  const staticGeo = (): Geo => {
    const vw = stage.clientWidth || 1;
    const vh = stage.clientHeight || 1;
    const rh = plane.offsetWidth / width || 1;
    return { vw, vh, rh, ox: vw / 2 - (width * rh) / 2, oy: vh / 2 - (height * rh) / 2 };
  };
  /* hooks the moving wall fills in (the static wall keeps these) */
  let geoNow: () => Geo = staticGeo;
  let afterDeal: (fresh: number[]) => void = () => {};
  let autoReset = () => {};
  let shuffleT = 0;

  const shuffle = (auto: boolean) => {
    if (stopped || tiles.length !== cards.length) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = phoneMq.matches;
    deals++;
    h.ready();
    fetchQueue();

    // 1 — new work onto cards that are off screen right now (no visible swap), shape for shape
    const g = geoNow();
    const next = [...h.assign()];
    const fresh: number[] = [];
    const pad = g.rh * 0.25;
    const off = (i: number) => {
      const b = e.boxes[i];
      const x0 = g.ox + b.x * g.rh;
      const y0 = g.oy + b.y * g.rh;
      return x0 + b.w * g.rh < -pad || x0 > g.vw + pad || y0 + g.rh < -pad || y0 > g.vh + pad;
    };
    const room = mediaCards.filter(off).sort((a, b) => swappedAt[a] - swappedAt[b]);
    const max = phone ? SWAP_PHONE : SWAP;
    // the ready pieces newest first (the plan's top-ups join it behind pieces decoded ahead earlier)
    const at = new Map(queue.map((p, k) => [p, k] as const));
    const ready = plan.filter((x) => x.ready).sort((a, b) => (at.get(a.p) ?? 0) - (at.get(b.p) ?? 0));
    for (const item of ready) {
      if (fresh.length >= max) break;
      const pc = pieces[item.p];
      const k = room.findIndex((i) => cards[i].q === pc.q);
      if (k < 0) continue;
      const card = room.splice(k, 1)[0];
      queue.push(next[card]); // the piece it showed goes to the back of the queue
      queue = queue.filter((p) => p !== item.p);
      plan = plan.filter((x) => x !== item);
      next[card] = item.p;
      had.add(item.p);
      swappedAt[card] = deals;
      fresh.push(card);
    }
    if (fresh.length) h.setAssign(next);

    // 2 — the deal: new work centre stage, "hi" in the first view, the rest at random
    const group = cards.map((c, i) => (c.word ? "w" : pieces[next[i]].t));
    let rows: number[][] | null = null;
    for (let t = 0; t < 12 && !rows; t++) {
      rows = dealRows(dealOrder(fresh, mediaCards, wordCards, anchor), aspects, group, rowCount, width);
    }
    if (!rows) return;
    const boxes = placeRows(aspects, rows, width);

    // Snapshot where tiles are now (mid-flight if shuffled twice)
    const now = performance.now();
    if (e.from) {
      const k = inOut(clamp((now - e.t0) / SHUFFLE_MS, 0, 1));
      e.from = e.from.map((a, i) => ({
        x: a.x + (e.boxes[i].x - a.x) * k,
        y: a.y + (e.boxes[i].y - a.y) * k,
        w: a.w,
      }));
    } else {
      e.from = e.boxes;
    }
    e.boxes = boxes;
    e.t0 = now;

    // A card off screen before and after the deal just jumps (no transition, no lift): only the
    // cards someone can see fly, about a third of them on a laptop and a quarter on a phone
    const seen = (b: WallBox) => {
      const pad = g.rh * 0.3;
      const x0 = g.ox + b.x * g.rh;
      const y0 = g.oy + b.y * g.rh;
      return x0 + b.w * g.rh > -pad && x0 < g.vw + pad && y0 + g.rh > -pad && y0 < g.vh + pad;
    };
    const was = e.from;
    if (!still) plane.setAttribute("data-shuffling", "");
    tiles.forEach((el, i) => {
      const b = boxes[i];
      const fly = !still && (seen(was[i]) || seen(b));
      const delay = Math.round(Math.random() * 140);
      el.toggleAttribute("data-jump", !fly);
      el.style.setProperty("--sd", `${delay}ms`);
      el.style.setProperty("--x", b.x.toFixed(4));
      el.style.setProperty("--y", b.y.toFixed(4));
      if (fly) {
        // a little "lift" while cards fly, so the deal reads as depth
        el.querySelector<HTMLElement>("[data-face]")?.animate(
          [{ transform: "scale(1)" }, { transform: "scale(0.9)", offset: 0.45 }, { transform: "scale(1)" }],
          { duration: SHUFFLE_MS, delay, easing: "cubic-bezier(0.65,0,0.35,1)" },
        );
      }
    });
    if (still) e.from = null;
    else {
      const t0 = now;
      window.setTimeout(() => {
        if (e.t0 === t0) e.from = null;
      }, SHUFFLE_MS * 1.15);
    }
    clearTimeout(shuffleT);
    shuffleT = window.setTimeout(() => {
      plane.removeAttribute("data-shuffling");
      preparePlan();
    }, SHUFFLE_MS + 250);
    if (!auto) autoReset();
    afterDeal(fresh);
    h.dealt();
  };

  if (reduce) {
    // Static wall (no films, no deals of its own): native :hover lights tiles; the Shuffle
    // button still deals, without motion
    plane.setAttribute("data-static", "");
    const over = (ev: PointerEvent) => {
      const tile = (ev.target as Element).closest<HTMLElement>("[data-tile]");
      report(tile ? (index.get(tile) ?? -1) : -1);
    };
    const out = () => report(-1);
    if (fine) {
      plane.addEventListener("pointerover", over);
      plane.addEventListener("pointerleave", out);
    }
    return {
      shuffle,
      pause: () => {},
      stop: () => {
        stopped = true;
        clearTimeout(shuffleT);
        plane.removeAttribute("data-static");
        plane.removeEventListener("pointerover", over);
        plane.removeEventListener("pointerleave", out);
      },
    };
  }

  const xWrap = h.xWrap;
  const yWrap = h.yWrap;
  const pan = h.pan;
  const copy = section.querySelector<HTMLElement>("[data-wall-copy]");
  const fade = section.querySelector<HTMLElement>("[data-wall-fade]");
  const lenses = tiles.map((t) => t.querySelector<HTMLElement>("[data-lens]")!);
  const dims = tiles.map((t) => t.querySelector<HTMLElement>("[data-dim]")!);
  const rest = tiles.map((t) => parseFloat(t.style.getPropertyValue("--rest")) || DIM);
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
    const moving = driftX.playState === "running";
    const tx = (Number(driftX.currentTime) || 0) + (moving ? ahead : 0);
    const ty = (Number(driftY.currentTime) || 0) + (moving ? ahead : 0);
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
  /** where each tile is right now (follows a deal's flight) */
  const pos: WallBox[] = e.boxes.map((b) => ({ ...b }));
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

  const geo = (): Geo => {
    driftAt(0);
    return { vw, vh, rh, ox: vw / 2 + dx + panX - (width * rh) / 2, oy: vh / 2 + dy + panY - (height * rh) / 2 };
  };
  geoNow = geo;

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
    siteHover(-1); // a living site's canvas is cut to the card's old width
    wake();
  };

  /* ——— a site we built: its living capture scrolls while the tile is hovered ——— */
  let siteT = 0;
  let siteOn = -1;
  const siteAnims = new Map<number, Animation>();
  const siteOf = (i: number) => (cards[i].word ? undefined : pieces[h.assign()[i]]?.l);
  /**
   * The page is painted into a <canvas>, never shown as an <img>: a mouse move doesn't end
   * the browser's largest-paint watch, and a capture painted the size of a lifted wide card
   * would have become the page's "largest paint" seconds after load. A canvas is never a
   * candidate. Six frames of page at most (the pace below needs about ten seconds for them).
   */
  const siteStart = (i: number) => {
    const shot = siteOf(i);
    const host = tiles[i].querySelector<HTMLElement>("[data-site]");
    if (!shot || !host) return;
    const cw = cards[i].a * rh;
    const frameH = rh;
    const have = host.querySelector("canvas");
    const ready: Promise<HTMLCanvasElement> = have
      ? Promise.resolve(have)
      : (() => {
          const { props } = getImageProps({ src: shot.s, alt: "", width: shot.w, height: shot.h, sizes: `${Math.ceil(cw)}px` });
          const img = new Image(); // never in the document
          img.decoding = "async";
          if (props.sizes) img.sizes = props.sizes;
          if (props.srcSet) img.srcset = props.srcSet;
          img.src = props.src;
          return img.decode().then(() => {
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            const fullH = (cw * shot.h) / shot.w;
            const showH = Math.min(fullH, frameH * 6);
            const c = document.createElement("canvas");
            c.width = Math.round(cw * dpr);
            c.height = Math.round(showH * dpr);
            c.style.width = `${cw}px`;
            c.style.height = `${showH}px`;
            const g = c.getContext("2d");
            if (!g) throw new Error("no 2d context");
            g.imageSmoothingQuality = "high";
            g.drawImage(img, 0, 0, img.naturalWidth, (img.naturalHeight * showH) / fullH, 0, 0, c.width, c.height);
            host.style.background = shot.bg;
            host.append(c);
            return c;
          });
        })();
    ready.then(
      (c) => {
        if (siteOn !== i) return;
        host.setAttribute("data-on", "");
        const travel = c.offsetHeight - frameH;
        if (travel < 8) return;
        const from = siteAnims.get(i);
        const y0 = from ? -shiftOf(c) : 0;
        from?.cancel();
        // a calm reader's pace: about half a frame a second, after a short look at the top
        const speed = Math.max(60, frameH * 0.5);
        const hold = y0 > 1 ? 0 : 700;
        const scrollMs = ((travel - y0) / speed) * 1000;
        const a = c.animate(
          [
            { transform: `translate3d(0,${-y0}px,0)` },
            { transform: `translate3d(0,${-y0}px,0)`, offset: hold / (hold + scrollMs), easing: "cubic-bezier(0.45,0,0.55,1)" },
            { transform: `translate3d(0,${-travel}px,0)` },
          ],
          { duration: hold + scrollMs, fill: "forwards" },
        );
        siteAnims.set(i, a);
      },
      () => {},
    );
  };
  /** Back to the top, the still takes over again, and the canvas is let go (its memory) */
  const siteStop = (i: number) => {
    const host = tiles[i]?.querySelector<HTMLElement>("[data-site]");
    const a = siteAnims.get(i);
    siteAnims.delete(i);
    if (!host) return;
    const c = host.querySelector("canvas");
    const drop = () => {
      if (siteOn === i) return;
      host.removeAttribute("data-on");
      window.setTimeout(() => {
        if (siteOn === i || !c) return;
        c.width = 0;
        c.height = 0;
        c.remove();
      }, 400);
    };
    if (a && c) {
      const y = shiftOf(c);
      a.cancel();
      c.animate([{ transform: `translate3d(0,${y}px,0)` }, { transform: "translate3d(0,0,0)" }], {
        duration: Math.min(700, 250 + Math.abs(y) * 0.4),
        easing: "cubic-bezier(0.23,1,0.32,1)",
      }).finished.then(drop, () => {});
    } else drop();
  };
  const siteHover = (i: number) => {
    if (i === siteOn) return;
    clearTimeout(siteT);
    if (siteOn >= 0) siteStop(siteOn);
    siteOn = -1;
    if (i < 0 || !siteOf(i)) return;
    siteOn = i;
    siteT = window.setTimeout(() => siteOn === i && siteStart(i), SITE_HOLD);
  };

  /* ——— hover: hit-test at most every 100ms unless the pointer moved ——— */
  const hitTest = (now: number, force = false) => {
    if (!force && !ptr.moved && now - hitAt < 100) return;
    ptr.moved = false;
    hitAt = now;
    let hit = -1;
    if (ptr.in) {
      const el = document.elementFromPoint(ptr.x, ptr.y)?.closest<HTMLElement>("[data-tile]") ?? null;
      hit = el ? (index.get(el) ?? -1) : -1;
    }
    if (hit !== hovered) {
      // off the wall: the next deal waits a couple of seconds at least
      if (hit < 0) acc = Math.min(acc, autoMs() - 2500);
      left = hovered;
      hovered = hit;
      report(hit);
      siteHover(e.from ? -1 : hit);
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
      const b = pos[i];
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
  /** cards whose picture is already loading (re-armed when a deal gives a card a new piece) */
  const loading = new Array<boolean>(n).fill(false);
  const refreshMedia = () => {
    // before the page has loaded, the browser's own lazy loading has the first view in hand
    if (!plane.hasAttribute("data-ready")) return;
    driftAt(0);
    const ox = vw / 2 + dx + panX - (width * rh) / 2;
    const oy = vh / 2 + dy + panY - (height * rh) / 2;
    // Touch walls only drift (≤ ~20 px/s) and this runs every second, so
    // a thin ring is enough there; the pointer pan can sweep much faster.
    // (0.75 on a phone fetched a whole off-screen ring of ~14 tiles at load.)
    const pad = rh * (lensOn ? 0.75 : 0.3);
    for (let i = 0; i < n; i++) {
      const b = e.boxes[i];
      const x0 = ox + b.x * rh;
      const y0 = oy + b.y * rh;
      if (!loading[i] && x0 + b.w * rh > -pad && x0 < vw + pad && y0 + rh > -pad && y0 < vh + pad) {
        const img = tiles[i].querySelector<HTMLImageElement>('img[loading="lazy"]');
        if (img) img.loading = "eager";
        loading[i] = true;
      }
    }
  };

  /* ——— films: which may play at all (see the header) ——— */
  let touched = false;
  let liveNow: ReadonlySet<number> = NONE;
  const pickLive = () => {
    if (h.paused()) {
      if (liveNow.size) {
        liveNow = NONE;
        h.setLive(NONE);
      }
      return;
    }
    if (!running) return;
    const g = geo();
    const phone = phoneMq.matches;
    const cap = phone ? (touched ? FILM_CAP_PHONE : 1) : FILM_CAP;
    const assign = h.assign();
    const cands: { i: number; d: number; id: string; file: boolean }[] = [];
    for (const i of mediaCards) {
      const pc = pieces[assign[i]];
      if (!pc?.v) continue;
      const b = e.boxes[i];
      const x0 = g.ox + b.x * g.rh;
      const y0 = g.oy + b.y * g.rh;
      const w = b.w * g.rh;
      // most of it on screen
      if (x0 < -w * 0.35 || x0 + w > g.vw + w * 0.35 || y0 < -g.rh * 0.35 || y0 + g.rh > g.vh + g.rh * 0.35) continue;
      cands.push({ i, d: Math.hypot(x0 + w / 2 - g.vw / 2, y0 + g.rh / 2 - g.vh * 0.42), id: pc.id, file: pc.v.startsWith("/") });
    }
    cands.sort((a, b) => a.d - b.d);
    const max = phone ? 1 : 2;
    // a film already playing keeps its place while it is still on screen (no swap as the wall drifts)
    const pick = new Set<number>(cands.filter((c) => liveNow.has(c.i)).slice(0, max).map((c) => c.i));
    for (const c of cands) {
      if (pick.size >= max) break;
      if (pick.has(c.i)) continue;
      const known = films.has(c.id);
      if (!known && (films.size >= cap || (phone && !touched && c.file))) continue;
      films.add(c.id);
      pick.add(c.i);
    }
    if (!sameSet(liveNow, pick)) {
      liveNow = pick;
      h.setLive(pick);
    }
  };
  const TOUCH_EVENTS = ["scroll", "touchstart", "pointerdown", "keydown"] as const;
  const firstTouch = () => {
    if (touched) return;
    touched = true;
    TOUCH_EVENTS.forEach((ev) => window.removeEventListener(ev, firstTouch, true));
  };
  TOUCH_EVENTS.forEach((ev) => window.addEventListener(ev, firstTouch, { capture: true, passive: true }));

  /* ——— auto-shuffle: counts watched time only (see the header) ——— */
  let acc = 0;
  let autoT = 0;
  let autoLast = 0;
  // keyboard focus anywhere in the hero (Shuffle, Pause / Play, the two buttons) holds the next deal:
  // the cards themselves are out of the tab order (focus-visible only, so a mouse click doesn't count).
  // Read from the document at every step, never kept from focus events: the engine may start with
  // focus already in the hero (a Tab during load is what loads it, and that focusin has passed)
  const visible = CSS.supports("selector(:focus-visible)") ? ":focus-visible" : ":focus";
  const focusIn = () => {
    const a = document.activeElement;
    return !!a && section.contains(a) && a.matches(visible);
  };
  let holdUntil = 0;
  let autoRun = 0;
  const autoMs = () => (phoneMq.matches ? AUTO_MS_PHONE : AUTO_MS);
  // ?motion=off (the verifiers' switch, motion-store.ts motionOff): the wall keeps still for screenshots
  const noAuto = new URLSearchParams(window.location.search).get("motion") === "off";
  const autoStep = () => {
    autoT = window.setTimeout(autoStep, 500);
    const now = performance.now();
    const dt = autoLast ? Math.min(1000, now - autoLast) : 0;
    autoLast = now;
    const eligible =
      running &&
      settled &&
      !h.paused() &&
      !e.from &&
      now >= holdUntil &&
      !(lensOn && ptr.in && hovered >= 0) &&
      autoRun < AUTO_RUN &&
      !noAuto &&
      !focusIn();
    if (!eligible) return;
    acc += dt;
    // the cards under the copy may fly on stage in the next deal: their pictures come in first
    if (acc >= autoMs() - 2500) h.ready();
    if (acc >= autoMs()) {
      acc = 0;
      autoRun++;
      shuffle(true);
    }
  };
  const someone = () => {
    autoRun = 0;
  };
  const SOMEONE = ["pointermove", "scroll", "touchstart", "keydown"] as const;
  SOMEONE.forEach((ev) => window.addEventListener(ev, someone, { capture: true, passive: true }));
  const autoStop = () => {
    clearTimeout(autoT);
    autoT = 0;
    autoLast = 0;
  };
  autoReset = () => {
    acc = 0;
  };
  // settled: loaded, idle, and the largest paint is in (where the browser reports it; 4 s at most).
  // Then the next pieces decode and the rest of the queue comes in.
  const settle = () => {
    if (settled) return;
    settled = true;
    preparePlan();
    fetchQueue();
  };
  let unsettle = afterLoad(() => {
    unsettle = idle(() => {
      const lcp = PerformanceObserver.supportedEntryTypes?.includes("largest-contentful-paint");
      if (!lcp || performance.getEntriesByType("largest-contentful-paint").length) return settle();
      const po = new PerformanceObserver(() => {
        po.disconnect();
        settle();
      });
      po.observe({ type: "largest-contentful-paint", buffered: true });
      const late = window.setTimeout(settle, 4000);
      unsettle = () => {
        po.disconnect();
        clearTimeout(late);
      };
    }, 3000);
  });
  const onDown = () => {
    holdUntil = performance.now() + TOUCH_HOLD;
  };
  stage.addEventListener("pointerdown", onDown, { passive: true });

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
      const settledPtr =
        Math.abs(th - sm.h) < 0.003 &&
        Math.abs(tx - sm.x) < 0.5 &&
        Math.abs(ty - sm.y) < 0.5 &&
        Math.abs(tnx - sm.nx) * slackX < 0.6 &&
        Math.abs(tny - sm.ny) * slackY < 0.6;
      if (settledPtr) {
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
        pos[i].x = a.x + (b.x - a.x) * k;
        pos[i].y = a.y + (b.y - a.y) * k;
        pos[i].w = b.w;
      }
      if (p >= 1.15) e.from = null;
    } else if (pos[0] !== undefined && (pos[0].x !== e.boxes[0].x || pos[0].y !== e.boxes[0].y)) {
      for (let i = 0; i < n; i++) Object.assign(pos[i], e.boxes[i]);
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

  /** 1s heartbeat while on screen: glide step (idle lens), media, films */
  let tickN = 0;
  const tick = () => {
    clearTimeout(tickT);
    tickT = 0;
    if (!running) return;
    if (lensOn && glideOn && !raf) {
      hitTest(performance.now(), true); // the wall drifts under a resting pointer
      lens(1, 1, 1, GLIDE_MS);
    }
    refreshMedia();
    if (++tickN % 2 === 0 && !e.from) pickLive();
    tickT = window.setTimeout(tick, GLIDE_MS);
  };

  // Touch: no hover, so a slow spotlight lights one visible tile at a time
  const spotlight = () => {
    spotT = window.setTimeout(spotlight, 2800);
    if (n < 2 || h.paused() || e.from) return;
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
  let releaseT: (() => void) | null = null;
  let released = false;
  const release = () => {
    releaseT = null;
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

  const moveDrift = () => {
    if (running && !h.paused()) {
      driftX.play();
      driftY.play();
    } else {
      driftX.pause();
      driftY.pause();
    }
  };

  const sync = () => {
    const go = inView && !document.hidden;
    if (go === running) return;
    running = go;
    if (releaseT) {
      releaseT();
      releaseT = null;
    }
    moveDrift();
    if (go) {
      last = 0;
      lastSc = -1;
      wake();
      tick();
      autoT = window.setTimeout(autoStep, 500);
      if (!lensOn) spotT = window.setTimeout(spotlight, 1400);
    } else {
      cancelAnimationFrame(raf);
      raf = 0;
      clearTimeout(tickT);
      clearTimeout(spotT);
      autoStop();
      if (glideOn) {
        glideOn = false;
        plane.removeAttribute("data-glide");
      }
      if (lensOn) releaseT = idle(release);
    }
  };

  const pause = (p: boolean) => {
    moveDrift();
    if (p && spot >= 0) {
      dims[spot].style.opacity = "";
      spot = -1;
    }
    if (p) siteHover(-1);
    pickLive();
    wake();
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

  afterDeal = (fresh: number[]) => {
    // a card that took a new piece is not playing its old film any more
    if (fresh.some((i) => liveNow.has(i))) {
      liveNow = new Set([...liveNow].filter((i) => !fresh.includes(i)));
      h.setLive(liveNow);
    }
    // the cards that took new pieces: their resting veil comes from the new piece
    for (const i of fresh) {
      rest[i] = parseFloat(tiles[i].style.getPropertyValue("--rest")) || DIM;
      st[i].dim = rest[i];
      st[i].o = -1;
      loading[i] = false;
    }
    siteHover(-1);
    refreshMedia(); // start loading whatever lands on stage
    wake();
    window.setTimeout(() => {
      if (stopped) return;
      refreshMedia();
      pickLive();
    }, SHUFFLE_MS + 200);
  };

  measure();
  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    sync();
    if (inView) pickLive();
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

  const stop = () => {
    stopped = true;
    running = false;
    cancelAnimationFrame(raf);
    clearTimeout(tickT);
    clearTimeout(spotT);
    clearTimeout(siteT);
    clearTimeout(shuffleT);
    autoStop();
    unsettle();
    releaseT?.();
    io.disconnect();
    ro.disconnect();
    TOUCH_EVENTS.forEach((ev) => window.removeEventListener(ev, firstTouch, true));
    SOMEONE.forEach((ev) => window.removeEventListener(ev, someone, true));
    stage.removeEventListener("pointerdown", onDown);
    document.removeEventListener("visibilitychange", sync);
    window.removeEventListener("scroll", onScroll);
    section.removeEventListener("pointermove", onMove);
    section.removeEventListener("pointerleave", onLeave);
    siteAnims.forEach((a) => a.cancel());
    driftX.cancel();
    driftY.cancel();
    plane.removeAttribute("data-lens-on");
    plane.removeAttribute("data-touch");
    plane.removeAttribute("data-glide");
    plane.removeAttribute("data-shuffling");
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

  return { shuffle, pause, stop };
}
