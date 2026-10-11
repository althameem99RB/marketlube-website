/**
 * TailoraTour: Tailora's product tour, 71 seconds on a 1280 x 720 stage, 14 scenes (screens.md §3).
 *
 * Deterministic: it draws the state at time `t` (ms) and keeps no clock of its own, so a recorder steps it frame by
 * frame (/dev/proposal-tour?kit=pets&record=1, window.__tourSeek). Every move, count, fade and typed letter is a
 * function of `t`, and every time comes from tour-timeline.ts, so the film is re-timed by editing that file alone.
 *
 * The story: the bento paw builds on the title card; today's dashboard; the AI receptionist answers a call (a
 * transcript marked "Sample call": it says it is an AI and that the call is recorded, books the visit, then hands
 * the call to the desk); the booking lands in the calendar and a groom is dragged; a pet's record; visit notes and
 * the vaccine grid; a card moves on the grooming board; a kennel's stay and report card; a bill with its deposit and
 * UPI code; the shop counter; the automations' vaccine rule and its log; Ask Tailora books a groom after Confirm;
 * the pet parent app; the end card.
 *
 * The camera: each move a fast ease-out (MOVE, cubic-bezier(0.16, 1, 0.3, 1)) onto a box the screen names (its
 * *_BOXES), never past x2.1, then a hold with a slow 2% drift. Rings are the kit's ringStyle (an ink outline, never
 * a glow), the cursor a plain ink arrow. No price of ours anywhere.
 *
 * The stage (review, 12 Oct 2026): a 56 px ink strip runs along the top of every product scene, with the scene's name
 * at its left and "Sample data" at its right, and the camera works in the view under it (1280 x 664, its top corners
 * rounded). So the two pills never sit on the screen: before, at every zoom, they covered words of the screen behind
 * them (a result chip, a figure, the screen's own "Sample data" pill). "Sample data" is on EVERY frame of the film,
 * the title and end cards too (as SafarDesk's, Odanta's and Lintora's films keep it), so the screens draw without
 * their own pill here. The scene's name fades with its scene. The view's foot stays clear for the player's captions.
 */
import type { CSSProperties, ReactNode } from "react";
import { DesktopFrame, PhoneFrame, TabletFrame } from "./frames";
import { camEase, easeOutCubic, span } from "./format";
import { TourCursor, type Box, type TourCue } from "./kit";
import { TailoraLockup } from "./logo";
import { SCREEN_DEFS, renderScreen, type ScreenId } from "./registry";
import { ASK_BOXES, AUTOMATIONS_BOXES, CALENDAR_BOXES, MONEY_BOXES, TODAY_BOXES, VOICE_BOXES, calendarBlockBox } from "./screens-office";
import { BOARD, BOARDING_BOXES, CONSULT_BOXES, GROOMING_BOXES, PET_PROFILE_BOXES, SHOP_BOXES } from "./screens-care";
import { PARENT_APP_BOXES } from "./screens-phone";
import { FADE, KEYS as K, MOVE, SCENE_ORDER, TOTAL, sceneAt, sceneSpan, type SceneId } from "./tour-timeline";
import tr from "./tour.module.css";

export const TOUR_DURATION = TOTAL;
export const TOUR_SIZE = { w: 1280, h: 720 } as const;
export { sceneAt };

/* ———————————————— frames on the stage ———————————————— */

type Frame = "desktop" | "tablet" | "phone";
/** The view the camera works in: the stage under the top strip (stage px; tour.module.css .view keeps the same box) */
export const TOUR_VIEW = { top: 56, w: 1280, h: 664 } as const;
/** Where each frame rests (view px), its outer size in frame units, and where the canvas starts inside it (frame units) */
const PLACE: Record<Frame, { x: number; y: number; w: number; unitsW: number; ox: number; oy: number }> = {
  desktop: { x: 140, y: 18, w: 1000, unitsW: 1280, ox: 0, oy: 40 },
  tablet: { x: 140, y: 12, w: 1000, unitsW: 1328, ox: 24, oy: 64 },
  phone: { x: 492, y: 20, w: 296, unitsW: 414, ox: 12, oy: 12 },
};
/** The point of the view a zoomed box is centred on (a little above the middle, clear of the player's captions) */
const FOCUS = { x: 640, y: 318 };
/** Each frame's height over its width */
const FRAME_RATIO: Record<Frame, number> = { desktop: 800 / 1280, tablet: 848 / 1328, phone: 868 / 414 };
const MAX_S = 2.1;

type Cam = { s: number; tx: number; ty: number };
const WIDE: Cam = { s: 1, tx: 0, ty: 0 };

/** The camera that puts a canvas box's centre on the focus point, zoomed to fill about 80% of the view */
function camOn(frame: Frame, b: Box, zoom?: number): Cam {
  const pl = PLACE[frame];
  const k = pl.w / pl.unitsW;
  const fit = Math.min(1040 / (k * b.w), 540 / (k * b.h));
  const s = Math.max(1, Math.min(MAX_S, zoom ?? fit * 0.86));
  const cx = pl.ox + b.x + b.w / 2;
  const cy = pl.oy + b.y + b.h / 2;
  let tx = FOCUS.x - pl.x - s * k * cx;
  let ty = FOCUS.y - pl.y - s * k * cy;
  // keep the frame over the view where it is big enough to cover it (no bare ground at an edge)
  const fw = s * pl.w;
  const fh = s * pl.w * FRAME_RATIO[frame];
  if (fw >= TOUR_VIEW.w) tx = Math.min(-pl.x, Math.max(TOUR_VIEW.w - pl.x - fw, tx));
  if (fh >= TOUR_VIEW.h) ty = Math.min(-pl.y, Math.max(TOUR_VIEW.h - pl.y - fh, ty));
  return { s, tx, ty };
}

const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
function mixCam(a: Cam, b: Cam, x: number): Cam {
  return { s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), x)), tx: lerp(a.tx, b.tx, x), ty: lerp(a.ty, b.ty, x) };
}

/** Camera keys: at t, move (over MOVE ms) to a box or back to wide */
type Key = { t: number; to: Box | "wide"; zoom?: number };

function camAt(frame: Frame, keys: readonly Key[], t: number): Cam {
  let cur = WIDE;
  let holdFrom = -Infinity;
  for (const key of keys) {
    const target = key.to === "wide" ? WIDE : camOn(frame, key.to, key.zoom);
    if (t < key.t) break;
    if (t < key.t + MOVE) return mixCam(cur, target, camEase((t - key.t) / MOVE));
    cur = target;
    holdFrom = key.t + MOVE;
  }
  // a slow 2% push while holding on a box
  if (cur.s > 1.01 && t > holdFrom) {
    const d = Math.min(1, (t - holdFrom) / 1600) * 0.02;
    const pl = PLACE[frame];
    const s = Math.min(MAX_S, cur.s * (1 + d));
    // keep the focus point still: scale about it
    const r = s / cur.s;
    return { s, tx: FOCUS.x - pl.x - r * (FOCUS.x - pl.x - cur.tx), ty: FOCUS.y - pl.y - r * (FOCUS.y - pl.y - cur.ty) };
  }
  return cur;
}

/* ———————————————— the product scenes ———————————————— */

type ProductScene = {
  screen: ScreenId;
  label: string;
  keys: readonly Key[];
  cue: (t: number) => TourCue;
};

const ringBetween = (t: number, a: number, b: number, id: string): string[] => (t >= a && t < b ? [id] : []);

/** The grooming scene's two views: the Bath and Dry lanes' tops (the card and where it lands), then the same two lanes down to the board's foot, where the message shows */
const GROOM_LANES = { x: GROOMING_BOXES.coco.x, w: GROOMING_BOXES.dry.x + GROOMING_BOXES.dry.w - GROOMING_BOXES.coco.x };
const GROOM_CARD: Box = { ...GROOM_LANES, y: GROOMING_BOXES.dry.y, h: 360 };
const GROOM_MESSAGE: Box = { ...GROOM_LANES, y: GROOMING_BOXES.dry.y, h: GROOMING_BOXES.toast.y + GROOMING_BOXES.toast.h + 54 - GROOMING_BOXES.dry.y };

const SCENES: Partial<Record<SceneId, ProductScene>> = {
  today: {
    screen: "today",
    label: "Today",
    keys: [
      { t: K.todayServices, to: TODAY_BOXES.services },
      { t: K.todayKennels, to: { x: 696, y: 96, w: 568, h: 200 } },
      { t: K.todayFollow, to: TODAY_BOXES.followUps },
    ],
    cue: (t) => ({ ring: ringBetween(t, K.todayFollow + 700, sceneSpan("today")[1], "leoRow") }),
  },
  voice: {
    screen: "tailora-voice",
    label: "AI receptionist · add-on",
    keys: [
      { t: K.voiceOpening, to: VOICE_BOXES.opening, zoom: 1.75 },
      { t: K.voiceBooked, to: VOICE_BOXES.booked, zoom: 1.7 },
      { t: K.voiceHandover, to: VOICE_BOXES.handover, zoom: 1.6 },
    ],
    cue: (t) => ({
      k: { lines: span(t, K.voiceLinesFrom, K.voiceLinesTo) },
      ring: [...ringBetween(t, K.voiceBooked + 300, K.voiceHandover, "booked"), ...ringBetween(t, K.voiceHandover + 300, sceneSpan("voice")[1], "handover")],
    }),
  },
  calendar: {
    screen: "calendar",
    label: "Calendar",
    keys: [
      { t: K.calBella, to: CALENDAR_BOXES.bella, zoom: 1.9 },
      { t: K.calDaisy, to: { x: 700, y: 560, w: 560, h: 200 }, zoom: 1.6 },
    ],
    cue: (t) => {
      const drag = span(t, K.calDragFrom, K.calDragTo);
      const k = { bella: easeOutCubic(span(t, K.calBellaFrom, K.calBellaTo)), drag: camEase(drag) };
      const b = calendarBlockBox("b23");
      const cursor = t >= K.calDragFrom - 500 && t < K.calDragTo + 600 ? { x: b.x + b.w / 2, y: b.y + 30 + 55 * camEase(drag), down: t >= K.calDragFrom - 80 && t < K.calDragTo + 80 } : undefined;
      return { k, ring: ringBetween(t, K.calBellaTo, K.calDaisy, "bella"), ...(cursor ? { cursor } : {}) };
    },
  },
  pet: {
    screen: "pet-profile",
    label: "Pet record",
    keys: [
      { t: K.petWeight, to: PET_PROFILE_BOXES.weight },
      { t: K.petAlerts, to: PET_PROFILE_BOXES.alerts, zoom: 1.9 },
      { t: K.petVaccines, to: PET_PROFILE_BOXES.vaccines, zoom: 1.7 },
    ],
    cue: () => ({}),
  },
  visit: {
    screen: "consultation",
    label: "Visit notes and vaccines",
    keys: [
      { t: K.visitVitals, to: CONSULT_BOXES.vitals, zoom: 1.6 },
      { t: K.visitAssessment, to: CONSULT_BOXES.assessment, zoom: 1.7 },
      { t: K.visitGrid, to: CONSULT_BOXES.grid, zoom: 1.45 },
    ],
    cue: (t) => ({ ring: ringBetween(t, K.visitAssessment + 300, K.visitGrid, "assessment") }),
  },
  grooming: {
    screen: "grooming",
    label: "Grooming board",
    keys: [
      { t: K.groomCoco, to: GROOM_CARD, zoom: 1.45 },
      { t: K.groomDry, to: GROOM_MESSAGE, zoom: 1.45 },
    ],
    cue: (t) => {
      // the card eases across, held by the cursor (it comes in from below, presses, carries the card, lets go)
      const k = camEase(span(t, K.groomMoveFrom, K.groomMoveTo));
      const b = GROOMING_BOXES.coco;
      // the card goes across and down to its own place in the lane (GROOMING_BOXES.land), and the cursor with it
      const dy = GROOMING_BOXES.land.y - b.y;
      const near = camEase(span(t, K.groomMoveFrom - 650, K.groomMoveFrom - 100));
      const cursor =
        t >= K.groomMoveFrom - 650 && t < K.groomMoveTo + 450
          ? { x: b.x + b.w * 0.56 + (BOARD.colW + BOARD.gap) * k + 46 * (1 - near), y: b.y + 60 + dy * k - 4 * Math.sin(Math.PI * k) + 64 * (1 - near), down: t >= K.groomMoveFrom - 80 && t < K.groomMoveTo + 80 }
          : undefined;
      return { k: { coco: k }, ...(cursor ? { cursor } : {}) };
    },
  },
  boarding: {
    screen: "boarding",
    label: "Kennels and stays",
    keys: [
      { t: K.boardK4, to: { x: 112, y: 150, w: 640, h: 220 }, zoom: 1.5 },
      { t: K.boardFeeding, to: BOARDING_BOXES.feeding, zoom: 1.8 },
      { t: K.boardReport, to: BOARDING_BOXES.report, zoom: 1.8 },
    ],
    cue: (t) => ({ ring: ringBetween(t, K.boardK4 + 300, K.boardFeeding, "k4") }),
  },
  money: {
    screen: "money",
    label: "Bills and money",
    keys: [
      { t: K.moneySheet, to: MONEY_BOXES.sheet, zoom: 1.25 },
      { t: K.moneyDeposit, to: MONEY_BOXES.deposit, zoom: 1.9 },
      { t: K.moneyQr, to: MONEY_BOXES.qr, zoom: 1.9 },
    ],
    cue: () => ({}),
  },
  shop: {
    screen: "shop",
    label: "Shop counter and stock",
    keys: [
      { t: K.shopCounter, to: SHOP_BOXES.counter, zoom: 1.4 },
      // 1.4, as the counter before it: the frame then covers the view and the camera pans to the cart side (at 1.1
      // the frame was narrower than the view and sat left of it, with a third of the picture bare ground)
      { t: K.shopCart, to: SHOP_BOXES.cart, zoom: 1.4 },
      { t: K.shopPay, to: SHOP_BOXES.pay, zoom: 1.8 },
    ],
    cue: () => ({}),
  },
  automations: {
    screen: "automations",
    label: "Automations",
    keys: [
      { t: K.autoRow, to: AUTOMATIONS_BOXES.vaccineRow, zoom: 1.7 },
      { t: K.autoChain, to: AUTOMATIONS_BOXES.chain, zoom: 1.45 },
      { t: K.autoLogFrom, to: AUTOMATIONS_BOXES.log, zoom: 1.6 },
    ],
    cue: (t) => ({ k: { log: span(t, K.autoLogFrom, K.autoLogTo) }, ring: ringBetween(t, K.autoRow + 300, K.autoChain, "vaccineRow") }),
  },
  ask: {
    screen: "ask-tailora",
    label: "Ask Tailora · add-on",
    keys: [
      { t: K.askTypedFrom, to: ASK_BOXES.question, zoom: 1.6 },
      { t: K.askConfirmZoom, to: ASK_BOXES.confirm, zoom: 1.55 },
    ],
    cue: (t) => {
      const b = ASK_BOXES.confirmBtn;
      const confirmed = t >= K.askTap + 60 ? 1 : 0;
      const cursor = t >= K.askTap - 700 && t < K.askTap + 900 ? { x: b.x + b.w * 0.55 + 60 * (1 - camEase(span(t, K.askTap - 700, K.askTap - 80))), y: b.y + b.h * 0.6 + 70 * (1 - camEase(span(t, K.askTap - 700, K.askTap - 80))), down: t >= K.askTap - 20 && t < K.askTap + 110 } : undefined;
      return {
        k: { typed: span(t, K.askTypedFrom, K.askTypedTo), answer: span(t, K.askAnswerFrom, K.askAnswerTo), confirmed },
        ring: confirmed ? [] : ringBetween(t, K.askConfirmZoom + 300, K.askTap, "confirmBtn"),
        ...(cursor ? { cursor } : {}),
      };
    },
  },
  app: {
    screen: "parent-app",
    label: "Pet parent app",
    keys: [
      { t: K.appPhoto, to: PARENT_APP_BOXES.photo, zoom: 1.35 },
      // the quick actions and "Coming up" under them
      { t: K.appActions, to: { ...PARENT_APP_BOXES.actions, y: PARENT_APP_BOXES.actions.y - 24, h: 260 }, zoom: 1.35 },
    ],
    cue: () => ({}),
  },
};

function frameOf(id: ScreenId): Frame {
  return SCREEN_DEFS[id].frame;
}

function ProductFrame({ id, t, scene }: { id: SceneId; t: number; scene: ProductScene }) {
  const frame = frameOf(scene.screen);
  const pl = PLACE[frame];
  const cam = camAt(frame, scene.keys, t);
  // the cursor is drawn on the stage, over the camera (TailoraTour), so the screen gets the cue without it
  const { cursor: _cursor, ...cue } = scene.cue(t);
  void _cursor;
  const def = SCREEN_DEFS[scene.screen];
  const screen = renderScreen(scene.screen, { uid: `tour-${id}`, p: 1, cue, label: null, still: true, ownBadge: false });
  const style: CSSProperties = {
    position: "absolute",
    left: pl.x,
    top: pl.y,
    width: pl.w,
    transformOrigin: "0 0",
    transform: `translate(${cam.tx.toFixed(2)}px, ${cam.ty.toFixed(2)}px) scale(${cam.s.toFixed(4)})`,
  };
  return (
    <div style={style}>
      {frame === "desktop" ? (
        <DesktopFrame title={def.bar} route={def.route}>
          {screen}
        </DesktopFrame>
      ) : frame === "tablet" ? (
        <TabletFrame title={def.bar}>{screen}</TabletFrame>
      ) : (
        <PhoneFrame>{screen}</PhoneFrame>
      )}
    </div>
  );
}

/* ———————————————— the title and end cards ———————————————— */

const TAGLINE = "Every tail, every visit, every bill.";

function TitleCard({ t }: { t: number }) {
  const tile = easeOutCubic(span(t, K.tileIn, K.tileIn + 360));
  const word = easeOutCubic(span(t, K.wordIn, K.wordIn + 420));
  const chars = Math.round(TAGLINE.length * span(t, K.taglineFrom, K.taglineTo));
  return (
    <div className={tr.card}>
      <div className={tr.titleLock} style={{ opacity: tile, transform: `scale(${(0.9 + 0.1 * tile).toFixed(3)})` }}>
        <span className={tr.titleMark}>
          {/* the tile first, then the wordmark wipes in on the beat (the tile is 980 of the lockup's 4400 units) */}
          <TailoraLockup height={96} tone="dark" decorative style={{ clipPath: `inset(0 ${((1 - word) * 77.5).toFixed(2)}% 0 0)` }} />
        </span>
      </div>
      <p className={tr.tagline}>
        {TAGLINE.slice(0, chars)}
        <span className={tr.caret} style={{ opacity: chars < TAGLINE.length && t > K.taglineFrom ? 1 : 0 }} />
      </p>
      <p className={tr.cardSub} style={{ opacity: easeOutCubic(span(t, K.taglineTo, K.taglineTo + 400)) }}>
        Pet care business software · a proposal by Marketlube
      </p>
    </div>
  );
}

function EndCard({ t }: { t: number }) {
  const a = easeOutCubic(span(t, K.endLockup, K.endLockup + 420));
  const b = easeOutCubic(span(t, K.endLine, K.endLine + 420));
  const c = easeOutCubic(span(t, K.endCta, K.endCta + 420));
  return (
    <div className={tr.card}>
      <div style={{ opacity: a, transform: `translateY(${(10 * (1 - a)).toFixed(1)}px)` }}>
        <TailoraLockup height={84} tone="dark" decorative />
      </div>
      <p className={tr.endLine} style={{ opacity: b }}>
        Built for your pet business, by Marketlube.
      </p>
      <p className={tr.cta} style={{ opacity: c, transform: `translateY(${(8 * (1 - c)).toFixed(1)}px)` }}>
        Start your project today
      </p>
      <p className={tr.honest} style={{ opacity: c }}>
        No pet business runs Tailora yet. Every screen in this tour is sample data.
      </p>
    </div>
  );
}

/* ———————————————— the stage ———————————————— */

/** The moments the film's sound effects land on (the lead's mix reads them from the stage; the same shape as SafarDesk's and Odanta's) */
export type TourEvent = { t: number; sfx: string; db?: number; why: string };
export const TOUR_EVENTS: TourEvent[] = [
  ...SCENE_ORDER.slice(1).map((id) => ({ t: sceneSpan(id)[0], sfx: "whoosh_soft", why: `scene: ${id}` })),
  { t: K.toesIn, sfx: "pop", why: "the paw's toes" },
  { t: K.calDragFrom, sfx: "drag", why: "a groom moved on the calendar" },
  { t: K.groomMoveFrom, sfx: "drag", why: "Coco moves to Dry" },
  { t: K.askTap, sfx: "tap", why: "Confirm booking" },
].sort((x, y) => x.t - y.t);

export const TOUR_SCENES = Object.fromEntries(SCENE_ORDER.map((id) => [id, sceneSpan(id)])) as Record<SceneId, readonly [number, number]>;

/** The cursor over a product scene, in view pixels (the screen's canvas point through the camera) */
function SceneCursor({ t, scene }: { t: number; scene: ProductScene }) {
  const cue = scene.cue(t);
  if (!cue.cursor) return null;
  const frame = frameOf(scene.screen);
  const pl = PLACE[frame];
  const cam = camAt(frame, scene.keys, t);
  const k = pl.w / pl.unitsW;
  const x = pl.x + cam.tx + cam.s * k * (pl.ox + cue.cursor.x);
  const y = pl.y + cam.ty + cam.s * k * (pl.oy + cue.cursor.y);
  return (
    <div className={tr.cursorLayer}>
      <div className={tr.cursorBox}>
        <TourCursor x={x} y={y} down={cue.cursor.down} />
      </div>
    </div>
  );
}

function Layer({ id, t, cursor = false }: { id: SceneId; t: number; cursor?: boolean }): ReactNode {
  if (id === "title") return <TitleCard t={t} />;
  if (id === "end") return <EndCard t={t} />;
  const scene = SCENES[id];
  // a product scene lives in the view under the top strip, so the strip's two pills never sit on a screen
  return scene ? (
    <div className={tr.view}>
      <ProductFrame id={id} t={t} scene={scene} />
      {cursor && <SceneCursor t={t} scene={scene} />}
    </div>
  ) : null;
}

export function TailoraTour({ t, wide = false }: { t: number; wide?: boolean }) {
  const tt = Math.max(0, Math.min(TOTAL, t));
  const id = sceneAt(tt);
  const [from] = sceneSpan(id);
  const i = SCENE_ORDER.indexOf(id);
  const prev = i > 0 ? SCENE_ORDER[i - 1] : undefined;
  // a crossfade over FADE ms at each scene's start (the previous scene held at its last frame)
  const fade = prev ? span(tt, from, from + FADE) : 1;
  const scene = SCENES[id];
  const prevScene = prev && fade < 1 ? SCENES[prev] : undefined;
  // the poster (wide=1): the dashboard at rest, no label
  if (wide) {
    return (
      <div className={tr.stage} role="img" aria-label="Tailora's dashboard on sample data">
        <div className={tr.view}>
          <ProductFrame id="today" t={4200} scene={{ ...SCENES.today!, keys: [] }} />
        </div>
        <span className={tr.sample}>Sample data</span>
      </div>
    );
  }
  return (
    <div className={tr.stage} role="img" aria-label={`Tailora product tour on sample data: ${scene?.label ?? (id === "title" ? "title" : "end card")}`}>
      {prev && fade < 1 && (
        <div className={tr.layer} style={{ opacity: 1 - fade }}>
          <Layer id={prev} t={from - 1} />
        </div>
      )}
      <div className={tr.layer} style={{ opacity: fade }}>
        <Layer id={id} t={tt} cursor />
      </div>
      {/* "Sample data" on every frame of the film: the title card, each screen and the end card */}
      <span className={tr.sample}>Sample data</span>
      {/* the scene's name fades with its scene, so it never names a screen that is still fading out or in */}
      {prevScene && (
        <span className={tr.label} style={{ opacity: Number((1 - fade).toFixed(3)) }}>
          {prevScene.label}
        </span>
      )}
      {scene && (
        <span className={tr.label} style={fade < 1 ? { opacity: Number(fade.toFixed(3)) } : undefined}>
          {scene.label}
        </span>
      )}
    </div>
  );
}
