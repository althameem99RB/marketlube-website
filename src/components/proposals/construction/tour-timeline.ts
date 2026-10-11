/**
 * Lintora's tour timeline: EVERY time the tour uses (ConstructionTour.tsx reads times from this file alone, so the
 * lead re-times the film on the Mac by editing it alone, once the voice-over and the music exist). Times in ms from
 * the film's start. 16 scenes, 157 beats on a 125 BPM grid (a beat every 480 ms), 75.36 seconds
 * (docs/research/construction-2026-10-11/screens.md §4).
 *
 * No voice or music is in the repo: the content's `tour.transcript` holds one line per scene (the captions now, the
 * voice-over script later). When the read exists, set each scene's beats so its line lands inside it, and move the
 * keys (KEYS, written as beats after their scene's start) onto the words they show.
 */

/** One beat at 125 BPM (ms) */
export const BEAT = 480;

/** k beats as ms, rounded */
export const beats = (k: number) => Math.round(k * BEAT);

export type SceneId =
  | "title"
  | "today"
  | "leads"
  | "schedule"
  | "boards"
  | "site"
  | "cameras"
  | "procurement"
  | "subcontractors"
  | "equipment"
  | "workforce"
  | "accounts"
  | "automations"
  | "ask"
  | "portal"
  | "end";

/** Each scene's length in beats, in order (screens.md §4: 8 · 11 · 11 · 9 · 11 · 10 · 11 · 10 · 9 · 8 · 10 · 10 · 10 · 11 · 10 · 8) */
export const SCENE_BEATS: Readonly<Record<SceneId, number>> = {
  title: 8,
  today: 11,
  leads: 11,
  schedule: 9,
  boards: 11,
  site: 10,
  cameras: 11,
  procurement: 10,
  subcontractors: 9,
  equipment: 8,
  workforce: 10,
  accounts: 10,
  automations: 10,
  ask: 11,
  portal: 10,
  end: 8,
};

export const SCENE_ORDER = Object.keys(SCENE_BEATS) as SceneId[];

/** Each scene's start (ms), in order; the film ends at TOTAL */
export const SCENE_STARTS: Readonly<Record<SceneId, number>> = (() => {
  let at = 0;
  const out = {} as Record<SceneId, number>;
  for (const id of SCENE_ORDER) {
    out[id] = beats(at);
    at += SCENE_BEATS[id];
  }
  return out;
})();

/** 157 beats: 75,360 ms */
export const TOTAL = beats(SCENE_ORDER.reduce((n, id) => n + SCENE_BEATS[id], 0));

/** A scene's span [start, end) */
export function sceneSpan(id: SceneId): readonly [number, number] {
  const i = SCENE_ORDER.indexOf(id);
  const next = SCENE_ORDER[i + 1];
  return [SCENE_STARTS[id], next ? SCENE_STARTS[next] : TOTAL];
}

/** The scene at time t */
export function sceneAt(t: number): SceneId {
  let cur: SceneId = "title";
  for (const id of SCENE_ORDER) if (t >= SCENE_STARTS[id]) cur = id;
  return cur;
}

/** The crossfade between two scenes, and the cut inside scene 3 from the leads to the estimate (ms) */
export const FADE = 320;

/** A camera move's length (ms): a fast ease-out onto the box the move names */
export const MOVE = 440;

/** The slow moves (ms): the schedule's pan along the Gantt, and the camera following the hand-off card */
export const PAN = beats(4);
export const FOLLOW = beats(1.75);

/** The tablet sliding in (scene 6) and the phone rising (scene 15) */
export const SLIDE = 600;

/** How long a caption takes to fade in */
export const CAPTION_IN = 260;

/** A screen's intro (its cards rising, figures counting up) where a scene plays it */
export const INTRO = beats(3);

/** A moment `k` beats after scene `id` starts (ms) */
const at = (id: SceneId, k: number) => SCENE_STARTS[id] + beats(k);

/**
 * The moments inside scenes (absolute ms): each camera move, ring, typed text, drag and tap. ConstructionTour.tsx
 * lists each scene's camera keys by these names.
 */
export const KEYS = {
  // 1 · title card: the tile, the posts, the beam, then the word, the descriptor and the line
  tileIn: at("title", 0.5),
  postsIn: at("title", 1),
  beamDrop: at("title", 2),
  wordIn: at("title", 3),
  descIn: at("title", 4),
  titleLine: at("title", 5),

  // 2 · today: the bento rises wide, then the project cards, the money row and the alerts (the pour's hold point)
  todayProjects: at("today", 3),
  todayMoney: at("today", 5.5),
  todayAlerts: at("today", 8),
  todayPour: at("today", 8.75),

  // 3 · leads, then the estimate: the board, Sameer T.'s card lifts toward Won, the cut, the margin counts up
  leadsBoard: at("leads", 0.25),
  leadsWon: at("leads", 1.75),
  leadsLiftFrom: at("leads", 2.25),
  leadsLiftTo: at("leads", 4.5),
  estimateCut: at("leads", 5.5),
  estimateVersions: at("leads", 8.75),

  // 4 · schedule: a slow pan along the Gantt to the today line, then the brickwork stage bill
  schedPan: at("schedule", 0.75),
  schedPay: at("schedule", 5.25),

  // 5 · team boards: the hand-off card, the tap on "Ready for MEP", the flight to the MEP tab, the toast
  boardsCard: at("boards", 0.5),
  boardsTap: at("boards", 2.75),
  boardsFlyFrom: at("boards", 3),
  boardsFlyTo: at("boards", 4.75),
  boardsArrived: at("boards", 5.25),

  // 6 · daily site report: the tablet slides in, the offline banner, the tap on Online, the sync bar fills
  siteBanner: at("site", 1),
  siteTap: at("site", 3.25),
  siteSyncFrom: at("site", 3.5),
  siteSyncPush: at("site", 3.75),
  siteSyncTo: at("site", 6.25),
  siteWork: at("site", 7.25),

  // 7 · site cameras: the live player, the tap on Time-lapse, nine months in seconds
  camPlayer: at("cameras", 0.5),
  camTap: at("cameras", 4),
  camLapseFrom: at("cameras", 4.5),
  camLapseTo: at("cameras", 9.25),

  // 8 · procurement: the three quotes in turn, the pick, then the cement check turns amber
  procCompare: at("procurement", 0.5),
  procQuoteA: at("procurement", 1.25),
  procQuoteB: at("procurement", 2),
  procQuoteC: at("procurement", 2.75),
  procCheck: at("procurement", 5.75),
  procAmberFrom: at("procurement", 6.5),
  procAmberTo: at("procurement", 7.75),

  // 9 · subcontractors: RA-05's deductions stack and the net counts down to its figure
  subsDeductions: at("subcontractors", 0.5),
  subsStackFrom: at("subcontractors", 1.25),
  subsStackTo: at("subcontractors", 6.25),
  subsNet: at("subcontractors", 6.5),

  // 10 · equipment: the backhoe's row and its hours, then its fuel chart, the 9.6 bar ringed
  equipList: at("equipment", 0.5),
  equipFuel: at("equipment", 2.5),
  equipAlert: at("equipment", 3.75),

  // 11 · workforce: the gangs fill with ticks, then the Hindi wage slip on the worker's phone
  workGangs: at("workforce", 0.5),
  workTicksFrom: at("workforce", 1),
  workTicksTo: at("workforce", 4.75),
  workSlip: at("workforce", 5.75),

  // 12 · accounts: frame and slabs in amber, money owed by age, then the cash line dips at week 3
  accFrame: at("accounts", 0.5),
  accOwed: at("accounts", 3.25),
  accCash: at("accounts", 5.5),
  accLineFrom: at("accounts", 6),
  accLineTo: at("accounts", 8.25),
  accLow: at("accounts", 8.25),

  // 13 · automations: When, If, Send, At in turn, then the WhatsApp preview slides up
  autoRule: at("automations", 0.5),
  autoWhen: at("automations", 1.25),
  autoIf: at("automations", 2),
  autoSend: at("automations", 2.75),
  autoAt: at("automations", 3.5),
  autoPreview: at("automations", 5),
  autoSlideFrom: at("automations", 5.25),
  autoSlideTo: at("automations", 7),

  // 14 · Ask Lintora: the question types in, the answer and what it looked up land, a tap on Confirm
  askQuestion: at("ask", 0.5),
  askTypedFrom: at("ask", 0.75),
  askTypedTo: at("ask", 3),
  askAnswerFrom: at("ask", 3.25),
  askAnswerTo: at("ask", 4),
  askLooked: at("ask", 4.25),
  askConfirm: at("ask", 6.25),
  askTap: at("ask", 8.5),

  // 15 · client portal: the phone rises on Home, then Live, then Money with where the money went, then CO-03 approved
  portalHome: at("portal", 0.75),
  portalLive: at("portal", 2.5),
  portalMoney: at("portal", 5),
  portalApproved: at("portal", 7.5),

  // 16 · end card: the white lockup, the line, the honest line
  endLockup: at("end", 0.5),
  endLine: at("end", 1.5),
  endHonest: at("end", 2.5),
} as const;
