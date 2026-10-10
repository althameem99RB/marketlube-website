/**
 * SafarDesk sample data. All of it is made up for the proposal's sample
 * screens and tour: students have no names (an ID and a fictional address in
 * Kuwait's area, block and street form), staff are a role and an ID, money is
 * in Kuwaiti dinars with three decimals, and the school week runs Sunday to
 * Thursday. "Today" is Thursday 8 October 2026.
 *
 * Figures that sit side by side on a screen add up: fees billed = collected
 * + due, the weekly chart sums to October's collected total, attendance and
 * fleet counts add to 700 students and 60 vehicles, payroll net = basic +
 * allowances - deductions, and outstanding by age sums to all dues.
 */

export const TODAY = {
  long: "Thursday, 8 October 2026",
  short: "Thu, 8 Oct 2026",
  month: "October 2026",
  clock: "7:05",
};

export const PRODUCT = "SafarDesk";

/* ———————————————— People and logins (role + ID, never a name) ———————————————— */

export type RoleKey = "admin" | "accounts" | "transport" | "driver" | "student";

export const USERS: Record<RoleKey, { id: string; role: string; initials: string; tint: Tint }> = {
  admin: { id: "OFF-001", role: "Owner, admin", initials: "AD", tint: "lavender" },
  accounts: { id: "OFF-003", role: "Accounts", initials: "AC", tint: "mint" },
  transport: { id: "OFF-002", role: "Transport manager", initials: "TM", tint: "sky" },
  driver: { id: "DRV-012", role: "Driver", initials: "DR", tint: "butter" },
  student: { id: "STU-24017", role: "Student", initials: "ST", tint: "peach" },
};

export type Tint = "sky" | "mint" | "peach" | "lavender" | "butter" | "rose" | "grey";

/* ———————————————— Dashboard ———————————————— */

/** 50 buses run a route (one driver each: payroll's 50 drivers), 3 are in the workshop, 7 stand by */
export const FLEET = { total: 60, onRoute: 50, workshop: 3, standby: 7 };
export const STUDENTS_TOTAL = 700;

export const ATTENDANCE_TODAY = { present: 662, absent: 26, leave: 12 }; // = 700

export const FEES_OCT = {
  billed: 22000,
  collected: 16480,
  due: 5520, // billed - collected
  studentsPaid: 516,
  studentsDue: 184, // 516 + 184 = 700
  olderDues: 1020, // September and earlier, not yet paid
};

export const FUEL_OCT = { kwd: 1268.4, litres: 11030 };

/** Fees collected by week (weeks start on Sunday). 27 Sep + 4 Oct = October's 16,480 */
export const FEES_BY_WEEK: { label: string; value: number }[] = [
  { label: "16 Aug", value: 820 },
  { label: "23 Aug", value: 1450 },
  { label: "30 Aug", value: 7960 },
  { label: "6 Sep", value: 8340 },
  { label: "13 Sep", value: 2410 },
  { label: "20 Sep", value: 1280 },
  { label: "27 Sep", value: 4980 },
  { label: "4 Oct", value: 11500 },
];

/** Sparklines on the KPI cards */
export const SPARK = {
  students: [652, 661, 670, 684, 688, 700],
  onRoute: [51, 52, 50, 51, 49, 50],
  workshop: [2, 1, 3, 2, 4, 3],
  fuel: [226, 214, 231, 219, 224, 211],
};

export type Alert = { tint: Tint; icon: "wrench" | "id" | "shield" | "wallet"; title: string; note: string };

export const ALERTS: Alert[] = [
  { tint: "rose", icon: "wrench", title: "Bus 14: service overdue", note: "Due on 28 Sep, now 10 days late" },
  { tint: "butter", icon: "wrench", title: "Bus 09: service due", note: "Book it before 21 Oct" },
  { tint: "lavender", icon: "id", title: "DRV-025: licence renewal", note: "Driving licence ends on 19 Oct" },
  { tint: "sky", icon: "shield", title: "Bus 21: insurance renewal", note: "Policy ends on 2 Nov" },
];

/** One trip per bus on route, morning and afternoon */
export const TRIPS_TODAY = {
  morning: { done: 50, total: 50, onTime: 48 },
  afternoon: { starts: "1:30 pm", total: 50 },
};

/* ———————————————— Students ———————————————— */

export type FeeState = "paid" | "due";

export type Student = {
  id: string;
  block: string;
  street: string;
  area: string;
  route: string;
  bus: string;
  pickup: string;
  drop: string;
  present: number; // school days present this month (of 6)
  fee: FeeState;
  monthly: number;
};

/** Search for "Salmiya": 8 of the 46 students who live there */
export const SALMIYA: Student[] = [
  { id: "STU-24017", block: "4", street: "12", area: "Salmiya", route: "R-04", bus: "Bus 07", pickup: "6:20 am", drop: "2:05 pm", present: 5, fee: "due", monthly: 30 },
  { id: "STU-24033", block: "4", street: "18", area: "Salmiya", route: "R-04", bus: "Bus 07", pickup: "6:22 am", drop: "2:07 pm", present: 6, fee: "paid", monthly: 30 },
  { id: "STU-24051", block: "10", street: "3", area: "Salmiya", route: "R-04", bus: "Bus 07", pickup: "6:28 am", drop: "2:12 pm", present: 5, fee: "paid", monthly: 30 },
  { id: "STU-24068", block: "12", street: "7", area: "Salmiya", route: "R-05", bus: "Bus 11", pickup: "6:15 am", drop: "2:00 pm", present: 6, fee: "paid", monthly: 30 },
  { id: "STU-24102", block: "2", street: "21", area: "Salmiya", route: "R-05", bus: "Bus 11", pickup: "6:24 am", drop: "2:10 pm", present: 4, fee: "due", monthly: 30 },
  { id: "STU-25004", block: "6", street: "15", area: "Salmiya", route: "R-04", bus: "Bus 07", pickup: "6:31 am", drop: "2:15 pm", present: 6, fee: "paid", monthly: 30 },
  { id: "STU-25019", block: "9", street: "4", area: "Salmiya", route: "R-05", bus: "Bus 11", pickup: "6:35 am", drop: "2:18 pm", present: 6, fee: "paid", monthly: 30 },
  { id: "STU-25026", block: "11", street: "9", area: "Salmiya", route: "R-05", bus: "Bus 11", pickup: "6:38 am", drop: "2:20 pm", present: 5, fee: "due", monthly: 30 },
];
export const SALMIYA_TOTAL = 46;

export const ROUTE_NAMES: Record<string, string> = {
  "R-04": "Salmiya North",
  "R-05": "Salmiya South",
  "R-09": "Jabriya",
  "R-12": "Mishref and Bayan",
  "R-15": "Rumaithiya",
  "R-18": "Salwa",
  "R-22": "Mangaf and Fintas",
  "R-27": "Hawally",
};

/** The student followed through the tour */
export const RECORD = {
  ...SALMIYA[0],
  routeName: ROUTE_NAMES["R-04"],
  driver: "DRV-012",
  attendant: "ATT-008",
  joined: "Sep 2024",
  /** School days in October 2026 (Sunday to Thursday). p present, a absent, f still to come */
  calendar: [
    // week of 27 Sep: only Thu 1 Oct is in October
    [null, null, null, null, { d: 1, s: "p" }],
    [{ d: 4, s: "p" }, { d: 5, s: "a" }, { d: 6, s: "p" }, { d: 7, s: "p" }, { d: 8, s: "p" }],
    [{ d: 11, s: "f" }, { d: 12, s: "f" }, { d: 13, s: "f" }, { d: 14, s: "f" }, { d: 15, s: "f" }],
    [{ d: 18, s: "f" }, { d: 19, s: "f" }, { d: 20, s: "f" }, { d: 21, s: "f" }, { d: 22, s: "f" }],
    [{ d: 25, s: "f" }, { d: 26, s: "f" }, { d: 27, s: "f" }, { d: 28, s: "f" }, { d: 29, s: "f" }],
  ] as ({ d: number; s: "p" | "a" | "f" } | null)[][],
  months: [
    { month: "August 2026", state: "paid", note: "Paid 27 Aug, cash" },
    { month: "September 2026", state: "paid", note: "Paid 3 Sep, bank transfer" },
    { month: "October 2026", state: "due", note: "Due by 10 Oct" },
    { month: "November 2026", state: "later", note: "From 1 Nov" },
  ] as { month: string; state: "paid" | "due" | "later"; note: string }[],
};

/* ———————————————— Driver's day (Bus 07, route R-04, morning pickup) ———————————————— */

export type StopState = "wait" | "in" | "absent";

export const DRIVER_DAY = {
  driver: "DRV-012",
  attendant: "ATT-008",
  bus: "Bus 07",
  route: "R-04",
  routeName: ROUTE_NAMES["R-04"],
  trip: "Morning pickup",
  started: "6:05 am",
  odometerStart: 48215,
  fuel: { litres: 45, kwd: 5.175 },
  stops: [
    { time: "6:20", place: "Block 4, Street 12", students: ["STU-24017"] },
    { time: "6:22", place: "Block 4, Street 18", students: ["STU-24033", "STU-24034"] },
    { time: "6:25", place: "Block 5, Street 2", students: ["STU-24040"] },
    { time: "6:28", place: "Block 10, Street 3", students: ["STU-24051"] },
    { time: "6:31", place: "Block 6, Street 15", students: ["STU-25004", "STU-25005"] },
    { time: "6:34", place: "Block 7, Street 20", students: ["STU-24077"] },
    { time: "6:37", place: "Block 8, Street 11", students: ["STU-24081", "STU-24082"] },
  ],
};

/**
 * The resting state of the sample: stops 1 and 2 done (STU-24034 absent), stop 3 next, so the chips still to tap
 * are in view at the top of the list (the list shows about four stops)
 */
export const DRIVER_DEFAULT: StopState[][] = [
  ["in"],
  ["in", "absent"],
  ["wait"],
  ["wait"],
  ["wait", "wait"],
  ["wait"],
  ["wait", "wait"],
];

/* ———————————————— Vehicles ———————————————— */

export type BusState = "route" | "workshop" | "due" | "overdue";

export const BUSES: { bus: string; seats: number; driver: string; route: string; last: string; next: string; state: BusState; km: number }[] = [
  { bus: "Bus 05", seats: 32, driver: "DRV-003", route: "R-27", last: "14 Aug", next: "14 Nov", state: "route", km: 61240 },
  { bus: "Bus 07", seats: 32, driver: "DRV-012", route: "R-04", last: "2 Sep", next: "2 Dec", state: "route", km: 48215 },
  { bus: "Bus 09", seats: 26, driver: "DRV-025", route: "R-15", last: "21 Jul", next: "21 Oct", state: "due", km: 73908 },
  { bus: "Bus 11", seats: 45, driver: "DRV-019", route: "R-05", last: "9 Sep", next: "9 Dec", state: "route", km: 39874 },
  { bus: "Bus 14", seats: 32, driver: "DRV-007", route: "R-09", last: "28 Jun", next: "28 Sep", state: "overdue", km: 82317 },
  { bus: "Bus 16", seats: 26, driver: "DRV-014", route: "R-18", last: "6 Oct", next: "After repair", state: "workshop", km: 57062 },
  { bus: "Bus 21", seats: 45, driver: "DRV-031", route: "R-12", last: "30 Aug", next: "30 Nov", state: "route", km: 44590 },
  { bus: "Bus 28", seats: 32, driver: "DRV-040", route: "R-22", last: "17 Sep", next: "17 Dec", state: "route", km: 52733 },
];

/** Litres of fuel this month (1 to 8 October) */
export const FUEL_BY_BUS: { label: string; value: number }[] = [
  { label: "Bus 05", value: 186 },
  { label: "Bus 07", value: 214 },
  { label: "Bus 09", value: 158 },
  { label: "Bus 11", value: 242 },
  { label: "Bus 14", value: 197 },
  { label: "Bus 16", value: 64 },
  { label: "Bus 21", value: 231 },
  { label: "Bus 28", value: 205 },
];

export const EXPENSES_OCT: { label: string; value: number; tint: Tint }[] = [
  { label: "Fuel", value: 1268.4, tint: "sky" },
  { label: "Maintenance", value: 412.75, tint: "lavender" },
  { label: "Tyres", value: 186, tint: "butter" },
  { label: "Cleaning and other", value: 64.5, tint: "mint" },
]; // total 1,931.650

/* ———————————————— Fees ———————————————— */

export const FEE_ROLL: { id: string; route: string; fee: number; sep: FeeState; oct: FeeState; paidOn: string; method: string }[] = [
  { id: "STU-24017", route: "R-04", fee: 30, sep: "paid", oct: "due", paidOn: "", method: "" },
  { id: "STU-24033", route: "R-04", fee: 30, sep: "paid", oct: "paid", paidOn: "4 Oct", method: "Bank transfer" },
  { id: "STU-24051", route: "R-04", fee: 30, sep: "paid", oct: "paid", paidOn: "5 Oct", method: "Cash" },
  { id: "STU-24068", route: "R-05", fee: 30, sep: "paid", oct: "paid", paidOn: "29 Sep", method: "Cheque" },
  { id: "STU-24102", route: "R-05", fee: 30, sep: "due", oct: "due", paidOn: "", method: "" },
  { id: "STU-25004", route: "R-04", fee: 30, sep: "paid", oct: "paid", paidOn: "6 Oct", method: "Cash" },
  { id: "STU-25019", route: "R-05", fee: 30, sep: "paid", oct: "paid", paidOn: "1 Oct", method: "Bank transfer" },
];

export const OUTSTANDING: { id: string; months: string; count: number; amount: number }[] = [
  { id: "STU-24102", months: "Aug, Sep, Oct", count: 3, amount: 90 },
  { id: "STU-23988", months: "Sep, Oct", count: 2, amount: 70 },
  { id: "STU-24210", months: "Sep, Oct", count: 2, amount: 60 },
  { id: "STU-24017", months: "Oct", count: 1, amount: 30 },
  { id: "STU-25026", months: "Oct", count: 1, amount: 30 },
];

/* ———————————————— Payroll (October 2026) ———————————————— */

/**
 * 60 staff: 50 drivers (one for each bus on route), 4 bus attendants, 6 office. Basic: drivers 180 and attendants
 * 110 each, office 1,965 in all; allowances: 40, 25 and 300 in all. Deductions: drivers 160, attendants 30,
 * office 222.500. So net by role 10,840 + 510 + 2,042.500 = 13,392.500
 */
export const PAYROLL = {
  staff: 60,
  basic: 11405,
  allowances: 2400,
  deductions: 412.5,
  net: 13392.5, // basic + allowances - deductions
  payDay: "29 Oct",
  byRole: [
    { role: "Drivers", count: 50, net: 10840, tint: "sky" as Tint },
    { role: "Bus attendants", count: 4, net: 510, tint: "mint" as Tint },
    { role: "Office", count: 6, net: 2042.5, tint: "lavender" as Tint },
  ],
  months: [
    { month: "Aug", state: "paid" },
    { month: "Sep", state: "paid" },
    { month: "Oct", state: "draft" },
  ] as { month: string; state: "paid" | "draft" }[],
  rows: [
    { id: "DRV-003", role: "Driver", basic: 180, allow: 40, ded: 0 },
    { id: "DRV-007", role: "Driver", basic: 180, allow: 40, ded: 15 },
    { id: "DRV-012", role: "Driver", basic: 185, allow: 40, ded: 0 },
    { id: "DRV-025", role: "Driver", basic: 180, allow: 40, ded: 30 },
    { id: "ATT-008", role: "Bus attendant", basic: 110, allow: 25, ded: 0 },
    { id: "ATT-011", role: "Bus attendant", basic: 110, allow: 25, ded: 7.5 },
    { id: "OFF-003", role: "Accounts", basic: 380, allow: 50, ded: 0 },
  ],
};

/* ———————————————— Reports (September 2026) ———————————————— */

export const REPORT_SEP = {
  month: "September 2026",
  income: [
    { label: "Student fees", value: 21760 },
    { label: "School trips", value: 450 },
  ],
  costs: [
    { label: "Salaries", value: 12846, tint: "lavender" as Tint },
    { label: "Fuel", value: 4912.3, tint: "sky" as Tint },
    { label: "Maintenance and tyres", value: 1284.75, tint: "butter" as Tint },
    { label: "Insurance and permits", value: 640, tint: "mint" as Tint },
    { label: "Office and other", value: 418.2, tint: "peach" as Tint },
  ],
  // income 22,210.000; costs 20,101.250; profit 2,108.750
  profitByRoute: [
    { label: "R-22", value: 118.25 },
    { label: "R-04", value: 104.5 },
    { label: "R-12", value: 97.75 },
    { label: "R-05", value: 86 },
    { label: "R-09", value: 79.5 },
    { label: "R-18", value: 68 },
    { label: "R-15", value: 57.25 },
    { label: "R-27", value: 46.75 },
  ],
  /** Fees not yet paid, by age, as of today: 5,520 (this month) + 1,020 older = 6,540 */
  ageing: [
    { label: "This month", value: 5520, tint: "sky" as Tint },
    { label: "1 month late", value: 780, tint: "butter" as Tint },
    { label: "2 months late", value: 240, tint: "rose" as Tint },
  ],
};

export const sum = (xs: { value: number }[]) => xs.reduce((a, x) => a + x.value, 0);
