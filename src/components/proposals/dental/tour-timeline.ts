/**
 * Odanta's tour timeline: EVERY time the tour uses (src/components/proposals/dental/DentalTour.tsx reads
 * times from this file alone). Times in ms from the film's start.
 *
 * GENERATED on 11 Oct 2026 by ~/marketlube-video/odanta-tour/film/gen_timeline.py from the recorded
 * voice-over (vo/timings.json: Gemini TTS, voice Puck, 16 lines) and the bed's beat grid
 * (music/beats.json). Change the script and run it again; do not edit the numbers by hand.
 *
 * The grid is the bed's own ("Razor Edge" at 121.998 BPM: a beat every 491.81 ms, a bar every
 * 1,967.25 ms). Every scene starts on a beat (SCENE_BEATS): the drop (bar 4, beat 12) is the dashboard
 * reveal, and Odanta Voice (bar 8), Automations (bar 24), Ask Odanta (bar 27) and the end card (bar 33,
 * the final hit) start on downbeats. 138 beats, 67.87 s (plan §8.4): the recorded read is 61.7 s end to
 * end, so the plan's grid holds and plan §8.12 is not needed.
 *
 * LINES: the 16 voice lines of plan §8.3, each with where its file starts (at), its length (dur), its
 * speech (speech) and its words: the word as spoken, its measured acoustic onset (onset_ms, which the
 * zooms key to) and its end. Each line starts where the voice step's test mix placed it (the placement
 * both speech-to-text ears passed), except four:
 *   1-1 (0.22 to 0.56 s): 0.34 s later: 'Odanta' starts at 1.15 s, after the mark's crown (0.49 s) and
 *     roots (0.98 s) and their two taps, so the wordmark lands on the word in the logo's order and no
 *     effect sits on the brand word.
 *   3-1 (9.96 to 9.80 s): 0.16 s earlier (0.19 s after line 2-1 ends): 'unpaid bills' ends 0.11 s after
 *     the bar 8 downbeat, not 0.27 s into Odanta Voice, and the tap on 'Let AI call now' has room
 *     before the wipe.
 *   4-1 (14.22 to 14.56 s): 0.34 s later (the hand-over's third way): the soft phone ring plays in the
 *     clear after line 3-1 (13.90 to 14.60 s), as the call card appears, and ends before 'Odanta'
 *     (14.65 s).
 *   4-2 (17.09 to 17.43 s): 0.34 s later, with line 4-1 (the same 0.15 s between the two files).
 * "Built for your clinic, by Marketlube" keeps its place: "Marketlube" starts at 64.77 s, after the
 * final hit has rung out (64.45 s), so the brand word is heard dry.
 */

/** One beat of the bed (ms) */
export const BEAT = 491.8113;

/** A beat's start (ms), rounded to the ms */
export const beat = (k: number) => Math.round(k * BEAT);

/** Each scene's first beat, then the film's last (scene n runs from SCENE_BEATS[n - 1] to SCENE_BEATS[n]) */
export const SCENE_BEATS = [0, 12, 20, 28, 47, 54, 61, 69, 77, 84, 92, 104, 119, 128, 138] as const;

/**
 * Scene starts and ends: 1 title card · 2 clinic dashboard (the drop) · 3 today's follow-ups · 4 Odanta
 * Voice · 5 calendar · 6 patients · 7 chart and plan · 8 bills · 9 accounts · 10 stock · 11 automations ·
 * 12 Ask Odanta · 13 patient app · 14 end card (the final hit)
 */
export const SCENES: Readonly<Record<number, readonly [number, number]>> = Object.fromEntries(
  SCENE_BEATS.slice(0, -1).map((b, i) => [i + 1, [beat(b), beat(SCENE_BEATS[i + 1])] as const]),
);

/** The film's length: 138 beats, 67,870 ms */
export const TOTAL = beat(SCENE_BEATS[SCENE_BEATS.length - 1]);
/** The drop: the dashboard reveal (bar 4) */
export const DROP = SCENES[2][0];
/** The final hit: the end card (bar 33); the bed rings out to silence by HIT + 1,500 */
export const HIT = SCENES[14][0];

export type Line = {
  id: string;
  text: string;
  /** where the line's file starts in the film */
  at: number;
  /** the file's length */
  dur: number;
  /** the voice inside it: first sound to last */
  speech: readonly [number, number];
  /** each word: the word as spoken (no punctuation), its start (the measured onset) and its end */
  words: readonly (readonly [string, number, number])[];
};

/** The 16 voice lines (plan §8.3) with the recorded read's word times; see the head of this file */
export const LINES: readonly Line[] = [
  { id: "1-1", text: "Meet Odanta! Your dental clinic, from the first call to the next visit.", at: 560, dur: 4380, speech: [640, 4860], words: [["Meet", 645, 1040], ["Odanta", 1145, 1920], ["Your", 2170, 2320], ["dental", 2340, 2720], ["clinic", 2645, 3120], ["from", 2945, 3200], ["the", 3220, 3520], ["first", 3375, 3680], ["call", 3605, 3920], ["to", 4040, 4160], ["the", 4145, 4240], ["next", 4230, 4400], ["visit", 4475, 4860]] },
  { id: "2-1", text: "Every chair, every visit, today's collections, at a glance.", at: 6022, dur: 3750, speech: [6102, 9692], words: [["Every", 6102, 6422], ["chair", 6477, 6822], ["every", 6967, 7302], ["visit", 7312, 7702], ["today's", 7807, 8342], ["collections", 8247, 8902], ["at", 8812, 9142], ["a", 9182, 9302], ["glance", 9282, 9692]] },
  { id: "3-1", text: "One follow-up list: confirmations, recalls and unpaid bills.", at: 9800, dur: 4160, speech: [9880, 13880], words: [["One", 9920, 10360], ["follow-up", 10210, 10760], ["list", 10775, 11080], ["confirmations", 11320, 12040], ["recalls", 12170, 12680], ["and", 12755, 12920], ["unpaid", 12950, 13400], ["bills", 13455, 13880]] },
  { id: "4-1", text: "Odanta Voice answers calls and makes them too.", at: 14560, dur: 2720, speech: [14640, 17200], words: [["Odanta", 14645, 15280], ["Voice", 15200, 15600], ["answers", 15585, 16000], ["calls", 16040, 16480], ["and", 16445, 16640], ["makes", 16590, 16800], ["them", 16850, 16960], ["too", 16950, 17200]] },
  { id: "4-2", text: "It says it's an AI, books the visit, and hands over to your team.", at: 17430, dur: 3460, speech: [17510, 20810], words: [["It", 17480, 17750], ["says", 17660, 17910], ["it's", 17950, 18310], ["an", 18120, 18390], ["AI", 18330, 18630], ["books", 18905, 19110], ["the", 19145, 19350], ["visit", 19280, 19590], ["and", 19610, 19830], ["hands", 19780, 20070], ["over", 20040, 20230], ["to", 20260, 20390], ["your", 20380, 20550], ["team", 20525, 20810]] },
  { id: "5-1", text: "It lands in your calendar. Drag to move.", at: 23235, dur: 2670, speech: [23315, 25825], words: [["It", 23315, 23555], ["lands", 23415, 23795], ["in", 23805, 23955], ["your", 23915, 24115], ["calendar", 24010, 24595], ["Drag", 24765, 25315], ["to", 25270, 25395], ["move", 25330, 25825]] },
  { id: "6-1", text: "Alerts, family and history for every patient.", at: 26678, dur: 2720, speech: [26758, 29318], words: [["Alerts", 26758, 27318], ["family", 27383, 27638], ["and", 27838, 27958], ["history", 27938, 28278], ["for", 28368, 28598], ["every", 28553, 28678], ["patient", 28903, 29318]] },
  { id: "7-1", text: "Chart the teeth, plan the treatment, send the estimate.", at: 30120, dur: 2870, speech: [30200, 32910], words: [["Chart", 30200, 30440], ["the", 30490, 30680], ["teeth", 30570, 30920], ["plan", 31030, 31240], ["the", 31320, 31560], ["treatment", 31400, 31880], ["send", 31885, 32360], ["the", 32365, 32440], ["estimate", 32515, 32910]] },
  { id: "8-1", text: "Take an advance, then part payments. Balance? Always clear.", at: 34055, dur: 3790, speech: [34135, 37765], words: [["Take", 34140, 34375], ["an", 34315, 34615], ["advance", 34515, 34855], ["then", 35005, 35255], ["part", 35225, 35415], ["payments", 35460, 35895], ["Balance", 36275, 36695], ["Always", 36840, 37175], ["clear", 37325, 37765]] },
  { id: "9-1", text: "Expenses, money owed and profit, in one view.", at: 37989, dur: 3060, speech: [38069, 40969], words: [["Expenses", 38069, 38789], ["money", 38859, 39189], ["owed", 39119, 39429], ["and", 39604, 39749], ["profit", 39689, 40069], ["in", 40149, 40389], ["one", 40319, 40549], ["view", 40589, 40969]] },
  { id: "10-1", text: "Medicine stock and expiry dates, in view.", at: 41432, dur: 2630, speech: [41512, 43982], words: [["Medicine", 41512, 41992], ["stock", 41937, 42232], ["and", 42277, 42472], ["expiry", 42472, 43032], ["dates", 43062, 43192], ["in", 43287, 43592], ["view", 43532, 43982]] },
  { id: "11-1", text: "Automations send reminders and next-visit follow-ups by WhatsApp, SMS, email or AI call.", at: 45367, dur: 5900, speech: [45447, 51187], words: [["Automations", 45447, 46167], ["send", 46082, 46407], ["reminders", 46387, 46887], ["and", 46977, 47127], ["next-visit", 47097, 47687], ["follow-ups", 47747, 48327], ["by", 48282, 48407], ["WhatsApp", 48437, 48967], ["SMS", 49072, 49607], ["email", 49882, 50167], ["or", 50407, 50567], ["AI", 50567, 50807], ["call", 50847, 51187]] },
  { id: "12-1", text: "Ask Odanta: who missed a recall? It answers from your records, and acts only when you confirm.", at: 51367, dur: 4930, speech: [51447, 56217], words: [["Ask", 51452, 51687], ["Odanta", 51712, 52327], ["who", 52452, 52567], ["missed", 52607, 52887], ["a", 52787, 52967], ["recall", 53027, 53367], ["It", 53472, 53687], ["answers", 53612, 54007], ["from", 54082, 54327], ["your", 54257, 54407], ["records", 54377, 54887], ["and", 54787, 55047], ["acts", 54952, 55287], ["only", 55272, 55447], ["when", 55467, 55527], ["you", 55637, 55767], ["confirm", 55807, 56217]] },
  { id: "13-1", text: "Patients get their own app: visits, prescriptions and bills.", at: 58646, dur: 3470, speech: [58726, 62036], words: [["Patients", 58731, 59206], ["get", 59211, 59526], ["their", 59356, 59606], ["own", 59526, 59766], ["app", 59701, 60006], ["visits", 60286, 60646], ["prescriptions", 60871, 61366], ["and", 61541, 61606], ["bills", 61626, 62036]] },
  { id: "14-1", text: "Built for your clinic, by Marketlube.", at: 63222, dur: 2530, speech: [63302, 65672], words: [["Built", 63312, 63782], ["for", 63517, 63942], ["your", 63822, 64102], ["clinic", 64022, 64502], ["by", 64497, 64742], ["Marketlube", 64767, 65672]] },
  { id: "14-2", text: "Start your project today.", at: 65902, dur: 1180, speech: [65982, 67002], words: [["Start", 65987, 66302], ["your", 66262, 66382], ["project", 66417, 66782], ["today", 66697, 67002]] },
];

/** A voice line by id ("4-2") */
export function lineOf(id: string): Line {
  const line = LINES.find((l) => l.id === id);
  if (!line) throw new Error(`no line ${id}`);
  return line;
}

/** When a word of a line starts (its nth match, 0-based), or ends: W("2-1", "every", 1) */
export function W(id: string, word: string, nth = 0, edge: "start" | "end" = "start"): number {
  const hits = lineOf(id).words.filter((w) => w[0].toLowerCase() === word.toLowerCase());
  const w = hits[nth];
  if (!w) throw new Error(`no word "${word}" (${nth}) in line ${id}`);
  return edge === "start" ? w[1] : w[2];
}
