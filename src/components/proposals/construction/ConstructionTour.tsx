/**
 * ConstructionTour: Lintora's product tour, 77.76 seconds on a 1280 x 720 stage, 16 scenes on a 125 BPM grid, timed to the voice-over
 * (docs/research/construction-2026-10-11/screens.md §4).
 *
 * Deterministic: it draws the state at time `t` (ms) and keeps no clock of its own, so a recorder steps it frame by
 * frame (/dev/proposal-tour?kit=construction&record=1, window.__tourSeek). Every move, count, fade and typed letter is
 * a function of `t`, every time comes from tour-timeline.ts (so the film is re-timed by editing that file alone),
 * and the screens draw `still` (no transitions, no CSS animations of their own).
 *
 * The story, one working day across the company: the lintel builds on the title card (the tile, the two posts, the
 * beam dropping onto them, then the word); the owner's Today; a lead's card lifts toward Won, then the estimate's
 * margin counts up; a slow pan along the villa's Gantt to the today line and its stage bill; a hand-off card flies
 * from civil to MEP; the rugged site tablet slides in, offline, and syncs; the live camera, then nine months of
 * time-lapse; three quotes and the cement check; RA-05's deductions stack; the backhoe's fuel; the gangs' ticks and
 * a wage slip; frame and slabs over budget and the cash dip; a rule in four parts and its WhatsApp preview; Ask
 * Lintora drafts and a tap on Confirm; the client's phone beside big words; the end card.
 *
 * The camera: each move a fast ease-out (MOVE, the kit's camEase) onto a box the screen names (its exported *_BOXES,
 * read by key, never by coordinates, so a screen's layout may move), then a hold with a slow 2% push; the two long
 * moves (the Gantt pan, following the hand-off) ease in and out. A zoomed screen covers the stage between the
 * chips' band at the top and the caption: it may stop at the caption's top, so a box at its foot is never under the
 * caption, and at the band's foot, so a screen's own top bar is never under the chips. A change of state inside a
 * scene (the board after the hand-off, the time-lapse, the portal's tabs) dissolves in place on one shared camera.
 * Rings are the kit's (a blueprint outline, never a glow), the cursor the kit's plain ink arrow. "Sample data" sits
 * top left on every frame (the screens' own badge is top right, so the two never stack), the screen's name beside
 * it, both on a night band once the camera has moved in (the review, TOUR-1: over a zoomed screen the two chips hid
 * its greeting, its title or its figures, "G...orning, Anil"); the scene's line at the bottom (the content's
 * TOUR_LINES, so the captions and the transcript cannot drift). No price of ours anywhere.
 */
import type { CSSProperties, ReactNode } from "react";
import { TOUR_LINES } from "@/content/proposals/construction-erp-software";
import { camEase, clamp01, easeInOutCubic, easeOutCubic, span } from "./format";
import { TourCursor, type Box, type TourCue } from "./kit";
import { LintoraLockup } from "./logo";
import { BEAM, LINTORA_COLORS, LOCKUP_RATIO, LOCKUP_VIEWBOX, POSTS, TILE, TILE_RADIUS, TILE_SCALE, WORDMARK, WORD_X, edgeD } from "./logo-art";
import { CLIENTS, PRODUCT } from "./data";
import { SCREEN_DEFS, framed, renderScreen, type ScreenId, type ScreenStates } from "./registry";
import { ASK_BOXES, TODAY_BOXES } from "./screens-owner";
import { ESTIMATE_BOXES, LEADS_BOXES } from "./screens-sales";
import { BOARDS_BOXES, BOARDS_DEFAULT, SCHEDULE_BOXES, boardsReduce } from "./screens-projects";
import { SITE_REPORT_BOXES } from "./screens-site";
import { CAMERAS_BOXES, CAMERAS_DEFAULT, CLIENT_PORTAL_BOXES, CLIENT_PORTAL_DEFAULT, camerasReduce, clientPortalReduce, type ClientPortalState } from "./screens-client";
import { PROCUREMENT_BOXES, SUBCONTRACTORS_BOXES } from "./screens-supply";
import { EQUIPMENT_BOXES, WORKFORCE_BOXES } from "./screens-resources";
import { ACCOUNTS_BOXES, AUTOMATIONS_BOXES } from "./screens-finance";
import { HANDOFF } from "./data";
import { CAPTION_IN, FADE, FOLLOW, INTRO, KEYS as K, MOVE, PAN, SCENE_ORDER, SCENE_STARTS as S, SLIDE, TOTAL, sceneAt, sceneSpan, type SceneId } from "./tour-timeline";
import tr from "./tour.module.css";

export const TOUR_DURATION = TOTAL;
export const TOUR_SIZE = { w: 1280, h: 720 } as const;
export { sceneAt };

/* ———————————————— frames on the stage ———————————————— */

type Frame = "laptop" | "browser" | "tablet" | "phone";

/**
 * Where each frame rests on the stage (px) and where its canvas sits inside it: `sx`, `sy` the canvas's offset in
 * the frame, `cw` the canvas's width (all px at camera scale 1), `units` the canvas's design width and `uh` its
 * design height. From frames.module.css: the laptop's lid pads 2.6% of its width (the screen is 94.8% of it, the
 * base reaches 5% past each side); the browser bar is 40 of 1280 units; the tablet pads 24 of 1328 units around a
 * 40-unit status bar; the phone pads 12 of 414 units.
 */
type Place = { x: number; y: number; w: number; h: number; sx: number; sy: number; cw: number; units: number; uh: number };
function place(frame: Frame, x: number, y: number, w: number): Place {
  switch (frame) {
    case "laptop":
      return { x, y, w, h: w * (0.072 + (0.948 * 760) / 1280), sx: 0.026 * w, sy: 0.026 * w, cw: 0.948 * w, units: 1280, uh: 760 };
    case "browser":
      return { x, y, w, h: (w * 800) / 1280, sx: 0, sy: (w * 40) / 1280, cw: w, units: 1280, uh: 760 };
    case "tablet":
      return { x, y, w, h: (w * 848) / 1328, sx: (w * 24) / 1328, sy: (w * 64) / 1328, cw: (w * 1280) / 1328, units: 1280, uh: 760 };
    case "phone":
      return { x, y, w, h: (w * 868) / 414, sx: (w * 12) / 414, sy: (w * 12) / 414, cw: (w * 390) / 414, units: 390, uh: 844 };
  }
}
const PLACE: Record<Frame, Place> = {
  laptop: place("laptop", 150, 34, 980),
  browser: place("browser", 160, 40, 960),
  tablet: place("tablet", 160, 36, 960),
  // the phone stands right of the big words (scene 15)
  phone: place("phone", 822, 17, 326),
};

/** Where the camera puts a box's centre, and the room it fills (between the chips at the top and the caption) */
const FOCUS = { x: 640, y: 338 };
const FIT = { w: 1120, h: 520 };
/** The caption's top: a zoomed screen may stop here (night ground behind the caption) so its last row stays clear of it */
const SAFE_BOTTOM = 636;
/**
 * The chips' band: the top 58 px, where "Sample data" and the screen's name sit (18 to 48). Once the camera has
 * moved in, the band is night ground over the screen (tour.module.css .band), so the chips never lie on a screen's
 * words; and a zoomed screen may stop at the band's foot, so its own top bar (the greeting, the title) shows whole
 * under it, the way its last row shows whole above the caption.
 */
const SAFE_TOP = 58;
/** The band comes in as the camera leaves wide: nothing at scale 1.04, all of it at 1.14 (every held shot is 1 or above 1.25) */
const bandOpacity = (frame: Frame, cam: Cam) => (frame === "phone" ? 0 : clamp01((cam.s - 1.04) / 0.1));
/** A device that fits the stage's height keeps this much night above and below it (the phone, scene 15: never flush to an edge) */
const EDGE = 12;
/** The most the camera zooms: about 1.75 stage px for each design px */
const MAX_PX = 1.75;

type Cam = { s: number; tx: number; ty: number };
const WIDE: Cam = { s: 1, tx: 0, ty: 0 };

const k = (pl: Place) => pl.cw / pl.units;

/** The camera that puts a canvas box's centre on the focus point, zoomed to fill the room (or to `zoom`) */
function camOn(frame: Frame, b: Box, zoom?: number, focus = FOCUS): Cam {
  const pl = PLACE[frame];
  const kk = k(pl);
  const fit = Math.min(FIT.w / (kk * b.w), FIT.h / (kk * b.h));
  const s = Math.max(1, Math.min(MAX_PX / kk, zoom ?? fit));
  const cx = pl.sx + kk * (b.x + b.w / 2);
  const cy = pl.sy + kk * (b.y + b.h / 2);
  let tx = focus.x - pl.x - s * cx;
  let ty = focus.y - pl.y - s * cy;
  // no bare ground at a side: a screen bigger than the stage covers it (from the chips' band down to the caption's
  // top, so a box at the screen's head or foot stays clear of both); else a frame bigger than the stage covers it;
  // else the frame stays inside
  const W = TOUR_SIZE.w;
  const H = TOUR_SIZE.h;
  const cwS = s * pl.cw;
  const chS = s * kk * pl.uh;
  const fw = s * pl.w;
  const fh = s * pl.h;
  if (cwS >= W) tx = Math.min(-pl.x - s * pl.sx, Math.max(W - pl.x - s * pl.sx - cwS, tx));
  else if (fw >= W) tx = Math.min(-pl.x, Math.max(W - pl.x - fw, tx));
  else tx = Math.max(-pl.x, Math.min(W - pl.x - fw, tx));
  if (chS >= H) ty = Math.min(SAFE_TOP - pl.y - s * pl.sy, Math.max(SAFE_BOTTOM - pl.y - s * pl.sy - chS, ty));
  else if (fh >= H) ty = Math.min(SAFE_TOP - pl.y, Math.max(SAFE_BOTTOM - pl.y - fh, ty));
  else if (fh <= H - 2 * EDGE) ty = Math.max(EDGE - pl.y, Math.min(H - EDGE - pl.y - fh, ty));
  else ty = Math.max(-pl.y, Math.min(H - pl.y - fh, ty));
  return { s, tx, ty };
}

const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
function mixCam(a: Cam, b: Cam, x: number): Cam {
  return { s: Math.exp(lerp(Math.log(a.s), Math.log(b.s), x)), tx: lerp(a.tx, b.tx, x), ty: lerp(a.ty, b.ty, x) };
}

/** A camera key: at t, move (over `dur`, default MOVE) to a box, or back to wide */
type Key = { t: number; to: Box | "wide"; zoom?: number; dur?: number; ease?: (x: number) => number };

function camAt(frame: Frame, open: Cam, keys: readonly Key[], t: number, focus = FOCUS): Cam {
  let cur = open;
  let holdFrom = open === WIDE ? Infinity : -Infinity;
  for (const key of keys) {
    if (t < key.t) break;
    const target = key.to === "wide" ? WIDE : camOn(frame, key.to, key.zoom, focus);
    const dur = key.dur ?? MOVE;
    if (t < key.t + dur) return mixCam(cur, target, (key.ease ?? camEase)((t - key.t) / dur));
    cur = target;
    holdFrom = key.t + dur;
  }
  // a slow 2% push while holding on a box, about the focus point (the frame only grows, so no edge shows)
  if (cur.s > 1.01 && t > holdFrom) {
    const d = Math.min(1, (t - holdFrom) / 1800) * 0.02;
    const pl = PLACE[frame];
    const r = 1 + d;
    return { s: cur.s * r, tx: focus.x - pl.x - r * (focus.x - pl.x - cur.tx), ty: focus.y - pl.y - r * (focus.y - pl.y - cur.ty) };
  }
  return cur;
}

/* ———————————————— boxes, by the screens' own keys ———————————————— */

const CANVAS: Box = { x: 0, y: 0, w: 1280, h: 760 };
/** A screen's box by its key (the page's box, or the canvas, if a screen ever drops the key: TOUR_MISSING_BOXES lists it) */
const pick = (B: Record<string, Box>, key: string): Box => B[key] ?? B.page ?? CANVAS;
/** The smallest box holding all of them */
function join(...bs: Box[]): Box {
  const x = Math.min(...bs.map((b) => b.x));
  const y = Math.min(...bs.map((b) => b.y));
  const r = Math.max(...bs.map((b) => b.x + b.w));
  const bt = Math.max(...bs.map((b) => b.y + b.h));
  return { x, y, w: r - x, h: bt - y };
}
/** A w x h box centred on b, moved by dx */
const around = (b: Box, w: number, h: number, dx = 0, dy = 0): Box => ({ x: b.x + b.w / 2 - w / 2 + dx, y: b.y + b.h / 2 - h / 2 + dy, w, h });
/** A point inside a box: fx, fy from 0 to 1 */
const at = (b: Box, fx = 0.5, fy = 0.5) => ({ x: b.x + b.w * fx, y: b.y + b.h * fy });

/** The keys the tour reads from each screen's boxes; a missing one falls back to the page and is listed here */
const NEEDS: readonly (readonly [string, Record<string, Box>, readonly string[]])[] = [
  ["TODAY", TODAY_BOXES, ["projects", "money", "alerts", "al-pour"]],
  ["LEADS", LEADS_BOXES, ["board", "col-negotiation", "won", "sameer"]],
  ["ESTIMATE", ESTIMATE_BOXES, ["margin", "marginFig", "versions"]],
  ["SCHEDULE", SCHEDULE_BOXES, ["chart", "today", "pay-5"]],
  ["BOARDS", BOARDS_BOXES, ["handoff", "readyBtn", "tab-mep", "arrived", "toast"]],
  ["SITE_REPORT", SITE_REPORT_BOXES, ["banner", "toggle", "sync", "tiles", "work"]],
  ["CAMERAS", CAMERAS_BOXES, ["player", "modes", "video", "scrubber"]],
  ["PROCUREMENT", PROCUREMENT_BOXES, ["compare", "q-A", "q-B", "q-C", "check", "chk-cement"]],
  ["SUBCONTRACTORS", SUBCONTRACTORS_BOXES, ["deductions", "net"]],
  ["EQUIPMENT", EQUIPMENT_BOXES, ["m-EQ-01", "kpis", "fuel", "fuelAlert"]],
  ["WORKFORCE", WORKFORCE_BOXES, ["attendance", "langs", "phone"]],
  ["ACCOUNTS", ACCOUNTS_BOXES, ["pkg-frame", "ageing", "cash", "week-3"]],
  ["AUTOMATIONS", AUTOMATIONS_BOXES, ["when", "if", "send", "at", "preview"]],
  ["ASK", ASK_BOXES, ["question", "answer", "looked", "confirm", "confirmBtn"]],
  ["CLIENT_PORTAL", CLIENT_PORTAL_BOXES, ["progress", "todo", "feed", "where", "packages", "approval"]],
];
/** Every box key the tour asks for that a screen no longer exports (empty when all is well; the stage shows it) */
export const TOUR_MISSING_BOXES: readonly string[] = NEEDS.flatMap(([name, B, keys]) => keys.filter((x) => !B[x]).map((x) => `${name}_BOXES.${x}`));

/* ———————————————— cues ———————————————— */

const ringBetween = (t: number, a: number, b: number, id: string): string[] => (t >= a && t < b ? [id] : []);

/** The cursor gliding onto a point, pressing at `tap`, then resting a moment (canvas units) */
function tapCursor(t: number, p: { x: number; y: number }, tap: number): TourCue["cursor"] | undefined {
  if (t < tap - 820 || t >= tap + 640) return undefined;
  const e = camEase(span(t, tap - 820, tap - 120));
  return { x: p.x + 78 * (1 - e), y: p.y + 64 * (1 - e), down: t >= tap - 30 && t < tap + 120 };
}

/* ———————————————— the product scenes ———————————————— */

/** A camera path: where it sits as a shot opens (default: wide, the whole device), then its moves */
type CamPath = { open?: { to: Box; zoom?: number }; keys: readonly Key[]; focus?: { x: number; y: number } };

type ShotOf<I extends ScreenId> = {
  screen: I;
  /** absolute start (ms); a scene's first shot starts with the scene */
  from?: number;
  /** the camera; shots that share one path (the same object) share the camera, so a change of state dissolves in place */
  cam: CamPath;
  /** the screen's intro progress (its cards rising, its figures counting up); default 1, settled */
  p?: (t: number) => number;
  s?: (t: number) => ScreenStates[I];
  cue?: (t: number) => TourCue;
  /** the device's entrance: the site tablet slides in from the right, the phone rises */
  enter?: "slide" | "rise";
};
type Shot = { [I in ScreenId]: ShotOf<I> }[ScreenId];
const shot = <I extends ScreenId>(x: ShotOf<I>): Shot => x as unknown as Shot;

type ProductScene = {
  shots: readonly Shot[];
  /** the caption's place: centred under the device (default), or left under the big words (scene 15) */
  caption?: "left";
  /** drawn beside the device (scene 15's big words) */
  side?: (t: number) => ReactNode;
};

const end = (id: SceneId) => sceneSpan(id)[1];
const intro = (from: number) => (t: number) => span(t, from, from + INTRO);

/* the states the scenes reach, through the screens' own reducers */
const HANDED = boardsReduce(BOARDS_DEFAULT, { type: "handoff", id: HANDOFF.card });
// Time-lapse, then Play: the film is running (the tour steps its days by the "lapse" cue, so the player shows Pause
// and no big Play glyph over the picture; the review, TOUR-3: the days ran under a Play glyph, as if paused)
const LAPSE = camerasReduce(camerasReduce(CAMERAS_DEFAULT, { type: "mode", mode: "timelapse" }), { type: "play" });
const portal = (...steps: Parameters<typeof clientPortalReduce>[1][]): ClientPortalState => steps.reduce(clientPortalReduce, CLIENT_PORTAL_DEFAULT);
const PORTAL_LIVE = portal({ type: "tab", tab: "live" });
const PORTAL_WHERE = portal({ type: "tab", tab: "money" }, { type: "money", view: "where" });
const PORTAL_DONE = portal(
  { type: "tab", tab: "approvals" },
  { type: "approve" },
  ...Array.from({ length: 8 }, (_, i) => ({ type: "digit" as const, d: String((i * 7 + 3) % 10) })),
  { type: "confirm" },
);

/* the boxes each scene aims at */
const T = TODAY_BOXES;
const L = LEADS_BOXES;
const E = ESTIMATE_BOXES;
const G = SCHEDULE_BOXES;
const BD = BOARDS_BOXES;
const SR = SITE_REPORT_BOXES;
const CM = CAMERAS_BOXES;
const PR = PROCUREMENT_BOXES;
const SB = SUBCONTRACTORS_BOXES;
const EQ = EQUIPMENT_BOXES;
const WF = WORKFORCE_BOXES;
const AC = ACCOUNTS_BOXES;
const AU = AUTOMATIONS_BOXES;
const AK = ASK_BOXES;
const CP = CLIENT_PORTAL_BOXES;

/** The schedule's pan: from the chart's early months to the today line, level with the brickwork stage bill */
const PAY5 = pick(G, "pay-5");
// 14 units lower than the bill, so the row of figures above the chart is wholly under the chips' band, not cut by it
const PAN_TO = around(PAY5, 620, 330, -40, 14);
const PAN_FROM: Box = { ...PAN_TO, x: Math.max(pick(G, "chart").x, PAN_TO.x - 560) };

/* the cameras shared by a scene's shots */
const BOARDS_CAM: CamPath = {
  keys: [
    { t: K.boardsCard, to: pick(BD, "handoff"), zoom: 2.05 },
    { t: K.boardsFlyFrom, to: join(pick(BD, "handoff"), pick(BD, "tab-mep")), dur: FOLLOW, ease: easeInOutCubic },
    // at 1.22 the band's foot falls between the board's tabs (under it) and its column heads (whole, below it)
    { t: K.boardsArrived, to: join(pick(BD, "arrived"), pick(BD, "toast")), zoom: 1.22 },
  ],
};
const CAMERAS_CAM: CamPath = {
  keys: [
    { t: K.camPlayer, to: pick(CM, "player") },
    { t: K.camLapseFrom, to: join(pick(CM, "video"), pick(CM, "scrubber")) },
  ],
};
/**
 * The phone, aimed at the right half (the words fill the left): the whole device in frame at every moment, at scale
 * 1, leaning a few pixels toward each tab's main card. At 1.12 it was 765 px tall on the 720 px stage: its top
 * bezel was cut and the frame's foot ran through the tab bar's labels (the review, TOUR-2). At scale 1 the camera
 * keeps a frame inside the stage (camOn's last case), so no tab and no later box can push it out.
 */
const PORTAL_ZOOM = 1;
const PORTAL_CAM: CamPath = {
  open: { to: join(pick(CP, "progress"), pick(CP, "todo")), zoom: PORTAL_ZOOM },
  focus: { x: 985, y: 352 },
  keys: [
    { t: K.portalHome, to: join(pick(CP, "progress"), pick(CP, "todo")), zoom: PORTAL_ZOOM },
    { t: K.portalLive, to: pick(CP, "feed"), zoom: PORTAL_ZOOM },
    { t: K.portalMoney, to: join(pick(CP, "where"), pick(CP, "packages")), zoom: PORTAL_ZOOM },
    { t: K.portalApproved, to: pick(CP, "approval"), zoom: PORTAL_ZOOM },
  ],
};

const WORDS = ["Progress.", "Live.", "Payments.", "Approvals."] as const;
const FAISAL = CLIENTS.faisal.name;

const SCENES: Partial<Record<SceneId, ProductScene>> = {
  today: {
    shots: [
      shot({
        screen: "today",
        cam: {
          keys: [
            { t: K.todayProjects, to: pick(T, "projects") },
            { t: K.todayMoney, to: pick(T, "money") },
            { t: K.todayAlerts, to: pick(T, "alerts"), zoom: 1.85 },
          ],
        },
        p: intro(S.today),
        cue: (t) => ({ ring: ringBetween(t, K.todayPour, end("today"), "al-pour") }),
      }),
    ],
  },
  leads: {
    shots: [
      shot({
        screen: "leads",
        cam: {
          keys: [
            { t: K.leadsBoard, to: pick(L, "board") },
            { t: K.leadsWon, to: join(pick(L, "col-negotiation"), pick(L, "won")), zoom: 1.75 },
          ],
        },
        cue: (t) => ({
          k: { lift: easeInOutCubic(span(t, K.leadsLiftFrom, K.leadsLiftTo)) },
          ring: ringBetween(t, K.leadsWon + 300, K.leadsLiftFrom, "sameer"),
        }),
      }),
      shot({
        screen: "estimate",
        from: K.estimateCut,
        cam: { open: { to: pick(E, "margin"), zoom: 1.9 }, keys: [{ t: K.estimateVersions, to: join(pick(E, "margin"), pick(E, "versions")) }] },
        p: intro(K.estimateCut),
        cue: (t) => ({ ring: ringBetween(t, K.estimateCut + INTRO, K.estimateVersions, "marginFig") }),
      }),
    ],
  },
  schedule: {
    shots: [
      shot({
        screen: "schedule",
        cam: {
          open: { to: PAN_FROM },
          keys: [
            { t: K.schedPan, to: PAN_TO, dur: PAN, ease: easeInOutCubic },
            { t: K.schedPay, to: around(PAY5, 460, 250) },
          ],
        },
        cue: (t) => ({ ring: ringBetween(t, K.schedPay + 300, end("schedule"), "pay-5") }),
      }),
    ],
  },
  boards: {
    shots: [
      shot({
        screen: "boards",
        cam: BOARDS_CAM,
        cue: (t) => {
          const flying = t >= K.boardsFlyFrom && t < K.boardsFlyTo;
          const cursor = tapCursor(t, at(pick(BD, "readyBtn"), 0.5, 0.55), K.boardsTap);
          return {
            ...(flying ? { k: { fly: span(t, K.boardsFlyFrom, K.boardsFlyTo) } } : {}),
            ring: ringBetween(t, K.boardsCard + 400, K.boardsTap, "readyBtn"),
            ...(cursor ? { cursor } : {}),
          };
        },
      }),
      // the card has landed on MEP: the board there, the arrived card and the toast
      shot({ screen: "boards", from: K.boardsFlyTo, cam: BOARDS_CAM, s: () => HANDED }),
    ],
  },
  site: {
    shots: [
      shot({
        screen: "site-report",
        enter: "slide",
        cam: {
          keys: [
            { t: K.siteBanner, to: pick(SR, "banner"), zoom: 1.42 },
            { t: K.siteSyncPush, to: pick(SR, "banner"), zoom: 1.56 },
            { t: K.siteWork, to: join(pick(SR, "tiles"), pick(SR, "work")) },
          ],
        },
        cue: (t) => {
          const cursor = tapCursor(t, at(pick(SR, "toggle"), 0.74, 0.5), K.siteTap);
          return { k: { sync: span(t, K.siteSyncFrom, K.siteSyncTo) }, ...(cursor ? { cursor } : {}) };
        },
      }),
    ],
  },
  cameras: {
    shots: [
      shot({
        screen: "cameras",
        cam: CAMERAS_CAM,
        cue: (t) => {
          const cursor = tapCursor(t, at(pick(CM, "modes"), 0.47, 0.55), K.camTap);
          return cursor ? { cursor } : {};
        },
      }),
      // Time-lapse tapped: nine months in seconds, the marks on the scrubber
      shot({ screen: "cameras", from: K.camTap + 60, cam: CAMERAS_CAM, s: () => LAPSE, cue: (t) => ({ k: { lapse: span(t, K.camLapseFrom, K.camLapseTo) } }) }),
    ],
  },
  procurement: {
    shots: [
      shot({
        screen: "procurement",
        cam: {
          keys: [
            { t: K.procCompare, to: pick(PR, "compare") },
            // 10 units lower than the card, so the screen's title is wholly under the chips' band, not cut by its foot
            { t: K.procCheck, to: around(pick(PR, "check"), pick(PR, "check").w, pick(PR, "check").h, 0, 10), zoom: 2 },
          ],
        },
        cue: (t) => ({
          k: { amber: span(t, K.procAmberFrom, K.procAmberTo) },
          ring: [
            ...ringBetween(t, K.procQuoteA, K.procQuoteB, "q-A"),
            ...ringBetween(t, K.procQuoteB, K.procQuoteC, "q-B"),
            ...ringBetween(t, K.procQuoteC, K.procCheck, "q-C"),
            ...ringBetween(t, K.procAmberTo, end("procurement"), "chk-cement"),
          ],
        }),
      }),
    ],
  },
  subcontractors: {
    shots: [
      shot({
        screen: "subcontractors",
        cam: { keys: [{ t: K.subsDeductions, to: join(pick(SB, "deductions"), pick(SB, "net")) }] },
        cue: (t) => ({ k: { stack: span(t, K.subsStackFrom, K.subsStackTo) }, ring: ringBetween(t, K.subsNet, end("subcontractors"), "net") }),
      }),
    ],
  },
  equipment: {
    shots: [
      shot({
        screen: "equipment",
        cam: {
          keys: [
            { t: K.equipList, to: join(pick(EQ, "m-EQ-01"), pick(EQ, "kpis")) },
            { t: K.equipFuel, to: pick(EQ, "fuel") },
          ],
        },
        p: intro(K.equipList),
        cue: (t) => ({ ring: [...ringBetween(t, K.equipList + 300, K.equipFuel, "m-EQ-01"), ...ringBetween(t, K.equipAlert, end("equipment"), "fuelAlert")] }),
      }),
    ],
  },
  workforce: {
    shots: [
      shot({
        screen: "workforce",
        cam: {
          keys: [
            { t: K.workGangs, to: pick(WF, "attendance"), zoom: 1.85 },
            { t: K.workSlip, to: join(pick(WF, "langs"), pick(WF, "phone")) },
          ],
        },
        cue: (t) => ({ k: { ticks: span(t, K.workTicksFrom, K.workTicksTo) } }),
      }),
    ],
  },
  accounts: {
    shots: [
      shot({
        screen: "accounts",
        cam: {
          keys: [
            { t: K.accFrame, to: around(pick(AC, "pkg-frame"), 440, 300) },
            { t: K.accOwed, to: pick(AC, "ageing") },
            { t: K.accCash, to: pick(AC, "cash"), zoom: 2 },
          ],
        },
        cue: (t) => ({
          k: { line: span(t, K.accLineFrom, K.accLineTo) },
          ring: [...ringBetween(t, K.accFrame + 300, K.accOwed, "pkg-frame"), ...ringBetween(t, K.accLow, end("accounts"), "week-3")],
        }),
      }),
    ],
  },
  automations: {
    shots: [
      shot({
        screen: "automations",
        cam: {
          keys: [
            { t: K.autoRule, to: join(pick(AU, "when"), pick(AU, "at")) },
            { t: K.autoPreview, to: pick(AU, "preview"), zoom: 1.45 },
          ],
        },
        cue: (t) => ({
          k: { preview: span(t, K.autoSlideFrom, K.autoSlideTo) },
          ring: [
            ...ringBetween(t, K.autoWhen, K.autoIf, "when"),
            ...ringBetween(t, K.autoIf, K.autoSend, "if"),
            ...ringBetween(t, K.autoSend, K.autoAt, "send"),
            ...ringBetween(t, K.autoAt, K.autoPreview, "at"),
          ],
        }),
      }),
    ],
  },
  ask: {
    shots: [
      shot({
        screen: "ask",
        cam: {
          keys: [
            { t: K.askQuestion, to: join(pick(AK, "question"), pick(AK, "looked")), zoom: 1.6 },
            { t: K.askLooked, to: pick(AK, "answer") },
            { t: K.askConfirm, to: pick(AK, "confirm") },
          ],
        },
        cue: (t) => {
          const confirmed = t >= K.askTap + 60 ? 1 : 0;
          // the tip lands on the button's right end, so the arrow never lies on its word ("Confirm", then "Undo")
          const cursor = tapCursor(t, at(pick(AK, "confirmBtn"), 0.86, 0.62), K.askTap);
          return {
            k: { typed: span(t, K.askTypedFrom, K.askTypedTo), answer: span(t, K.askAnswerFrom, K.askAnswerTo), confirmed },
            ring: [...ringBetween(t, K.askLooked + 300, K.askConfirm, "looked"), ...(confirmed ? [] : ringBetween(t, K.askConfirm + 300, K.askTap, "confirmBtn"))],
            ...(cursor ? { cursor } : {}),
          };
        },
      }),
    ],
  },
  portal: {
    caption: "left",
    shots: [
      shot({ screen: "client-portal", enter: "rise", cam: PORTAL_CAM }),
      shot({ screen: "client-portal", from: K.portalLive, cam: PORTAL_CAM, s: () => PORTAL_LIVE }),
      shot({ screen: "client-portal", from: K.portalMoney, cam: PORTAL_CAM, s: () => PORTAL_WHERE }),
      shot({ screen: "client-portal", from: K.portalApproved, cam: PORTAL_CAM, s: () => PORTAL_DONE }),
    ],
    side: (t) => <PortalWords t={t} />,
  },
};

/** Scene 15's big words: each lights as its tab opens on the phone, the one before it dims */
function PortalWords({ t }: { t: number }) {
  const starts = [S.portal, K.portalLive, K.portalMoney, K.portalApproved];
  return (
    <>
      <p className={tr.wordsKicker} style={{ opacity: Number(easeOutCubic(span(t, S.portal + 120, S.portal + 520)).toFixed(3)) }}>
        {FAISAL}, in Dubai, on his phone
      </p>
      <ul className={tr.words}>
        {WORDS.map((w, i) => {
          const a = starts[i] + (i === 0 ? 200 : 0);
          const e = easeOutCubic(span(t, a, a + 380));
          const next = starts[i + 1];
          const dim = next === undefined ? 0 : easeOutCubic(span(t, next, next + 320));
          return (
            <li key={w} className={tr.word} style={{ opacity: Number((e * (1 - 0.66 * dim)).toFixed(3)), transform: `translateY(${(14 * (1 - e)).toFixed(1)}px)` }}>
              {w}
            </li>
          );
        })}
      </ul>
    </>
  );
}

/* ———————————————— drawing a shot ———————————————— */

const frameOf = (id: ScreenId): Frame => SCREEN_DEFS[id].frame;

const shotFrom = (id: SceneId, sh: Shot): number => sh.from ?? S[id];

/** The device's entrance offset (px) */
function enterOffset(id: SceneId, sh: Shot, t: number): { x: number; y: number } {
  if (!sh.enter) return { x: 0, y: 0 };
  const from = shotFrom(id, sh);
  const e = easeOutCubic(span(t, from, from + SLIDE));
  return sh.enter === "slide" ? { x: 420 * (1 - e), y: 0 } : { x: 0, y: 110 * (1 - e) };
}

/** The stage geometry of a shot's camera at time t: the frame, its place, the camera, the entrance */
function shotGeometry(id: SceneId, sh: Shot, t: number, wide: boolean) {
  const frame = frameOf(sh.screen);
  const pl = PLACE[frame];
  const c = sh.cam;
  const open = c.open ? camOn(frame, c.open.to, c.open.zoom, c.focus) : WIDE;
  const cam = wide ? WIDE : camAt(frame, open, c.keys, t, c.focus);
  return { frame, pl, cam, off: enterOffset(id, sh, t) };
}

/** One shot: its screen at time t, in its frame, through the camera at time camT (the scene's shared camera, if any) */
function ShotView({ id, i, sh, t, camT, wide }: { id: SceneId; i: number; sh: Shot; t: number; camT: number; wide: boolean }) {
  const { pl, cam, off } = shotGeometry(id, sh, camT, wide);
  // the cursor is drawn on the stage, over the camera (ConstructionTour), so the screen gets the cue without it
  const { cursor: _cursor, ...cue } = sh.cue?.(t) ?? {};
  void _cursor;
  const screen = renderScreen(sh.screen as ScreenId, { uid: `tour-${id}-${i}`, p: clamp01(sh.p?.(t) ?? 1), s: sh.s?.(t) as never, cue, label: null, still: true });
  const style: CSSProperties = {
    left: pl.x,
    top: pl.y,
    width: pl.w,
    transform: `translate(${(cam.tx + off.x).toFixed(2)}px, ${(cam.ty + off.y).toFixed(2)}px) scale(${cam.s.toFixed(4)})`,
  };
  return (
    <div className={tr.frame} style={style}>
      {framed(sh.screen, screen)}
    </div>
  );
}

/** The shot showing at t, and the one before it while the new one fades in over it */
function shotsAt(id: SceneId, sc: ProductScene, t: number): { cur: number; prev?: number; f: number } {
  let cur = 0;
  sc.shots.forEach((sh, i) => {
    if (t >= shotFrom(id, sh)) cur = i;
  });
  const from = shotFrom(id, sc.shots[cur]);
  const f = cur > 0 ? span(t, from, from + FADE) : 1;
  return { cur, prev: cur > 0 && f < 1 ? cur - 1 : undefined, f };
}

const labelOf = (id: ScreenId) => `${SCREEN_DEFS[id].title}${SCREEN_DEFS[id].addOn ? " · add-on" : ""}`;

function ProductLayer({ id, sc, t, wide, captions }: { id: SceneId; sc: ProductScene; t: number; wide: boolean; captions: boolean }) {
  const { cur, prev, f } = shotsAt(id, sc, t);
  const shotCur = sc.shots[cur];
  const shotPrev = prev !== undefined ? sc.shots[prev] : undefined;
  // inside a scene the new shot fades in OVER the last state of the one before; on a shared camera both move as one
  const prevT = shotPrev ? shotFrom(id, shotCur) - 1 : 0;
  const shared = !!shotPrev && shotPrev.cam === shotCur.cam;
  const sameLabel = !!shotPrev && shotPrev.screen === shotCur.screen;
  // the chips' band, as far in as the camera of the shot on top
  const band = wide ? 0 : bandOpacity(frameOf(shotCur.screen), shotGeometry(id, shotCur, t, wide).cam);
  return (
    <>
      {shotPrev && <ShotView id={id} i={prev!} sh={shotPrev} t={prevT} camT={shared ? t : prevT} wide={wide} />}
      <div className={tr.layer} style={f < 1 ? { opacity: Number(f.toFixed(3)) } : undefined}>
        <ShotView id={id} i={cur} sh={shotCur} t={t} camT={t} wide={wide} />
      </div>
      {sc.side?.(t)}
      {!wide && band > 0 && <span className={tr.band} style={band < 1 ? { opacity: Number(band.toFixed(3)) } : undefined} />}
      {!wide && (
        <>
          {shotPrev && !sameLabel && (
            <span className={tr.label} style={{ opacity: Number((1 - f).toFixed(3)) }}>
              {labelOf(shotPrev.screen)}
            </span>
          )}
          <span className={tr.label} style={shotPrev && !sameLabel ? { opacity: Number(f.toFixed(3)) } : undefined}>
            {labelOf(shotCur.screen)}
          </span>
        </>
      )}
      {captions && !wide && <Caption id={id} t={t} from={S[id]} left={sc.caption === "left"} />}
    </>
  );
}

/** The scene's line, at the bottom: it rises in with its scene and leaves with it */
function Caption({ id, t, from, left }: { id: SceneId; t: number; from: number; left?: boolean }) {
  const line = TOUR_LINES[SCENE_ORDER.indexOf(id)];
  if (!line) return null;
  const e = easeOutCubic(span(t, from, from + CAPTION_IN));
  return (
    <div className={`${tr.captionWrap} ${left ? tr.captionLeft : ""}`} style={{ opacity: Number(e.toFixed(3)), transform: `translateY(${(8 * (1 - e)).toFixed(1)}px)` }}>
      <p className={tr.caption}>{line}</p>
    </div>
  );
}

/* ———————————————— the title and end cards ———————————————— */

const { night, amber, white, edge } = LINTORA_COLORS;

/**
 * The lintel builds (brand.md §2.3): the tile scales in from 0.94, the two posts rise from the base, the beam drops
 * onto them and settles, then the word fades in. The same geometry as LintoraLockup (logo-art.ts), drawn in parts.
 */
function LintelBuild({ t, height }: { t: number; height: number }) {
  const tile = easeOutCubic(span(t, K.tileIn, K.tileIn + 220));
  const posts = POSTS.map((_, i) => easeOutCubic(span(t, K.postsIn + i * 80, K.postsIn + i * 80 + 340)));
  const fall = span(t, K.beamDrop, K.beamDrop + 200);
  const settle = span(t, K.beamDrop + 200, K.beamDrop + 380);
  // it falls (speeding up), lands on the posts, presses a unit and comes back to rest
  const beamDy = fall < 1 ? -30 * (1 - fall * fall) : 1.1 * Math.sin(Math.PI * settle);
  const word = easeOutCubic(span(t, K.wordIn, K.wordIn + 460));
  const [bx, by, bw, bh] = BEAM;
  const sc = 0.94 + 0.06 * tile;
  return (
    <svg className={tr.lockup} viewBox={LOCKUP_VIEWBOX} width={Math.round(height * LOCKUP_RATIO)} height={height} aria-hidden focusable={false}>
      <defs>
        <clipPath id="lintora-tour-tile">
          <rect x="0" y="0" width={TILE} height={TILE} rx={TILE_RADIUS} />
        </clipPath>
      </defs>
      <g transform={`translate(0 -830) scale(${TILE_SCALE.toFixed(4)})`}>
        <g opacity={Number(tile.toFixed(3))} transform={`translate(${TILE / 2} ${TILE / 2}) scale(${sc.toFixed(4)}) translate(${-TILE / 2} ${-TILE / 2})`}>
          <rect x="0" y="0" width={TILE} height={TILE} rx={TILE_RADIUS} fill={night} />
          <path d={edgeD(1)} fill={edge} />
          <g clipPath="url(#lintora-tour-tile)">
            {POSTS.map(([x, y, w, h], i) => (
              <rect key={x} x={x} y={(y + h * (1 - posts[i])).toFixed(3)} width={w} height={(h * posts[i]).toFixed(3)} fill={white} />
            ))}
            {t >= K.beamDrop && <rect x={bx} y={(by + beamDy).toFixed(3)} width={bw} height={bh} fill={amber} opacity={Number(span(t, K.beamDrop, K.beamDrop + 70).toFixed(3))} />}
          </g>
        </g>
      </g>
      <path transform={`translate(${(WORD_X - 110 * (1 - word)).toFixed(1)} 0)`} d={WORDMARK} fill={white} opacity={Number(word.toFixed(3))} />
    </svg>
  );
}

function TitleCard({ t, captions }: { t: number; captions: boolean }) {
  const desc = easeOutCubic(span(t, K.descIn, K.descIn + 420));
  return (
    <>
      <div className={tr.card}>
        <LintelBuild t={t} height={124} />
        <p className={tr.descriptor} style={{ opacity: Number(desc.toFixed(3)), transform: `translateY(${(8 * (1 - desc)).toFixed(1)}px)` }}>
          Construction ERP for contractors and builders
        </p>
      </div>
      {captions && <Caption id="title" t={t} from={K.titleLine} />}
    </>
  );
}

function EndCard({ t }: { t: number }) {
  const a = easeOutCubic(span(t, K.endLockup, K.endLockup + 440));
  const b = easeOutCubic(span(t, K.endLine, K.endLine + 440));
  const c = easeOutCubic(span(t, K.endHonest, K.endHonest + 440));
  return (
    <div className={tr.card}>
      <div style={{ opacity: Number(a.toFixed(3)), transform: `translateY(${(10 * (1 - a)).toFixed(1)}px)` }}>
        <LintoraLockup height={96} tone="dark" decorative />
      </div>
      <p className={tr.endLine} style={{ opacity: Number(b.toFixed(3)), transform: `translateY(${(8 * (1 - b)).toFixed(1)}px)` }}>
        {TOUR_LINES[TOUR_LINES.length - 1]}
      </p>
      <p className={tr.honest} style={{ opacity: Number(c.toFixed(3)) }}>
        No construction company runs {PRODUCT} yet. Every screen in this tour is sample data.
      </p>
    </div>
  );
}

/* ———————————————— the stage ———————————————— */

/** The moments the film's sound effects land on (the lead's mix reads them from the stage; Tailora's shape) */
export type TourEvent = { t: number; sfx: string; db?: number; why: string };
export const TOUR_EVENTS: TourEvent[] = [
  ...SCENE_ORDER.slice(1).map((id) => ({ t: sceneSpan(id)[0], sfx: "whoosh_soft", why: `scene: ${id}` })),
  { t: K.beamDrop + 200, sfx: "pop", why: "the beam lands on the posts" },
  { t: K.leadsLiftFrom, sfx: "drag", why: "Sameer T.'s card lifts toward Won" },
  { t: K.boardsTap, sfx: "tap", why: "Ready for MEP" },
  { t: K.boardsFlyFrom, sfx: "drag", why: "the hand-off card flies to MEP" },
  { t: K.siteTap, sfx: "tap", why: "the tablet goes online" },
  { t: K.camTap, sfx: "tap", why: "Time-lapse" },
  { t: K.askTap, sfx: "tap", why: "Confirm: the draft goes to Deepa R." },
  { t: K.portalApproved, sfx: "pop", why: "CO-03 approved" },
].sort((x, y) => x.t - y.t);

export const TOUR_SCENES = Object.fromEntries(SCENE_ORDER.map((id) => [id, sceneSpan(id)])) as Record<SceneId, readonly [number, number]>;

/** The poster's moment (with wide=1): Today settled, before the camera moves in */
export const TOUR_POSTER = K.todayProjects - 120;

function Layer({ id, t, wide, captions }: { id: SceneId; t: number; wide: boolean; captions: boolean }): ReactNode {
  if (id === "title") return <TitleCard t={t} captions={captions && !wide} />;
  if (id === "end") return <EndCard t={t} />;
  const sc = SCENES[id];
  return sc ? <ProductLayer id={id} sc={sc} t={t} wide={wide} captions={captions} /> : null;
}

/** The cursor of the shot showing at t, over everything, in stage pixels (the canvas point through the camera) */
function CursorOver({ id, t, wide }: { id: SceneId; t: number; wide: boolean }) {
  const sc = SCENES[id];
  if (!sc) return null;
  const sh = sc.shots[shotsAt(id, sc, t).cur];
  const c = sh.cue?.(t).cursor;
  if (!c) return null;
  const { pl, cam, off } = shotGeometry(id, sh, t, wide);
  const kk = k(pl);
  const x = pl.x + off.x + cam.tx + cam.s * (pl.sx + kk * c.x);
  const y = pl.y + off.y + cam.ty + cam.s * (pl.sy + kk * c.y);
  return (
    <div className={tr.cursorLayer}>
      <div className={tr.cursorBox}>
        <TourCursor x={x} y={y} down={c.down} />
      </div>
    </div>
  );
}

/**
 * The tour at time t. `wide`: the camera held wide on every frame, no label and no caption (the poster).
 * `captions`: the scene lines at the bottom (default on; off for a recording whose player shows the voice's captions).
 */
export function ConstructionTour({ t, wide = false, captions = true }: { t: number; wide?: boolean; captions?: boolean }) {
  const tt = Math.max(0, Math.min(TOTAL, t));
  const id = sceneAt(tt);
  const [from] = sceneSpan(id);
  const i = SCENE_ORDER.indexOf(id);
  const prev = i > 0 ? SCENE_ORDER[i - 1] : undefined;
  // a crossfade over FADE ms at each scene's start (the previous scene held at its last frame)
  const fade = prev ? span(tt, from, from + FADE) : 1;
  const name = SCENES[id]?.shots[0] ? labelOf(SCENES[id]!.shots[0].screen) : id === "title" ? "title" : "end card";
  return (
    <div className={tr.stage} role="img" aria-label={`${PRODUCT} product tour on sample data: ${name}`}>
      {prev && fade < 1 && (
        <div className={tr.layer} style={{ opacity: Number((1 - fade).toFixed(3)) }}>
          <Layer id={prev} t={from - 1} wide={wide} captions={captions} />
        </div>
      )}
      <div className={tr.layer} style={fade < 1 ? { opacity: Number(fade.toFixed(3)) } : undefined}>
        <Layer id={id} t={tt} wide={wide} captions={captions} />
      </div>
      <CursorOver id={id} t={tt} wide={wide} />
      <span className={tr.sample}>Sample data</span>
    </div>
  );
}
