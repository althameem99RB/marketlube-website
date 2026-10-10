/**
 * SafarDesk tour timeline (generated 10 Oct 2026 from ~/marketlube-video/safardesk-tour: vo/timings.json and
 * music/variants/beats-bed-54s-3bar-build.json). Times in ms from the film's start.
 *
 * One scene per voice line group, each at least its suggested length, every cut on a beat of the bed
 * (125 BPM, a beat every 480 ms): the drop (5,760) is the first product shot, the final hit (51,840) the end
 * card, and the film is 58 s (the last line ends at 56.4 s). LINES carries each voice line's start and its word times
 * (each word's measured onset from the audio check, check/onsets.py, and its end from Parakeet), so the camera and
 * the screens move on the words.
 */
export const TOTAL = 58000;
export const BEAT = 480;
export const DROP = 5760;
export const HIT = 51840;

/** Scene starts and ends: 1 title, 2 dashboard, 3 search, 4 record, 5 driver app, 6 fees, 7 vehicles, 8 payroll, 9 reports, 10 end card */
export const SCENES: Record<number, readonly [number, number]> = {
  1: [0, 5760],
  2: [5760, 12480],
  3: [12480, 16800],
  4: [16800, 22560],
  5: [22560, 31680],
  6: [31680, 36960],
  7: [36960, 41760],
  8: [41760, 47040],
  9: [47040, 51840],
  10: [51840, 58000],
};

export type Line = { id: string; text: string; at: number; dur: number; speech: readonly [number, number]; words: readonly (readonly [string, number, number])[] };

/** Each voice line: where its file starts, its length, its speech and its words (word, start, end) */
export const LINES: readonly Line[] = [
  { id: "1-1", text: "Meet SafarDesk! One system to run your whole student transport business.", at: 300, dur: 4850, speech: [380, 5070], words: [["Meet", 385, 700], ["SafarDesk", 705, 1660], ["One", 1915, 2300], ["system", 2195, 2540], ["to", 2730, 2860], ["run", 2790, 3100], ["your", 3050, 3180], ["whole", 3345, 3500], ["student", 3535, 4060], ["transport", 3985, 4620], ["business", 4585, 4940]] },
  { id: "2-1", text: "See your day at a glance: students, buses on the road, attendance, fees and fuel.", at: 6010, dur: 5890, speech: [6090, 11820], words: [["See", 6095, 6410], ["your", 6400, 6570], ["day", 6560, 6810], ["at", 6780, 7050], ["a", 6925, 7210], ["glance", 7100, 7530], ["students", 7675, 8330], ["buses", 8530, 8810], ["on", 8850, 9050], ["the", 9110, 9210], ["road", 9170, 9530], ["attendance", 9660, 10410], ["fees", 10700, 11130], ["and", 11210, 11450], ["fuel", 11405, 11690]] },
  { id: "3-1", text: "Need a student? Search by ID, area or route.", at: 12680, dur: 3350, speech: [12760, 15950], words: [["Need", 12765, 13080], ["a", 13050, 13240], ["student", 13175, 13640], ["Search", 13700, 14040], ["by", 14070, 14360], ["ID", 14235, 14600], ["area", 14925, 15320], ["or", 15450, 15560], ["route", 15560, 15880]] },
  { id: "4-1", text: "Open their record: route, pickup and drop times, attendance, and fees month by month.", at: 17000, dur: 5080, speech: [17080, 22000], words: [["Open", 17125, 17400], ["their", 17410, 17640], ["record", 17690, 17960], ["route", 18140, 18520], ["pickup", 18680, 19080], ["and", 19015, 19240], ["drop", 19145, 19480], ["times", 19475, 19800], ["attendance", 19980, 20520], ["and", 20515, 20840], ["fees", 20755, 21080], ["month", 21150, 21480], ["by", 21465, 21720], ["month", 21680, 21880]] },
  { id: "5-1", text: "Drivers get a phone app, with every stop in order.", at: 22810, dur: 3150, speech: [22890, 25880], words: [["Drivers", 22895, 23370], ["get", 23400, 23610], ["a", 23585, 23850], ["phone", 23855, 24170], ["app", 24080, 24330], ["with", 24415, 24730], ["every", 24715, 25050], ["stop", 25060, 25290], ["in", 25395, 25530], ["order", 25455, 25770]] },
  { id: "5-2", text: "One tap marks a student picked up or absent, and the office sees it right away.", at: 26260, dur: 4480, speech: [26340, 30660], words: [["One", 26345, 26660], ["tap", 26680, 26980], ["marks", 26940, 27220], ["a", 27150, 27460], ["student", 27385, 27780], ["picked", 27655, 28020], ["up", 27890, 28260], ["or", 28215, 28500], ["absent", 28470, 28820], ["and", 29080, 29220], ["the", 29160, 29380], ["office", 29310, 29700], ["sees", 29610, 29940], ["it", 29960, 30100], ["right", 30080, 30340], ["away", 30250, 30660]] },
  { id: "6-1", text: "Fees, sorted! See who's paid and who still owes, then print the reminders.", at: 31880, dur: 4780, speech: [31960, 36580], words: [["Fees", 32115, 32520], ["sorted", 32590, 33320], ["See", 33465, 33720], ["who's", 33730, 34040], ["paid", 34045, 34280], ["and", 34345, 34600], ["who", 34585, 34760], ["still", 34685, 34920], ["owes", 34920, 35240], ["then", 35305, 35560], ["print", 35700, 35800], ["the", 35925, 35960], ["reminders", 36030, 36360]] },
  { id: "7-1", text: "Track every bus: service dates, fuel, and what it costs to run.", at: 37160, dur: 4000, speech: [37240, 41080], words: [["Track", 37240, 37800], ["every", 37650, 38040], ["bus", 38035, 38360], ["service", 38565, 39000], ["dates", 39020, 39320], ["fuel", 39530, 39880], ["and", 39990, 40200], ["what", 40100, 40360], ["it", 40330, 40440], ["costs", 40425, 40680], ["to", 40720, 40920], ["run", 40860, 41080]] },
  { id: "8-1", text: "Payroll for drivers, bus attendants and office staff, ready to check and approve.", at: 41960, dur: 4740, speech: [42040, 46620], words: [["Payroll", 42040, 42680], ["for", 42575, 42760], ["drivers", 42750, 43160], ["bus", 43440, 43720], ["attendants", 43770, 44280], ["and", 44350, 44520], ["office", 44460, 44760], ["staff", 44695, 45080], ["ready", 45225, 45640], ["to", 45540, 45800], ["check", 45665, 46040], ["and", 45930, 46200], ["approve", 46210, 46520]] },
  { id: "9-1", text: "And month-end reports show your income, costs, and profit by route.", at: 47240, dur: 3830, speech: [47320, 50990], words: [["And", 47325, 47560], ["month-end", 47560, 48120], ["reports", 48080, 48520], ["show", 48500, 48760], ["your", 48840, 49000], ["income", 49075, 49400], ["costs", 49495, 49880], ["and", 49960, 50040], ["profit", 50075, 50440], ["by", 50505, 50600], ["route", 50580, 50920]] },
  { id: "10-1", text: "Everything can be customised.", at: 52160, dur: 1460, speech: [52240, 53540], words: [["Everything", 52240, 52720], ["can", 52600, 52880], ["be", 52780, 52960], ["customised", 52990, 53440]] },
  { id: "10-2", text: "Built by Marketlube. Start your project today.", at: 53770, dur: 2630, speech: [53850, 56320], words: [["Built", 53855, 54170], ["by", 54045, 54330], ["Marketlube", 54300, 55130], ["Start", 55405, 55610], ["your", 55515, 55690], ["project", 55740, 56090], ["today", 56045, 56250]] },
];

/** When a word of a line starts (its nth match, 0-based): W("2-1", "fees") */
export function W(id: string, word: string, nth = 0, edge: "start" | "end" = "start"): number {
  const line = LINES.find((l) => l.id === id);
  if (!line) throw new Error(`no line ${id}`);
  const hits = line.words.filter((w) => w[0].toLowerCase() === word.toLowerCase());
  const w = hits[nth];
  if (!w) throw new Error(`no word "${word}" (${nth}) in line ${id}`);
  return edge === "start" ? w[1] : w[2];
}

