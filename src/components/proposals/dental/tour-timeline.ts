/**
 * Odanta's tour timeline: EVERY time the tour uses (src/components/proposals/dental/DentalTour.tsx reads
 * times from this file alone, so lane M re-times the film by editing it alone). Times in ms from the
 * film's start.
 *
 * The grid is the bed's own ("Razor Edge" at 121.998 BPM: a beat every 491.81 ms, a bar every
 * 1,967.25 ms; ~/marketlube-video/odanta-tour/music/beats.json). Every scene starts on a beat
 * (SCENE_BEATS): the drop (bar 4, beat 12) is the dashboard reveal, and Odanta Voice (bar 8), Automations
 * (bar 24), Ask Odanta (bar 27) and the end card (bar 33, the final hit) start on downbeats. 138 beats,
 * 67.87 s (plan §8.4).
 *
 * LINES: the 16 voice lines of plan §8.3, each with where its file starts (at), its length (dur), its
 * speech (speech) and its words (word, start, end). DRAFT (11 Oct 2026, lane J): the words are the
 * Kokoro scratch read's (vo/timings-scratch.json: each word's measured onset and its end) laid into the
 * plan's scenes so the zoom words land on plan §8.4's draft keys ("chair" 6.5 s, "visit" 7.2 s,
 * "collections" 7.9 s ...), the other words spread between the keys in proportion to the scratch read
 * (the scratch pace before the first key and after the last; generator: the scratchpad's
 * lane-j/gen_lines.py). Two keys moved from the plan's figures: "Odanta" in line 1-1 sits at 1.25 s, not
 * about 0.6 s, so the mark's crown and roots taps (0.49 s and 0.98 s) don't land on the word (plan §8.9:
 * nothing on "Odanta") and the mark builds in the logo's order (crown, roots, then the wordmark on the
 * word); line 14-1 starts at 64.62 s, after the final hit rings out (64.45 s), so "Built for your clinic,
 * by Marketlube" is heard dry. Lane M replaces LINES with the real read's onsets (vo/timings.json,
 * onset_ms) and, if the read runs long or short, the scene beats (plan §8.12).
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
  /** each word: the word as spoken (no punctuation), its start (onset) and its end */
  words: readonly (readonly [string, number, number])[];
};

/** The 16 voice lines (plan §8.3); DRAFT word times, see the head of this file */
export const LINES: readonly Line[] = [
  { id: "1-1", text: "Meet Odanta! Your dental clinic, from the first call to the next visit.", at: 970, dur: 3730, speech: [1050, 4620], words: [["Meet", 1035, 1210], ["Odanta", 1250, 1770], ["Your", 1880, 2090], ["dental", 2015, 2490], ["clinic", 2355, 2810], ["from", 2825, 3050], ["the", 2975, 3210], ["first", 3080, 3370], ["call", 3305, 3530], ["to", 3585, 3770], ["the", 3705, 3850], ["next", 3800, 4010], ["visit", 4085, 4490]] },
  { id: "2-1", text: "Every chair, every visit, today's collections, at a glance.", at: 6175, dur: 3130, speech: [6255, 9225], words: [["Every", 6250, 6495], ["chair", 6500, 6837], ["every", 6911, 7093], ["visit", 7200, 7468], ["today's", 7575, 7975], ["collections", 7900, 8375], ["at", 8485, 8615], ["a", 8575, 8695], ["glance", 8635, 9015]] },
  { id: "3-1", text: "One follow-up list: confirmations, recalls and unpaid bills.", at: 10175, dur: 2915, speech: [10255, 13010], words: [["One", 10250, 10495], ["follow-up", 10500, 10849], ["list", 10800, 11119], ["confirmations", 11100, 11419], ["recalls", 11500, 11847], ["and", 11983, 12060], ["unpaid", 12000, 12460], ["bills", 12465, 12860]] },
  { id: "4-1", text: "Odanta Voice answers calls and makes them too.", at: 14010, dur: 2600, speech: [14090, 16530], words: [["Odanta", 14090, 14570], ["Voice", 14345, 14827], ["answers", 14700, 15291], ["calls", 15128, 15661], ["and", 15534, 15840], ["makes", 15800, 16000], ["them", 15910, 16160], ["too", 16125, 16400]] },
  { id: "4-2", text: "It says it's an AI, books the visit, and hands over to your team.", at: 17485, dur: 4145, speech: [17565, 21550], words: [["It", 17565, 17664], ["says", 17600, 17890], ["it's", 18017, 18342], ["an", 18229, 18456], ["AI", 18342, 18795], ["books", 19000, 19481], ["the", 19395, 19711], ["visit", 19582, 20056], ["and", 20063, 20370], ["hands", 20300, 20530], ["over", 20550, 20770], ["to", 20770, 20930], ["your", 20830, 21090], ["team", 21045, 21330]] },
  { id: "5-1", text: "It lands in your calendar. Drag to move.", at: 23500, dur: 2700, speech: [23580, 26120], words: [["It", 23580, 23764], ["lands", 23700, 24151], ["in", 24086, 24279], ["your", 24247, 24408], ["calendar", 24416, 25150], ["Drag", 25100, 25710], ["to", 25560, 25870], ["move", 25840, 25950]] },
  { id: "6-1", text: "Alerts, family and history for every patient.", at: 26725, dur: 2615, speech: [26803, 29260], words: [["Alerts", 26800, 27278], ["family", 27200, 27693], ["and", 27563, 27980], ["history", 27900, 28300], ["for", 28285, 28540], ["every", 28365, 28620], ["patient", 28640, 29180]] },
  { id: "7-1", text: "Chart the teeth, plan the treatment, send the estimate.", at: 30640, dur: 3040, speech: [30720, 33600], words: [["Chart", 30725, 30880], ["the", 30905, 31067], ["teeth", 31000, 31471], ["plan", 31513, 32006], ["the", 31866, 32184], ["treatment", 32000, 32453], ["send", 32654, 32899], ["the", 32827, 33070], ["estimate", 33000, 33470]] },
  { id: "8-1", text: "Take an advance, then part payments. Balance? Always clear.", at: 34540, dur: 3160, speech: [34620, 37620], words: [["Take", 34615, 34780], ["an", 34790, 34860], ["advance", 34900, 35263], ["then", 35438, 35660], ["part", 35600, 35740], ["payments", 35785, 36140], ["Balance", 36300, 36700], ["Always", 36730, 37020], ["clear", 37100, 37500]] },
  { id: "9-1", text: "Expenses, money owed and profit, in one view.", at: 37970, dur: 2720, speech: [38050, 40610], words: [["Expenses", 38100, 38477], ["money", 38660, 38832], ["owed", 38800, 39341], ["and", 39405, 39560], ["profit", 39500, 39880], ["in", 39840, 40040], ["one", 40010, 40200], ["view", 40190, 40440]] },
  { id: "10-1", text: "Medicine stock and expiry dates, in view.", at: 41530, dur: 2335, speech: [41613, 43785], words: [["Medicine", 41600, 42031], ["stock", 41992, 42450], ["and", 42391, 42645], ["expiry", 42600, 43045], ["dates", 42940, 43285], ["in", 43230, 43525], ["view", 43435, 43685]] },
  { id: "11-1", text: "Automations send reminders and next-visit follow-ups by WhatsApp, SMS, email or AI call.", at: 45270, dur: 5075, speech: [45350, 50265], words: [["Automations", 45345, 45990], ["send", 45870, 46230], ["reminders", 46200, 46703], ["and", 46703, 46931], ["next-visit", 46900, 47372], ["follow-ups", 47317, 47813], ["by", 47786, 47876], ["WhatsApp", 47900, 48274], ["SMS", 48341, 48782], ["email", 48870, 49064], ["or", 49194, 49365], ["AI", 49300, 49685], ["call", 49665, 49925]] },
  { id: "12-1", text: "Ask Odanta: who missed a recall? It answers from your records, and acts only when you confirm.", at: 51330, dur: 6460, speech: [51412, 57710], words: [["Ask", 51400, 51608], ["Odanta", 51663, 52294], ["who", 52392, 52490], ["missed", 52514, 52980], ["a", 52735, 53078], ["recall", 53053, 53469], ["It", 53641, 53874], ["answers", 53800, 54346], ["from", 54390, 54700], ["your", 54582, 54819], ["records", 54730, 55527], ["and", 55298, 55763], ["acts", 55549, 56236], ["only", 56103, 56472], ["when", 56487, 56826], ["you", 56834, 57010], ["confirm", 56900, 57490]] },
  { id: "13-1", text: "Patients get their own app: visits, prescriptions and bills.", at: 59060, dur: 3080, speech: [59140, 62060], words: [["Patients", 59130, 59460], ["get", 59485, 59780], ["their", 59630, 59867], ["own", 59800, 60046], ["app", 59990, 60224], ["visits", 60392, 60760], ["prescriptions", 60900, 61320], ["and", 61435, 61600], ["bills", 61500, 61840]] },
  { id: "14-1", text: "Built for your clinic, by Marketlube.", at: 64540, dur: 1740, speech: [64620, 66200], words: [["Built", 64620, 64780], ["for", 64750, 65020], ["your", 64940, 65100], ["clinic", 64995, 65420], ["by", 65310, 65500], ["Marketlube", 65625, 66140]] },
  { id: "14-2", text: "Start your project today.", at: 66420, dur: 1270, speech: [66500, 67610], words: [["Start", 66500, 66820], ["your", 66730, 66980], ["project", 66805, 67300], ["today", 67200, 67460]] },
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
