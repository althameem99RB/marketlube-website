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
 * 280 ms playback-rate ramp when the pointer stops it.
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
  /** hover and focus hold here (the tile's link, or the frame) */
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
  /** this pass's length, ms (the next site starts loading at 70% of it) */
  private D = 0;
  private next: { k: number; layer: HTMLElement; track: HTMLElement; img: HTMLImageElement; ready: Promise<boolean>; done: boolean } | null = null;
  private preTimer: ReturnType<typeof setTimeout> | undefined;
  private offs: (() => void)[] = [];
  onChange: () => void = () => {};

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
      if (this.anim && (Math.abs(w - this.w) > 2 || Math.abs(h - this.h) > 2)) this.anim.cancel();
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
        this.onChange();
      }),
      onFocusWithin(o.host, (on) => {
        this.focus = on;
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
   * with the time left, and cleared whenever it stops (hover, Pause,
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
  private loaded = false;
  private alive = true;
  private waiters: (() => void)[] = [];
  private running = false;
  private rateAnim = 0;
  /** paused by a hard hold (offscreen, hidden tab, budget), not by the pointer or Pause */
  private pausedHard = false;
  private owner: Stage | null = null;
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

  /** Boot: page visibility, window load. `off` (reduced motion, lite) keeps everything at the top. */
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
    this.budgetEls.add(stage.o.screen);
    this.rebudget();
    this.poke();
    return () => {
      const k = this.stages.indexOf(stage);
      if (k >= 0) this.stages.splice(k, 1);
      this.budgetEls.delete(stage.o.screen);
      if (this.owner === stage) this.owner = null;
      stage.destroy();
      this.rebudget();
      this.poke();
    };
  }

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
    this.pending.clear();
    this.poke();
  }

  /** Back to the top of each page, still (reduced motion, unmount) */
  private stopAll() {
    cancelAnimationFrame(this.rateAnim);
    for (const s of this.stages) {
      s.anim?.cancel();
      s.anim = null;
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

  /** Paused (eased) by the pointer, keyboard focus or the Pause control; stopped offscreen */
  private applyPlayState() {
    const lane = this.lane();
    const anims = lane.map((s) => s.anim).filter((a): a is Animation => Boolean(a));
    if (!anims.length || !this.running) {
      for (const s of this.stages) s.disarm();
      return;
    }
    const soft = this.hold.user || lane.some((s) => s.hover || s.focus);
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
    return (
      !this.blocked() &&
      !this.hold.turn &&
      lane.length > 0 &&
      lane.every((s) => s.w > 0 && s.h > 0) &&
      lane.some((s) => s.ratio >= 0.35) &&
      !this.hold.user &&
      !lane.some((s) => s.hover || s.focus)
    );
  }

  private pickOwner(): Stage | null {
    const vis = this.stages.filter((s) => s.ratio >= 0.35);
    if (!vis.length) return null;
    if (!this.owner) return vis.reduce((a, b) => (b.area > a.area ? b : a));
    // the next visible member in page order after the last one
    const k = this.stages.indexOf(this.owner);
    for (let j = 1; j <= this.stages.length; j++) {
      const s = this.stages[(k + j) % this.stages.length];
      if (s.ratio >= 0.35) return s;
    }
    return this.owner;
  }

  private pending = new Map<Stage, Promise<void>>();
  /** the pass under way (a relay's hand-over watch belongs to one pass) */
  private passId = 0;

  private async loop(gen: number) {
    const live = () => this.alive && gen === this.gen;
    while (live()) {
      if (this.mode === "relay") {
        await this.wait(() => !live() || (!this.blocked() && this.stages.some((s) => s.ratio >= 0.35)));
        if (!live()) return;
        this.owner = this.pickOwner();
        if (!this.owner) continue;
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
      if (!ok.every(Boolean)) return; // a capture that won't load stays still at its top
      if (!this.canStart(lane)) continue;
      const scrollMs = Math.max(...lane.map((s) => s.need().scrollMs));
      const anims = lane.map((s) => s.pass(scrollMs));
      for (const a of anims) a.play();
      this.running = true;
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
      // the next site must have decoded (it began loading at 70% of the pass)
      await Promise.all(lane.map((s) => s.nextReady()));
      const change = Promise.all(lane.map((s) => s.advance())).then(() => {});
      if (this.mode === "relay") {
        // the baton passes on while this frame changes site (or goes back to its top) and waits there
        const owner = lane[0];
        this.pending.set(owner, change);
        void change.finally(() => this.pending.delete(owner));
        await new Promise((r) => setTimeout(r, 400));
      } else {
        await change;
      }
      if (live()) this.onPass?.();
    }
  }
}
