/**
 * Lintora's sample data: one made-up builder in Kozhikode (and its Dubai sister company) on Thursday 29 October 2026
 * at 10:25 am, 8:55 am in Dubai (docs/research/construction-2026-10-11/screens.md §2 and §3; the day moved at build,
 * change 5 below). Every screen, print sheet and tour frame
 * draws its figures from here, and scripts/construction-kit.test.mjs proves every sum (totals are stated, then proved
 * from their parts, never assumed).
 *
 * Honesty: every person, client, firm, supplier and worker is made up. People show as a first name and an initial,
 * with initials avatars; phones and vehicle numbers are masked. No real builder, consultant, bank, camera maker,
 * machine maker or material brand is named: materials by kind ("TMT steel Fe 500D"), suppliers as "Supplier A, Aluva".
 * The GST on the sample bills is the sample company's own setting (18%); the TDS rates, UAE VAT and the e-way bill limit
 * are the facts screens.md §2.18 prints with sources. Plain TypeScript, no JSX, no Date objects, no randomness.
 *
 * Changes from screens.md, where its numbers did not add up (each one is proved in the test):
 *  1. Staff in India: 22, not 21. §2.1 names 17 people plus a safety officer, three store keepers and an office admin.
 *  2. P-101's margin on work done: 15.4%, not 15.5%. (₹58,16,000 less ₹49,17,440) ÷ ₹58,16,000 = 15.45%, which rounds down.
 *  3. Team boards: the tab counts are the cards on each board, not "open" cards. Civil's 14 include the 3 done this week
 *     (To do 5 + In progress 4 + Waiting inspection 1 + Ready for next team 1 + Done this week 3).
 *  4. Today's follow-ups: the widget opens at 13 left (18 less 5 done) and a Done tick makes it 12 (§3.1 said a tick
 *     "drops to 13").
 *  5. The day (plan.md §9, build fix 1): Thursday 29 October 2026, 10:25 am in Kozhikode (8:55 am in Dubai), not
 *     Wednesday 28 October at 11:40 am, which was Tailora's day too. The story is the same; what the new "now" broke
 *     moved with it: everything done "today" happened before 10:25 am (the newest lead 10:02 am, the gate camera
 *     offline 9:52 am and the site told 10:07 am, the client's father's visit 9:40 am, the last 7 report photos and
 *     the hand-off photos, the machines' hours so far); P-102's 4th floor pour and the pump move to Fri 30 Oct,
 *     7:00 am (tomorrow), so the 28-day cubes are due today and the Dubai bank cut-off (2:00 pm) is today; day counts
 *     run from 29 Oct (Rasheed M.'s insurance 5 days, the bills' ages one more, the tile colour 8 days, tipper
 *     insurance 11 days, the Gantt's day 269, the time-lapse's day 270 and 11.3 seconds, the scissor lift's 29 days);
 *     this week and the 8 cash weeks start Thu 29 Oct, so P-106's advance (due Wed 2 Dec) is in week 5, not week 6;
 *     the fuel log's last 8 working days end Wed 28 Oct; AR-23 reminds the consultant about RFI-014 today (42 runs,
 *     not 41); AR-29's evening summary last ran Wed 28 Oct.
 *  6. The portal's rate (build fix 2): ₹26.00 for AED 1, not ₹24.00, still a sample setting: paid ₹49,92,000 is
 *     AED 192,000.
 *  7. P-101's packages (build fix 2): the approved changes CO-01 and CO-02 (₹3,10,000) are their own row on the
 *     client's side, so the package table adds to ₹1,07,10,000, the one base of 54.3% and of "Where your money went".
 *     Their cost budgets stay inside roofing and flooring, so the company's cost table does not list the row.
 *  8. The rules (build fix 3): AR-29's summary and AR-20's alert to the PM go at 8:30 pm (AR-20 tells the engineer at
 *     7:00 pm first, features.md §6.1), outside the 9:00 pm to 8:00 am quiet hours (plan.md §3 item 4); the add-on tag
 *     is "Gulf payroll pack", not "GCC pack" (plan.md §3 item 1).
 *
 * Parts we added where screens.md gives only a total (ours, and they add up to its totals): the 24 lead cards behind
 * the pipeline's stage values; the gang rosters at P-101 and P-103 and the absent and leave split by site; the wage
 * sheet's lines; the subcontractor list's work orders, billed and retention figures; the 14 machines' hours today and
 * the backhoe's fuel log; the 18 checks of IN-0331; the 39 board cards; the snag pins; the frame and slabs items of the
 * estimate (steel, shuttering, sundries); P-101's committed and forecast by package; the estimate's payment plan by stage.
 *
 * Kept apart on purpose: October's 47 leads (the month's intake, by source) are not the parts of the board's 24 open
 * leads, nor of the 2 won and 7 lost (the deals closed in October). The cash forecast leaves out PO-2026-1187 until
 * Anil K. approves it.
 */

export { PRODUCT } from "./brand";

/* ———————————————— shared types ———————————————— */

/** The status tones (the same union as kit.tsx's Tone) */
export type Tone = "amber" | "blue" | "green" | "red" | "slate" | "orange";
/** A health light on a project card */
export type Health = "green" | "amber" | "red";
/** The sixteen screens, in the viewer's order (for links such as "open the delay log") */
export type ScreenId =
  | "today"
  | "leads"
  | "estimate"
  | "schedule"
  | "boards"
  | "site-report"
  | "cameras"
  | "procurement"
  | "subcontractors"
  | "equipment"
  | "workforce"
  | "accounts"
  | "automations"
  | "quality"
  | "ask"
  | "client-portal";
export type CompanyId = "india" | "dubai";
export type ProjectId = "P-101" | "P-102" | "P-103" | "P-104";
/** Language codes for the language chips */
export type Lang = "en" | "ml" | "hi" | "bn" | "as" | "or" | "ta";

/** Adds a list of numbers */
export const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

/* ———————————————— time, place, company ———————————————— */

export const COMPANY = {
  name: "Sample Builders",
  place: "Eranhipalam, Kozhikode, Kerala",
  label: "Sample Builders, Kozhikode",
  what: "Houses and villas, commercial buildings and interiors in Kerala",
} as const;

export const COMPANY_UAE = {
  name: "Sample Builders LLC",
  place: "Al Quoz, Dubai",
  label: "Sample Builders LLC, Dubai",
  what: "Office and shop fit-outs in the UAE",
} as const;

/** The company switch on Today: India in rupees, Dubai in dirhams, Group shows both side by side (never added) */
export const COMPANIES = [
  { id: "india", label: "India", name: "Sample Builders", currency: "INR" },
  { id: "dubai", label: "Dubai", name: "Sample Builders LLC", currency: "AED" },
  { id: "group", label: "Group", name: "Both companies", currency: "INR and AED" },
] as const;

export const TODAY = {
  iso: "2026-10-29",
  long: "Thursday 29 October 2026",
  short: "Thu 29 Oct",
  time: "10:25 am",
  /** minutes after midnight, Kozhikode */
  now: 10 * 60 + 25,
  /** the same moment in Dubai (1.5 hours behind) */
  dubaiTime: "8:55 am",
  dubaiNow: 8 * 60 + 55,
  greeting: "Good morning, Anil",
  /** the days the screens name (tomorrow is Fri 30 Oct) */
  days: { fri: "Fri 30 Oct", sat: "Sat 31 Oct", sun: "Sun 1 Nov", mon: "Mon 2 Nov", tue: "Tue 3 Nov", wed: "Wed 4 Nov" },
} as const;

export const HOURS = {
  office: "Mon to Sat, 9:00 am to 6:00 pm",
  sites: "Mon to Sat, 8:00 am to 5:30 pm",
  cameras: "8:00 am to 6:00 pm",
} as const;

/** The portal's rupee to dirham rate: a sample setting, labelled so (not a market rate; change 6) */
export const FX = { inrPerAed: 26, label: "For reference only, set by Sample Builders" } as const;

/** Rupees as the portal's reference dirhams, to the dirham */
export const toAed = (rupees: number) => Math.round(rupees / FX.inrPerAed);

/**
 * Rupee parts as reference dirhams that still add up to their total's dirhams (largest remainder), so a list of
 * package values in AED sums to the total the portal prints beside it
 */
export function toAedParts(parts: readonly number[]): number[] {
  const exact = parts.map((x) => x / FX.inrPerAed);
  const out = exact.map(Math.floor);
  let left = toAed(parts.reduce((a, b) => a + b, 0)) - out.reduce((a, b) => a + b, 0);
  const order = exact.map((x, i) => [x - Math.floor(x), i] as const).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of order) {
    if (left <= 0) break;
    out[i] += 1;
    left -= 1;
  }
  return out;
}

/* ———————————————— people (all made up) ———————————————— */

export type Person = { name: string; initials: string; role: string; phone?: string };

/** Office and site staff in India, by first name and initial */
export const STAFF = {
  anil: { name: "Anil K.", initials: "AK", role: "Owner and MD" },
  deepa: { name: "Deepa R.", initials: "DR", role: "Project manager, P-101" },
  vinod: { name: "Vinod T.", initials: "VT", role: "Project manager, P-102" },
  nimisha: { name: "Nimisha J.", initials: "NJ", role: "Project manager and design, P-103" },
  jithin: { name: "Jithin P.", initials: "JP", role: "Site engineer and civil lead, P-101" },
  fasil: { name: "Fasil A.", initials: "FA", role: "Site engineer, P-102" },
  ajmal: { name: "Ajmal T.", initials: "AT", role: "MEP lead" },
  rejin: { name: "Rejin K.", initials: "RK", role: "Finishing lead" },
  neethu: { name: "Neethu S.", initials: "NS", role: "Design" },
  sreeja: { name: "Sreeja V.", initials: "SV", role: "QS and estimator" },
  muneer: { name: "Muneer K.", initials: "MK", role: "Purchase" },
  lakshmi: { name: "Lakshmi P.", initials: "LP", role: "Accounts" },
  sanjay: { name: "Sanjay B.", initials: "SB", role: "HR and payroll" },
  rafeeq: { name: "Rafeeq O.", initials: "RO", role: "Fleet" },
  haris: { name: "Haris C.", initials: "HC", role: "Sales" },
  ann: { name: "Ann M.", initials: "AM", role: "Sales" },
  gopika: { name: "Gopika N.", initials: "GN", role: "QA/QC, P-102" },
} as const satisfies Record<string, Person>;
export type StaffId = keyof typeof STAFF;

/** Staff shown by role only */
export const STAFF_BY_ROLE = [
  { role: "Safety officer", n: 1 },
  { role: "Store keeper", n: 3 },
  { role: "Office admin", n: 1 },
] as const;

/** 17 named + 5 by role = 22 (change 1) */
export const STAFF_COUNT = 22;

export const DUBAI_STAFF = {
  arun: { name: "Arun S.", initials: "AS", role: "Project manager, P-104" },
  mark: { name: "Mark D.", initials: "MD", role: "Site supervisor, P-104" },
} as const satisfies Record<string, Person>;

/** Clients (fictional) with masked phones */
export const CLIENTS = {
  faisal: { name: "Faisal K.", initials: "FK", role: "Client, P-101 (works in Dubai)", phone: "+971 50 ••• ••427" },
  hamza: { name: "Hamza K.", initials: "HK", role: "Faisal K.'s father, view only", phone: "+91 98••• ••274" },
  george: { name: "George M.", initials: "GM", role: "Client, P-102", phone: "+91 94••• ••118" },
  priya: { name: "Priya V. and Manoj V.", initials: "PV", role: "Clients, P-103", phone: "+91 98••• ••563" },
  rashid: { name: "Rashid A.", initials: "RA", role: "Client company's GM, P-104", phone: "+971 55 ••• ••902" },
} as const satisfies Record<string, Person>;
export type ClientId = keyof typeof CLIENTS;

export const SUPPLIERS = {
  a: { name: "Supplier A, Aluva", kind: "Steel" },
  b: { name: "Supplier B, Kalamassery", kind: "Steel" },
  c: { name: "Supplier C, Edappally", kind: "Steel" },
  cement: { name: "Cement dealer, Kozhikode", kind: "Cement" },
  sand: { name: "M-sand supplier, Feroke", kind: "M-sand" },
  readyMix: { name: "Ready-mix plant, Kalamassery", kind: "Ready-mix concrete" },
} as const;

/** The workers the screens feature */
export const WORKERS = {
  rakesh: { name: "Rakesh M.", initials: "RM", role: "Mason", from: "Bihar", lang: "hi", own: true, project: "P-101" },
  sujan: { name: "Sujan D.", initials: "SD", role: "Helper", from: "West Bengal", lang: "bn", own: true, project: "P-102" },
  bikash: { name: "Bikash R.", initials: "BR", role: "Bar bender (Subhash M.)", from: "Assam", lang: "as", own: false, project: "P-102" },
  pradeep: { name: "Pradeep N.", initials: "PN", role: "Shuttering carpenter", from: "Odisha", lang: "or", own: true, project: "P-102" },
  murugan: { name: "Murugan S.", initials: "MS", role: "Mason", from: "Tamil Nadu", lang: "ta", own: true, project: "P-101" },
  raju: { name: "Raju K.", initials: "RK", role: "Foreman, Rasheed M.'s gang", from: "Kozhikode", lang: "ml", own: false, project: "P-102" },
} as const;

export const DUBAI_WORKERS = {
  imran: { name: "Imran H.", initials: "IH", role: "Gypsum fixer", lang: "Urdu" },
  ram: { name: "Ram B.", initials: "RB", role: "Helper", lang: "Nepali" },
  mark: { name: "Mark D.", initials: "MD", role: "Site supervisor", lang: "Tagalog and English" },
} as const;

/* ———————————————— the projects ———————————————— */

export type Project = {
  id: ProjectId;
  name: string;
  place: string;
  /** the ProjectThumb art */
  kind: "villa" | "commercial" | "interior" | "tower";
  what: string;
  sqft: number;
  client: ClientId;
  contract: string;
  company: CompanyId;
  currency: "INR" | "AED";
  /** contract value before tax (P-101 with approved changes; P-103 its cost budget) */
  value: number;
  valueNote: string;
  start: string;
  end: string;
  startLabel: string;
  endLabel: string;
  /** % done, to one decimal where the screens show one */
  done: number;
  schedule: { state: "behind" | "on time" | "ahead"; days: number; label: string };
  pm: string;
  /** % of the inside budget used so far */
  budgetUsed: number;
  collect: { amount: number; label: string };
  health: { schedule: Health; cost: Health; cash: Health };
};

export const PROJECTS: Record<ProjectId, Project> = {
  "P-101": {
    id: "P-101",
    name: "Villa, Chevayur",
    place: "Chevayur, Kozhikode",
    kind: "villa",
    what: "G+1 villa, 4 bedrooms, 3,200 sq ft on a 12 cent plot",
    sqft: 3200,
    client: "faisal",
    contract: "Lump sum, stage payments",
    company: "india",
    currency: "INR",
    value: 10710000,
    valueNote: "₹1,04,00,000 + approved changes ₹3,10,000, before GST",
    start: "2026-02-02",
    end: "2027-03-31",
    startLabel: "Mon 2 Feb 2026",
    endLabel: "Wed 31 Mar 2027",
    done: 54.3,
    schedule: { state: "behind", days: 4, label: "4 days behind" },
    pm: "Deepa R.",
    budgetUsed: 54.0,
    collect: { amount: 1227200, label: "Due Fri 30 Oct" },
    health: { schedule: "amber", cost: "green", cash: "amber" },
  },
  "P-102": {
    id: "P-102",
    name: "Commercial building, Palarivattom",
    place: "Palarivattom, Kochi",
    kind: "commercial",
    what: "G+4 shops and offices, 24,000 sq ft",
    sqft: 24000,
    client: "george",
    contract: "Item rate (BOQ), monthly RA bills",
    company: "india",
    currency: "INR",
    value: 68400000,
    valueNote: "Retention 5%, mobilisation advance 5%, before GST",
    start: "2025-12-04",
    end: "2027-06-30",
    startLabel: "Thu 4 Dec 2025",
    endLabel: "Wed 30 Jun 2027",
    done: 41.0,
    schedule: { state: "behind", days: 6, label: "6 days behind" },
    pm: "Vinod T.",
    budgetUsed: 41.3,
    collect: { amount: 3898600, label: "Due Sat 21 Nov" },
    health: { schedule: "amber", cost: "amber", cash: "green" },
  },
  "P-103": {
    id: "P-103",
    name: "Apartment interiors, West Hill",
    place: "West Hill, Kozhikode",
    kind: "interior",
    what: "4 BHK apartment interiors, 2,150 sq ft",
    sqft: 2150,
    client: "priya",
    contract: "Cost plus, fee 15%",
    company: "india",
    currency: "INR",
    value: 3850000,
    valueNote: "Cost budget, plus the 15% fee",
    start: "2026-08-03",
    end: "2026-11-14",
    startLabel: "Mon 3 Aug 2026",
    endLabel: "Sat 14 Nov 2026",
    done: 92,
    schedule: { state: "on time", days: 0, label: "On time" },
    pm: "Nimisha J.",
    budgetUsed: 91.4,
    collect: { amount: 639880, label: "Handover Sat 14 Nov" },
    health: { schedule: "green", cost: "green", cash: "green" },
  },
  "P-104": {
    id: "P-104",
    name: "Office fit-out, Business Bay",
    place: "Business Bay, Dubai",
    kind: "interior",
    what: "Office fit-out, 4,800 sq ft",
    sqft: 4800,
    client: "rashid",
    contract: "Lump sum, monthly payment certificates (IPC)",
    company: "dubai",
    currency: "AED",
    value: 1186000,
    valueNote: "Plus VAT 5%; advance 20%, retention 10%",
    start: "2026-09-07",
    end: "2027-01-20",
    startLabel: "Mon 7 Sep 2026",
    endLabel: "Wed 20 Jan 2027",
    done: 34,
    schedule: { state: "ahead", days: 2, label: "2 days ahead" },
    pm: "Arun S.",
    budgetUsed: 31.6,
    collect: { amount: 123480, label: "Due Mon 9 Nov" },
    health: { schedule: "green", cost: "green", cash: "green" },
  },
};
export const PROJECT_ORDER: readonly ProjectId[] = ["P-101", "P-102", "P-103", "P-104"];

/** Won in October, starting soon */
export const STARTING_SOON = [
  { id: "P-105", name: "House, Kakkodi", value: 6240000, advance: 624000, advancePct: 10, advanceNote: "Received Sat 24 Oct", start: "Mon 16 Nov" },
  { id: "P-106", name: "Shop fit-out, Mukkam", value: 1860000, advance: 465000, advancePct: 25, advanceNote: "Due at start", start: "Wed 2 Dec" },
] as const;

/** Closed projects with money still due */
export const CLOSED_DUE = [
  { id: "P-097", name: "House, Ramanattukara" },
  { id: "P-095", name: "Shop renovation, Mukkam" },
  { id: "P-089", name: "Compound wall, Kunnamangalam" },
] as const;

/* ———————————————— today at 10:25 am ———————————————— */

/** Labour on site now, from attendance */
export const LABOUR_TODAY = {
  india: [
    { project: "P-101", n: 24 },
    { project: "P-102", n: 46 },
    { project: "P-103", n: 9 },
  ],
  indiaTotal: 79,
  dubai: 18,
  group: 97,
} as const;

export type Alert = { id: string; where: string; title: string; text: string; tone: Tone; screen: ScreenId };

/** The 6 alerts */
export const ALERTS: readonly Alert[] = [
  { id: "pour", where: "P-102", title: "Steel check before Friday's pour", text: "4th floor deck pour Fri 30 Oct, 7:00 am. The hold point check has 2 open items.", tone: "red", screen: "quality" },
  { id: "cement", where: "P-101", title: "Cement use above the limit", text: "4.2% above need, limit 3%. 21 bags over.", tone: "amber", screen: "procurement" },
  { id: "fuel", where: "EQ-01", title: "Backhoe loader fuel use high", text: "9.6 litres an hour on Mon, 28% above its normal 7.5.", tone: "amber", screen: "equipment" },
  { id: "wps", where: "Dubai", title: "October salary file due Sun 1 Nov", text: "WPS file. Bank cut-off today at 2:00 pm Dubai time.", tone: "amber", screen: "workforce" },
  { id: "camera", where: "P-102", title: "Gate camera offline", text: "Offline since 9:52 am. Site in-charge told at 10:07 am.", tone: "red", screen: "cameras" },
  { id: "insurance", where: "Rasheed M.", title: "Insurance ends Tue 3 Nov", text: "5 days left. His payments hold that day.", tone: "amber", screen: "subcontractors" },
];

export type Approval = { id: string; kind: string; title: string; amount?: number; plusGst?: boolean; days?: number; note: string; by: string; screen: ScreenId };

/** The 7 approvals waiting for Anil K. */
export const APPROVALS: readonly Approval[] = [
  { id: "PO-2026-1187", kind: "Purchase order", title: "Steel for P-102", amount: 811440, plusGst: true, note: "Over ₹5 lakh needs the MD", by: "Muneer K.", screen: "procurement" },
  { id: "RA-05", kind: "Subcontractor bill", title: "Rasheed M., block work and plaster", amount: 170495, note: "Net after deductions", by: "Sreeja V.", screen: "subcontractors" },
  { id: "CO-03", kind: "Change order", title: "Glass stair railing, P-101", amount: 148000, days: 4, note: "Goes to Faisal K. to approve", by: "Deepa R.", screen: "client-portal" },
  { id: "PC-P102", kind: "Petty cash", title: "Top-up, P-102", amount: 30000, note: "Asked by Fasil A.", by: "Fasil A.", screen: "accounts" },
  { id: "PC-P101", kind: "Petty cash", title: "Top-up, P-101", amount: 20000, note: "Asked by Jithin P.", by: "Jithin P.", screen: "accounts" },
  { id: "HB-PUMP", kind: "Hire bill", title: "Concrete pump, October", amount: 9900, note: "4.5 hours more than logged", by: "Rafeeq O.", screen: "equipment" },
  { id: "LV-AJMAL", kind: "Leave", title: "Ajmal T., Mon 2 and Tue 3 Nov", note: "2 days", by: "Ajmal T.", screen: "workforce" },
];

export type FollowTab = "leads" | "clients" | "suppliers" | "site";
export const FOLLOW_LABEL: Record<FollowTab, string> = { leads: "Leads", clients: "Clients", suppliers: "Suppliers and subs", site: "Site" };

/** Today's follow-ups: 18 in four tabs, 5 done, 13 left (change 4) */
export const FOLLOW = {
  total: 18,
  done: 5,
  left: 13,
  counts: { leads: 9, clients: 3, suppliers: 3, site: 3 } as Record<FollowTab, number>,
  doneBy: { leads: 2, clients: 1, suppliers: 1, site: 1 } as Record<FollowTab, number>,
  parts: {
    leads: [
      { label: "New leads to call", n: 4 },
      { label: "Quotation follow-ups", n: 3 },
      { label: "Site visits to confirm", n: 2 },
    ],
    clients: [
      { label: "Dues", n: 2 },
      { label: "A selection", n: 1 },
    ],
    suppliers: [
      { label: "Late or short deliveries", n: 2 },
      { label: "Papers", n: 1 },
    ],
    site: [
      { label: "An RFI", n: 1 },
      { label: "Worker papers", n: 2 },
    ],
  } as Record<FollowTab, readonly { label: string; n: number }[]>,
} as const;

export type FollowUp = { id: string; tab: FollowTab; who: string; initials: string; what: string; status: string; tone: Tone; action: "Call" | "WhatsApp" | "Done" };

/** The widget's six rows */
export const FOLLOW_UPS: readonly FollowUp[] = [
  { id: "f1", tab: "leads", who: "Sameer T.", initials: "ST", what: "Estimate v2 sent Tue. Call today.", status: "Call today", tone: "blue", action: "Call" },
  { id: "f2", tab: "clients", who: "Faisal K.", initials: "FK", what: "Bedroom tile colour due Mon 2 Nov", status: "Reminder sent Mon", tone: "amber", action: "WhatsApp" },
  { id: "f3", tab: "clients", who: "P-097 final account", initials: "97", what: "₹3,40,000, 42 days. Promised Fri 6 Nov.", status: "Promised", tone: "red", action: "Call" },
  { id: "f4", tab: "suppliers", who: "M-sand supplier", initials: "MS", what: "0.6 m³ short on GRN-0609", status: "No reply", tone: "amber", action: "Call" },
  { id: "f5", tab: "site", who: "RFI-014", initials: "RF", what: "Consultant's answer due Fri 30 Oct", status: "Waiting", tone: "blue", action: "WhatsApp" },
  { id: "f6", tab: "suppliers", who: "Rasheed M.", initials: "RM", what: "Insurance renewal by Tue 3 Nov", status: "Due in 5 days", tone: "amber", action: "Call" },
];

/* ———————————————— money: the India company (rupees) ———————————————— */

/** Received in October (1 to 29) */
export const RECEIVED_OCT = {
  period: "1 to 29 Oct",
  total: 6787920,
  rows: [
    { project: "P-102", what: "RA-06, net", amount: 4161200, date: "Fri 9 Oct", how: "Bank transfer" },
    { project: "P-103", what: "CB-02", amount: 1302720, date: "Tue 6 Oct", how: "Bank transfer" },
    { project: "P-103", what: "CB-03, part", amount: 500000, date: "Mon 26 Oct", how: "Bank transfer" },
    { project: "P-097", what: "Final account, part", amount: 200000, date: "Thu 15 Oct", how: "Cheque" },
    { project: "P-105", what: "Advance", amount: 624000, date: "Sat 24 Oct", how: "Bank transfer" },
  ],
} as const;

export type AgeBand = "0 to 30 days" | "31 to 60" | "61 to 90" | "Over 90";
export type Receivable = { project: string; bill: string; amount: number; raised: string; raisedLabel: string; age: number; band: AgeBand; due: string; tone: Tone };

/** Still to receive: 6 bills (amounts with GST) */
export const RECEIVABLES: readonly Receivable[] = [
  { project: "P-101", bill: "Brickwork stage", amount: 1227200, raised: "2026-10-20", raisedLabel: "Tue 20 Oct", age: 9, band: "0 to 30 days", due: "Due Fri 30 Oct", tone: "amber" },
  { project: "P-102", bill: "RA-07", amount: 3898600, raised: "2026-10-22", raisedLabel: "Thu 22 Oct", age: 7, band: "0 to 30 days", due: "Due Sat 21 Nov", tone: "blue" },
  { project: "P-103", bill: "CB-03, balance", amount: 639880, raised: "2026-10-19", raisedLabel: "Mon 19 Oct", age: 10, band: "0 to 30 days", due: "Due Mon 2 Nov", tone: "amber" },
  { project: "P-097", bill: "Final account", amount: 340000, raised: "2026-09-17", raisedLabel: "Thu 17 Sep", age: 42, band: "31 to 60", due: "Promised Fri 6 Nov", tone: "red" },
  { project: "P-095", bill: "Final bill", amount: 186500, raised: "2026-08-15", raisedLabel: "Sat 15 Aug", age: 75, band: "61 to 90", due: "Overdue", tone: "red" },
  { project: "P-089", bill: "Final bill", amount: 48000, raised: "2026-06-23", raisedLabel: "Tue 23 Jun", age: 128, band: "Over 90", due: "Overdue", tone: "red" },
];

/** Money owed by age (the age bar) */
export const AGEING: readonly { band: AgeBand; amount: number; count: number }[] = [
  { band: "0 to 30 days", amount: 5765680, count: 3 },
  { band: "31 to 60", amount: 340000, count: 1 },
  { band: "61 to 90", amount: 186500, count: 1 },
  { band: "Over 90", amount: 48000, count: 1 },
];

export const OWED = {
  total: 6340180,
  count: 6,
  pastThirty: { count: 3, amount: 574500 },
  /** held back by clients, not yet due (P-102) */
  retentionHeld: 1294500,
} as const;

/** To pay this week (Thu 29 Oct to Wed 4 Nov) */
export const PAYABLES_WEEK = {
  from: "Thu 29 Oct",
  to: "Wed 4 Nov",
  total: 1504075,
  rows: [
    { what: "Wages, Sat 31 Oct (estimate)", who: "Own workers", amount: 278400, due: "Sat 31 Oct" },
    { what: "Cement, September bills", who: "Cement dealer", amount: 236980, due: "Thu 29 Oct" },
    { what: "Steel, September PO", who: "Supplier C", amount: 684200, due: "Mon 2 Nov" },
    { what: "M-sand", who: "M-sand supplier", amount: 84000, due: "Fri 30 Oct" },
    { what: "RA-05, block work and plaster", who: "Rasheed M.", amount: 170495, due: "Mon 2 Nov" },
    { what: "Petty cash top-ups, P-101 and P-102", who: "Site engineers", amount: 50000, due: "Thu 29 Oct" },
  ],
} as const;

/** Cash and bank today */
export const CASH_TODAY = 4862310;

export type CashWeek = { week: number; label: string; inflow: number; outflow: number; closing: number; ins: readonly { label: string; amount: number }[]; outs: readonly { label: string; amount: number }[] };

/** Cash for the next 8 weeks (each week's closing = last closing + in − out) */
export const CASH_WEEKS: readonly CashWeek[] = [
  {
    week: 1,
    label: "29 Oct to 4 Nov",
    inflow: 1867080,
    outflow: 1504075,
    closing: 5225315,
    ins: [
      { label: "P-101 brickwork stage", amount: 1227200 },
      { label: "P-103 CB-03 balance", amount: 639880 },
    ],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Cement dealer", amount: 236980 },
      { label: "Steel, Supplier C", amount: 684200 },
      { label: "M-sand supplier", amount: 84000 },
      { label: "RA-05, Rasheed M.", amount: 170495 },
      { label: "Petty cash top-ups", amount: 50000 },
    ],
  },
  {
    week: 2,
    label: "5 to 11 Nov",
    inflow: 340000,
    outflow: 1577500,
    closing: 3987815,
    ins: [{ label: "P-097 final account", amount: 340000 }],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Staff salaries", amount: 986500 },
      { label: "Suppliers", amount: 312600 },
    ],
  },
  {
    week: 3,
    label: "12 to 18 Nov",
    inflow: 0,
    outflow: 1492680,
    closing: 2495135,
    ins: [],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Suppliers", amount: 640800 },
      { label: "P-101 tiles PO", amount: 486000 },
      { label: "GST", amount: 87480 },
    ],
  },
  {
    week: 4,
    label: "19 to 25 Nov",
    inflow: 3898600,
    outflow: 1087100,
    closing: 5306635,
    ins: [{ label: "P-102 RA-07", amount: 3898600 }],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Suppliers", amount: 412300 },
      { label: "Subcontractors", amount: 396400 },
    ],
  },
  {
    week: 5,
    label: "26 Nov to 2 Dec",
    inflow: 3020880,
    outflow: 1281000,
    closing: 7046515,
    ins: [
      { label: "P-101 plastering stage", amount: 981760 },
      { label: "P-103 final bill", amount: 1574120 },
      { label: "P-106 advance", amount: 465000 },
    ],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Suppliers", amount: 792000 },
      { label: "GST and TDS deposits", amount: 210600 },
    ],
  },
  {
    week: 6,
    label: "3 to 9 Dec",
    inflow: 0,
    outflow: 1670100,
    closing: 5376415,
    ins: [],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Staff salaries", amount: 986500 },
      { label: "Suppliers", amount: 405200 },
    ],
  },
  {
    week: 7,
    label: "10 to 16 Dec",
    inflow: 981760,
    outflow: 1087200,
    closing: 5270975,
    ins: [{ label: "P-101 wiring and plumbing stage", amount: 981760 }],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Suppliers", amount: 612000 },
      { label: "Subcontractors", amount: 196800 },
    ],
  },
  {
    week: 8,
    label: "17 to 23 Dec",
    inflow: 2666400,
    outflow: 1270700,
    closing: 6666675,
    ins: [{ label: "P-102 RA-08", amount: 2666400 }],
    outs: [
      { label: "Wages", amount: 278400 },
      { label: "Suppliers", amount: 740000 },
      { label: "Subcontractors", amount: 252300 },
    ],
  },
];

export const CASH_LOW = { week: 3, closing: 2495135, note: "Lowest point in the 8 weeks" } as const;
export const CASH_NOTE = "Leaves out PO-2026-1187 until it is approved";

/** The tiles on Today, stated here and proved from the rows above */
export const TODAY_TILES = {
  receivedOct: 6787920,
  toReceive: 6340180,
  toReceiveBills: 6,
  pastThirty: 574500,
  payThisWeek: 1504075,
  cash: 4862310,
  cashLow: 2495135,
  labourIndia: 79,
  labourDubai: 18,
  alerts: 6,
  approvals: 7,
  followUps: 18,
  followDone: 5,
} as const;

/* ———————————————— the villa, P-101 ———————————————— */

export type ChangeOrder = { id: string; title: string; amount: number; days: number; status: "Approved" | "Waiting for the client"; date: string; billedWith: string };

export const CHANGE_ORDERS: readonly ChangeOrder[] = [
  { id: "CO-01", title: "Rooftop pergola and solar provision", amount: 185000, days: 0, status: "Approved", date: "Mon 14 Sep", billedWith: "Painting and finishing" },
  { id: "CO-02", title: "Floor tile upgrade to 1200 × 1200 vitrified", amount: 125000, days: 0, status: "Approved", date: "Tue 6 Oct", billedWith: "Flooring and tiling" },
  { id: "CO-03", title: "Glass stair railing", amount: 148000, days: 4, status: "Waiting for the client", date: "Sent Thu 29 Oct", billedWith: "Doors and windows" },
];

export const VILLA = {
  project: "P-101",
  sqft: 3200,
  rate: 3250,
  /** 3,200 sq ft at ₹3,250 */
  base: 10400000,
  approvedChanges: 310000,
  contract: 10710000,
  /** once Faisal K. approves CO-03 */
  contractIfCo03: 10858000,
  gstRate: 0.18,
} as const;

export type StageStatus = "paid" | "due" | "next" | "planned";
export type Stage = {
  n: number;
  name: string;
  pct: number;
  amount: number;
  /** approved changes billed with this stage */
  changes: number;
  status: StageStatus;
  /** the milestone's day on the Gantt (days from Mon 2 Feb 2026) */
  day: number;
  date: string;
  note: string;
};

/** The 11 stage payments (% of ₹1,04,00,000; amounts before GST) */
export const STAGES: readonly Stage[] = [
  { n: 1, name: "Advance", pct: 10, amount: 1040000, changes: 0, status: "paid", day: 0, date: "Wed 4 Feb", note: "Paid Wed 4 Feb" },
  { n: 2, name: "Foundation and plinth", pct: 12, amount: 1248000, changes: 0, status: "paid", day: 65, date: "Sat 18 Apr", note: "Paid Sat 18 Apr" },
  { n: 3, name: "Ground floor roof slab", pct: 13, amount: 1352000, changes: 0, status: "paid", day: 115, date: "Fri 12 Jun", note: "Paid Fri 12 Jun" },
  { n: 4, name: "First floor roof slab", pct: 13, amount: 1352000, changes: 0, status: "paid", day: 180, date: "Fri 14 Aug", note: "Paid Fri 14 Aug" },
  { n: 5, name: "Brickwork", pct: 10, amount: 1040000, changes: 0, status: "due", day: 259, date: "Fri 30 Oct", note: "Billed Tue 20 Oct, due Fri" },
  { n: 6, name: "Plastering", pct: 8, amount: 832000, changes: 0, status: "next", day: 289, date: "Wed 18 Nov", note: "Planned Wed 18 Nov" },
  { n: 7, name: "Wiring and plumbing (wires pulled, pipes tested)", pct: 8, amount: 832000, changes: 0, status: "planned", day: 301, date: "Mon 30 Nov", note: "Planned Mon 30 Nov" },
  { n: 8, name: "Flooring and tiling", pct: 10, amount: 1040000, changes: 125000, status: "planned", day: 342, date: "Mon 11 Jan 2027", note: "With CO-02" },
  { n: 9, name: "Doors and windows", pct: 6, amount: 624000, changes: 0, status: "planned", day: 347, date: "Fri 15 Jan 2027", note: "Planned Fri 15 Jan 2027" },
  { n: 10, name: "Painting and finishing", pct: 6, amount: 624000, changes: 185000, status: "planned", day: 388, date: "Thu 25 Feb 2027", note: "With CO-01" },
  { n: 11, name: "Handover", pct: 4, amount: 416000, changes: 0, status: "planned", day: 422, date: "Wed 31 Mar 2027", note: "Planned Wed 31 Mar 2027" },
];

/** Billed, paid and due on the villa (before GST unless it says so) */
export const VILLA_BILLING = {
  /** stages 1 to 5 */
  billed: 6032000,
  /** stages 1 to 4 (4 receipts) */
  paid: 4992000,
  receipts: 4,
  due: { stage: "Brickwork", amount: 1040000, gst: 187200, total: 1227200, raised: "Tue 20 Oct", dueOn: "Fri 30 Oct", reminder: "Reminder sent Tue 27 Oct (AR-13)" },
  next: { stage: "Plastering", amount: 832000, gst: 149760, total: 981760, planned: "Wed 18 Nov" },
  toBill: 4368000,
  toBillChanges: 310000,
  /** value of work done (54.3% of ₹1,07,10,000) */
  workDone: 5816000,
  /** work done less paid */
  workAheadOfPaid: 824000,
  /** billed less work done (the advance) */
  billedAheadOfWork: 216000,
  advanceNote: "Billed is ₹2,16,000 ahead of work done because the first 10% was an advance.",
} as const;

export type VillaPackage = {
  id: string;
  label: string;
  /** what the client sees: contract value and % done (internal rows have neither) */
  contract: number;
  done: number;
  value: number;
  internal?: boolean;
  /** the client's row for approved change orders (change 7): its contract value and % done; the cost budgets of
   *  these changes sit inside their packages (roofing, flooring), so the company's cost table leaves the row out */
  changeOrders?: readonly string[];
  /** inside the company */
  budget: number;
  actual: number;
  committed: number;
  forecast: number;
  over: number;
  note?: string;
};

/**
 * P-101 by package: the client's view (contract × % done) and the company's (budget, actual, committed, forecast).
 * The client's rows (all but the internal two) add up to the contract with its approved changes, ₹1,07,10,000.
 */
export const VILLA_PACKAGES: readonly VillaPackage[] = [
  { id: "site", label: "Site preparation and setting out", contract: 120000, done: 100, value: 120000, budget: 98000, actual: 96300, committed: 0, forecast: 98000, over: 0 },
  { id: "foundation", label: "Foundation and substructure", contract: 1180000, done: 100, value: 1180000, budget: 952000, actual: 947600, committed: 0, forecast: 952000, over: 0 },
  { id: "frame", label: "Frame and slabs", contract: 2260000, done: 100, value: 2260000, budget: 1820000, actual: 1892840, committed: 0, forecast: 1892840, over: 72840, note: "Over ₹72,840 (4.0%)" },
  { id: "masonry", label: "Masonry and block work", contract: 940000, done: 100, value: 940000, budget: 758000, actual: 749800, committed: 0, forecast: 758000, over: 0 },
  { id: "roofing", label: "Roofing and waterproofing", contract: 360000, done: 40, value: 144000, budget: 448000, actual: 112400, committed: 0, forecast: 448000, over: 0, note: "Budget with CO-01" },
  { id: "plumbing", label: "Plumbing and drainage", contract: 580000, done: 35, value: 203000, budget: 468000, actual: 158600, committed: 192000, forecast: 468000, over: 0, note: "Work order balance ₹1,92,000" },
  { id: "electrical", label: "Electrical", contract: 720000, done: 30, value: 216000, budget: 580000, actual: 171200, committed: 246000, forecast: 589500, over: 9500, note: "Work order balance ₹2,46,000" },
  { id: "plastering", label: "Plastering", contract: 640000, done: 55, value: 352000, budget: 516000, actual: 292700, committed: 0, forecast: 534460, over: 18460 },
  { id: "flooring", label: "Flooring and tiling", contract: 1060000, done: 0, value: 0, budget: 960000, actual: 0, committed: 486000, forecast: 960000, over: 0, note: "Budget with CO-02; vitrified tiles PO ₹4,86,000" },
  { id: "doors", label: "Doors, windows and joinery", contract: 820000, done: 15, value: 123000, budget: 662000, actual: 104000, committed: 258000, forecast: 662000, over: 0, note: "uPVC windows PO ₹2,58,000" },
  { id: "painting", label: "Painting", contract: 460000, done: 0, value: 0, budget: 370000, actual: 0, committed: 0, forecast: 370000, over: 0 },
  { id: "kitchen", label: "Kitchen, wardrobes and fit-out", contract: 640000, done: 0, value: 0, budget: 516000, actual: 0, committed: 0, forecast: 516000, over: 0 },
  { id: "external", label: "External works", contract: 380000, done: 10, value: 38000, budget: 286000, actual: 31600, committed: 0, forecast: 286000, over: 0 },
  { id: "design", label: "Design, approvals and fees", contract: 240000, done: 100, value: 240000, budget: 210000, actual: 208000, committed: 0, forecast: 210000, over: 0 },
  { id: "changes", label: "Approved changes", contract: 310000, done: 0, value: 0, changeOrders: ["CO-01", "CO-02"], budget: 0, actual: 0, committed: 0, forecast: 0, over: 0, note: "Pergola and solar provision; tile upgrade. Their cost budgets sit in roofing and flooring" },
  { id: "running", label: "Site running (shared)", contract: 0, done: 0, value: 0, internal: true, budget: 260000, actual: 152400, committed: 0, forecast: 260000, over: 0 },
  { id: "contingency", label: "Contingency", contract: 0, done: 0, value: 0, internal: true, budget: 200000, actual: 0, committed: 0, forecast: 200000, over: 0, note: "Not used yet" },
];

/** P-101 inside the company (totals of VILLA_PACKAGES; margins to one decimal) */
export const VILLA_COST = {
  estimateCost: 8840000,
  changesCost: 264000,
  budget: 9104000,
  plannedMargin: 15.0,
  actual: 4917440,
  usedPct: 54.0,
  /** (work done less actual) ÷ work done (change 2) */
  marginOnWorkDone: 15.4,
  committed: 1182000,
  committedRows: [
    { label: "Plumbing work order balance", amount: 192000 },
    { label: "Electrical work order balance", amount: 246000 },
    { label: "Vitrified tiles PO", amount: 486000 },
    { label: "uPVC windows PO", amount: 258000 },
  ],
  forecast: 9204800,
  forecastMargin: 14.1,
  overBudget: 100800,
  overRows: [
    { label: "Frame and slabs", amount: 72840 },
    { label: "Plastering", amount: 18460 },
    { label: "Electrical", amount: 9500 },
  ],
  contingency: 200000,
  contingencyUsed: 0,
} as const;

/** The same ₹49,17,440 by cost type */
export const VILLA_COST_BY_TYPE = [
  { id: "materials", label: "Materials", amount: 2746180 },
  { id: "labour", label: "Own labour", amount: 806400 },
  { id: "subcontract", label: "Subcontract", amount: 762300 },
  { id: "equipment", label: "Equipment and fuel", amount: 242160 },
  { id: "running", label: "Site running", amount: 152400 },
  { id: "design", label: "Design and consultants", amount: 98000 },
  { id: "permits", label: "Permits, fees and taxes", amount: 110000 },
  { id: "contingency", label: "Contingency used", amount: 0 },
] as const;

/** Why frame and slabs went over */
export const FRAME_OVERRUN = {
  total: 72840,
  pct: 4.0,
  steel: { tonnes: 11.6, bought: 64400, budgeted: 61500 },
  rows: [
    { id: "steel", label: "Steel price", detail: "11.6 t bought at ₹64,400 a tonne, budget ₹61,500", qty: 11.6, rate: 2900, amount: 33640 },
    { id: "props", label: "Props hired 9 extra days", detail: "Monsoon, at ₹2,400 a day", qty: 9, rate: 2400, amount: 21600 },
    { id: "pump", label: "Concrete pump, not in the budget", detail: "First floor slab, 8 hours at ₹2,200", qty: 8, rate: 2200, amount: 17600 },
  ],
} as const;

/** "If this contract were cost plus" on the accounts screen's client view preview (the sample's 15% fee) */
export const VILLA_COST_PLUS_PREVIEW = { cost: 4917440, feePct: 15, fee: 737616, total: 5655056 } as const;

export type GanttLine = {
  id: string;
  label: string;
  /** current plan, ISO (end is the last day) */
  from: string;
  to: string;
  /** day numbers from Mon 2 Feb 2026 (GANTT.start); end is exclusive, as the kit's Gantt wants */
  start: number;
  end: number;
  /** the baseline when it differs */
  baseStart?: number;
  baseEnd?: number;
  progress: number;
  critical?: boolean;
  note?: string;
};

/** The Gantt's frame: Mon 2 Feb 2026 is day 0, today (Thu 29 Oct) day 269, handover ends on day 422 */
export const GANTT = { start: "2026-02-02", days: 423, today: 269, finish: "Wed 31 Mar 2027", float: 10, floatAfterDrag: 6 } as const;

/** P-101's schedule rows */
export const VILLA_GANTT: readonly GanttLine[] = [
  { id: "setup", label: "Site setup", from: "2026-02-02", to: "2026-02-10", start: 0, end: 9, progress: 1 },
  { id: "foundation", label: "Excavation and foundation", from: "2026-02-11", to: "2026-03-20", start: 9, end: 47, progress: 1, critical: true },
  { id: "plinth", label: "Plinth", from: "2026-03-21", to: "2026-04-08", start: 47, end: 66, progress: 1, critical: true },
  { id: "gf", label: "GF columns and roof slab", from: "2026-04-09", to: "2026-06-02", start: 66, end: 121, progress: 1, critical: true, note: "Slab cast Thu 28 May" },
  { id: "ff", label: "FF columns and roof slab", from: "2026-06-03", to: "2026-08-06", start: 121, end: 186, progress: 1, critical: true, note: "Slab cast Sat 1 Aug" },
  { id: "brick", label: "Brickwork", from: "2026-08-07", to: "2026-10-19", start: 186, end: 260, baseStart: 186, baseEnd: 256, progress: 1, critical: true, note: "Done Mon 19 Oct, 4 days late" },
  { id: "conduits", label: "Conduits and concealed pipes", from: "2026-10-01", to: "2026-11-06", start: 241, end: 278, progress: 0.6 },
  { id: "plaster", label: "Plastering", from: "2026-10-12", to: "2026-11-18", start: 252, end: 290, baseStart: 252, baseEnd: 286, progress: 0.55, critical: true },
  { id: "wires", label: "Wires pulled and pipes tested", from: "2026-11-09", to: "2026-11-30", start: 280, end: 302, baseStart: 276, baseEnd: 298, progress: 0, critical: true },
  { id: "roof", label: "Roof waterproofing and pergola", from: "2026-11-19", to: "2026-12-05", start: 290, end: 307, progress: 0, note: "CO-01 pergola" },
  { id: "flooring", label: "Flooring and tiling", from: "2026-12-01", to: "2027-01-10", start: 302, end: 343, progress: 0, critical: true },
  { id: "doors", label: "Doors and windows", from: "2026-12-01", to: "2027-01-15", start: 302, end: 348, progress: 0 },
  { id: "kitchen", label: "Kitchen and wardrobes", from: "2027-01-01", to: "2027-02-10", start: 333, end: 374, progress: 0 },
  { id: "painting", label: "Painting", from: "2027-01-05", to: "2027-02-25", start: 337, end: 389, progress: 0, critical: true },
  { id: "external", label: "External works", from: "2026-12-15", to: "2027-03-10", start: 316, end: 402, progress: 0 },
  { id: "handover", label: "Snags and handover", from: "2027-03-11", to: "2027-03-31", start: 402, end: 423, progress: 0, critical: true },
];

/** P-101's schedule card, delay log, look-ahead and risk */
export const VILLA_SCHEDULE = {
  done: 54.3,
  behind: 4,
  delays: [
    { reason: "Rain in the monsoon", days: 2 },
    { reason: "Fewer masons", days: 2 },
  ],
  lookAhead: [
    { what: "FF plaster", needs: "6 masons, 9 helpers, cement 180 bags" },
    { what: "Conduits in bedroom 4 and bath 3", needs: "3 electricians" },
    { what: "Loft slab steel and pour", needs: "Pour Fri 30 Oct" },
  ],
  dragNote: "Handover still Wed 31 Mar 2027: 6 days of float left",
  risk: "The bedroom floor tile colour is not chosen (asked Wed 21 Oct). Decide by Mon 2 Nov or flooring may start late.",
} as const;

/* ———————————————— Kochi, P-102: RA bills ———————————————— */

export const KOCHI = {
  value: 68400000,
  done: 41.0,
  valueDone: 28044000,
  /** RA-01 to RA-07, work to 30 Sep */
  billedToSep: 25890000,
  /** October so far (RA-08 at month end) */
  octoberSoFar: 2154000,
  terms: { gst: 0.18, retention: 0.05, advanceRecovery: 0.1, tds: 0.02, mobilisation: 0.05 },
  toDate: { advance: 3420000, recovered: 2589000, balance: 831000, retentionHeld: 1294500, tds: 517800, tdsMatched: 6, tdsBills: 7, tdsNote: "RA-07 pending in the tax credit statement" },
  cost: { budget: 58824000, plannedMargin: 14.0, actual: 24310600, usedPct: 41.3, forecast: 59260000, forecastMargin: 13.4 },
  behind: 6,
  delays: [
    { reason: "Fewer masons", days: 3 },
    { reason: "Sand late", days: 2 },
    { reason: "Rain", days: 1 },
  ],
} as const;

export type RaBill = { id: string; month: string; gross: number; gst: number; retention: number; advance: number; tds: number; net: number; status: string; tone: Tone };

/** The client's RA bills: gross + GST 18% − retention 5% − advance recovery 10% − TDS 2% */
export const RA_BILLS: readonly RaBill[] = [
  { id: "RA-06", month: "August", gross: 4120000, gst: 741600, retention: 206000, advance: 412000, tds: 82400, net: 4161200, status: "Received Fri 9 Oct", tone: "green" },
  { id: "RA-07", month: "September", gross: 3860000, gst: 694800, retention: 193000, advance: 386000, tds: 77200, net: 3898600, status: "Certified Thu 22 Oct, due Sat 21 Nov", tone: "blue" },
  { id: "RA-08", month: "October (estimate)", gross: 2640000, gst: 475200, retention: 132000, advance: 264000, tds: 52800, net: 2666400, status: "At month end", tone: "slate" },
];

/* ———————————————— subcontractors and RA-05 ———————————————— */

export type SubId = "rasheed" | "ameen" | "joseph" | "subhash" | "prakash" | "biju" | "thomas" | "partitions" | "flooring";
export type Sub = {
  id: SubId;
  name: string;
  initials: string;
  trade: string;
  projects: readonly string[];
  currency: "INR" | "AED";
  workOrders: number;
  billed: number;
  retentionPct: number;
  retention: number;
  rating: number;
  papers: string;
  papersTone: Tone;
  phone: string;
};

/** The 9 active subcontractors (retention 5% in India, 10% in Dubai, of billed to date) */
export const SUBCONTRACTORS: readonly Sub[] = [
  { id: "rasheed", name: "Rasheed M.", initials: "RM", trade: "Block work and plaster (labour only)", projects: ["P-102"], currency: "INR", workOrders: 1, billed: 839720, retentionPct: 5, retention: 41986, rating: 4.2, papers: "Insurance ends Tue 3 Nov. Payments hold that day.", papersTone: "amber", phone: "+91 99••• ••640" },
  { id: "ameen", name: "Ameen K.", initials: "AK", trade: "Electrical", projects: ["P-101", "P-102"], currency: "INR", workOrders: 2, billed: 486400, retentionPct: 5, retention: 24320, rating: 4.6, papers: "All valid", papersTone: "green", phone: "+91 98••• ••315" },
  { id: "joseph", name: "Joseph D.", initials: "JD", trade: "Plumbing", projects: ["P-101"], currency: "INR", workOrders: 1, billed: 98000, retentionPct: 5, retention: 4900, rating: 4.4, papers: "All valid", papersTone: "green", phone: "+91 94••• ••702" },
  { id: "subhash", name: "Subhash M.", initials: "SM", trade: "Bar bending", projects: ["P-102"], currency: "INR", workOrders: 1, billed: 612800, retentionPct: 5, retention: 30640, rating: 4.5, papers: "All valid", papersTone: "green", phone: "+91 97••• ••158" },
  { id: "prakash", name: "Prakash C.", initials: "PC", trade: "Carpentry and modular units", projects: ["P-103"], currency: "INR", workOrders: 1, billed: 742000, retentionPct: 5, retention: 37100, rating: 4.7, papers: "All valid", papersTone: "green", phone: "+91 90••• ••826" },
  { id: "biju", name: "Biju P.", initials: "BP", trade: "Painting", projects: ["P-103"], currency: "INR", workOrders: 1, billed: 186400, retentionPct: 5, retention: 9320, rating: 4.3, papers: "Labour licence ends Sat 12 Dec", papersTone: "slate", phone: "+91 96••• ••437" },
  { id: "thomas", name: "Thomas V.", initials: "TV", trade: "Waterproofing", projects: ["P-101"], currency: "INR", workOrders: 0, billed: 64000, retentionPct: 5, retention: 3200, rating: 4.4, papers: "All valid. Next: P-101 roof from Thu 19 Nov", papersTone: "green", phone: "+91 95••• ••281" },
  { id: "partitions", name: "Partitions sub, Dubai", initials: "GP", trade: "Gypsum and partitions", projects: ["P-104"], currency: "AED", workOrders: 1, billed: 64200, retentionPct: 10, retention: 6420, rating: 4.4, papers: "All valid", papersTone: "green", phone: "+971 52 ••• ••618" },
  { id: "flooring", name: "Flooring sub, Dubai", initials: "FL", trade: "Flooring", projects: ["P-104"], currency: "AED", workOrders: 1, billed: 28600, retentionPct: 10, retention: 2860, rating: 4.1, papers: "All valid", papersTone: "green", phone: "+971 56 ••• ••204" },
];

/** Open work orders (Thomas V.'s last one is closed; his P-101 roof order is not issued yet) */
export const WORK_ORDERS = [
  { id: "WO-0207", sub: "rasheed", project: "P-102", scope: "Block work and internal plaster, labour only", currency: "INR", value: 1536000, billed: 839720 },
  { id: "WO-0198", sub: "subhash", project: "P-102", scope: "Bar bending and fixing, labour", currency: "INR", value: 960000, billed: 612800 },
  { id: "WO-0209", sub: "ameen", project: "P-102", scope: "Electrical, first fix", currency: "INR", value: 820000, billed: 372400 },
  { id: "WO-0212", sub: "ameen", project: "P-101", scope: "Electrical work", currency: "INR", value: 360000, billed: 114000 },
  { id: "WO-0214", sub: "joseph", project: "P-101", scope: "Plumbing and drainage", currency: "INR", value: 290000, billed: 98000 },
  { id: "WO-0201", sub: "prakash", project: "P-103", scope: "Carpentry and modular units", currency: "INR", value: 980000, billed: 742000 },
  { id: "WO-0203", sub: "biju", project: "P-103", scope: "Painting", currency: "INR", value: 240000, billed: 186400 },
  { id: "WO-D-011", sub: "partitions", project: "P-104", scope: "Gypsum partitions and ceilings", currency: "AED", value: 182000, billed: 64200 },
  { id: "WO-D-014", sub: "flooring", project: "P-104", scope: "Raised floor and carpet tiles", currency: "AED", value: 96500, billed: 28600 },
] as const;

/** A closed order, for the billed total */
export const CLOSED_WORK_ORDERS = [{ id: "WO-0188", sub: "thomas", project: "P-101", scope: "Sunken bath waterproofing", currency: "INR", value: 64000, billed: 64000 }] as const;

export type DeductionId = "retention" | "advance" | "tds" | "backCharge";
export type SubLine = { id: string; item: string; unit: string; rate: number; prev: number; now: number; toDate: number; amount: number };
export type Deduction = { id: DeductionId; label: string; rate?: number; amount: number; note?: string };

/** RA-05, Rasheed M., WO-0207, 1 to 27 Oct (not GST registered; TDS 1% as an individual) */
export const RA05 = {
  id: "RA-05",
  sub: "rasheed" as SubId,
  workOrder: "WO-0207",
  project: "P-102",
  period: "1 to 27 Oct",
  lines: [
    { id: "block", item: "Block work 200 mm (labour)", unit: "m³", rate: 1100, prev: 212.4, now: 64.8, toDate: 277.2, amount: 71280 },
    { id: "plaster", item: "Internal plaster 12 mm (labour)", unit: "m²", rate: 140, prev: 2640, now: 1180, toDate: 3820, amount: 165200 },
  ] as readonly SubLine[],
  gross: { prev: 603240, now: 236480, toDate: 839720 },
  deductions: [
    { id: "retention", label: "Retention 5%", rate: 0.05, amount: 11824 },
    { id: "advance", label: "Advance recovery 20%", rate: 0.2, amount: 47296 },
    { id: "tds", label: "TDS 1%", rate: 0.01, amount: 2365 },
    { id: "backCharge", label: "Back-charge: debris cleaning", amount: 4500, note: "2 photos" },
  ] as readonly Deduction[],
  net: 170495,
  advance: { given: 200000, recoveredBefore: 120648, recovered: 167944, left: 32056 },
  retentionHeld: 41986,
  insuranceEnds: "Tue 3 Nov",
  gstRegistered: false,
} as const;

/**
 * RA-05 worked out again for the screen's edits: "This bill" quantities, and any deductions switched off. Rounds each
 * line to the rupee, as the bill does. RA05's own figures are rasheedBill(64.8, 1180).
 */
export function rasheedBill(blockM3: number, plasterM2: number, off: Partial<Record<DeductionId, boolean>> = {}) {
  const block = Math.round(blockM3 * RA05.lines[0].rate);
  const plaster = Math.round(plasterM2 * RA05.lines[1].rate);
  const gross = block + plaster;
  const advanceLeft = RA05.advance.given - RA05.advance.recoveredBefore;
  // each rate, and the back charge's amount, is the deduction row's own (RA05.deductions), never typed again here
  const row = (id: DeductionId) => RA05.deductions.find((d) => d.id === id);
  const share = (id: DeductionId) => Math.round(gross * (row(id)?.rate ?? 0));
  const amounts: Record<DeductionId, number> = {
    retention: off.retention ? 0 : share("retention"),
    advance: off.advance ? 0 : Math.min(advanceLeft, share("advance")),
    tds: off.tds ? 0 : share("tds"),
    backCharge: off.backCharge ? 0 : (row("backCharge")?.amount ?? 0),
  };
  const deductions = amounts.retention + amounts.advance + amounts.tds + amounts.backCharge;
  return { block, plaster, gross, amounts, deductions, net: gross - deductions };
}

/* ———————————————— interiors, P-103: cost plus ———————————————— */

export type CostPlusBill = { id: string; period: string; cost: number; fee: number; gst: number; total: number; paid: number; balance: number; status: string; tone: Tone };

/** Fee 15% on cost; GST 18% on cost plus fee */
export const COST_PLUS = {
  feePct: 15,
  gstRate: 0.18,
  bills: [
    { id: "CB-01", period: "August", cost: 860000, fee: 129000, gst: 178020, total: 1167020, paid: 1167020, balance: 0, status: "Paid in September", tone: "green" },
    { id: "CB-02", period: "September", cost: 960000, fee: 144000, gst: 198720, total: 1302720, paid: 1302720, balance: 0, status: "Paid Tue 6 Oct", tone: "green" },
    { id: "CB-03", period: "1 to 18 Oct", cost: 840000, fee: 126000, gst: 173880, total: 1139880, paid: 500000, balance: 639880, status: "₹5,00,000 paid Mon 26 Oct", tone: "amber" },
  ] as readonly CostPlusBill[],
  final: { id: "CB-04", cost: 1160000, fee: 174000, gst: 240120, total: 1574120, goesOut: "Mon 16 Nov", after: "Handover Sat 14 Nov" },
} as const;

export const INTERIORS = {
  budget: 3850000,
  costToDate: 3520000,
  billed: 2660000,
  notYetBilled: 860000,
  notYetBilledNote: "Mostly the modular kitchen, delivered this week",
  usedPct: 91.4,
  forecast: 3820000,
  done: 92,
  handover: "Sat 14 Nov",
} as const;

export type Snag = { id: string; text: string; room: string; open: boolean; owner: string; due: string; x: number; y: number };

/** P-103's 14 snags: 9 closed, 5 open (pins on the flat's plan, x and y as fractions of the plan) */
export const SNAGS: readonly Snag[] = [
  { id: "SN-01", text: "Kitchen shutter out of line", room: "Kitchen", open: true, owner: "Prakash C.", due: "Mon 2 Nov", x: 0.18, y: 0.3 },
  { id: "SN-02", text: "Scratch on a wardrobe handle", room: "Bedroom 1", open: true, owner: "Prakash C.", due: "Tue 3 Nov", x: 0.78, y: 0.22 },
  { id: "SN-03", text: "Hairline crack in the false ceiling near the AC", room: "Living", open: true, owner: "Rejin K.", due: "Wed 4 Nov", x: 0.46, y: 0.56 },
  { id: "SN-04", text: "Silicone gap in bath 2", room: "Bath 2", open: true, owner: "Rejin K.", due: "Mon 2 Nov", x: 0.86, y: 0.7 },
  { id: "SN-05", text: "A switch plate not level", room: "Bedroom 3", open: true, owner: "Ajmal T.", due: "Mon 2 Nov", x: 0.62, y: 0.84 },
  { id: "SN-06", text: "Door stopper missing", room: "Bedroom 3", open: false, owner: "Prakash C.", due: "Done Sat 24 Oct", x: 0.7, y: 0.78 },
  { id: "SN-07", text: "Grout gap in the kitchen floor", room: "Kitchen", open: false, owner: "Rejin K.", due: "Done Fri 23 Oct", x: 0.27, y: 0.36 },
  { id: "SN-08", text: "Wardrobe shelf loose", room: "Bedroom 2", open: false, owner: "Prakash C.", due: "Done Fri 23 Oct", x: 0.88, y: 0.42 },
  { id: "SN-09", text: "Paint touch-up on the living room wall", room: "Living", open: false, owner: "Biju P.", due: "Done Mon 26 Oct", x: 0.4, y: 0.66 },
  { id: "SN-10", text: "Tap dripping in bath 1", room: "Bath 1", open: false, owner: "Rejin K.", due: "Done Thu 22 Oct", x: 0.92, y: 0.14 },
  { id: "SN-11", text: "Mirror not level in bath 2", room: "Bath 2", open: false, owner: "Rejin K.", due: "Done Mon 26 Oct", x: 0.8, y: 0.62 },
  { id: "SN-12", text: "Curtain rod bracket loose", room: "Bedroom 1", open: false, owner: "Prakash C.", due: "Done Sat 24 Oct", x: 0.66, y: 0.12 },
  { id: "SN-13", text: "Gap under the skirting", room: "Dining", open: false, owner: "Rejin K.", due: "Done Tue 27 Oct", x: 0.3, y: 0.62 },
  { id: "SN-14", text: "Cabinet hinge squeaks", room: "Utility", open: false, owner: "Prakash C.", due: "Done Tue 27 Oct", x: 0.08, y: 0.18 },
];

/* ———————————————— Dubai, P-104 (Sample Builders LLC, AED) ———————————————— */

export const DUBAI = {
  project: "P-104",
  currency: "AED",
  contract: 1186000,
  vatRate: 0.05,
  valueDone: 403240,
  done: 34,
  ahead: 2,
  advance: { pct: 20, amount: 237200, vat: 11860, total: 249060, received: "Thu 10 Sep" },
  ipc01: { id: "IPC-01", month: "September", work: 168000, advanceRecovery: 33600, retention: 16800, net: 117600, vat: 5880, total: 123480, certified: "Thu 8 Oct", due: "Mon 9 Nov" },
  ipc02: { id: "IPC-02", month: "October", workSoFar: 235240, note: "At month end" },
  vatNote: "VAT on retention is raised later, when its date of supply comes. The VAT setup is the company's tax adviser's.",
  budget: 1008100,
  plannedMargin: 15.0,
  cost: 318400,
  usedPct: 31.6,
  scissorLift: { rate: 450, since: "Thu 1 Oct", daysToDate: 29, toDate: 13050 },
} as const;

export const DUBAI_WORKFORCE = {
  roster: 20,
  onSite: 18,
  wps: { month: "October", amount: 46850, due: "Sun 1 Nov", cutOff: "today at 2:00 pm Dubai time", checked: 20, of: 20, check: "Labour card number and an IBAN or salary card", file: "Salary file, October 2026 (SIF)" },
  rule: "Wages are due by the first day of the next month (UAE rule from 1 Jun 2026)",
  visas: [
    { who: "Imran H.", ends: "Fri 4 Dec" },
    { who: "Ram B.", ends: "Sat 19 Dec" },
    { who: "Mark D.", ends: "Tue 22 Dec" },
  ],
  languages: [
    { lang: "Malayalam", n: 5 },
    { lang: "Hindi", n: 5 },
    { lang: "Urdu", n: 4 },
    { lang: "Bengali", n: 3 },
    { lang: "Nepali", n: 2 },
    { lang: "Tagalog", n: 1 },
  ],
  middayBreak: "Off season",
} as const;

/* ———————————————— leads and the estimate ———————————————— */

export type LeadSource = "meta" | "whatsapp" | "website" | "referral" | "google" | "walkin";

/** October's leads by source (the month's intake) */
export const LEAD_SOURCES: readonly { id: LeadSource; label: string; n: number }[] = [
  { id: "meta", label: "Meta", n: 16 },
  { id: "whatsapp", label: "WhatsApp", n: 10 },
  { id: "website", label: "Website", n: 9 },
  { id: "referral", label: "Referral", n: 6 },
  { id: "google", label: "Google", n: 4 },
  { id: "walkin", label: "Walk-in", n: 2 },
];

/** October: 47 leads came in; 2 deals won (P-105, P-106) and 7 lost */
export const LEADS_MONTH = {
  total: 47,
  won: 2,
  wonProjects: ["P-105", "P-106"],
  lost: 7,
  lostReasons: [
    { label: "Price", n: 3 },
    { label: "Chose another builder", n: 2 },
    { label: "Plot or loan issue", n: 2 },
  ],
} as const;

export type StageId = "new" | "contacted" | "visit" | "requirement" | "estimate" | "negotiation";
export const PIPELINE: readonly { id: StageId; label: string; n: number; value: number }[] = [
  { id: "new", label: "New", n: 6, value: 32800000 },
  { id: "contacted", label: "Contacted", n: 5, value: 27450000 },
  { id: "visit", label: "Site visit", n: 4, value: 30640000 },
  { id: "requirement", label: "Requirement taken", n: 3, value: 21280000 },
  { id: "estimate", label: "Estimate sent", n: 4, value: 28620000 },
  { id: "negotiation", label: "Negotiation", n: 2, value: 12952440 },
];
/** Open pipeline at quick-estimate values (estimate values where one is sent in negotiation) */
export const PIPELINE_TOTAL = { n: 24, value: 153742440 } as const;

export type FinishId = "standard" | "standardPlus" | "premium" | "luxury";
/** The company's own quick-estimate rates (sample), a sq ft */
export const QUICK_RATES: readonly { id: FinishId; label: string; rate: number }[] = [
  { id: "standard", label: "Standard", rate: 2250 },
  { id: "standardPlus", label: "Standard plus", rate: 2600 },
  { id: "premium", label: "Premium", rate: 3100 },
  { id: "luxury", label: "Luxury", rate: 3800 },
];

export type LeadCard = { id: string; stage: StageId; name: string; initials: string; place: string; what: string; sqft: number; finish?: FinishId; value: number; source: LeadSource; owner: "HC" | "AM"; days: number; time?: string };

/** The board's 24 open leads; each stage's values add up to PIPELINE */
export const LEAD_CARDS: readonly LeadCard[] = [
  { id: "L-247", stage: "new", name: "Nihal R.", initials: "NR", place: "Kunnamangalam", what: "House", sqft: 1900, finish: "standardPlus", value: 4940000, source: "meta", owner: "HC", days: 0, time: "10:02 am" },
  { id: "L-246", stage: "new", name: "Shahina P.", initials: "SP", place: "Kakkodi", what: "House", sqft: 2400, finish: "premium", value: 7440000, source: "whatsapp", owner: "AM", days: 1 },
  { id: "L-245", stage: "new", name: "Arjun V.", initials: "AV", place: "Mavoor", what: "House", sqft: 1600, finish: "standard", value: 3600000, source: "website", owner: "HC", days: 1 },
  { id: "L-243", stage: "new", name: "Fathima N.", initials: "FN", place: "Kunduparamba", what: "House", sqft: 2200, finish: "standardPlus", value: 5720000, source: "google", owner: "AM", days: 2 },
  { id: "L-242", stage: "new", name: "Midhun S.", initials: "MS", place: "Elathur", what: "House", sqft: 2100, finish: "luxury", value: 7980000, source: "referral", owner: "HC", days: 2 },
  { id: "L-240", stage: "new", name: "Sajna K.", initials: "SK", place: "Olavanna", what: "House", sqft: 1200, finish: "standardPlus", value: 3120000, source: "meta", owner: "AM", days: 3 },
  { id: "L-238", stage: "contacted", name: "Rahul P.", initials: "RP", place: "Chelannur", what: "House", sqft: 2600, finish: "premium", value: 8060000, source: "meta", owner: "HC", days: 3 },
  { id: "L-236", stage: "contacted", name: "Jaseela M.", initials: "JM", place: "Balussery", what: "House", sqft: 1800, finish: "standard", value: 4050000, source: "whatsapp", owner: "AM", days: 4 },
  { id: "L-235", stage: "contacted", name: "Vishnu K.", initials: "VK", place: "Pantheeramkavu", what: "House", sqft: 2000, finish: "standardPlus", value: 5200000, source: "website", owner: "HC", days: 2 },
  { id: "L-231", stage: "contacted", name: "Basheer A.", initials: "BA", place: "Koduvally", what: "House", sqft: 2400, finish: "premium", value: 7440000, source: "referral", owner: "AM", days: 5 },
  { id: "L-229", stage: "contacted", name: "Anupama R.", initials: "AR", place: "Nallalam", what: "House", sqft: 1200, finish: "standard", value: 2700000, source: "meta", owner: "HC", days: 6 },
  { id: "L-226", stage: "visit", name: "Thahir V.", initials: "TV", place: "Thamarassery", what: "House", sqft: 3200, finish: "luxury", value: 12160000, source: "referral", owner: "HC", days: 4 },
  { id: "L-224", stage: "visit", name: "Deepthi S.", initials: "DS", place: "Kovoor", what: "House", sqft: 2500, finish: "premium", value: 7750000, source: "meta", owner: "AM", days: 3 },
  { id: "L-221", stage: "visit", name: "Noufal K.", initials: "NK", place: "Beypore", what: "House", sqft: 1700, finish: "premium", value: 5270000, source: "whatsapp", owner: "HC", days: 6 },
  { id: "L-219", stage: "visit", name: "Smitha G.", initials: "SG", place: "Karaparamba", what: "House", sqft: 2100, finish: "standardPlus", value: 5460000, source: "website", owner: "AM", days: 5 },
  { id: "L-215", stage: "requirement", name: "Akbar T.", initials: "AT", place: "Malaparamba", what: "House", sqft: 2800, finish: "standardPlus", value: 7280000, source: "meta", owner: "HC", days: 4 },
  { id: "L-213", stage: "requirement", name: "Lijo J.", initials: "LJ", place: "Vellimadukunnu", what: "House", sqft: 2000, finish: "premium", value: 6200000, source: "google", owner: "AM", days: 6 },
  { id: "L-210", stage: "requirement", name: "Shibin P.", initials: "SP", place: "Kallai", what: "House", sqft: 3000, finish: "standardPlus", value: 7800000, source: "whatsapp", owner: "HC", days: 3 },
  { id: "L-207", stage: "estimate", name: "Haneefa C.", initials: "HC", place: "Mukkam", what: "House", sqft: 2400, finish: "standardPlus", value: 6240000, source: "walkin", owner: "AM", days: 5 },
  { id: "L-205", stage: "estimate", name: "Praveen M.", initials: "PM", place: "Kunnamangalam", what: "House", sqft: 2200, finish: "premium", value: 6820000, source: "website", owner: "HC", days: 7 },
  { id: "L-203", stage: "estimate", name: "Salman F.", initials: "SF", place: "Vellayil", what: "House", sqft: 3000, finish: "luxury", value: 11400000, source: "referral", owner: "AM", days: 4 },
  { id: "L-201", stage: "estimate", name: "Geetha V.", initials: "GV", place: "Atholi", what: "House", sqft: 1600, finish: "standardPlus", value: 4160000, source: "meta", owner: "HC", days: 9 },
  { id: "L-198", stage: "negotiation", name: "Sameer T.", initials: "ST", place: "Feroke", what: "House", sqft: 2850, value: 7392440, source: "meta", owner: "HC", days: 2 },
  { id: "L-196", stage: "negotiation", name: "Ajith N.", initials: "AN", place: "Ramanattukara", what: "House", sqft: 2000, value: 5560000, source: "walkin", owner: "AM", days: 6 },
];

/** The lead drawer: Sameer T. */
export const SAMEER = {
  card: "L-198",
  name: "Sameer T.",
  initials: "ST",
  place: "Feroke",
  phone: "+91 97••• ••305",
  what: "G+1 house, 4 bedrooms",
  sqft: 2850,
  plot: "8 cent plot",
  budget: "₹70 to 80 lakh",
  source: "Meta lead ad, Fri 9 Oct",
  owner: "Haris C.",
  consent: { whatsapp: true, calls: true, marketing: false },
  quick: { finish: "standardPlus" as FinishId, rate: 2600, value: 7410000 },
  timeline: [
    { when: "Fri 9 Oct, 7:42 pm", what: "Lead from a Meta lead ad" },
    { when: "Fri 9 Oct, 7:42 pm", what: "WhatsApp welcome sent at once (AR-01)" },
    { when: "Sat 10 Oct, 10:15 am", what: "Call by Haris C." },
    { when: "Wed 14 Oct, 4:00 pm", what: "Site visit: GPS check-in, 9 plot photos" },
    { when: "Fri 16 Oct", what: "Requirement sheet and quick estimate: 2,850 sq ft × ₹2,600 = ₹74,10,000" },
    { when: "Thu 22 Oct", what: "Estimate v1: ₹76,48,960" },
    { when: "Fri 23 Oct", what: "Asked to drop the home theatre and use vitrified tiles, not marble, in the living room" },
    { when: "Tue 27 Oct", what: "Estimate v2: ₹73,92,440" },
    { when: "Today", what: "Follow-up call" },
  ],
  followUpText: "Hello Sameer, this is Haris from Sample Builders. Did you get a chance to look at estimate v2 for your home at Feroke? I can go through it with you on a call today.",
  wonSheet: { ask: "Create project P-107 from EST-2026-031 v2?", done: "P-107 created: budget and payment plan copied" },
} as const;

/** The newest New card */
export const NEWEST_LEAD = { name: "Nihal R.", place: "Kunnamangalam", what: "1,900 sq ft house", source: "Meta ad", time: "10:02 am", phone: "+91 96••• ••481" } as const;

export type EstimatePackage = { id: string; label: string; direct: number; price: number };

/** EST-2026-031 v2 for Sameer T.: direct cost + overhead 6% + profit 10% (package price = direct × 1.166) */
export const ESTIMATE = {
  id: "EST-2026-031",
  version: 2,
  date: "Tue 27 Oct",
  client: "Sameer T.",
  place: "Feroke",
  sqft: 2850,
  direct: 6340000,
  overheadPct: 6,
  overhead: 380400,
  profitPct: 10,
  profit: 672040,
  price: 7392440,
  perSqft: 2594,
  /** (overhead + profit) ÷ price, % */
  margin: 14.2,
  floor: 12,
  factor: 1.166,
  /** the profit slider at 7% */
  at7: { profitPct: 7, profit: 470428, price: 7190828, margin: 11.8, warning: "Below your 12% floor" },
  preparedBy: "Sreeja V.",
  approvedBy: "Anil K.",
  approvalAbove: 5000000,
  packages: [
    { id: "site", label: "Site preparation", direct: 52000, price: 60632 },
    { id: "foundation", label: "Foundation", direct: 710000, price: 827860 },
    { id: "frame", label: "Frame and slabs", direct: 1360000, price: 1585760 },
    { id: "masonry", label: "Masonry", direct: 580000, price: 676280 },
    { id: "roofing", label: "Roofing and waterproofing", direct: 210000, price: 244860 },
    { id: "plumbing", label: "Plumbing", direct: 390000, price: 454740 },
    { id: "electrical", label: "Electrical", direct: 470000, price: 548020 },
    { id: "plastering", label: "Plastering", direct: 395000, price: 460570 },
    { id: "flooring", label: "Flooring", direct: 640000, price: 746240 },
    { id: "doors", label: "Doors and windows", direct: 510000, price: 594660 },
    { id: "painting", label: "Painting", direct: 295000, price: 343970 },
    { id: "kitchen", label: "Kitchen and wardrobes", direct: 430000, price: 501380 },
    { id: "external", label: "External works", direct: 158000, price: 184228 },
    { id: "design", label: "Design and approvals", direct: 140000, price: 163240 },
  ] as readonly EstimatePackage[],
} as const;

/** v1 against v2 */
export const ESTIMATE_V1 = {
  version: 1,
  /** 7 days before the sample day, so today's WhatsApp follow-up is AR-04's day-7 message ("3 and 7 days after a quote") */
  date: "Thu 22 Oct",
  direct: 6560000,
  price: 7648960,
  perSqft: 2684,
  removed: [
    { label: "Home theatre room", direct: 170000, price: 198220 },
    { label: "Marble in the living room, now vitrified tiles", direct: 50000, price: 58300 },
  ],
  difference: 256520,
} as const;

/** Frame and slabs opened to its items (v2, at price) */
export const FRAME_ITEMS = [
  { item: "RCC M25 for slabs and beams", qty: 58.4, unit: "m³", rate: 8745, amount: 510708 },
  { item: "TMT steel Fe 500D, cut, bent and tied", qty: 7.4, unit: "t", rate: 82000, amount: 606800 },
  { item: "Shuttering for slabs, beams and columns", qty: 1820, unit: "m²", rate: 236, amount: 429520 },
  { item: "Cover blocks, binding wire and curing", qty: 1, unit: "lump sum", rate: 38732, amount: 38732 },
] as const;

/** Rate analysis: RCC M25 for slabs and beams, a m³ (no steel or shuttering) */
export const RATE_M25 = {
  item: "RCC M25 for slabs and beams, a m³",
  note: "No steel or shuttering",
  lines: [
    { label: "Cement", qty: 8, unit: "bags", rate: 395, amount: 3160 },
    { label: "M-sand", qty: 0.44, unit: "m³", rate: 2200, amount: 968 },
    { label: "20 mm aggregate", qty: 0.88, unit: "m³", rate: 1800, amount: 1584 },
    { label: "Admixture and water", amount: 186 },
    { label: "Labour", amount: 1350 },
    { label: "Mixer and vibrator", amount: 252 },
  ] as readonly { label: string; qty?: number; unit?: string; rate?: number; amount: number }[],
  direct: 7500,
  overhead: 450,
  profit: 795,
  rate: 8745,
  qty: 58.4,
  amount: 510708,
} as const;

/** The payment plan copied from the estimate: the villa's 11 stages on ₹73,92,440; the last stage takes the rounding */
export const ESTIMATE_PLAN: readonly { name: string; pct: number; amount: number }[] = [
  { name: "Advance", pct: 10, amount: 739244 },
  { name: "Foundation and plinth", pct: 12, amount: 887093 },
  { name: "Ground floor roof slab", pct: 13, amount: 961017 },
  { name: "First floor roof slab", pct: 13, amount: 961017 },
  { name: "Brickwork", pct: 10, amount: 739244 },
  { name: "Plastering", pct: 8, amount: 591395 },
  { name: "Wiring and plumbing", pct: 8, amount: 591395 },
  { name: "Flooring and tiling", pct: 10, amount: 739244 },
  { name: "Doors and windows", pct: 6, amount: 443546 },
  { name: "Painting and finishing", pct: 6, amount: 443546 },
  { name: "Handover", pct: 4, amount: 295699 },
];

/* ———————————————— procurement and stores ———————————————— */

/** MR-0418: steel for P-102's 4th floor columns and roof slab */
export const MR_0418 = {
  id: "MR-0418",
  project: "P-102",
  by: "Fasil A.",
  date: "Mon 26 Oct",
  lines: [
    { item: "TMT steel Fe 500D, 12 mm", t: 6.2 },
    { item: "TMT steel Fe 500D, 16 mm", t: 4.8 },
    { item: "TMT steel Fe 500D, 8 mm", t: 1.6 },
  ],
  total: 12.6,
  needBy: "Fri 6 Nov",
  forWhat: "4th floor columns and the roof slab",
  boqLeft: 48.2,
} as const;

export type Quote = { id: "A" | "B" | "C"; supplier: string; rate: number; freight: number; landed: number; credit: number; days: number; rating: number };

/** The comparison, a tonne before GST */
export const QUOTES: readonly Quote[] = [
  { id: "A", supplier: "Supplier A, Aluva", rate: 63800, freight: 600, landed: 64400, credit: 15, days: 2, rating: 4.5 },
  { id: "B", supplier: "Supplier B, Kalamassery", rate: 63200, freight: 1100, landed: 64300, credit: 7, days: 3, rating: 4.1 },
  { id: "C", supplier: "Supplier C, Edappally", rate: 64400, freight: 0, landed: 64400, credit: 30, days: 2, rating: 4.7 },
];
export const QUOTE_PICK = {
  id: "C",
  /** B's saving on 12.6 t */
  bSaves: 1260,
  reason: "B is lower by ₹100 a tonne (₹1,260 on 12.6 t), but C gives 30 days' credit and delivered on time the last 5 times.",
  onTimeLast: 5,
} as const;

export const PO_1187 = { id: "PO-2026-1187", supplier: "Supplier C, Edappally", project: "P-102", qty: 12.6, rate: 64400, amount: 811440, status: "Waiting for Anil K.", note: "Plus GST. Over ₹5 lakh needs the MD." } as const;

/** Recent POs on the POs tab */
export const POS = [
  { id: "PO-2026-1187", what: "TMT steel, 12.6 t", project: "P-102", supplier: "Supplier C, Edappally", amount: 811440, status: "Waiting for approval", tone: "amber" as Tone },
  { id: "PO-2026-1179", what: "Vitrified tiles 1200 × 1200", project: "P-101", supplier: "Tile dealer, Kozhikode", amount: 486000, status: "Sent", tone: "blue" as Tone },
  { id: "PO-2026-1172", what: "uPVC windows", project: "P-101", supplier: "Window maker, Kozhikode", amount: 258000, status: "Sent", tone: "blue" as Tone },
  { id: "PO-2026-1166", what: "Cement, 150 bags", project: "P-101", supplier: "Cement dealer, Kozhikode", amount: 59250, status: "Received", tone: "green" as Tone },
] as const;

export const GRNS = [
  {
    id: "GRN-0612",
    project: "P-101",
    when: "Today, 10:05 am",
    item: "Cement",
    ordered: 150,
    received: 150,
    unit: "bags",
    value: 59250,
    vehicle: "KL-11-••-2231",
    ewayBill: true,
    synced: "10:12 am",
    po: "PO-2026-1166",
    match: "Three-way match: PO, delivery and the dealer's bill",
    short: 0,
    tone: "green" as Tone,
  },
  {
    id: "GRN-0609",
    project: "P-101",
    when: "Tue 27 Oct",
    item: "M-sand",
    ordered: 6.0,
    received: 5.4,
    unit: "m³",
    value: 11880,
    vehicle: "KL-11-••-5174",
    ewayBill: false,
    synced: "Tue 27 Oct, 3:18 pm",
    po: "PO-2026-1161",
    match: "Short 0.6 m³. Supplier told on WhatsApp with photos (AR-34). No reply yet.",
    short: 0.6,
    tone: "amber" as Tone,
  },
] as const;

/** P-101 store now */
export const P101_STORE = [
  { item: "Cement", qty: 212, unit: "bags", note: "100 at 8 am + 150 in, less 38 used", start: 100, in: 150, used: 38 },
  { item: "TMT steel", qty: 1.8, unit: "t" },
  { item: "M-sand", qty: 8.4, unit: "m³" },
  { item: "25 mm conduit", qty: 140, unit: "m" },
  { item: "Bedroom floor tiles", qty: 0, unit: "boxes", note: "Not ordered: waiting for the colour" },
] as const;

/** The material check, P-101, whole project to Sun 25 Oct (the Monday run, AR-36) */
export const MATERIAL_CHECK = [
  { item: "Cement", unit: "bags", need: 1768, issued: 1842, over: 74, pct: 4.2, allowedPct: 3, allowed: 53, overLimit: 21, rate: 395, value: 8295, tone: "amber" as Tone },
  { item: "TMT steel", unit: "t", need: 18.4, issued: 18.6, over: 0.2, pct: 1.1, allowedPct: 2, tone: "green" as Tone },
  { item: "M-sand", unit: "m³", need: 96.0, issued: 97.8, over: 1.8, pct: 1.9, allowedPct: 5, tone: "green" as Tone },
] as const;

/** The cement row's weekly trend (% over need, whole project, each Monday run) */
export const CEMENT_TREND = [
  { week: "to 27 Sep", pct: 1.8 },
  { week: "to 4 Oct", pct: 2.2 },
  { week: "to 11 Oct", pct: 2.6 },
  { week: "to 18 Oct", pct: 3.4 },
  { week: "to 25 Oct", pct: 4.2 },
] as const;

export const RETURNABLES = [
  { item: "Shuttering plates", site: "P-102", qty: 420 },
  { item: "Props", site: "P-102", qty: 260 },
] as const;

/* ———————————————— equipment and fleet ———————————————— */

export type MachineStatus = "working" | "idle" | "breakdown" | "blocked" | "booked" | "returned";
export type Machine = {
  id: string;
  name: string;
  reg?: string;
  owned: boolean;
  /** the EquipmentGlyph art, where one fits */
  glyph?: "excavator" | "crane" | "mixer" | "truck" | "generator";
  site: string;
  status: MachineStatus;
  /** hours today by 10:25 (Kerala sites open at 8:00 am; it is 8:55 am in Dubai) */
  hoursToday: number;
  next: string;
  tone: Tone;
};

/** The register: 14 = owned 11 + hired 3 */
export const EQUIPMENT: readonly Machine[] = [
  { id: "EQ-01", name: "Backhoe loader", reg: "KL-11-••-6612", owned: true, glyph: "excavator", site: "P-102", status: "working", hoursToday: 2.1, next: "Service at 2,500 h (37 h to go)", tone: "amber" },
  { id: "EQ-02", name: "Concrete mixer 1", owned: true, glyph: "mixer", site: "P-101", status: "working", hoursToday: 2.0, next: "Service Sat 14 Nov", tone: "green" },
  { id: "EQ-03", name: "Concrete mixer 2", owned: true, glyph: "mixer", site: "P-102", status: "idle", hoursToday: 0, next: "Service Mon 23 Nov", tone: "slate" },
  { id: "EQ-04", name: "Builder's hoist", owned: true, glyph: "crane", site: "P-102", status: "working", hoursToday: 1.8, next: "Check Sat 31 Oct", tone: "green" },
  { id: "EQ-05", name: "Generator 62.5 kVA", owned: true, glyph: "generator", site: "P-102", status: "working", hoursToday: 2.2, next: "Service 12 h overdue", tone: "red" },
  { id: "EQ-06", name: "Generator 15 kVA", owned: true, glyph: "generator", site: "P-101", status: "idle", hoursToday: 0, next: "Service at 500 h", tone: "slate" },
  { id: "EQ-07", name: "Tipper", reg: "KL-11-••-3051", owned: true, glyph: "truck", site: "P-102", status: "working", hoursToday: 1.4, next: "Insurance ends Mon 9 Nov", tone: "amber" },
  { id: "EQ-08", name: "Pickup", reg: "KL-11-••-7720", owned: true, glyph: "truck", site: "Yard", status: "blocked", hoursToday: 0, next: "Pollution certificate ended Sun 25 Oct", tone: "red" },
  { id: "EQ-09", name: "Pickup", reg: "KL-07-••-1846", owned: true, glyph: "truck", site: "P-101", status: "working", hoursToday: 1.0, next: "Service at 40,000 km", tone: "green" },
  { id: "EQ-10", name: "Plate compactor", owned: true, site: "P-101", status: "idle", hoursToday: 0, next: "Moves to P-105 for the start", tone: "slate" },
  { id: "EQ-11", name: "Needle vibrators (set of 4)", owned: true, site: "P-102", status: "working", hoursToday: 1.0, next: "Check today, before Friday's pour", tone: "green" },
  { id: "EQ-12", name: "Concrete pump (hired)", owned: false, glyph: "truck", site: "P-102", status: "booked", hoursToday: 0, next: "Booked Fri 30 Oct, 7:00 am", tone: "blue" },
  { id: "EQ-13", name: "Mobile crane 25 t (hired)", owned: false, glyph: "crane", site: "P-102", status: "returned", hoursToday: 0, next: "One day, Thu 22 Oct. Papers filed.", tone: "slate" },
  { id: "EQ-14", name: "Scissor lift (hired)", owned: false, site: "P-104", status: "working", hoursToday: 1.5, next: "AED 450 a day since Thu 1 Oct", tone: "green" },
];

/** EQ-01, the backhoe loader, in October */
export const BACKHOE = {
  id: "EQ-01",
  site: "P-102",
  october: { working: 118, idle: 22, breakdown: 6, breakdownNote: "Hydraulic hose, Wed 14 Oct" },
  rate: 1450,
  chargeOut: [
    { project: "P-102", hours: 96, amount: 139200 },
    { project: "P-101", hours: 22, amount: 31900 },
  ],
  normal: 7.5,
  alert: { day: "Mon 26 Oct", hours: 6.0, litres: 57.6, perHour: 9.6, abovePct: 28 },
  service: { at: 2500, now: 2463, left: 37 },
} as const;

/** EQ-01's fuel log, the last 8 working days, Tue 20 to Wed 28 Oct (litres an hour = litres ÷ hours) */
export const FUEL_LOG = [
  { day: "Tue 20", hours: 6.5, litres: 48.1, perHour: 7.4 },
  { day: "Wed 21", hours: 7.5, litres: 55.5, perHour: 7.4 },
  { day: "Thu 22", hours: 6.0, litres: 46.2, perHour: 7.7 },
  { day: "Fri 23", hours: 7.0, litres: 51.8, perHour: 7.4 },
  { day: "Sat 24", hours: 5.0, litres: 38.0, perHour: 7.6 },
  { day: "Mon 26", hours: 6.0, litres: 57.6, perHour: 9.6 },
  { day: "Tue 27", hours: 6.5, litres: 49.4, perHour: 7.6 },
  { day: "Wed 28", hours: 6.5, litres: 48.8, perHour: 7.5 },
] as const;

export const GENERATOR_SERVICE = { id: "EQ-05", at: 1000, now: 1012, overdue: 12 } as const;

export const VEHICLE_PAPERS = [
  { id: "EQ-07", what: "Tipper insurance", when: "Ends Mon 9 Nov", days: 11, tone: "amber" as Tone },
  { id: "EQ-08", what: "Pickup pollution certificate", when: "Ended Sun 25 Oct. Blocked from trips.", days: -4, tone: "red" as Tone },
  { id: "EQ-13", what: "25 t crane hire papers", when: "Filed", days: 0, tone: "green" as Tone },
] as const;

/** Hire bills checked against the logs */
export const HIRE_BILLS = [{ id: "EQ-12", what: "Concrete pump, October", billed: 46, logged: 41.5, gap: 4.5, rate: 2200, inQuestion: 9900 }] as const;

export const PUMP_BOOKING = { id: "EQ-12", site: "P-102", when: "Fri 30 Oct, 7:00 am", rate: 2200, minHours: 8, minCharge: 17600 } as const;

export const MOVE_TO_SITE = { id: "EQ-10", from: "P-101", to: "P-105", gatePass: "GP-0217" } as const;

/* ———————————————— workforce and payroll ———————————————— */

/** India roster: 92 = own 50 + subcontractors' 42; today 79 present, 8 absent, 5 on leave */
export const ROSTER = {
  total: 92,
  own: 50,
  sub: 42,
  present: 79,
  presentOwn: 43,
  presentSub: 36,
  absent: 8,
  leave: 5,
} as const;

export type Gang = { label: string; lead?: string; own: boolean; present: number; roster: number };
export type SiteAttendance = { project: string; present: number; roster: number; absent: number; leave: number; takenBy: string; at: string; gps: string; gangs: readonly Gang[] };

export const ATTENDANCE: readonly SiteAttendance[] = [
  {
    project: "P-101",
    present: 24,
    roster: 31,
    absent: 4,
    leave: 3,
    takenBy: "Jithin P.",
    at: "8:04 am",
    gps: "Inside site",
    gangs: [
      { label: "Masons", own: true, present: 6, roster: 7 },
      { label: "Helpers", own: true, present: 11, roster: 13 },
      { label: "Carpenters", own: true, present: 2, roster: 3 },
      { label: "Electricians", lead: "Ameen K.", own: false, present: 3, roster: 5 },
      { label: "Plumbers", lead: "Joseph D.", own: false, present: 2, roster: 3 },
    ],
  },
  {
    project: "P-102",
    present: 46,
    roster: 50,
    absent: 3,
    leave: 1,
    takenBy: "Fasil A.",
    at: "7:58 am",
    gps: "Inside site",
    gangs: [
      { label: "Block work and plaster gang", lead: "Rasheed M. (foreman Raju K.)", own: false, present: 12, roster: 13 },
      { label: "Bar benders", lead: "Subhash M.", own: false, present: 10, roster: 10 },
      { label: "Shuttering carpenters", own: true, present: 8, roster: 9 },
      { label: "Helpers", own: true, present: 14, roster: 16 },
      { label: "Electricians", lead: "Ameen K.", own: false, present: 2, roster: 2 },
    ],
  },
  {
    project: "P-103",
    present: 9,
    roster: 11,
    absent: 1,
    leave: 1,
    takenBy: "Rejin K.",
    at: "8:10 am",
    gps: "Inside site",
    gangs: [
      { label: "Carpenters", lead: "Prakash C.", own: false, present: 5, roster: 6 },
      { label: "Painters", lead: "Biju P.", own: false, present: 2, roster: 3 },
      { label: "Helpers", own: true, present: 2, roster: 2 },
    ],
  },
];

/** Languages on the India roster (all 92) */
export const LANGUAGES_INDIA = [
  { lang: "Malayalam", n: 51 },
  { lang: "Hindi", n: 19 },
  { lang: "Bengali", n: 11 },
  { lang: "Assamese", n: 6 },
  { lang: "Odia", n: 3 },
  { lang: "Tamil", n: 2 },
] as const;

/** Guest workers: 41, Athidhi ID on file 37, 4 not yet registered (2 arrived this week) */
export const GUEST_WORKERS = {
  total: 41,
  onFile: 37,
  toRegister: 4,
  arrivedThisWeek: 2,
  list: [
    { name: "Sujan D.", note: "Arrived Mon 26 Oct", project: "P-102" },
    { name: "Anowar H.", note: "Arrived Mon 26 Oct", project: "P-102" },
    { name: "Dipak B.", note: "Papers asked Sat 24 Oct", project: "P-101" },
    { name: "Ranjit S.", note: "Papers asked Sat 24 Oct", project: "P-102" },
  ],
} as const;

/** Sample daily rates (the company's own); overtime at twice the normal rate after 8 hours */
export const WAGE_RATES = { mason: 1150, carpenter: 1150, helper: 850, otFactor: 2, hoursPerDay: 8, otRateMason: 287.5 } as const;

/** This week's wage sheet (26 to 31 Oct, estimate), paid Sat 31 Oct */
export const WAGE_SHEET = {
  week: "26 to 31 Oct",
  payDay: "Sat 31 Oct",
  estimate: true,
  lines: [
    { label: "Masons and carpenters", workers: 19, days: 108, rate: 1150, amount: 124200 },
    { label: "Helpers", workers: 31, days: 176, rate: 850, amount: 149600 },
    { label: "Overtime", hours: 16, rate: 287.5, amount: 4600 },
  ] as readonly { label: string; workers?: number; days?: number; hours?: number; rate: number; amount: number }[],
  total: 278400,
} as const;

/** Rakesh M.'s slip, 19 to 24 Oct, sent Sat 24 Oct in Hindi */
export const RAKESH_SLIP = {
  worker: "Rakesh M.",
  period: "19 to 24 Oct",
  sent: "Sat 24 Oct",
  lang: "hi" as Lang,
  days: 6,
  rate: 1150,
  wages: 6900,
  otHours: 4,
  otRate: 287.5,
  ot: 1150,
  advance: 1000,
  net: 7050,
  paidTo: "Bank account",
} as const;

/** Slips sent that Saturday: 47 of 50 own workers on WhatsApp, 3 printed */
export const SLIPS_SENT = {
  date: "Sat 24 Oct",
  sent: 47,
  of: 50,
  printed: 3,
  byLang: [
    { lang: "Malayalam", n: 15 },
    { lang: "Hindi", n: 14 },
    { lang: "Bengali", n: 8 },
    { lang: "Assamese", n: 5 },
    { lang: "Odia", n: 3 },
    { lang: "Tamil", n: 2 },
  ],
} as const;

export const STAFF_PAYROLL = { staff: 22, month: "October", gross: 986500, payDay: "Thu 5 Nov" } as const;

/** The slip's language chips: every script but English waits for a native speaker (screens.md §5.2) */
export const SLIP_LANGS: readonly { id: Lang; label: string; toCheck: boolean }[] = [
  { id: "en", label: "English", toCheck: false },
  { id: "hi", label: "हिन्दी", toCheck: true },
  { id: "bn", label: "বাংলা", toCheck: true },
  { id: "as", label: "অসমীয়া", toCheck: true },
  { id: "or", label: "ଓଡ଼ିଆ", toCheck: true },
  { id: "ta", label: "தமிழ்", toCheck: true },
  { id: "ml", label: "മലയാളം", toCheck: true },
];

export type SlipLabels = { title: string; period: string; days: string; overtime: string; advance: string; total: string; bank: string };

/** The slip's words in each language (to be checked by a native speaker before any print) */
export const SLIP_LABELS: Record<Lang, SlipLabels> = {
  en: { title: "Wage slip", period: "19 to 24 Oct", days: "Days worked", overtime: "Overtime", advance: "Advance taken back", total: "Total paid", bank: "Sent to your bank account" },
  hi: { title: "मज़दूरी पर्ची", period: "19 से 24 अक्टूबर", days: "काम के दिन", overtime: "ओवरटाइम", advance: "अग्रिम कटौती", total: "कुल", bank: "आपके बैंक खाते में भेजा गया" },
  bn: { title: "মজুরি স্লিপ", period: "19 থেকে 24 অক্টোবর", days: "কাজের দিন", overtime: "ওভারটাইম", advance: "অগ্রিম কাটা", total: "মোট", bank: "আপনার ব্যাংক অ্যাকাউন্টে পাঠানো হয়েছে" },
  as: { title: "মজুৰি স্লিপ", period: "19 ৰ পৰা 24 অক্টোবৰ", days: "কামৰ দিন", overtime: "অভাৰটাইম", advance: "অগ্ৰিম কটা", total: "মুঠ", bank: "আপোনাৰ বেংক একাউণ্টলৈ পঠোৱা হৈছে" },
  or: { title: "ମଜୁରି ସ୍ଲିପ୍", period: "19 ରୁ 24 ଅକ୍ଟୋବର", days: "କାମ ଦିନ", overtime: "ଓଭରଟାଇମ୍", advance: "ଅଗ୍ରିମ କଟା", total: "ମୋଟ", bank: "ଆପଣଙ୍କ ବ୍ୟାଙ୍କ ଖାତାକୁ ପଠାଗଲା" },
  ta: { title: "கூலி சீட்டு", period: "அக்டோபர் 19 முதல் 24 வரை", days: "வேலை நாட்கள்", overtime: "கூடுதல் நேரம்", advance: "முன்பணம் பிடித்தம்", total: "மொத்தம்", bank: "உங்கள் வங்கிக் கணக்கிற்கு அனுப்பப்பட்டது" },
  ml: { title: "കൂലി സ്ലിപ്പ്", period: "ഒക്ടോബർ 19 മുതൽ 24 വരെ", days: "ജോലി ചെയ്ത ദിവസങ്ങൾ", overtime: "ഓവർടൈം", advance: "അഡ്വാൻസ് പിടിച്ചത്", total: "ആകെ", bank: "നിങ്ങളുടെ ബാങ്ക് അക്കൗണ്ടിലേക്ക് അയച്ചു" },
};

/* ———————————————— quality, safety, drawings (P-102 unless noted) ———————————————— */

export type CheckState = "pass" | "open" | "na";
export type Check = { id: string; label: string; state: CheckState; grid?: string; note?: string };

/** IN-0331, slab steel before the pour, 4th floor deck (grids A to F, 1 to 6): 18 = 15 passed + 2 open + 1 not needed */
export const INSPECTION = {
  id: "IN-0331",
  what: "Slab steel before the pour",
  where: "4th floor deck, grids A to F, 1 to 6",
  project: "P-102",
  by: "Gopika N.",
  drawing: "STR-204 Rev C",
  checks: [
    { id: "c01", label: "Bar sizes as STR-204 Rev C", state: "pass" },
    { id: "c02", label: "Spacing of main bars", state: "pass" },
    { id: "c03", label: "Spacing of distribution bars", state: "pass" },
    { id: "c04", label: "Extra bars at the cantilever (Rev C)", state: "pass" },
    { id: "c05", label: "Laps and lap lengths", state: "pass" },
    { id: "c06", label: "Cover blocks under the bottom bars", state: "open", grid: "C/4", note: "Cover blocks missing at grid C/4" },
    { id: "c07", label: "Chair bars under the top steel", state: "open", grid: "East cantilever", note: "Chair bars short at the east cantilever" },
    { id: "c08", label: "Beam stirrups and spacing", state: "pass" },
    { id: "c09", label: "Column starter bars for the roof", state: "pass" },
    { id: "c10", label: "Binding wire ends turned in", state: "pass" },
    { id: "c11", label: "Shuttering level and props", state: "pass" },
    { id: "c12", label: "Shuttering joints sealed", state: "pass" },
    { id: "c13", label: "Sleeves and openings for MEP", state: "pass" },
    { id: "c14", label: "Conduits in the slab tied down", state: "pass" },
    { id: "c15", label: "Deck clean, no debris", state: "pass" },
    { id: "c16", label: "Construction joint (one pour)", state: "na" },
    { id: "c17", label: "Edge protection in place", state: "pass" },
    { id: "c18", label: "Pour plan and pump position", state: "pass" },
  ] as readonly Check[],
  counts: { total: 18, pass: 15, open: 2, na: 1 },
  hold: "Hold point: the pour Fri 7:00 am waits for this check",
  cleared: "Hold point cleared · consultant told (AR-24) · pour can go ahead",
  pour: { when: "Fri 30 Oct, 7:00 am", mix: "M25 ready-mix", m3: 64, trucks: 8, perTruck: 8, pump: "Booked" },
  cubes: { total: 12, d7: 6, d28: 6 },
} as const;

export const POUR_REGISTER = {
  last: { date: "Thu 1 Oct", where: "3rd floor deck", m3: 58, mix: "M25" },
  cubes7: { date: "Thu 8 Oct", avg: 19.6, unit: "N/mm²" },
  cubes28: { date: "Thu 29 Oct", note: "Due today" },
} as const;

export const SAFETY = {
  toolbox: { at: "8:10 am", topic: "Working at the slab edge", attended: 41, of: 46, late: 5 },
  nearMiss: {
    id: "NM-0019",
    when: "Mon 26 Oct, 3:40 pm",
    what: "A plywood sheet fell from the 3rd floor east edge into a fenced area. No one hurt.",
    fix: "Toe boards and edge netting fitted Tue 27 Oct",
    status: "Closed",
  },
  permit: { id: "PTW-0088", kind: "Hot work", what: "Welding a hoist bracket", from: "9:00 am", to: "1:00 pm", fireWatch: "Fire watcher named" },
  helmets: { issued: 46, of: 46 },
} as const;

export const DRAWINGS = {
  total: 86,
  byKind: [
    { kind: "Architectural", n: 34 },
    { kind: "Structural", n: 28 },
    { kind: "MEP", n: 24 },
  ],
  current: { id: "STR-204", title: "4th floor deck reinforcement", rev: "C", status: "For construction", date: "Wed 21 Oct", superseded: "B", change: "Extra bars at the cantilever", note: "The site sees Rev C only" },
} as const;

export const RFIS = [
  {
    id: "RFI-014",
    date: "Fri 23 Oct",
    question: "Roof beam RB-12 at grid C/4 clashes with the 300 mm AC duct on M-305 Rev A. Can the duct pass through a sleeve?",
    due: "Fri 30 Oct",
    impact: "Cost or time impact: maybe",
    status: "Open",
    tone: "amber" as Tone,
  },
  { id: "RFI-013", date: "Thu 15 Oct", question: "Lift pit waterproofing detail", due: "Tue 20 Oct", impact: "None", status: "Answered Tue 20 Oct", tone: "green" as Tone },
] as const;

/* ———————————————— site cameras ———————————————— */

export type ClientSees = "Live" | "Time-lapse only" | "Off";
export type Camera = { id: string; project: string; name: string; online: boolean; offlineSince?: string; clientSees: ClientSees; reason?: string; seed: number };

/** 7 cameras, 6 online (P-103 has none: it is inside a family's home) */
export const CAMERAS: readonly Camera[] = [
  { id: "CAM-1", project: "P-101", name: "Gate", online: true, clientSees: "Off", reason: "People are close to this camera", seed: 3 },
  { id: "CAM-2", project: "P-101", name: "Front, east face", online: true, clientSees: "Live", seed: 0 },
  { id: "CAM-3", project: "P-101", name: "Terrace", online: true, clientSees: "Live", seed: 2 },
  { id: "CAM-4", project: "P-102", name: "Gate", online: false, offlineSince: "9:52 am", clientSees: "Off", reason: "People are close to this camera", seed: 7 },
  { id: "CAM-5", project: "P-102", name: "North face", online: true, clientSees: "Live", seed: 4 },
  { id: "CAM-6", project: "P-102", name: "4th floor deck", online: true, clientSees: "Off", reason: "Staff only", seed: 6 },
  { id: "CAM-7", project: "P-104", name: "Office floor", online: true, clientSees: "Time-lapse only", reason: "People work close by", seed: 5 },
];
export const CAMERA_OFFLINE = { camera: "CAM-4", since: "9:52 am", told: "10:07 am", text: "P-102 Gate: offline since 9:52, site in-charge told 10:07" } as const;

/** P-101's time-lapse (Front, east face): a snapshot every 15 minutes, 8 am to 6 pm */
export const TIMELAPSE = {
  camera: "CAM-2",
  from: "Mon 2 Feb",
  days: 270,
  perDay: 40,
  snapshots: 10800,
  frames: 270,
  fps: 24,
  seconds: 11.3,
  label: "0:11",
  kbEach: 400,
  gb: 4.3,
  /** day numbers count Mon 2 Feb as day 1 */
  marks: [
    { label: "Foundation", date: "20 Mar", day: 47 },
    { label: "GF slab", date: "28 May", day: 116 },
    { label: "FF slab", date: "1 Aug", day: 181 },
    { label: "Brickwork done", date: "19 Oct", day: 260 },
  ],
  compare: { before: "Sat 1 Aug", after: "Today" },
} as const;

export const VIEW_LOG = [
  { who: "Deepa R.", at: "8:40 am", mins: 3 },
  { who: "Faisal K.", at: "9:05 to 9:12 am", mins: 7 },
  { who: "Anil K.", at: "Now", mins: 0 },
] as const;

export const CAMERA_PRIVACY = {
  clientHours: "8 am to 6 pm",
  masks: ["Neighbour's window", "The road"],
  audio: "Audio always off (locked)",
  recordings: "Recordings stay on the site's recorder",
  stopsAfter: 5,
  mbps: 1,
  gbPerHour: 0.45,
  viewer: "Viewed by Anil K. · 10:25",
} as const;

/* ———————————————— automations (50 rules: 45 core, 5 add-on, 43 on) ———————————————— */

export type RuleGroup = "Sales" | "Clients" | "Money" | "Staff and site" | "Procurement" | "Subcontractors" | "Equipment" | "Workforce" | "Developers";
export const RULE_GROUPS: readonly RuleGroup[] = ["Sales", "Clients", "Money", "Staff and site", "Procurement", "Subcontractors", "Equipment", "Workforce", "Developers"];

export type Rule = { id: string; name: string; group: RuleGroup; when: string; on: boolean; addOn?: "Gulf payroll pack" | "Developer sales"; runsToday?: number; lastRun?: string; note?: string };

export const RULES: readonly Rule[] = [
  { id: "AR-01", name: "New enquiry", group: "Sales", when: "A lead comes in", on: true, runsToday: 3, lastRun: "10:02 am" },
  { id: "AR-02", name: "Lead not called", group: "Sales", when: "2 hours with no call", on: true },
  { id: "AR-03", name: "Site visit reminder", group: "Sales", when: "1 day and 2 hours before", on: true, runsToday: 2, lastRun: "10:00 am" },
  { id: "AR-04", name: "Quotation follow-up", group: "Sales", when: "3 and 7 days after a quote", on: true, runsToday: 3, lastRun: "10:15 am" },
  { id: "AR-05", name: "Cold lead check-in", group: "Sales", when: "30 days with no reply", on: false },
  { id: "AR-06", name: "Weekly progress", group: "Clients", when: "Every Saturday, 5:00 pm", on: true, lastRun: "Sat 24 Oct" },
  { id: "AR-07", name: "Milestone reached", group: "Clients", when: "The PM marks a milestone done", on: true, lastRun: "Mon 19 Oct" },
  { id: "AR-08", name: "Delay notice", group: "Clients", when: "A milestone slips more than 7 days", on: true },
  { id: "AR-09", name: "Change order waiting", group: "Clients", when: "2 and 5 days after sending", on: true },
  { id: "AR-10", name: "Selection due", group: "Clients", when: "7 and 2 days before the date", on: true, lastRun: "Mon 26 Oct" },
  { id: "AR-11", name: "Client site visit", group: "Clients", when: "The client books a visit", on: false },
  { id: "AR-12", name: "Bill raised", group: "Money", when: "A bill is approved", on: true, lastRun: "Thu 22 Oct" },
  { id: "AR-13", name: "Payment due", group: "Money", when: "3 days before, on the day, 7 days after", on: true, lastRun: "Tue 27 Oct" },
  { id: "AR-14", name: "Receipt", group: "Money", when: "A payment comes in", on: true, lastRun: "Mon 26 Oct" },
  { id: "AR-15", name: "Monthly statement", group: "Money", when: "1st of the month, 10:00 am", on: true, lastRun: "Thu 1 Oct" },
  { id: "AR-16", name: "Snags closed", group: "Clients", when: "All client snags are closed", on: true },
  { id: "AR-17", name: "Feedback", group: "Clients", when: "7 days after handover", on: true },
  { id: "AR-18", name: "Defect period ending", group: "Clients", when: "30 days before the end", on: true },
  { id: "AR-19", name: "Morning plan", group: "Staff and site", when: "Each working day, 7:30 am", on: true, runsToday: 9, lastRun: "7:30 am" },
  { id: "AR-20", name: "Daily report missing", group: "Staff and site", when: "7:00 pm on a working day; the PM at 8:30 pm", on: true, lastRun: "Tue 27 Oct" },
  { id: "AR-21", name: "Card overdue", group: "Staff and site", when: "Next morning, 9:00 am", on: true, runsToday: 7, lastRun: "9:00 am" },
  { id: "AR-22", name: "Ready for the next team", group: "Staff and site", when: "A card moves to a hand-off column", on: true, runsToday: 2, lastRun: "9:48 am" },
  { id: "AR-23", name: "RFI answer due", group: "Staff and site", when: "1 day before and on the day", on: true, runsToday: 1, lastRun: "9:00 am" },
  { id: "AR-24", name: "Inspection called", group: "Staff and site", when: "A hold point card is ready", on: true, runsToday: 1, lastRun: "10:20 am" },
  { id: "AR-25", name: "Safety incident", group: "Staff and site", when: "An incident is logged, any hour", on: true, lastRun: "Mon 26 Oct" },
  { id: "AR-26", name: "Papers expiring", group: "Staff and site", when: "30, 15 and 7 days before", on: true, runsToday: 3, lastRun: "8:00 am" },
  { id: "AR-27", name: "Midday break", group: "Staff and site", when: "The Gulf midday break starts and ends", on: true, addOn: "Gulf payroll pack", note: "Waiting for next season" },
  { id: "AR-28", name: "Camera offline", group: "Staff and site", when: "15 minutes offline in site hours", on: true, runsToday: 1, lastRun: "10:07 am" },
  { id: "AR-29", name: "Owner's evening summary", group: "Staff and site", when: "Each day, 8:30 pm", on: true, lastRun: "Wed 28 Oct" },
  { id: "AR-30", name: "Request approved", group: "Procurement", when: "A material request is approved", on: true, lastRun: "Mon 26 Oct" },
  { id: "AR-31", name: "Quote request", group: "Procurement", when: "A request for quotes is made", on: true, runsToday: 6, lastRun: "10:14 am" },
  { id: "AR-32", name: "PO sent", group: "Procurement", when: "A PO is approved", on: true, runsToday: 1, lastRun: "9:15 am" },
  { id: "AR-33", name: "Delivery due", group: "Procurement", when: "9:00 am the day before", on: true, runsToday: 2, lastRun: "9:00 am" },
  { id: "AR-34", name: "Short or rejected delivery", group: "Procurement", when: "A GRN shows a short quantity", on: true, lastRun: "Tue 27 Oct" },
  { id: "AR-35", name: "Low stock for planned work", group: "Procurement", when: "Stock is below the next 7 days' need", on: true, runsToday: 1, lastRun: "8:30 am" },
  { id: "AR-36", name: "Material overuse", group: "Procurement", when: "Monday, 9:00 am", on: true, lastRun: "Mon 26 Oct" },
  { id: "AR-37", name: "Work order issued", group: "Subcontractors", when: "A work order is approved", on: true },
  { id: "AR-38", name: "Bill certified or paid", group: "Subcontractors", when: "A subcontractor bill is certified or paid", on: true, lastRun: "Fri 23 Oct" },
  { id: "AR-39", name: "Subcontractor papers expiring", group: "Subcontractors", when: "30 and 7 days before", on: true, lastRun: "Tue 27 Oct" },
  { id: "AR-40", name: "Retention release due", group: "Subcontractors", when: "The defect period ends", on: false },
  { id: "AR-41", name: "Service due", group: "Equipment", when: "90% of the service interval", on: true, lastRun: "Sat 24 Oct" },
  { id: "AR-42", name: "Vehicle papers expiring", group: "Equipment", when: "30 and 7 days before", on: true, lastRun: "Sun 25 Oct" },
  { id: "AR-43", name: "Hired machine idle", group: "Equipment", when: "No hours 2 days in a row", on: false, note: "Starts tomorrow at 10:00 am" },
  { id: "AR-44", name: "Fuel use high", group: "Equipment", when: "Over 20% above normal", on: true, lastRun: "Mon 26 Oct" },
  { id: "AR-45", name: "Wage slip", group: "Workforce", when: "Wages are approved", on: true, lastRun: "Sat 24 Oct" },
  { id: "AR-46", name: "Worker papers expiring", group: "Workforce", when: "60, 30 and 7 days before", on: true, lastRun: "Mon 26 Oct" },
  { id: "AR-47", name: "Salary file due", group: "Workforce", when: "3 working days before the due date", on: true, addOn: "Gulf payroll pack", lastRun: "Tue 27 Oct" },
  { id: "AR-48", name: "Demand letter", group: "Developers", when: "The engineer certifies a stage", on: false, addOn: "Developer sales" },
  { id: "AR-49", name: "Instalment overdue", group: "Developers", when: "3 and 10 days after the due date", on: false, addOn: "Developer sales" },
  { id: "AR-50", name: "RERA report due", group: "Developers", when: "A quarter ends", on: false, addOn: "Developer sales" },
];

export const RULE_COUNTS = { total: 50, core: 45, addOn: 5, on: 43, off: 7, coreOn: 41 } as const;

/** Runs today by 10:25: 42 (AR-23's reminder about RFI-014, due tomorrow, is change 5) */
export const RUNS_TODAY = {
  total: 42,
  rows: [
    { rule: "AR-19", label: "Morning plan", n: 9, at: "7:30 am" },
    { rule: "AR-21", label: "Overdue cards", n: 7, at: "9:00 am" },
    { rule: "AR-31", label: "Quote requests", n: 6 },
    { rule: "AR-01", label: "New enquiries", n: 3 },
    { rule: "AR-04", label: "Quotation follow-ups", n: 3 },
    { rule: "AR-26", label: "Papers expiring", n: 3 },
    { rule: "AR-03", label: "Site visit reminders", n: 2 },
    { rule: "AR-22", label: "Hand-offs", n: 2 },
    { rule: "AR-33", label: "Deliveries due", n: 2 },
    { rule: "AR-32", label: "PO sent", n: 1 },
    { rule: "AR-35", label: "Low stock", n: 1 },
    { rule: "AR-23", label: "RFI answer due, RFI-014", n: 1, at: "9:00 am" },
    { rule: "AR-24", label: "Inspection called, P-102", n: 1, at: "10:20 am" },
    { rule: "AR-28", label: "Camera offline", n: 1, at: "10:07 am" },
  ],
} as const;

/** This week (Mon 26 to Thu 29, 10:25) */
export const WHATSAPP_WEEK = { sent: 214, delivered: 209, read: 171, replies: 38, failed: 5, payReminders: 5, paidAfter: 1, paidAmount: 500000, paidNote: "P-103, ₹5,00,000 on Mon 26 Oct" } as const;

/** The featured rule, opened in four parts */
export const AR06 = {
  id: "AR-06",
  name: "Weekly progress",
  when: "Every Saturday",
  ifs: ["The project is active", "The PM approved this week's update"],
  send: "WhatsApp to the client: % done, three photos, next week's plan, the portal link",
  at: "5:00 pm Kozhikode time (3:30 pm in Dubai). Never 9:00 pm to 8:00 am in the client's time zone.",
  guards: ["Client agreed to WhatsApp", "Quiet hours", "One a week at most", "Stops on a reply", "Waits for the PM's approval"],
  category: "Utility",
  log: [
    { date: "Sat 3 Oct", sent: true, read: true, reply: false },
    { date: "Sat 10 Oct", sent: true, read: true, reply: false },
    { date: "Sat 17 Oct", sent: true, read: true, reply: true },
    { date: "Sat 24 Oct", sent: true, read: true, reply: false },
  ],
  status: "Waiting for Deepa R. to approve",
  photos: 3,
} as const;

export type Preview = { rule: string; to: string; texts: Partial<Record<Lang, string>>; photos?: number; status?: string };

/** The WhatsApp previews ([portal link] and [pay link] stand for the real links) */
export const PREVIEWS: Record<"AR-06" | "AR-13" | "AR-45" | "AR-34", Preview> = {
  "AR-06": {
    rule: "AR-06",
    to: "Faisal K.",
    photos: 3,
    status: "Waiting for Deepa R.",
    texts: {
      en: "Hello Faisal, here is this week's update on your home at Chevayur. Done: 54%. This week: ground floor plaster finished, first floor plaster started. Next week: first floor plaster, wiring in bedroom 4. Please choose the bedroom floor tile colour by Mon 2 Nov. 3 photos below. Live view and accounts: [portal link]. Sample Builders.",
      ml: "നമസ്കാരം ഫൈസൽ, ചേവായൂരിലെ നിങ്ങളുടെ വീടിന്റെ ഈ ആഴ്ചത്തെ വിവരം. പൂർത്തിയായത്: 54%. ഈ ആഴ്ച: താഴത്തെ നിലയുടെ പ്ലാസ്റ്ററിംഗ് പൂർത്തിയായി, ഒന്നാം നിലയുടെ പ്ലാസ്റ്ററിംഗ് തുടങ്ങി. അടുത്ത ആഴ്ച: ഒന്നാം നിലയുടെ പ്ലാസ്റ്ററിംഗ്, കിടപ്പുമുറി 4 ൽ വയറിംഗ്. നവംബർ 2 തിങ്കളാഴ്ചയ്ക്കകം കിടപ്പുമുറിയുടെ ഫ്ലോർ ടൈൽ നിറം തിരഞ്ഞെടുക്കുക. 3 ഫോട്ടോകൾ താഴെ. ലൈവ് കാഴ്ചയും കണക്കുകളും: [portal link]. Sample Builders.",
    },
  },
  "AR-13": {
    rule: "AR-13",
    to: "Faisal K.",
    texts: { en: "Brickwork stage bill ₹12,27,200 with GST is due Fri 30 Oct. Pay here: [pay link]. Your receipt comes on WhatsApp." },
  },
  "AR-45": {
    rule: "AR-45",
    to: "Rakesh M.",
    texts: {
      hi: "राकेश जी, 19 से 24 अक्टूबर की मज़दूरी: 6 दिन × ₹1,150 = ₹6,900; ओवरटाइम 4 घंटे ₹1,150; अग्रिम कटौती ₹1,000; कुल ₹7,050, आपके बैंक खाते में भेजा गया। Sample Builders",
      en: "Rakesh, your wages for 19 to 24 Oct: 6 days × ₹1,150 = ₹6,900; overtime 4 hours ₹1,150; advance taken back ₹1,000; total ₹7,050, sent to your bank account. Sample Builders",
      // Malayalam is one of the core's three worker languages (plan.md PL2) and 15 of that Saturday's slips went in it (SLIPS_SENT); to be checked by a native speaker, as SLIP_LANGS marks it
      ml: "രാകേഷ്, ഒക്ടോബർ 19 മുതൽ 24 വരെയുള്ള കൂലി: 6 ദിവസം × ₹1,150 = ₹6,900; ഓവർടൈം 4 മണിക്കൂർ ₹1,150; അഡ്വാൻസ് പിടിച്ചത് ₹1,000; ആകെ ₹7,050, നിങ്ങളുടെ ബാങ്ക് അക്കൗണ്ടിലേക്ക് അയച്ചു. Sample Builders",
    },
  },
  "AR-34": {
    rule: "AR-34",
    to: "M-sand supplier",
    photos: 2,
    texts: { en: "GRN-0609, Chevayur villa, 27 Oct: ordered 6.0 m³, received 5.4 m³, short 0.6 m³. Photos attached. Please send the balance or correct the bill." },
  },
};

/* ———————————————— Ask Lintora (add-on) ———————————————— */

export type AskChip = "behind" | "frame" | "collect" | "draft";
export const ASK_CHIPS: readonly { id: AskChip; q: string }[] = [
  { id: "behind", q: "Which projects are behind schedule?" },
  { id: "frame", q: "Why is the villa's frame and slabs package over budget?" },
  { id: "collect", q: "How much is still to collect?" },
  { id: "draft", q: "Draft this week's update for Faisal K." },
];

export type AskAnswer = {
  lead: string;
  rows?: readonly { label: string; value: string; tone?: Tone }[];
  note?: string;
  lookedUp: readonly { label: string; screen: ScreenId }[];
  actions?: readonly string[];
  confirm?: { title: string; done: string };
};

/** Each answer equals the rows elsewhere in this file (the test checks the figures) */
export const ASK_ANSWERS: Record<AskChip, AskAnswer> = {
  behind: {
    lead: "2 of 4 projects are behind schedule.",
    rows: [
      { label: "P-102 Kochi", value: "6 days behind: fewer masons 3 days, sand late 2 days, rain 1 day", tone: "amber" },
      { label: "P-101 villa", value: "4 days behind: rain 2 days, fewer masons 2 days", tone: "amber" },
      { label: "P-103 interiors", value: "On time", tone: "green" },
      { label: "P-104 Dubai", value: "2 days ahead", tone: "green" },
    ],
    lookedUp: [
      { label: "Schedule", screen: "schedule" },
      { label: "4 active projects", screen: "today" },
      { label: "Baseline against forecast", screen: "schedule" },
      { label: "Delay log", screen: "schedule" },
    ],
    actions: ["Open the delay log", "Plan Saturday overtime at Kochi"],
  },
  frame: {
    lead: "Frame and slabs at the villa is ₹72,840 over budget (4.0%).",
    rows: [
      { label: "Steel price", value: "₹33,640" },
      { label: "Props hired 9 extra days", value: "₹21,600" },
      { label: "Concrete pump, not in the budget", value: "₹17,600" },
    ],
    lookedUp: [
      { label: "Project cost", screen: "accounts" },
      { label: "P-101", screen: "accounts" },
      { label: "Frame and slabs", screen: "accounts" },
      { label: "Bills, POs and hire logs", screen: "procurement" },
    ],
    actions: ["Open frame and slabs"],
  },
  collect: {
    lead: "₹63,40,180 is still to collect on 6 bills. 3 are past 30 days, ₹5,74,500 together.",
    rows: [
      { label: "P-097 final account", value: "₹3,40,000 · 42 days", tone: "red" },
      { label: "P-095 final bill", value: "₹1,86,500 · 75 days", tone: "red" },
      { label: "P-089 final bill", value: "₹48,000 · 128 days", tone: "red" },
    ],
    note: "The largest, P-102 RA-07 ₹38,98,600, is due Sat 21 Nov. Retention held ₹12,94,500 is not yet due.",
    lookedUp: [
      { label: "Bills", screen: "accounts" },
      { label: "Balance above zero", screen: "accounts" },
      { label: "By age", screen: "accounts" },
    ],
    actions: ["Send reminders to the 3 past 30 days"],
    confirm: { title: "Send reminders to the 3 past 30 days", done: "Reminders sent to 3 clients." },
  },
  draft: {
    lead: "Here is this week's update for Faisal K., from this week's approved daily reports, with 3 photos.",
    lookedUp: [
      { label: "Daily reports, this week", screen: "site-report" },
      { label: "P-101", screen: "schedule" },
      { label: "Photos shown to the client", screen: "boards" },
    ],
    confirm: { title: "Send to Deepa R. to approve", done: "Sent to Deepa R. for approval." },
  },
};

export const ASK_FOOTER = "Answers come from your own records and only what your role can see. It never approves bills, moves money or messages a client by itself.";

/* ———————————————— tax lines ———————————————— */

export const TAX = {
  gstRate: 0.18,
  gstNote: "Rates as set by your accountant (sample setting: 18%)",
  tdsCompany: 0.02,
  tdsIndividual: 0.01,
  uaeVat: 0.05,
  ewayLimit: 50000,
  gstTds: "None (no government client in the sample)",
} as const;

/* ———————————————— team boards, P-101 (change 3: counts are cards on each board) ———————————————— */

export type BoardId = "civil" | "mep" | "finishing" | "procurement" | "design";
export type BoardCard = { id: string; title: string; who?: string; due?: string; note?: string; photos?: number; flag?: Tone; linkedTo?: string; recurring?: boolean; showToClient?: boolean; blocked?: boolean };
export type BoardColumn = { id: string; label: string; cards: readonly BoardCard[] };

export const BOARDS: readonly { id: BoardId; label: string; n: number }[] = [
  { id: "civil", label: "Civil", n: 14 },
  { id: "mep", label: "MEP", n: 11 },
  { id: "finishing", label: "Finishing", n: 6 },
  { id: "procurement", label: "Procurement", n: 5 },
  { id: "design", label: "Design", n: 3 },
];
export const BOARD_TOTAL = 39;
export const BOARD_VIEWS = ["Kanban", "List", "Calendar", "Gantt"] as const;

export const CIVIL_COLUMNS: readonly BoardColumn[] = [
  {
    id: "todo",
    label: "To do",
    cards: [
      { id: "C-41", title: "FF plaster, bedroom 4 and bath 3", who: "JP", note: "Do not start before conduits", linkedTo: "M-27", flag: "amber" },
      { id: "C-42", title: "FF plaster, bath 2", who: "JP", due: "Tue 3 Nov" },
      { id: "C-43", title: "Staircase plaster", who: "JP", due: "Thu 5 Nov" },
      { id: "C-44", title: "Parapet coping, terrace", who: "JP", due: "Sat 7 Nov" },
      { id: "C-45", title: "Compound wall footing, east", who: "JP", due: "Mon 9 Nov" },
    ],
  },
  {
    id: "doing",
    label: "In progress",
    cards: [
      { id: "C-36", title: "FF internal plaster, bedroom 2", who: "JP", note: "46 of 86 m²" },
      { id: "C-37", title: "Curing: sunshade slab, day 4 of 7", who: "JP", recurring: true },
      { id: "C-38", title: "FF door frames", who: "JP", note: "2 of 6" },
      { id: "C-39", title: "GF external plaster, south face", who: "JP", due: "Sat 31 Oct" },
    ],
  },
  { id: "inspect", label: "Waiting inspection", cards: [{ id: "C-40", title: "Loft slab steel, store room: check before pour Fri 30 Oct", who: "JP", flag: "blue" }] },
  { id: "ready", label: "Ready for next team", cards: [{ id: "C-35", title: "FF bedroom 4 and bath 3: block walls done", who: "JP", photos: 3, note: "Ready for MEP" }] },
  {
    id: "done",
    label: "Done this week",
    cards: [
      { id: "C-32", title: "GF plaster finished", who: "JP", showToClient: true, note: "Approved by Deepa R. Mon 26 Oct", photos: 3 },
      { id: "C-33", title: "Loft slab shuttering, store room", who: "JP" },
      { id: "C-34", title: "Lintels over FF windows", who: "JP" },
    ],
  },
];

export const MEP_COLUMNS: readonly BoardColumn[] = [
  {
    id: "conduits",
    label: "Conduits",
    cards: [
      { id: "M-26", title: "GF conduit chasing, kitchen and utility", who: "AT", note: "38 m today" },
      { id: "M-27", title: "FF conduits, bedroom 4 and bath 3", who: "AT", due: "Mon 2 Nov" },
      { id: "M-28", title: "FF conduits, passage", who: "AT", due: "Wed 4 Nov" },
      { id: "M-29", title: "Terrace conduit for solar provision (CO-01)", who: "AT", due: "Fri 6 Nov" },
    ],
  },
  {
    id: "first",
    label: "First fix",
    cards: [
      { id: "M-22", title: "GF concealed water pipes, kitchen", who: "AT" },
      { id: "M-23", title: "FF bath 1 concealed pipes", who: "AT" },
      { id: "M-24", title: "GF DB box and earth pit", who: "AT" },
    ],
  },
  {
    id: "testing",
    label: "Testing",
    cards: [
      { id: "M-20", title: "GF water lines pressure test", who: "AT", flag: "blue" },
      { id: "M-21", title: "GF drain line slope check", who: "AT" },
    ],
  },
  {
    id: "second",
    label: "Second fix",
    cards: [
      { id: "M-18", title: "Pump room wiring", who: "AT" },
      { id: "M-19", title: "Septic tank inlet and outlet pipes", who: "AT" },
    ],
  },
  { id: "commissioning", label: "Commissioning", cards: [] },
];

/**
 * The other three boards. Their due days sit inside the three weeks the Calendar and Gantt views show (Mon 26 Oct to
 * Sun 15 Nov), so those views are never empty (review, A3); P-22's delivery (Tue 1 Dec) is the one day outside them.
 * D-07's day is the tile colour's "decide by" (VILLA_SCHEDULE.risk). Cards that wait on someone else (F-13, F-15,
 * P-21, P-23) have no due day.
 */
export const OTHER_BOARDS: Record<"finishing" | "procurement" | "design", readonly BoardCard[]> = {
  finishing: [
    { id: "F-11", title: "Kitchen tile layout drawing", who: "RK", due: "Mon 2 Nov" },
    { id: "F-12", title: "Paint shade card to the client", who: "RK", due: "Wed 4 Nov" },
    { id: "F-13", title: "Window grille design", who: "RK" },
    { id: "F-14", title: "Bath 1 wall tile setting out", who: "RK", due: "Fri 6 Nov" },
    { id: "F-15", title: "Staircase railing (CO-03 waiting)", who: "RK", flag: "amber" },
    { id: "F-16", title: "False ceiling layout, living", who: "RK", due: "Tue 10 Nov" },
  ],
  procurement: [
    { id: "P-21", title: "Bedroom floor tiles: waiting for the colour", who: "MK", flag: "amber" },
    { id: "P-22", title: "uPVC windows: PO sent, delivery Tue 1 Dec", who: "MK", due: "Tue 1 Dec" },
    { id: "P-23", title: "Vitrified tiles: PO sent", who: "MK" },
    { id: "P-24", title: "Sanitary fittings: get 3 quotes", who: "MK", due: "Tue 3 Nov" },
    { id: "P-25", title: "Paint: rate contract", who: "MK", due: "Thu 12 Nov" },
  ],
  design: [
    { id: "D-07", title: "Bedroom floor tile colour: waiting for the client since Wed 21 Oct (8 days)", who: "NS", due: "Mon 2 Nov", blocked: true, flag: "red" },
    { id: "D-08", title: "Kitchen elevation, Rev B", who: "NS", due: "Wed 4 Nov" },
    { id: "D-09", title: "Glass stair railing drawing for CO-03", who: "NS", due: "Fri 6 Nov" },
  ],
};

/** "Ready for MEP" moves C-35 to MEP's Conduits column */
export const HANDOFF = { card: "C-35", to: "conduits", after: { civil: 13, mep: 12 }, toast: "Ajmal T. told, with 3 photos", rule: "AR-22", blockedNote: "Conduits are not done yet", showNote: "Waits for PM approval" } as const;

/* ———————————————— the daily site report, P-101 ———————————————— */

export const SITE_REPORT = {
  project: "P-101",
  date: "Thu 29 Oct",
  by: "Jithin P.",
  initials: "JP",
  status: "Report in progress",
  weather: { sky: "Cloudy", tempC: 29, at: "8:00 am", note: "Rain likely after 3 pm" },
  labour: {
    total: 24,
    rows: [
      { label: "Masons", n: 6 },
      { label: "Helpers", n: 11 },
      { label: "Carpenters", n: 2 },
      { label: "Electricians", n: 3 },
      { label: "Plumbers", n: 2 },
    ],
  },
  work: [
    { label: "FF internal plaster, bedroom 2", done: 46, of: 86, unit: "m²" },
    { label: "GF conduit chasing, kitchen and utility", done: 38, unit: "m" },
    { label: "FF door frames", done: 2, of: 6, unit: "frames" },
    { label: "Curing, sunshade slab", done: 4, of: 7, unit: "days" },
  ] as readonly { label: string; done: number; of?: number; unit: string }[],
  materialsIn: [{ item: "Cement", qty: 150, unit: "bags", ref: "GRN-0612, 10:05 am" }],
  materialsUsed: [{ item: "Cement", qty: 38, unit: "bags" }],
  machines: [{ name: "Concrete mixer", hours: 2.0 }],
  hindrances: { today: "None today", yesterday: "Rain 2:30 to 4:10 pm stopped outside plaster" },
  visitors: [{ who: "Hamza K. (client's father)", at: "9:40 am" }],
  photos: { total: 12, waiting: 7, stamp: "JP" },
  sendAfter: "5:00 pm",
  syncedAt: "10:26 am",
} as const;

export type ReportLabels = { weather: string; labour: string; work: string; materials: string; machines: string; hindrances: string; visitors: string; photos: string; send: string; addPhoto: string; offline: string };

/** The site report's words (Malayalam and Hindi to be checked by a native speaker) */
export const REPORT_LABELS: Record<"en" | "ml" | "hi", ReportLabels> = {
  en: { weather: "Weather", labour: "Labour", work: "Work done", materials: "Materials", machines: "Machines", hindrances: "Hindrances", visitors: "Visitors", photos: "Photos", send: "Send for approval", addPhoto: "Add photo", offline: "Offline: 7 photos waiting. They will send when the network is back." },
  ml: { weather: "കാലാവസ്ഥ", labour: "തൊഴിലാളികൾ", work: "ചെയ്ത ജോലി", materials: "സാധനങ്ങൾ", machines: "യന്ത്രങ്ങൾ", hindrances: "തടസ്സങ്ങൾ", visitors: "സന്ദർശകർ", photos: "ഫോട്ടോകൾ", send: "അംഗീകാരത്തിന് അയയ്ക്കുക", addPhoto: "ഫോട്ടോ ചേർക്കുക", offline: "ഓഫ്‌ലൈൻ: 7 ഫോട്ടോകൾ കാത്തിരിക്കുന്നു. നെറ്റ്‌വർക്ക് വന്നാൽ അയയ്ക്കും." },
  hi: { weather: "मौसम", labour: "मज़दूर", work: "किया गया काम", materials: "सामग्री", machines: "मशीनें", hindrances: "रुकावटें", visitors: "आगंतुक", photos: "फ़ोटो", send: "मंज़ूरी के लिए भेजें", addPhoto: "फ़ोटो जोड़ें", offline: "ऑफ़लाइन: 7 फ़ोटो रुकी हैं। नेटवर्क आने पर भेज दी जाएँगी।" },
};

/* ———————————————— the client portal (Faisal K., in Dubai) ———————————————— */

export const PORTAL = {
  client: "Faisal K.",
  project: "P-101",
  title: "Your home at Chevayur",
  times: { local: "8:55 am your time", site: "10:25 am at the site" },
  done: 54,
  now: "Plastering and wiring",
  next: { what: "Plastering complete", date: "Wed 18 Nov" },
  late: { days: 4, why: "Rain 2 days, fewer masons 2 days.", plan: "We plan to catch up by flooring." },
  task: { text: "Choose your bedroom floor tile colour", by: "Mon 2 Nov" },
  timeline: [
    { date: "Mon 26 Oct", what: "Ground floor plaster finished", photos: 3 },
    { date: "Mon 19 Oct", what: "All brickwork done", photos: 0 },
    { date: "Sat 10 Oct", what: "Wiring pipes started on the ground floor", photos: 0 },
    { date: "Sat 1 Aug", what: "First floor roof slab cast", photos: 0 },
  ],
  live: { cameras: ["CAM-2", "CAM-3"], watchingAs: "You are watching as Faisal K.", hours: "8 am to 6 pm site time", audio: "Audio off" },
  money: {
    contract: 10400000,
    changes: 310000,
    total: 10710000,
    billed: 6032000,
    paid: 4992000,
    due: 1227200,
    dueBy: "Fri 30 Oct",
    workDone: 5816000,
    paidAed: 192000,
  },
  approval: { id: "CO-03", title: "Glass stair railing", amount: 148000, days: 4, totalAfter: 10858000, otp: 6, otpSentTo: "+971 50 ••• ••427", after: "You approved CO-03" },
  documents: [
    { name: "Agreement", kind: "PDF" },
    { name: "Building permit", kind: "PDF" },
    { name: "Released drawings (current)", kind: "PDF" },
    { name: "Receipt: Advance", kind: "PDF" },
    { name: "Receipt: Foundation and plinth", kind: "PDF" },
    { name: "Receipt: Ground floor roof slab", kind: "PDF" },
    { name: "Receipt: First floor roof slab", kind: "PDF" },
  ],
} as const;

export type PortalLabels = { home: string; live: string; money: string; approvals: string; documents: string; pay: string; approve: string; ask: string; whereMoney: string };

/** The portal's words (Malayalam to be checked by a native speaker) */
export const PORTAL_LABELS: Record<"en" | "ml", PortalLabels> = {
  en: { home: "Home", live: "Live", money: "Money", approvals: "Approvals", documents: "Documents", pay: "Pay", approve: "Approve", ask: "Ask a question", whereMoney: "Where your money went" },
  ml: { home: "ഹോം", live: "ലൈവ്", money: "പണം", approvals: "അംഗീകാരങ്ങൾ", documents: "രേഖകൾ", pay: "അടയ്ക്കുക", approve: "അംഗീകരിക്കുക", ask: "ഒരു ചോദ്യം ചോദിക്കുക", whereMoney: "നിങ്ങളുടെ പണം എവിടെ പോയി" },
};

/* ———————————————— site group (screens-site.tsx): the report's photos and the quality screen's extras ———————————————— */

export type SitePhotoKind = "plaster" | "conduit" | "frame" | "cement" | "curing" | "mixer";

/**
 * The 12 photos on today's P-101 report (5 sent before the network dropped at 10:13 am, 7 waiting); each stamped with
 * time, GPS and JP. The slip photo of GRN-0612 (10:05 am) is among the sent ones: procurement shows that delivery as
 * synced at 10:12 am (GRNS[0]), so the network went a minute after it (review, B-14).
 */
export const SITE_PHOTOS: readonly { id: string; at: string; what: string; kind: SitePhotoKind; sent: boolean }[] = [
  { id: "PH-01", at: "8:06 am", what: "Sunshade curing, day 4", kind: "curing", sent: true },
  { id: "PH-02", at: "8:31 am", what: "Plaster, bedroom 2, north wall", kind: "plaster", sent: true },
  { id: "PH-03", at: "9:02 am", what: "Conduit chasing, kitchen", kind: "conduit", sent: true },
  { id: "PH-04", at: "9:18 am", what: "Door frame, bedroom 3", kind: "frame", sent: true },
  { id: "PH-05", at: "10:05 am", what: "Cement in, GRN-0612", kind: "cement", sent: true },
  { id: "PH-06", at: "10:14 am", what: "Cement bags counted", kind: "cement", sent: false },
  { id: "PH-07", at: "10:16 am", what: "Cement stacked in the store", kind: "cement", sent: false },
  { id: "PH-08", at: "10:17 am", what: "Plaster, bedroom 2, east wall", kind: "plaster", sent: false },
  { id: "PH-09", at: "10:19 am", what: "Conduit chasing, utility", kind: "conduit", sent: false },
  { id: "PH-10", at: "10:21 am", what: "Door frame, bedroom 4", kind: "frame", sent: false },
  { id: "PH-11", at: "10:23 am", what: "Mixer at the plaster mix", kind: "mixer", sent: false },
  { id: "PH-12", at: "10:24 am", what: "Plaster, bedroom 2, west wall", kind: "plaster", sent: false },
];

/** When the site tablet lost the network today: a minute after GRN-0612 synced (GRNS[0].synced) */
export const SITE_NETWORK = { lostAt: "10:13 am", savedOn: "Saved on this tablet" } as const;

/* ———————————————— supply screens (procurement, subcontractors): small additions ———————————————— */

/**
 * RA-05's measurement edit on the subcontractors screen (screens.md §3.9): the engineer's re-check of "This bill"
 * block work (64.8 to 60.0 m³), reached with the stepper in steps of 1.2 m³. rasheedBill works out the rest.
 */
export const RA05_EDIT = { blockTo: 60.0, step: 1.2 } as const;

/* ———————————————— client group (screens-client.tsx): the cameras' privacy lines ———————————————— */

/**
 * The privacy panel's lines that CAMERA_PRIVACY does not hold (features.md §7.4), and which site's live view is in
 * the core: live view at one site (P-101) is in the core; each further site (P-102, P-104) is an add-on (plan.md).
 */
export const CAMERA_RULES = {
  notice: "Notice boards at every gate say cameras are in use, in English, Malayalam and Hindi",
  ownProject: "A client sees only their own project's cameras",
  keep: "Snapshots and time-lapse are kept for the project and its defect period, then deleted",
  coreSite: "P-101",
} as const;

/* ———————————————— projects group (screens-projects.tsx): the hand-off card's photos ———————————————— */

/** C-35's three photos (FF bedroom 4 and bath 3, block walls done), taken today and stamped with time, GPS and JP */
export const HANDOFF_PHOTOS = {
  stamp: "JP",
  gps: "GPS inside site",
  photos: [
    { id: "PH-21", at: "9:26 am", what: "Bedroom 4, east wall" },
    { id: "PH-22", at: "9:28 am", what: "Bedroom 4, window side" },
    { id: "PH-23", at: "9:31 am", what: "Bath 3, door side" },
  ],
} as const;

/** P-103's snag walk, when the open snags' photos were taken (the plan's pins come from it) */
export const SNAG_WALK = { date: "Wed 21 Oct", by: "Nimisha J.", initials: "NJ" } as const;

/* ———————————————— sales group (screens-sales.tsx): Sameer T.'s budget as numbers ———————————————— */

/** SAMEER.budget ("₹70 to 80 lakh") as numbers, so the quick estimate can say inside, under or over his budget */
export const SAMEER_BUDGET = { min: 7000000, max: 8000000 } as const;

/* ———————————————— supply group (screens-supply.tsx): the requests list, a redrafted PO, the bill's photos ———————————————— */

/**
 * The procurement screen's list of material requests (ours, behind POS and the procurement board's cards): MR-0418 is
 * §2.11's; the three P-101 orders are POS's; sanitary fittings (quotes) and the bedroom floor tiles (on hold for the
 * colour) are the board's P-24 and P-21. `po` links a request to its PO in POS.
 */
export const SUPPLY_REQUESTS = [
  { id: "MR-0418", project: "P-102", what: "TMT steel Fe 500D, 12.6 t", by: "Fasil A.", date: "Mon 26 Oct", state: "open", status: "PO waiting", tone: "amber" as Tone, po: "PO-2026-1187" },
  { id: "MR-0417", project: "P-101", what: "Sanitary fittings", by: "Jithin P.", date: "Mon 26 Oct", state: "open", status: "Getting 3 quotes", tone: "blue" as Tone },
  { id: "MR-0415", project: "P-101", what: "Bedroom floor tiles", by: "Jithin P.", date: "Sat 24 Oct", state: "open", status: "On hold: tile colour", tone: "orange" as Tone },
  { id: "MR-0409", project: "P-101", what: "Vitrified tiles 1200 × 1200", by: "Jithin P.", date: "Thu 22 Oct", state: "ordered", status: "PO sent", tone: "blue" as Tone, po: "PO-2026-1179" },
  { id: "MR-0406", project: "P-101", what: "uPVC windows", by: "Jithin P.", date: "Tue 20 Oct", state: "ordered", status: "PO sent", tone: "blue" as Tone, po: "PO-2026-1172" },
  { id: "MR-0404", project: "P-101", what: "Cement, 150 bags", by: "Jithin P.", date: "Mon 19 Oct", state: "received", status: "Received today", tone: "green" as Tone, po: "PO-2026-1166" },
] as const;

/** When the purchase officer picks another supplier for MR-0418, PO-2026-1187 (Supplier C) is redrafted as the next PO */
export const PO_REDRAFT = { id: "PO-2026-1188", replaces: "PO-2026-1187" } as const;

/** RA-05's measurement photos and the back-charge's 2 photos, by Fasil A. (P-102's engineer), stamped with time, GPS and FA */
export const RA05_PHOTOS = {
  by: "FA",
  gps: "GPS inside site",
  block: { at: "Tue 27 Oct, 4:40 pm", what: "Block work, 4th floor" },
  plaster: { at: "Tue 27 Oct, 4:55 pm", what: "Plaster, 3rd floor" },
  backCharge: { at: "Sat 24 Oct, 5:10 pm", what: "Debris at the 3rd floor stair" },
} as const;

/* ———————————————— resources group (screens-resources.tsx): each machine's hours in October ———————————————— */

/**
 * Hours each machine has worked in October so far (1 Oct to today, from the daily logs), for an open machine on the
 * equipment screen. The backhoe's are BACKHOE.october; the pump's equal the hours logged against its hire bill; the
 * crane worked its one day; the scissor lift is hired by the day at P-104.
 */
export const MACHINE_OCTOBER_HOURS: Readonly<Record<string, number>> = {
  "EQ-02": 96.5,
  "EQ-03": 44,
  "EQ-04": 131,
  "EQ-05": 186,
  "EQ-06": 21,
  "EQ-07": 103.5,
  "EQ-08": 58,
  "EQ-09": 84,
  "EQ-10": 12,
  "EQ-11": 57,
  "EQ-12": 41.5,
  "EQ-13": 8,
  "EQ-14": 154.5,
};

/* ———————————————— owner group (screens-owner.tsx): Today's Dubai crew card and Ask Lintora's draft photos ———————————————— */

/** Today's Dubai crew card lists the visas that end within this many days (DUBAI_WORKFORCE.visas all do) */
export const VISA_WINDOW_DAYS = 60;

/**
 * The photos Ask Lintora picked for this week's AR-06 draft (PREVIEWS["AR-06"].photos): from Mon 26 Oct's approved
 * report, the day the ground floor plaster finished (PORTAL.timeline), each stamped with time, GPS and JP (rule 8)
 */
export const DRAFT_PHOTOS = {
  date: "Mon 26 Oct",
  stamp: "JP",
  gps: "GPS inside site",
  photos: [
    { at: "3:48 pm", what: "Living room, plaster finished" },
    { at: "3:55 pm", what: "Stair wall, plaster finished" },
    { at: "4:06 pm", what: "Kitchen, plaster finished" },
  ],
} as const;

/* ———————————————— finance group (screens-finance.tsx): the bill's bank lines, the WhatsApp week, quiet hours ———————————————— */

/** The bank lines printed on every bill beside the UPI code (a made-up bank, the account masked; not payable) */
export const BILL_BANK = { bank: "Sample Bank, Eranhipalam", account: "•••• •••• 4821", ifsc: "SMPL0000421" } as const;

/** The automations screen's week strip: WHATSAPP_WEEK counts from this Monday to now */
export const WHATSAPP_WEEK_FROM = "Mon 26 Oct";

/** Quiet hours for every message to someone outside the company, in their own time zone (features.md §6.1, AU-07) */
export const QUIET_HOURS = { from: "9:00 pm", to: "8:00 am" } as const;

/** The two photos on GRN-0609 that AR-34 sent to the M-sand supplier, stamped with time, GPS and JP (rule 8) */
export const SHORT_DELIVERY_PHOTOS = { date: "Tue 27 Oct", stamp: "JP", photos: [{ at: "3:09 pm" }, { at: "3:11 pm" }] } as const;

/* ———————————————— site group (screens-site.tsx): the report's other words, the RFI draft, the snag photos ———————————————— */

/**
 * The rest of the site report's words, so the language chips switch every label on the screen, not only the card
 * titles in REPORT_LABELS. What people typed (the work items, names, the weather, the materials) stays as typed.
 * Malayalam and Hindi wait for a native speaker's check, as REPORT_LABELS does. The screen fills {n}, {of}, {at} and {who}.
 */
export type ReportWords = {
  offline: string;
  online: string;
  offlineNone: string;
  noNetwork: string;
  waitHere: string;
  sending: string;
  allSent: string;
  backOnline: string;
  ofPhotos: string;
  onSite: string;
  fromAttendance: string;
  changed: string;
  ownWorkers: string;
  gangOf: string;
  gangs: Record<string, string>;
  units: Record<string, string>;
  workSub: string;
  pctDone: string;
  today: string;
  dayOf: string;
  daysLeft: string;
  typed: string;
  inToday: string;
  usedToday: string;
  hours: string;
  fromLog: string;
  yesterday: string;
  photosSub: string;
  waiting: string;
  sent: string;
  allPhotosSent: string;
  more: string;
  after: string;
  saved: string;
  sentAt: string;
  approves: string;
  bright: string;
};

export const REPORT_WORDS: Record<"en" | "ml" | "hi", ReportWords> = {
  en: {
    offline: "Offline",
    online: "Online",
    offlineNone: "Offline. Everything is saved on this tablet.",
    noNetwork: "No network since {at}. Saved on this tablet, nothing to type again.",
    waitHere: "Photos and changes wait here and send when the network is back.",
    sending: "Sending {n} photos and the report",
    allSent: "All sent {at}",
    backOnline: "Back online. The office sees this report as you fill it.",
    ofPhotos: "{n} of {of} photos",
    onSite: "on site",
    fromAttendance: "From attendance, {at}",
    changed: "Attendance said {n}. The PM sees both.",
    ownWorkers: "Own workers",
    gangOf: "{who}'s gang",
    gangs: { Masons: "Masons", Helpers: "Helpers", Carpenters: "Carpenters", Electricians: "Electricians", Plumbers: "Plumbers" },
    units: { frames: "frames" },
    workSub: "{n} items today · tap − or + to change",
    pctDone: "{n}% done",
    today: "{n} today",
    dayOf: "Day {n} of {of}",
    daysLeft: "days left",
    typed: "Typed {at}",
    inToday: "{n} in",
    usedToday: "{n} used today",
    hours: "{n} hours",
    fromLog: "From the machine log",
    yesterday: "Yesterday: {what}",
    photosSub: "Time, GPS and {who} on each",
    waiting: "{n} waiting",
    sent: "{n} sent",
    allPhotosSent: "All {n} sent",
    more: "more",
    after: "after {at}",
    saved: "Saved on this tablet, {at}",
    sentAt: "Sent {at}",
    approves: "{who} approves it, then the client sees it",
    bright: "Bright light",
  },
  ml: {
    offline: "ഓഫ്‌ലൈൻ",
    online: "ഓൺലൈൻ",
    offlineNone: "ഓഫ്‌ലൈൻ. എല്ലാം ഈ ടാബ്‌ലെറ്റിൽ സൂക്ഷിച്ചിട്ടുണ്ട്.",
    noNetwork: "{at} മുതൽ നെറ്റ്‌വർക്ക് ഇല്ല. ഈ ടാബ്‌ലെറ്റിൽ സൂക്ഷിച്ചിട്ടുണ്ട്, ഒന്നും വീണ്ടും ടൈപ്പ് ചെയ്യേണ്ട.",
    waitHere: "ഫോട്ടോകളും മാറ്റങ്ങളും ഇവിടെയുണ്ട്. നെറ്റ്‌വർക്ക് വന്നാൽ അയയ്ക്കും.",
    sending: "{n} ഫോട്ടോകളും റിപ്പോർട്ടും അയയ്ക്കുന്നു",
    allSent: "എല്ലാം അയച്ചു, {at}",
    backOnline: "വീണ്ടും ഓൺലൈൻ. നിങ്ങൾ പൂരിപ്പിക്കുമ്പോൾ തന്നെ ഓഫീസ് ഈ റിപ്പോർട്ട് കാണും.",
    ofPhotos: "{of} ഫോട്ടോകളിൽ {n}",
    onSite: "സൈറ്റിൽ",
    fromAttendance: "ഹാജരിൽ നിന്ന്, {at}",
    changed: "ഹാജരിൽ {n}. PM രണ്ടും കാണും.",
    ownWorkers: "സ്വന്തം തൊഴിലാളികൾ",
    gangOf: "{who}യുടെ സംഘം",
    gangs: { Masons: "കൽപ്പണിക്കാർ", Helpers: "സഹായികൾ", Carpenters: "ആശാരിമാർ", Electricians: "ഇലക്ട്രീഷ്യൻമാർ", Plumbers: "പ്ലംബർമാർ" },
    units: { frames: "ഫ്രെയിം" },
    workSub: "ഇന്ന് {n} ജോലികൾ · മാറ്റാൻ − അല്ലെങ്കിൽ + തൊടുക",
    pctDone: "{n}% പൂർത്തിയായി",
    today: "ഇന്ന് {n}",
    dayOf: "ദിവസം {n} / {of}",
    daysLeft: "ദിവസം ബാക്കി",
    typed: "{at}ന് രേഖപ്പെടുത്തി",
    inToday: "{n} വന്നു",
    usedToday: "ഇന്ന് {n} ഉപയോഗിച്ചു",
    hours: "{n} മണിക്കൂർ",
    fromLog: "മെഷീൻ ലോഗിൽ നിന്ന്",
    yesterday: "ഇന്നലെ: {what}",
    photosSub: "ഓരോന്നിലും സമയം, GPS, {who}",
    waiting: "{n} കാത്തിരിക്കുന്നു",
    sent: "{n} അയച്ചു",
    allPhotosSent: "{n} എണ്ണവും അയച്ചു",
    more: "കൂടി",
    after: "{at}ന് ശേഷം",
    saved: "ഈ ടാബ്‌ലെറ്റിൽ സൂക്ഷിച്ചു, {at}",
    sentAt: "അയച്ചു, {at}",
    approves: "{who} അംഗീകരിച്ചാൽ ക്ലയന്റ് കാണും",
    bright: "വെയിൽ മോഡ്",
  },
  hi: {
    offline: "ऑफ़लाइन",
    online: "ऑनलाइन",
    offlineNone: "ऑफ़लाइन। सब कुछ इस टैबलेट पर सेव है।",
    noNetwork: "{at} से नेटवर्क नहीं है। इस टैबलेट पर सेव है, कुछ भी दोबारा नहीं लिखना।",
    waitHere: "फ़ोटो और बदलाव यहीं रुके हैं। नेटवर्क आने पर भेज दिए जाएँगे।",
    sending: "{n} फ़ोटो और रिपोर्ट भेजी जा रही है",
    allSent: "सब भेज दिया, {at}",
    backOnline: "फिर से ऑनलाइन। आप जैसे भरेंगे, ऑफ़िस यह रिपोर्ट देखेगा।",
    ofPhotos: "{of} में से {n} फ़ोटो",
    onSite: "साइट पर",
    fromAttendance: "हाज़िरी से, {at}",
    changed: "हाज़िरी में {n}। PM दोनों देखेंगे।",
    ownWorkers: "अपने मज़दूर",
    gangOf: "{who} की टोली",
    gangs: { Masons: "राजमिस्त्री", Helpers: "हेल्पर", Carpenters: "बढ़ई", Electricians: "इलेक्ट्रीशियन", Plumbers: "प्लंबर" },
    units: { frames: "फ़्रेम" },
    workSub: "आज {n} काम · बदलने के लिए − या + दबाएँ",
    pctDone: "{n}% पूरा",
    today: "आज {n}",
    dayOf: "दिन {n} / {of}",
    daysLeft: "दिन बाकी",
    typed: "{at} पर लिखा",
    inToday: "{n} आए",
    usedToday: "आज {n} लगे",
    hours: "{n} घंटे",
    fromLog: "मशीन लॉग से",
    yesterday: "कल: {what}",
    photosSub: "हर फ़ोटो पर समय, GPS और {who}",
    waiting: "{n} रुकी हैं",
    sent: "{n} भेजी गईं",
    allPhotosSent: "सभी {n} भेजी गईं",
    more: "और",
    after: "{at} के बाद",
    saved: "इस टैबलेट पर सेव, {at}",
    sentAt: "भेजा गया, {at}",
    approves: "{who} की मंज़ूरी के बाद क्लाइंट देखेंगे",
    bright: "धूप मोड",
  },
};

/** "Turn into RFI" on an open check of IN-0331: the draft asks this after the check's note */
export const RFI_DRAFT = { ask: "Can we fix it on site before the pour?" } as const;

/**
 * The snag photos' stamps (rule 8: time, GPS, initials): each snag's photo on the walk of Wed 21 Oct (SNAG_WALK,
 * room by room from 3:05 pm) and, for the 9 closed, the photo of the fix on the day it was done (SNAGS[].due)
 */
export const SNAG_PHOTOS: Record<string, { walk: string; fixed?: string }> = {
  "SN-14": { walk: "3:05 pm", fixed: "11:20 am" },
  "SN-01": { walk: "3:08 pm" },
  "SN-07": { walk: "3:10 pm", fixed: "4:45 pm" },
  "SN-13": { walk: "3:14 pm", fixed: "10:05 am" },
  "SN-03": { walk: "3:17 pm" },
  "SN-09": { walk: "3:19 pm", fixed: "2:30 pm" },
  "SN-02": { walk: "3:23 pm" },
  "SN-12": { walk: "3:25 pm", fixed: "12:10 pm" },
  "SN-10": { walk: "3:28 pm", fixed: "9:40 am" },
  "SN-08": { walk: "3:32 pm", fixed: "3:15 pm" },
  "SN-04": { walk: "3:35 pm" },
  "SN-11": { walk: "3:37 pm", fixed: "11:50 am" },
  "SN-05": { walk: "3:41 pm" },
  "SN-06": { walk: "3:43 pm", fixed: "10:35 am" },
};

/** NM-0019's photos by the safety officer: before at SAFETY.nearMiss.when, after once the toe boards and netting were fitted */
export const NEAR_MISS_PHOTOS = { after: "4:20 pm", by: "SO" } as const;

/* ———————————————— supply group (screens-supply.tsx): GRN-0609's photos ———————————————— */

/**
 * GRN-0609's two photos of the short M-sand load (the ones AR-34 sent the supplier), by Jithin P. at P-101. Their
 * times and stamp are SHORT_DELIVERY_PHOTOS' own, so procurement and the Automations preview can never print two sets
 * of times for the same two photos (review, B-15: this constant said 3:06 and 3:08 pm).
 */
export const GRN0609_PHOTOS = {
  by: SHORT_DELIVERY_PHOTOS.stamp,
  photos: [
    { at: SHORT_DELIVERY_PHOTOS.photos[0].at, what: "The load" },
    { at: SHORT_DELIVERY_PHOTOS.photos[1].at, what: "The heap" },
  ],
} as const;
