/**
 * TransportTour: SafarDesk's narrated product tour, 58 seconds on a 1280 x 720 stage.
 *
 * Deterministic: it draws the state at time `t` (ms) and keeps no clock of
 * its own, so a recorder can step it frame by frame (src/app/dev/proposal-
 * tour, window.__tourSeek). Nothing in it animates by itself: every
 * movement, count and fade below is a function of `t`.
 *
 * Timing (tour-timeline.ts): one scene per voice line group, every cut on a
 * beat of the music bed (the drop is the dashboard, the final hit the end
 * card), and every move keyed to the words of the voice-over: the camera
 * pushes in to what the voice names (a fast ease-out, a short hold with a
 * slow drift, then on to the next thing or back out at the cut), a ring
 * marks the subject, and the screen's own small moves land on the words
 * (counts, the fee chart, the search typed in, the driver's stops, the Due
 * fee turning Paid, the fuel bars, payroll approved, profit by route). A
 * short label names each feature, bottom left; "Sample data" stays top
 * right. The bottom right and the bottom middle stay clear for the film
 * player's controls and captions. TOUR_EVENTS lists the moments the sound
 * effects land on (the film's mix reads them from the stage).
 */
import { Fragment, type CSSProperties } from "react";
import { DRIVER_DAY, FEES_OCT, FEE_ROLL, type StopState } from "./data";
import { clamp01, span } from "./format";
import { DesktopFrame, PhoneFrame } from "./frames";
import { AppShell, Mark, type NavKey } from "./kit";
import { DashboardPage, SearchPage, VehiclesPage } from "./office-a";
import { FeesPage, PayrollPage, ReportsPage } from "./office-b";
import { DriverDayScreen } from "./phone";
import { BEAT, HIT, SCENES, TOTAL, W } from "./tour-timeline";
import tr from "./tour.module.css";

export const TOUR_DURATION = TOTAL;
export const TOUR_SIZE = { w: 1280, h: 720 };

/* ———————————————— Easing and time ———————————————— */

/** CSS cubic-bezier(x1, y1, x2, y2) as a function of progress */
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;
  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;
  const sx = (u: number) => ((ax * u + bx) * u + cx) * u;
  const sy = (u: number) => ((ay * u + by) * u + cy) * u;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let u = x;
    for (let i = 0; i < 28; i++) {
      const v = sx(u);
      if (Math.abs(v - x) < 1e-7) break;
      if (v < x) lo = u;
      else hi = u;
      u = (lo + hi) / 2;
    }
    return sy(u);
  };
}

/** Every move in the tour: a fast start that settles (cubic-bezier(0.22, 1, 0.36, 1)) */
const ease = bezier(0.22, 1, 0.36, 1);
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
/** 0 → 1 → 0: in over `fi` ms from a, out over `fo` ms before b */
const env = (t: number, a: number, b: number, fi = 180, fo = 180) => Math.min(span(t, a, a + fi), 1 - span(t, b - fo, b));
const eased = (t: number, a: number, b: number) => ease(span(t, a, b));

/* ———————————————— Scenes and words ———————————————— */

const S = SCENES;
/** A word's start in the film (the voice line's id and the word) */
const w = (id: string, word: string, nth = 0) => W(id, word, nth);

/** The camera's pull-back at a cut: it starts just before the beat and settles just after it */
const PULL = 300;
const MOVE = 520;

/* ———————————————— The desktop camera ———————————————— */

type Box = { x: number; y: number; w: number; h: number };
/** Zoom `s`, and the app point (design pixels) set on the stage's focus point */
type Cam = { s: number; x: number; y: number };
type Shot = { t: number; d?: number; to: Cam; ring?: Box | Box[]; r?: number; sfx?: boolean };

/** The desk frame: 1000 px wide at (140, 24); the app is 1280 x 760 under a 40 px browser bar */
const DK = 1000 / 1280;
const DESK = { x: 140, y: 24, w: 1000, h: 625 };
/** Where the camera puts its subject: the middle of the stage's clear area (56 to 650 px down) */
const FOCUS = { x: 640, y: 353 };
const FULL: Cam = { s: 1, x: (FOCUS.x - DESK.x) / DK, y: (FOCUS.y - DESK.y) / DK - 40 };

const on = (b: Box, s: number): Cam => ({ s, x: b.x + b.w / 2, y: b.y + b.h / 2 });
const pad = (b: Box, p = 8): Box => ({ x: b.x - p, y: b.y - p, w: b.w + 2 * p, h: b.h + 2 * p });

/** A slow push while the camera holds (2% a second, at most 4%) */
function drift(c: Cam, dt: number): Cam {
  if (c.s <= 1.01 || !(dt > 0)) return c;
  return { ...c, s: c.s * (1 + 0.02 * Math.min(dt, 2000) / 1000) };
}

function mixCam(a: Cam, b: Cam, x: number): Cam {
  return { s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), x)), x: lerp(a.x, b.x, x), y: lerp(a.y, b.y, x) };
}

/** The camera at `t`: eased moves between shots, a drift in between */
function camAt(shots: Shot[], t: number, start: Cam = FULL): Cam {
  let cur = start;
  let end = -Infinity;
  for (const sh of shots) {
    const d = sh.d ?? MOVE;
    if (t < sh.t) return drift(cur, t - end);
    const from = drift(cur, sh.t - end);
    if (t < sh.t + d) return mixCam(from, sh.to, ease((t - sh.t) / d));
    cur = sh.to;
    end = sh.t + d;
  }
  return drift(cur, t - end);
}

/** The desk frame's translate for a camera: the subject on the focus point, the frame never short of the stage's edges */
function deskTransform(c: Cam) {
  const fw = DESK.w * c.s;
  const fh = DESK.h * c.s;
  let tx = FOCUS.x - DESK.x - c.s * DK * c.x;
  let ty = FOCUS.y - DESK.y - c.s * DK * (40 + c.y);
  const lx = Math.min(0, TOUR_SIZE.w - fw) - DESK.x;
  const hx = Math.max(0, TOUR_SIZE.w - fw) - DESK.x;
  const ly = Math.min(0, TOUR_SIZE.h - fh) - DESK.y;
  const hy = Math.max(0, TOUR_SIZE.h - fh) - DESK.y;
  tx = Math.max(lx, Math.min(hx, tx));
  ty = Math.max(ly, Math.min(hy, ty));
  return { tx, ty, s: c.s };
}

/** The rings of a scene's shots: each fades in as its move lands and out as the next move starts */
function ringsAt(shots: Shot[], t: number): { box: Box; o: number; r: number }[] {
  const out: { box: Box; o: number; r: number }[] = [];
  shots.forEach((sh, i) => {
    if (!sh.ring) return;
    const a = sh.t + 140;
    const b = i + 1 < shots.length ? shots[i + 1].t + 60 : Infinity;
    const o = env(t, a, b, 220, 160);
    if (o <= 0) return;
    for (const box of Array.isArray(sh.ring) ? sh.ring : [sh.ring]) out.push({ box, o, r: sh.r ?? 22 });
  });
  return out;
}

/* ———————————————— Where things are (app pixels, measured from the rendered screens) ———————————————— */

const B = {
  // dashboard
  kpi12: { x: 260, y: 137, w: 476, h: 128 },
  kpiFuel: { x: 1011, y: 137, w: 241, h: 128 },
  feesCard: { x: 260, y: 283, w: 658, h: 286 },
  donutCard: { x: 934, y: 283, w: 318, h: 210 },
  // search
  searchArea: { x: 283, y: 150, w: 945, h: 108 },
  searchBox: { x: 283, y: 157, w: 945, h: 52 },
  results: { x: 283, y: 330, w: 945, h: 320 },
  row1: { x: 283, y: 397, w: 945, h: 42 },
  // the record sheet
  recTop: { x: 902, y: 142, w: 356, h: 294 },
  recHead: { x: 902, y: 142, w: 356, h: 120 },
  recTiles: { x: 902, y: 272, w: 356, h: 164 },
  recRoute: { x: 902, y: 272, w: 173, h: 77 },
  recTimes: { x: 902, y: 359, w: 356, h: 77 },
  recCal: { x: 902, y: 446, w: 356, h: 147 },
  recFees: { x: 902, y: 539, w: 356, h: 185 }, // scrolled up by REC_SCROLL
  // fees
  tiles: { x: 260, y: 137, w: 992, h: 104 },
  feeRows: { x: 283, y: 326, w: 613, h: 226 },
  octPill: { x: 637, y: 377, w: 46, h: 24 },
  dueCard: { x: 936, y: 259, w: 316, h: 340 },
  dueList: { x: 959, y: 331, w: 269, h: 260 },
  printBtn: { x: 959, y: 655, w: 269, h: 38 },
  dueFoot: { x: 950, y: 600, w: 290, h: 124 },
  // vehicles
  fleet: { x: 283, y: 204, w: 613, h: 416 },
  service: { x: 566, y: 204, w: 331, h: 416 },
  fuelCard: { x: 936, y: 137, w: 316, h: 288 },
  costCard: { x: 936, y: 441, w: 316, h: 294 },
  // payroll
  roleCard: { x: 936, y: 259, w: 316, h: 330 },
  roleRows: [
    { x: 951, y: 378, w: 285, h: 64 },
    { x: 951, y: 443, w: 285, h: 64 },
    { x: 951, y: 508, w: 285, h: 64 },
  ],
  payHead: { x: 640, y: 72, w: 620, h: 56 },
  approve: { x: 1094, y: 81, w: 158, h: 38 },
  octChip: { x: 860, y: 81, w: 100, h: 38 },
  // reports
  tiles3: { x: 260, y: 137, w: 992, h: 101 },
  tileIncome: { x: 260, y: 137, w: 320, h: 101 },
  tileCosts: { x: 596, y: 137, w: 320, h: 101 },
  profitCard: { x: 260, y: 256, w: 660, h: 322 },
} as const;

const REC_SCROLL = 64;

/* ———————————————— The timeline ———————————————— */

// Scene 2, the dashboard (the drop)
const D = {
  push: w("2-1", "See") - 60,
  kpi: w("2-1", "students") - 120,
  buses: w("2-1", "buses") - 60,
  att: w("2-1", "attendance") - 120,
  fees: w("2-1", "fees") - 120,
  fuel: w("2-1", "fuel") - 120,
};
const DASH_SHOTS: Shot[] = [
  { t: D.push, d: 1500, to: { ...FULL, s: 1.05 } },
  { t: D.kpi, to: on(pad(B.kpi12, 18), 1.9), ring: pad(B.kpi12, 4), sfx: true },
  { t: D.att, to: on(pad(B.donutCard, 16), 2.0), ring: pad(B.donutCard, 4), sfx: true },
  { t: D.fees, to: on(pad(B.feesCard, 14), 1.6), ring: pad(B.feesCard, 4), sfx: true },
  { t: D.fuel, to: on(pad(B.kpiFuel, 18), 2.1), ring: pad(B.kpiFuel, 4), sfx: true },
  { t: S[2][1] - PULL, d: 420, to: FULL, sfx: true },
];

// Scene 3, student search
const Q = {
  zoom: w("3-1", "Need") - 100,
  caret: w("3-1", "Search") - 40,
  type: w("3-1", "area") - 140,
  rows: w("3-1", "area") + 400,
  table: w("3-1", "route") - 140,
  tap: S[3][1] - 60,
};
const QUERY = "Salmiya";
const KEY = 95;
const SEARCH_SHOTS: Shot[] = [
  { t: Q.zoom, to: on(pad(B.searchArea, 14), 1.45), ring: pad(B.searchBox, 4), r: 18, sfx: true },
  { t: Q.table, to: on(pad(B.results, 10), 1.45), ring: pad(B.row1, 2), r: 10, sfx: true },
];

// Scene 4, the student's record (in the side sheet, over the search)
const R = {
  open: S[4][0],
  zoom: S[4][0] + 40,
  route: w("4-1", "route") - 120,
  times: w("4-1", "pickup") - 80,
  att: w("4-1", "attendance") - 120,
  fees: w("4-1", "fees") - 120,
  months: w("4-1", "month") - 60,
};
const RECORD_SHOTS: Shot[] = [
  { t: R.zoom, d: 600, to: on(pad(B.recTop, 14), 2.0), ring: pad(B.recHead, 4), r: 18, sfx: true },
  { t: R.route, to: on(pad(B.recTiles, 14), 2.1), ring: pad(B.recRoute, 3), r: 14 },
  { t: R.times, d: 300, to: on(pad(B.recTiles, 14), 2.12), ring: pad(B.recTimes, 3), r: 14 },
  { t: R.att, to: on(pad(B.recCal, 14), 2.1), ring: pad(B.recCal, 3), r: 18, sfx: true },
  { t: R.fees, to: on(pad(B.recFees, 12), 1.9), ring: pad(B.recFees, 3), r: 18, sfx: true },
  { t: S[4][1] - PULL, d: 420, to: FULL, sfx: true },
];

// Scene 5, the driver's phone
const P = {
  enter: S[5][0],
  every: w("5-1", "every") - 120,
  tick: [w("5-1", "every") + 80, w("5-1", "stop") + 60, w("5-1", "order") + 40],
  scroll: [w("5-1", "order") + 380, w("5-1", "order") + 830] as const,
  one: w("5-2", "One") - 120,
  picked: w("5-2", "picked"),
  absent: w("5-2", "absent"),
  office: w("5-2", "office") - 200,
  away: w("5-2", "right"),
};
// The phone: 311 px wide (0.7512 of its 414-unit frame), its screen 12 units in; at rest the screen's middle sits at (955, 360)
const PK = 311 / 414;
const PHONE = { x: 800, y: 34 };
const PFOCUS = { x: 955.5, y: 360 };
const PREST: Cam = { s: 1, x: 195, y: 422 };
const PHONE_SHOTS: Shot[] = [
  { t: P.every, to: { s: 1.42, x: 195, y: 370 }, sfx: true },
  { t: P.one, to: { s: 2.0, x: 195, y: 400 }, sfx: true },
  { t: P.office, d: 480, to: PREST, sfx: true },
];
/** The driver's list scrolls up by two stops once the first three are done */
const SCROLL_BY = 220;
/** Stops ticked off as the voice says "every stop in order", then the two taps */
const AUTO: { stop: number; idx: number; t: number }[] = [
  { stop: 0, idx: 0, t: P.tick[0] },
  { stop: 1, idx: 0, t: P.tick[1] },
  { stop: 1, idx: 1, t: P.tick[1] + 90 },
  { stop: 2, idx: 0, t: P.tick[2] },
];
const TAPS: { stop: number; idx: number; to: StopState; t: number; x: number; y: number }[] = [
  { stop: 3, idx: 0, to: "in", t: P.picked, x: 158, y: 586 - SCROLL_BY },
  { stop: 4, idx: 0, to: "absent", t: P.absent, x: 161, y: 678 - SCROLL_BY },
];

// Scene 6, fees
const F = {
  tiles: w("6-1", "Fees") - 100,
  rows: w("6-1", "who's") - 120,
  paid: w("6-1", "paid") - 40,
  owes: w("6-1", "who") - 120,
  print: w("6-1", "print") - 120,
  tap: w("6-1", "reminders") - 40,
};
const FEES_SHOTS: Shot[] = [
  { t: F.tiles, to: on(pad(B.tiles, 12), 1.45), ring: pad(B.tiles, 4), sfx: true },
  { t: F.rows, to: on(pad(B.feeRows, 10), 2.0), ring: pad(B.octPill, 5), r: 999, sfx: true },
  { t: F.owes, to: on(pad(B.dueCard, 12), 1.8), ring: pad(B.dueList, 4), r: 16, sfx: true },
  { t: F.print, d: 460, to: on(B.dueFoot, 2.2), ring: pad(B.printBtn, 4), r: 14 },
  { t: S[6][1] - PULL, d: 420, to: FULL, sfx: true },
];

// Scene 7, vehicles and fuel
const V = {
  fleet: w("7-1", "Track") - 100,
  service: w("7-1", "service") - 120,
  fuel: w("7-1", "fuel") - 120,
  costs: w("7-1", "costs") - 120,
};
const VEH_SHOTS: Shot[] = [
  { t: V.fleet, to: on(pad(B.fleet, 10), 1.45), ring: pad(B.fleet, 2), r: 14, sfx: true },
  { t: V.service, to: on(pad(B.service, 10), 1.75), ring: pad(B.service, 2), r: 14 },
  { t: V.fuel, to: on(pad(B.fuelCard, 14), 1.9), ring: pad(B.fuelCard, 4), sfx: true },
  { t: V.costs, to: on(pad(B.costCard, 14), 1.9), ring: pad(B.costCard, 4), sfx: true },
  { t: S[7][1] - PULL, d: 420, to: FULL, sfx: true },
];

// Scene 8, payroll
const Y = {
  tiles: w("8-1", "Payroll") - 100,
  roles: w("8-1", "drivers") - 120,
  role: [w("8-1", "drivers") - 60, w("8-1", "bus") - 60, w("8-1", "office") - 60] as const,
  head: w("8-1", "ready") - 120,
  tap: w("8-1", "approve") + 20,
};
const PAY_SHOTS: Shot[] = [
  { t: Y.tiles, to: on(pad(B.tiles, 12), 1.45), ring: pad(B.tiles, 4), sfx: true },
  { t: Y.roles, to: on(pad(B.roleCard, 14), 1.8), ring: pad(B.roleRows[0], 2), r: 14, sfx: true },
  { t: Y.role[1], d: 260, to: on(pad(B.roleCard, 14), 1.82), ring: pad(B.roleRows[1], 2), r: 14 },
  { t: Y.role[2], d: 260, to: on(pad(B.roleCard, 14), 1.84), ring: pad(B.roleRows[2], 2), r: 14 },
  { t: Y.head, to: on(pad(B.payHead, 8), 2.0), ring: pad(B.approve, 4), r: 14, sfx: true },
  { t: S[8][1] - PULL, d: 420, to: FULL, sfx: true },
];

// Scene 9, reports
const T9 = {
  tiles: w("9-1", "month-end") - 100,
  count: w("9-1", "reports") - 80,
  income: w("9-1", "income") - 80,
  costs: w("9-1", "costs") - 80,
  profit: w("9-1", "profit") - 120,
};
const REP_SHOTS: Shot[] = [
  { t: T9.tiles, to: on(pad(B.tiles3, 12), 1.45), ring: pad(B.tiles3, 4), sfx: true },
  { t: T9.income, d: 260, to: on(pad(B.tiles3, 12), 1.47), ring: pad(B.tileIncome, 4) },
  { t: T9.costs, d: 260, to: on(pad(B.tiles3, 12), 1.49), ring: pad(B.tileCosts, 4) },
  { t: T9.profit, to: on(pad(B.profitCard, 14), 1.7), ring: pad(B.profitCard, 4), sfx: true },
  { t: S[9][1] - PULL, d: 420, to: FULL, sfx: true },
];

/** The kinetic labels: one per feature, bottom left, on for most of its scene */
const LABELS: { a: number; b: number; text: string }[] = [
  { a: S[2][0] + 140, b: S[2][1] - 140, text: "Dashboard" },
  { a: S[3][0] + 200, b: S[3][1] - 120, text: "Student search" },
  { a: S[4][0] + 160, b: S[4][1] - 160, text: "Student record" },
  { a: S[5][0] + 260, b: S[5][1] - 160, text: "Driver app" },
  { a: S[6][0] + 260, b: S[6][1] - 140, text: "Fees and dues" },
  { a: S[7][0] + 200, b: S[7][1] - 140, text: "Vehicles and fuel" },
  { a: S[8][0] + 200, b: S[8][1] - 140, text: "Payroll" },
  { a: S[9][0] + 200, b: S[9][1] - 200, text: "Reports" },
];

/** What the phone scene says on its left, in step with the voice */
const PHONE_LINES: { a: number; b: number; text: string }[] = [
  { a: w("5-1", "Drivers") - 150, b: w("5-1", "every") - 140, text: "A phone app for every driver." },
  { a: w("5-1", "every") - 140, b: P.one - 20, text: "Every stop, in order." },
  { a: P.one - 20, b: P.office, text: "One tap: picked up or absent." },
  { a: P.office, b: S[5][1] - 160, text: "The office sees it right away." },
];

/** Counters: when each one rolls (start, length) */
const COUNT = 900;

/* ———————————————— The sound-effect moments ———————————————— */

export type TourEvent = { t: number; sfx: string; db?: number; why: string };

/** Count ticks for a roll from `a` over COUNT ms (eased out): three ticks, alternating */
function ticks(a: number, why: string, n = 3): TourEvent[] {
  const at = [0.07, 0.19, 0.36, 0.6].slice(0, n);
  return at.map((x, i) => ({ t: Math.round(a + x * COUNT * 0.75), sfx: i % 2 ? "count_tick_2" : "count_tick_1", why }));
}

function buildEvents(): TourEvent[] {
  const ev: TourEvent[] = [];
  let zi = 0;
  let zo = 0;
  const shots = (list: Shot[], why: string) => {
    for (const sh of list) {
      if (!sh.sfx) continue;
      const out = sh.to.s <= 1.01;
      ev.push({ t: sh.t, sfx: out ? (zo++ % 2 ? "zoom_out_1" : "zoom_out_2") : zi++ % 2 ? "zoom_in_1" : "zoom_in_2", why: `${why} ${out ? "pull back" : "zoom in"}` });
    }
  };
  ev.push({ t: 160, sfx: "tap_soft_low", why: "title mark lands" });
  shots(DASH_SHOTS, "dashboard");
  ev.push(...ticks(D.kpi + 80, "students count"), ...ticks(D.buses, "vehicles count", 2), ...ticks(D.att + 60, "attendance count"), ...ticks(D.fuel + 60, "fuel count"));
  shots(SEARCH_SHOTS, "search");
  for (let i = 0; i < QUERY.length; i++) ev.push({ t: Q.type + i * KEY, sfx: "count_tick_2", db: -2, why: `typed "${QUERY[i]}"` });
  ev.push({ t: Q.tap, sfx: "tap_soft_mid", why: "the first result opens" });
  shots(RECORD_SHOTS, "record");
  [0, 1, 2].forEach((i) => ev.push({ t: R.months + i * 200, sfx: i % 2 ? "tap_soft_mid" : "tap_soft_high", why: "a fee month lands" }));
  ev.push({ t: P.enter + 40, sfx: "tap_soft_low", why: "the phone lands" });
  shots(PHONE_SHOTS, "phone");
  P.tick.forEach((t, i) => ev.push({ t, sfx: i % 2 ? "tap_soft_mid" : "tap_soft_high", why: "a stop ticked off" }));
  ev.push({ t: P.picked, sfx: "toggle_on", why: "picked up" }, { t: P.absent, sfx: "toggle_off", why: "absent" });
  ev.push({ t: P.office + 140, sfx: "tap_soft_low", why: "the office card lands" });
  shots(FEES_SHOTS, "fees");
  ev.push(...ticks(S[6][0] + 160, "fee totals count"));
  ev.push({ t: F.paid + 140, sfx: "success_ping_1", why: "Due turns Paid" });
  ev.push({ t: F.tap, sfx: "tap_soft_mid", why: "print the reminders" });
  shots(VEH_SHOTS, "vehicles");
  ev.push(...ticks(V.costs + 40, "costs count"));
  shots(PAY_SHOTS, "payroll");
  ev.push(...ticks(S[8][0] + 160, "payroll totals count"));
  ev.push({ t: Y.tap, sfx: "tap_soft_mid", why: "approve payroll" }, { t: Y.tap + 120, sfx: "success_ping_2", why: "payroll approved" });
  shots(REP_SHOTS, "reports");
  ev.push(...ticks(S[9][0] + 160, "report totals count"));
  ev.push({ t: HIT, sfx: "endcard_hit", why: "end card lands" });
  return ev.sort((a, b) => a.t - b.t);
}

/** Every sound effect's moment, in film time (ms) */
export const TOUR_EVENTS: TourEvent[] = buildEvents();

/* ———————————————— Pieces ———————————————— */

/** The highlight ring around a subject, in app pixels (drawn in the app's overlay) */
function Ring({ box, o, r }: { box: Box; o: number; r: number }) {
  const style: CSSProperties = {
    left: `calc(var(--sdpx) * ${box.x})`,
    top: `calc(var(--sdpx) * ${box.y})`,
    width: `calc(var(--sdpx) * ${box.w})`,
    height: `calc(var(--sdpx) * ${box.h})`,
    borderRadius: r >= 999 ? 999 : `calc(var(--sdpx) * ${r})`,
    opacity: o,
    transform: `scale(${1.04 - 0.04 * ease(o)})`,
  };
  return <span className={tr.ring} style={style} aria-hidden />;
}

/** A touch: the finger's dot comes down, presses on `at`, and a ripple spreads (app pixels) */
function Tap({ t, at, x, y }: { t: number; at: number; x: number; y: number }) {
  const k = span(t, at - 260, at + 520);
  if (k <= 0 || k >= 1) return null;
  const come = eased(t, at - 260, at - 40);
  const press = clamp01(1 - Math.abs(t - at - 40) / 120);
  const leave = span(t, at + 260, at + 520);
  const rip = span(t, at, at + 480);
  const pos = { left: `calc(var(--sdpx) * ${x})`, top: `calc(var(--sdpx) * ${y})` };
  return (
    <>
      {rip > 0 && rip < 1 && (
        <span className={tr.ripple} style={{ ...pos, transform: `translate(-50%, -50%) scale(${0.3 + 0.9 * ease(rip)})`, opacity: 0.55 * (1 - rip) }} aria-hidden />
      )}
      <span
        className={tr.touch}
        style={{ ...pos, opacity: come * (1 - leave), transform: `translate(-50%, -50%) scale(${(1.25 - 0.25 * come) * (1 - 0.16 * press)})` }}
        aria-hidden
      />
    </>
  );
}

/** A feature's label, bottom left: a lime block that wipes in, the words rising into it */
function Label({ t, a, b, text }: { t: number; a: number; b: number; text: string }) {
  if (t < a || t > b) return null;
  const i = eased(t, a, a + 360);
  const o = ease(span(t, b - 240, b));
  return (
    <div className={tr.label} style={{ clipPath: `inset(-4px ${(1 - i) * 100}% -4px ${o * 100}%)` }}>
      {text.split(" ").map((word, n) => {
        const p = eased(t, a + 90 + n * 55, a + 470 + n * 55);
        return (
          <span key={n} className={tr.labelWord}>
            <span style={{ transform: `translateY(${(1 - p) * 105}%)` }}>{word}</span>
          </span>
        );
      })}
    </div>
  );
}

/** Big words that rise in a word at a time and lift away */
function Kinetic({ t, a, b, text, className }: { t: number; a: number; b: number; text: string; className: string }) {
  if (t < a || t > b) return null;
  const out = eased(t, b - 260, b);
  return (
    <p className={className} style={{ opacity: 1 - out, transform: `translateY(${-14 * out}px)` }}>
      {text.split(" ").map((word, n) => {
        const p = eased(t, a + n * 60, a + 420 + n * 60);
        return (
          <Fragment key={n}>
            {n > 0 && " "}
            <span className={tr.kWord}>
              <span style={{ transform: `translateY(${(1 - p) * 108}%)`, opacity: p }}>{word}</span>
            </span>
          </Fragment>
        );
      })}
    </p>
  );
}

/* ———————————————— The desk scenes ———————————————— */

/** Which desk page shows, and its switch: the old page slides out left, the new one in from the right, on the beat */
type Page = { key: string; nav: NavKey; title: string; from: number; to: number };
const PAGES: Page[] = [
  { key: "dash", nav: "dashboard", title: "Dashboard", from: S[2][0], to: S[3][0] },
  { key: "search", nav: "students", title: "Students", from: S[3][0], to: S[5][0] },
  { key: "fees", nav: "fees", title: "Fees", from: S[6][0], to: S[7][0] },
  { key: "veh", nav: "vehicles", title: "Vehicles", from: S[7][0], to: S[8][0] },
  { key: "pay", nav: "payroll", title: "Payroll", from: S[8][0], to: S[9][0] },
  { key: "rep", nav: "reports", title: "Reports", from: S[9][0], to: S[10][0] },
];
const SLIDE_OUT = 170;
const SLIDE_IN = [90, 400] as const;

/**
 * A page's slide: in from the right on its first beat (unless the desk itself is arriving), out to the left at its
 * end. The last page of a desk run leaves with the desk: it stays whole while the desk fades and scales out (DeskScene
 * unmounts once the desk is gone), so the window never shows empty on the cut.
 */
function slideStyle(t: number, pg: Page, enterWithDesk: boolean, leaveWithDesk: boolean): CSSProperties | null {
  const inP = enterWithDesk ? 1 : eased(t, pg.from + SLIDE_IN[0], pg.from + SLIDE_IN[1]);
  const inO = enterWithDesk ? 1 : span(t, pg.from + SLIDE_IN[0], pg.from + 260);
  const outP = leaveWithDesk ? 0 : eased(t, pg.to, pg.to + SLIDE_OUT);
  if (!leaveWithDesk && t >= pg.to + SLIDE_OUT) return null;
  if (t < pg.from + (enterWithDesk ? 0 : SLIDE_IN[0])) return null;
  const x = (1 - inP) * 64 - outP * 40;
  const o = inO * (1 - outP);
  return { opacity: o, transform: x ? `translateX(calc(var(--sdpx) * ${x}))` : undefined };
}

function DeskScene({ t }: { t: number }) {
  // The desk is on from the drop to the phone, and from the fees to the end card
  const first = t < S[5][0] + 400;
  const [a, b] = first ? [S[2][0], S[5][0]] : [S[6][0], S[10][0]];
  const enter = first ? eased(t, a, a + 340) : eased(t, a, a + 380);
  const exit = eased(t, b, b + 300);
  const shots = first ? [...DASH_SHOTS, ...SEARCH_SHOTS, ...RECORD_SHOTS] : [...FEES_SHOTS, ...VEH_SHOTS, ...PAY_SHOTS, ...REP_SHOTS];
  const cam = deskTransform(camAt(shots, t));
  const page = PAGES.find((p) => t >= p.from && t < p.to) ?? (first ? PAGES[1] : PAGES[PAGES.length - 1]);

  // Arrival: the dashboard punches in on the drop (from a little larger), the fees rise in after the phone
  const inScale = first ? 1.08 - 0.08 * enter : 0.94 + 0.06 * enter;
  const outScale = 1 - 0.08 * exit;
  const opacity = span(t, a, a + (first ? 140 : 220)) * (1 - span(t, b, b + 240));

  const style = (pg: Page) => slideStyle(t, pg, pg.from === a, pg.to === b);
  const pages = PAGES.filter((p) => (first ? p.from < S[5][0] : p.from >= S[6][0]));
  const show = (key: string) => {
    const pg = pages.find((p) => p.key === key);
    return pg ? style(pg) : null;
  };

  const dash = show("dash");
  const search = show("search");
  const fees = show("fees");
  const veh = show("veh");
  const pay = show("pay");
  const rep = show("rep");

  const query = QUERY.slice(0, Math.max(0, Math.floor((t - Q.type) / KEY) + 1));
  const typing = t >= Q.type;
  const caret = t >= Q.caret && t < Q.rows + 600 && Math.floor((t - Q.caret) / 420) % 2 === 0;

  // STU-24017's October fee turns Paid on the fees screen (its own switch counts it from the midpoint); from then the
  // menu's Fees badge and Reports' unpaid fees for this month follow it (183 students, 5,490.000)
  const feePaid = first ? 0 : span(t, F.paid, F.paid + 340);
  const recorded = feePaid >= 0.5;
  const badges = recorded ? { fees: String(FEES_OCT.studentsDue - 1) } : undefined;

  const rings = ringsAt(shots, t);
  const taps: { at: number; x: number; y: number }[] = first
    ? [{ at: Q.tap, x: 345, y: 418 }]
    : [
        { at: F.tap, x: 1093, y: 674 },
        { at: Y.tap, x: 1172, y: 100 },
      ];

  return (
    <div
      className={tr.deskWrap}
      style={{ opacity, transform: `scale(${inScale * outScale})` }}
    >
      <div
        className={tr.desk}
        style={{ transformOrigin: "0 0", transform: `translate(${cam.tx.toFixed(2)}px, ${cam.ty.toFixed(2)}px) scale(${cam.s.toFixed(4)})` }}
      >
        <DesktopFrame title={page.title}>
          <AppShell
            role="admin"
            active={page.nav}
            badges={badges}
            overlay={
              <>
                {rings.map((r, i) => (
                  <Ring key={i} box={r.box} o={r.o} r={r.r} />
                ))}
                {taps.map((x) => (
                  <Tap key={x.at} t={t} at={x.at} x={x.x} y={x.y} />
                ))}
              </>
            }
          >
            {dash && (
              <DashboardPage
                uid="sdt-dash"
                style={dash}
                parts={{
                  kpi: [eased(t, D.kpi + 80, D.kpi + 80 + COUNT), eased(t, D.buses, D.buses + COUNT), eased(t, D.buses + 150, D.buses + 150 + COUNT), eased(t, D.fuel + 60, D.fuel + 60 + COUNT)],
                  donut: span(t, D.att + 60, D.att + 60 + 1000),
                  fees: span(t, D.fees + 60, D.fees + 60 + COUNT),
                  chart: span(t, D.fees + 40, D.fees + 40 + 1000),
                  trips: span(t, D.fees + 40, D.fees + 40 + 900),
                }}
              />
            )}
            {search && (
              <SearchPage
                uid="sdt-search"
                style={search}
                query={typing ? query : ""}
                caret={caret}
                rows={typing ? Math.max(0, (t - Q.rows) / 110) : 0}
                rowRing={{ index: 0, o: env(t, Q.table + 400, S[4][0] + 200) }}
                drawer={span(t, R.open, R.open + 340)}
                drawerP={span(t, R.att + 60, R.att + 60 + 900)}
                recScroll={REC_SCROLL * eased(t, R.fees - 20, R.fees + 420)}
                recFees={span(t, R.months, R.months + 800)}
              />
            )}
            {fees && (
              <FeesPage
                uid="sdt-fees"
                style={fees}
                p={span(t, S[6][0] + 120, F.tiles + 40 + COUNT / 0.75)}
                paid={feePaid}
              />
            )}
            {veh && (
              <VehiclesPage
                uid="sdt-veh"
                style={veh}
                parts={{ fuel: span(t, V.fuel + 40, V.fuel + 40 + 1000), costs: span(t, V.costs + 40, V.costs + 40 + COUNT / 0.75) }}
              />
            )}
            {pay && (
              <PayrollPage
                uid="sdt-pay"
                style={pay}
                p={span(t, S[8][0] + 120, Y.tiles + 40 + COUNT / 0.75)}
                roles={[span(t, Y.role[0], Y.role[0] + 800), span(t, Y.role[1], Y.role[1] + 800), span(t, Y.role[2], Y.role[2] + 800)]}
                approved={span(t, Y.tap + 40, Y.tap + 200)}
              />
            )}
            {rep && (
              <ReportsPage
                uid="sdt-rep"
                style={rep}
                p={span(t, S[9][0] + 120, T9.count + COUNT / 0.75)}
                bars={span(t, T9.profit + 40, T9.profit + 1040)}
                recorded={recorded ? FEE_ROLL[0].fee : 0}
              />
            )}
          </AppShell>
        </DesktopFrame>
      </div>
    </div>
  );
}

/* ———————————————— The phone scene ———————————————— */

function PhoneScene({ t }: { t: number }) {
  const [a, b] = S[5];
  const enter = eased(t, a, a + 360);
  const exit = eased(t, b, b + 260);
  const states: StopState[][] = DRIVER_DAY.stops.map((st) => st.students.map(() => "wait" as StopState));
  for (const x of AUTO) if (t >= x.t) states[x.stop][x.idx] = "in";
  for (const x of TAPS) if (t >= x.t + 40) states[x.stop][x.idx] = x.to;
  const scroll = SCROLL_BY * eased(t, P.scroll[0], P.scroll[1]);
  const pressed = TAPS.find((x) => Math.abs(t - x.t - 40) < 140);
  const press = pressed ? clamp01(1 - Math.abs(t - pressed.t - 40) / 140) : 0;

  const cam = camAt(PHONE_SHOTS, t, PREST);
  const tx = PFOCUS.x - PHONE.x - cam.s * PK * (12 + cam.x);
  const ty = PFOCUS.y - PHONE.y - cam.s * PK * (12 + cam.y);

  // The office's view of the same trip: today's attendance, as the driver's taps land
  const all = states.flat();
  const picked = all.filter((x) => x === "in").length;
  const absent = all.filter((x) => x === "absent").length;
  const waiting = all.length - picked - absent;
  const card = eased(t, P.office + 60, P.office + 460) * (1 - span(t, b - 160, b));
  const fresh = env(t, P.away - 60, P.away + 900, 160, 400);

  return (
    <div
      className={tr.phoneScene}
      style={{ opacity: span(t, a, a + 200) * (1 - span(t, b, b + 220)), transform: `scale(${(1 + 0.025 * span(t, a + 300, P.every) + 0.03 * span(t, P.office + 480, b)).toFixed(4)})` }}
    >
      <div className={tr.phoneText}>
        {PHONE_LINES.map((l) => (
          <Kinetic key={l.text} t={t} a={l.a} b={l.b} text={l.text} className={tr.big} />
        ))}
      </div>
      {card > 0 && (
        <div className={tr.office} style={{ opacity: card, transform: `translateX(${(1 - card) * -40}px)` }}>
          <p className={tr.officeKicker}>Office dashboard</p>
          <p className={tr.officeTitle}>Today&apos;s attendance, Bus 07</p>
          <div className={tr.officeRows}>
            <span className={tr.officeRow} style={{ background: `rgb(20 163 139 / ${0.1 + 0.18 * fresh})` }}>
              <b>{picked}</b> picked up
            </span>
            <span className={tr.officeRow} style={{ background: "rgb(242 113 74 / 0.12)" }}>
              <b>{absent}</b> absent
            </span>
            <span className={tr.officeRow} style={{ background: "rgb(16 24 40 / 0.06)" }}>
              <b>{waiting}</b> waiting
            </span>
          </div>
          <p className={tr.officeNote} style={{ opacity: 0.55 + 0.45 * fresh }}>
            <i className={tr.officeDot} />
            Updated just now
          </p>
        </div>
      )}
      <div
        className={tr.phone}
        style={{
          left: PHONE.x,
          top: PHONE.y,
          transformOrigin: "0 0",
          transform: `translate(${tx.toFixed(2)}px, ${(ty + (1 - enter) * 70 + exit * 40).toFixed(2)}px) scale(${(cam.s * (0.94 + 0.06 * enter)).toFixed(4)})`,
        }}
      >
        <PhoneFrame>
          <DriverDayScreen
            states={states}
            visible={DRIVER_DAY.stops.length}
            scroll={scroll}
            press={pressed ? { stop: pressed.stop, o: press } : undefined}
            ring={t >= P.one + 140 && t < P.office ? { stop: t < P.picked + 300 ? 3 : 4, o: env(t, P.one + 140, P.office, 220, 160) } : undefined}
            overlay={
              <>
                {TAPS.map((x) => (
                  <Tap key={x.t} t={t} at={x.t} x={x.x} y={x.y} />
                ))}
              </>
            }
          />
        </PhoneFrame>
      </div>
    </div>
  );
}

/* ———————————————— Title and end cards ———————————————— */

/** The proposal's seven modules (short names), each in one of the app's own tints */
const MODULES: { name: string; bg: string; ink: string }[] = [
  { name: "Students", bg: "#dcebff", ink: "#1849a9" },
  { name: "Fees", bg: "#ffe6d9", ink: "#b4381b" },
  { name: "Trips", bg: "#d9f5ea", ink: "#0b6b5c" },
  { name: "Vehicles", bg: "#fff4cc", ink: "#8f4a06" },
  { name: "Payroll", bg: "#eae4ff", ink: "#5328c9" },
  { name: "Fuel", bg: "#ffe1e7", ink: "#b4123e" },
  { name: "Reports", bg: "#c6f432", ink: "#0b0d12" },
];
/** Module chips land on the build's half-beats from beat 7 (3.36 s), across "your whole student transport business" */
const MOD_AT = (i: number) => 7 * BEAT + i * (BEAT / 2);

function TitleCard({ t }: { t: number }) {
  const b = S[1][1];
  const m = eased(t, 120, 700);
  const name = "SafarDesk";
  const n0 = w("1-1", "SafarDesk") - 120;
  const l = eased(t, w("1-1", "One") - 140, w("1-1", "One") + 400);
  // a slow push through the build, then out on the riser's last beat
  const push = 1 + 0.045 * span(t, 1900, b - 320);
  const out = eased(t, b - 320, b - 20);
  return (
    <div className={tr.card} style={{ opacity: 1 - out, transform: `scale(${push * (1 + 0.14 * out)})` }}>
      <div className={tr.titleMark} style={{ opacity: m, transform: `scale(${0.7 + 0.3 * m})` }}>
        <Mark size={72} />
      </div>
      <p className={tr.titleName} aria-label={name}>
        {name.split("").map((ch, i) => {
          const p = eased(t, n0 + i * 38, n0 + 360 + i * 38);
          return (
            <span key={i} className={tr.kWord} aria-hidden>
              <span style={{ transform: `translateY(${(1 - p) * 100}%)`, opacity: p }}>{ch}</span>
            </span>
          );
        })}
      </p>
      <p className={tr.titleLine} style={{ opacity: l, transform: `translateY(${(1 - l) * 16}px)` }}>
        Student and Driver Management Platform
      </p>
      <div className={tr.titleMods} aria-hidden>
        {MODULES.map((mod, i) => {
          const p = eased(t, MOD_AT(i), MOD_AT(i) + 320);
          return (
            <span
              key={mod.name}
              className={tr.titleMod}
              style={{ background: mod.bg, color: mod.ink, opacity: span(t, MOD_AT(i), MOD_AT(i) + 120), transform: `translateY(${(1 - p) * 18}px) scale(${0.8 + 0.2 * p})` }}
            >
              {mod.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function EndCard({ t }: { t: number }) {
  const a = S[10][0];
  const by = w("10-2", "Built") - 140;
  const go = w("10-2", "Start") - 160;
  const land = eased(t, a, a + 420);
  const y = eased(t, by, by + 420);
  const z = eased(t, go, go + 420);
  return (
    <div className={tr.card} style={{ opacity: span(t, a, a + 120), transform: `scale(${1.06 - 0.06 * land})` }}>
      <Kinetic t={t} a={a + 150} b={Infinity} text="Everything can be customised." className={tr.endBig} />
      <p className={tr.endBy} style={{ opacity: y, transform: `translateY(${(1 - y) * 14}px)` }}>
        Built by Marketlube.
      </p>
      <p className={tr.endCta} style={{ opacity: z, transform: `translateY(${(1 - z) * 12}px) scale(${0.96 + 0.04 * z})` }}>
        Start your project today
      </p>
      <p className={tr.endUrl} style={{ opacity: z }}>
        marketlube.in
      </p>
    </div>
  );
}

/* ———————————————— The stage ———————————————— */

export function TransportTour({ t, className }: { t: number; className?: string }) {
  const time = Math.max(0, Math.min(TOUR_DURATION, t));
  const within = (a: number, b: number) => time >= a && time <= b;
  const label = LABELS.find((l) => time >= l.a && time <= l.b);

  return (
    <div
      className={[tr.stage, className].filter(Boolean).join(" ")}
      role="img"
      aria-label="SafarDesk product tour with sample data: the dashboard, student search, a student's record, the driver's phone app, fees, vehicles and fuel, payroll and reports."
    >
      {within(0, S[1][1]) && <TitleCard t={time} />}
      {(within(S[2][0], S[5][0] + 400) || within(S[6][0], S[10][0] + 320)) && <DeskScene t={time} />}
      {within(S[5][0], S[6][0] + 260) && <PhoneScene t={time} />}
      {within(S[10][0], TOUR_DURATION) && <EndCard t={time} />}
      {label && <Label t={time} a={label.a} b={label.b} text={label.text} />}
      <span className={tr.sample}>Sample data</span>
    </div>
  );
}

/** The scenes' spans (ms), for the stage page */
export const TOUR_SCENES = S;
