/**
 * Living website captures (docs/progress/site-scroll-api.md): the maths of a
 * pass and the driver, no React.
 *
 * A pass is ONE Web Animations transform on the tall capture's track: hold
 * the page's first screen, scroll at a calm reader's pace (a soft start and
 * landing, linear in between), hold at the end. Then either the next site
 * slides in already at its top (a sequence), or the page fades to its own
 * colour, jumps back to the top unseen and fades in again (one site). It
 * never scrolls back up. Nothing runs per frame on the main thread except a
 * 280 ms playback-rate ramp when the Pause stops it.
 *
 * Under a fine pointer or keyboard focus a frame scrolls at once, whoever's
 * turn it is, and rests at the end of its page until let go (Core: hotStage).
 *
 * Stage = one frame (its layers, sites and pass animation). Core = the
 * group that decides who runs: "solo" (one frame), "sync" (a desktop and a
 * phone frame of the same page: same start, same holds, same end, each its
 * own distance) or "relay" (several frames in a section, one scrolling at a
 * time; the others wait at their top).
 */
import { joinBudget } from "./motion-budget";
import { afterLoad, chipInner, onFocusWithin, onHover, onPageHidden, watch } from "./motion-util";
import { RELAY_EASE, RELAY_MS, REST } from "./motion-constants";
import { HOLD_BOTTOM, HOLD_TOP, barHtml, shotProps, type Shot, type StageClasses } from "./site-layer";

export type { Shot, StageClasses } from "./site-layer";
export { HOLD_BOTTOM, HOLD_TOP };

const FADE_OUT = 180;
const FADE_IN = 260;
/** Soft start / landing segment, ms */
const SOFT = 300;
/** ease-in (0.42, 0, 1, 1) ends, and ease-out (0, 0, 0.58, 1) starts, at 1.724 x the segment's mean speed */
const EASE_IN = "cubic-bezier(0.42, 0, 1, 1)";
const EASE_OUT = "cubic-bezier(0, 0, 0.58, 1)";
const K = 1 / 0.58;

const clamp = (v: number, lo: number, hi: number) => (v < lo ? lo : v > hi ? hi : v);
const ty = (y: number) => `translate(0px, ${(-y).toFixed(1)}px)`;

/** A calm reader: about one frame height every 6 to 7 s, 32 to 80 px/s */
export const autoSpeed = (frameH: number) => clamp(0.16 * frameH, 32, 80);

/** Up to this many px down, a frame that scrolled under the pointer glides back to its top (GLIDE ms); further, it fades */
const GLIDE_PX = 40;
const GLIDE = 240;

/** How far up an element's transform has moved it right now (its animations included), px */
function upOf(el: Element): number {
  const t = getComputedStyle(el).transform;
  return t && t !== "none" ? -new DOMMatrixReadOnly(t).m42 : 0;
}

/**
 * Keyframes and length for `d` px on from `from` px at `v` px/ms, from rest: the pass's own
 * soft start (ease-in), a linear middle and its soft landing (ease-out), speeds meeting at the joins
 */
function glideOn(from: number, d: number, v: number): { frames: Keyframe[]; ms: number } {
  const ms = Math.max(600, d / v + 2 * SOFT * (1 - 1 / K));
  const soft = Math.min(SOFT, ms / 4);
  const vl = d / (2 * (soft / K) + (ms - 2 * soft));
  const d1 = (vl * soft) / K;
  return {
    ms,
    frames: [
      { offset: 0, transform: ty(from), easing: EASE_IN },
      { offset: soft / ms, transform: ty(from + d1), easing: "linear" },
      { offset: (ms - soft) / ms, transform: ty(from + d - d1), easing: EASE_OUT },
      { offset: 1, transform: ty(from + d) },
    ],
  };
}


/* ———————————————————————— Markup ———————————————————————— */

/** A layer built off the DOM for the next site, its image already loading */
function buildLayer(shot: Shot, cls: StageClasses, sizes: string, chip: boolean, pin: boolean) {
  const props = shotProps(shot, sizes, false);
  const layer = document.createElement("span");
  layer.className = cls.layer;
  layer.dataset.site = shot.id ?? "";
  layer.style.transform = "translate(100%, 0px)";
  layer.style.background = shot.bg;
  const track = document.createElement("span");
  track.className = cls.track;
  track.style.transform = REST;
  // its own compositor layer for its life: a pause never demotes (and re-rasterises) a tall capture
  track.style.willChange = "transform";
  const img = new Image(shot.width, shot.height);
  img.decoding = "async";
  img.setAttribute("fetchpriority", "low");
  img.alt = "";
  img.draggable = false;
  img.className = cls.shot;
  img.sizes = String(props.sizes ?? sizes);
  if (props.srcSet) img.srcset = String(props.srcSet);
  img.src = String(props.src);
  track.append(img);
  layer.append(track);
  if (pin && shot.pin > 0) {
    const p = document.createElement("span");
    p.className = cls.pin;
    p.setAttribute("aria-hidden", "true");
    p.style.aspectRatio = `${shot.width}/${shot.pin}`;
    const copy = img.cloneNode() as HTMLImageElement;
    p.append(copy);
    layer.append(p);
  }
  if (shot.bar) layer.insertAdjacentHTML("beforeend", barHtml(shot, cls, sizes));
  if (chip) layer.insertAdjacentHTML("beforeend", `<span class="${cls.chip}" aria-hidden="true">${chipInner(shot.label, cls.kind)}</span>`);
  const ready = img.decode().then(
    () => true,
    () => img.complete && img.naturalWidth > 0,
  );
  return { layer, track, img, ready };
}

/* ———————————————————————— Stage: one frame ———————————————————————— */

export type StageOptions = {
  /** the clipped screen: measured, observed, hovered */
  screen: HTMLElement;
  /** the layers box (server innerHTML) */
  box: HTMLElement;
  /** hover and keyboard focus here make the frame scroll now (the tile's link, or the frame) */
  host: HTMLElement;
  sites: Shot[];
  sizes: string;
  cls: StageClasses;
  maxScreens: number;
  speed: "auto" | number;
  holdTop: number;
  holdBottom: number;
  chip: boolean;
  pin: boolean;
  transition: "slide" | "fade";
  /** fires with the site on show (captions outside the frame) */
  onSite?: (i: number) => void;
};

export class Stage {
  o: StageOptions;
  index = 0;
  layer: HTMLElement;
  track: HTMLElement;
  img: HTMLImageElement;
  w = 0;
  h = 0;
  ratio = 0;
  area = 0;
  hover = false;
  focus = false;
  anim: Animation | null = null;
  /**
   * A frame waiting its turn that is hot (Core.syncHot): its own scroll, from where its page is
   * to the end of its travel at its pace, resting there while the pointer or focus stays
   */
  hoverAnim: Animation | null = null;
  /** its way back to the top once let go (a glide, or a fade as after a pass), while it runs */
  private ret: { h: Animation; anims: Animation[] } | null = null;
  /** this pass's length, ms (the next site starts loading at 70% of it) */
  private D = 0;
  private next: { k: number; layer: HTMLElement; track: HTMLElement; img: HTMLImageElement; ready: Promise<boolean>; done: boolean } | null = null;
  private preTimer: ReturnType<typeof setTimeout> | undefined;
  private offs: (() => void)[] = [];
  onChange: () => void = () => {};
  /** the pointer or keyboard focus arrived or left (Core.noteHot: before onChange) */
  onHot: () => void = () => {};

  constructor(o: StageOptions) {
    this.o = o;
    this.layer = o.box.lastElementChild as HTMLElement;
    this.track = this.layer.firstElementChild as HTMLElement;
    this.img = this.track.querySelector("img") as HTMLImageElement;
    // one compositor layer for the stage's life (cleared in destroy): pausing never demotes it
    this.track.style.willChange = "transform";
    const ro = new ResizeObserver((entries) => {
      const e = entries[entries.length - 1];
      const bs = e.borderBoxSize?.[0];
      const w = bs ? bs.inlineSize : e.contentRect.width;
      const h = bs ? bs.blockSize : e.contentRect.height;
      // a resize mid-pass: this pass's distance is stale, so start the page again from its top
      // (a hover scroll too: the core starts it again while the frame is still hot)
      if (Math.abs(w - this.w) > 2 || Math.abs(h - this.h) > 2) {
        this.anim?.cancel();
        if (this.hoverAnim || this.ret) this.resetHover();
      }
      this.w = w;
      this.h = h;
      this.onChange();
    });
    ro.observe(o.screen);
    const unwatch = watch(
      o.screen,
      (e) => {
        this.ratio = e.isIntersecting ? e.intersectionRatio : 0;
        this.area = e.intersectionRect.width * e.intersectionRect.height;
        this.onChange();
      },
      { threshold: [0, 0.1, 0.35] },
    );
    this.offs.push(
      () => ro.disconnect(),
      unwatch,
      onHover(o.host, (on) => {
        this.hover = on;
        this.onHot();
        this.onChange();
      }),
      onFocusWithin(o.host, (on) => {
        this.focus = on;
        this.onHot();
        this.onChange();
      }),
    );
  }

  get count() {
    return this.o.sites.length;
  }
  get shot() {
    return this.o.sites[this.index];
  }
  /** Under a fine pointer (motion-util onHover: a real mouse move) or keyboard focus: it scrolls now (Core) */
  get hot() {
    return this.hover || this.focus;
  }
  /** Scrolling under the pointer or going back to its top after it: never handed a pass meanwhile */
  get busy() {
    return Boolean(this.hoverAnim || this.ret);
  }

  /**
   * A frame waiting its turn, hot: its page scrolls on from where it is to the end of the
   * travel a pass would cover, at the frame's own pace with the pass's soft start, and rests
   * there (fill). One transform on the track, as a pass; the core pauses and plays it.
   */
  startHover(): void {
    if (this.busy || !this.w || !this.h) return;
    const { travel } = this.need();
    if (travel < 2) return; // the whole page fits the frame: nothing to scroll
    const from = upOf(this.track);
    const d = travel - from;
    if (d < 2) return; // nothing below the first screen: it stays where it is
    const v = (this.o.speed === "auto" ? autoSpeed(this.h) : this.o.speed) / 1000;
    const { frames, ms } = glideOn(from, d, v);
    this.hoverAnim = this.track.animate(frames, { duration: ms, fill: "forwards" });
  }

  /**
   * Let go: back to the top, as a frame does after a pass. A glide when the pointer only
   * passed over (a few px down), else out of sight: fade, jump, fade in. The core leaves a
   * busy frame alone until it is back (onChange then).
   */
  endHover(): void {
    const h = this.hoverAnim;
    if (!h) return;
    this.hoverAnim = null;
    const y = upOf(this.track);
    const ret: { h: Animation; anims: Animation[] } = { h, anims: [] };
    this.ret = ret;
    const done = () => {
      if (this.ret !== ret) return;
      this.ret = null;
      this.onChange();
    };
    if (y <= GLIDE_PX) {
      const g = this.track.animate([{ transform: ty(y) }, { transform: ty(0) }], { duration: GLIDE, easing: EASE_OUT });
      h.cancel();
      ret.anims.push(g);
      void g.finished.then(done, () => {});
      return;
    }
    h.pause();
    const out = this.layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_OUT, easing: "ease-out", fill: "forwards" });
    ret.anims.push(out);
    void out.finished.then(
      () => {
        if (this.ret !== ret) return;
        h.cancel();
        const inn = this.layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_IN, easing: "ease-out" });
        out.cancel();
        ret.anims.push(inn);
        void inn.finished.then(done, () => {});
      },
      () => {},
    );
  }

  /** At once (reduced motion, a resize, unmount): no hover scroll, no way back under way, the page at its top */
  resetHover(): void {
    const r = this.ret;
    this.ret = null;
    if (r) {
      r.h.cancel();
      for (const a of r.anims) a.cancel();
    }
    this.hoverAnim?.cancel();
    this.hoverAnim = null;
  }

  /** The current image has loaded and decoded (never start on a blank frame) */
  decoded(): Promise<boolean> {
    return this.img.decode().then(
      () => true,
      () => this.img.complete && this.img.naturalWidth > 0,
    );
  }

  /** Travel and the time it takes at this frame's own pace */
  need(): { travel: number; scrollMs: number } {
    const { w, h } = this;
    if (!w || !h) return { travel: 0, scrollMs: 0 };
    const shot = this.shot;
    const rendered = (w * shot.height) / shot.width;
    const travel = Math.max(0, Math.min(rendered - h, this.o.maxScreens * h));
    const v = this.o.speed === "auto" ? autoSpeed(h) : this.o.speed;
    if (travel < 2) return { travel: 0, scrollMs: 0 };
    return { travel, scrollMs: (travel / v) * 1000 + 2 * SOFT * (1 - 1 / K) };
  }

  /** Build this frame's pass (hold top, scroll, hold bottom) for a shared scroll time; paused until play() */
  pass(scrollMs: number): Animation {
    this.anim?.cancel();
    const { travel } = this.need();
    const { holdTop, holdBottom } = this.o;
    const scroll = travel > 0 ? Math.max(scrollMs, 600) : 0;
    const D = holdTop + scroll + holdBottom;
    let frames: Keyframe[];
    if (travel <= 0) {
      frames = [{ transform: REST }, { transform: REST }];
    } else {
      // speeds match at the joins: ease-in ends and ease-out starts at the linear speed
      const soft = Math.min(SOFT, scroll / 4);
      const v = travel / (2 * (soft / K) + (scroll - 2 * soft));
      const d1 = (v * soft) / K;
      const o = (t: number) => t / D;
      frames = [
        { offset: 0, transform: ty(0) },
        { offset: o(holdTop), transform: ty(0), easing: EASE_IN },
        { offset: o(holdTop + soft), transform: ty(d1), easing: "linear" },
        { offset: o(holdTop + scroll - soft), transform: ty(travel - d1), easing: EASE_OUT },
        { offset: o(holdTop + scroll), transform: ty(travel) },
        { offset: 1, transform: ty(travel) },
      ];
    }
    const a = this.track.animate(frames, { duration: D, fill: "forwards" });
    a.pause();
    this.anim = a;
    this.D = D;
    this.disarm();
    return a;
  }

  /**
   * The next site starts loading only in the last 30% of this pass, counted
   * in the pass's own time: armed only while it plays (Core.applyPlayState),
   * with the time left, and cleared whenever it stops (Pause, another frame hot,
   * offscreen, a hidden tab), so nothing loads for a frame nobody watches.
   */
  arm() {
    if (this.preTimer !== undefined || this.count < 2 || !this.anim || this.next) return;
    const left = Math.max(0, 0.7 * this.D - Math.max(0, Number(this.anim.currentTime) || 0));
    this.preTimer = setTimeout(() => {
      this.preTimer = undefined;
      this.prepare();
    }, left);
  }
  disarm() {
    clearTimeout(this.preTimer);
    this.preTimer = undefined;
  }

  prepare() {
    if (this.count < 2) return;
    const k = (this.index + 1) % this.count;
    if (this.next?.k === k) return;
    const { layer, track, img, ready } = buildLayer(this.o.sites[k], this.o.cls, this.o.sizes, this.o.chip, this.o.pin);
    const entry = { k, layer, track, img, ready, done: false };
    this.next = entry;
    void ready.then((ok) => {
      if (this.next === entry) entry.done = ok;
    });
  }

  async nextReady(): Promise<boolean> {
    if (this.count < 2) return true;
    this.prepare();
    return this.next!.ready;
  }

  /** After a pass: the next site in (sequence), or back to the top unseen (one site) */
  async advance(): Promise<void> {
    if (this.count < 2) {
      const f = this.layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_OUT, easing: "ease-out", fill: "forwards" });
      await f.finished.catch(() => {});
      this.anim?.cancel();
      this.anim = null;
      this.track.style.transform = REST;
      const g = this.layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_IN, easing: "ease-out" });
      f.cancel();
      await g.finished.catch(() => {});
      return;
    }
    const n = this.next;
    if (!n) return;
    await n.ready;
    this.next = null;
    const prev = this.layer;
    const prevAnim = this.anim;
    this.o.box.append(n.layer);
    if (this.o.transition === "fade") {
      n.layer.style.transform = REST;
      const a = n.layer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
      await a.finished.catch(() => {});
    } else {
      const a = n.layer.animate([{ transform: "translate(100%, 0px)" }, { transform: REST }], { duration: RELAY_MS, easing: RELAY_EASE });
      n.layer.style.transform = REST;
      const b = prev.animate([{ transform: REST }, { transform: "translate(-28%, 0px)" }], { duration: RELAY_MS, easing: RELAY_EASE, fill: "forwards" });
      await a.finished.catch(() => {});
      b.cancel();
    }
    prevAnim?.cancel();
    prev.remove();
    this.layer = n.layer;
    this.track = n.track;
    this.track.style.willChange = "transform";
    this.img = n.img;
    this.anim = null;
    this.index = n.k;
    this.o.onSite?.(n.k);
  }

  destroy() {
    this.disarm();
    this.anim?.cancel();
    this.resetHover();
    this.track.style.willChange = "";
    for (const off of this.offs) off();
  }
}

/* ———————————————————————— Core: who runs ———————————————————————— */

export type CoreMode = "solo" | "sync" | "relay";

type HoldState = { user: boolean; hidden: boolean; budget: boolean; off: boolean; turn: boolean };

export class Core {
  mode: CoreMode;
  stages: Stage[] = [];
  private hold: HoldState = { user: false, hidden: typeof document !== "undefined" ? document.hidden : false, budget: false, off: true, turn: false };
  /**
   * A group that runs one continuous mover at a time (the closing card):
   * while `turn` is held no new pass starts (a pass under way finishes);
   * `onPass` fires after each pass and its site change.
   */
  onPass: (() => void) | null = null;
  /**
   * Fires when a frame of this group becomes hot or the last one lets go (the closing card
   * holds its column meanwhile: one mover in the card)
   */
  onHot: ((hot: boolean) => void) | null = null;
  private loaded = false;
  private alive = true;
  private waiters: (() => void)[] = [];
  private running = false;
  /** a pass under way, from its start until its site change is done and onPass has fired */
  private inPass = false;
  private rateAnim = 0;
  /** paused by a hard hold (offscreen, hidden tab, budget), not by the pointer or Pause */
  private pausedHard = false;
  private owner: Stage | null = null;
  /**
   * The frame under a fine pointer or keyboard focus (the last one to arrive): it scrolls now,
   * whoever's turn it is (founder, 2 Oct 2026: "furnixr website when hovered is not scrolling
   * on its own"). The pass under way, when it is that frame's, plays on (straight past its
   * top hold) and rests at the end while the frame stays hot; a frame waiting its turn scrolls
   * on its own (Stage.startHover) while the group's pass eases to a stop where it is, and on
   * leave it goes back to its top and the pass carries on from that same spot. Never under
   * the group's Pause, reduced motion, a still device or a hidden tab.
   */
  private hotStage: Stage | null = null;
  private offs: (() => void)[] = [];
  private budgetOff: (() => void) | null = null;
  private budgetEls = new Set<HTMLElement>();

  /**
   * `ownBudget: false`: the core doesn't join the phone budget itself; its
   * owner joins it together with another mover it takes turns with (the
   * closing card's column and site tile count as one mover) and forwards
   * the verdict with setBudget().
   */
  constructor(
    mode: CoreMode,
    private ownBudget = true,
  ) {
    this.mode = mode;
  }

  /** The owner's phone-budget verdict (only with ownBudget: false) */
  setBudget(h: boolean) {
    this.hold.budget = h;
    this.poke();
  }

  private gen = 0;

  /** Boot: page visibility, window load. `off` (reduced motion, a still device: motionOff) keeps everything at the top. */
  start() {
    // a restart (React StrictMode mounts twice in dev) never leaves two loops running
    this.gen++;
    this.alive = true;
    for (const off of this.offs) off();
    this.offs = [];
    this.offs.push(
      onPageHidden((h) => {
        this.hold.hidden = h;
        this.poke();
      }),
      afterLoad(() => {
        this.loaded = true;
        this.poke();
      }),
    );
    void this.loop(this.gen);
  }

  setOff(off: boolean) {
    this.hold.off = off;
    if (off) this.stopAll();
    this.poke();
  }
  setUser(h: boolean) {
    this.hold.user = h;
    this.poke();
  }
  /** Hold the next pass back (not the one under way): another mover has the turn */
  setTurn(h: boolean) {
    this.hold.turn = h;
    this.poke();
  }
  /** A pass is under way: scrolling, resting at its end, or changing site (onPass not fired yet) */
  get passing(): boolean {
    return this.inPass;
  }
  /**
   * End the pass under way where nobody can see it (the closing card hands the turn back to its
   * column while the site tile is off screen): its page goes back to its top, as after a resize,
   * and the next pass starts from there once the turn comes back
   */
  cancelPass() {
    if (!this.running) return;
    // no longer running before the owner's next poke: applyPlayState would pause() the cancelled
    // animation, which brings it back (paused at its start); the loop sees the cancel and waits
    this.running = false;
    cancelAnimationFrame(this.rateAnim);
    for (const s of this.lane()) {
      s.disarm();
      s.anim?.cancel();
      s.anim = null;
    }
  }
  /** Could a pass start now, turns apart (in view, loaded, decoded size known, not held)? */
  ready(): boolean {
    const lane = this.mode === "relay" ? this.stages.filter((s) => s.ratio >= 0.35) : this.stages;
    return !this.blocked() && !this.hold.user && lane.length > 0 && lane.every((s) => s.w > 0 && s.h > 0) && lane.some((s) => s.ratio >= 0.35);
  }

  add(stage: Stage): () => void {
    const i = this.stages.findIndex((x) => x.o.screen.compareDocumentPosition(stage.o.screen) & Node.DOCUMENT_POSITION_PRECEDING);
    if (i < 0) this.stages.push(stage);
    else this.stages.splice(i, 0, stage);
    stage.onChange = () => this.poke();
    stage.onHot = () => this.noteHot(stage);
    this.budgetEls.add(stage.o.screen);
    this.rebudget();
    this.poke();
    return () => {
      const k = this.stages.indexOf(stage);
      if (k >= 0) this.stages.splice(k, 1);
      this.budgetEls.delete(stage.o.screen);
      if (this.owner === stage) this.owner = null;
      if (this.hotStage === stage) this.setHot(this.stages.find((s) => s.hot) ?? null);
      stage.destroy();
      this.rebudget();
      this.poke();
    };
  }

  /** A frame's pointer or focus changed: the latest to arrive is the hot one (a poke follows) */
  private noteHot(stage: Stage) {
    if (stage.hot) this.setHot(stage);
    else if (this.hotStage === stage) this.setHot(this.stages.find((s) => s.hot) ?? null);
  }

  private setHot(s: Stage | null) {
    const was = this.hotStage !== null;
    this.hotStage = s;
    if (was !== (s !== null)) this.onHot?.(s !== null);
  }

  /** A hot frame may scroll now: motion allowed, the page loaded and shown, no Pause */
  private hoverOk() {
    const h = this.hold;
    return !h.off && !h.hidden && !h.budget && !h.user && this.loaded;
  }

  /** The hot frame when it is not in the lane: a frame waiting its turn */
  private foreignHot(lane: Stage[]): Stage | null {
    const s = this.hotStage;
    return s && !lane.includes(s) ? s : null;
  }

  /**
   * Hover scrolls of frames waiting their turn (relay members): the hot one starts its own
   * (once its page has decoded), any other lets go and goes back to its top; it plays only
   * while a hot frame may scroll (paused under Pause, a hidden tab, the phone budget).
   */
  private syncHot(lane: Stage[]) {
    const hot = this.foreignHot(lane);
    for (const s of this.stages) {
      if (s !== hot) {
        s.endHover();
        continue;
      }
      // a frame changing site after its pass (relay `pending`) starts once the new page is in
      if (!s.hoverAnim && !s.busy && !this.pending.has(s) && this.hoverOk()) {
        if (s.img.complete && s.img.naturalWidth > 0) s.startHover();
        else if (!this.decoding.has(s)) {
          // never on a blank frame: once it has decoded, look again (a page that won't load stays still)
          this.decoding.add(s);
          void s.decoded().then((ok) => {
            this.decoding.delete(s);
            if (ok) this.poke();
          });
        }
      }
      const a = s.hoverAnim;
      if (!a) continue;
      if (this.hoverOk() && s.ratio > 0) {
        if (a.playState === "paused") a.play();
      } else if (a.playState === "running") a.pause();
    }
  }
  private decoding = new Set<Stage>();

  private rebudget() {
    if (!this.ownBudget) return;
    this.budgetOff?.();
    this.budgetOff = this.budgetEls.size
      ? joinBudget([...this.budgetEls], (h) => {
          this.hold.budget = h;
          this.poke();
        })
      : null;
  }

  destroy() {
    this.alive = false;
    this.gen++;
    this.stopAll();
    for (const off of this.offs) off();
    this.offs = [];
    this.budgetOff?.();
    this.budgetOff = null;
    this.budgetEls.clear();
    for (const s of this.stages) s.destroy();
    this.stages = [];
    this.owner = null;
    this.setHot(null);
    this.pending.clear();
    this.poke();
  }

  /** Back to the top of each page, still (reduced motion, unmount) */
  private stopAll() {
    cancelAnimationFrame(this.rateAnim);
    for (const s of this.stages) {
      s.anim?.cancel();
      s.anim = null;
      s.resetHover();
    }
  }

  /** Something changed: re-check whatever the loop is waiting for, and the play state */
  poke = () => {
    const w = this.waiters;
    this.waiters = [];
    for (const f of w) f();
    this.applyPlayState();
  };

  private wait(test: () => boolean): Promise<void> {
    return new Promise((resolve) => {
      const check = () => {
        if (test()) resolve();
        else this.waiters.push(check);
      };
      check();
    });
  }

  /** The stages that move together now */
  private lane(): Stage[] {
    if (this.mode === "relay") return this.owner ? [this.owner] : [];
    return this.stages;
  }

  private blocked() {
    const h = this.hold;
    return h.off || h.hidden || h.budget || !this.loaded;
  }

  /** The hot frame is in the lane (its pass is the one that runs) and may scroll now */
  private laneHot(lane: Stage[]): boolean {
    return this.hotStage !== null && lane.includes(this.hotStage) && this.hoverOk();
  }

  /**
   * Paused (eased) by the Pause control, or while a frame waiting its turn scrolls under the
   * pointer or focus; stopped offscreen. A lane frame under them plays on, past its top hold.
   */
  private applyPlayState() {
    const lane = this.lane();
    this.syncHot(lane);
    const anims = lane.map((s) => s.anim).filter((a): a is Animation => Boolean(a));
    if (!anims.length || !this.running) {
      for (const s of this.stages) s.disarm();
      return;
    }
    const soft = this.hold.user || this.foreignHot(lane) !== null;
    // a hard stop only once the frame is fully off screen: at the edge (a frame grazing it while
    // the page scrolls) it keeps running, so it never flips between play and pause
    const hard = this.blocked() || !lane.some((s) => s.ratio > 0);
    // the next site loads only while this pass plays
    for (const s of this.stages) if (hard || soft || !lane.includes(s)) s.disarm();
    if (hard) {
      // offscreen, hidden tab, phone budget: stop at once (nobody sees it)
      cancelAnimationFrame(this.rateAnim);
      for (const a of anims) {
        if (a.playState !== "paused") a.pause();
        if (a.playbackRate !== 1) a.updatePlaybackRate(1);
      }
      this.pausedHard = true;
      return;
    }
    // hot: no waiting at the top of the page, it scrolls now (the same spot: the hold shows the top)
    if (!soft && this.laneHot(lane)) {
      for (const s of lane) {
        const a = s.anim;
        if (a && (Number(a.currentTime) || 0) < s.o.holdTop) {
          a.currentTime = s.o.holdTop;
          // the next site's load time counts from here
          s.disarm();
        }
      }
    }
    if (!soft) for (const s of lane) s.arm();
    if (this.pausedHard && !soft) {
      // back in view: carry on at once, no main-thread ramp while the page scrolls
      this.pausedHard = false;
      for (const a of anims) if (a.playState === "paused") a.play();
      return;
    }
    this.pausedHard = false;
    this.ramp(anims, soft ? 0 : 1);
  }

  /** Ease the playback rate to 0 (then pause) or back to 1: about 280 / 200 ms, main thread only while it eases */
  private ramp(anims: Animation[], to: 0 | 1) {
    const now = anims[0];
    const cur = now.playState === "paused" ? 0 : (now.playbackRate ?? 1);
    if (cur === to && (to === 0 ? now.playState === "paused" : now.playState === "running")) return;
    cancelAnimationFrame(this.rateAnim);
    if (to === 1 && now.playState === "paused") {
      for (const a of anims) {
        a.updatePlaybackRate(0.001);
        a.play();
      }
    }
    const from = to === 1 && now.playState === "paused" ? 0 : cur;
    const ms = to === 0 ? 280 : 200;
    const t0 = performance.now();
    const step = () => {
      const t = Math.min(1, (performance.now() - t0) / ms);
      const e = 1 - (1 - t) * (1 - t);
      const r = from + (to - from) * e;
      for (const a of anims) a.updatePlaybackRate(Math.max(0.001, r));
      if (t < 1) this.rateAnim = requestAnimationFrame(step);
      else if (to === 0) for (const a of anims) {
        a.pause();
        a.updatePlaybackRate(1);
      }
    };
    this.rateAnim = requestAnimationFrame(step);
  }

  private canStart(lane: Stage[]) {
    // hot: whoever's turn it is, as soon as any of the frame shows
    const hot = this.laneHot(lane);
    return (
      !this.blocked() &&
      (!this.hold.turn || hot) &&
      lane.length > 0 &&
      lane.every((s) => s.w > 0 && s.h > 0) &&
      lane.some((s) => s.ratio >= (hot ? 0.01 : 0.35)) &&
      !this.hold.user &&
      // a frame waiting its turn is being read under the pointer or focus: nothing else starts
      !this.foreignHot(lane) &&
      !lane.some((s) => s.busy)
    );
  }

  /** A relay member that may take the baton: in view, and not scrolling under the pointer or going back to its top */
  private free(s: Stage) {
    return s.ratio >= 0.35 && !s.busy;
  }

  private pickOwner(): Stage | null {
    const vis = this.stages.filter((s) => this.free(s));
    if (!vis.length) return null;
    if (!this.owner) return vis.reduce((a, b) => (b.area > a.area ? b : a));
    // the next visible member in page order after the last one
    const k = this.stages.indexOf(this.owner);
    for (let j = 1; j <= this.stages.length; j++) {
      const s = this.stages[(k + j) % this.stages.length];
      if (this.free(s)) return s;
    }
    return this.owner;
  }

  private pending = new Map<Stage, Promise<void>>();
  /** the pass under way (a relay's hand-over watch belongs to one pass) */
  private passId = 0;

  private async loop(gen: number) {
    const live = () => this.alive && gen === this.gen;
    while (live()) {
      this.inPass = false;
      if (this.mode === "relay") {
        await this.wait(() => !live() || (!this.blocked() && this.stages.some((s) => this.free(s))));
        if (!live()) return;
        const was = this.owner;
        this.owner = this.pickOwner();
        if (!this.owner) continue;
        // the turn moved on: a hot frame that just lost it (its pass cut short, a resize or the
        // hand-over below as the page scrolls back) now waits its turn and must scroll on its own
        // (syncHot); nothing else looks again until an input changes (2 Oct 2026: Tab back onto
        // the home bento's E-commerce tile left its site still)
        if (this.owner !== was) this.applyPlayState();
        await this.pending.get(this.owner);
      }
      const lane = this.lane();
      if (!lane.length) {
        await this.wait(() => !live() || this.lane().length > 0);
        continue;
      }
      // a relay owner that leaves the screen hands over to a member in view
      const handOver = () =>
        this.mode === "relay" && lane[0].ratio < 0.1 && this.stages.some((s) => s !== lane[0] && s.ratio >= 0.35);
      await this.wait(() => !live() || this.canStart(lane) || handOver());
      if (!live()) return;
      if (!this.canStart(lane)) continue;
      const ok = await Promise.all(lane.map((s) => s.decoded()));
      if (!live()) return;
      if (!ok.every(Boolean)) {
        // a capture that won't load stays still at its top, and the loop looks again later instead of
        // ending: one failed decode (its request replaced mid-load) used to leave the frame still for good
        await new Promise((r) => setTimeout(r, 3000));
        continue;
      }
      if (!this.canStart(lane)) continue;
      const scrollMs = Math.max(...lane.map((s) => s.need().scrollMs));
      const anims = lane.map((s) => s.pass(scrollMs));
      for (const a of anims) a.play();
      this.running = true;
      this.inPass = true;
      this.applyPlayState();
      const pass = ++this.passId;
      if (this.mode === "relay") {
        // an owner scrolled off mid-pass (paused offscreen, it would never finish) while another member
        // is in view: its pass ends here (back to its top, unseen) and the baton passes on
        const owner = lane[0];
        void this.wait(
          () => pass !== this.passId || !live() || (owner.ratio < 0.1 && this.stages.some((s) => s !== owner && s.ratio >= 0.35)),
        ).then(() => {
          if (pass === this.passId && live()) for (const a of anims) a.cancel();
        });
      }
      await Promise.all(anims.map((a) => a.finished.catch(() => {})));
      this.passId++;
      this.running = false;
      for (const s of lane) s.disarm();
      if (!live()) return;
      if (anims.some((a) => a.playState !== "finished")) continue; // cancelled (a resize, reduced motion)
      // under the pointer or keyboard focus: the page rests at its end until it is let go
      await this.wait(() => !live() || this.hold.off || this.hotStage === null || !lane.includes(this.hotStage));
      if (!live()) return;
      // the next site must have decoded (it began loading at 70% of the pass)
      await Promise.all(lane.map((s) => s.nextReady()));
      const change = Promise.all(lane.map((s) => s.advance())).then(() => {});
      if (this.mode === "relay") {
        // the baton passes on while this frame changes site (or goes back to its top) and waits there
        const owner = lane[0];
        this.pending.set(owner, change);
        void change.finally(() => {
          this.pending.delete(owner);
          // a frame hot meanwhile starts its own scroll now
          if (this.hotStage === owner) this.poke();
        });
        await new Promise((r) => setTimeout(r, 400));
      } else {
        await change;
      }
      this.inPass = false;
      if (live()) this.onPass?.();
    }
  }
}
