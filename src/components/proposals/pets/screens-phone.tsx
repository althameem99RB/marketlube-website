/**
 * Tailora's pet parent app (screen 12, docs/research/pets-2026-10-11/screens.md §2): Meera N. with Luna (staying in
 * boarding) and Pepper, on the 390 x 844 phone canvas. Five tabs: Today (the boarding photo and its report card),
 * the vaccine card (each pet's doses and visits), booking, bills and messages, each in English or Malayalam. Same
 * contract as the other screens: pure, a <button> with a handler and an inert <span> without one.
 *
 * Words: the screen's own copy is COPY, in both languages. Lines that data.ts holds in English only (the report
 * notes, the visits, the messages, the vaccine names) are matched in ML_DATA and stay English when a line changes
 * there. Every Malayalam line is to be read by a native speaker before a release (HANDOFF-PROPOSALS §3.9).
 *
 * Figures: all from data.ts, or worked out from it (the stay's day, the GST rate, which vaccines are in date, which
 * free time a pet's own booking already takes). The free times and what was paid earlier are data.ts's too
 * (APP.slots, APP.paidEarlier), with their weekdays checked by scripts/pets-kit.test.mjs.
 */
import {
  BellRing,
  CalendarCheck2,
  Check,
  ChevronRight,
  Clock3,
  Download,
  FileText,
  House,
  MessageCircle,
  ReceiptIndianRupee,
  Scissors,
  SendHorizontal,
  Stethoscope,
  Syringe,
  Warehouse,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { APP, APP_LABELS, BOARDING_TODAY, BUSINESS, LUNA_STAY, MONEY_TODAY, RULES, TODAY, VACCINE_COLS, VACCINE_GRID, petOf, type PetId, type Rule } from "./data";
import { inr } from "./format";
import { PetAvatar } from "./pets";
import { SampleQr } from "./qr";
import { Chip, Initials, PhoneShell, SampleBadge, cx, ringFor, rise, type Box, type ScreenProps } from "./kit";
import ph from "./phone.module.css";

export type AppTab = "today" | "card" | "book" | "bills" | "messages";
export type BookKind = "groom" | "stay" | "vet";
type Lang = "en" | "ml";
/** A booking made here: it stays in the lists, and its time is no longer free for that pet */
type Made = { pet: PetId; kind: BookKind; slot: string };
export type ParentAppState = {
  tab: AppTab;
  lang: Lang;
  pet: PetId;
  book: BookKind;
  slot?: string;
  /** the time picked was just confirmed (until another pet, kind or time is picked) */
  booked: boolean;
  made?: readonly Made[];
  /** the quick reply sent in Messages (its place in the list) */
  said?: number;
  /** set by the first tab change, so only a change of tab plays the tab's entrance */
  moved?: boolean;
};
export type ParentAppAction =
  | { type: "tab"; tab: AppTab; book?: BookKind }
  | { type: "lang"; lang: Lang }
  | { type: "pet"; pet: PetId }
  | { type: "book"; kind: BookKind }
  | { type: "slot"; slot: string }
  | { type: "confirm" }
  | { type: "say"; reply: number };
export const PARENT_APP_DEFAULT: ParentAppState = { tab: "today", lang: "en", pet: "luna", book: "groom", booked: false };

/* ———————————————— dates and times, read from data.ts's own words ———————————————— */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_MS = 86_400_000;
const YEAR = Number(TODAY.iso.slice(0, 4));
const TODAY_NO = Date.UTC(YEAR, Number(TODAY.iso.slice(5, 7)) - 1, Number(TODAY.iso.slice(8, 10))) / DAY_MS;

/** "Mon 26 Oct", "Sun 1 Nov, 11:00 am", "12 Mar 2027" or "Jun 2027" as a day count (the sample's year when none is written) */
function dayNo(text: string): number {
  const m = /(?:(\d{1,2}) )?(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: (\d{4}))?/.exec(text);
  if (!m) return Number.NaN;
  return Date.UTC(m[3] ? Number(m[3]) : YEAR, MONTHS.indexOf(m[2]), m[1] ? Number(m[1]) : 1) / DAY_MS;
}

/** The time in a line ("… at 2:00 pm …") as minutes after midnight */
function minutesIn(text: string): number | undefined {
  const m = /(\d{1,2}):(\d{2}) (am|pm)/.exec(text);
  return m ? (Number(m[1]) % 12) * 60 + (m[3] === "pm" ? 720 : 0) + Number(m[2]) : undefined;
}

/** Where a visit sorts: its first day ("Fri 20 to Sun 22 Nov" starts on the 20th; both days in one month), then its time */
function sortKey(text: string): number {
  const span = /^[A-Z][a-z]{2} (\d{1,2}) to [A-Z][a-z]{2} (\d{1,2}) /.exec(text);
  return (dayNo(text) - (span ? Number(span[2]) - Number(span[1]) : 0)) * 1440 + (minutesIn(text) ?? 0);
}

/** The first number in a rule's "when" ("3 hours before" → 3) */
const countIn = (text: string) => Number(/\d+/.exec(text)?.[0] ?? 0);
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/* ———————————————— what the app works out from the sample ———————————————— */

const LUNA = petOf(LUNA_STAY.pet);
/** Luna's stay: today's day of it, its days (one more than its nights) and the bill's GST rate */
const STAY = {
  day: TODAY_NO - dayNo(LUNA_STAY.from) + 1,
  days: LUNA_STAY.nights + 1,
  gstPct: Math.round((100 * LUNA_STAY.gst) / LUNA_STAY.sub),
  dates: `${LUNA_STAY.from} to ${LUNA_STAY.to.split(",")[0]}`,
};
const REPORT_AT = minutesIn(APP.report.at) ?? TODAY.now;

const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
/** Today's opening hours, read out of BUSINESS.hours ("Mon to Sat 9:00 am to 8:00 pm · Sun …") */
const HOURS_TODAY = (() => {
  const today = WEEK.indexOf(TODAY.short.slice(0, 3));
  for (const part of BUSINESS.hours.split(" · ")) {
    const m = /^([A-Z][a-z]{2})(?: to ([A-Z][a-z]{2}))? (.+)$/.exec(part);
    if (!m) continue;
    const from = WEEK.indexOf(m[1]);
    if (today >= from && today <= (m[2] ? WEEK.indexOf(m[2]) : from)) return m[3];
  }
  return undefined;
})();

/** Boarding takes the kinds the centre has units for (dog kennels and cat condos) */
const boards = (id: PetId) => Object.keys(BOARDING_TODAY.capacity).includes(`${petOf(id).kind}s`);
/** The pet a "Coming up" line is about (each starts with the pet's name) */
const petIn = (what: string): PetId => APP.pets.find((id) => what.startsWith(petOf(id).name)) ?? APP.pets[0];
/** What is coming up: a line with a time is a booking, a date alone is something due (the yearly vaccines) */
type Visit = { key: string; pet: PetId; what: string; when: string; mark: "booked" | "due" | "new" };
const COMING: readonly Visit[] = APP.visits.map((v) => ({ key: v.what, pet: petIn(v.what), what: v.what, when: v.when, mark: minutesIn(v.when) === undefined ? "due" : "booked" }));
/** The lists show the next three */
const NEXT_SHOWN = 3;
/** A kind's free times for one pet: never a time that pet is already booked for (in the sample, or here), and no stay where we cannot board it */
const slotsFor = (pet: PetId, kind: BookKind, made: readonly Made[] = []): readonly string[] =>
  kind === "stay" && !boards(pet)
    ? []
    : APP.slots[kind].filter((x) => !APP.visits.some((v) => v.when === x && petIn(v.what) === pet) && !made.some((m) => m.pet === pet && m.slot === x));

const ruleOf = (id: string): Rule | undefined => RULES.find((r) => r.id === id && r.on);
/** What the centre's own rules send after each kind of booking (data.ts RULES; a rule that is off sends nothing) */
const PERKS: Record<BookKind, readonly string[]> = {
  groom: ["AR-01", "AR-03", "AR-13"],
  stay: ["AR-01", "AR-14", "AR-16"],
  vet: ["AR-01", "AR-02", "AR-23"],
};
const VACCINE_RULE_ID = "AR-06";
const RECEIPT_RULE_ID = "AR-28";

/** Each pet's past visits, newest first: the stay she is in, then each day a vaccine or a check was given */
type Past = { key: string; pet: PetId; on: string; labels?: readonly string[]; now?: true };
const PAST: readonly Past[] = [
  { key: "stay", pet: LUNA_STAY.pet, on: LUNA_STAY.from, now: true as const },
  ...APP.pets.flatMap((id) => {
    const days = Array.from(new Set(APP.vaccines.filter((v) => v.pet === id).map((v) => v.given)));
    return days.map((on): Past => ({ key: `${id}-${on}`, pet: id, on, labels: APP.vaccines.filter((v) => v.pet === id && v.given === on).map((v) => v.label) }));
  }),
].sort((a, b) => dayNo(b.on) - dayNo(a.on));

/** Pepper's health check: its name and its date for the "Paid" list */
const PEPPER_CHECK = APP.vaccines.find((v) => v.pet === "pepper");

export function parentAppReduce(s: ParentAppState, a: ParentAppAction): ParentAppState {
  switch (a.type) {
    case "tab":
      if (a.book && a.book !== s.book) return { ...s, tab: a.tab, moved: true, book: a.book, slot: undefined, booked: false };
      return a.tab === s.tab ? s : { ...s, tab: a.tab, moved: true };
    case "lang":
      return { ...s, lang: a.lang };
    case "pet":
      // another pet has its own free times, and nothing booked yet
      if (a.pet === s.pet) return s;
      return { ...s, pet: a.pet, book: s.book === "stay" && !boards(a.pet) ? "groom" : s.book, slot: undefined, booked: false };
    case "book":
      if (a.kind === "stay" && !boards(s.pet)) return s;
      return { ...s, book: a.kind, slot: undefined, booked: false };
    case "slot":
      return slotsFor(s.pet, s.book, s.made).includes(a.slot) ? { ...s, slot: a.slot, booked: false } : s;
    case "confirm":
      return s.slot && !s.booked ? { ...s, booked: true, made: [...(s.made ?? []), { pet: s.pet, kind: s.book, slot: s.slot }] } : s;
    case "say":
      return { ...s, said: a.reply };
  }
}

/**
 * The Today tab's boxes on the 390 x 844 canvas. `photo` is the tour's framing of the stay card (the photo and the
 * report card under it; the card itself runs from y 139 to 482); the other two are measured.
 */
export const PARENT_APP_BOXES: Record<string, Box> = {
  photo: { x: 16, y: 196, w: 358, h: 300 },
  actions: { x: 16, y: 494, w: 358, h: 50 },
  tabs: { x: 0, y: 768, w: 390, h: 76 },
};

/* ———————————————— words ———————————————— */

const KIND_ICON: Record<BookKind, LucideIcon> = { groom: Scissors, stay: Warehouse, vet: Stethoscope };

/** data.ts's ten labels (the tab names, the greeting, the report card, My pets, Visits, Pay with UPI) */
type Labels = Record<keyof typeof APP_LABELS.en, string>;
const LABELS: Record<Lang, Labels> = APP_LABELS;

const EN = {
  ...LABELS.en,
  tab: { today: LABELS.en.today, card: LABELS.en.card, book: LABELS.en.book, bills: LABELS.en.bills, messages: LABELS.en.messages } as Record<AppTab, string>,
  name: (id: PetId) => petOf(id).name,
  // today
  staying: (id: PetId) => `${petOf(id).name} is staying with us`,
  home: (unit: string, when: string) => `${unit} · home ${when}`,
  dayOf: (day: number, days: number) => `Day ${day} of ${days}`,
  photoBy: (at: string, by: string) => `Photo · ${at} · by ${by}`,
  done: "Done",
  toCome: "To come",
  bookGroom: "Book a groom",
  payNow: (amount: string) => `Pay ${amount}`,
  coming: "Coming up",
  // vaccine card
  about: (breed: string, sex: string, age: string) => `${breed} · ${sex} · ${age}`,
  upToDate: "Up to date",
  given: (on: string) => `Given ${on}`,
  next: (on: string) => `Next ${on}`,
  reminder: (rule: Rule) => `A reminder comes ${lowerFirst(rule.when)}`,
  boarding: (unit: string) => `Boarding, ${unit}`,
  now: "Now",
  and: " and ",
  certificates: "Download certificates (PDF)",
  // book
  kind: { groom: "Groom", stay: "Stay", vet: "Vet visit" } as Record<BookKind, string>,
  kindFor: (kind: BookKind, id: PetId) => `${EN.kind[kind]} for ${petOf(id).name}`,
  freeFor: (id: PetId) => `Free times for ${petOf(id).name}`,
  noStay: (kinds: readonly string[]) => `We board ${kinds.join(" and ")} only`,
  noneLeft: "No free times left here",
  pick: "Pick a time",
  pickAbove: "Pick a time above",
  bookAt: (when: string) => `Book ${when}`,
  booked: "Booked",
  onItsWay: "A WhatsApp is on its way.",
  isNew: "New",
  youGet: (channel: string) => `You get, on ${channel}`,
  perk: (rule: Rule) => `${rule.name}: ${lowerFirst(rule.when)}`,
  // bills
  stayOf: (id: PetId, unit: string) => `${petOf(id).name}'s stay, ${unit}`,
  dueAtPickup: "Due at pickup",
  due: "Due at pickup",
  nights: (n: number, rate: string) => `${n} nights × ${rate}`,
  gst: (pct: number) => `GST ${pct}% (sample setting)`,
  total: "Total",
  depositPaid: "Deposit paid",
  notPayable: "Sample code, not payable",
  orAtDesk: (ways: readonly string[]) => `Or at the desk: ${ways.join(", ")}`,
  paid: "Paid",
  depositFor: (id: PetId) => `Deposit, ${petOf(id).name}'s stay`,
  checkFor: (id: PetId, label: string) => `${petOf(id).name}'s ${label.toLowerCase()}`,
  receipt: "Receipt",
  receiptRule: (rule: Rule) => `${rule.name}: ${lowerFirst(rule.when)}, on ${rule.channels.join(" and ")}`,
  // messages
  checkedIn: (id: PetId, unit: string, amount: string) => `${petOf(id).name} is checked in to ${unit}. Deposit held: ${amount}.`,
  openToday: (hours: string) => `Open today, ${hours}`,
  replies: ["Thank you", "Please call me"] as readonly string[],
  write: "Write a message",
  sent: "Sent",
  you: "You",
};
type Copy = typeof EN;

/** A pet's name in Malayalam with its two endings ("Luna's", "for Luna") */
const ML_PET: Partial<Record<PetId, { name: string; of: string; for: string }>> = {
  luna: { name: "ലൂണ", of: "ലൂണയുടെ", for: "ലൂണയ്ക്ക്" },
  pepper: { name: "പെപ്പർ", of: "പെപ്പറിന്റെ", for: "പെപ്പറിന്" },
};
const mlPet = (id: PetId) => ML_PET[id] ?? { name: petOf(id).name, of: petOf(id).name, for: petOf(id).name };
/** A rule's line in Malayalam, by its id (the count is the rule's own) */
const ML_PERK: Record<string, (n: number) => string> = {
  "AR-01": () => "ബുക്കിംഗ് സ്ഥിരീകരണം: ഉടൻ",
  "AR-02": (n) => `സ്ഥിരീകരിക്കാനുള്ള സന്ദേശം: ${n} മണിക്കൂർ മുമ്പ്`,
  "AR-03": (n) => `അന്നേ ദിവസത്തെ ഓർമ്മപ്പെടുത്തൽ: ${n} മണിക്കൂർ മുമ്പ്`,
  "AR-13": () => "മുമ്പും ശേഷവുമുള്ള ഫോട്ടോകൾ: ഗ്രൂമിംഗ് കഴിയുമ്പോൾ",
  "AR-14": (n) => `ചെക്ക്-ഇൻ ഓർമ്മപ്പെടുത്തൽ: താമസത്തിന് ${n} ദിവസം മുമ്പ്`,
  "AR-16": () => "റിപ്പോർട്ട് കാർഡ്: താമസത്തിന്റെ ഓരോ ദിവസവും",
  "AR-23": () => "സന്ദർശനത്തിന്റെ ചുരുക്കം: സന്ദർശനം കഴിയുമ്പോൾ",
};

const ML: Copy = {
  ...LABELS.ml,
  // the tab bar's short names (the full ones do not fit a fifth of the bar in every Malayalam face)
  tab: { today: LABELS.ml.today, card: "വാക്സിൻ", book: "ബുക്കിംഗ്", bills: LABELS.ml.bills, messages: "സന്ദേശം" },
  name: (id) => mlPet(id).name,
  staying: (id) => `${mlPet(id).name} ഞങ്ങളോടൊപ്പമുണ്ട്`,
  home: (unit, when) => `${unit} · വീട്ടിലേക്ക് ${when}`,
  dayOf: (day, days) => `ദിവസം ${day}/${days}`,
  photoBy: (at, by) => `ഫോട്ടോ · ${at} · ${by}`,
  done: "കഴിഞ്ഞു",
  toCome: "വരാനുള്ളത്",
  bookGroom: "ഗ്രൂമിംഗ് ബുക്ക് ചെയ്യുക",
  payNow: (amount) => `${amount} അടയ്ക്കുക`,
  coming: "വരാനിരിക്കുന്നവ",
  about: (breed, sex, age) => `${breed} · ${sex} · ${age}`,
  upToDate: "എല്ലാം എടുത്തു",
  given: (on) => `നൽകിയത് ${on}`,
  next: (on) => `അടുത്തത് ${on}`,
  reminder: (rule) => `നിശ്ചിത തീയതിക്ക് ${countIn(rule.when)} ദിവസം മുമ്പ് ഓർമ്മപ്പെടുത്തൽ വരും`,
  boarding: (unit) => `ബോർഡിംഗ്, ${unit}`,
  now: "ഇപ്പോൾ",
  and: ", ",
  certificates: "സർട്ടിഫിക്കറ്റുകൾ ഡൗൺലോഡ് (PDF)",
  kind: { groom: "ഗ്രൂമിംഗ്", stay: "താമസം", vet: "ഡോക്ടർ" },
  kindFor: (kind, id) => `${mlPet(id).for} ${kind === "vet" ? "ഡോക്ടറുടെ പരിശോധന" : ML.kind[kind]}`,
  freeFor: (id) => `${mlPet(id).for} ഒഴിവുള്ള സമയങ്ങൾ`,
  noStay: () => "താമസം: നായ, പൂച്ച മാത്രം",
  noneLeft: "ഇവിടെ ഒഴിവുള്ള സമയം ഇനിയില്ല",
  pick: "സമയം തിരഞ്ഞെടുക്കുക",
  pickAbove: "മുകളിൽ ഒരു സമയം തിരഞ്ഞെടുക്കുക",
  bookAt: (when) => `ബുക്ക് ചെയ്യുക: ${when}`,
  booked: "ബുക്ക് ചെയ്തു",
  onItsWay: "WhatsApp സന്ദേശം ഉടൻ വരും.",
  isNew: "പുതിയത്",
  youGet: (channel) => `${channel}-ൽ ലഭിക്കുന്നവ`,
  perk: (rule) => ML_PERK[rule.id]?.(countIn(rule.when)) ?? EN.perk(rule),
  stayOf: (id, unit) => `${mlPet(id).of} താമസം, ${unit}`,
  dueAtPickup: "കൊണ്ടുപോകുമ്പോൾ അടയ്ക്കേണ്ടത്",
  due: "അടയ്ക്കാനുണ്ട്",
  nights: (n, rate) => `${n} രാത്രി × ${rate}`,
  gst: (pct) => `GST ${pct}% (സാമ്പിൾ ക്രമീകരണം)`,
  total: "ആകെ",
  depositPaid: "അഡ്വാൻസ് അടച്ചത്",
  notPayable: "സാമ്പിൾ കോഡ്, പണമടയ്ക്കാനാവില്ല",
  orAtDesk: (ways) => `അല്ലെങ്കിൽ കൗണ്ടറിൽ: ${ways.map((w) => ML_DATA[w] ?? w).join(", ")}`,
  paid: "അടച്ചവ",
  depositFor: (id) => `അഡ്വാൻസ്, ${mlPet(id).of} താമസം`,
  checkFor: (id, label) => `${mlPet(id).of} ${ML_DATA[label] ?? label}`,
  receipt: "രസീത്",
  receiptRule: () => "രസീത്: പണമടച്ചാലുടൻ, WhatsApp-ലും ഇമെയിലിലും",
  checkedIn: (id, unit, amount) => `${mlPet(id).name} ${unit}-ൽ ചെക്ക്-ഇൻ ചെയ്തു. അഡ്വാൻസ് ${amount} ഞങ്ങളുടെ പക്കലുണ്ട്.`,
  openToday: (hours) => `ഇന്ന് ${hours}`,
  replies: ["നന്ദി", "എന്നെ ഒന്ന് വിളിക്കാമോ"],
  write: "സന്ദേശം എഴുതുക",
  sent: "അയച്ചു",
  you: "നിങ്ങൾ",
};
const COPY: Record<Lang, Copy> = { en: EN, ml: ML };

/** data.ts's English lines and names in Malayalam, by the English text itself (a changed line stays English) */
const ML_DATA: Readonly<Record<string, string>> = {
  // APP.report.notes
  "Ate all her breakfast": "പ്രഭാതഭക്ഷണം മുഴുവൻ കഴിച്ചു",
  "Played with the feather toy": "തൂവൽ കളിപ്പാട്ടം കൊണ്ട് കളിച്ചു",
  "Brushed, litter normal": "ബ്രഷ് ചെയ്തു, ലിറ്റർ സാധാരണ നിലയിൽ",
  "Eye drops at 2:00 pm as the vet asked": "ഡോക്ടർ പറഞ്ഞതുപോലെ 2:00 pm-ന് കണ്ണിൽ തുള്ളിമരുന്ന്",
  // APP.visits
  "Luna goes home from boarding": "ലൂണ ബോർഡിംഗിൽ നിന്ന് വീട്ടിലേക്ക്",
  "Pepper: nail trim with Sinan": "പെപ്പർ: നഖം വെട്ടൽ, സിനാനോടൊപ്പം",
  "Luna: yearly vaccines due": "ലൂണ: വാർഷിക വാക്സിനുകൾ",
  // APP.messages
  "Luna's report card is ready, with a photo.": "ലൂണയുടെ റിപ്പോർട്ട് കാർഡ് തയ്യാറാണ്, ഫോട്ടോ സഹിതം.",
  "Thank you! Can I pick her up at 11 on Sunday?": "നന്ദി! ഞായറാഴ്ച 11 മണിക്ക് അവളെ കൊണ്ടുപോകാമോ?",
  "Yes, 11:00 am Sunday is booked.": "തീർച്ചയായും, ഞായറാഴ്ച 11:00 am ബുക്ക് ചെയ്തു.",
  // the vaccine card's names (APP.vaccines, VACCINE_COLS) and the grid's words
  Rabies: "റാബീസ്",
  "Health check": "ആരോഗ്യ പരിശോധന",
  Deworming: "വിരമരുന്ന്",
  "Tick and flea": "പട്ടുണ്ണി, ചെള്ള് മരുന്ന്",
  Done: "നൽകി",
  "In this stay": "ഈ താമസത്തിൽ",
  // pets and people
  Persian: "പേർഷ്യൻ",
  "Holland Lop": "ഹോളണ്ട് ലോപ്",
  Female: "പെൺ",
  Male: "ആൺ",
  Asha: "ആശ",
  // how the desk takes money (MONEY_TODAY)
  Cash: "പണം",
  Card: "കാർഡ്",
};
/** The vaccine grid's staff words as a parent reads them */
const GRID_WORD: Readonly<Record<string, string>> = { "In stay": "In this stay" };

const ML_DAY: Readonly<Record<string, string>> = { Mon: "തിങ്കൾ", Tue: "ചൊവ്വ", Wed: "ബുധൻ", Thu: "വ്യാഴം", Fri: "വെള്ളി", Sat: "ശനി", Sun: "ഞായർ" };
const ML_MONTH: Readonly<Record<string, string>> = { Jan: "ജനു", Feb: "ഫെബ്രു", Mar: "മാർ", Apr: "ഏപ്രി", May: "മേയ്", Jun: "ജൂൺ", Jul: "ജൂലൈ", Aug: "ഓഗ", Sep: "സെപ്റ്റം", Oct: "ഒക്ടോ", Nov: "നവം", Dec: "ഡിസം" };

/** A date, a time span or an age from data.ts with Malayalam day and month names ("Fri 20 to Sun 22 Nov", "3 y") */
function mlWhen(text: string): string {
  return text
    .replace(/ to (\d{1,2}:\d{2} (?:am|pm)|[A-Z][a-z]{2}(?: \d{1,2} [A-Z][a-z]{2})?)/g, " മുതൽ $1 വരെ")
    .replace(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g, (d) => ML_DAY[d])
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, (m) => ML_MONTH[m])
    .replace(/(\d+) y\b/g, "$1 വയസ്സ്")
    .replace(/(\d+) m\b/g, "$1 മാസം");
}

/* ———————————————— small pieces ———————————————— */

/** A control: a <button> with a handler (the viewer), an inert <span> without one (print, the hero, the tour) */
function Tap({
  onTap,
  className,
  pressed,
  current,
  style,
  children,
}: {
  onTap?: () => void;
  className?: string;
  pressed?: boolean;
  current?: boolean;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return onTap ? (
    <button type="button" className={className} aria-pressed={pressed} aria-current={current ? "page" : undefined} onClick={onTap} style={style}>
      {children}
    </button>
  ) : (
    <span className={className} style={style}>
      {children}
    </span>
  );
}

/** Luna's boarding photo: her drawing on a cushion (large on Today, small in the message) */
function Photo({ size, className, children }: { size: number; className?: string; children?: ReactNode }) {
  return (
    <div className={cx(ph.photo, className)}>
      <PetAvatar pet={LUNA} size={size} title />
      <span className={ph.cushion} aria-hidden />
      {children}
    </div>
  );
}

export function ParentAppScreen({ p = 1, s = PARENT_APP_DEFAULT, on, cue }: ScreenProps<ParentAppState, ParentAppAction>) {
  const ml = s.lang === "ml";
  const t = COPY[s.lang];
  /** a line or a name that data.ts holds in English */
  const said = (text: string) => (ml ? (ML_DATA[text] ?? text) : text);
  /** a date, a time span or an age that data.ts holds in English */
  const when = (text: string) => (ml ? mlWhen(text) : text);
  const go = on ? (tab: AppTab, book?: BookKind) => on({ type: "tab", tab, ...(book ? { book } : {}) }) : undefined;

  const tabs: { id: AppTab; icon: LucideIcon }[] = [
    { id: "today", icon: House },
    { id: "card", icon: Syringe },
    { id: "book", icon: CalendarCheck2 },
    { id: "bills", icon: ReceiptIndianRupee },
    { id: "messages", icon: MessageCircle },
  ];
  const header = (
    <div className={ph.head}>
      <span className={ph.biz}>{BUSINESS.label}</span>
      <span className={ph.langs} role={on ? "group" : undefined} aria-label={on ? "Language" : undefined}>
        {(["en", "ml"] as const).map((l) => (
          <Tap key={l} className={cx(ph.lang, s.lang === l && ph.langOn, l === "ml" && ph.ml)} pressed={on ? s.lang === l : undefined} onTap={on ? () => on({ type: "lang", lang: l }) : undefined}>
            {l === "en" ? "EN" : <span lang="ml">മലയാളം</span>}
          </Tap>
        ))}
      </span>
    </div>
  );
  const tabBar = (
    <nav className={cx(ph.tabs, ml && ph.ml)} aria-label="App tabs (sample)" lang={ml ? "ml" : undefined} style={ringFor(cue, "tabs")}>
      {tabs.map(({ id, icon: I }) => (
        <Tap key={id} className={cx(ph.tab, s.tab === id && ph.tabOn)} current={s.tab === id} onTap={go ? () => go(id) : undefined}>
          <I aria-hidden strokeWidth={1.9} />
          <span>{t.tab[id]}</span>
        </Tap>
      ))}
    </nav>
  );

  const made = s.made ?? [];
  /** The next three visits by date: the sample's own and the ones booked here (so Today shows them too) */
  const next: Visit[] = [...COMING, ...made.map((m, i) => ({ key: `new-${i}`, pet: m.pet, what: t.kindFor(m.kind, m.pet), when: m.slot, mark: "new" as const }))]
    .sort((a, b) => sortKey(a.when) - sortKey(b.when))
    .slice(0, NEXT_SHOWN);
  /** One "Coming up" or "Visits" row: the pet, what and when; with its mark on the Book tab (a tick: booked, a clock: due) */
  const visitRow = (v: Visit, marks: boolean) => (
    <li key={v.key} className={ph.row}>
      <PetAvatar pet={petOf(v.pet)} size={32} />
      <span className={ph.rowText}>
        <b>{v.mark === "new" ? v.what : said(v.what)}</b>
        <i>{when(v.when)}</i>
      </span>
      {v.mark === "new" ? (
        <Chip tone="brand">{t.isNew}</Chip>
      ) : marks ? (
        <span className={cx(ph.tick, v.mark === "due" && ph.tickDue)}>
          {v.mark === "due" ? <Clock3 aria-hidden strokeWidth={2.4} /> : <Check aria-hidden strokeWidth={2.6} />}
          <span className={ph.srOnly}>{v.mark === "due" ? t.toCome : t.booked}</span>
        </span>
      ) : null}
    </li>
  );

  const today = (
    <>
      <section className={ph.stayCard} style={{ ...rise(p, 0.06), ...ringFor(cue, "photo") }}>
        <div className={ph.stayTop}>
          <span>
            <b>{t.staying(LUNA_STAY.pet)}</b>
            <i>{t.home(LUNA_STAY.unit, when(LUNA_STAY.to))}</i>
          </span>
          <Chip tone="boarding">{t.dayOf(STAY.day, STAY.days)}</Chip>
        </div>
        <Photo size={132}>
          <span className={ph.photoTag}>{t.photoBy(APP.report.at, said(APP.report.by))}</span>
        </Photo>
        <p className={ph.reportTitle}>{t.report}</p>
        <ul className={ph.notes}>
          {APP.report.notes.map((n) => {
            // a note about a later time today is still to come: a clock, never a tick
            const later = (minutesIn(n) ?? 0) > REPORT_AT;
            return (
              <li key={n}>
                {later ? <Clock3 aria-hidden strokeWidth={2.2} /> : <Check aria-hidden strokeWidth={2.4} />}
                <span>
                  <span className={ph.srOnly}>{later ? t.toCome : t.done}: </span>
                  {said(n)}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
      <div className={ph.quick} style={{ ...rise(p, 0.12), ...ringFor(cue, "actions") }}>
        <Tap className={ph.quickBtn} onTap={go ? () => go("book", "groom") : undefined}>
          <Scissors aria-hidden strokeWidth={2} />
          <span>{t.bookGroom}</span>
          <ChevronRight aria-hidden strokeWidth={2} />
        </Tap>
        <Tap className={ph.quickBtn} onTap={go ? () => go("bills") : undefined}>
          <ReceiptIndianRupee aria-hidden strokeWidth={2} />
          <span>{t.payNow(inr(LUNA_STAY.due))}</span>
          <ChevronRight aria-hidden strokeWidth={2} />
        </Tap>
      </div>
      <section className={ph.coming} style={rise(p, 0.16)}>
        <p className={ph.blockTitle}>{t.coming}</p>
        <ul className={ph.rows}>{next.map((v) => visitRow(v, false))}</ul>
      </section>
    </>
  );

  const vaccineRule = ruleOf(VACCINE_RULE_ID);
  const card = (
    <>
      <div className={ph.pets} role="group" aria-label={t.pets}>
        {APP.pets.map((id) => {
          const pp = petOf(id);
          const doses = APP.vaccines.filter((v) => v.pet === id);
          // the grid's other columns for this pet (deworming, tick and flea), where it has an entry
          const care = (VACCINE_GRID.find((r) => r.pet === id)?.cells ?? []).flatMap((cell, i) => (cell && !doses.some((v) => v.label === VACCINE_COLS[i]) ? [{ label: VACCINE_COLS[i] as string, cell }] : []));
          const inDate = doses.length > 0 && doses.every((v) => dayNo(v.due) > TODAY_NO);
          return (
            <section key={id} className={ph.petCard}>
              <div className={ph.petHead}>
                <PetAvatar pet={pp} size={40} />
                <span className={ph.rowText}>
                  <b>{t.name(id)}</b>
                  <i>{t.about(said(pp.breed), said(pp.sex), when(pp.age))}</i>
                </span>
                {inDate && <Chip tone="done">{t.upToDate}</Chip>}
              </div>
              <ul className={ph.doses}>
                {doses.map((v) => (
                  <li key={v.label}>
                    <span className={ph.dose}>
                      <b>{said(v.label)}</b>
                      <i>{t.given(when(v.given))}</i>
                    </span>
                    <Chip tone="neutral">{t.next(when(v.due))}</Chip>
                  </li>
                ))}
                {care.map(({ label, cell }) => (
                  <li key={label}>
                    <span className={ph.dose}>
                      <b>{said(label)}</b>
                    </span>
                    <Chip tone={cell.tone}>{said(GRID_WORD[cell.text] ?? cell.text)}</Chip>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <section className={ph.listCard}>
        <p className={ph.blockTitle}>{t.visits}</p>
        <ul className={ph.past}>
          {PAST.map((v) => (
            <li key={v.key}>
              <i>{when(v.on)}</i>
              <span>
                {t.name(v.pet)} · {v.labels ? v.labels.map(said).join(t.and) : t.boarding(LUNA_STAY.unit)}
              </span>
              {v.now && <Chip tone="boarding">{t.now}</Chip>}
            </li>
          ))}
        </ul>
      </section>
      <Tap className={cx(ph.cta, ph.ctaDark)}>
        <Download aria-hidden strokeWidth={2} />
        {t.certificates}
      </Tap>
      {vaccineRule && (
        <p className={ph.foot}>
          <BellRing aria-hidden strokeWidth={2} />
          {t.reminder(vaccineRule)}
        </p>
      )}
    </>
  );

  // the time just confirmed stays in view, picked; times booked here earlier are gone
  const free = slotsFor(
    s.pet,
    s.book,
    made.filter((m) => !(s.booked && m.pet === s.pet && m.slot === s.slot)),
  );
  // the rules that are on, and only those that go by the first one's channel (the list is headed with it)
  const perksOn = PERKS[s.book].map(ruleOf).filter((r): r is Rule => !!r);
  const perks = perksOn.filter((r) => r.channels.includes(perksOn[0].channels[0]));
  const KindIcon = KIND_ICON[s.book];
  const book = (
    <>
      <div className={ph.petPick} role="group" aria-label={t.pets}>
        {APP.pets.map((id) => (
          <Tap key={id} className={cx(ph.pick, s.pet === id && ph.pickOn)} pressed={on ? s.pet === id : undefined} onTap={on ? () => on({ type: "pet", pet: id }) : undefined}>
            <PetAvatar pet={petOf(id)} size={28} />
            {t.name(id)}
          </Tap>
        ))}
      </div>
      <div className={ph.kinds}>
        {(Object.keys(KIND_ICON) as BookKind[]).map((k) => {
          const I = KIND_ICON[k];
          const off = k === "stay" && !boards(s.pet);
          return (
            <Tap key={k} className={cx(ph.kind, s.book === k && ph.kindOn, off && ph.kindOff)} pressed={on && !off ? s.book === k : undefined} onTap={on && !off ? () => on({ type: "book", kind: k }) : undefined}>
              <I aria-hidden strokeWidth={2} />
              {t.kind[k]}
            </Tap>
          );
        })}
      </div>
      <div className={ph.times}>
        <p className={ph.free}>
          {t.freeFor(s.pet)}
          {!boards(s.pet) && <span> · {t.noStay(Object.keys(BOARDING_TODAY.capacity))}</span>}
        </p>
        <div className={cx(ph.slots, free.length <= 2 && ph.slotsWide)}>
          {free.map((x) => (
            <Tap key={x} className={cx(ph.slot, s.slot === x && ph.slotOn)} pressed={on ? s.slot === x : undefined} onTap={on ? () => on({ type: "slot", slot: x }) : undefined}>
              {when(x)}
            </Tap>
          ))}
          {free.length === 0 && <p className={ph.none}>{t.noneLeft}</p>}
        </div>
      </div>
      <section className={cx(ph.summary, s.booked && ph.summaryDone)}>
        <div className={ph.summaryHead}>
          <span className={ph.summaryIcon}>{s.booked ? <Check aria-hidden strokeWidth={2.6} /> : <KindIcon aria-hidden strokeWidth={2} />}</span>
          <span className={ph.rowText}>
            <b>{t.kindFor(s.book, s.pet)}</b>
            <i>{s.slot ? when(s.slot) : t.pickAbove}</i>
          </span>
        </div>
        {perks.length > 0 && (
          <>
            <p className={ph.perksTitle}>{t.youGet(perks[0].channels[0])}</p>
            <ul className={ph.perks}>
              {perks.map((r) => (
                <li key={r.id}>
                  <Check aria-hidden strokeWidth={2.4} />
                  {t.perk(r)}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
      {s.booked ? (
        <p className={ph.bookedLine} role={on ? "status" : undefined}>
          <Check aria-hidden strokeWidth={2.6} />
          {t.booked}. {t.onItsWay}
        </p>
      ) : s.slot ? (
        <Tap className={ph.cta} onTap={on ? () => on({ type: "confirm" }) : undefined}>
          <Check aria-hidden strokeWidth={2.4} />
          {t.bookAt(when(s.slot))}
        </Tap>
      ) : (
        <span className={cx(ph.cta, ph.ctaOff)}>{t.pick}</span>
      )}
      <section className={ph.listCard}>
        <p className={ph.blockTitle}>{t.visits}</p>
        <ul className={ph.rows}>{next.map((v) => visitRow(v, true))}</ul>
      </section>
    </>
  );

  const receiptRule = ruleOf(RECEIPT_RULE_ID);
  const deskWays = MONEY_TODAY.byMethod.map((m) => m.method).filter((m) => m !== "UPI");
  const paid = [
    // the deposit's line is the stay's own dates: data.ts does not say which day it was paid
    { key: "deposit", what: t.depositFor(LUNA_STAY.pet), on: STAY.dates, amount: LUNA_STAY.deposit },
    ...(PEPPER_CHECK ? [{ key: "check", what: t.checkFor(PEPPER_CHECK.pet, PEPPER_CHECK.label), on: PEPPER_CHECK.given, amount: APP.paidEarlier.find((x) => x.pet === PEPPER_CHECK.pet && x.label === PEPPER_CHECK.label)?.amount ?? 0 }] : []),
  ];
  const bills = (
    <>
      <section className={ph.bill}>
        <div className={ph.billHead}>
          <b>{t.stayOf(LUNA_STAY.pet, LUNA_STAY.unit)}</b>
          <Chip tone="boarding">{t.due}</Chip>
          <i>{when(STAY.dates)}</i>
        </div>
        <p className={ph.billLine}>
          {t.nights(LUNA_STAY.nights, inr(LUNA_STAY.rate))} <em>{inr(LUNA_STAY.sub)}</em>
        </p>
        <p className={ph.billLine}>
          {t.gst(STAY.gstPct)} <em>{inr(LUNA_STAY.gst)}</em>
        </p>
        <p className={cx(ph.billLine, ph.billSum)}>
          {t.total} <em>{inr(LUNA_STAY.total)}</em>
        </p>
        <p className={ph.billLine}>
          {t.depositPaid} <em>− {inr(LUNA_STAY.deposit)}</em>
        </p>
        <p className={cx(ph.billLine, ph.billDue)}>
          <span>
            {t.dueAtPickup}
            <i>{when(LUNA_STAY.to)}</i>
          </span>
          <em>{inr(LUNA_STAY.due)}</em>
        </p>
      </section>
      <section className={ph.upi}>
        <SampleQr size={104} seed="luna-stay" />
        <span>
          <b>{t.pay}</b>
          <strong>{inr(LUNA_STAY.due)}</strong>
          <i>{t.notPayable}</i>
          {deskWays.length > 0 && <i>{t.orAtDesk(deskWays)}</i>}
        </span>
      </section>
      <section className={ph.listCard}>
        <p className={ph.blockTitle}>{t.paid}</p>
        <ul className={ph.rows}>
          {paid.map((x) => (
            <li key={x.key} className={ph.row}>
              <span className={ph.paidIcon}>
                <Check aria-hidden strokeWidth={2.6} />
              </span>
              <span className={ph.rowText}>
                <b>{x.what}</b>
                <i>{when(x.on)}</i>
              </span>
              <span className={ph.paidSide}>
                <b>{inr(x.amount)}</b>
                <i>
                  <FileText aria-hidden strokeWidth={2} />
                  {t.receipt}
                </i>
              </span>
            </li>
          ))}
        </ul>
      </section>
      {receiptRule && (
        <p className={ph.foot}>
          <BellRing aria-hidden strokeWidth={2} />
          {t.receiptRule(receiptRule)}
        </p>
      )}
    </>
  );

  const initials = BUSINESS.name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  const messages = (
    <>
      <div className={ph.contact}>
        <Initials text={initials} tint="plum" size={36} />
        <span className={ph.rowText}>
          <b lang={ml ? "en" : undefined}>{BUSINESS.name}</b>
          <i>{HOURS_TODAY ? t.openToday(when(HOURS_TODAY)) : when(BUSINESS.hours)}</i>
        </span>
      </div>
      <ul className={ph.thread}>
        <li className={ph.day}>{when(LUNA_STAY.from)}</li>
        <li className={ph.theirs}>
          <span className={ph.bubble}>{t.checkedIn(LUNA_STAY.pet, LUNA_STAY.unit, inr(LUNA_STAY.deposit))}</span>
        </li>
        <li className={ph.day}>
          {t.today} · {when(TODAY.short)}
        </li>
        {APP.messages.map((m, i) => {
          const mine = m.from === "You";
          return (
            <li key={m.at} className={mine ? ph.mine : ph.theirs}>
              <span className={ph.bubble}>
                <span className={ph.srOnly}>{mine ? t.you : BUSINESS.name}: </span>
                {said(m.text)}
                {i === 0 && <Photo size={58} className={ph.shot} />}
              </span>
              <i>{m.at}</i>
            </li>
          );
        })}
        {s.said !== undefined && (
          <li className={ph.mine}>
            <span className={ph.bubble}>
              <span className={ph.srOnly}>{t.you}: </span>
              {t.replies[s.said]}
            </span>
            <i>
              {TODAY.time} · {t.sent}
            </i>
          </li>
        )}
      </ul>
      {s.said === undefined && (
        <div className={ph.replies}>
          {t.replies.map((r, i) => (
            <Tap key={r} className={ph.reply} onTap={on ? () => on({ type: "say", reply: i }) : undefined}>
              {r}
            </Tap>
          ))}
        </div>
      )}
      <div className={ph.composer} aria-hidden>
        <span>{t.write}</span>
        <i>
          <SendHorizontal strokeWidth={2} />
        </i>
      </div>
    </>
  );

  const pane = { today, card, book, bills, messages }[s.tab];
  return (
    <PhoneShell header={header} tabs={tabBar}>
      <div className={cx(ph.body, ml && ph.ml)} lang={ml ? "ml" : undefined}>
        <div className={ph.titleRow} style={rise(p, 0)}>
          <p className={ph.title}>{s.tab === "today" ? t.hello : LABELS[s.lang][s.tab]}</p>
          <span lang={ml ? "en" : undefined}>
            <SampleBadge />
          </span>
        </div>
        <div key={s.tab} className={cx(ph.pane, (s.tab === "book" || s.tab === "messages") && ph.paneTight, s.moved && ph.paneIn)}>
          {pane}
        </div>
      </div>
    </PhoneShell>
  );
}
