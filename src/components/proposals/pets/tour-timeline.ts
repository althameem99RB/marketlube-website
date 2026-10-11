/**
 * Tailora's tour timeline: EVERY time the tour uses (TailoraTour.tsx reads times from this file alone, so the lead
 * re-times the film on the Mac by editing it alone, once the voice-over and the music exist). Times in ms from the
 * film's start. 14 scenes, 71 seconds (docs/research/pets-2026-10-11/screens.md §3).
 *
 * No voice or music is in the repo: the content's `tour.transcript` holds one line per scene (the captions now, the
 * voice-over script later). When the read exists, set each scene's start so its line lands inside it, and move the
 * keys (KEYS) onto the words they show.
 */

export type SceneId =
  | "title"
  | "today"
  | "voice"
  | "calendar"
  | "pet"
  | "visit"
  | "grooming"
  | "boarding"
  | "money"
  | "shop"
  | "automations"
  | "ask"
  | "app"
  | "end";

/** Each scene's start (ms), in order; the film ends at TOTAL */
export const SCENE_STARTS: Readonly<Record<SceneId, number>> = {
  title: 0,
  today: 4200,
  voice: 10200,
  calendar: 16200,
  pet: 21200,
  visit: 26000,
  grooming: 31000,
  boarding: 36000,
  money: 41000,
  shop: 46000,
  automations: 51000,
  ask: 56000,
  app: 62500,
  end: 67000,
};

export const TOTAL = 71000;

export const SCENE_ORDER = Object.keys(SCENE_STARTS) as SceneId[];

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

/** The crossfade between two scenes (ms) */
export const FADE = 320;

/** A camera move's length (ms) and its lead before the moment it shows */
export const MOVE = 420;

/**
 * The moments inside scenes (absolute ms): each camera move, typed text, drag and tap. The camera keys are listed
 * per scene in TailoraTour.tsx by these names.
 */
export const KEYS = {
  // title card
  tileIn: 200,
  padIn: 450,
  toesIn: 750,
  wordIn: 1150,
  taglineFrom: 1650,
  taglineTo: 3100,
  // today
  todayServices: 5200,
  todayKennels: 6900,
  todayFollow: 8300,
  // voice
  voiceLinesFrom: 10500,
  voiceLinesTo: 13900,
  voiceOpening: 10900,
  voiceBooked: 12600,
  voiceHandover: 14300,
  // calendar
  calBellaFrom: 16700,
  calBellaTo: 17300,
  calBella: 17000,
  calDragFrom: 18900,
  calDragTo: 19900,
  calDaisy: 18500,
  // pet record
  petWeight: 21900,
  petAlerts: 23300,
  petVaccines: 24600,
  // visit notes
  visitVitals: 26700,
  visitAssessment: 28000,
  visitGrid: 29400,
  // grooming
  groomCoco: 31700,
  groomMoveFrom: 32900,
  groomMoveTo: 33800,
  groomDry: 33500,
  // boarding
  boardK4: 36700,
  boardFeeding: 38100,
  boardReport: 39400,
  // money
  moneySheet: 41700,
  moneyDeposit: 43000,
  moneyQr: 44300,
  // shop
  shopCounter: 46700,
  shopCart: 48000,
  shopPay: 49300,
  // automations
  autoRow: 51700,
  autoChain: 52900,
  autoLogFrom: 54000,
  autoLogTo: 55200,
  // ask
  askTypedFrom: 56600,
  askTypedTo: 58200,
  askAnswerFrom: 58500,
  askAnswerTo: 59000,
  askConfirmZoom: 59600,
  askTap: 61100,
  // app
  appPhoto: 63200,
  appActions: 65000,
  // end card
  endLockup: 67300,
  endLine: 68100,
  endCta: 69000,
} as const;
