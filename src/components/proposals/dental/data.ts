/**
 * Odanta sample data: one made-up clinic, "Sample Dental Clinic" in Kakkanad,
 * Kochi, at 11:40 am on Monday 26 October 2026 (plan §4.1, §3.6's worked
 * example and §4.3's screens; screens.md §4.3's chair-by-chair list; the
 * fixes of plan §4.9 and §12.3). Every screen that shows it says "Sample data".
 *
 * Honesty rules for this file: people are fictional and shown with initials
 * (never faces); phone numbers are masked (+91 98••• ••214); labs and
 * suppliers are named by what they do; medicines by generic name; no real
 * clinic, dentist, lab or brand; no tel:, mailto: or WhatsApp links anywhere.
 * AI calls follow decision C22 (CALL_RULES): outgoing 9:00 am to 6:00 pm, an
 * unanswered patient at most once a day and twice a week.
 *
 * The sums the screens print (scripts/dental-kit.test.mjs checks each one):
 *   visits today 34 = 9 done + 3 in chair + 2 waiting + 18 to come + 1 missed + 1 cancelled
 *     (the chair list agrees; 4 new + 30 returning; 3 to come not confirmed)
 *   tomorrow 28 visits: 19 confirmed = 15 by WhatsApp + 4 by AI call at 10:00 am; 9 not yet
 *   follow-ups 43 = Confirm 12 (3 today + 9 tomorrow) + Recalls 18 + Payments 7 + Calls 6; 2 done
 *   calls 23 = 14 in + 9 out = 8 booked or moved + 4 confirmed + 4 questions + 3 handed over
 *     + 2 no answer + 2 other; English 17 + Malayalam 6
 *   billed in October ₹12,48,600 = paid on them ₹9,32,100 + still to collect ₹3,16,500
 *   paid ₹9,32,100 = new money ₹8,22,100 + advances used ₹1,10,000
 *   all open bills (64) ₹4,58,800 = ₹3,16,500 + older ₹1,42,300
 *     = 0 to 30 days ₹3,38,700 (₹3,16,500 + ₹22,200) + ₹72,400 + ₹31,900 + ₹15,800
 *   advances held ₹2,40,000 = 45,000 + 40,000 + 35,000 + 30,000 + 25,000 + 65,000 (11 more)
 *   cash in, October ₹9,51,100 = ₹8,22,100 + ₹75,000 advances + ₹54,000 on older bills
 *   collected today ₹48,350 = UPI ₹27,850 + cash ₹12,500 + card ₹8,000
 *   September profit ₹2,23,900 = ₹13,62,400 − ₹11,38,500 (16.4%); collected view ₹1,67,300 (12.8%)
 *   September expenses ₹11,38,500 = the donut's six parts; shares ₹2,08,600 (45%, 40%, 35%)
 *   the seven balances ₹99,700; Athira's bill ₹18,500, paid ₹11,000 (59%), ₹7,500 due 3 Nov
 *   PO-2026-118 = 10 × ₹780 + 4 × ₹1,650 + 2 × ₹1,250 = ₹16,900 before GST
 *   expiring batches: 20, 25 and 29 days from Mon 26 Oct
 *   Please confirm 142 = 118 + 9 + 3 + 12 (₹16.33 = 142 × ₹0.115); next visit 26 = 21 + 5;
 *     recalls this month 41 = 23 + 18
 *   September report: 96 new = 38 + 21 + 19 + 12 + 6; 49 of 812 missed (6.0%); 47 of 74 estimates (64%)
 */
import { masked } from "./format";

export const PRODUCT = "Odanta";

/* ———————————————— Shared kinds ———————————————— */

/** The five status levels (plan §2.5.3): a pill with a dot and a word */
export type Tone = "good" | "info" | "warning" | "critical" | "neutral";

/** The seven treatment slots and "other" (plan §2.5.4): the colour follows the treatment everywhere */
export type Slot = 1 | 2 | 3 | 4 | 5 | 6 | 7 | "other";

/** Who logs in (the viewer's role chips) */
export type RoleKey = "owner" | "frontDesk" | "dentist" | "accounts" | "patient";

export type DentistKey = "nisha" | "joel" | "sara" | "faisal" | "ann" | "hari";

/** Pastel discs for initials avatars (never faces) */
export type AvatarTint = "peri" | "mint" | "sky" | "rose" | "amber" | "violet" | "peach" | "slate";

/** How a message or call reaches a patient (an automation's channel chips) */
export type Channel = "whatsapp" | "sms" | "email" | "ai" | "followUp" | "staff";

export type ChairNo = 1 | 2 | 3 | 4;

export type VisitStatus = "done" | "inChair" | "waiting" | "confirmed" | "notConfirmed" | "missed" | "cancelled";

/** The fixed labels (plan §2.3) */
export const LABELS = {
  sample: "Sample data",
  sampleCall: "Sample call",
  aiCall: "AI call",
  needsPerson: "Needs a person",
  addOn: "Add-on",
  runsOn: "Runs on Odanta",
} as const;

/* ———————————————— Time and place ———————————————— */

export const TODAY = {
  iso: "2026-10-26",
  long: "Monday, 26 October 2026",
  short: "Mon 26 Oct",
  calendar: "Mon 26 Oct 2026",
  month: "October 2026",
  /** now, 24-hour (the calendar's now line) */
  now: "11:40",
  /** now, as the screens print it */
  nowLabel: "11:40 am",
  /** the phone's status bar */
  clock: "11:40",
  tomorrowIso: "2026-10-27",
  tomorrow: "Tue 27 Oct",
} as const;

export const CLINIC = {
  name: "Sample Dental Clinic",
  place: "Kakkanad, Kochi",
  letterhead: "Sample Dental Clinic, Kakkanad, Kochi",
  /** the clinic's own number, masked like every sample number (printed as text, never a link) */
  phone: masked("300"),
  patients: { kakkanad: 3486, edappally: 1212 },
} as const;

export const BRANCHES = [
  { key: "kakkanad", name: "Kakkanad", main: true, chairs: 4, hours: "Mon to Sat, 9:00 am to 7:00 pm", lunch: "1:00 to 2:00 pm", open: "09:00", close: "19:00", patients: 3486, prefix: "KKD-" },
  { key: "edappally", name: "Edappally", main: false, chairs: 2, hours: "Mon to Sat, 10:00 am to 8:00 pm", lunch: "", open: "10:00", close: "20:00", patients: 1212, prefix: "EDP-" },
] as const;

/** Lunch at Kakkanad (the calendar hatches it) */
export const LUNCH = { start: "13:00", end: "14:00", label: "Lunch, 1:00 to 2:00 pm" } as const;

/**
 * Decision C22, the call rules every AI call follows: outgoing calls 9:00 am
 * to 6:00 pm local time; an unanswered patient at most once a day and twice a
 * week; never again after a "no"; no offer calls by AI. Incoming answering
 * follows the clinic's hours (the sample: 8:00 am to 8:00 pm).
 */
export const CALL_RULES = { window: ["9:00 am", "6:00 pm"], perDay: 1, perWeek: 2, answersFrom: "8:00 am", answersTo: "8:00 pm" } as const;

/** No patient messages in these hours (Automations, Schedules) */
export const QUIET_HOURS = ["9:00 pm", "8:00 am"] as const;

/** The emergency line the receptionist gives (India; lane A's checks.md confirms the number at its source) */
export const EMERGENCY = { number: "112", label: "Emergency: 112 (India)" } as const;

/** Meta's utility message fee to Indian numbers since 1 Oct 2026, before GST (plan §3.4.7; secondary sources) */
export const WHATSAPP_UTILITY_FEE = 0.115;

/* ———————————————— Treatments and statuses ———————————————— */

export const TREATMENTS: readonly { slot: Slot; label: string; short: string; color: string }[] = [
  { slot: 1, label: "Root canal", short: "Root canal", color: "var(--od-s1)" },
  { slot: 2, label: "Cleaning and gum care", short: "Cleaning", color: "var(--od-s2)" },
  { slot: 3, label: "Extraction and surgery", short: "Extraction", color: "var(--od-s3)" },
  { slot: 4, label: "Check-up and consultation", short: "Check-up", color: "var(--od-s4)" },
  { slot: 5, label: "Fillings", short: "Filling", color: "var(--od-s5)" },
  { slot: 6, label: "Braces and aligners", short: "Braces", color: "var(--od-s6)" },
  { slot: 7, label: "Crowns, bridges and dentures", short: "Crowns", color: "var(--od-s7)" },
  { slot: "other", label: "Implants, cosmetic and other", short: "Other", color: "var(--od-s-other)" },
];

/** A slot's mark colour as a CSS value (it follows the light or dark theme) */
export const slotColor = (slot: Slot) => (slot === "other" ? "var(--od-s-other)" : `var(--od-s${slot})`);

/** Each visit status: its word (always printed or on hover) and its chip tone */
export const VISIT_STATUS: Record<VisitStatus, { word: string; tone: Tone }> = {
  done: { word: "Done", tone: "good" },
  inChair: { word: "In chair", tone: "info" },
  waiting: { word: "Waiting", tone: "info" },
  confirmed: { word: "Confirmed", tone: "good" },
  notConfirmed: { word: "Not confirmed", tone: "warning" },
  missed: { word: "Missed", tone: "critical" },
  cancelled: { word: "Cancelled", tone: "neutral" },
};

/* ———————————————— People (first names for dentists, staff by role only) ———————————————— */

export const DENTISTS: Record<
  DentistKey,
  { name: string; initials: string; tint: AvatarTint; work: string; days: string; pay: string; chair?: ChairNo; visiting?: true; share?: number }
> = {
  nisha: { name: "Dr. Nisha", initials: "N", tint: "peri", work: "Owner; general and cosmetic", days: "Mon to Sat", pay: "Owner", chair: 1 },
  joel: { name: "Dr. Joel", initials: "J", tint: "mint", work: "General", days: "Mon to Sat", pay: "Salary", chair: 3 },
  sara: { name: "Dr. Sara", initials: "S", tint: "sky", work: "Children", days: "Mon, Wed, Fri, Sat", pay: "Salary", chair: 4 },
  faisal: { name: "Dr. Faisal", initials: "F", tint: "violet", work: "Root canals, visiting", days: "Mon, Thu", pay: "40% of his fees collected", chair: 2, visiting: true, share: 0.4 },
  ann: { name: "Dr. Ann", initials: "A", tint: "rose", work: "Braces and aligners, visiting", days: "Tue, Fri", pay: "45% of her fees collected", visiting: true, share: 0.45 },
  hari: { name: "Dr. Hari", initials: "H", tint: "peach", work: "Implants, visiting", days: "Sat", pay: "35% of his fees collected", visiting: true, share: 0.35 },
};

/** The logins (the top bar's profile chip) */
export const USERS: Record<RoleKey, { name: string; role: string; initials: string; tint: AvatarTint }> = {
  owner: { name: "Dr. Nisha", role: "Owner", initials: "N", tint: "peri" },
  frontDesk: { name: "Front desk", role: "Kakkanad", initials: "FD", tint: "mint" },
  dentist: { name: "Dr. Nisha", role: "Dentist", initials: "N", tint: "peri" },
  accounts: { name: "Accounts", role: "Kakkanad", initials: "AC", tint: "amber" },
  patient: { name: "Athira Varghese", role: "Patient", initials: "AV", tint: "rose" },
};

/** Initials from a name: "Athira Varghese" → "AV"; "Haris" → "H" */
export const initialsOf = (name: string) =>
  name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const TINTS: readonly AvatarTint[] = ["peri", "mint", "sky", "violet", "peach", "amber", "rose", "slate"];

/** A steady pastel for a name, so the same person keeps the same disc on every screen */
export function tintOf(name: string): AvatarTint {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return TINTS[h % TINTS.length];
}

export type Patient = {
  name: string;
  age?: number;
  sex?: "F" | "M";
  /** the file number; a new caller has none yet */
  file?: string;
  phone?: string;
  /** recorded medical alerts, in the patient's own confirmed words */
  alerts?: readonly string[];
  /** where they are in their treatment */
  where?: string;
  next?: string;
  /** the patients list's status chip (plan §4.3 screen 6) */
  chip?: { tone: Tone; label: string };
};

/**
 * The patients the screens name (plan §4.1; screens.md §4.2), keyed by a
 * short id. Everyone else on the chair list appears there by name only.
 */
export const PATIENTS = {
  athira: { name: "Athira Varghese", age: 34, sex: "F", file: "KKD-2318", phone: masked("214"), alerts: ["Allergy: penicillin (rash, 2019)"], where: "Root canal 36 done; crown prep today; zirconia crown at Lab A, due 2 Nov", next: "Tue 3 Nov, 11:00 am, crown fit", chip: { tone: "info", label: "In treatment" } },
  tobin: { name: "Tobin Varghese", age: 38, sex: "M", file: "KKD-2319", phone: masked("214"), where: "Check-up today 12:00, waiting since 11:35", next: "Today, 12:00 pm", chip: { tone: "info", label: "Today" } },
  ivana: { name: "Ivana Tobin", age: 7, sex: "F", file: "KKD-2320", where: "Sealants on 36 and 46 today 4:00 pm, Dr. Sara; consent given by Athira", next: "Today, 4:00 pm", chip: { tone: "info", label: "Today" } },
  shihab: { name: "Shihab Ali", age: 52, sex: "M", file: "KKD-1194", phone: masked("562"), alerts: ["Diabetes (type 2)"], where: "Implant 46, second stage", next: "Sat 31 Oct, Dr. Hari", chip: { tone: "info", label: "In treatment" } },
  sneha: { name: "Sneha Thomas", age: 27, sex: "F", file: "KKD-2876", phone: masked("845"), where: "Aligners, set 9 of 22", next: "Fri 6 Nov (moved by Odanta Voice from Tue 3 Nov)", chip: { tone: "info", label: "In treatment" } },
  johny: { name: "Johny Kurian", age: 61, sex: "M", file: "KKD-0457", phone: masked("190"), alerts: ["On a blood thinner"], where: "Complete dentures, try-in", next: "Wed 28 Oct", chip: { tone: "info", label: "In treatment" } },
  fathima: { name: "Fathima Rinsha", age: 19, sex: "F", file: "KKD-3102", where: "Braces, monthly review", next: "Fri 13 Nov, Dr. Ann", chip: { tone: "info", label: "In treatment" } },
  arun: { name: "Arun Pillai", age: 41, sex: "M", file: "KKD-0981", phone: masked("377"), where: "Cleaning recall due since 12 Oct, not booked", next: "Recall due 12 Oct", chip: { tone: "warning", label: "Recall due" } },
  lakshmi: { name: "Lakshmi Amma", age: 68, sex: "F", file: "KKD-0213", alerts: ["High blood pressure"], where: "Extraction 18 on Sat 24 Oct; check-in call today", next: "Review Sat 31 Oct", chip: { tone: "info", label: "In treatment" } },
  navas: { name: "Navas K", age: 45, sex: "M", file: "KKD-1650", phone: masked("608"), where: "Fillings 24 and 25 today 5:00 pm; old balance ₹1,200", next: "Today, 5:00 pm", chip: { tone: "warning", label: "Balance due" } },
  neha: { name: "Neha Joseph", age: 31, sex: "F", file: "KKD-3355", where: "Whitening session 2 done today", next: "None booked", chip: { tone: "good", label: "Done" } },
  sajan: { name: "Sajan Gomez", age: 50, sex: "M", file: "KKD-1402", where: "Bridge 14 to 16 at Lab A, due Sat 24 Oct, 2 days late", next: "Fit to book when it's back", chip: { tone: "warning", label: "Balance due" } },
  aysha: { name: "Aysha Hiba", age: 24, sex: "F", file: "KKD-3410", phone: masked("559"), where: "Wisdom tooth 38 consult today 3:00 pm, not confirmed; asked for a callback at 10:12", next: "Today, 3:00 pm", chip: { tone: "info", label: "Today" } },
  kiran: { name: "Kiran Davis", age: 36, sex: "M", file: "KKD-2001", phone: masked("926"), where: "Missed his 10:30 filling (47) today", next: "To rebook", chip: { tone: "critical", label: "Missed" } },
  bincy: { name: "Bincy Mohan", age: 44, sex: "F", file: "KKD-1733", where: "Gum treatment, 2 of 4 quarters done", next: "Today, 2:00 pm", chip: { tone: "info", label: "Today" } },
  bindu: { name: "Bindu Ramesh", age: 39, sex: "F", file: "KKD-2954", phone: masked("461"), where: "Root canal 37, visit 1 today 5:00 pm, not confirmed", next: "Today, 5:00 pm", chip: { tone: "info", label: "Today" } },
  haris: { name: "Haris", age: 29, sex: "M", phone: masked("731"), where: "New caller; Odanta Voice booked a cleaning today 4:30 pm with Dr. Joel", next: "Today, 4:30 pm", chip: { tone: "info", label: "Today" } },
  lijo: { name: "Lijo Philip", sex: "M", file: "KKD-2207", where: "Check-up today 6:00 pm, not confirmed", next: "Today, 6:00 pm", chip: { tone: "info", label: "Today" } },
} satisfies Record<string, Patient>;

export type PatientId = keyof typeof PATIENTS;

/** The patients list's capsule rows, in order (plan §4.3 screen 6; Athira's row is selected) */
export const PATIENT_ROWS: readonly PatientId[] = ["athira", "tobin", "ivana", "shihab", "johny", "sneha", "arun", "navas", "lakshmi", "aysha", "sajan", "neha"];

/* ———————————————— Today at Kakkanad: the chair list (screens.md §4.3, unchanged) ———————————————— */

export type Visit = {
  /** chair and start time ("c1-1100"): a stable id for keys, boxes and rings */
  id: string;
  chair: ChairNo;
  dentist: DentistKey;
  /** 24-hour "HH:MM" */
  start: string;
  end: string;
  patient: string;
  /** children's ages print beside their names */
  age?: number;
  /** the treatment in words ("Crown prep 36"): every visit block prints it */
  work: string;
  tooth?: string;
  slot: Slot;
  status: VisitStatus;
  /** when a waiting patient checked in */
  checkedIn?: string;
  newPatient?: true;
  walkIn?: true;
  /** booked by the AI receptionist (the periwinkle "AI" tag) */
  bookedBy?: "Odanta Voice";
  bookedAt?: string;
  /** a recorded alert (the small red dot) */
  alert?: string;
  note?: string;
};

export const CHAIRS: readonly { chair: ChairNo; dentist: DentistKey; label: string }[] = [
  { chair: 1, dentist: "nisha", label: "Chair 1 · Dr. Nisha" },
  { chair: 2, dentist: "faisal", label: "Chair 2 · Dr. Faisal, visiting" },
  { chair: 3, dentist: "joel", label: "Chair 3 · Dr. Joel" },
  { chair: 4, dentist: "sara", label: "Chair 4 · Dr. Sara, children" },
];

/** The 34 visits at 11:40 am, by chair and time */
export const VISITS: readonly Visit[] = [
  // Chair 1, Dr. Nisha (9)
  { id: "c1-0900", chair: 1, dentist: "nisha", start: "09:00", end: "09:30", patient: "Devika Suresh", work: "Check-up", slot: 4, status: "done" },
  { id: "c1-0930", chair: 1, dentist: "nisha", start: "09:30", end: "10:30", patient: "Neha Joseph", work: "Whitening, session 2", slot: "other", status: "done" },
  { id: "c1-1030", chair: 1, dentist: "nisha", start: "10:30", end: "11:00", patient: "Kiran Davis", work: "Filling 47", tooth: "47", slot: 5, status: "missed" },
  { id: "c1-1100", chair: 1, dentist: "nisha", start: "11:00", end: "12:00", patient: "Athira Varghese", work: "Crown prep 36", tooth: "36", slot: 7, status: "inChair", alert: "Allergy: penicillin" },
  { id: "c1-1200", chair: 1, dentist: "nisha", start: "12:00", end: "12:30", patient: "Tobin Varghese", work: "Check-up", slot: 4, status: "waiting", checkedIn: "11:35" },
  { id: "c1-1400", chair: 1, dentist: "nisha", start: "14:00", end: "15:00", patient: "Bincy Mohan", work: "Deep cleaning, upper left", slot: 2, status: "confirmed" },
  { id: "c1-1500", chair: 1, dentist: "nisha", start: "15:00", end: "15:30", patient: "Aysha Hiba", work: "Wisdom tooth consult", tooth: "38", slot: 4, status: "notConfirmed" },
  { id: "c1-1700", chair: 1, dentist: "nisha", start: "17:00", end: "18:00", patient: "Navas K", work: "Fillings 24 and 25", slot: 5, status: "confirmed" },
  { id: "c1-1800", chair: 1, dentist: "nisha", start: "18:00", end: "18:30", patient: "Lijo Philip", work: "Check-up", slot: 4, status: "notConfirmed" },
  // Chair 2, Dr. Faisal, visiting (7)
  { id: "c2-0900", chair: 2, dentist: "faisal", start: "09:00", end: "10:00", patient: "Shabna P", work: "Root canal 11, visit 1", tooth: "11", slot: 1, status: "done" },
  { id: "c2-1000", chair: 2, dentist: "faisal", start: "10:00", end: "11:00", patient: "Nikhil Babu", work: "Root canal 26, visit 3", tooth: "26", slot: 1, status: "done" },
  { id: "c2-1100", chair: 2, dentist: "faisal", start: "11:00", end: "12:00", patient: "Jerin Roy", work: "Root canal 46, visit 2", tooth: "46", slot: 1, status: "inChair" },
  { id: "c2-1200", chair: 2, dentist: "faisal", start: "12:00", end: "13:00", patient: "Rinsa K", work: "Root canal 15, visit 1", tooth: "15", slot: 1, status: "confirmed" },
  { id: "c2-1400", chair: 2, dentist: "faisal", start: "14:00", end: "15:00", patient: "Haneef M", work: "Root canal 36, visit 2", tooth: "36", slot: 1, status: "confirmed" },
  { id: "c2-1500", chair: 2, dentist: "faisal", start: "15:00", end: "16:00", patient: "Anitha Paul", work: "Root canal 24, visit 1", tooth: "24", slot: 1, status: "confirmed" },
  { id: "c2-1700", chair: 2, dentist: "faisal", start: "17:00", end: "18:00", patient: "Bindu Ramesh", work: "Root canal 37, visit 1", tooth: "37", slot: 1, status: "notConfirmed" },
  // Chair 3, Dr. Joel (12)
  { id: "c3-0900", chair: 3, dentist: "joel", start: "09:00", end: "09:30", patient: "Gopika S", work: "Check-up", slot: 4, status: "done" },
  { id: "c3-0930", chair: 3, dentist: "joel", start: "09:30", end: "10:00", patient: "Faris M", work: "Cleaning", slot: 2, status: "done" },
  { id: "c3-1000", chair: 3, dentist: "joel", start: "10:00", end: "10:45", patient: "Johny Kurian", work: "Dentures, bite record", slot: 7, status: "done", alert: "On a blood thinner" },
  { id: "c3-1045", chair: 3, dentist: "joel", start: "10:45", end: "11:15", patient: "Anoop K", work: "Toothache check", slot: 4, status: "done", walkIn: true, newPatient: true },
  { id: "c3-1115", chair: 3, dentist: "joel", start: "11:15", end: "11:45", patient: "Sruthi V", work: "Cleaning", slot: 2, status: "inChair" },
  { id: "c3-1145", chair: 3, dentist: "joel", start: "11:45", end: "12:15", patient: "Rahul P", work: "Filling 16", tooth: "16", slot: 5, status: "waiting", checkedIn: "11:32" },
  { id: "c3-1215", chair: 3, dentist: "joel", start: "12:15", end: "12:45", patient: "Sameer Ali", work: "Extraction 48, review", tooth: "48", slot: 3, status: "confirmed" },
  { id: "c3-1400", chair: 3, dentist: "joel", start: "14:00", end: "14:30", patient: "Divya Raj", work: "Cleaning", slot: 2, status: "confirmed" },
  { id: "c3-1430", chair: 3, dentist: "joel", start: "14:30", end: "15:30", patient: "Jose Antony", work: "Crown fit 16", tooth: "16", slot: 7, status: "confirmed" },
  { id: "c3-1630", chair: 3, dentist: "joel", start: "16:30", end: "17:00", patient: "Haris", work: "Cleaning", slot: 2, status: "confirmed", newPatient: true, bookedBy: "Odanta Voice", bookedAt: "11:39" },
  { id: "c3-1730", chair: 3, dentist: "joel", start: "17:30", end: "18:00", patient: "Ramesh T", work: "Check-up", slot: 4, status: "confirmed" },
  { id: "c3-1800", chair: 3, dentist: "joel", start: "18:00", end: "18:30", patient: "Vineeth S", work: "Filling 36", tooth: "36", slot: 5, status: "confirmed" },
  // Chair 4, Dr. Sara, children (6)
  { id: "c4-0930", chair: 4, dentist: "sara", start: "09:30", end: "10:00", patient: "Aadhi", age: 5, work: "Tooth pain check", slot: 4, status: "done", walkIn: true, newPatient: true },
  { id: "c4-1230", chair: 4, dentist: "sara", start: "12:30", end: "13:00", patient: "Aadhya", age: 6, work: "Fluoride", slot: 2, status: "confirmed" },
  { id: "c4-1600", chair: 4, dentist: "sara", start: "16:00", end: "16:30", patient: "Ivana Tobin", age: 7, work: "Sealants 36 and 46", slot: 2, status: "confirmed" },
  { id: "c4-1630", chair: 4, dentist: "sara", start: "16:30", end: "17:00", patient: "Rayan", age: 9, work: "Filling 75", tooth: "75", slot: 5, status: "confirmed" },
  { id: "c4-1700", chair: 4, dentist: "sara", start: "17:00", end: "17:30", patient: "Krish", age: 11, work: "Braces consult", slot: 6, status: "confirmed", newPatient: true },
  { id: "c4-1730", chair: 4, dentist: "sara", start: "17:30", end: "18:00", patient: "Nivedya", age: 8, work: "Check-up", slot: 4, status: "cancelled", note: "Rebooked to Wed" },
];

/** The day's counts as the dashboard prints them (the test recounts them from VISITS) */
export const VISITS_TODAY = {
  total: 34,
  done: 9,
  inChair: 3,
  waiting: 2,
  toCome: 18,
  missed: 1,
  cancelled: 1,
  /** the dashboard bar's fifth part: "2 missed or cancelled" */
  missedOrCancelled: 2,
  newPatients: 4,
  returning: 30,
  walkIns: 2,
  /** still to come and not confirmed: the calendar's "Not confirmed (3)" */
  notConfirmed: ["Aysha Hiba", "Bindu Ramesh", "Lijo Philip"],
} as const;

/** The dashboard's "Chairs now" (each figure follows from VISITS at 11:40) */
export const CHAIRS_NOW: readonly {
  chair: ChairNo;
  dentist: string;
  patient?: string;
  work?: string;
  minutes?: number;
  of?: number;
  free?: string;
  next: string;
  nextNote: string;
}[] = [
  { chair: 1, dentist: "Dr. Nisha", patient: "Athira Varghese", work: "Crown prep 36", minutes: 40, of: 60, next: "Tobin Varghese", nextNote: "waiting since 11:35" },
  { chair: 2, dentist: "Dr. Faisal (visiting)", patient: "Jerin Roy", work: "Root canal 46, visit 2", minutes: 40, of: 60, next: "Rinsa K", nextNote: "at 12:00" },
  { chair: 3, dentist: "Dr. Joel", patient: "Sruthi V", work: "Cleaning", minutes: 25, of: 30, next: "Rahul P", nextNote: "waiting since 11:32" },
  { chair: 4, dentist: "Dr. Sara", free: "Free until 12:30", next: "Aadhya (6)", nextNote: "fluoride" },
];

/** The calendar's left column (plan §4.3 screen 3) */
export const WAITING_NOW: readonly { patient: string; since: string; chair: ChairNo }[] = [
  { patient: "Tobin Varghese", since: "11:35", chair: 1 },
  { patient: "Rahul P", since: "11:32", chair: 3 },
];
export const NOT_CONFIRMED: readonly { patient: string; short: string; time: string }[] = [
  { patient: "Aysha Hiba", short: "Aysha", time: "3:00" },
  { patient: "Bindu Ramesh", short: "Bindu", time: "5:00" },
  { patient: "Lijo Philip", short: "Lijo", time: "6:00" },
];

/** Free times that matter today (the AI offered Chair 3's 4:30 and 5:00 before Haris took 4:30) */
export const FREE_TODAY = {
  chair3: ["15:30", "16:00", "17:00"],
  chair1: ["18:30"],
  /** the booking drawer's chips for a cleaning with Dr. Joel, after Haris's booking */
  drawerChips: ["3:30", "4:00", "5:00"],
} as const;

/** The drag in the calendar (the tour's scene 5) */
export const CALENDAR_MOVE = {
  visit: "c1-1500",
  patient: "Aysha Hiba",
  from: "15:00",
  to: "18:30",
  chair: 1 as ChairNo,
  clash: "Chair 1 is busy 6:00 to 6:30",
  toast: "Moved to 6:30 pm. Send Aysha a WhatsApp?",
  actions: ["Send", "Not now"],
} as const;

/** The booking drawer (plan §4.3 screen 3) */
export const BOOKING = {
  duplicate: "A patient with this phone exists: Tobin Varghese. Same family?",
  nextStep: "Crown fit 36",
  optedIn: "Opted in 12 Oct",
  due: "₹7,500 due at this visit",
  booked: "Booked. WhatsApp sent.",
  hover: { balance: "₹7,500 at the fit", lastVisit: "19 Oct, root canal 36, visit 2", actions: ["Check in", "Move", "Message", "Cancel"] },
} as const;

/** Tomorrow, Tue 27 Oct (rule AR-02: WhatsApp at 9:00 am; patients who prefer calls get an AI call at 10:00 am) */
export const TOMORROW = {
  iso: "2026-10-27",
  label: "Tue 27 Oct",
  visits: 28,
  /** WhatsApp requests sent at 9:00 am today; the other 4 prefer calls */
  whatsAppSent: 24,
  confirmed: 19,
  byWhatsApp: 15,
  byAiCall: 4,
  aiCallAt: "10:00 am",
  notYet: 9,
  voiceCallsAt: "5:00 pm",
  /** Dr. Nisha's free times tomorrow evening (Ask Odanta's Lijo Philip answer) */
  freeNisha: ["5:30 pm", "6:00 pm"],
} as const;

/** The week (Mon 26 to Sat 31 Oct): visits a day and the visiting dentist */
export const WEEK: readonly { iso: string; visits: number; visiting?: string }[] = [
  { iso: "2026-10-26", visits: 34, visiting: "Dr. Faisal" },
  { iso: "2026-10-27", visits: 28, visiting: "Dr. Ann" },
  { iso: "2026-10-28", visits: 30 },
  { iso: "2026-10-29", visits: 31, visiting: "Dr. Faisal" },
  { iso: "2026-10-30", visits: 29, visiting: "Dr. Ann" },
  { iso: "2026-10-31", visits: 24, visiting: "Dr. Hari" },
];

/** October 2026: closed on Sundays, Fri 2 Oct (Gandhi Jayanti) and Tue 20 Oct (Mahanavami) */
export const CLOSED_DAYS: Readonly<Record<string, string>> = { "2026-10-02": "Gandhi Jayanti", "2026-10-20": "Mahanavami" };

/** Visits a day in October (open days only; 26 to 31 are this week's bookings) */
export const OCTOBER_VISITS: Readonly<Record<number, number>> = {
  1: 30, 3: 22, 5: 33, 6: 27, 7: 29, 8: 31, 9: 28, 10: 23, 12: 35, 13: 29, 14: 28, 15: 32, 16: 30, 17: 25,
  19: 31, 21: 27, 22: 33, 23: 29, 24: 26, 26: 34, 27: 28, 28: 30, 29: 31, 30: 29, 31: 24,
};

/** The month view's dots: the day's main treatments follow who works that day (Dr. Faisal Mon and Thu, Dr. Ann Tue and Fri, Dr. Hari Sat) */
export const WEEKDAY_SLOTS: Readonly<Record<number, readonly Slot[]>> = {
  1: [1, 2, 4],
  2: [6, 5, 4],
  3: [2, 5, 7],
  4: [1, 3, 4],
  5: [6, 2, 7],
  6: ["other", 4, 2],
};

/** Is the clinic closed that day? (Sundays and the two holidays) */
export function isClosed(iso: string): boolean {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay() === 0 || Object.prototype.hasOwnProperty.call(CLOSED_DAYS, iso);
}

/* ———————————————— Today's follow-ups (plan §3.4.4 and §4.3 screen 1) ———————————————— */

export type FollowUpRow = {
  id: string;
  who: string;
  reason: string;
  chip: { tone: Tone; label: string };
  /** the last attempt or what happens next */
  detail?: string;
  /** the one-tap action */
  action: string;
  /** the periwinkle tag on rows the AI handled */
  via?: string;
  done?: true;
};

export const FOLLOW_UPS = {
  total: 43,
  done: 2,
  confirmToday: 3,
  confirmTomorrow: 9,
  tabs: [
    { key: "all", label: "All", count: 43 },
    { key: "confirm", label: "Confirm", count: 12 },
    { key: "recalls", label: "Recalls", count: 18 },
    { key: "payments", label: "Payments", count: 7 },
    { key: "calls", label: "Calls", count: 6 },
  ],
  /** the widget's five rows under "All" (urgent first) */
  rows: [
    { id: "aysha", who: "Aysha Hiba", reason: "Asked for a callback: wisdom tooth pain (10:12)", chip: { tone: "warning", label: "Needs a person" }, detail: "Handed over by Odanta Voice", action: "Call back", via: "Handed over by Odanta Voice" },
    { id: "kiran", who: "Kiran Davis", reason: "Missed his 10:30 filling", chip: { tone: "neutral", label: "No answer (1)" }, detail: "AI called 11:05, no answer · WhatsApp sent with free times · next call tomorrow 10:00 am", action: "Call now", via: "Handled by Odanta Voice" },
    { id: "bindu", who: "Bindu Ramesh", reason: "Today's 5:00 pm root canal not confirmed", chip: { tone: "info", label: "Waiting for a reply" }, detail: "WhatsApp 9:00 am, no reply · AI calls at 1:00 pm", action: "Let AI call now" },
    { id: "arun", who: "Arun Pillai", reason: "Cleaning recall, two weeks late", chip: { tone: "warning", label: "Overdue" }, detail: "WhatsApp 12 and 19 Oct, no reply", action: "Call" },
    { id: "navas", who: "Navas K", reason: "Balance ₹1,200, 15 days", chip: { tone: "warning", label: "Balance due" }, detail: "Payment link sent 18 Oct · AI call at 3:00 pm", action: "Send link again" },
  ] as readonly FollowUpRow[],
  /** Bindu's row once "Let AI call now" is pressed */
  aiCalling: { label: "AI calling…", tone: "info" as Tone },
  footer: { text: "Tomorrow's 9 unconfirmed visits: Odanta Voice calls at 5:00 pm", action: "Change", all: "See all 43" },
} as const;

/** Each tab's rows (each follow-up has one type; a patient may have two, like Aysha's callback and her 3:00 pm confirmation) */
export const FOLLOW_UPS_BY_TAB: Readonly<Record<"confirm" | "recalls" | "payments" | "calls", readonly FollowUpRow[]>> = {
  confirm: [
    { id: "c-aysha", who: "Aysha Hiba", reason: "Today's 3:00 pm wisdom tooth consult not confirmed", chip: { tone: "warning", label: "Not confirmed" }, detail: "WhatsApp 9:00 am, no reply", action: "Call" },
    { id: "c-bindu", who: "Bindu Ramesh", reason: "Today's 5:00 pm root canal not confirmed", chip: { tone: "info", label: "Waiting for a reply" }, detail: "WhatsApp 9:00 am, no reply · AI calls at 1:00 pm", action: "Let AI call now" },
    { id: "c-lijo", who: "Lijo Philip", reason: "Today's 6:00 pm check-up not confirmed", chip: { tone: "warning", label: "Not confirmed" }, detail: "WhatsApp 9:00 am, no reply", action: "Call" },
    { id: "c-tomorrow", who: "9 patients", reason: "Tomorrow's visits not confirmed yet", chip: { tone: "info", label: "Waiting for a reply" }, detail: "WhatsApp 9:00 am · Odanta Voice calls at 5:00 pm", action: "Change" },
  ],
  recalls: [
    { id: "r-shameer", who: "Shameer A", reason: "Cleaning recall, due 3 Oct", chip: { tone: "warning", label: "Overdue" }, detail: "WhatsApp 3 and 10 Oct, no reply", action: "Call" },
    { id: "r-rinu", who: "Riya Mammen", reason: "Cleaning recall, due 8 Oct", chip: { tone: "warning", label: "Overdue" }, detail: "WhatsApp 8 and 15 Oct, no reply", action: "Call" },
    { id: "r-arun", who: "Arun Pillai", reason: "Cleaning recall, two weeks late", chip: { tone: "warning", label: "Overdue" }, detail: "WhatsApp 12 and 19 Oct, no reply", action: "Call" },
    { id: "r-anitha", who: "Anitha K", reason: "Cleaning recall, due 14 Oct", chip: { tone: "warning", label: "Overdue" }, detail: "WhatsApp 14 and 21 Oct, no reply", action: "Call" },
    { id: "r-albin", who: "Albin Joy", reason: "Cleaning recall, due 16 Oct", chip: { tone: "warning", label: "Overdue" }, detail: "WhatsApp 16 and 23 Oct, no reply", action: "Call" },
    { id: "r-nandana", who: "Nandana P", reason: "Cleaning recall, due 17 Oct", chip: { tone: "warning", label: "Overdue" }, detail: "WhatsApp 17 and 24 Oct, no reply", action: "Call" },
  ],
  payments: [
    { id: "p-athira", who: "Athira Varghese", reason: "Balance ₹7,500 on INV-2026-1043", chip: { tone: "info", label: "Due 3 Nov" }, detail: "At the crown fit, 3 Nov", action: "Payment reminder" },
    { id: "p-johny", who: "Johny Kurian", reason: "Balance ₹14,000 on INV-2026-0998", chip: { tone: "warning", label: "Due soon" }, detail: "Reminder 27 Oct, before the try-in", action: "Payment reminder" },
    { id: "p-sneha", who: "Sneha Thomas", reason: "Balance ₹40,000 on INV-2026-0712", chip: { tone: "info", label: "Plan" }, detail: "Plan: 4 × ₹10,000, next 6 Nov", action: "Payment reminder" },
    { id: "p-shihab", who: "Shihab Ali", reason: "Balance ₹22,000 on INV-2026-0954", chip: { tone: "warning", label: "Pending" }, detail: "AI call 29 Oct", action: "Payment reminder" },
    { id: "p-sajan", who: "Sajan Gomez", reason: "Balance ₹11,000 on INV-2026-1021", chip: { tone: "info", label: "At the fit" }, detail: "At the fit (to book)", action: "Payment reminder" },
    { id: "p-bincy", who: "Bincy Mohan", reason: "Balance ₹4,000 on INV-2026-0987", chip: { tone: "warning", label: "Overdue" }, detail: "Payment link sent 24 Oct", action: "Send link again" },
    { id: "p-navas", who: "Navas K", reason: "Balance ₹1,200 on INV-2026-1012", chip: { tone: "warning", label: "Balance due" }, detail: "AI call today 3:00 pm", action: "Send link again" },
  ],
  calls: [
    { id: "k-aysha", who: "Aysha Hiba", reason: "Asked for a callback: wisdom tooth pain (10:12)", chip: { tone: "warning", label: "Needs a person" }, detail: "Handed over by Odanta Voice", action: "Call back", via: "Handed over by Odanta Voice" },
    { id: "k-shihab", who: "Shihab Ali", reason: "Insurance question (09:31)", chip: { tone: "warning", label: "Needs a person" }, detail: "Handed over by Odanta Voice", action: "Call back", via: "Handed over by Odanta Voice" },
    { id: "k-nisha", who: masked("407", "+91 99"), reason: "Asked for Dr. Nisha by name (10:26)", chip: { tone: "warning", label: "Needs a person" }, detail: "Handed over by Odanta Voice", action: "Call back", via: "Handed over by Odanta Voice" },
    { id: "k-kiran", who: "Kiran Davis", reason: "Missed his 10:30 filling", chip: { tone: "neutral", label: "No answer (1)" }, detail: "AI called 11:05, no answer · next call tomorrow 10:00 am", action: "Call now", via: "Handled by Odanta Voice" },
    { id: "k-lakshmi", who: "Lakshmi Amma", reason: "Check-in after Saturday's extraction", chip: { tone: "good", label: "Done" }, detail: "AI call 10:00 · no pain, swelling or bleeding", action: "Open", via: "Handled by Odanta Voice", done: true },
    { id: "k-missed", who: masked("118", "+91 97"), reason: "Returned a missed call", chip: { tone: "good", label: "Done" }, detail: "AI call 09:20 · booked Wed 28 Oct, 10:00 am", action: "Open", via: "Handled by Odanta Voice", done: true },
  ],
};

/** The 18 cleaning recalls due 1 to 26 Oct and not booked: the 6 who didn't answer two WhatsApps, then "12 more".
 *  Each of the 6 got the second reminder at least two days before the sample day (26 Oct), so "no reply" reads true */
export const RECALLS = {
  due: 18,
  more: 12,
  rows: [
    { name: "Shameer A", due: "3 Oct", dueIso: "2026-10-03", lastCleaning: "3 Apr", whatsapp: "3 and 10 Oct, no reply", agreedToCalls: true },
    { name: "Riya Mammen", due: "8 Oct", dueIso: "2026-10-08", lastCleaning: "8 Apr", whatsapp: "8 and 15 Oct, no reply", agreedToCalls: true },
    { name: "Arun Pillai", due: "12 Oct", dueIso: "2026-10-12", lastCleaning: "12 Apr", whatsapp: "12 and 19 Oct, no reply", agreedToCalls: true },
    { name: "Anitha K", due: "14 Oct", dueIso: "2026-10-14", lastCleaning: "14 Apr", whatsapp: "14 and 21 Oct, no reply", agreedToCalls: true },
    { name: "Albin Joy", due: "16 Oct", dueIso: "2026-10-16", lastCleaning: "16 Apr", whatsapp: "16 and 23 Oct, no reply", agreedToCalls: true },
    { name: "Nandana P", due: "17 Oct", dueIso: "2026-10-17", lastCleaning: "17 Apr", whatsapp: "17 and 24 Oct, no reply", agreedToCalls: true },
  ],
} as const;

/* ———————————————— Odanta Voice, the AI receptionist's morning (23 calls by 11:40) ———————————————— */

export const CALLS = {
  total: 23,
  in: 14,
  out: 9,
  /** incoming: 10 handled (booked 4, moved 2, questions 4), 3 handed to the team, 1 hung up */
  inbound: { booked: 4, moved: 2, questions: 4, handedOver: 3, hungUp: 1 },
  /** outgoing: 4 confirmations (all confirmed), Lakshmi Amma's check-in, a missed call returned and booked, 2 next-visit calls (1 booked, 1 no answer), Kiran Davis (no answer) */
  outbound: { confirmations: 4, checkIn: 1, returnedMissed: 1, nextVisit: 2, nextVisitBooked: 1, nextVisitNoAnswer: 1, missedVisit: 1 },
  /** the donut on the calls screen */
  outcomes: [
    { key: "booked", label: "Booked or moved", value: 8, tone: "good" as Tone },
    { key: "confirmed", label: "Confirmed", value: 4, tone: "good" as Tone },
    { key: "questions", label: "Questions answered", value: 4, tone: "info" as Tone },
    { key: "handed", label: "Handed over", value: 3, tone: "warning" as Tone },
    { key: "noAnswer", label: "No answer", value: 2, tone: "neutral" as Tone },
    { key: "other", label: "Other", value: 2, tone: "neutral" as Tone, note: "one hung up, one check-in after surgery" },
  ],
  languages: { english: 17, malayalam: 6 },
  /** the dashboard's mint card */
  card: { calls: "23 calls today", booked: "8 visits booked or moved", handed: "3 handed to your team", live: "On a call now" },
  /** the calls screen's mint pill */
  status: "On · answers 8:00 am to 8:00 pm · hands over to the front desk",
} as const;

export type CallRow = { time: string; way: "In" | "Out"; who: string; why: string; outcome: string; tone: Tone; length: string; live?: true };

/** Today's calls (8 of 23; plan §4.3 screen 4) */
export const CALL_LOG: readonly CallRow[] = [
  { time: "11:38", way: "In", who: "New caller", why: "Cleaning this evening", outcome: "On the call · booked 4:30 pm", tone: "info", length: "01:12", live: true },
  { time: "11:05", way: "Out", who: "Kiran Davis", why: "Missed visit", outcome: "No answer", tone: "neutral", length: "00:28" },
  { time: "10:41", way: "In", who: "Jose Antony", why: "Timings and parking", outcome: "Answered", tone: "good", length: "01:46" },
  { time: "10:12", way: "In", who: "Aysha Hiba", why: "Wisdom tooth pain for two days", outcome: "Handed to the front desk (pain)", tone: "warning", length: "02:10" },
  { time: "10:00", way: "Out", who: "Lakshmi Amma", why: "Check-in after an extraction", outcome: "Fine, no bleeding", tone: "good", length: "01:38" },
  { time: "09:48", way: "In", who: "Sneha Thomas", why: "Move her aligner review", outcome: "Moved to Fri 6 Nov", tone: "good", length: "01:52" },
  { time: "09:31", way: "In", who: "Shihab Ali", why: "Insurance question", outcome: "Handed to the front desk", tone: "warning", length: "01:24" },
  { time: "09:20", way: "Out", who: masked("118", "+91 97"), why: "Returned a missed call", outcome: "Booked Wed 28 Oct, 10:00 am", tone: "good", length: "02:05" },
];

/** The live call (plan §4.3 screen 4; the opening is plan §3.4.2's master wording, locked on) */
export const LIVE_CALL = {
  caller: "New caller",
  phone: masked("731"),
  duration: "01:12",
  language: "English",
  started: "11:38",
  lines: [
    { who: "ai", text: "Hello, this is Sample Dental Clinic in Kakkanad. I'm the clinic's AI assistant, and this call is recorded. Say 'staff' or press 0 at any time to speak to our team. How can I help?" },
    { who: "caller", text: "Hi, I'd like to get my teeth cleaned. Anything this evening?" },
    { who: "ai", text: "Dr. Joel is free at 4:30 or 5:00 pm today. Which suits you?" },
    { who: "caller", text: "4:30, please." },
    { who: "ai", text: "Done: a cleaning with Dr. Joel today at 4:30 pm. May I have your name?" },
    { who: "caller", text: "Haris." },
    { who: "ai", text: "Thank you, Haris. Shall Sample Dental Clinic send you the details and directions as WhatsApp messages?" },
    { who: "caller", text: "Yes, please." },
  ] as readonly { who: "ai" | "caller"; text: string }[],
  doing: [
    { step: "Understood", text: "Book a cleaning, this evening" },
    { step: "Checked", text: "2 free times with Dr. Joel" },
    { step: "Booked", text: "4:30 pm, Chair 3, Dr. Joel · new patient file: Haris" },
    { step: "Consent", text: "WhatsApp messages: yes, on this call (recorded)" },
    { step: "Queued", text: "WhatsApp: booking confirmation" },
  ],
  buttons: ["Take over the call", "Listen", "End"],
  takenOver: "You're on the call",
  /** the person who takes a hand-over sees this summary */
  handOverSummary: "Aysha Hiba · wisdom tooth pain for two days · wants to come today",
} as const;

/** Calls the rules have lined up (each says which rule queued it) */
export const LINED_UP: readonly { day: "Today" | "Tomorrow"; time: string; who: string; why: string; rule: string }[] = [
  { day: "Today", time: "1:00 pm", who: "Bindu Ramesh", why: "Confirm today's 5:00 pm root canal", rule: "Please confirm (AR-02)" },
  { day: "Today", time: "3:00 pm", who: "Navas K", why: "Balance ₹1,200", rule: "Balance due (AR-13)" },
  { day: "Today", time: "5:00 pm", who: "9 patients", why: "Confirm tomorrow's visits", rule: "Please confirm (AR-02)" },
  { day: "Tomorrow", time: "10:00 am", who: "Kiran Davis", why: "Missed visit, second try", rule: "Missed visit (AR-04)" },
];

/** The receptionist's settings drawer */
export const VOICE_SETTINGS = {
  locked: ["I'm the clinic's AI assistant", "this call is recorded"],
  lockedNote: "The AI and recording lines are locked on",
  languages: ["English", "Malayalam"],
  voice: "Clear and calm",
  answers: "Answers calls 8:00 am to 8:00 pm",
  callWindow: "Outgoing calls 9:00 am to 6:00 pm",
  tries: "If unanswered: at most once a day and twice a week",
  handOver: { number: masked("300"), when: "When asked, when unsure, and on pain, swelling, bleeding, an injury, a complaint or a billing dispute" },
  recording: "Recording on · kept 12 months",
  emergency: EMERGENCY.label,
  mayAnswer: ["Timings", "Address and parking", "The price list", "Your clinic's own questions and answers"],
} as const;

/* ———————————————— Automations (plan §3.4.3 and §4.3 screen 5) ———————————————— */

export type Rule = {
  id: string;
  name: string;
  when: string;
  steps: string;
  stops: string;
  category: string;
  mark: "Core" | "Later";
  on: boolean;
  channels: readonly Channel[];
  /** the screen's card for the twelve rules shown, with this week's numbers */
  card?: { label: string; when: string; does: string; week: string; group: string };
};

/** The 27 starter rules; the twelve with a card show on the Automations screen, in this order */
export const RULES: readonly Rule[] = [
  { id: "AR-01", name: "Booking confirmation", when: "On booking", steps: "WhatsApp (SMS without a WhatsApp opt-in): date, time, dentist, map link, \"add to calendar\"", stops: "", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "sms"] },
  { id: "AR-02", name: "Please confirm", when: "9:00 am the day before (visits booked less than a day ahead: 9:00 am on the day)", steps: "WhatsApp with Confirm and Change buttons (patients who prefer calls: an AI call at 10:00 am instead); no reply by 5:00 pm (same day: 4 hours): AI call, or SMS; still nothing: a follow-up \"Confirm by phone\"", stops: "Confirmed, moved or cancelled", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "ai", "followUp"], card: { label: "Please confirm", when: "9:00 am the day before", does: "WhatsApp with Confirm and Change; no reply by 5:00 pm → AI call; no answer → a follow-up", week: "142 sent · 118 confirmed · 9 moved · 3 cancelled · 12 waiting", group: "Visits" } },
  { id: "AR-03", name: "Day-of reminder", when: "2 hours before", steps: "SMS or WhatsApp with directions", stops: "", category: "Utility", mark: "Core", on: true, channels: ["sms"], card: { label: "Day-of reminder", when: "2 hours before", does: "SMS with directions", week: "131 sent", group: "Visits" } },
  { id: "AR-04", name: "Missed visit", when: "30 minutes after the start, not arrived", steps: "AI call (or WhatsApp \"We missed you\"); if no answer, WhatsApp with free times; next day a second call; day 3 a follow-up", stops: "Rebooked", category: "Utility", mark: "Core", on: true, channels: ["ai", "whatsapp", "followUp"], card: { label: "Missed visit", when: "30 minutes after the start", does: "AI call; WhatsApp with free times; next-day call; day-3 follow-up", week: "6 · 3 rebooked", group: "Visits" } },
  { id: "AR-05", name: "Freed slot", when: "A cancellation", steps: "WhatsApp to waiting-list patients in order; the first to accept gets it", stops: "Slot filled", category: "Utility", mark: "Core", on: true, channels: ["whatsapp"] },
  { id: "AR-06", name: "Next sitting not booked", when: "1 day after a visit, when the plan has sittings left and none is booked", steps: "WhatsApp with free times; day 3 AI call or SMS; day 7 a follow-up", stops: "Booked", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "ai", "followUp"], card: { label: "Next sitting not booked", when: "1 day after a visit", does: "WhatsApp with free times; day 3 AI call; day 7 follow-up", week: "11 sent · 7 booked", group: "Next visits and recalls" } },
  { id: "AR-07", name: "Next visit date", when: "The dentist sets \"review in 7 days\" or \"in 3 months\"", steps: "Book it at the desk, or WhatsApp with free times 7 days before the date, then AR-01; not booked by the date: AR-06's steps", stops: "Booked", category: "Utility", mark: "Core", on: true, channels: ["whatsapp"], card: { label: "Next visit date", when: "The dentist sets the next visit", does: "Book it, or offer times 7 days before", week: "26 set · 21 booked · 5 waiting", group: "Next visits and recalls" } },
  { id: "AR-08", name: "Recall due", when: "On the due date (each patient's interval; six months by default)", steps: "WhatsApp with free times (SMS without WhatsApp); day 7 a second WhatsApp; day 21 a follow-up for the desk; day 60 the win-back list; optional step, off by default: an AI call on day 14 for patients who agreed to reminder calls", stops: "Booked", category: "Utility, or marketing if Meta classes it so", mark: "Core", on: true, channels: ["whatsapp", "followUp"], card: { label: "Cleaning recall", when: "On the due date", does: "WhatsApp; day 7 a second WhatsApp; day 21 a follow-up", week: "This month: 41 due · 23 booked · 18 waiting", group: "Next visits and recalls" } },
  { id: "AR-09", name: "After-visit summary", when: "Visit closed", steps: "WhatsApp: what was done, the prescription PDF, the next visit, the patient app link", stops: "", category: "Utility", mark: "Core", on: true, channels: ["whatsapp"] },
  { id: "AR-10", name: "Care instructions", when: "Procedure done (extraction, implant, root canal, whitening and others)", steps: "WhatsApp PDF in the patient's language", stops: "", category: "Utility", mark: "Core", on: true, channels: ["whatsapp"] },
  { id: "AR-11", name: "Next-day check-in", when: "10:00 am on the next working day after an extraction, implant or surgery", steps: "WhatsApp \"Reply 1 if you are fine, 2 if you need us\", or an AI call for patients who prefer calls; a \"2\", any pain, swelling or bleeding, or no reply by 2:00 pm: an urgent follow-up for the dentist and the desk", stops: "Reply \"1\"", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "ai"], card: { label: "Next-day check-in", when: "10:00 am, the next working day after surgery", does: "WhatsApp, or an AI call for patients who prefer calls; any \"need us\" → the dentist", week: "5 sent · 1 handed over", group: "After the visit" } },
  { id: "AR-12", name: "Receipt", when: "Payment received", steps: "WhatsApp or email receipt", stops: "", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "email"] },
  { id: "AR-13", name: "Balance due", when: "7 days after a bill with a balance", steps: "WhatsApp with the amount and how to pay (UPI QR; a payment link with online payments); day 15 AI call or SMS; day 30 the owner's list, a follow-up for accounts", stops: "Paid", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "ai"], card: { label: "Balance due", when: "7 days after a bill with a balance", does: "WhatsApp with a payment link; day 15 AI call; day 30 the owner's list", week: "19 sent · ₹62,400 paid", group: "Money" } },
  { id: "AR-14", name: "Instalment due", when: "2 days before the due date", steps: "WhatsApp with the amount and how to pay; 3 days late, a follow-up", stops: "Paid", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "followUp"] },
  { id: "AR-15", name: "Advance running low", when: "A plan's advance falls below the next sitting's fee", steps: "Tell the desk; message the patient before the visit", stops: "Topped up", category: "Utility", mark: "Core", on: true, channels: ["staff", "whatsapp"] },
  { id: "AR-16", name: "Lab work back", when: "The lab status turns \"back\"", steps: "WhatsApp with fitting times; 2 days later AI call or SMS", stops: "Fit booked", category: "Utility", mark: "Core", on: true, channels: ["whatsapp", "ai"], card: { label: "Lab work back", when: "The lab marks it back", does: "WhatsApp with fitting times; 2 days later an AI call", week: "4 sent", group: "Lab and stock" } },
  { id: "AR-17", name: "Aligner tray change", when: "Every N days per case", steps: "WhatsApp \"Time for tray 10\"", stops: "Case closed", category: "Utility", mark: "Later", on: false, channels: ["whatsapp"] },
  { id: "AR-18", name: "Estimate not accepted", when: "7 days after the estimate", steps: "A follow-up: a person calls; no automatic sales message", stops: "Accepted or declined", category: "None", mark: "Core", on: true, channels: ["followUp"] },
  { id: "AR-19", name: "Feedback and review", when: "2 hours after the visit closes", steps: "WhatsApp asking how the visit went, with the Google review link, to every patient", stops: "", category: "Utility", mark: "Core", on: true, channels: ["whatsapp"], card: { label: "Feedback", when: "2 hours after the visit", does: "WhatsApp asking how it went, to every patient", week: "On", group: "After the visit" } },
  { id: "AR-20", name: "Birthday", when: "On the day, 10:00 am", steps: "WhatsApp greeting, opted-in patients only; ships switched off", stops: "", category: "Marketing", mark: "Core", on: false, channels: ["whatsapp"], card: { label: "Birthday wishes", when: "On the birthday", does: "WhatsApp to opted-in patients", week: "Off", group: "Messages" } },
  { id: "AR-21", name: "Win-back", when: "12 months since the last visit, nothing booked", steps: "WhatsApp marketing template, opted-in patients only; never an AI call", stops: "Booked", category: "Marketing", mark: "Core", on: true, channels: ["whatsapp"] },
  { id: "AR-22", name: "Missed call", when: "A call to the clinic went unanswered", steps: "AI calls back within 10 minutes in hours, or a \"Call back\" follow-up", stops: "Reached", category: "None (a call)", mark: "Core", on: true, channels: ["ai", "followUp"] },
  { id: "AR-23", name: "Low stock", when: "An item falls below its reorder level", steps: "Adds it to the draft order; tells the purchase person", stops: "Ordered", category: "Internal", mark: "Core", on: true, channels: ["staff"], card: { label: "Low stock", when: "Below the reorder level", does: "Adds it to the draft order; tells the manager", week: "2 items", group: "Lab and stock" } },
  { id: "AR-24", name: "Expiring batches", when: "60 and 30 days before expiry", steps: "Tells the stock person; lists what to use first", stops: "Used or returned", category: "Internal", mark: "Core", on: true, channels: ["staff"] },
  { id: "AR-25", name: "Spore test due", when: "Weekly", steps: "Tells the sterilisation staff; a failed result alerts the owner and flags the steriliser until a retest passes", stops: "Test logged", category: "Internal", mark: "Core", on: true, channels: ["staff"] },
  { id: "AR-26", name: "Licence expiring", when: "60 days before a staff registration or a clinic licence expires", steps: "Tells the owner", stops: "Renewed", category: "Internal", mark: "Core", on: true, channels: ["staff"] },
  { id: "AR-27", name: "Owner's evening summary", when: "8:30 pm", steps: "WhatsApp to the owner: collected, still to collect, tomorrow's visits, open follow-ups", stops: "", category: "Utility, to staff", mark: "Core", on: true, channels: ["whatsapp"] },
];

/** The screen's twelve, in the order the list shows them */
export const RULE_CARDS: readonly string[] = ["AR-02", "AR-03", "AR-04", "AR-06", "AR-07", "AR-08", "AR-11", "AR-13", "AR-16", "AR-23", "AR-19", "AR-20"];

/** This week's numbers behind the cards that add up */
export const RULE_WEEK = {
  confirm: { sent: 142, confirmed: 118, moved: 9, cancelled: 3, waiting: 12 },
  nextVisit: { set: 26, booked: 21, waiting: 5 },
  recall: { due: 41, booked: 23, waiting: 18 },
  balance: { sent: 19, paid: 62400 },
  missed: { calls: 6, rebooked: 3 },
} as const;

/** The selected rule, Please confirm, as a flow (plan §4.3 screen 5) */
export const RULE_FLOW = {
  rule: "AR-02",
  title: "Please confirm",
  steps: [
    { kind: "trigger", label: "Trigger", text: "9:00 am the day before a visit" },
    { kind: "check", label: "Check", text: "Not confirmed · agreed to WhatsApp" },
    { kind: "whatsapp", label: "WhatsApp", text: "Template visit_confirm (utility)" },
    { kind: "wait", label: "Wait", text: "Until 5:00 pm" },
    { kind: "ai", label: "AI call", text: "9 am to 6 pm", note: "Says it is an AI and that the call is recorded" },
  ],
  template: "visit_confirm",
  preview: "Hi {name}, this is Sample Dental Clinic. Your {visit} with {dentist} is on {day} at {time}. Reply 1 to confirm or 2 to change.",
  outcomes: [
    { label: "Confirmed", text: "Marks the visit", tone: "good" as Tone },
    { label: "Wants another time", text: "Offers 3 free times, moves the visit", tone: "info" as Tone },
    { label: "Cancels", text: "Frees the slot, offers the waiting list", tone: "neutral" as Tone },
    { label: "No answer", text: "A follow-up for the front desk", tone: "warning" as Tone },
  ],
  week: "142 utility messages this week · ₹16.33 in Meta fees, plus GST",
  describe: { title: "Describe a rule in your words", example: "When a crown comes back from the lab, offer the patient times for the fit", note: "Ask Odanta drafts it for the owner to check and switch on" },
  more: "+ 15 more rules",
} as const;

/** The run log in plain English, newest first */
export const RUN_LOG: readonly { time: string; rule: string; text: string; tone: Tone }[] = [
  { time: "11:39", rule: "Booking confirmation", text: "Sent Haris (new patient) his cleaning at 4:30 pm today, with directions. Delivered.", tone: "good" },
  { time: "11:05", rule: "Missed visit", text: "Called Kiran Davis about the 10:30 filling he missed. No answer. Sent a WhatsApp with free times. Next call tomorrow at 10:00 am.", tone: "neutral" },
  { time: "10:00", rule: "Next-day check-in", text: "Called Lakshmi Amma (extraction on Saturday). No pain, swelling or bleeding. Marked fine.", tone: "good" },
  { time: "10:00", rule: "Please confirm", text: "Called 4 patients who prefer calls about their visits on Tue 27 Oct. All 4 confirmed.", tone: "good" },
  { time: "09:20", rule: "Missed call", text: "Returned a missed call from +91 97••• ••118. Booked a check-up for Wed 28 Oct, 10:00 am.", tone: "good" },
  { time: "09:00", rule: "Please confirm", text: "Sent 24 WhatsApp requests for Tue 27 Oct. 15 confirmed so far; Odanta Voice calls the other 9 at 5:00 pm.", tone: "info" },
  { time: "09:00", rule: "Please confirm", text: "Asked Bindu Ramesh to confirm today's 5:00 pm visit (booked last night). No reply yet; call at 1:00 pm.", tone: "info" },
  { time: "08:30", rule: "Cleaning recall", text: "Sent 6 recall messages. 1 booked.", tone: "good" },
  { time: "08:00", rule: "Low stock", text: "Added composite A2 to order PO-2026-118 (draft).", tone: "info" },
];

/** Failures read the same way */
export const RUN_FAILURES: readonly { text: string; tone: Tone }[] = [
  { text: "WhatsApp template recall_due is paused by Meta. Sent by SMS instead.", tone: "warning" },
  { text: "A call could not be placed at 10:30: the clinic's line was busy. Placed again at 10:35 (not counted as a try).", tone: "warning" },
];

/** Message templates (WhatsApp category and status are Meta's call on review) */
export const TEMPLATES: readonly { name: string; channel: "WhatsApp" | "SMS" | "Email"; category: string; status: string; tone: Tone; languages: string; preview: string }[] = [
  { name: "visit_confirm", channel: "WhatsApp", category: "Utility", status: "Approved", tone: "good", languages: "English, Malayalam", preview: RULE_FLOW.preview },
  { name: "booking_confirmation", channel: "WhatsApp", category: "Utility", status: "Approved", tone: "good", languages: "English, Malayalam", preview: "Hi {name}, your {visit} at Sample Dental Clinic is booked for {day} at {time}. Directions: {map}" },
  { name: "recall_due", channel: "WhatsApp", category: "Utility", status: "Paused by Meta", tone: "warning", languages: "English, Malayalam", preview: "Hi {name}, it is time for your cleaning at Sample Dental Clinic. Reply 1 to see free times." },
  { name: "payment_reminder", channel: "WhatsApp", category: "Utility", status: "Approved", tone: "good", languages: "English, Malayalam", preview: "Hi {name}, your balance at Sample Dental Clinic is {amount}. You can pay by UPI with the QR on your bill." },
  { name: "visit_reminder", channel: "SMS", category: "Service", status: "DLT template on file", tone: "good", languages: "English", preview: "Sample Dental Clinic: your visit is today at {time}. Directions: {map}" },
  { name: "receipt", channel: "Email", category: "Receipt", status: "Ready", tone: "good", languages: "English", preview: "Your receipt from Sample Dental Clinic, {amount} received on {date}." },
];

/** Schedules (Automations): quiet hours, the call window and tries (C22) */
export const SCHEDULES = {
  quietHours: "No patient messages 9:00 pm to 8:00 am",
  callWindow: "AI calls 9:00 am to 6:00 pm",
  tries: "At most one unanswered call a day and two a week",
  holidays: "Skip holidays and closed days",
  stop: "Stop on \"no\" or \"don't call\"",
  consent: "A rule reaches only patients who agreed to that channel",
} as const;

/* ———————————————— Money (plan §3.6's worked example; one ledger) ———————————————— */

export const MONEY = {
  collectedToday: 48350,
  byMethod: [
    { key: "upi", label: "UPI", value: 27850 },
    { key: "cash", label: "Cash", value: 12500 },
    { key: "card", label: "Card", value: 8000 },
  ],
  billedToday: 61200,
  expensesToday: 3200,
  /** October, 1 to 26 */
  billedOct: 1248600,
  paidOnOct: 932100,
  newMoneyOct: 822100,
  advancesUsedOct: 110000,
  stillToCollectOct: 316500,
  olderOpen: 142300,
  allOpen: 458800,
  openBills: 64,
  advancesHeld: 240000,
  advancesReceivedOct: 75000,
  collectedOlderOct: 54000,
  cashInOct: 951100,
} as const;

/** Still to collect, by age from the bill date (sequential periwinkle, lightest for the youngest) */
export const AGEING: readonly { label: string; short: string; value: number }[] = [
  { label: "0 to 30 days", short: "0 to 30", value: 338700 },
  { label: "31 to 60 days", short: "31 to 60", value: 72400 },
  { label: "61 to 90 days", short: "61 to 90", value: 31900 },
  { label: "Over 90 days", short: "Over 90", value: 15800 },
];
/** The 0 to 30 bucket: October's ₹3,16,500 plus ₹22,200 from late September */
export const AGEING_0_30 = { october: 316500, lateSeptember: 22200 } as const;

/** Advances held (₹2,40,000): money received and not yet used, shown beside "still to collect", never netted */
export const ADVANCES = {
  total: 240000,
  rows: [
    { name: "Merin Ninan", what: "Implants 36 and 46, planned for November", amount: 45000, date: "21 Oct" },
    { name: "Jomon Mathew", what: "Full-mouth work, phase 1", amount: 40000, date: "18 Sep" },
    { name: "Rafeeq P", what: "Implant 21", amount: 35000, date: "2 Sep" },
    { name: "Deepthi Manoj", what: "Veneers 11 and 21", amount: 30000, date: "28 Aug" },
    { name: "Anjali Suresh", what: "Aligners from November", amount: 25000, date: "15 Oct" },
  ],
  more: { count: 11, amount: 65000, label: "11 more" },
  /** received in October: Merin Ninan, Anjali Suresh, and Athira's ₹5,000 (already used on her bill) */
  receivedOct: [
    { name: "Merin Ninan", amount: 45000, date: "21 Oct" },
    { name: "Anjali Suresh", amount: 25000, date: "15 Oct" },
    { name: "Athira Varghese", amount: 5000, date: "12 Oct", used: true },
  ],
  refund: "Refunds need the owner's approval",
} as const;

/** Billed and collected, last 6 months (October to the 26th; its pair carries the dot and the tag) */
export const SIX_MONTHS: readonly { month: string; billed: number; collected: number; partial?: true }[] = [
  { month: "May", billed: 1184200, collected: 1152000 },
  { month: "Jun", billed: 1226900, collected: 1198400 },
  { month: "Jul", billed: 1205300, collected: 1186900 },
  { month: "Aug", billed: 1310800, collected: 1274300 },
  { month: "Sep", billed: 1362400, collected: 1305800 },
  { month: "Oct", billed: 1248600, collected: 951100, partial: true },
];

export type OpenBill = {
  patient: string;
  file: string;
  bill: string;
  total: number;
  paid: number;
  balance: number;
  due: string;
  next: string;
  tone: Tone;
  /** due at the patient's next visit (Ask Odanta: "Two are due at the patient's next visit") */
  atNextVisit?: true;
};

/** Bills with a balance: 7 of 64 open bills need a follow-up (₹99,700) */
export const BILLS_OPEN: readonly OpenBill[] = [
  { patient: "Athira Varghese", file: "KKD-2318", bill: "INV-2026-1043", total: 18500, paid: 11000, balance: 7500, due: "3 Nov", next: "At the crown fit, 3 Nov", tone: "info", atNextVisit: true },
  { patient: "Johny Kurian", file: "KKD-0457", bill: "INV-2026-0998", total: 28000, paid: 14000, balance: 14000, due: "28 Oct", next: "Reminder 27 Oct, before the try-in", tone: "warning" },
  { patient: "Sneha Thomas", file: "KKD-2876", bill: "INV-2026-0712", total: 120000, paid: 80000, balance: 40000, due: "6 Nov", next: "Plan: 4 × ₹10,000, next 6 Nov", tone: "info" },
  { patient: "Shihab Ali", file: "KKD-1194", bill: "INV-2026-0954", total: 47000, paid: 25000, balance: 22000, due: "31 Oct", next: "AI call 29 Oct", tone: "warning" },
  { patient: "Sajan Gomez", file: "KKD-1402", bill: "INV-2026-1021", total: 21000, paid: 10000, balance: 11000, due: "At the fit", next: "At the fit (to book)", tone: "info", atNextVisit: true },
  { patient: "Bincy Mohan", file: "KKD-1733", bill: "INV-2026-0987", total: 8000, paid: 4000, balance: 4000, due: "17 Oct", next: "Payment link sent 24 Oct", tone: "warning" },
  { patient: "Navas K", file: "KKD-1650", bill: "INV-2026-1012", total: 3600, paid: 2400, balance: 1200, due: "11 Oct", next: "AI call today 3:00 pm", tone: "warning" },
];

export const BILLS_HEAD = {
  title: "Bills with a balance",
  sub: "7 of 64 open bills need a follow-up",
  send: "Send reminders (7)",
  preview: "7 WhatsApp messages, payment reminder template (utility), only to patients who agreed to reminders",
} as const;

/** Athira Varghese's bill (plan §3.6; the bill sheet) */
export const ATHIRA_BILL = {
  number: "INV-2026-1043",
  patient: "Athira Varghese",
  file: "KKD-2318",
  lines: [
    { date: "12 Oct", what: "36 root canal, molar", by: "Dr. Faisal", amount: 7500 },
    { date: "26 Oct", what: "36 zirconia crown", by: "Dr. Nisha", amount: 11000 },
  ],
  total: 18500,
  tax: "Health care services: GST exempt",
  payments: [
    { date: "12 Oct", kind: "Advance", amount: 5000, method: "UPI", note: "used on this bill" },
    { date: "26 Oct", kind: "Part payment", amount: 6000, method: "Card", note: "" },
  ],
  paid: 11000,
  /** paid share before and after today's ₹6,000 (the tour's bar grows from 27% to 59%) */
  paidPctBefore: 27,
  paidPct: 59,
  balanceBefore: 13500,
  balance: 7500,
  due: "Due at the crown fit, 3 Nov",
  record: { methods: ["UPI", "Cash", "Card", "Bank transfer", "Cheque"], advance: "Use advance (₹0 left)", receipt: "Send receipt on WhatsApp", link: "Send a payment link", linkNote: "Online payments add-on", qr: "The printed bill carries the clinic's UPI QR" },
} as const;

/* ———————————————— Accounts: September and October ———————————————— */

export const SEPTEMBER = {
  income: 1362400,
  collected: 1305800,
  expenses: 1138500,
  profit: 223900,
  profitPct: "16.4%",
  profitCollected: 167300,
  profitCollectedPct: "12.8%",
} as const;

/** September expenses: the five largest and "Other" (the donut) */
export const SEPT_EXPENSES: readonly { label: string; value: number }[] = [
  { label: "Salaries", value: 342000 },
  { label: "Visiting dentists' share", value: 208600 },
  { label: "Lab bills", value: 186400 },
  { label: "Materials and medicines", value: 152300 },
  { label: "Rent", value: 120000 },
  { label: "Other", value: 129200 },
];
/** What "Other" holds */
export const SEPT_OTHER: readonly { label: string; value: number }[] = [
  { label: "Marketing", value: 45000 },
  { label: "Power and internet", value: 38700 },
  { label: "Equipment upkeep", value: 21500 },
  { label: "Other", value: 14200 },
  { label: "Software and messages", value: 9800 },
];

export const RECENT_EXPENSES: readonly { date: string; category: string; what: string; amount: number; status: string; tone: Tone; warn?: string }[] = [
  { date: "26 Oct", category: "Lab bills", what: "Lab A: zirconia crown 36 (Athira Varghese)", amount: 3200, status: "To pay by 2 Nov", tone: "warning" },
  { date: "24 Oct", category: "Materials and medicines", what: "Supplier: dental materials, composite A3 × 4", amount: 3120, status: "Paid, UPI", tone: "good" },
  { date: "22 Oct", category: "Power and internet", what: "Electricity, Kakkanad", amount: 18400, status: "Paid, bank transfer", tone: "good", warn: "Add the bill photo" },
  { date: "20 Oct", category: "Marketing", what: "Online ads, October", amount: 15000, status: "Paid, card", tone: "good" },
];

/** Visiting dentists' share, September (paid 5 Oct) */
export const SHARES = {
  rows: [
    { dentist: "Dr. Ann", pct: 45, of: 212000, amount: 95400 },
    { dentist: "Dr. Faisal", pct: 40, of: 174500, amount: 69800 },
    { dentist: "Dr. Hari", pct: 35, of: 124000, amount: 43400 },
  ],
  total: 208600,
  paid: "Paid 5 Oct",
} as const;

/* ———————————————— Stock (plan §3.7 and §4.3 screen 9) ———————————————— */

export type StockItem = { id: string; item: string; pack?: string; group: string; inStock: number; unit: string; reorder: number; lastUsed: string; note?: string };

export const STOCK_ITEMS: readonly StockItem[] = [
  { id: "lignocaine", item: "Lignocaine 2% with adrenaline", group: "Anaesthetics", inStock: 164, unit: "cartridges", reorder: 100, lastUsed: "Today" },
  { id: "composite-a2", item: "Composite A2", pack: "4 g syringe", group: "Restorative", inStock: 2, unit: "syringes", reorder: 5, lastUsed: "Today" },
  { id: "composite-a3", item: "Composite A3", pack: "4 g syringe", group: "Restorative", inStock: 6, unit: "syringes", reorder: 4, lastUsed: "Sat 24 Oct" },
  { id: "glass-ionomer", item: "Glass ionomer", group: "Restorative", inStock: 3, unit: "packs", reorder: 2, lastUsed: "Fri 23 Oct" },
  { id: "gutta-percha", item: "Gutta-percha points F2", group: "Root canal", inStock: 4, unit: "packs", reorder: 2, lastUsed: "Today" },
  { id: "rotary-files", item: "Rotary files F1 to F3", group: "Root canal", inStock: 2, unit: "packs", reorder: 3, lastUsed: "Today" },
  { id: "alginate", item: "Alginate", pack: "450 g", group: "Impression", inStock: 5, unit: "packs", reorder: 2, lastUsed: "Thu 22 Oct" },
  { id: "gloves", item: "Nitrile gloves M", group: "Disposables", inStock: 12, unit: "boxes", reorder: 6, lastUsed: "Today" },
  { id: "ibuprofen", item: "Ibuprofen 400 mg", group: "Medicines", inStock: 40, unit: "strips", reorder: 20, lastUsed: "Sat 24 Oct" },
  { id: "chlorhexidine", item: "Chlorhexidine 0.2% mouthwash", group: "Medicines", inStock: 18, unit: "bottles", reorder: 8, lastUsed: "Fri 23 Oct" },
  { id: "implants", item: "Implants 4.0 × 10 mm", group: "Implants", inStock: 3, unit: "pieces", reorder: 2, lastUsed: "12 Aug", note: "Lots recorded" },
  { id: "etchant", item: "Etchant 37%", group: "Restorative", inStock: 7, unit: "syringes", reorder: 4, lastUsed: "Today" },
];

/** A stock row's chip: Out, Low (below its reorder level) or OK */
export function stockStatus(i: StockItem): { label: "OK" | "Low" | "Out"; tone: Tone } {
  if (i.inStock <= 0) return { label: "Out", tone: "critical" };
  if (i.inStock < i.reorder) return { label: "Low", tone: "warning" };
  return { label: "OK", tone: "good" };
}

export const STOCK = {
  value: 386450,
  expiringCount: 3,
  lowCount: 2,
  orders: "1 draft",
  kits: "A root canal uses 2 gutta-percha points and a share of a rotary file pack",
  implantLot: "Implant 4.0 × 10 mm, lot 2409-1182, placed in Shihab Ali, 46, 12 Aug 2026",
} as const;

/** Batches to use first: expiring within 30 days of Mon 26 Oct (first to expire first) */
export const EXPIRING: readonly { id: string; item: string; batch: string; qty: string; expires: string; expiresIso: string; daysLeft: number }[] = [
  { id: "etchant", item: "Etchant 37%", batch: "E0326", qty: "7 syringes", expires: "15 Nov", expiresIso: "2026-11-15", daysLeft: 20 },
  { id: "lignocaine", item: "Lignocaine 2% with adrenaline", batch: "LA2409", qty: "14 cartridges", expires: "20 Nov", expiresIso: "2026-11-20", daysLeft: 25 },
  { id: "varnish", item: "Fluoride varnish", batch: "FV2604", qty: "9 tubes", expires: "24 Nov", expiresIso: "2026-11-24", daysLeft: 29 },
];

/** The draft order to "Supplier: dental materials" (₹16,900 before GST) */
export const DRAFT_ORDER = {
  number: "PO-2026-118",
  supplier: "Supplier: dental materials",
  lines: [
    { item: "Composite A2", qty: 10, unit: "syringes", price: 780 },
    { item: "Rotary files F1 to F3", qty: 4, unit: "packs", price: 1650 },
    { item: "Lignocaine 2% with adrenaline", qty: 2, unit: "boxes of 50", price: 1250 },
  ],
  total: 16900,
  tax: "before GST",
  receive: "Receive asks for each batch number and expiry date",
} as const;

/* ———————————————— Lab work ———————————————— */

export const LAB_CASES: readonly { patient: string; work: string; lab: string; sent?: string; due: string; status: string; tone: Tone; charge?: number; note?: string }[] = [
  { patient: "Athira Varghese", work: "Zirconia crown 36, shade A2", lab: "Lab A: crowns and bridges", sent: "26 Oct", due: "2 Nov", status: "Being made", tone: "info", charge: 3200, note: "Fit booked 3 Nov" },
  { patient: "Sajan Gomez", work: "Bridge 14 to 16", lab: "Lab A: crowns and bridges", sent: "14 Oct", due: "24 Oct", status: "2 days late", tone: "critical" },
  { patient: "Johny Kurian", work: "Complete dentures, try-in", lab: "Lab B: dentures", sent: "26 Oct", due: "27 Oct", status: "Due tomorrow", tone: "warning", note: "Bite recorded today" },
  { patient: "Sneha Thomas", work: "Aligner sets 10 to 14", lab: "Aligner lab", sent: "16 Oct", due: "5 Nov", status: "In progress", tone: "info", note: "Visit moved to 6 Nov" },
  { patient: "Shihab Ali", work: "Implant crown 46", lab: "Lab A: crowns and bridges", due: "After stage 2", status: "Not sent yet", tone: "neutral" },
];

/* ———————————————— The September report ———————————————— */

export const SEPT_REPORT = {
  visits: 812,
  newPatients: 96,
  sources: [
    { label: "Google", value: 38 },
    { label: "Instagram", value: 21 },
    { label: "Referrals", value: 19 },
    { label: "Walk-in", value: 12 },
    { label: "Other", value: 6 },
  ],
  missed: 49,
  missedPct: "6.0%",
  estimates: 74,
  accepted: 47,
  acceptedPct: "64%",
  /** chair use, Chair 1 to Chair 4 */
  chairUse: [84, 71, 79, 58],
  recalls: { due: 52, booked: 34, pct: "65%" },
} as const;

/* ———————————————— The dashboard's alerts strip and the Ask card ———————————————— */

export const ALERTS: readonly { tone: Tone; text: string }[] = [
  { tone: "warning", text: "3 batches expire within 30 days" },
  { tone: "warning", text: "Low: composite A2, rotary files" },
  { tone: "critical", text: "Lab A: Sajan Gomez's bridge is 2 days late" },
];
export const ALERTS_MORE = {
  label: "2 more",
  items: ["Consent not signed: Shihab Ali, implant stage 2 on Sat 31 Oct", "This week's spore test not logged"],
} as const;

export const DASH_ASK = { kicker: "Ask Odanta", question: "Who owes more than ₹5,000?" } as const;

/* ———————————————— Athira Varghese, the main patient (plan §4.3 screens 6, 7 and 10) ———————————————— */

export const ATHIRA = {
  name: "Athira Varghese",
  first: "Athira",
  initials: "AV",
  age: 34,
  sex: "F",
  file: "KKD-2318",
  since: "Mar 2021",
  line: "34 years · F · KKD-2318 · since Mar 2021",
  phone: masked("214"),
  whatsapp: "WhatsApp: opted in 12 Oct",
  allergy: { label: "Allergy: penicillin", detail: "rash, 2019", chip: "Penicillin" },
  history: "Medical history: no other conditions · no regular medicines",
  confirmed: "Confirmed by the patient on 12 Oct 2026",
  tiles: [
    { top: "36", label: "Root canal", sub: "Done 19 Oct" },
    { top: "36", label: "Zirconia crown", sub: "Prepared today" },
    { top: "Plan", label: "₹18,500", sub: "3 steps, 2 chosen" },
    { top: "Balance", label: "₹7,500", sub: "Advance ₹0" },
  ],
  next: { label: "Next visit", date: "3 Nov", iso: "2026-11-03", day: "Tue", time: "11:00 am", what: "Crown fit", dentist: "Dr. Nisha", branch: "Kakkanad" },
  family: {
    members: [
      { name: "Tobin Varghese", relation: "husband" },
      { name: "Ivana Tobin", relation: "daughter, 7" },
    ],
    note: "One login for the family's app · one bill, if they want",
  },
  tabs: ["Overview", "Chart", "Plan", "Visits", "Prescriptions", "Bills", "Documents", "Messages"],
} as const;

/** The marks on a tooth (plan §2.7.3): surfaces are M, O, D, B and L */
export type Surface = "M" | "O" | "D" | "B" | "L";
export type ToothState = "earlier" | "planned" | "progress" | "done";
export type ToothMarks = {
  earlier?: readonly Surface[] | "whole";
  planned?: readonly Surface[] | "whole";
  progress?: readonly Surface[] | "whole";
  done?: readonly Surface[] | "whole";
  missing?: boolean;
  finding?: { surfaces: readonly Surface[]; word: string };
  rootCanal?: ToothState;
  crown?: ToothState;
  /** a link to the neighbour on the viewer's left, right or both */
  bridge?: "left" | "right" | "both";
  implant?: ToothState;
};

/** Athira's chart: 36 root canal done (mint line), crown prepared today (periwinkle), zirconia crown planned (amber cap); 46 and 17 earlier fillings; 28 missing */
export const ATHIRA_CHART: Readonly<Record<number, ToothMarks>> = {
  36: { rootCanal: "done", progress: "whole", crown: "planned", finding: { surfaces: ["D"], word: "Deep decay" } },
  46: { earlier: ["O"] },
  17: { earlier: ["O"] },
  28: { missing: true },
};

/** The selected tooth's panel */
export const TOOTH_36 = {
  title: "36 · Lower left first molar",
  findings: [
    "Deep decay, distal: recorded 12 Oct, Dr. Faisal",
    "Root canal finished 19 Oct, Dr. Faisal",
    "Crown prepared 26 Oct, Dr. Nisha",
  ],
  add: ["Decay", "Filling", "Root canal", "Crown", "Bridge", "Extraction", "Implant", "Missing", "Fracture", "Mobility"],
  surfaces: ["M", "O", "D", "B", "L"] as readonly Surface[],
  none: "No findings",
  note: "The chart records what the dentist finds.",
} as const;

/** Other charts the profiles open (Ivana's child chart, Shihab's implant, Sajan's bridge) */
export const OTHER_CHARTS: Readonly<Record<string, Readonly<Record<number, ToothMarks>>>> = {
  ivana: { 36: { planned: ["O"] }, 46: { planned: ["O"] } },
  shihab: { 46: { implant: "progress" } },
  sajan: { 16: { crown: "progress", bridge: "right" }, 15: { missing: true, bridge: "both" }, 14: { crown: "progress", bridge: "left" } },
};

/** Athira's plan, its payment plan and its ledger (planned = done + still to do) */
export const ATHIRA_PLAN = {
  steps: [
    { n: 1, title: "Save the tooth", what: "36 root canal, molar", by: "Dr. Faisal", amount: 7500, status: "Done", tone: "good" as Tone },
    { n: 2, title: "Restore", what: "36 zirconia crown", by: "Dr. Nisha", amount: 11000, status: "In progress", tone: "info" as Tone, option: "Metal-ceramic crown ₹7,000, offered, not chosen" },
    { n: 3, title: "Optional", what: "Whitening", by: "", amount: 8000, status: "Not chosen", tone: "neutral" as Tone },
  ],
  total: 18500,
  discount: 0,
  payments: [
    { label: "Advance at the start", amount: 5000 },
    { label: "At the crown prep", amount: 6000 },
    { label: "At the fit", amount: 7500 },
  ],
  ledger: { planned: 18500, done: 7500, billed: 18500, paid: 11000, balance: 7500, advanceHeld: 0 },
  accepted: "Accepted by a one-time code on 12 Oct",
  buttons: ["Send estimate", "Patient accepted", "Book next step"],
  sent: "Estimate sent on WhatsApp",
} as const;

export const ATHIRA_VISITS: readonly { date: string; what: string; by: string }[] = [
  { date: "26 Oct", what: "Crown prep", by: "Dr. Nisha" },
  { date: "19 Oct", what: "Root canal 36, visit 2", by: "Dr. Faisal" },
  { date: "12 Oct", what: "Root canal 36, visit 1, X-ray", by: "Dr. Faisal" },
  { date: "10 Apr 2026", what: "Cleaning", by: "Dr. Joel" },
];

export const ATHIRA_DOCS: readonly { label: string; kind: "xray" | "consent" | "estimate" | "bill" | "prescription" }[] = [
  { label: "X-ray 36, 12 Oct", kind: "xray" },
  { label: "Consent: root canal, signed 12 Oct", kind: "consent" },
  { label: "Estimate, 12 Oct", kind: "estimate" },
  { label: "Bill INV-2026-1043", kind: "bill" },
  { label: "Prescription RX-2026-0877", kind: "prescription" },
];

/** Her last prescription (generic names; the advice in plain words) */
export const ATHIRA_RX = {
  number: "RX-2026-0877",
  date: "19 Oct",
  dateIso: "2026-10-19",
  by: "Dr. Faisal",
  items: [
    { name: "Ibuprofen", strength: "400 mg", form: "tablet", dose: "1-0-1 after food", days: "3 days" },
    { name: "Paracetamol", strength: "650 mg", form: "tablet", dose: "1 if in pain, up to 3 a day", days: "3 days" },
  ],
  advice: "Avoid chewing hard food on the left side until your crown is fitted",
  allergy: "Allergy on record: penicillin",
  language: "English",
  languageSwitch: "മലയാളം",
  actions: ["PDF", "Share", "Save"],
} as const;

/** The other profiles the patients list opens */
export const PROFILES = {
  shihab: { name: "Shihab Ali", line: "52 years · M · KKD-1194", alert: "Diabetes (type 2)", where: "Implant 46, second stage", next: "Sat 31 Oct · Dr. Hari", note: "Consent for stage 2 not signed yet" },
  ivana: { name: "Ivana Tobin", line: "7 years · F · KKD-2320", alert: "", where: "Sealants on 36 and 46 today 4:00 pm · Dr. Sara", next: "Recall Apr 2027", note: "Records managed by Athira, mother" },
  johny: { name: "Johny Kurian", line: "61 years · M · KKD-0457", alert: "On a blood thinner", where: "Complete dentures, try-in", next: "Wed 28 Oct", note: "Dentures at Lab B, due 27 Oct" },
} as const;

/* ———————————————— Ask Odanta: the canned answers (plan §4.3 screen 2) ———————————————— */

export const ASK = {
  intro: "Ask about your clinic. Try one:",
  placeholder: "Ask about your clinic…",
  languages: ["English", "മലയാളം"],
  disclaimer: "Answers come from your clinic's records. Odanta does not give medical advice.",
  lookedUpLabel: "What I looked up:",
  thinking: "Looking up: visits, recalls",
  asker: "Dr. Nisha",
  chips: [
    { id: "payments", q: "Which payments are pending?" },
    { id: "recalls", q: "Who missed their cleaning recall this month?" },
    { id: "lijo", q: "Move Lijo Philip's check-up to tomorrow evening" },
    { id: "athira", q: "What did we prescribe Athira last time?" },
    { id: "collected", q: "How much did we collect today?" },
    { id: "batches", q: "Which batches expire this month?" },
  ],
  /** the default conversation */
  recalls: {
    q: "Who missed their cleaning recall this month?",
    a: "18 patients were due for a cleaning between 1 and 26 October and haven't booked. 6 of them didn't reply to two WhatsApp reminders, and all 6 agreed to reminder calls.",
    lookedUp: "patients with a cleaning recall due 1 to 26 Oct 2026 · no visit booked · Kakkanad",
    buttons: ["Remind all 18 on WhatsApp", "Have the receptionist call the 6"],
    followUp: "Have the receptionist call the 6 tomorrow morning.",
    confirm: "Call 6 patients tomorrow, Tue 27 Oct, between 10:00 am and 12:00 pm, about their cleaning recall. All 6 agreed to reminder calls. Odanta Voice says it is an AI and offers the next free times.",
    done: "Done. 6 calls lined up for tomorrow, 10:00 am. You'll see them under Calls.",
  },
  payments: {
    q: "Which payments are pending?",
    a: "64 bills are open, ₹4,58,800 in all. These 7 need a follow-up from us, ₹99,700; the largest is Sneha Thomas's aligner plan, ₹40,000. Two are due at the patient's next visit.",
    lookedUp: "open bills · all dates · Kakkanad",
    confirm: "Send payment reminders to the other 5?",
    done: "Done. 5 payment reminders sent on WhatsApp.",
  },
  lijo: {
    q: "Move Lijo Philip's check-up to tomorrow evening",
    a: "Dr. Nisha is free tomorrow at 5:30 pm or 6:00 pm.",
    lookedUp: "Dr. Nisha's calendar · Tue 27 Oct · after 5:00 pm",
    options: ["5:30 pm", "6:00 pm"],
    confirm: "Move Lijo Philip's check-up from today 6:00 pm to Tue 27 Oct, 5:30 pm. He gets a WhatsApp.",
    done: "Moved.",
  },
  athira: {
    q: "What did we prescribe Athira last time?",
    a: "On 19 Oct, Dr. Faisal prescribed ibuprofen 400 mg (1-0-1 after food, 3 days) and paracetamol 650 mg if in pain. Her record lists a penicillin allergy.",
    lookedUp: "Athira Varghese (KKD-2318) · prescriptions · alerts",
  },
  collected: {
    q: "How much did we collect today?",
    a: "₹48,350 so far: UPI ₹27,850, cash ₹12,500, card ₹8,000.",
    lookedUp: "payments received today · Kakkanad",
  },
  batches: {
    q: "Which batches expire this month?",
    a: "None this month. 3 batches expire within 30 days:",
    lookedUp: "stock batches · expiry by 25 Nov 2026 · Kakkanad",
  },
  /** the other states the screen can show */
  states: {
    permission: "Profit is visible to the owner and accounts. Ask Dr. Nisha.",
    medical: "I can't give medical advice. I can book the earliest visit or connect you to the dentist on duty.",
    notFound: "I couldn't find 'Athra'. Did you mean Athira Varghese?",
  },
} as const;

/* ———————————————— The patient app (plan §3.5 and §4.3 screen 10) ———————————————— */

export const PATIENT_APP = {
  clinic: CLINIC.name,
  greeting: "Hi Athira",
  tabs: ["Home", "Visits", "Bills", "Records", "Profile"],
  next: ATHIRA.next,
  nextLine: "Tue · 11:00 am · Crown fit · Dr. Nisha · Kakkanad",
  confirmed: "Confirmed",
  treatment: {
    title: "Your treatment",
    tooth: "36",
    steps: [
      { label: "Root canal", state: "done" },
      { label: "Crown prep", state: "done" },
      { label: "Crown fit", state: "next" },
    ] as readonly { label: string; state: "done" | "next" | "later" }[],
  },
  balance: { amount: 7500, due: "3 Nov", line: "₹7,500 due 3 Nov" },
  tiles: ["Prescriptions", "Bills", "Documents", "Book a visit", "Family"],
  lab: "Your crown is being made. Ready by 2 Nov.",
  visits: {
    upcoming: "3 Nov · Crown fit · Dr. Nisha",
    past: ["26 Oct · Crown prep", "19 Oct · Root canal, visit 2", "12 Oct · Root canal, visit 1, X-ray", "10 Apr · Cleaning"],
    calendar: "Add to my calendar",
  },
  bill: { number: "INV-2026-1043", total: 18500, paid: 11000, balance: 7500, pay: "Pay balance", how: "By the clinic's UPI QR" },
  documents: ["X-ray 36, 12 Oct", "Consent: root canal, signed 12 Oct", "Estimate, 12 Oct"],
  book: {
    reasons: ["Check-up", "Cleaning", "Braces or aligners review", "Other"],
    urgent: { label: "Pain or a broken tooth", text: "Call the clinic now", phone: CLINIC.phone },
    days: ["2026-10-27", "2026-10-28", "2026-10-29", "2026-10-30", "2026-10-31"],
    times: ["10:30 am", "12:00 pm", "4:00 pm"],
    requested: "Requested. The clinic will confirm on WhatsApp.",
  },
  profile: {
    channels: ["WhatsApp", "SMS", "Email"],
    offers: "Offers and news: off",
    languages: ["English", "മലയാളം"],
    download: "Download my records",
    delete: "Ask the clinic to delete my data",
  },
  login: { phone: "Log in with your phone number", code: "A one-time code by WhatsApp or SMS", who: "Who's using the app?", family: ["Athira", "Tobin", "Ivana"] },
} as const;

/* ———————————————— Teeth (FDI numbers; Universal as a display switch) ———————————————— */

export type ToothType = "molar" | "premolar" | "canine" | "incisor";

/** The tooth's type from its FDI number (milk teeth 51 to 85 have molars where adults have premolars) */
export function toothType(n: number): ToothType {
  const q = Math.floor(n / 10);
  const d = n % 10;
  if (d <= 2) return "incisor";
  if (d === 3) return "canine";
  if (q >= 5) return "molar";
  return d <= 5 ? "premolar" : "molar";
}

/** Upper or lower jaw */
export const isUpper = (n: number) => [1, 2, 5, 6].includes(Math.floor(n / 10));

/** On the viewer's left half of the chart (the patient's right side): quadrants 1, 4, 5 and 8 */
export const onViewerLeft = (n: number) => [1, 4, 5, 8].includes(Math.floor(n / 10));

const ADULT_NAMES = ["", "central incisor", "lateral incisor", "canine", "first premolar", "second premolar", "first molar", "second molar", "third molar"];
const MILK_NAMES = ["", "central incisor", "lateral incisor", "canine", "first molar", "second molar"];

/** toothName(36) → "Lower left first molar"; toothName(55) → "Upper right second milk molar" */
export function toothName(n: number): string {
  const q = Math.floor(n / 10);
  const d = n % 10;
  const jaw = isUpper(n) ? "Upper" : "Lower";
  const side = q === 1 || q === 4 || q === 5 || q === 8 ? "right" : "left";
  if (q >= 5) {
    const name = MILK_NAMES[d] ?? "";
    return `${jaw} ${side} ${name.replace(/(molar|incisor|canine)$/, "milk $1")}`;
  }
  return `${jaw} ${side} ${ADULT_NAMES[d] ?? ""}`;
}

/** The Universal number: universalOf(36) → "19"; universalOf(55) → "A" */
export function universalOf(n: number): string {
  const q = Math.floor(n / 10);
  const d = n % 10;
  if (q === 1) return String(9 - d);
  if (q === 2) return String(8 + d);
  if (q === 3) return String(25 - d);
  if (q === 4) return String(24 + d);
  const letters = "ABCDEFGHIJKLMNOPQRST";
  if (q === 5) return letters[5 - d];
  if (q === 6) return letters[4 + d];
  if (q === 7) return letters[15 - d];
  if (q === 8) return letters[14 + d];
  return String(n);
}

/** The adult arches in chart order, from the viewer's left */
export const UPPER_ADULT: readonly number[] = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
export const LOWER_ADULT: readonly number[] = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];
/** The milk arches (a child's chart) */
export const UPPER_MILK: readonly number[] = [55, 54, 53, 52, 51, 61, 62, 63, 64, 65];
export const LOWER_MILK: readonly number[] = [85, 84, 83, 82, 81, 71, 72, 73, 74, 75];

/* ———————————————— Small helpers ———————————————— */

export const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

/** A chair's visits in time order */
export const visitsInChair = (chair: ChairNo) => VISITS.filter((v) => v.chair === chair);

/** The visit by its id */
export const visitById = (id: string) => VISITS.find((v) => v.id === id);
