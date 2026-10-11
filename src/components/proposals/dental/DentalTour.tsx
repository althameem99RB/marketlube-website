/**
 * DentalTour: Odanta's narrated product tour, 67.87 s on a 1280 x 720 stage
 * (plan §8.2 to §8.6).
 *
 * Deterministic: it draws the state at time `t` (ms) and keeps no clock of its
 * own, so a recorder steps it frame by frame (src/app/dev/dental-tour
 * ?record=1, window.__tourSeek). Nothing in it animates by itself:
 * every move, count, fade and typed letter below is a function of `t`, and
 * every time comes from tour-timeline.ts (the scenes on the bed's beat grid
 * and the voice's words), so lane M re-times the film by editing that file
 * alone.
 *
 * The story (plan §8.2): the title card (the bento tooth builds on the beat,
 * the wordmark lands on "Odanta", the tagline types in step with the voice);
 * the drop reveals the owner's dashboard; today's follow-ups and a tap on
 * "Let AI call now"; a mint wipe into Odanta Voice answering a call (a
 * transcript labelled "Sample call": it says it is the clinic's AI assistant
 * and that the call is recorded, books the visit, then Take over and the
 * hand-over); the booking lands in the calendar and a visit is dragged; the
 * patient's alerts, family and history; the chart, the plan and the estimate;
 * the bill with its advance and part payment; the accounts; the stock; the
 * automations firing; a periwinkle wipe into Ask Odanta (the question, what
 * it looked up, the confirm card and Confirm); the patient's app; the final
 * hit and the end card (Odanta's lockup, then Marketlube's navy card).
 *
 * The camera (plan §8.6, which overrides the workflow's generic 450 to 600 ms):
 * each move a fast ease-out of 380 ms (cubic-bezier(0.16, 1, 0.3, 1)) that
 * starts 60 ms before the word it is keyed to, then a hold with a slow 2%
 * drift; at least 0.6 s between two moves; never past x2.2 and never so close
 * that the subject leaves the frame; back to wide only with a 0.3 s ease
 * landing on a beat. Pages slide on the beat (0.32 s: the new page pushes the
 * old one out while the rail stays still); the two AI moments open with a
 * solid block wipe on the downbeat (0.35 s). Rings are the kit's ringStyle (a
 * charcoal outline with an offset, never a glow), the cursor a plain charcoal
 * arrow. Every visible string comes from data.ts and the screens, so the film
 * can never show a figure the viewer does not. No price anywhere.
 *
 * The stage: the charcoal ground; the desktop frame 1000 px wide (the app at
 * 0.78125), the phone frame for scene 13; one mint label per scene, bottom
 * left; "Sample data" top right in every frame of the film (the call's "Sample
 * call" tag sits beside its transcript, in the screen); the bottom middle and
 * the bottom right left clear for the player's captions and controls.
 * TOUR_EVENTS lists the moments the sound effects land on (the film's mix
 * reads them from the stage); TOUR_SHOTS lists the camera's moves (checks).
 */
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ASK, LIVE_CALL } from "./data";
import { DesktopFrame, PhoneFrame } from "./frames";
import { TourCursor, fontClass, px, ringStyle, type Box, type TourCue } from "./kit";
import { OdantaLockup } from "./logo";
import { BILLS_BOXES, CALENDAR_BOXES, DASHBOARD_BOXES, calendarDragBox, type BillsState } from "./office-a";
import { ACCOUNTS_BOXES, PATIENT_BOXES, STOCK_BOXES } from "./office-b";
import { ASK_BOXES, AUTOMATIONS_BOXES, CALLS_BOXES } from "./office-c";
import { PATIENT_APP_BOXES } from "./phone";
import { SCREEN_DEFS, renderScreen, type ScreenId } from "./registry";
import { camEase, easeInOutCubic, easeOutCubic, span } from "./format";
import { HIT, LINES, SCENES, TOTAL, W, beat, lineOf } from "./tour-timeline";
import tr from "./tour.module.css";

export const TOUR_DURATION = TOTAL;
export const TOUR_SIZE = { w: 1280, h: 720 } as const;
/** The scenes' spans (ms), for the stage page */
export const TOUR_SCENES = SCENES;

/* ———————————————— Time ———————————————— */

const S = SCENES;
const w = (id: string, word: string, nth = 0) => W(id, word, nth);
const we = (id: string, word: string, nth = 0) => W(id, word, nth, "end");
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
/** The camera's and the moves' ease, cubic-bezier(0.16, 1, 0.3, 1), over [a, b] */
const eased = (t: number, a: number, b: number) => camEase(span(t, a, b));
/** 0 → 1 → 0: in over `fi` ms from a, out over `fo` ms before b */
const env = (t: number, a: number, b: number, fi = 160, fo = 160) => Math.max(0, Math.min(span(t, a, a + fi), 1 - span(t, b - fo, b)));
/** Piecewise-linear through (t, value) points, held before the first and after the last */
function track(t: number, pts: readonly (readonly [number, number])[]): number {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    const [t1, v1] = pts[i];
    if (t <= t1) {
      const [t0, v0] = pts[i - 1];
      return t1 <= t0 ? v1 : lerp(v0, v1, (t - t0) / (t1 - t0));
    }
  }
  return pts[pts.length - 1][1];
}
const center = (b: Box) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 });
const pad = (b: Box, p = 8): Box => ({ x: b.x - p, y: b.y - p, w: b.w + 2 * p, h: b.h + 2 * p });

/* ———————————————— The desktop camera ———————————————— */

/** Zoom `s`, and the canvas point (design pixels) set on the stage's focus point (`box`: the subject it frames, for the checks) */
type Cam = { s: number; x: number; y: number; box?: Box };
type Shot = { t: number; d?: number; to: Cam | ((t: number) => Cam) };

/** A move: 380 ms, starting 60 ms before its word; the pull back to wide: 300 ms, landing on the beat */
const MOVE = 380;
const LEAD = 60;
const PULL = 300;
const MAX_S = 2.2;
/** The desk frame: 1000 px wide at (140, 24); the app is 1280 x 760 under a 40-unit browser bar */
const DK = 1000 / 1280;
const DESK = { x: 140, y: 24, w: 1000, h: 625 };
const BAR = 40;
/** Where the camera puts its subject: the middle of the stage's clear area (56 to 650 px down) */
const FOCUS = { x: 640, y: 353 };
/** The frame's bottom edge never rises above its resting place (649 px): below it, the label and the captions sit on charcoal */
const FRAME_BOTTOM = DESK.y + DESK.h;
const FULL: Cam = { s: 1, x: (FOCUS.x - DESK.x) / DK, y: (FOCUS.y - DESK.y) / DK - BAR };

const on = (b: Box, s: number): Cam => ({ s: Math.min(MAX_S, s), ...center(b), box: b });

/** A slow push while the camera holds (2% over the first second), never past x2.2 */
function drift(c: Cam, dt: number): Cam {
  if (c.s <= 1.01 || !(dt > 0)) return c;
  return { ...c, s: Math.min(MAX_S, c.s * (1 + (0.02 * Math.min(dt, 1000)) / 1000)) };
}

function mixCam(a: Cam, b: Cam, x: number): Cam {
  return { s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), x)), x: lerp(a.x, b.x, x), y: lerp(a.y, b.y, x) };
}

/** The camera at `t`: eased moves between shots, a drift in between; a shot whose target is a function follows it */
function camAt(shots: readonly Shot[], t: number, start: Cam = FULL): Cam {
  let cur = start;
  let end = -Infinity;
  let live: ((t: number) => Cam) | null = null;
  for (const sh of shots) {
    const d = sh.d ?? MOVE;
    if (t < sh.t) return live ? live(t) : drift(cur, t - end);
    const from = live ? live(sh.t) : drift(cur, sh.t - end);
    const target = typeof sh.to === "function" ? sh.to(t) : sh.to;
    if (t < sh.t + d) return mixCam(from, target, camEase((t - sh.t) / d));
    if (typeof sh.to === "function") live = sh.to;
    else {
      live = null;
      cur = sh.to;
    }
    end = sh.t + d;
  }
  return live ? live(t) : drift(cur, t - end);
}

/** The desk frame's translate for a camera: the subject on the focus point, the frame never short of the stage's edges */
function deskTransform(c: Cam) {
  const fw = DESK.w * c.s;
  const fh = DESK.h * c.s;
  let tx = FOCUS.x - DESK.x - c.s * DK * c.x;
  let ty = FOCUS.y - DESK.y - c.s * DK * (BAR + c.y);
  const lx = Math.min(0, TOUR_SIZE.w - fw) - DESK.x;
  const hx = Math.max(0, TOUR_SIZE.w - fw) - DESK.x;
  const ly = FRAME_BOTTOM - DESK.y - fh;
  const hy = Math.max(0, TOUR_SIZE.h - fh) - DESK.y;
  tx = Math.max(lx, Math.min(hx, tx));
  ty = Math.max(Math.min(ly, hy), Math.min(hy, ty));
  return { tx, ty, s: c.s };
}

/* ———————————————— Rings, taps and the cursor (in a screen's design pixels) ———————————————— */

type RingDef = { a: number; b: number; box: Box; r?: number };
type CursorPlan = {
  /** visible from, to (fades 160 ms each way) */
  show: readonly [number, number];
  /** the arrow's tip at t */
  at: (t: number) => { x: number; y: number };
  /** pressed */
  down: readonly (readonly [number, number])[];
};
type Ripple = { at: number; x: number; y: number };

/** The cursor glides between keys (ease in and out), its tip on each point */
function glide(keys: readonly { t: number; x: number; y: number }[]): (t: number) => { x: number; y: number } {
  return (t) => {
    if (t <= keys[0].t) return keys[0];
    for (let i = 1; i < keys.length; i++) {
      if (t <= keys[i].t) {
        const a = keys[i - 1];
        const b = keys[i];
        const e = easeInOutCubic(span(t, a.t, b.t));
        return { x: lerp(a.x, b.x, e), y: lerp(a.y, b.y, e) };
      }
    }
    return keys[keys.length - 1];
  };
}

/** A tap: the cursor comes in from below right, lands 80 ms before `at`, presses, and leaves with the scene */
function tapPlan(at: number, target: { x: number; y: number }, until: number, from = { dx: 90, dy: 120 }): CursorPlan {
  return {
    show: [at - 620, until],
    at: glide([
      { t: at - 560, x: target.x + from.dx, y: target.y + from.dy },
      { t: at - 80, x: target.x, y: target.y },
    ]),
    down: [[at - 20, at + 110]],
  };
}

function Marks({ t, rings = [], cursor = [], ripples = [] }: { t: number; rings?: readonly RingDef[]; cursor?: readonly CursorPlan[]; ripples?: readonly Ripple[] }) {
  const out: ReactNode[] = [];
  rings.forEach((r, i) => {
    const o = env(t, r.a, r.b, 200, 160);
    if (o <= 0) return;
    const rad = r.r ?? 24;
    const style: CSSProperties = {
      left: px(r.box.x),
      top: px(r.box.y),
      width: px(r.box.w),
      height: px(r.box.h),
      borderRadius: rad >= 999 ? 999 : px(rad),
      ...ringStyle(o),
    };
    out.push(<span key={`r${i}`} className={tr.ring} style={style} aria-hidden />);
  });
  ripples.forEach((rp, i) => {
    const k = span(t, rp.at, rp.at + 360);
    if (k <= 0 || k >= 1) return;
    const d = 12 + 40 * easeOutCubic(k);
    out.push(
      <span
        key={`p${i}`}
        className={tr.ripple}
        style={{ left: px(rp.x - d / 2), top: px(rp.y - d / 2), width: px(d), height: px(d), opacity: Math.round(0.5 * (1 - k) * 1000) / 1000 }}
        aria-hidden
      />,
    );
  });
  for (const c of cursor) {
    const o = env(t, c.show[0], c.show[1], 160, 160);
    if (o <= 0) continue;
    const p = c.at(t);
    const down = c.down.some(([a, b]) => t >= a && t <= b);
    // TourCursor puts the svg's corner at (x, y); its tip sits 4 and 2.5 design pixels in
    out.push(
      <span key="cursor" className={tr.cursorLayer} style={o < 1 ? { opacity: Math.round(o * 1000) / 1000 } : undefined} aria-hidden>
        <TourCursor x={p.x - 4} y={p.y - 2.5} down={down} />
      </span>,
    );
  }
  return out.length ? <>{out}</> : null;
}

/* ———————————————— Where things are (design pixels, the screen groups' measured boxes) ———————————————— */

const DB = DASHBOARD_BOXES;
const CB = CALENDAR_BOXES;
const VB = CALLS_BOXES;
const PTB = PATIENT_BOXES;
const AB = ACCOUNTS_BOXES;
const SB = STOCK_BOXES;
const UB = AUTOMATIONS_BOXES;
const KB = ASK_BOXES;
const BB = BILLS_BOXES;
/** The record-a-payment panel down to its button (the whole panel is too tall to frame at x1.9) */
const RECORD_TOP: Box = { x: BB.recordPayment.x, y: BB.recordPayment.y, w: BB.recordPayment.w, h: BB.recordBtn.y + BB.recordBtn.h + 12 - BB.recordPayment.y };
/** The rules list's top 500 design pixels, its channel chips and first ten cards (the whole 608-high column can't frame at x1.5) */
const RULES_TOP: Box = { x: UB.rules.x, y: UB.rules.y, w: UB.rules.w, h: 500 };
/**
 * The channel chips and the "Please confirm" flow down to its AI call step, in one shot: the recorded read says "WhatsApp, SMS, email
 * or AI call" in the scene's last 2.7 s, so the AI call step (with its line "Says it is an AI and that the call is recorded") is in
 * frame from "WhatsApp" and ringed on "AI"; a move of its own on "AI" would land as the wipe into Ask Odanta begins
 */
const CHANNELS_FLOW: Box = { x: UB.channels.x - 8, y: UB.channels.y - 7, w: UB.aiStep.x + UB.aiStep.w + 8 - (UB.channels.x - 8), h: UB.aiStep.y + UB.aiStep.h + 8 - (UB.channels.y - 7) };
/** Ask Odanta's Confirm on the confirm card (measured in Chrome at 1280) */
const ASK_CONFIRM_BTN: Box = { x: 173, y: 590, w: 71, h: 30 };

/* ———————————————— The timeline: every moment keyed to a word or a beat ———————————————— */

// Scene 1, the title card
// the descriptor rises on "Your dental clinic" (after "visit" it had 0.7 s on screen, too short to read its seven words)
const T1 = { crown: beat(1), roots: beat(2), word: w("1-1", "Odanta"), desc: w("1-1", "Your") - LEAD, out: S[1][1] - 320 };
const TAGLINE: readonly (readonly [string, number, number])[] = [
  ["From", w("1-1", "from"), we("1-1", "from")],
  ["the", w("1-1", "the", 0), we("1-1", "the", 0)],
  ["first", w("1-1", "first"), we("1-1", "first")],
  ["call", w("1-1", "call"), we("1-1", "call")],
  ["to", w("1-1", "to"), we("1-1", "to")],
  ["the", w("1-1", "the", 1), we("1-1", "the", 1)],
  ["next", w("1-1", "next"), we("1-1", "next")],
  ["visit.", w("1-1", "visit"), we("1-1", "visit")],
];

// Scenes 2 and 3, the dashboard and today's follow-ups
const D2 = { count: [S[2][0] + 150, S[2][0] + 2450] as const, chair: w("2-1", "chair") - LEAD, visit: w("2-1", "visit") - LEAD, coll: w("2-1", "collections") - LEAD };
const D3 = {
  fu: w("3-1", "follow-up") - LEAD,
  // the Confirm and Recalls rings (and their taps) start 0.1 s before the word, in the pause before it: a tap on the first
  // sound of "recalls" split the word for one speech-to-text ear on the film's AAC track
  confirm: w("3-1", "confirmations") - 100,
  recalls: w("3-1", "recalls") - 100,
  payments: w("3-1", "unpaid"),
  // the recorded read ends on the bar 8 downbeat ("bills" is under the wipe), so the tap lands between "unpaid" and "bills":
  // her row reads "AI calling…" from 0.12 s after it until the mint block covers it
  tap: w("3-1", "unpaid") + 280,
};
/** The soft phone ring: in the clear after line 3-1's last word, as the call card appears; it ends before "Odanta" in line 4-1 */
const RING_AT = lineOf("3-1").speech[1] + 20;

// Scene 4, Odanta Voice
const V4 = {
  answers: w("4-1", "answers") - LEAD,
  makes: w("4-1", "makes") - LEAD,
  says: w("4-2", "says") - LEAD,
  books: w("4-2", "books") - LEAD,
  hands: w("4-2", "hands") - LEAD,
  pull: Math.min(S[4][1] - 1100, w("4-2", "team") + 350),
  type: [w("4-1", "answers") + 100, w("4-2", "says") - 200, w("4-2", "books") - 100, w("4-2", "hands") - 250] as const,
  doing: [w("4-2", "books") - 150, w("4-2", "hands") - 150] as const,
  tap: w("4-2", "hands") + 380,
};
/** The share of the transcript's characters that is the AI's opening (it stays typed, its two locked phrases ringed, until "books") */
const OPEN_FRAC = LIVE_CALL.lines[0].text.length / LIVE_CALL.lines.reduce((a, l) => a + l.text.length, 0);
const BOOKED_AT = lerp(V4.doing[0], V4.doing[1], 0.6);

// Scene 5, the calendar
const DRAG0 = w("5-1", "Drag") - 50;
const C5 = {
  lands: w("5-1", "lands") - LEAD,
  drag: w("5-1", "Drag") - LEAD,
  drag0: DRAG0,
  // 0.9 s from lift to drop: the toast ("Moved to 6:30 pm. Send Aysha a WhatsApp?") then reads for about a second before the cut
  len: Math.max(800, Math.min(900, S[5][1] - 260 - DRAG0)),
};
const dragK = (t: number) => span(t, C5.drag0, C5.drag0 + C5.len);

// Scenes 6 and 7, the patient: the Overview, then the Chart tab
const P6 = { alerts: w("6-1", "Alerts") - LEAD, allergy: w("6-1", "Alerts") + 150, family: w("6-1", "family"), history: w("6-1", "history") - LEAD };
const P7 = {
  teeth: w("7-1", "teeth") - LEAD,
  treat: w("7-1", "treatment") - LEAD,
  est: w("7-1", "estimate") - LEAD,
  tooth: w("7-1", "teeth") + 450,
  plan: [w("7-1", "treatment") + 100, w("7-1", "treatment") + 900] as const,
  send: Math.min(S[7][1] - 520, w("7-1", "estimate") + 420),
};

// Scene 8, the bill
// Record payment is pressed as "payments." ends, in the pause before "Balance?" (its ping stays off the S of "payments"), and the
// balance counts down until 0.25 s after the camera lands on it, so its last digits move in the close shot
const B8 = { adv: w("8-1", "advance") - LEAD, part: w("8-1", "part") - LEAD, bal: w("8-1", "Balance") - LEAD, pay: we("8-1", "payments") + 25 };
const B8_COUNT = Math.max(700, B8.bal + MOVE + 250 - B8.pay);

// Scene 9, accounts
const A9 = { exp: w("9-1", "Expenses") - LEAD, owed: w("9-1", "owed") - LEAD, profit: w("9-1", "profit") - LEAD, draw: [w("9-1", "Expenses") - 100, w("9-1", "profit") + 450] as const };

// Scene 10, stock
const K10 = { med: w("10-1", "Medicine") - LEAD, exp: w("10-1", "expiry") - LEAD, amber: w("10-1", "expiry") + 380, order: w("10-1", "expiry") + 1100 };

// Scene 11, automations
const U11 = {
  rem: w("11-1", "reminders") - LEAD,
  next: w("11-1", "next-visit") - LEAD,
  wa: w("11-1", "WhatsApp") - LEAD,
  // the AI call step is ringed on the word (the camera has held it in frame since "WhatsApp")
  ai: w("11-1", "AI"),
  log: S[11][1] - 1200,
  chips: [
    [w("11-1", "WhatsApp") - 60, 0.001],
    [w("11-1", "SMS") - 60, 0.25],
    [w("11-1", "email") - 60, 0.5],
    [w("11-1", "AI") - 60, 0.75],
    [we("11-1", "call") + 400, 0.999],
    [we("11-1", "call") + 401, 1],
  ] as const,
  flow: [w("11-1", "WhatsApp") - 100, w("11-1", "AI") + 150] as const,
};

// Scene 12, Ask Odanta (the confirm card turns to "Done" DONE_AFTER ms after the tap, so the click lands on the button, not on the done line)
const DONE_AFTER = 220;
const A12 = {
  ask: w("12-1", "Ask") - LEAD,
  ans: w("12-1", "answers") - LEAD,
  acts: w("12-1", "acts") - LEAD,
  conf: w("12-1", "confirm") - LEAD,
  type: [w("12-1", "who") - 80, w("12-1", "recall") + 220] as const,
  tap: Math.min(S[12][1] - 700, w("12-1", "confirm") + 260),
};

// Scene 13, the patient app
const P13 = {
  own: w("13-1", "own") - LEAD,
  rx: w("13-1", "prescriptions") - LEAD,
  bills: w("13-1", "bills") - LEAD,
  tap: w("13-1", "visits") - 150,
  tab1: [w("13-1", "prescriptions") - 300, w("13-1", "prescriptions") - 40] as const,
  tab2: [w("13-1", "bills") - 300, w("13-1", "bills") - 40] as const,
};

// Scene 14, the end card
// Odanta's lockup holds from the final hit (plan §8.2: about 1.6 s) while the voice says "Built for your clinic"; Marketlube's navy
// card rises on "by" and its words land as the voice says "Marketlube" (keyed to "Built", the lockup had 0.2 s on screen)
const E14 = { navy: w("14-1", "by") - 200, built: w("14-1", "by") - 140, start: w("14-2", "Start") - 160 };

/* ———————————————— The desk scenes' shots ———————————————— */

const pull = (n: number): Shot => ({ t: S[n][1] - PULL, d: PULL, to: FULL });

/** At least 0.6 s between two moves (plan §8.6): a move keyed closer than that to the one before waits for it */
const GAP = 600;
function spaced(list: readonly Shot[]): Shot[] {
  const out: Shot[] = [];
  for (const sh of list) {
    const prev = out[out.length - 1];
    const wide = typeof sh.to !== "function" && sh.to.s <= 1;
    out.push(prev && !wide && sh.t < prev.t + GAP ? { ...sh, t: prev.t + GAP } : sh);
  }
  return out;
}

const RAW_SHOTS: Readonly<Record<number, readonly Shot[]>> = {
  2: [{ t: D2.chair, to: on(pad(DB.chairs, 16), 1.8) }, { t: D2.visit, to: on(pad(DB.visits, 16), 2.0) }, { t: D2.coll, to: on(pad(DB.collected, 16), 2.1) }, pull(2)],
  // held into the wipe
  3: [{ t: D3.fu, to: on(pad(DB.followups, 4), 1.7) }],
  4: [
    { t: V4.answers, to: on(pad(VB.live, 8), 1.6) },
    { t: V4.makes, to: on(pad(VB.linedUp, 12), 1.6) },
    { t: V4.says, to: on(pad(VB.opening, 16), 2.0) },
    { t: V4.books, to: on(pad(VB.doing, 12), 1.9) },
    { t: V4.hands, to: on(pad(VB.takeOver, 24), 2.1) },
    { t: V4.pull, to: on(pad(VB.calls, 8), 1.4) },
    pull(4),
  ],
  5: [
    { t: C5.lands, to: on(CB.chair3, 1.5) },
    // follows Aysha's block down Chair 1 to 6:30 pm
    { t: C5.drag, to: (t: number) => on(pad(calendarDragBox(dragK(t)), 40), 1.8) },
    pull(5),
  ],
  6: [{ t: P6.alerts, to: on(pad(PTB.profile, 10), 1.6) }, { t: P6.history, to: on(pad(PTB.visits, 12), 1.8) }, pull(6)],
  7: [{ t: P7.teeth, to: on(pad(PTB.lowerArch, 12), 1.9) }, { t: P7.treat, to: on(pad(PTB.plan, 12), 1.8) }, { t: P7.est, to: on(pad(PTB.estimate, 12), 2.0) }, pull(7)],
  8: [{ t: B8.adv, to: on(pad(BB.advance, 24), 2.0) }, { t: B8.part, to: on(RECORD_TOP, 1.9) }, { t: B8.bal, to: on(pad(BB.balance, 12), 2.2) }, pull(8)],
  9: [{ t: A9.exp, to: on(pad(AB.expenses, 12), 1.8) }, { t: A9.owed, to: on(pad(AB.owed, 12), 1.8) }, { t: A9.profit, to: on(pad(AB.profit, 14), 1.9) }, pull(9)],
  10: [{ t: K10.med, to: on(pad(SB.table, 8), 1.4) }, { t: K10.exp, to: on(pad(SB.useFirst, 12), 1.9) }, pull(10)],
  11: [
    { t: U11.rem, to: on(RULES_TOP, 1.5) },
    { t: U11.next, to: on(pad(UB["rule-ar07"], 30), 1.6) },
    // held into the wipe: the chips ring in turn (top left) while the flow's steps light in order, down to the AI call step
    { t: U11.wa, to: on(CHANNELS_FLOW, 1.8) },
  ],
  // held into the cut to the phone (the desk scales away)
  12: [
    // x2: the input, with the first-time card's chips sitting on it (the thread is bottom-anchored until the question is sent)
    { t: A12.ask, to: on(pad(KB.input, 16), 2.0) },
    { t: A12.ans, to: on(pad(KB.lookedUp, 16), 2.0) },
    { t: A12.acts, to: on(pad(KB.confirm, 40), 1.7) },
    { t: A12.conf, to: on(pad(KB.confirm, 12), 2.2) },
  ],
};
const SHOTS: Readonly<Record<number, readonly Shot[]>> = Object.fromEntries(Object.entries(RAW_SHOTS).map(([n, list]) => [n, spaced(list)]));

/**
 * Every desk camera move, flattened for checks (the stage page puts it on window.__tourShots): its scene,
 * start, length, zoom and the subject it frames. A move whose subject follows a screen (the calendar's
 * drag) has no box.
 */
export type TourShot = { scene: number; t: number; d: number; s: number; box?: Box };
export const TOUR_SHOTS: readonly TourShot[] = Object.entries(SHOTS).flatMap(([n, list]) =>
  list.map((sh) => ({ scene: Number(n), t: sh.t, d: sh.d ?? MOVE, s: typeof sh.to === "function" ? 0 : sh.to.s, box: typeof sh.to === "function" ? undefined : sh.to.box })),
);

/* ———————————————— Each page at time t: its state, the tour's cue and its marks ———————————————— */

type View = { s?: unknown; k?: Record<string, number>; ring?: string[]; rings?: RingDef[]; cursor?: CursorPlan[]; ripples?: Ripple[] };

const tipOf = (b: Box) => center(b);

function dashView(t: number): View {
  const tap = tipOf(DB["row-bindu-action"]);
  return {
    k: { count: span(t, D2.count[0], D2.count[1]), tap: span(t, D3.tap - 160, D3.tap + 240) },
    rings: [
      { a: D2.chair + 140, b: D2.visit + 60, box: DB.chairs },
      { a: D2.visit + 140, b: D2.coll + 60, box: DB.visits },
      { a: D2.coll + 140, b: S[2][1] - PULL, box: DB.collected },
      { a: D3.confirm, b: D3.recalls + 40, box: DB["tab-confirm"], r: 999 },
      { a: D3.recalls, b: D3.payments + 40, box: DB["tab-recalls"], r: 999 },
      { a: D3.payments, b: S[3][1], box: DB["tab-payments"], r: 999 },
    ],
    cursor: [tapPlan(D3.tap, tap, S[4][0] + 100)],
    ripples: [{ at: D3.tap, ...tap }],
  };
}

function callsView(t: number): View {
  const tap = tipOf(VB.takeOver);
  const typed = track(t, [
    [V4.type[0], 0],
    [V4.type[1], OPEN_FRAC],
    [V4.type[2], OPEN_FRAC],
    [V4.type[3], 1],
  ]);
  return {
    k: {
      wave: (t - S[4][0]) / 850,
      typed,
      // the opening's two locked phrases ("AI assistant", "recorded") ring only once the camera is on them ("says"), never while it frames the lined-up calls
      lock: env(t, V4.says + 140, V4.books - 40, 200, 160),
      doing: span(t, V4.doing[0], V4.doing[1]),
      booked: span(t, BOOKED_AT, BOOKED_AT + 600),
      takeOver: span(t, V4.tap - 150, V4.tap + 450),
      list: span(t, V4.pull + 200, V4.pull + 500),
    },
    cursor: [{ ...tapPlan(V4.tap, tap, V4.pull + 120, { dx: 120, dy: 90 }) }],
    ripples: [{ at: V4.tap, ...tap }],
  };
}

function calendarView(t: number): View {
  const grab = (k: number) => {
    const b = calendarDragBox(k);
    return { x: b.x + b.w * 0.5, y: b.y + b.h * 0.6 };
  };
  const start = grab(0);
  return {
    k: { drop: span(t, C5.lands, C5.lands + 420), drag: dragK(t) },
    rings: [{ a: C5.lands + 420, b: C5.drag - 40, box: CB.haris, r: 10 }],
    cursor: [
      {
        show: [C5.drag0 - 640, S[5][1] - 120],
        at: (tt) =>
          tt < C5.drag0
            ? glide([
                { t: C5.drag0 - 580, x: start.x + 110, y: start.y + 70 },
                { t: C5.drag0 - 40, x: start.x, y: start.y },
              ])(tt)
            : grab(dragK(tt)),
        down: [[C5.drag0, C5.drag0 + 0.95 * C5.len]],
      },
    ],
  };
}

function patientView(t: number, chart: boolean): View {
  if (!chart) {
    return {
      // the visits land as the page arrives (an empty Visits card never sits in the profile shot); the family's rows land on "family", in frame
      k: { tab: 0, family: span(t, P6.family - 80, P6.family + 420), visits: span(t, S[6][0] + 150, S[6][0] + 850) },
      ring: t >= P6.allergy && t < P6.family - 40 ? ["allergy"] : t >= P6.family && t < P6.history ? ["family"] : undefined,
      rings: [{ a: P6.history + 140, b: S[6][1] - PULL, box: PTB.visits }],
    };
  }
  const tooth = tipOf(PTB["tooth-36"]);
  const send = tipOf(PTB["send-estimate"]);
  return {
    k: { tab: 1, tooth: span(t, P7.tooth - 200, P7.tooth + 200), plan: span(t, P7.plan[0], P7.plan[1]), sent: span(t, P7.send + 60, P7.send + 1060) },
    rings: [
      // the plan's ring clears its title and the payment plan line by 8 design pixels
      { a: P7.treat + 140, b: P7.est + 60, box: pad(PTB.plan, 8) },
      // held to the pull back (it used to end 130 ms after it began: a flicker), clear of the "Estimate, chosen steps" label
      { a: P7.est + 140, b: S[7][1] - PULL, box: pad(PTB.estimate, 7) },
    ],
    cursor: [tapPlan(P7.tooth, tooth, P7.tooth + 480, { dx: 70, dy: 110 }), tapPlan(P7.send, send, S[7][1] - 80, { dx: -110, dy: 110 })],
    ripples: [
      { at: P7.tooth, ...tooth },
      { at: P7.send, ...send },
    ],
  };
}

const BILL_SHEET: BillsState = { sheet: "INV-2026-1043", preview: "closed" };

function billsView(t: number): View {
  const btn = tipOf(BB.recordBtn);
  return {
    s: BILL_SHEET,
    k: {
      pay: track(t, [
        [B8.pay - 120, 0.2],
        [B8.pay - 100, 0.3],
        [B8.pay, 0.4],
        [B8.pay + B8_COUNT, 0.9],
        [B8.pay + B8_COUNT + 100, 1],
      ]),
    },
    rings: [
      // the advance's row, a little wider and shallower than its box, so the ring never cuts the "Payments" label over it
      { a: B8.adv + 140, b: B8.part + 60, box: { x: BB.advance.x - 6, y: BB.advance.y + 3, w: BB.advance.w + 12, h: BB.advance.h - 6 }, r: 10 },
      { a: B8.bal + 140, b: S[8][1] - PULL, box: BB.balance, r: 14 },
    ],
    cursor: [tapPlan(B8.pay, btn, B8.bal + 200, { dx: 70, dy: 100 })],
    ripples: [{ at: B8.pay, ...btn }],
  };
}

function accountsView(t: number): View {
  return {
    // the profit counts from the moment it comes into the frame (the move to "owed") and settles after the camera
    // lands on it ("profit"), so its last digits are still moving in the close shot; never a "₹0" held in view
    k: { draw: span(t, A9.draw[0], A9.draw[1]), profit: span(t, A9.owed - 60, A9.profit + 1100) },
    rings: [
      { a: A9.exp + 140, b: A9.owed + 60, box: AB.expenses },
      { a: A9.owed + 140, b: A9.profit + 60, box: AB.owed },
      { a: A9.profit + 140, b: S[9][1] - PULL, box: AB.profit },
    ],
  };
}

function stockView(t: number): View {
  return {
    k: { amber: span(t, K10.amber, K10.amber + 180), order: span(t, K10.order, K10.order + 600) },
    rings: [
      { a: K10.med + 300, b: K10.exp + 60, box: SB["row-composite-a2"], r: 8 },
      { a: K10.amber, b: S[10][1] - PULL, box: SB["batch-la2409"], r: 12 },
    ],
  };
}

function autoView(t: number): View {
  return {
    k: { chips: t < U11.chips[0][0] ? 0 : track(t, U11.chips), flow: span(t, U11.flow[0], U11.flow[1]), log: span(t, U11.log + 150, U11.log + 1050) },
    ring: t >= U11.next + 100 && t < U11.wa ? ["rule-ar07"] : t >= U11.ai ? ["aiStep"] : undefined,
  };
}

function askView(t: number): View {
  const btn = tipOf(ASK_CONFIRM_BTN);
  const [t0, t1] = A12.type;
  return {
    k: {
      typed: span(t, t0, t1),
      thinking: span(t, t1, t1 + 350),
      answer: span(t, t1 + 200, t1 + 700),
      confirm: span(t, A12.acts - 90, A12.acts + 410),
      // Confirm is ringed as the cursor lands and pressed on the tap; the card turns to "Done" a beat of a click later (DONE_AFTER)
      tap: span(t, A12.tap - 30, A12.tap + 2 * DONE_AFTER + 30),
    },
    rings: [{ a: A12.ans + 140, b: A12.acts + 60, box: KB.lookedUp, r: 16 }],
    cursor: [tapPlan(A12.tap, btn, A12.tap + DONE_AFTER + 180, { dx: 80, dy: 100 })],
    ripples: [{ at: A12.tap, ...btn }],
  };
}

/* ———————————————— The desk ———————————————— */

type PageKey = "dash" | "calls" | "cal" | "patient" | "chart" | "bills" | "accounts" | "stock" | "auto" | "ask";
type Page = { key: PageKey; id: ScreenId; from: number; to: number; enter: "drop" | "wipe" | "slide" };

const PAGES: readonly Page[] = [
  { key: "dash", id: "clinic-dashboard", from: S[2][0], to: S[4][0], enter: "drop" },
  { key: "calls", id: "odanta-voice", from: S[4][0], to: S[5][0], enter: "wipe" },
  { key: "cal", id: "calendar", from: S[5][0], to: S[6][0], enter: "slide" },
  { key: "patient", id: "patient-chart", from: S[6][0], to: S[7][0], enter: "slide" },
  // the Chart tab: the same page, its body sliding in on the beat like a page
  { key: "chart", id: "patient-chart", from: S[7][0], to: S[8][0], enter: "slide" },
  { key: "bills", id: "bills", from: S[8][0], to: S[9][0], enter: "slide" },
  { key: "accounts", id: "accounts", from: S[9][0], to: S[10][0], enter: "slide" },
  { key: "stock", id: "stock", from: S[10][0], to: S[11][0], enter: "slide" },
  { key: "auto", id: "automations", from: S[11][0], to: S[12][0], enter: "slide" },
  { key: "ask", id: "ask-odanta", from: S[12][0], to: S[13][0], enter: "wipe" },
];

/**
 * A page's slide on the beat (0.32 s): the new page pushes the old one out to the left, both whole (no
 * fade, so no frame ever shows two pages through each other); the rail stays put
 */
const SLIDE = 320;
/** How far a page travels: the main column's width plus the gap to the rail (design pixels) */
const PUSH = 1280 - 104;
/**
 * The rail's side of the clip (design pixels): left of it, the incoming screen's rail stays put while the
 * pages slide; right of it, each sliding page shows only its main column (never its own rail)
 */
const RAIL_CLIP = 104;

function viewOf(key: PageKey, t: number): View {
  switch (key) {
    case "dash":
      return dashView(t);
    case "calls":
      return callsView(t);
    case "cal":
      return calendarView(t);
    case "patient":
      return patientView(t, false);
    case "chart":
      return patientView(t, true);
    case "bills":
      return billsView(t);
    case "accounts":
      return accountsView(t);
    case "stock":
      return stockView(t);
    case "auto":
      return autoView(t);
    default:
      return askView(t);
  }
}

/** One screen of a page at t (the tour's uid per layer keeps its SVG ids unique) */
function screenOf(pg: Page, t: number, layer: string, wide: boolean) {
  const v = viewOf(pg.key, t);
  const cue: TourCue = { k: v.k, ring: v.ring };
  return renderScreen(pg.id, {
    uid: `odt-${pg.key}-${layer}`,
    p: 1,
    s: v.s as never,
    cue,
    label: null,
    still: true,
    overlay: wide ? null : <Marks t={t} rings={v.rings} cursor={v.cursor} ripples={v.ripples} />,
  });
}

const cw = (n: number) => `calc(100cqw * ${n.toFixed(2)} / 1280)`;

function DeskScene({ t, wide }: { t: number; wide: boolean }) {
  const i = Math.max(0, PAGES.findIndex((p) => t >= p.from && t < p.to));
  const pg = t >= S[13][0] ? PAGES[PAGES.length - 1] : PAGES[i];
  const prev = PAGES[PAGES.indexOf(pg) - 1];
  const n = Math.min(12, Math.max(2, Object.keys(S).map(Number).find((k) => t >= S[k][0] && t < S[k][1]) ?? 12));
  const cam = wide ? FULL : camAt(SHOTS[n] ?? [], t, FULL);
  const { tx, ty, s } = deskTransform(cam);

  // the drop: the frame rises into place (0.3 s); the cut to the phone: it fades (0.16 s) and scales away (0.3 s)
  const a = S[2][0];
  const b = S[13][0];
  const enter = eased(t, a, a + 300);
  const exit = eased(t, b, b + 300);
  const opacity = span(t, a, a + 150) * (1 - span(t, b, b + 160));
  const lift = (1 - enter) * 60;
  const scale = 1 - 0.08 * exit;

  const layers: ReactNode[] = [];
  const sliding = pg.enter === "slide" && prev && t < pg.from + SLIDE;
  if (sliding) {
    const e = eased(t, pg.from, pg.from + SLIDE);
    const dxOut = -PUSH * e;
    const dxIn = PUSH * (1 - e);
    layers.push(
      <div key="rail" className={tr.layer} style={{ clipPath: `inset(0 ${cw(1280 - RAIL_CLIP)} 0 0)` }}>
        {screenOf(pg, t, "rail", true)}
      </div>,
    );
    if (e < 1)
      layers.push(
        <div key="out" className={tr.layer} style={{ clipPath: `inset(0 0 0 ${cw(Math.min(1280, RAIL_CLIP - dxOut))})`, transform: `translateX(${cw(dxOut)})` }}>
          {screenOf(prev, pg.from - 1, "out", true)}
        </div>,
      );
    if (e > 0)
      layers.push(
        <div key="in" className={tr.layer} style={{ clipPath: `inset(0 0 0 ${cw(RAIL_CLIP)})`, transform: `translateX(${cw(dxIn)})` }}>
          {screenOf(pg, t, "in", wide)}
        </div>,
      );
  } else {
    layers.push(
      <div key={pg.key} className={tr.layer}>
        {screenOf(pg, t, "main", wide)}
      </div>,
    );
  }

  const def = SCREEN_DEFS[pg.id];
  return (
    <div className={tr.deskWrap} style={{ opacity, transform: `translateY(${lift.toFixed(2)}px) scale(${scale.toFixed(4)})` }}>
      <div className={tr.desk} style={{ transform: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${s.toFixed(4)})` }}>
        <DesktopFrame title={def.bar} route={def.route}>
          {layers}
        </DesktopFrame>
      </div>
    </div>
  );
}

/* ———————————————— The phone scene ———————————————— */

/** The phone: 290 px wide (0.7005 of its 414-unit frame), its screen 12 units in; at rest the screen's middle sits at PFOCUS */
const PK = 290 / 414;
const PHONE = { x: 822, y: 30 };
const PREST: Cam = { s: 1, x: 195, y: 422 };
const PFOCUS = { x: PHONE.x + PK * (12 + PREST.x), y: PHONE.y + PK * (12 + PREST.y) };
const PB = PATIENT_APP_BOXES;
const PHONE_SHOTS: readonly Shot[] = spaced([
  { t: P13.own, to: { s: 1.4, ...center(PB.nextVisit) } },
  { t: P13.rx, to: { s: 1.6, ...center(PB.prescription) } },
  { t: P13.bills, to: { s: 1.5, ...center(PB.bill) } },
]);
/** The big words on the left, in step with the voice (they stack): "their own app" first, so the left of the stage never waits empty for "visits" */
const PHONE_LINES: readonly { a: number; text: string }[] = [
  { a: w("13-1", "own") - 120, text: "Their own app." },
  { a: w("13-1", "visits") - 120, text: "Their visits." },
  { a: w("13-1", "prescriptions") - 120, text: "Their prescriptions." },
  { a: w("13-1", "bills") - 120, text: "Their bills." },
];

function Kinetic({ t, a, text, className, dim }: { t: number; a: number; text: string; className: string; dim?: number }) {
  if (t < a) return null;
  return (
    <p className={className} style={dim ? { opacity: Math.round((1 - 0.45 * dim) * 1000) / 1000 } : undefined}>
      {text.split(" ").map((word, n) => {
        const p = eased(t, a + n * 60, a + 420 + n * 60);
        // the word fades in only once it is half risen into its own line (no sliver of its top shows first)
        const o = span(p, 0.45, 0.85);
        return (
          <Fragment key={n}>
            {n > 0 && " "}
            <span className={tr.kWord}>
              <span style={{ transform: `translateY(${((1 - p) * 108).toFixed(1)}%)`, opacity: Math.round(o * 1000) / 1000 }}>{word}</span>
            </span>
          </Fragment>
        );
      })}
    </p>
  );
}

function PhoneScene({ t }: { t: number }) {
  const a = S[13][0];
  // the phone comes in once the desk has faded (160 ms): the two light screens never show through each other
  const enter = eased(t, a + 110, a + 490);
  const cam = camAt(PHONE_SHOTS, t, PREST);
  const tx = PFOCUS.x - PHONE.x - cam.s * PK * (12 + cam.x);
  const ty = PFOCUS.y - PHONE.y - cam.s * PK * (12 + cam.y);
  const confirm = center(PB.confirm);
  const tab = t < P13.tab1[0] ? 0 : t < P13.tab2[0] ? eased(t, P13.tab1[0], P13.tab1[1]) : 1 + eased(t, P13.tab2[0], P13.tab2[1]);
  const cue: TourCue = { k: { tab, tap: span(t, P13.tap - 100, P13.tap + 100) }, ring: t >= w("13-1", "bills") + 200 ? ["pay"] : undefined };
  const marks = <Marks t={t} cursor={[tapPlan(P13.tap, confirm, P13.tap + 420, { dx: 70, dy: 110 })]} ripples={[{ at: P13.tap, ...confirm }]} />;
  const screen = renderScreen("patient-app", { uid: "odt-phone", p: 1, cue, label: null, still: true, overlay: marks });
  const lines = PHONE_LINES.filter((l) => t >= l.a);
  return (
    <div className={tr.phoneScene} style={{ opacity: span(t, a + 150, a + 330) }}>
      <div className={tr.phoneText}>
        {PHONE_LINES.map((l, i) => (
          <Kinetic key={l.text} t={t} a={l.a} text={l.text} className={tr.big} dim={i < lines.length - 1 ? span(t, PHONE_LINES[i + 1].a, PHONE_LINES[i + 1].a + 300) : 0} />
        ))}
      </div>
      <div
        className={tr.phone}
        style={{
          left: PHONE.x,
          top: PHONE.y,
          width: 414 * PK,
          transform: `translate(${tx.toFixed(2)}px, ${(ty + (1 - enter) * 70).toFixed(2)}px) scale(${(cam.s * (0.94 + 0.06 * enter)).toFixed(4)})`,
        }}
      >
        <PhoneFrame>{screen}</PhoneFrame>
      </div>
    </div>
  );
}

/* ———————————————— Title and end cards ———————————————— */

function TitleCard({ t }: { t: number }) {
  const b = S[1][1];
  const crown = easeOutCubic(span(t, T1.crown - 300, T1.crown));
  const roots = easeOutCubic(span(t, T1.roots - 300, T1.roots));
  const word = eased(t, T1.word - 100, T1.word + 360);
  // the tagline types in step with the voice: each word's letters over its own spoken length
  // (a word finishes before the next one starts, so no word ever shows half typed beside the next)
  let typed = "";
  TAGLINE.forEach(([text, a, e], i) => {
    const next = TAGLINE[i + 1]?.[1] ?? Infinity;
    const end = Math.max(a + 40, Math.min(next - 50, a + Math.min(280, Math.max(120, e - a))));
    const k = span(t, a - 30, end);
    if (k <= 0) return;
    const shown = text.slice(0, Math.max(1, Math.round(text.length * k)));
    typed += (i > 0 ? " " : "") + shown;
  });
  const full = TAGLINE.map((x) => x[0]).join(" ");
  const desc = eased(t, T1.desc, T1.desc + 380);
  const push = 1 + 0.03 * span(t, 1500, T1.out);
  const out = eased(t, T1.out, b - 20);
  const vars = {
    "--crown-y": `${(-14 * (1 - crown)).toFixed(2)}px`,
    "--crown-o": crown.toFixed(3),
    "--roots-y": `${(14 * (1 - roots)).toFixed(2)}px`,
    "--roots-o": roots.toFixed(3),
    "--word-x": `${(-12 * (1 - word)).toFixed(2)}px`,
    "--word-o": word.toFixed(3),
  } as CSSProperties;
  return (
    <div className={tr.card} style={{ opacity: 1 - out, transform: `scale(${(push * (1 + 0.12 * out)).toFixed(4)})` }}>
      <div style={vars}>
        <OdantaLockup height={96} tone="dark" decorative className={tr.lockup} />
      </div>
      <p className={tr.tagline}>
        <span className={tr.taglineGhost}>{full}</span>
        <span className={tr.taglineShown}>{typed}</span>
      </p>
      <p className={tr.descriptor} style={{ opacity: desc, transform: `translateY(${((1 - desc) * 10).toFixed(1)}px)` }}>
        Dental clinic software, built for your clinic
      </p>
    </div>
  );
}

function EndCard({ t }: { t: number }) {
  const a = HIT;
  const land = eased(t, a, a + 420);
  const navy = eased(t, E14.navy, E14.navy + 350);
  const cta = eased(t, E14.start, E14.start + 420);
  return (
    <>
      <div className={tr.card} style={{ opacity: span(t, a, a + 120), transform: `scale(${(1.06 - 0.06 * land).toFixed(4)})` }}>
        <OdantaLockup height={84} tone="dark" decorative className={tr.lockup} />
        <p className={tr.endTag}>From the first call to the next visit.</p>
      </div>
      {navy > 0 && (
        <div className={tr.navy} style={{ transform: `translateY(${((1 - navy) * 100).toFixed(2)}%)` }}>
          <div className={tr.endCard}>
            <Kinetic t={t} a={E14.built} text="Built for your clinic, by Marketlube" className={tr.endBig} />
            <p className={tr.endCta} style={{ opacity: cta, transform: `translateY(${((1 - cta) * 12).toFixed(1)}px) scale(${(0.96 + 0.04 * cta).toFixed(4)})` }}>
              Start your project today
            </p>
            <p className={tr.endUrl} style={{ opacity: cta }}>
              marketlube.in
            </p>
          </div>
        </div>
      )}
    </>
  );
}

/* ———————————————— Labels, the wipes and the "Sample data" pills ———————————————— */

const LABELS: readonly { n: number; text: string }[] = [
  { n: 2, text: "Clinic dashboard" },
  { n: 3, text: "Today's follow-ups" },
  { n: 4, text: "Odanta Voice · AI receptionist" },
  { n: 5, text: "Calendar" },
  { n: 6, text: "Patients" },
  { n: 7, text: "Chart and plan" },
  { n: 8, text: "Bills" },
  { n: 9, text: "Accounts" },
  { n: 10, text: "Stock" },
  { n: 11, text: "Automations" },
  { n: 12, text: "Ask Odanta · AI assistant" },
  { n: 13, text: "Patient app" },
];
/** The scenes that open with a block wipe (their labels slide in as the block clears) */
const WIPES: Readonly<Record<number, string>> = { 4: "#A1E79F", 12: "#9BA0FC" };
const WIPE = 350;

/** A scene's label, bottom left: a mint block that wipes in on the scene's first beat (0.25 s), the words rising into it */
function Label({ t, n, text }: { t: number; n: number; text: string }) {
  const a = S[n][0] + (WIPES[n] ? WIPE / 2 : 0);
  const b = n === 13 ? HIT : S[n][1];
  if (t < a || t >= b) return null;
  const i = eased(t, a, a + 250);
  const o = n === 13 ? 0 : easeInOutCubic(span(t, b - 150, b));
  return (
    <div className={tr.label} style={{ clipPath: `inset(-4px ${((1 - i) * 100).toFixed(2)}% -4px ${(o * 100).toFixed(2)}%)` }}>
      {text.split(" ").map((word, k) => {
        const p = eased(t, a + 60 + k * 45, a + 330 + k * 45);
        return (
          <span key={k} className={tr.labelWord}>
            <span style={{ transform: `translateY(${((1 - p) * 105).toFixed(1)}%)` }}>{word}</span>
          </span>
        );
      })}
    </div>
  );
}

/** The block wipe into an AI moment: in from the left (accelerating), full on the downbeat, out to the right */
function Wipe({ t }: { t: number }) {
  for (const [n, color] of Object.entries(WIPES)) {
    const at = S[Number(n)][0];
    if (t < at - WIPE / 2 || t > at + WIPE / 2) continue;
    const x = t < at ? -100 * (1 - Math.pow(span(t, at - WIPE / 2, at), 2)) : 100 * easeOutCubic(span(t, at, at + WIPE / 2));
    return <div className={tr.wipe} style={{ background: color, transform: `translateX(${x.toFixed(2)}%)` }} aria-hidden />;
  }
  return null;
}

/**
 * "Sample data" in every frame of the film, the title card and the end cards too, as SafarDesk's film keeps it (the
 * call's own "Sample call" tag sits beside its transcript, in the screen)
 */
function Pills() {
  return (
    <div className={tr.pills}>
      <span className={tr.pill}>
        <i className={tr.pillDot} aria-hidden />
        Sample data
      </span>
    </div>
  );
}

/* ———————————————— The sound-effect moments ———————————————— */

export type TourEvent = { t: number; sfx: string; db?: number; why: string };

/** Brand words: no effect starts on them (plan §8.9) */
const BRAND: readonly (readonly [number, number])[] = LINES.flatMap((l) => l.words.filter((x) => x[0] === "Odanta" || x[0] === "Marketlube").map((x) => [x[1], x[2]] as const));
/** Every word's end (no ticks on the ends of words) */
const WORD_ENDS: readonly number[] = LINES.flatMap((l) => l.words.map((x) => x[2]));

/** Count ticks for a count from `a` over `len` ms, at the given shares of it (eased counts move most at the start), alternating */
function ticks(a: number, len: number, why: string, at: readonly number[] = [0.04, 0.12, 0.24, 0.42], db?: number): TourEvent[] {
  return at.map((x, i) => ({ t: Math.round(a + x * len), sfx: i % 2 ? "count_tick_2" : "count_tick_1", ...(db === undefined ? {} : { db }), why }));
}

function buildEvents(): TourEvent[] {
  const ev: TourEvent[] = [];
  const add = (t: number, sfx: string, why: string, db?: number) => ev.push({ t: Math.round(t), sfx, why, ...(db === undefined ? {} : { db }) });
  // 1 title card
  add(T1.crown, "tap_soft_low", "the crown lands");
  add(T1.roots, "tap_soft_mid", "the roots land");
  // 2 dashboard (the drop)
  add(D2.chair + 40, "zoom_in_1", "the first push in: chairs now");
  // three ticks, spread so no second holds more than three sounds with the push in
  ev.push(...ticks(D2.count[0], D2.count[1] - D2.count[0], "34 visits and ₹48,350 count up", [0.04, 0.3, 0.55]));
  // 3 follow-ups
  add(D3.confirm, "tap_soft_mid", "ring: Confirm 12");
  add(D3.recalls, "tap_soft_high", "ring: Recalls 18");
  add(D3.payments, "tap_soft_mid", "ring: Payments 7");
  add(D3.tap, "toggle_on", "Let AI call now: AI calling…");
  // 4 Odanta Voice
  add(RING_AT, "phone_ring_soft", "the call comes in as Odanta Voice's call card appears (after line 3-1, ending before 'Odanta')");
  for (const [a, b] of [
    [V4.type[0], V4.type[1]],
    [V4.type[2], V4.type[3]],
  ] as const)
    for (let x = a + 60; x < b; x += 400) add(x, "count_tick_2", "the transcript types", -12);
  add(BOOKED_AT, "success_ping_1", "Booked: 4:30 pm, Chair 3, Dr. Joel");
  add(V4.tap, "tap_soft_high", "Take over the call");
  add(V4.pull + 40, "zoom_out_1", "pull back to today's calls: Aysha's hand-over");
  // 5 calendar
  add(C5.lands + 400, "tap_soft_low", "Haris's block lands in Chair 3");
  add(C5.drag0 + 20, "drag_lift", "Aysha's visit lifts");
  add(C5.drag0 + 0.92 * C5.len, "drag_drop", "dropped at 6:30 pm");
  add(C5.drag0 + 0.96 * C5.len + 40, "success_ping_2", "Moved to 6:30 pm");
  // 6 patients
  add(P6.alerts + 40, "zoom_in_2", "the patient's profile");
  add(P6.allergy, "tap_soft_mid", "ring: allergy, penicillin");
  // 7 chart and plan
  add(P7.tooth, "tap_soft_high", "tooth 36 tapped");
  for (let i = 1; i <= 3; i++) add(P7.plan[0] + (i / 3) * (P7.plan[1] - P7.plan[0]) - 20, i % 2 ? "count_tick_1" : "count_tick_2", "a plan step ticks");
  add(P7.send + 60, "send_pop", "Estimate sent on WhatsApp");
  // 8 bills
  add(B8.pay + 40, "success_ping_2", "₹6,000 by card recorded");
  ev.push(...ticks(B8.pay + 40, B8_COUNT, "the balance counts down to ₹7,500", [0.12, 0.3, 0.5]));
  // 9 accounts
  add(A9.exp + 40, "zoom_in_1", "September's expenses");
  ev.push(...ticks(A9.owed - 60, A9.profit + 1160 - A9.owed, "the profit counts up as it comes into view", [0.04, 0.14, 0.28]));
  // 10 stock
  add(K10.amber, "tap_soft_mid", "batch LA2409 turns amber: 25 days left");
  // 11 automations
  add(U11.next + 160, "toggle_on", "the Next visit date rule, switched on");
  add(U11.chips[0][0] + 60, "tap_soft_low", "ring: WhatsApp");
  add(U11.chips[1][0] + 60, "tap_soft_mid", "ring: SMS");
  add(U11.chips[2][0] + 60, "tap_soft_high", "ring: Email");
  // 12 Ask Odanta
  {
    const q = ASK.recalls.q;
    const [t0, t1] = A12.type;
    let at = 0;
    for (const word of q.split(" ")) {
      add(t0 + (at / q.length) * (t1 - t0), "count_tick_2", `typed "${word}"`, -2);
      at += word.length + 1;
    }
  }
  add(A12.tap, "tap_soft_high", "Confirm");
  add(A12.tap + DONE_AFTER, "success_ping_1", "Done. 6 calls lined up for tomorrow, 10:00 am.");
  // 13 patient app
  add(P13.tap, "tap_soft_low", "Confirm the next visit");
  add(P13.tab1[1], "tap_soft_mid", "Records: the prescription");
  add(P13.tab2[1], "tap_soft_high", "Bills: the balance");
  // 14 end card
  add(HIT, "endcard_hit", "the end card lands on the final hit");

  // nothing on "Odanta" or "Marketlube"; no ticks on the ends of words
  const out: TourEvent[] = [];
  for (const e of ev) {
    const tick = e.sfx.startsWith("count_tick");
    const brand = BRAND.find(([a, b]) => e.t >= a - 40 && e.t <= b + 20);
    if (brand) {
      if (tick) continue;
      e.t = Math.round(brand[1] + 40);
    }
    if (tick && WORD_ENDS.some((x) => Math.abs(e.t - x) < 50)) continue;
    out.push(e);
  }
  return out.sort((a, b) => a.t - b.t);
}

/** Every sound effect's moment, in film time (ms) */
export const TOUR_EVENTS: TourEvent[] = buildEvents();

/* ———————————————— The stage ———————————————— */

export function DentalTour({ t, className, wide = false }: { t: number; className?: string; /** the poster: the camera reset to wide and no label */ wide?: boolean }) {
  const time = Math.max(0, Math.min(TOUR_DURATION, t));
  const within = (a: number, b: number) => time >= a && time <= b;
  const label = wide ? undefined : LABELS.find((l) => time >= S[l.n][0] && time < (l.n === 13 ? HIT : S[l.n][1]));

  return (
    <div
      className={[tr.stage, fontClass, className].filter(Boolean).join(" ")}
      role="img"
      aria-label="Odanta product tour with sample data: the clinic dashboard and today's follow-ups, the AI receptionist on a sample call, the calendar, a patient's chart and plan, the bill, accounts, stock, automations, the AI assistant and the patient app."
    >
      {within(0, S[1][1]) && <TitleCard t={time} />}
      {within(S[2][0], S[13][0] + 320) && <DeskScene t={time} wide={wide} />}
      {within(S[13][0], HIT - 1) && <PhoneScene t={time} />}
      {within(HIT, TOUR_DURATION) && <EndCard t={time} />}
      {label && <Label t={time} n={label.n} text={label.text} />}
      <Wipe t={time} />
      <Pills />
    </div>
  );
}

/** Progress helpers the stage page may show (the current scene) */
export function sceneAt(t: number): number {
  for (const [k, [a, b]] of Object.entries(S)) if (t >= a && t < b) return Number(k);
  return 14;
}
