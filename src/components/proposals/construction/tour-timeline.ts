/**
 * Lintora's tour timeline: EVERY time the tour uses (ConstructionTour.tsx reads times from this file alone). Times in
 * ms from the film's start. 16 scenes, 162 beats on a 125 BPM grid (a beat every 480 ms), 77.76 seconds.
 *
 * Timed to the recorded voice-over (18 Nov 2026: Gemini TTS, Puck, ~/marketlube-video/lintora-tour/vo, one line per
 * scene, each word's time from a forced alignment) and to the music bed ("Take this Higher", Mixkit, 124 BPM played
 * at 125): the bed's downbeats fall on beats 2, 6, 10 ... so scene 2 (beat 10, the drop after the quiet intro), the
 * procurement scene (beat 74, the second drop) and the end card (beat 154, the track's own ending) each start on a
 * downbeat. LINE_AT is where each scene's line starts; the keys (KEYS, beats after their scene's start) sit on the
 * words they show: a camera move starts about two beats' worth of a move (MOVE) before its word.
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

/**
 * Each scene's length in beats, in order (screens.md §4 planned 8 · 11 · 11 · 9 · 11 · 10 · 11 · 10 · 9 · 8 · 10 · 10 ·
 * 10 · 11 · 10 · 8; the voice-over moved the title to 10, the site report to 11, RA-05 to 10 and the portal to 11)
 */
export const SCENE_BEATS: Readonly<Record<SceneId, number>> = {
  title: 10,
  today: 11,
  leads: 11,
  schedule: 9,
  boards: 11,
  site: 11,
  cameras: 11,
  procurement: 10,
  subcontractors: 10,
  equipment: 8,
  workforce: 10,
  accounts: 10,
  automations: 10,
  ask: 11,
  portal: 11,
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

/** 162 beats: 77,760 ms */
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
 * Where each scene's voice-over line starts (absolute ms; the mix places vo/lines/NN.wav here). Half a beat into each
 * scene, so the line starts as the crossfade ends; the title's after the lintel has built ("Lintora" lands as the
 * word fades in), the end card's as its line rises.
 */
export const LINE_AT: Readonly<Record<SceneId, number>> = Object.fromEntries(
  SCENE_ORDER.map((id) => [id, id === "title" ? 950 : id === "end" ? at("end", 1.5) : at(id, 0.5)]),
) as Record<SceneId, number>;

/**
 * The moments inside scenes (absolute ms): each camera move, ring, typed text, drag and tap. ConstructionTour.tsx
 * lists each scene's camera keys by these names. The words they land on are in the comments (the line's words, as
 * the voice says them).
 */
export const KEYS = {
  // 1 · title card: the tile, the posts, the beam, then the word on "Lintora", the descriptor on "one system"
  tileIn: at("title", 0.25),
  postsIn: at("title", 0.75),
  beamDrop: at("title", 1.5),
  wordIn: at("title", 2.5),
  descIn: at("title", 4.5),
  titleLine: at("title", 4.5),

  // 2 · today: the bento rises wide, then the project cards ("every team"), the money row ("every bill") and the
  // alerts (the pour's hold point) after "one screen"
  todayProjects: at("today", 3),
  todayMoney: at("today", 4.5),
  todayAlerts: at("today", 7),
  todayPour: at("today", 7.75),

  // 3 · leads, then the estimate: the board on "an enquiry", Sameer T.'s card lifts toward Won on "becomes a site
  // visit", the cut to the estimate on "a BOQ", the margin counts up on "and a quote"
  leadsBoard: at("leads", 0.25),
  leadsWon: at("leads", 1.75),
  leadsLiftFrom: at("leads", 2.25),
  leadsLiftTo: at("leads", 4.5),
  estimateCut: at("leads", 5.5),
  estimateVersions: at("leads", 8.75),

  // 4 · schedule: a slow pan along the Gantt on "the estimate becomes the budget", then the brickwork stage bill on
  // "and schedule"
  schedPan: at("schedule", 0.75),
  schedPay: at("schedule", 5.25),

  // 5 · team boards: the hand-off card on "its own board", the tap on "Ready for MEP" on "Civil hands", the flight
  // lands on the MEP tab on "MEP", the toast on "in one tap"
  boardsCard: at("boards", 0.5),
  boardsTap: at("boards", 4.25),
  boardsFlyFrom: at("boards", 4.5),
  boardsFlyTo: at("boards", 6.25),
  boardsArrived: at("boards", 6.75),

  // 6 · daily site report: the tablet slides in with the report ("file the daily report on a tablet"), the offline
  // banner on "even offline", then the tap on Online and the sync bar fills to "All sent" (no move to the work tiles:
  // siteWork sits on the scene's last instant, which is the next scene's first, so the camera never starts it)
  siteBanner: at("site", 5.25),
  siteTap: at("site", 7),
  siteSyncFrom: at("site", 7.25),
  siteSyncPush: at("site", 7.5),
  siteSyncTo: at("site", 9.5),
  siteWork: at("site", 11),

  // 7 · site cameras: the live player on "live", the tap on Time-lapse before "or nine months", which plays through
  // "in seconds"
  camPlayer: at("cameras", 1),
  camTap: at("cameras", 4.25),
  camLapseFrom: at("cameras", 4.75),
  camLapseTo: at("cameras", 9.25),

  // 8 · procurement: the three quotes in turn on "compare quotes, send the order", then the cement check on "catch
  // cement" turning amber on "waste"
  procCompare: at("procurement", 0.5),
  procQuoteA: at("procurement", 1.25),
  procQuoteB: at("procurement", 2),
  procQuoteC: at("procurement", 2.75),
  procCheck: at("procurement", 4.5),
  procAmberFrom: at("procurement", 5.25),
  procAmberTo: at("procurement", 6.5),

  // 9 · subcontractors: RA-05's deductions stack on "retention, advance and TDS", the net counts on "for you"
  subsDeductions: at("subcontractors", 0.5),
  subsStackFrom: at("subcontractors", 2.5),
  subsStackTo: at("subcontractors", 7),
  subsNet: at("subcontractors", 7.25),

  // 10 · equipment: the backhoe's row and its hours on "where it is, its hours", then its fuel chart on "its fuel",
  // the 9.6 bar ringed
  equipList: at("equipment", 0.5),
  equipFuel: at("equipment", 4.5),
  equipAlert: at("equipment", 5.5),

  // 11 · workforce: the gangs fill with ticks on "attendance by gang", then the wage slip on "wage slips"
  workGangs: at("workforce", 0.5),
  workTicksFrom: at("workforce", 0.75),
  workTicksTo: at("workforce", 2.75),
  workSlip: at("workforce", 3),

  // 12 · accounts: frame and slabs in amber on "cost by package", money owed on "money owed", the cash line on
  // "cash for eight weeks", dipping at week 3
  accFrame: at("accounts", 0.5),
  accOwed: at("accounts", 2.75),
  accCash: at("accounts", 4.25),
  accLineFrom: at("accounts", 5),
  accLineTo: at("accounts", 7.25),
  accLow: at("accounts", 7.25),

  // 13 · automations: When, If, Send, At in turn ("send WhatsApp updates"), then the WhatsApp preview slides up on
  // "to clients, staff and suppliers"
  autoRule: at("automations", 0.5),
  autoWhen: at("automations", 1.25),
  autoIf: at("automations", 2),
  autoSend: at("automations", 2.75),
  autoAt: at("automations", 3.5),
  autoPreview: at("automations", 4.25),
  autoSlideFrom: at("automations", 4.5),
  autoSlideTo: at("automations", 6.25),

  // 14 · Ask Lintora: the question types in on "ask a question in plain words", the answer and what it looked up
  // land, Confirm on "it acts only when you confirm", then the tap
  askQuestion: at("ask", 0.5),
  askTypedFrom: at("ask", 0.75),
  askTypedTo: at("ask", 3),
  askAnswerFrom: at("ask", 3.25),
  askAnswerTo: at("ask", 4),
  askLooked: at("ask", 4.25),
  askConfirm: at("ask", 5),
  askTap: at("ask", 6.75),

  // 15 · client portal: the phone rises on Home ("progress"), then Live ("live work"), then Money ("payments and
  // where the money went"), then CO-03 approved
  portalHome: at("portal", 0.75),
  portalLive: at("portal", 2.75),
  portalMoney: at("portal", 4.5),
  portalApproved: at("portal", 8.25),

  // 16 · end card: the white lockup, the line (the voice says it), the honest line
  endLockup: at("end", 0.5),
  endLine: at("end", 1.5),
  endHonest: at("end", 4),
} as const;
