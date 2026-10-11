/**
 * Odanta's office screens, group B (lane H): the patient and tooth chart
 * (screen 6, /patients/KKD-2318, the Dentist's login), accounts (screen 8,
 * /accounts) and stock (screen 9, /stock), both for Accounts and stock.
 *
 * Each page is a pure, server-safe component (no hooks) with the kit's
 * ScreenProps: it renders the main column of the desktop app (the TopBar,
 * then the PageBody), and lane J's registry wraps it in OdantaRoot and
 * AppShell with the active rail item (patients, accounts, stock). The state
 * `s` is held by the viewer, which dispatches the actions through `on` and
 * folds them with the page's reducer; without `on` every control is inert
 * (print, the tour). Everything is laid out in design pixels inside the
 * page body (DESK_LAYOUT.page: x 116, y 140, 1140 x 608 on the 1280 x 760
 * canvas), with fixed boxes, so no state moves anything it doesn't own and
 * the ..._BOXES below are exact.
 *
 * The tour's cue keys (cue.k, each 0 to 1; absent = settled):
 *   PatientPage   tab     below 0.5 the Overview, from 0.5 the Chart tab (overrides s.tab)
 *                 family  the family card's two members land (rise and fade in)
 *                 visits  the visits timeline's rows land in turn
 *                 tooth   below 0.5 no tooth chosen; from 0.5 tooth 36 (the open
 *                         patient's default) is chosen and its panel fades in by 0.8
 *                 plan    the plan's steps tick in turn (step 1 by 0.33, 2 by 0.66, 3 by 1)
 *                 sent    the "Estimate sent on WhatsApp" toast rises in (0 to 0.3)
 *               rings: allergy, family, profile, alerts, visits, lowerArch,
 *                 tooth-36, plan, estimate, send-estimate, tab-<key>, search, addPatient
 *   AccountsPage  draw    the expenses donut and the money-owed age bar draw and
 *                         the profit counts up (defaults to p)
 *                 profit  the profit counts up on its own (optional; absent: with draw)
 *               rings: profit, owed, expenses, billedSwitch, tab-<key>
 *   StockPage     amber   batch LA2409's chip turns from neutral to amber,
 *                         "25 days left" (absent: amber, as in the viewer)
 *                 order   the draft order PO-2026-118 peeks in (rises into place)
 *               rings: table, row-composite-a2, useFirst, batch-la2409, draftOrder
 *
 * Words: plan §4.3's, exact, with data.ts's names (lane A's checks.md swaps);
 * the chart records what the dentist finds; X-rays and photos are drawn
 * placeholders; initials, never faces; "Sample data" sits in every TopBar.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import {
  ArrowUpDown,
  Banknote,
  CalendarDays,
  CalendarPlus,
  Camera,
  Check,
  ChevronRight,
  CircleCheck,
  CreditCard,
  Download,
  FileSpreadsheet,
  FileText,
  FlaskConical,
  Images,
  Landmark,
  Lock,
  LockOpen,
  MessageCircle,
  NotebookPen,
  Package,
  PackageCheck,
  Phone,
  Pill,
  Plus,
  Receipt,
  ScanLine,
  Search,
  Send,
  Settings,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Syringe,
  TriangleAlert,
  Truck,
  UsersRound,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { Bars, Donut, StackBar } from "./charts";
import {
  ADVANCES,
  AGEING,
  ATHIRA,
  ATHIRA_BILL,
  ATHIRA_CHART,
  ATHIRA_DOCS,
  ATHIRA_PLAN,
  ATHIRA_RX,
  ATHIRA_VISITS,
  BILLS_OPEN,
  CLINIC,
  DENTISTS,
  DRAFT_ORDER,
  EXPIRING,
  LAB_CASES,
  LOWER_ADULT,
  LOWER_MILK,
  MONEY,
  OTHER_CHARTS,
  PATIENTS,
  PATIENT_ROWS,
  PROFILES,
  RECENT_EXPENSES,
  SEPTEMBER,
  SEPT_EXPENSES,
  SEPT_OTHER,
  SHARES,
  SIX_MONTHS,
  STOCK,
  STOCK_ITEMS,
  TOOTH_36,
  UPPER_ADULT,
  UPPER_MILK,
  initialsOf,
  isUpper,
  onViewerLeft,
  stockStatus,
  sum,
  tintOf,
  toothName,
  toothType,
  universalOf,
  type AvatarTint,
  type Channel,
  type Patient,
  type PatientId,
  type Surface,
  type Tone,
  type ToothMarks,
} from "./data";
import { clamp01, countUp, easeOutCubic, indian, inr, lakh, span } from "./format";
import {
  AlertBox,
  Avatar,
  Btn,
  Card,
  ChannelChip,
  DESK_LAYOUT,
  IconBtn,
  Inr,
  Legend,
  MaskedPhone,
  PageBody,
  PillTabs,
  StatusChip,
  Switch,
  Tile,
  Toast,
  ToothGlyph,
  ToothLegend,
  TopBar,
  WarnBox,
  cx,
  kitStyles as K,
  px,
  ringFor,
  ringOf,
  ringStyle,
  rise,
  type Box,
  type ScreenProps,
  type TourCue,
} from "./kit";
import o from "./office-b.module.css";

/* ———————————————— Shared helpers (design pixels inside the page body) ———————————————— */

type Rect = { x: number; y: number; w: number; h: number };

const PAGE = DESK_LAYOUT.page;

/** A block placed in the page body at its own box */
const abs = (r: Rect): CSSProperties => ({ position: "absolute", left: px(r.x), top: px(r.y), width: px(r.w), height: px(r.h) });

/** A page-body box (optionally inside a parent at dx, dy) on the 1280 x 760 canvas */
const canvasBox = (r: Rect, dx = 0, dy = 0): Box => ({ x: PAGE.x + dx + r.x, y: PAGE.y + dy + r.y, w: r.w, h: r.h });

/** Styles merged left to right; undefined when nothing is set */
function mix(...xs: (CSSProperties | undefined | false)[]): CSSProperties | undefined {
  const out: CSSProperties = {};
  for (const x of xs) if (x) Object.assign(out, x);
  return Object.keys(out).length ? out : undefined;
}

/** A count-up value for the intro (whole rupees) */
const cu = (v: number, p: number, at = 0.06, len = 0.7) => Math.round(countUp(v, span(p, at, at + len)));

/** An element's landing (rise and fade) driven by a 0 to 1 progress, nothing at 1 */
function land(e: number, dy = 8): CSSProperties | undefined {
  if (e >= 1) return undefined;
  const v = easeOutCubic(clamp01(e));
  return { opacity: Math.round(v * 1000) / 1000, transform: `translateY(calc(var(--odpx) * ${(dy * (1 - v)).toFixed(2)}))` };
}

/**
 * A box's marker: an empty layer exactly over a card (the same Rect the card
 * is placed with), carrying its data-box name and the tour's ring, so a ring
 * follows the card's corners and the boxes can be measured.
 */
function BoxMark({ r, name, cue, radius = 24, dx = 0, dy = 0 }: { r: Rect; name: string; cue?: TourCue; radius?: number; dx?: number; dy?: number }) {
  return <span className={o.boxMark} data-box={name} style={mix(abs({ x: r.x + dx, y: r.y + dy, w: r.w, h: r.h }), { borderRadius: px(radius) }, ringFor(cue, name))} aria-hidden />;
}

/** A real button in the viewer, an inert element in print and the tour */
function Press({
  onClick,
  className,
  style,
  label,
  pressed,
  current,
  children,
  box,
  as = "span",
}: {
  onClick?: () => void;
  className?: string;
  style?: CSSProperties;
  label?: string;
  pressed?: boolean;
  current?: boolean;
  children: ReactNode;
  box?: string;
  as?: "span" | "div";
}) {
  if (onClick)
    return (
      <button
        type="button"
        className={className}
        style={style}
        onClick={onClick}
        aria-label={label}
        aria-pressed={pressed}
        aria-current={current || undefined}
        data-box={box}
      >
        {children}
      </button>
    );
  const Tag = as;
  return (
    <Tag className={className} style={style} aria-label={label} aria-current={current || undefined} data-box={box}>
      {children}
    </Tag>
  );
}

/**
 * A segmented switch (FDI · Universal, Adult · Child · Mixed, Billed · Collected)
 * in the kit's pill look: a radio group in the viewer (arrow keys, Home, End),
 * an inert row of pills elsewhere. The active pill slides.
 */
function Seg<T extends string>({
  items,
  value,
  onPick,
  label,
  box,
  style,
  compact,
}: {
  items: readonly { key: T; label: ReactNode }[];
  value: T;
  onPick?: (v: T) => void;
  label: string;
  box?: string;
  style?: CSSProperties;
  /** a smaller switch for a tile's head */
  compact?: boolean;
}) {
  const i = Math.max(0, items.findIndex((t) => t.key === value));
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!onPick) return;
    const n = items.length;
    const next =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (next < 0) return;
    e.preventDefault();
    onPick(items[next].key);
    e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
  };
  return (
    <div
      className={cx(K.tabs, K.tabsS, K.tabsOnCard, o.seg, compact && o.segCompact)}
      role={onPick ? "radiogroup" : "group"}
      aria-label={label}
      data-box={box}
      style={mix({ ["--tab-n" as string]: items.length, ["--tab-i" as string]: i } as CSSProperties, style)}
    >
      <span className={K.tabSlider} aria-hidden />
      {items.map((t) => {
        const on = t.key === value;
        return onPick ? (
          <button
            key={t.key}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            className={cx(K.tabItem, on && K.tabItemOn)}
            onClick={() => onPick(t.key)}
            onKeyDown={onKey}
          >
            {t.label}
          </button>
        ) : (
          <span key={t.key} className={cx(K.tabItem, on && K.tabItemOn)} aria-current={on || undefined}>
            {t.label}
          </span>
        );
      })}
    </div>
  );
}

/** A drawn X-ray or photo placeholder: a flat slate tile with a soft tooth shape, never a real image */
function XrayArt({ w, h, kind = "xray", label }: { w: number; h: number; kind?: "xray" | "photo"; label: string }) {
  const tooth = "M14,18C14,12 18,9 24,9H40C46,9 50,12 50,18V30C50,34 48,36 46,38L44,58C43.6,62 39,62 38.6,58L36,42H28L25.4,58C25,62 20.4,62 20,58L18,38C16,36 14,34 14,30Z";
  const vw = Math.max(64, (64 * w) / h);
  const vh = Math.max(64, (64 * h) / w);
  const r = Math.min(vw, vh) * 0.1;
  return (
    <svg className={o.xray} viewBox={`0 0 ${vw.toFixed(2)} ${vh.toFixed(2)}`} style={{ width: px(w), height: px(h) }} role="img" aria-label={`${label} (a drawn placeholder)`}>
      <rect width={vw.toFixed(2)} height={vh.toFixed(2)} rx={r.toFixed(2)} style={{ fill: kind === "xray" ? "#394657" : "#E9EFF7" }} />
      <g transform={`translate(${((vw - 64) / 2).toFixed(2)} ${((vh - 64) / 2).toFixed(2)})`}>
        <path d={tooth} style={{ fill: kind === "xray" ? "rgb(255 255 255 / 0.55)" : "#FFFFFF", stroke: kind === "xray" ? "none" : "#9BACC4", strokeWidth: 1 }} />
        {kind === "xray" && <path d="M28,19H36" style={{ stroke: "rgb(255 255 255 / 0.85)", strokeWidth: 2.2, strokeLinecap: "round" }} />}
        {kind === "photo" && <path d="M22,14H42" style={{ stroke: "#9BA0FC", strokeWidth: 2.2, strokeLinecap: "round" }} />}
      </g>
    </svg>
  );
}

/* ———————————————— Screen 6: the patient and tooth chart ———————————————— */

/** The four patients whose rows open a full profile (plan §4.4) */
export type PatientKey = "athira" | "shihab" | "ivana" | "johny";
export type PatientTab = "overview" | "chart" | "plan" | "visits" | "prescriptions" | "bills" | "documents" | "messages";
export type ChartView = "teeth" | "gums" | "notes" | "images";
export type Dentition = "adult" | "child" | "mixed";

export type PatientState = {
  /** the open profile */
  patient: PatientKey;
  tab: PatientTab;
  /** the chart card's pill tabs */
  chartView: ChartView;
  numbering: "fdi" | "universal";
  dentition: Dentition;
  /** the chosen tooth (FDI), or none */
  tooth: number | null;
  /** "Estimate sent on WhatsApp" */
  toast: boolean;
};

export type PatientAction =
  | { type: "open"; patient: PatientKey }
  | { type: "tab"; tab: PatientTab }
  | { type: "chartView"; view: ChartView }
  | { type: "numbering"; numbering: "fdi" | "universal" }
  | { type: "dentition"; dentition: Dentition }
  | { type: "tooth"; n: number }
  | { type: "sendEstimate" }
  | { type: "closeToast" };

export const PATIENT_DEFAULT: PatientState = {
  patient: "athira",
  tab: "overview",
  chartView: "teeth",
  numbering: "fdi",
  dentition: "adult",
  tooth: 36,
  toast: false,
};

const PROFILE_TABS: readonly { key: PatientTab; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "chart", label: "Chart" },
  { key: "plan", label: "Plan" },
  { key: "visits", label: "Visits" },
  { key: "prescriptions", label: "Prescriptions" },
  { key: "bills", label: "Bills" },
  { key: "documents", label: "Documents" },
  { key: "messages", label: "Messages" },
];

type MarkKind = "finding" | "done" | "progress" | "earlier" | "planned" | "missing";
type FindingLine = { text: string; kind: MarkKind };
type TileData = { top: string; label: string; sub: string; tone?: Tone; money?: true };
type PlanStep = { n: number; title: string; what: string; by: string; amount?: number; status: string; tone: Tone; option?: string };
type PlanData = {
  steps: readonly PlanStep[];
  accepted?: string;
  estimate?: { total: number; discount: number };
  payments?: readonly { label: string; amount: number; status: string; tone: Tone }[];
  ledger?: readonly { label: string; value: number }[];
  lab?: string;
};
type VisitLine = { date: string; what: string; by: string; xray?: true; detail?: string; tone?: Tone; status?: string };
type DocLine = { label: string; kind: "xray" | "consent" | "estimate" | "bill" | "prescription" | "photo"; sub: string };
type MsgLine = { when: string; channel: Channel; text: string; rule: string; result?: string; tone?: Tone };
type NoteLine = { date: string; template: string; by: string; signed: string; locked: boolean; text: string };
type BillView = {
  number: string;
  lines?: readonly { date: string; what: string; by: string; amount: number }[];
  total: number;
  paid: number;
  balance: number;
  tax?: string;
  payments?: readonly { date: string; kind: string; amount: number; method: string; note: string }[];
  due: string;
};

type Profile = {
  key: PatientKey;
  name: string;
  first: string;
  initials: string;
  tint: AvatarTint;
  line: string;
  short: string;
  phone?: string;
  contact?: string;
  channel: string;
  alert?: { title: string; detail?: string; chip: string };
  noAlert?: string;
  history?: string;
  confirmed?: string;
  warn?: string;
  tiles: readonly TileData[];
  next: { date: string; line: string };
  arch: { teeth: readonly number[]; marks: Readonly<Record<number, ToothMarks>>; focus: readonly number[]; caption: string };
  family: { members: readonly { name: string; relation: string }[]; note: string };
  visits: readonly VisitLine[];
  upcoming?: VisitLine;
  chart: Readonly<Record<number, ToothMarks>>;
  dentition: Dentition;
  tooth: number | null;
  findings: Readonly<Record<number, readonly FindingLine[]>>;
  plan: PlanData;
  gums: boolean;
  notes: readonly NoteLine[];
  images: readonly DocLine[];
  bill?: BillView;
  rx: boolean;
  docs: readonly DocLine[];
  messages: readonly MsgLine[];
};

/** Mixed dentition (a child of about 7): the first permanent molars behind the milk teeth */
const UPPER_MIXED: readonly number[] = [16, ...UPPER_MILK, 26];
const LOWER_MIXED: readonly number[] = [46, ...LOWER_MILK, 36];

const ALL_ADULT = [...UPPER_ADULT, ...LOWER_ADULT];
const NO_TEETH: Readonly<Record<number, ToothMarks>> = Object.fromEntries(ALL_ADULT.map((n) => [n, { missing: true }]));

const athiraBillLedger = ATHIRA_PLAN.ledger;

/** "Metal-ceramic crown ₹7,000, offered, not chosen" → "Option offered: metal-ceramic crown ₹7,000, not chosen" (plan §4.3 screen 6) */
function optionWords(s: string) {
  const rest = s.replace(", offered", "");
  return `Option offered: ${rest.charAt(0).toLowerCase()}${rest.slice(1)}`;
}

/** A patient's open bill (plan §4.1's seven rows) */
function billOf(name: string) {
  const b = BILLS_OPEN.find((x) => x.patient === name);
  if (!b) throw new Error(`no open bill for ${name}`);
  return b;
}
const SHIHAB_BILL = billOf(PROFILES.shihab.name);
const JOHNY_BILL = billOf(PROFILES.johny.name);

const PROFILE: Readonly<Record<PatientKey, Profile>> = {
  athira: {
    key: "athira",
    name: ATHIRA.name,
    first: ATHIRA.first,
    initials: ATHIRA.initials,
    tint: tintOf(ATHIRA.name),
    line: ATHIRA.line,
    short: `${ATHIRA.age} · ${ATHIRA.sex} · ${ATHIRA.file}`,
    phone: ATHIRA.phone,
    channel: ATHIRA.whatsapp,
    alert: { title: ATHIRA.allergy.label, detail: ATHIRA.allergy.detail, chip: ATHIRA.allergy.chip },
    history: ATHIRA.history,
    confirmed: ATHIRA.confirmed,
    tiles: [
      { top: ATHIRA.tiles[0].top, label: ATHIRA.tiles[0].label, sub: ATHIRA.tiles[0].sub, tone: "good" },
      { top: ATHIRA.tiles[1].top, label: ATHIRA.tiles[1].label, sub: ATHIRA.tiles[1].sub, tone: "info" },
      { top: ATHIRA.tiles[2].top, label: ATHIRA.tiles[2].label, sub: ATHIRA.tiles[2].sub, money: true },
      { top: ATHIRA.tiles[3].top, label: ATHIRA.tiles[3].label, sub: ATHIRA.tiles[3].sub, money: true },
    ],
    next: { date: ATHIRA.next.date, line: `${ATHIRA.next.day} · ${ATHIRA.next.time} · ${ATHIRA.next.what} · ${ATHIRA.next.dentist}` },
    arch: { teeth: LOWER_ADULT, marks: ATHIRA_CHART, focus: [36], caption: "36: crown prepared today" },
    family: { members: ATHIRA.family.members, note: ATHIRA.family.note },
    visits: ATHIRA_VISITS.map((v) => ({ ...v, xray: v.what.includes("X-ray") ? (true as const) : undefined })),
    upcoming: { date: "3 Nov", what: "Crown fit 36", by: "Dr. Nisha", detail: "Tue · 11:00 am · Kakkanad", tone: "info", status: "Booked" },
    chart: ATHIRA_CHART,
    dentition: "adult",
    tooth: 36,
    findings: {
      36: [
        { text: TOOTH_36.findings[0], kind: "finding" },
        { text: TOOTH_36.findings[1], kind: "done" },
        { text: TOOTH_36.findings[2], kind: "progress" },
      ],
      46: [{ text: "Filling, biting surface: 2023, earlier work", kind: "earlier" }],
      17: [{ text: "Filling, biting surface: 2024, earlier work", kind: "earlier" }],
      28: [{ text: "Missing since 2022", kind: "missing" }],
    },
    plan: {
      steps: ATHIRA_PLAN.steps.map((st) => ({
        n: st.n,
        title: st.title,
        what: st.what,
        by: st.by,
        amount: st.amount,
        status: st.status,
        tone: st.tone,
        option: "option" in st ? optionWords(st.option) : undefined,
      })),
      accepted: ATHIRA_PLAN.accepted,
      estimate: { total: ATHIRA_PLAN.total, discount: ATHIRA_PLAN.discount },
      payments: [
        { label: "Advance at the start", amount: ATHIRA_PLAN.payments[0].amount, status: "Paid 12 Oct", tone: "good" },
        { label: "At the crown prep", amount: ATHIRA_PLAN.payments[1].amount, status: "Paid today", tone: "good" },
        { label: "At the fit", amount: ATHIRA_PLAN.payments[2].amount, status: "Due 3 Nov", tone: "warning" },
      ],
      ledger: [
        { label: "Planned", value: athiraBillLedger.planned },
        { label: "Done", value: athiraBillLedger.done },
        { label: "Billed", value: athiraBillLedger.billed },
        { label: "Paid", value: athiraBillLedger.paid },
        { label: "Balance", value: athiraBillLedger.balance },
        { label: "Advance held", value: athiraBillLedger.advanceHeld },
      ],
      lab: `${LAB_CASES[0].lab} · ${LAB_CASES[0].work} · due ${LAB_CASES[0].due}`,
    },
    gums: true,
    notes: [
      { date: "26 Oct", template: "Crown prep", by: "Dr. Nisha", signed: "Draft, signs at the end of the visit", locked: false, text: "Crown prep 36, shade A2. Impression to Lab A, due 2 Nov. Temporary crown placed. Next: crown fit on 3 Nov." },
      { date: "19 Oct", template: "Root canal, visit 2", by: "Dr. Faisal", signed: "Signed 19 Oct, 4:58 pm", locked: true, text: "Canals of 36 filled, temporary filling placed. Prescription RX-2026-0877. Next: crown prep on 26 Oct." },
      { date: "12 Oct", template: "Root canal, visit 1", by: "Dr. Faisal", signed: "Signed 12 Oct, 3:52 pm", locked: true, text: "Pain on chewing, lower left, one week. Deep decay on the distal surface of 36 recorded; X-ray 36 taken. Canals opened and cleaned. Penicillin allergy checked." },
    ],
    images: [
      { label: "X-ray 36, 12 Oct", kind: "xray", sub: "Before the root canal" },
      { label: "Photo 36, 26 Oct", kind: "photo", sub: "Shade A2, for the lab" },
    ],
    bill: {
      number: ATHIRA_BILL.number,
      lines: ATHIRA_BILL.lines,
      total: ATHIRA_BILL.total,
      paid: ATHIRA_BILL.paid,
      balance: ATHIRA_BILL.balance,
      tax: ATHIRA_BILL.tax,
      payments: ATHIRA_BILL.payments,
      due: ATHIRA_BILL.due,
    },
    rx: true,
    docs: ATHIRA_DOCS.map((d) => ({
      label: d.label,
      kind: d.kind,
      sub: d.kind === "xray" ? "Drawn placeholder" : d.kind === "consent" ? "Signed on the tablet" : "PDF",
    })),
    messages: [
      { when: "Today", channel: "whatsapp", text: "Receipt: ₹6,000 by card on INV-2026-1043. Balance ₹7,500, due at the crown fit, 3 Nov.", rule: "Receipt (AR-12)", result: "Delivered", tone: "good" },
      { when: "25 Oct, 9:00 am", channel: "whatsapp", text: "Your crown prep with Dr. Nisha is on Mon 26 Oct at 11:00 am. Reply 1 to confirm or 2 to change.", rule: "Please confirm (AR-02)", result: "Confirmed: replied 1", tone: "good" },
      { when: "19 Oct", channel: "whatsapp", text: "What was done today, prescription RX-2026-0877 and your next visit: crown prep on Mon 26 Oct.", rule: "After-visit summary (AR-09)", result: "Read", tone: "good" },
      { when: "12 Oct", channel: "whatsapp", text: "Your estimate for ₹18,500, from Sample Dental Clinic, with a one-time code to accept it.", rule: "Sent by the front desk", result: "Accepted 12 Oct", tone: "good" },
      { when: "12 Oct", channel: "whatsapp", text: "Receipt: advance ₹5,000 by UPI, held for your treatment plan.", rule: "Receipt (AR-12)", result: "Delivered", tone: "good" },
    ],
  },
  shihab: {
    key: "shihab",
    name: PROFILES.shihab.name,
    first: "Shihab",
    initials: initialsOf(PROFILES.shihab.name),
    tint: tintOf(PROFILES.shihab.name),
    line: PROFILES.shihab.line,
    short: `${PATIENTS.shihab.age} · ${PATIENTS.shihab.sex} · ${PATIENTS.shihab.file}`,
    phone: PATIENTS.shihab.phone,
    channel: "Reminders: WhatsApp and calls",
    alert: { title: PROFILES.shihab.alert, chip: "Diabetes" },
    warn: PROFILES.shihab.note,
    tiles: [
      { top: "46", label: "Implant", sub: "Placed 12 Aug", tone: "good" },
      { top: "46", label: "Stage 2", sub: "Sat 31 Oct", tone: "info" },
      { top: "Bill", label: inr(SHIHAB_BILL.total), sub: SHIHAB_BILL.bill, money: true },
      { top: "Balance", label: inr(SHIHAB_BILL.balance), sub: SHIHAB_BILL.next, money: true },
    ],
    next: { date: "31 Oct", line: "Sat · Implant 46, stage 2 · Dr. Hari" },
    arch: { teeth: LOWER_ADULT, marks: OTHER_CHARTS.shihab, focus: [46], caption: "46: implant, stage 2 next" },
    family: { members: [], note: "No family linked yet" },
    visits: [{ date: "12 Aug 2026", what: "Implant 46 placed, lot 2409-1182", by: "Dr. Hari" }],
    upcoming: { date: "31 Oct", what: "Implant 46, stage 2", by: "Dr. Hari", detail: "Sat · Kakkanad", tone: "info", status: "Booked" },
    chart: OTHER_CHARTS.shihab,
    dentition: "adult",
    tooth: 46,
    findings: {
      46: [
        { text: "Implant placed 12 Aug 2026, lot 2409-1182, Dr. Hari", kind: "progress" },
        { text: "Stage 2 booked for Sat 31 Oct, Dr. Hari", kind: "planned" },
      ],
    },
    plan: {
      steps: [
        { n: 1, title: "Implant", what: "46 implant, 4.0 × 10 mm", by: "Dr. Hari", status: "Done", tone: "good" },
        { n: 2, title: "Stage 2", what: "46 implant, second stage", by: "Dr. Hari", status: "Booked 31 Oct", tone: "info" },
        { n: 3, title: "Crown", what: "46 implant crown, Lab A", by: "", status: "After stage 2", tone: "neutral" },
      ],
      ledger: [
        { label: "Billed", value: SHIHAB_BILL.total },
        { label: "Paid", value: SHIHAB_BILL.paid },
        { label: "Balance", value: SHIHAB_BILL.balance },
      ],
    },
    gums: false,
    notes: [{ date: "12 Aug 2026", template: "Implant placement", by: "Dr. Hari", signed: "Signed 12 Aug 2026", locked: true, text: "Implant 4.0 × 10 mm placed at 46, lot 2409-1182. Blood sugar checked before the visit. Next: stage 2 after healing." }],
    images: [{ label: "X-ray 46, 12 Aug 2026", kind: "xray", sub: "After the implant" }],
    bill: { number: SHIHAB_BILL.bill, total: SHIHAB_BILL.total, paid: SHIHAB_BILL.paid, balance: SHIHAB_BILL.balance, due: SHIHAB_BILL.next },
    rx: false,
    docs: [
      { label: "Consent: implant stage 2", kind: "consent", sub: "Not signed yet" },
      { label: `Bill ${SHIHAB_BILL.bill}`, kind: "bill", sub: "PDF" },
      { label: "X-ray 46, 12 Aug 2026", kind: "xray", sub: "Drawn placeholder" },
    ],
    messages: [
      { when: "Today, 9:31 am", channel: "ai", text: "Called about an insurance question. Odanta Voice handed the call to the front desk.", rule: "Incoming call", result: "Needs a person", tone: "warning" },
      { when: "29 Oct, lined up", channel: "ai", text: `A call about the balance of ${inr(SHIHAB_BILL.balance)} on ${SHIHAB_BILL.bill}, inside the clinic's calling hours.`, rule: "Balance due (AR-13)", result: "Lined up", tone: "info" },
    ],
  },
  ivana: {
    key: "ivana",
    name: PROFILES.ivana.name,
    first: "Ivana",
    initials: initialsOf(PROFILES.ivana.name),
    tint: tintOf(PROFILES.ivana.name),
    line: PROFILES.ivana.line,
    short: `${PATIENTS.ivana.age} · ${PATIENTS.ivana.sex} · ${PATIENTS.ivana.file}`,
    contact: "Contact: Athira Varghese, mother",
    channel: "Messages go to Athira, mother",
    noAlert: "No alerts recorded",
    history: PROFILES.ivana.note,
    confirmed: "Consent for sealants given by Athira",
    tiles: [
      { top: "36", label: "Sealant", sub: "Today 4:00 pm", tone: "info" },
      { top: "46", label: "Sealant", sub: "Today 4:00 pm", tone: "info" },
      { top: "Dentist", label: "Dr. Sara", sub: "Children", money: true },
      { top: "Recall", label: "Apr 2027", sub: "Six-month check", money: true },
    ],
    next: { date: "26 Oct", line: "Today · 4:00 pm · Sealants 36 and 46 · Dr. Sara" },
    arch: { teeth: LOWER_MIXED, marks: OTHER_CHARTS.ivana, focus: [36, 46], caption: "36 and 46: sealants today" },
    family: {
      members: [
        { name: "Athira Varghese", relation: "mother" },
        { name: "Tobin Varghese", relation: "father" },
      ],
      note: ATHIRA.family.note,
    },
    visits: [{ date: "Today, 4:00 pm", what: "Sealants 36 and 46", by: "Dr. Sara" }],
    upcoming: { date: "Today", what: "Sealants 36 and 46", by: "Dr. Sara", detail: "4:00 pm · Chair 4", tone: "good", status: "Confirmed" },
    chart: OTHER_CHARTS.ivana,
    dentition: "mixed",
    tooth: 36,
    findings: {
      36: [{ text: "Sealant planned, biting surface: today 4:00 pm, Dr. Sara", kind: "planned" }],
      46: [{ text: "Sealant planned, biting surface: today 4:00 pm, Dr. Sara", kind: "planned" }],
    },
    plan: {
      steps: [{ n: 1, title: "Protect", what: "Sealants 36 and 46", by: "Dr. Sara", status: "Today 4:00 pm", tone: "info" }],
      accepted: "Consent given by Athira, mother",
    },
    gums: false,
    notes: [],
    images: [],
    rx: false,
    docs: [{ label: "Consent: sealants, given by Athira", kind: "consent", sub: "Signed on the tablet" }],
    messages: [
      { when: "25 Oct, 9:00 am", channel: "whatsapp", text: "To Athira: Ivana's sealants with Dr. Sara are on Mon 26 Oct at 4:00 pm. Reply 1 to confirm or 2 to change.", rule: "Please confirm (AR-02)", result: "Confirmed: replied 1", tone: "good" },
    ],
  },
  johny: {
    key: "johny",
    name: PROFILES.johny.name,
    first: "Johny",
    initials: initialsOf(PROFILES.johny.name),
    tint: tintOf(PROFILES.johny.name),
    line: PROFILES.johny.line,
    short: `${PATIENTS.johny.age} · ${PATIENTS.johny.sex} · ${PATIENTS.johny.file}`,
    phone: PATIENTS.johny.phone,
    channel: "Reminders: WhatsApp",
    alert: { title: PROFILES.johny.alert, chip: "Blood thinner" },
    history: PROFILES.johny.note,
    tiles: [
      { top: "Dentures", label: "Bite record", sub: "Done today", tone: "good" },
      { top: "Dentures", label: "Try-in", sub: "Wed 28 Oct", tone: "info" },
      { top: "Bill", label: inr(JOHNY_BILL.total), sub: JOHNY_BILL.bill, money: true },
      { top: "Balance", label: inr(JOHNY_BILL.balance), sub: "Reminder 27 Oct", money: true },
    ],
    next: { date: "28 Oct", line: "Wed · Dentures try-in" },
    arch: { teeth: LOWER_ADULT, marks: NO_TEETH, focus: [], caption: "No natural teeth: dentures in progress" },
    family: { members: [], note: "No family linked yet" },
    visits: [{ date: "Today", what: "Dentures, bite record", by: "Dr. Joel" }],
    upcoming: { date: "28 Oct", what: "Dentures try-in", by: "", detail: "Wed · Kakkanad", tone: "info", status: "Booked" },
    chart: NO_TEETH,
    dentition: "adult",
    tooth: null,
    findings: {},
    plan: {
      steps: [
        { n: 1, title: "Bite record", what: "Upper and lower", by: "Dr. Joel", status: "Done", tone: "good" },
        { n: 2, title: "Try-in", what: "Complete dentures, Wed 28 Oct", by: "", status: "Booked", tone: "info" },
        { n: 3, title: "Fit", what: "Complete dentures from Lab B", by: "", status: "After the try-in", tone: "neutral" },
      ],
      ledger: [
        { label: "Billed", value: JOHNY_BILL.total },
        { label: "Paid", value: JOHNY_BILL.paid },
        { label: "Balance", value: JOHNY_BILL.balance },
      ],
    },
    gums: false,
    notes: [{ date: "Today", template: "Dentures, bite record", by: "Dr. Joel", signed: "Signed today, 10:47 am", locked: false, text: "Bite recorded, upper and lower. Blood thinner noted, no extraction planned. Next: try-in on Wed 28 Oct." }],
    images: [],
    bill: { number: JOHNY_BILL.bill, total: JOHNY_BILL.total, paid: JOHNY_BILL.paid, balance: JOHNY_BILL.balance, due: JOHNY_BILL.next },
    rx: false,
    docs: [{ label: `Bill ${JOHNY_BILL.bill}`, kind: "bill", sub: "PDF" }],
    messages: [
      { when: "27 Oct, lined up", channel: "whatsapp", text: `Your balance at Sample Dental Clinic is ${inr(JOHNY_BILL.balance)}. You can pay by UPI with the QR on your bill.`, rule: "Balance due (AR-13)", result: "Lined up", tone: "info" },
    ],
  },
};

/** The capsule rows' short next date (plan §4.3 screen 6); today's visits show their time (the chip already says "Today") */
const ROW_NEXT: Partial<Record<PatientId, string>> = {
  athira: "3 Nov",
  tobin: "12:00 pm",
  ivana: "4:00 pm",
  shihab: "31 Oct",
  johny: "28 Oct",
  sneha: "6 Nov",
  arun: "Due 12 Oct",
  navas: "5:00 pm",
  lakshmi: "31 Oct",
  aysha: "3:00 pm",
  sajan: "To book",
  neha: "None",
};

const isKey = (id: string): id is PatientKey => id === "athira" || id === "shihab" || id === "ivana" || id === "johny";

export function patientReduce(state: PatientState, action: PatientAction): PatientState {
  switch (action.type) {
    case "open": {
      const pr = PROFILE[action.patient];
      return { ...state, patient: action.patient, tooth: pr.tooth, dentition: pr.dentition, chartView: state.tab === "chart" ? state.chartView : "teeth", toast: false };
    }
    case "tab":
      return { ...state, tab: action.tab, toast: false };
    case "chartView":
      return { ...state, chartView: action.view, toast: false };
    case "numbering":
      return { ...state, numbering: action.numbering };
    case "dentition":
      return { ...state, dentition: action.dentition };
    case "tooth":
      return { ...state, tooth: action.n, toast: false };
    case "sendEstimate":
      return { ...state, toast: true };
    case "closeToast":
      return { ...state, toast: false };
    default:
      return state;
  }
}

/* The patient page's boxes, page-relative (the Overview: the list, then the profile column) */
const P_LIST: Rect = { x: 0, y: 0, w: 420, h: 608 };
const P_COL = { x: 440, w: 700 };
const P_TABS: Rect = { x: 440, y: 0, w: 700, h: 38 };
const P_BENTO: Rect = { x: 440, y: 52, w: 700, h: 556 };
const BENTO = {
  id: { x: 0, y: 0, w: 228, h: 200 },
  tiles: { x: 244, y: 0, w: 456, h: 200 },
  family: { x: 0, y: 216, w: 228, h: 164 },
  alerts: { x: 244, y: 216, w: 456, h: 128 },
  next: { x: 0, y: 396, w: 228, h: 160 },
  visits: { x: 244, y: 360, w: 300, h: 196 },
  tooth: { x: 560, y: 360, w: 140, h: 196 },
} as const;
/* The Chart tab: the folded list (a strip of avatars), the patient strip and tabs, the chart, the tooth panel, the plan */
const C_STRIP: Rect = { x: 0, y: 0, w: 64, h: 608 };
const C_HEAD: Rect = { x: 80, y: 0, w: 1060, h: 40 };
const C_CHART: Rect = { x: 80, y: 52, w: 694, h: 300 };
const C_PANEL: Rect = { x: 790, y: 52, w: 350, h: 300 };
const C_PLAN: Rect = { x: 80, y: 368, w: 1060, h: 240 };
/** The odontogram: teeth 40 design pixels wide (98 tall with the number), a 12 midline gap */
const TOOTH = 40;
const TOOTH_H = (98 / 40) * TOOTH;
const MIDLINE = 12;
const ARCH_W = 16 * TOOTH + MIDLINE;
const ARCH_X = 18 + (694 - 36 - ARCH_W) / 2;
const ARCH_UP_Y = 58;
const ARCH_LOW_Y = ARCH_UP_Y + TOOTH_H + 4;
/* The plan card: the steps on the left (600), the estimate on the right */
const PLAN_STEPS: Rect = { x: 18, y: 18, w: 600, h: 204 };
const PLAN_EST: Rect = { x: 654, y: 18, w: 388, h: 204 };
/** The estimate row is 48 tall; the send button's slot is 124 wide at its right end */
const EST_ROW_H = 48;
const SEND_W = 124;

/** Zoom and ring targets on the 1280 x 760 canvas (plan §8.4 scenes 6 and 7) */
export const PATIENT_BOXES: Record<string, Box> = {
  /** the bento's identity, alerts and family cards (and the tiles beside them) */
  profile: canvasBox({ x: 0, y: 0, w: 700, h: 380 }, P_BENTO.x, P_BENTO.y),
  alerts: canvasBox(BENTO.alerts, P_BENTO.x, P_BENTO.y),
  family: canvasBox(BENTO.family, P_BENTO.x, P_BENTO.y),
  visits: canvasBox(BENTO.visits, P_BENTO.x, P_BENTO.y),
  /** the Chart tab's lower arch, 48 to 41 and 31 to 38 */
  lowerArch: canvasBox({ x: ARCH_X, y: ARCH_LOW_Y, w: ARCH_W, h: TOOTH_H }, C_CHART.x, C_CHART.y),
  "tooth-36": canvasBox({ x: ARCH_X + 13 * TOOTH + MIDLINE, y: ARCH_LOW_Y, w: TOOTH, h: TOOTH_H }, C_CHART.x, C_CHART.y),
  /** the plan's steps */
  plan: canvasBox(PLAN_STEPS, C_PLAN.x, C_PLAN.y),
  /** ₹18,500 and "Send estimate" */
  estimate: canvasBox(PLAN_EST, C_PLAN.x, C_PLAN.y),
  /** the "Send estimate" button (the cursor's tap at about 33.0 s) */
  "send-estimate": canvasBox({ x: PLAN_EST.x + PLAN_EST.w - SEND_W, y: PLAN_EST.y + EST_ROW_H - 30, w: SEND_W, h: 30 }, C_PLAN.x, C_PLAN.y),
};

/* ———— The patients list (ref-1's capsule rows) and its folded strip ———— */

function PatientList({ selected, pp, on }: { selected: PatientKey; pp: number; on?: (a: PatientAction) => void }) {
  return (
    <div className={o.list} style={mix(abs(P_LIST), rise(pp, 0))}>
      <div className={o.listHead}>
        <p className={o.listCount}>
          <span className={o.strong}>{indian(CLINIC.patients.kakkanad)}</span> patients · Kakkanad
        </p>
        <span className={o.listTools}>
          <Btn size="s" icon={SlidersHorizontal} label="Filter: in treatment, recall due, balance due, missed visit; dentist; alert type">
            Filter
          </Btn>
          <Btn size="s" icon={ArrowUpDown} label="Sort the list">
            Sort
          </Btn>
        </span>
      </div>
      <ul className={o.rows} aria-label="Patients (sample)">
        {PATIENT_ROWS.map((id, i) => {
          const pt: Patient = PATIENTS[id];
          const open = isKey(id);
          const sel = id === selected;
          const inner = (
            <>
              <Avatar initials={initialsOf(pt.name)} tint={tintOf(pt.name)} size={40} />
              <span className={o.rowName}>
                <span className={o.rowTitle}>{pt.name}</span>
                <span className={o.rowMeta}>
                  {pt.age} · {pt.sex} · {pt.file}
                </span>
              </span>
              <span className={o.rowChip}>{pt.chip && <StatusChip tone={pt.chip.tone} size="s">{pt.chip.label}</StatusChip>}</span>
              <span className={cx(o.rowDate, ROW_NEXT[id] === "None" && o.muted)}>{ROW_NEXT[id]}</span>
              <span className={o.chev} aria-hidden>
                <ChevronRight strokeWidth={1.75} />
              </span>
            </>
          );
          return (
            <li key={id} style={rise(pp, 0.04 + i * 0.025)}>
              <Press
                as="div"
                className={cx(o.row, sel && o.rowOn, open && on && o.rowOpen)}
                onClick={open && on ? () => on({ type: "open", patient: id }) : undefined}
                current={sel}
                label={open && on ? `Open ${pt.name}'s profile` : undefined}
              >
                {inner}
              </Press>
            </li>
          );
        })}
      </ul>
      <span className={o.scroll} aria-hidden>
        <i />
      </span>
    </div>
  );
}

function AvatarStrip({ selected, on, pp }: { selected: PatientKey; on?: (a: PatientAction) => void; pp: number }) {
  return (
    <div className={o.strip} style={mix(abs(C_STRIP), rise(pp, 0))}>
      <IconBtn icon={Search} label="Search patients" size={40} kind="soft" />
      <ul className={o.stripList} aria-label="Patients (sample)">
        {PATIENT_ROWS.slice(0, 10).map((id) => {
          const pt = PATIENTS[id];
          const open = isKey(id);
          const sel = id === selected;
          return (
            <li key={id}>
              <Press
                className={cx(o.stripItem, sel && o.stripOn)}
                onClick={open && on ? () => on({ type: "open", patient: id }) : undefined}
                current={sel}
                label={open && on ? `Open ${pt.name}'s chart` : undefined}
              >
                <Avatar initials={initialsOf(pt.name)} tint={tintOf(pt.name)} size={40} />
                {!(open && on) && <span className={K.srOnly}>{pt.name}</span>}
              </Press>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ———— The Overview bento ———— */

function Identity({ pr, pp, cue }: { pr: Profile; pp: number; cue?: TourCue }) {
  return (
    <div className={o.identity} style={mix(abs(BENTO.id), rise(pp, 0.08), ringFor(cue, "identity"))}>
      <div className={o.idTop}>
        <span className={o.monogram} aria-hidden>
          {pr.initials}
        </span>
        <span className={o.idBtns}>
          <IconBtn icon={MessageCircle} label={`Message ${pr.first} (sample, not sent)`} size={34} />
          <IconBtn icon={Phone} label={`Call ${pr.first} (sample, not dialled)`} size={34} />
        </span>
      </div>
      <p className={o.idName}>{pr.name}</p>
      <p className={o.idLine}>
        {pr.line.includes(" · since ") ? (
          <>
            {pr.line.split(" · since ")[0]}
            <br />
            since {pr.line.split(" · since ")[1]}
          </>
        ) : (
          pr.line
        )}
      </p>
      {pr.phone ? (
        <p className={o.idPhone}>
          <MaskedPhone value={pr.phone} />
        </p>
      ) : (
        <p className={o.idPhone}>{pr.contact}</p>
      )}
      <p className={o.idWa}>
        <CircleCheck aria-hidden strokeWidth={1.75} />
        {pr.channel}
      </p>
    </div>
  );
}

function TreatmentTiles({ pr, pp, on }: { pr: Profile; pp: number; on?: (a: PatientAction) => void }) {
  return (
    <Card
      title="Treatment"
      pad={14}
      className={o.tilesCard}
      style={mix(abs(BENTO.tiles), rise(pp, 0.12))}
      action={<IconBtn icon={ChevronRight} label="Open the plan" size={26} kind="soft" onClick={on ? () => on({ type: "tab", tab: "plan" }) : undefined} />}
    >
      <div className={o.tiles2}>
        {pr.tiles.map((t, i) => (
          <Tile key={i} className={o.tTile}>
            {t.money ? (
              <>
                <p className={o.tTop}>{t.top}</p>
                <p className={o.tMoneyRow}>
                  <span className={o.tMoney}>{t.label}</span>
                  <span className={o.tSub}>{t.sub}</span>
                </p>
              </>
            ) : (
              <>
                <p className={o.tLabelRow}>
                  <span className={o.toothNo}>{t.top}</span>
                  <span className={o.tLabel}>{t.label}</span>
                </p>
                <StatusChip tone={t.tone ?? "neutral"} size="s">
                  {t.sub}
                </StatusChip>
              </>
            )}
          </Tile>
        ))}
      </div>
    </Card>
  );
}

function AlertsCard({ pr, pp, cue }: { pr: Profile; pp: number; cue?: TourCue }) {
  return (
    <Card
      title="Alerts"
      pad={15}
      className={o.alertsCard}
      style={mix(abs(BENTO.alerts), rise(pp, 0.2))}
      action={
        pr.confirmed && (
          <span className={o.confirmed}>
            <ShieldCheck aria-hidden strokeWidth={1.75} />
            {pr.confirmed}
          </span>
        )
      }
    >
      {pr.alert ? (
        <span data-box="allergy" className={o.alertWrap} style={ringFor(cue, "allergy")}>
          <AlertBox
            title={
              <>
                {pr.alert.title}
                {pr.alert.detail && <span className={o.alertDetail}> ({pr.alert.detail})</span>}
              </>
            }
          />
        </span>
      ) : (
        <div className={o.noAlert}>
          <CircleCheck aria-hidden strokeWidth={1.75} />
          {pr.noAlert}
        </div>
      )}
      <div className={o.alertFoot}>
        {pr.history && <p className={o.history}>{pr.history}</p>}
        {pr.warn && (
          <StatusChip tone="warning" size="s" icon={TriangleAlert} dot={false}>
            {pr.warn}
          </StatusChip>
        )}
      </div>
    </Card>
  );
}

function FamilyCard({ pr, pp, cue }: { pr: Profile; pp: number; cue?: TourCue }) {
  const fk = cue?.k?.family ?? 1;
  return (
    <Card title="Family" pad={14} className={o.familyCard} style={mix(abs(BENTO.family), rise(pp, 0.16))}>
      {pr.family.members.length > 0 ? (
        <ul className={o.famList}>
          {pr.family.members.map((m, i) => (
            <li key={m.name} className={o.fam} style={land(span(fk, i * 0.3, i * 0.3 + 0.7))}>
              <Avatar initials={initialsOf(m.name)} tint={tintOf(m.name)} size={28} />
              <span>
                <span className={o.strong}>{m.name}</span>, {m.relation}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <p className={o.famNone}>
            <UsersRound aria-hidden strokeWidth={1.75} />
            {pr.family.note}
          </p>
          <p className={o.famHint}>Link a husband, wife, parent or child for one login and one bill.</p>
          <span className={o.famLink}>
            <Btn size="s" icon={Plus}>
              Link family
            </Btn>
          </span>
        </>
      )}
      {pr.family.members.length > 0 && <p className={o.famNote}>{pr.family.note}</p>}
    </Card>
  );
}

function NextVisit({ pr, pp }: { pr: Profile; pp: number }) {
  return (
    <div className={o.next} style={mix(abs(BENTO.next), rise(pp, 0.24))}>
      <p className={o.nextTop}>
        <span>Next visit</span>
        <span className={o.nextIcon} aria-hidden>
          <CalendarDays strokeWidth={1.75} />
        </span>
      </p>
      <p className={o.nextDate}>{pr.next.date}</p>
      <p className={o.nextLine}>{pr.next.line}</p>
    </div>
  );
}

function VisitsCard({ pr, pp, cue, on }: { pr: Profile; pp: number; cue?: TourCue; on?: (a: PatientAction) => void }) {
  const vk = cue?.k?.visits ?? 1;
  return (
    <Card
      title="Visits"
      pad={14}
      className={o.visitsCard}
      style={mix(abs(BENTO.visits), rise(pp, 0.28))}
      action={
        <Press className={o.linkBtn} onClick={on ? () => on({ type: "tab", tab: "visits" }) : undefined}>
          See all
        </Press>
      }
    >
      <ol className={o.vlist}>
        {pr.visits.map((v, i) => (
          <li key={v.date + v.what} className={o.vItem} style={land(span(vk, i * 0.2, i * 0.2 + 0.4))}>
            <span className={o.vDot} aria-hidden />
            <span className={o.vBody}>
              <span className={o.vWhat}>{v.what}</span>
              <span className={o.vMeta}>
                {v.date} · {v.by}
              </span>
            </span>
            {v.xray && <XrayArt w={34} h={26} label={`X-ray, ${v.date}`} />}
          </li>
        ))}
      </ol>
    </Card>
  );
}

/** A small drawn lower arch (where ref-1 has its heart model), the focus teeth marked and numbered */
function MiniArch({ teeth, marks, focus, w, h, label }: { teeth: readonly number[]; marks: Readonly<Record<number, ToothMarks>>; focus: readonly number[]; w: number; h: number; label: string }) {
  const weight = (n: number) => {
    const t = toothType(n);
    return t === "molar" ? 1.45 : t === "premolar" ? 1 : t === "canine" ? 0.95 : 0.8;
  };
  const ws = teeth.map(weight);
  const total = sum(ws);
  const cx0 = w / 2;
  const cy0 = 7;
  const rx = w / 2 - 8;
  const ry = h - 13;
  const halfPerim = (Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)))) / 2;
  const unit = halfPerim / total;
  let acc = 0;
  const r2 = (n: number) => Math.round(n * 100) / 100;
  return (
    <svg className={o.miniArch} viewBox={`0 0 ${w} ${h}`} style={{ width: px(w), height: px(h) }} role="img" aria-label={label}>
      {teeth.map((n, i) => {
        const f = (acc + ws[i] / 2) / total;
        acc += ws[i];
        const th = Math.PI * (1 - f);
        const x = cx0 + rx * Math.cos(th);
        const y = cy0 + ry * Math.sin(th);
        const ang = (Math.atan2(ry * Math.cos(th), -rx * Math.sin(th)) * 180) / Math.PI;
        const len = ws[i] * unit * 0.86;
        const thick = toothType(n) === "molar" ? 9.5 : 8;
        const m = marks[n] ?? {};
        const missing = !!m.missing;
        const whole = m.progress === "whole" ? "var(--od-mark-progress)" : m.done === "whole" ? "var(--od-mark-done)" : m.implant === "progress" ? "var(--od-mark-progress)" : undefined;
        const earlier = m.earlier ? "var(--od-mark-earlier)" : undefined;
        const planned = !!m.planned || m.crown === "planned";
        const fill = missing ? "none" : (whole ?? earlier ?? "var(--od-tooth-fill)");
        const stroke = planned ? "var(--od-line-planned)" : "var(--od-tooth-line)";
        const isFocus = focus.includes(n);
        const lx = cx0 + (rx - 15) * Math.cos(th);
        const ly = cy0 + (ry - 13) * Math.sin(th);
        return (
          <g key={n}>
            <rect
              x={r2(-len / 2)}
              y={r2(-thick / 2)}
              width={r2(len)}
              height={thick}
              rx={Math.min(3, thick / 2)}
              transform={`translate(${r2(x)} ${r2(y)}) rotate(${r2(ang)})`}
              style={{ fill, stroke, strokeWidth: planned ? 1.5 : 0.9, strokeDasharray: missing ? "2 1.6" : undefined }}
            >
              <title>{`Tooth ${n}`}</title>
            </rect>
            {isFocus && (
              <text x={r2(lx)} y={r2(ly + 3.2)} textAnchor="middle" className={o.miniNum}>
                {n}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function ToothCard({ pr, pp, on }: { pr: Profile; pp: number; on?: (a: PatientAction) => void }) {
  return (
    <Card title="Tooth chart" pad={14} className={o.toothCard} style={mix(abs(BENTO.tooth), rise(pp, 0.32))}>
      <MiniArch teeth={pr.arch.teeth} marks={pr.arch.marks} focus={pr.arch.focus} w={112} h={62} label={`${pr.first}'s lower arch: ${pr.arch.caption}`} />
      <p className={o.archCap}>{pr.arch.caption}</p>
      <Btn size="s" block onClick={on ? () => on({ type: "tab", tab: "chart" }) : undefined}>
        Open the chart
      </Btn>
    </Card>
  );
}

/* ———— The plan (under the chart, and its own tab) ———— */

function PlanBlock({ pr, planK, stacked, on, cue }: { pr: Profile; planK: number; stacked?: boolean; on?: (a: PatientAction) => void; cue?: TourCue }) {
  const plan = pr.plan;
  const n = plan.steps.length;
  const steps = (
    <div className={o.planSteps} data-box="plan" style={mix(stacked ? undefined : abs(PLAN_STEPS), ringFor(cue, "plan"))}>
      <div className={o.planHead}>
        <p className={o.cardTitle}>Treatment plan</p>
        {plan.accepted && (
          <StatusChip tone="good" size="s" icon={Check} dot={false}>
            {plan.accepted}
          </StatusChip>
        )}
      </div>
      <ol className={o.stepList}>
        {plan.steps.map((st, i) => {
          const e = easeOutCubic(span(planK, i / n, (i + 1) / n));
          const done = st.tone === "good";
          return (
            <li key={st.n} className={cx(o.step, st.option && o.stepTall)}>
              <span className={o.stepDisc} aria-hidden>
                <span className={o.stepDiscBase}>{st.n}</span>
                <span className={cx(o.stepDiscOn, done ? o.discGood : st.tone === "info" ? o.discInfo : o.discNeutral)} style={{ opacity: e, transform: `scale(${(0.6 + 0.4 * e).toFixed(3)})` }}>
                  {done ? <Check strokeWidth={2.25} /> : st.n}
                </span>
              </span>
              <span className={o.stepText}>
                <span className={o.stepTitle}>
                  Step {st.n} · {st.title}
                </span>
                <span className={o.stepWhat}>
                  {st.what}
                  {st.by && ` · ${st.by}`}
                </span>
                {st.option && <span className={o.stepOption}>{st.option}</span>}
              </span>
              <span className={o.stepAmount}>{st.amount !== undefined && <Inr value={st.amount} />}</span>
              <span className={o.stepChip} style={{ opacity: Math.round(e * 1000) / 1000 }}>
                <StatusChip tone={st.tone} size="s">
                  {st.status}
                </StatusChip>
              </span>
            </li>
          );
        })}
      </ol>
      {plan.payments && (
        <div className={o.payRow}>
          <span className={o.payLabel}>Payment plan</span>
          {plan.payments.map((pm) => (
            <StatusChip key={pm.label} tone={pm.tone} size="s" icon={pm.tone === "good" ? Check : undefined} dot={pm.tone !== "good"} >
              {inr(pm.amount)} {pm.label.replace(/^Advance at/, "at").toLowerCase()}
              {pm.tone !== "good" && `, ${pm.status.charAt(0).toLowerCase()}${pm.status.slice(1)}`}
            </StatusChip>
          ))}
        </div>
      )}
    </div>
  );
  const billed = pr.bill && !plan.estimate ? pr.bill.total : undefined;
  const ledger = plan.ledger ? (billed !== undefined ? plan.ledger.filter((l) => l.label !== "Billed") : plan.ledger) : undefined;
  const cols = ledger ? (stacked ? ledger.length : Math.min(3, ledger.length)) : 1;
  const est = (
    <div className={cx(o.planEst, stacked && o.planEstStacked)} data-box="estimate" style={mix(stacked ? undefined : abs(PLAN_EST), ringFor(cue, "estimate"))}>
      <div className={o.estRow}>
        <span className={o.estMain}>
          <span className={o.lbl}>{plan.estimate ? "Estimate, chosen steps" : billed !== undefined ? "Billed so far" : "Estimate"}</span>
          {plan.estimate ? (
            <Inr value={plan.estimate.total} small prop className={o.estTotal} />
          ) : billed !== undefined ? (
            <Inr value={billed} small prop className={o.estTotal} />
          ) : (
            <span className={o.estNone}>Billed at the visit</span>
          )}
        </span>
        {plan.estimate && (
          <span className={o.estSide}>
            <span className={o.lbl}>Discount</span>
            <Inr value={plan.estimate.discount} className={o.estDiscount} />
          </span>
        )}
        <span className={o.noteSpacer} />
        <span className={o.sendWrap} data-box="send-estimate" style={ringFor(cue, "send-estimate")}>
          <Btn kind="primary" size="s" icon={Send} onClick={on ? () => on({ type: "sendEstimate" }) : undefined} label="Send estimate: a PDF on the letterhead, by WhatsApp or email">
            Send estimate
          </Btn>
        </span>
      </div>
      {ledger && (
        <div className={o.ledger}>
          <p className={o.lbl}>Plan ledger</p>
          <div className={o.ledgerGrid} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
            {ledger.map((l) => (
              <span key={l.label} className={o.ledgerCell}>
                <span className={o.ledgerLabel}>{l.label}</span>
                <Inr value={l.value} className={o.ledgerValue} />
              </span>
            ))}
          </div>
        </div>
      )}
      <div className={o.estBtns}>
        <Btn size="s" icon={Check} pressed={plan.accepted ? true : undefined}>
          Patient accepted
        </Btn>
        <Btn size="s" icon={CalendarPlus}>
          Book next step
        </Btn>
      </div>
    </div>
  );
  return (
    <>
      {steps}
      {!stacked && <span className={o.planDivider} aria-hidden />}
      {est}
    </>
  );
}

/* ———— The Chart tab: the odontogram, gums, notes, images, and the chosen tooth ———— */

function archesFor(d: Dentition): [readonly number[], readonly number[]] {
  if (d === "child") return [UPPER_MILK, LOWER_MILK];
  if (d === "mixed") return [UPPER_MIXED, LOWER_MIXED];
  return [UPPER_ADULT, LOWER_ADULT];
}

function ArchRow({
  teeth,
  marks,
  numbering,
  selected,
  uid,
  onTooth,
  cue,
  y,
  box,
}: {
  teeth: readonly number[];
  marks: Readonly<Record<number, ToothMarks>>;
  numbering: "fdi" | "universal";
  selected: number | null;
  uid: string;
  onTooth?: (n: number) => void;
  cue?: TourCue;
  y: number;
  box?: string;
}) {
  const left = teeth.filter((n) => onViewerLeft(n));
  const right = teeth.filter((n) => !onViewerLeft(n));
  const w = teeth.length * TOOTH + MIDLINE;
  const glyph = (n: number) => (
    <span key={n} className={o.slot} data-box={n === 36 ? "tooth-36" : undefined} style={n === 36 ? ringFor(cue, "tooth-36") : undefined}>
      <ToothGlyph n={n} marks={marks[n]} size={TOOTH} numbering={numbering} selected={n === selected} uid={uid} onClick={onTooth ? () => onTooth(n) : undefined} />
    </span>
  );
  return (
    <div className={o.arch} data-box={box} style={mix({ left: px(ARCH_X + (ARCH_W - w) / 2), top: px(y), width: px(w), height: px(TOOTH_H) }, box ? ringFor(cue, box) : undefined)} aria-label={isUpper(teeth[0]) ? "Upper teeth" : "Lower teeth"} role="group">
      <span className={o.half}>{left.map(glyph)}</span>
      <i className={o.midline} aria-hidden />
      <span className={o.half}>{right.map(glyph)}</span>
    </div>
  );
}

/* Gums: six sites a tooth (pocket depths in mm), bleeding dots, recession; Athira's pocket chart from her cleaning */
const GUM_SET: Readonly<Record<number, { b?: readonly number[]; l?: readonly number[] }>> = {
  36: { b: [4, 3, 5], l: [3, 4, 5] },
  37: { b: [3, 3, 5] },
  46: { b: [5, 3, 4] },
  47: { l: [5, 3, 3] },
  26: { b: [3, 3, 5] },
};
const RECESSION: Readonly<Record<number, number>> = { 31: 1, 41: 1 };

function gumSites(n: number, side: "b" | "l"): readonly number[] {
  const set = GUM_SET[n]?.[side];
  if (set) return set;
  const t = toothType(n);
  const base = t === "molar" ? [3, 2, 3] : t === "premolar" ? [3, 2, 2] : [2, 2, 2];
  return base.map((v, i) => ((n * 7 + i * 5 + (side === "b" ? 1 : 3)) % 11 === 0 ? v + 1 : v));
}
const bleeds = (depth: number) => depth >= 4;

const GUM_STATS = (() => {
  let deep = 0;
  let bleed = 0;
  for (const n of ALL_ADULT) {
    if (ATHIRA_CHART[n]?.missing) continue;
    for (const side of ["b", "l"] as const)
      gumSites(n, side).forEach((d) => {
        if (d >= 5) deep++;
        if (bleeds(d)) bleed++;
      });
  }
  return { deep, bleed };
})();

function GumsChart() {
  const W = ARCH_W;
  const colX = (idx: number) => idx * TOOTH + (idx >= 8 ? MIDLINE : 0);
  const rowsUp: { side: "b" | "l"; y: number }[] = [
    { side: "b", y: 26 },
    { side: "l", y: 48 },
  ];
  const rowsLow: { side: "b" | "l"; y: number }[] = [
    { side: "l", y: 92 },
    { side: "b", y: 114 },
  ];
  const cell = (n: number, idx: number, side: "b" | "l", y: number) => {
    if (ATHIRA_CHART[n]?.missing)
      return (
        <text key={`${n}${side}`} x={colX(idx) + TOOTH / 2} y={y + 4} textAnchor="middle" className={o.gumMissing}>
          missing
        </text>
      );
    return gumSites(n, side).map((d, i) => {
      const x = colX(idx) + 7 + i * 13;
      const deep = d >= 5;
      return (
        <g key={`${n}${side}${i}`}>
          {deep && <rect x={x - 5.5} y={y - 8} width="11" height="14" rx="4" className={o.gumDeepBg} />}
          <text x={x} y={y + 3} textAnchor="middle" className={cx(o.gumNum, deep && o.gumDeep)}>
            {d}
          </text>
          {bleeds(d) && <circle cx={x} cy={side === "b" ? (y < 70 ? y - 11 : y + 10) : y < 70 ? y + 10 : y - 11} r="2" className={o.gumBleed} />}
        </g>
      );
    });
  };
  return (
    <div className={o.gums}>
      <svg viewBox={`0 0 ${W} 140`} style={{ width: px(W), height: px(140) }} role="img" aria-label={`Pocket chart: ${GUM_STATS.deep} sites of 5 mm or more, bleeding at ${GUM_STATS.bleed} sites`}>
        <line x1={W / 2} x2={W / 2} y1="0" y2="140" className={o.gumMid} />
        <line x1="0" x2={W} y1="70" y2="70" className={o.gumMid} />
        {UPPER_ADULT.map((n, idx) => (
          <g key={n}>
            <text x={colX(idx) + TOOTH / 2} y="9" textAnchor="middle" className={o.gumTooth}>
              {n}
            </text>
            {rowsUp.map((r) => cell(n, idx, r.side, r.y))}
          </g>
        ))}
        {LOWER_ADULT.map((n, idx) => (
          <g key={n}>
            {rowsLow.map((r) => cell(n, idx, r.side, r.y))}
            <text x={colX(idx) + TOOTH / 2} y="137" textAnchor="middle" className={o.gumTooth}>
              {n}
            </text>
            {RECESSION[n] && (
              <text x={colX(idx) + TOOTH / 2} y="127" textAnchor="middle" className={o.gumRec}>
                R{RECESSION[n]}
              </text>
            )}
          </g>
        ))}
      </svg>
      <p className={o.gumSummary}>
        <span className={o.strong}>{GUM_STATS.deep} sites of 5 mm or more</span> · bleeding at {GUM_STATS.bleed} sites · recession 1 mm on 31 and 41 · no mobility recorded
      </p>
      <p className={o.gumKey}>
        <span>
          <i className={o.gumKeyDeep} aria-hidden />5 mm or more
        </span>
        <span>
          <i className={o.gumKeyBleed} aria-hidden />
          Bleeding
        </span>
        <span>Outer rows: cheek side · inner rows: tongue side · R: recession in mm</span>
        <span className={o.muted}>Recorded 10 Apr 2026, Dr. Joel</span>
      </p>
    </div>
  );
}

function NotesView({ pr }: { pr: Profile }) {
  if (pr.notes.length === 0) return <p className={o.empty}>No notes yet. Each visit gets a note from a template, signed with the time.</p>;
  return (
    <ol className={o.notes}>
      {pr.notes.map((nt) => (
        <li key={nt.date + nt.template} className={o.note}>
          <p className={o.noteHead}>
            <NotebookPen aria-hidden strokeWidth={1.75} />
            <span className={o.strong}>{nt.template}</span>
            <span className={o.muted}>
              {nt.date} · {nt.by}
            </span>
            <span className={o.noteSpacer} />
            {nt.locked ? (
              <Chip2 icon={Lock}>Locked</Chip2>
            ) : (
              <Chip2 icon={LockOpen} tone="info">
                Locks after 24 hours
              </Chip2>
            )}
          </p>
          <p className={o.noteText}>{nt.text}</p>
          <p className={o.noteSigned}>{nt.signed}</p>
        </li>
      ))}
    </ol>
  );
}

function Chip2({ children, icon, tone = "neutral" }: { children: ReactNode; icon?: LucideIcon; tone?: Tone }) {
  return (
    <StatusChip tone={tone} size="s" icon={icon} dot={false}>
      {children}
    </StatusChip>
  );
}

function ImagesView({ pr }: { pr: Profile }) {
  if (pr.images.length === 0) return <p className={o.empty}>No X-rays or photos yet.</p>;
  return (
    <div className={o.images}>
      {pr.images.map((im) => (
        <figure key={im.label} className={o.imageFig}>
          <XrayArt w={pr.images.length > 1 ? 316 : 420} h={170} kind={im.kind === "photo" ? "photo" : "xray"} label={im.label} />
          <figcaption className={o.imageCap}>
            <span className={o.strong}>{im.label}</span> · {im.sub}
          </figcaption>
        </figure>
      ))}
      <p className={o.imageNote}>Placeholders by date: the sample never shows a real X-ray or photo.</p>
    </div>
  );
}

const FINDING_WORD: Record<MarkKind, string> = { finding: "Finding the dentist recorded", done: "Done", progress: "In progress", earlier: "Earlier work", planned: "Planned", missing: "Missing" };

/** The chart's mark beside a finding line: the legend's swatch for its kind */
function FindingMark({ kind }: { kind: MarkKind }) {
  const box = { x: 1.5, y: 1.5, width: 11, height: 11, rx: 3 };
  const st: Record<MarkKind, CSSProperties> = {
    finding: { fill: "var(--od-card)", stroke: "var(--od-hatch)", strokeWidth: 1 },
    done: { fill: "var(--od-mark-done)", stroke: "var(--od-tooth-line)", strokeWidth: 1 },
    progress: { fill: "var(--od-mark-progress)", stroke: "var(--od-tooth-line)", strokeWidth: 1 },
    earlier: { fill: "var(--od-mark-earlier)", stroke: "var(--od-tooth-line)", strokeWidth: 1 },
    planned: { fill: "none", stroke: "var(--od-line-planned)", strokeWidth: 1.8 },
    missing: { fill: "none", stroke: "var(--od-tooth-line)", strokeWidth: 1, strokeDasharray: "2.5 1.8" },
  };
  return (
    <svg className={o.fk} viewBox="0 0 14 14" aria-hidden>
      <title>{FINDING_WORD[kind]}</title>
      <rect {...box} style={st[kind]} />
      {kind === "finding" && <path d="M3,9L9,3M5,12L12,5M2.4,6.2L6.2,2.4M8,12.2L12.2,8" style={{ stroke: "var(--od-hatch)", strokeWidth: 1.1, strokeLinecap: "round" }} />}
    </svg>
  );
}

function ToothPanel({ pr, tooth, numbering, k, pp, cue }: { pr: Profile; tooth: number | null; numbering: "fdi" | "universal"; k: number; pp: number; cue?: TourCue }) {
  const lines: readonly FindingLine[] = tooth === null ? [] : (pr.findings[tooth] ?? (pr.chart[tooth]?.missing ? [{ text: "Missing", kind: "missing" as const }] : []));
  const label = tooth === null ? "" : numbering === "universal" ? universalOf(tooth) : String(tooth);
  return (
    <Card pad={18} className={o.panel} style={mix(abs(C_PANEL), rise(pp, 0.18), ringFor(cue, "toothPanel"))}>
      {tooth === null ? (
        <div className={o.panelEmpty}>
          <p className={o.cardTitle}>Tap a tooth</p>
          <p className={o.muted}>Its findings, and what was done, show here.</p>
          <p className={o.panelNote}>{TOOTH_36.note}</p>
        </div>
      ) : (
        <div className={o.panelBody} style={land(k)}>
          <p className={o.panelTitle}>
            {label} · {toothName(tooth)}
          </p>
          {lines.length > 0 ? (
            <ul className={o.findings}>
              {lines.map((f) => (
                <li key={f.text}>
                  <FindingMark kind={f.kind} />
                  <span>{f.text}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className={o.noFindings}>{TOOTH_36.none}</p>
          )}
          <p className={o.panelNote}>{TOOTH_36.note}</p>
          <span className={o.panelRule} aria-hidden />
          <p className={o.lbl}>Add finding</p>
          <div className={o.addChips}>
            {TOOTH_36.add.map((a) => (
              <span key={a} className={o.addChip}>
                {a.toLowerCase()}
              </span>
            ))}
          </div>
          <div className={o.surfRow}>
            <span className={o.lbl}>Surface</span>
            {TOOTH_36.surfaces.map((sf: Surface) => (
              <span key={sf} className={o.surf} title={SURFACE_WORD[sf]}>
                {sf}
              </span>
            ))}
            <span className={o.noteSpacer} />
            <Btn kind="primary" size="s" icon={Plus}>
              Add to plan
            </Btn>
          </div>
        </div>
      )}
    </Card>
  );
}

const SURFACE_WORD: Record<Surface, string> = { M: "Mesial", O: "Occlusal (biting surface)", D: "Distal", B: "Buccal (cheek side)", L: "Lingual (tongue side)" };

function ChartCard({ uid, pr, st, on, pp, cue, tooth }: { uid: string; pr: Profile; st: PatientState; on?: (a: PatientAction) => void; pp: number; cue?: TourCue; tooth: number | null }) {
  const [upper, lower] = archesFor(st.dentition);
  const onTooth = on ? (n: number) => on({ type: "tooth", n }) : undefined;
  return (
    <Card pad={false} className={o.chartCard} style={mix(abs(C_CHART), rise(pp, 0.1))}>
      <div className={o.chartHead}>
        <PillTabs
          items={[
            { key: "teeth", label: "Teeth" },
            { key: "gums", label: "Gums" },
            { key: "notes", label: "Notes" },
            { key: "images", label: "Images" },
          ]}
          active={st.chartView}
          onSelect={on ? (key) => on({ type: "chartView", view: key as ChartView }) : undefined}
          size="s"
          onCard
          label="Chart views"
          cue={cue}
        />
        <span className={o.noteSpacer} />
        <Seg
          items={[
            { key: "fdi", label: "FDI" },
            { key: "universal", label: "Universal" },
          ]}
          value={st.numbering}
          onPick={on ? (v) => on({ type: "numbering", numbering: v }) : undefined}
          label="Tooth numbers"
        />
        <Seg
          items={[
            { key: "adult", label: "Adult" },
            { key: "child", label: "Child" },
            { key: "mixed", label: "Mixed" },
          ]}
          value={st.dentition}
          onPick={on ? (v) => on({ type: "dentition", dentition: v }) : undefined}
          label="Teeth shown"
        />
      </div>
      {st.chartView === "teeth" && (
        <>
          <ArchRow teeth={upper} marks={pr.chart} numbering={st.numbering} selected={tooth} uid={`${uid}-u`} onTooth={onTooth} cue={cue} y={ARCH_UP_Y} />
          <ArchRow teeth={lower} marks={pr.chart} numbering={st.numbering} selected={tooth} uid={`${uid}-l`} onTooth={onTooth} cue={cue} y={ARCH_LOW_Y} box="lowerArch" />
          <div className={o.chartFoot}>
            <ToothLegend uid={`${uid}-lg`} />
          </div>
        </>
      )}
      {st.chartView === "gums" && (
        <div className={o.viewBox}>{pr.gums ? <GumsChart /> : <p className={o.empty}>No pocket chart recorded yet. The gums chart takes six sites a tooth, with bleeding, recession and mobility.</p>}</div>
      )}
      {st.chartView === "notes" && (
        <div className={o.viewBox}>
          <NotesView pr={pr} />
        </div>
      )}
      {st.chartView === "images" && (
        <div className={o.viewBox}>
          <ImagesView pr={pr} />
        </div>
      )}
    </Card>
  );
}

function ChartHead({ pr, cue }: { pr: Profile; cue?: TourCue }) {
  return (
    <div className={o.chartTop} style={abs(C_HEAD)}>
      <span className={o.pstrip}>
        <Avatar initials={pr.initials} tint={pr.tint} size={36} />
        <span className={o.pstripName}>{pr.name}</span>
        <span className={o.pstripMeta}>{pr.short}</span>
        {pr.alert && (
          <span data-box="allergyChip" style={ringFor(cue, "allergy")} className={o.pstripAlert}>
            <StatusChip tone="critical" icon={TriangleAlert} dot={false}>
              {pr.alert.chip}
            </StatusChip>
          </span>
        )}
      </span>
    </div>
  );
}

function ProfileTabs({ tab, on, cue }: { tab: PatientTab; on?: (a: PatientAction) => void; cue?: TourCue }) {
  return (
    <PillTabs
      items={PROFILE_TABS}
      active={tab}
      onSelect={on ? (key) => on({ type: "tab", tab: key as PatientTab }) : undefined}
      equal={false}
      label="Patient record"
      cue={cue}
    />
  );
}

/* ———— The other profile tabs (their first view) ———— */

function PlanTab({ pr, planK, on, cue, pp }: { pr: Profile; planK: number; on?: (a: PatientAction) => void; cue?: TourCue; pp: number }) {
  return (
    <Card pad={18} className={o.tabCard} style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}>
      <div className={o.planStack}>
        <PlanBlock pr={pr} planK={planK} stacked on={on} cue={cue} />
        {pr.plan.lab && (
          <p className={o.labLine}>
            <FlaskConical aria-hidden strokeWidth={1.75} />
            {pr.plan.lab}
          </p>
        )}
      </div>
    </Card>
  );
}

function VisitsTab({ pr, pp }: { pr: Profile; pp: number }) {
  const all: VisitLine[] = [...(pr.upcoming ? [pr.upcoming] : []), ...pr.visits];
  return (
    <Card title="Visits" sub={`${pr.visits.length} on record${pr.upcoming ? " · the next one first" : ""}`} pad={20} className={o.tabCard} style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}>
      <ol className={o.timeline}>
        {all.map((v, i) => (
          <li key={v.date + v.what} className={o.tlItem}>
            <span className={cx(o.tlDot, i === 0 && pr.upcoming && o.tlDotNext)} aria-hidden />
            <span className={o.tlDate}>{v.date}</span>
            <span className={o.tlBody}>
              <span className={o.tlWhat}>{v.what}</span>
              <span className={o.muted}>
                {[v.by, v.detail].filter(Boolean).join(" · ")}
                {pr.key === "athira" && v.date === "26 Oct" && " · impression to Lab A, due 2 Nov"}
                {pr.key === "athira" && v.date === "19 Oct" && " · prescription RX-2026-0877"}
                {pr.key === "athira" && v.date === "12 Oct" && " · estimate accepted, advance ₹5,000 by UPI"}
              </span>
            </span>
            {v.status && v.tone && (
              <StatusChip tone={v.tone} size="s">
                {v.status}
              </StatusChip>
            )}
            {v.xray && <XrayArt w={56} h={42} label={`X-ray, ${v.date}`} />}
          </li>
        ))}
      </ol>
    </Card>
  );
}

function RxTab({ pr, pp }: { pr: Profile; pp: number }) {
  if (!pr.rx)
    return (
      <Card title="Prescriptions" pad={20} className={o.tabCard} style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}>
        <p className={o.empty}>No prescriptions on record. A prescription is written from the clinic's own medicine list and sent to the patient's app.</p>
      </Card>
    );
  const rx = ATHIRA_RX;
  return (
    <Card
      title={`Prescription ${rx.number}`}
      sub={`${rx.date} · ${rx.by} · sent to the app and on WhatsApp`}
      pad={20}
      className={o.tabCard}
      style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}
      action={
        <Seg
          items={[
            { key: "en", label: "English" },
            { key: "ml", label: <span className={K.ml}>{rx.languageSwitch}</span> },
          ]}
          value="en"
          label="Language of the printed instructions"
        />
      }
    >
      <div className={o.rxList}>
        {rx.items.map((it) => (
          <div key={it.name} className={o.rxItem}>
            <span className={o.rxIcon} aria-hidden>
              <Pill strokeWidth={1.75} />
            </span>
            <span className={o.rxBody}>
              <span className={o.rxName}>
                {it.name} {it.strength} {it.form}
              </span>
              <span className={o.rxDose}>
                {it.dose} · {it.days}
              </span>
            </span>
          </div>
        ))}
      </div>
      <WarnBox title={rx.allergy} />
      <p className={o.rxAdvice}>
        <span className={o.strong}>Advice:</span> {rx.advice}.
      </p>
      <div className={o.rxBtns}>
        <Btn size="s" icon={Download}>
          PDF
        </Btn>
        <Btn size="s" icon={Share2}>
          Share
        </Btn>
      </div>
    </Card>
  );
}

function BillTab({ pr, pp }: { pr: Profile; pp: number }) {
  const b = pr.bill;
  if (!b)
    return (
      <Card title="Bills" pad={20} className={o.tabCard} style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}>
        <p className={o.empty}>No bills yet. Today's sealants are billed at the visit.</p>
      </Card>
    );
  const pct = Math.round((b.paid / b.total) * 100);
  return (
    <Card title={`Bill ${b.number}`} sub={b.tax ?? "Open bill"} pad={20} className={o.tabCard} style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}>
      {b.lines && (
        <table className={o.billTable}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Work</th>
              <th>Dentist</th>
              <th className={o.right}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {b.lines.map((l) => (
              <tr key={l.date + l.what}>
                <td>{l.date}</td>
                <td className={o.strong}>{l.what}</td>
                <td>{l.by}</td>
                <td className={o.right}>
                  <Inr value={l.amount} />
                </td>
              </tr>
            ))}
            <tr className={o.billTotal}>
              <td colSpan={3}>Total</td>
              <td className={o.right}>
                <Inr value={b.total} />
              </td>
            </tr>
          </tbody>
        </table>
      )}
      {b.payments && (
        <ul className={o.payList}>
          {b.payments.map((pm) => (
            <li key={pm.date + pm.kind}>
              <span className={o.muted}>{pm.date}</span>
              <span>
                {pm.kind} <Inr value={pm.amount} />, {pm.method}
                {pm.note && <span className={o.muted}> ({pm.note})</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
      <div className={o.billPaid}>
        <span className={o.lbl}>
          Paid <Inr value={b.paid} /> of <Inr value={b.total} />
        </span>
        <span className={o.paidBar} role="img" aria-label={`${pct}% paid`}>
          <i style={{ width: `${pct}%` }} />
        </span>
        <span className={o.lbl}>{pct}%</span>
      </div>
      <div className={o.billBalance}>
        <span className={o.lbl}>Balance</span>
        <Inr value={b.balance} small prop className={o.balanceBig} />
        <span className={o.balanceDue}>{b.due}</span>
      </div>
    </Card>
  );
}

const DOC_ICON: Record<DocLine["kind"], LucideIcon> = { xray: ScanLine, photo: Images, consent: ShieldCheck, estimate: FileText, bill: Receipt, prescription: Pill };

function DocsTab({ pr, pp }: { pr: Profile; pp: number }) {
  return (
    <Card title="Documents" sub={`${pr.docs.length} on file · X-rays and photos are drawn placeholders in the sample`} pad={20} className={o.tabCard} style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}>
      <div className={o.docGrid}>
        {pr.docs.map((d) => {
          const I = DOC_ICON[d.kind];
          return (
            <div key={d.label} className={o.doc}>
              {d.kind === "xray" || d.kind === "photo" ? (
                <XrayArt w={186} h={92} kind={d.kind === "photo" ? "photo" : "xray"} label={d.label} />
              ) : (
                <span className={o.docArt} aria-hidden>
                  <I strokeWidth={1.75} />
                </span>
              )}
              <span className={o.docLabel}>{d.label}</span>
              <span className={o.docSub}>{d.sub}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function MessagesTab({ pr, pp }: { pr: Profile; pp: number }) {
  return (
    <Card title="Messages" sub="WhatsApp and calls, newest first, with the rule that sent each" pad={20} className={o.tabCard} style={mix({ position: "absolute", inset: 0 }, rise(pp, 0.06))}>
      <ul className={o.msgs}>
        {pr.messages.map((m) => (
          <li key={m.when + m.rule} className={o.msg}>
            <span className={o.msgWhen}>{m.when}</span>
            <span className={o.msgBody}>
              <span className={o.msgTop}>
                <ChannelChip channel={m.channel} label={m.channel === "ai" ? "Call" : undefined} />
                <span className={o.msgRule}>{m.rule}</span>
              </span>
              <span className={o.msgText}>{m.text}</span>
            </span>
            {m.result && (
              <StatusChip tone={m.tone ?? "neutral"} size="s">
                {m.result}
              </StatusChip>
            )}
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ———— The page ———— */

/**
 * Screen 6, the patient and tooth chart (/patients/KKD-2318), the Dentist's
 * login. The Overview: the list on the left, Athira Varghese's bento profile on
 * the right; the Chart tab folds the list into a strip of avatars, so the
 * arches, the chosen tooth and the plan get the width. Four rows open full
 * profiles; every profile tab shows its first view.
 */
export function PatientPage({ uid, p, s, on, cue }: ScreenProps<PatientState, PatientAction>) {
  const state = s ?? PATIENT_DEFAULT;
  const pp = p ?? 1;
  const pr = PROFILE[state.patient];
  const kTab = cue?.k?.tab;
  const tab: PatientTab = kTab !== undefined ? (kTab >= 0.5 ? "chart" : "overview") : state.tab;
  const kTooth = cue?.k?.tooth;
  const tooth = kTooth !== undefined ? (kTooth >= 0.5 ? (pr.tooth ?? 36) : null) : state.tooth;
  const toothIn = kTooth !== undefined ? span(kTooth, 0.5, 0.8) : 1;
  const planK = cue?.k?.plan ?? 1;
  const sentK = cue?.k?.sent ?? (state.toast ? 1 : 0);
  const chart = tab === "chart";
  const toast =
    sentK > 0 && (tab === "chart" || tab === "plan") ? (
      <div
        className={o.toastWrap}
        style={mix(
          tab === "chart" ? { left: px(C_PLAN.x + PLAN_EST.x + PLAN_EST.w / 2), top: px(C_PLAN.y + PLAN_EST.y + 58) } : { left: px(P_COL.x + P_COL.w / 2), top: px(P_BENTO.y + 300) },
          land(span(sentK, 0, 0.3), 10),
        )}
      >
        <Toast icon={Send} actions={on ? [{ label: "Close", onClick: () => on({ type: "closeToast" }), ghost: true }] : undefined}>
          {ATHIRA_PLAN.sent}
        </Toast>
      </div>
    ) : null;
  return (
    <>
      <TopBar
        kicker="Hi Dr. Nisha,"
        title="Patients"
        search="Search by name, phone or file number"
        user="dentist"
        extra={<IconBtn icon={Settings} label="Patient list settings" size={40} />}
        action={{ label: "Add patient", id: "addPatient" }}
        cue={cue}
      />
      <PageBody>
        {/* one tablist for both layouts, always the first child: a tab change never remounts it, so keyboard focus stays */}
        <div
          key="profile-tabs"
          className={o.tabsRow}
          style={
            chart
              ? { position: "absolute", zIndex: 2, top: px(C_HEAD.y), right: px(0), height: px(C_HEAD.h) }
              : { position: "absolute", zIndex: 2, top: px(P_TABS.y), left: px(P_TABS.x), height: px(P_TABS.h) }
          }
        >
          <ProfileTabs tab={tab} on={on} cue={cue} />
        </div>
        {chart ? (
          <>
            <AvatarStrip selected={state.patient} on={on} pp={pp} />
            <ChartHead pr={pr} cue={cue} />
            <ChartCard uid={uid} pr={pr} st={state} on={on} pp={pp} cue={cue} tooth={tooth} />
            <ToothPanel pr={pr} tooth={tooth} numbering={state.numbering} k={toothIn} pp={pp} cue={cue} />
            <Card pad={false} className={o.planCard} style={mix(abs(C_PLAN), rise(pp, 0.22))}>
              <PlanBlock pr={pr} planK={planK} on={on} cue={cue} />
            </Card>
          </>
        ) : (
          <>
            <PatientList selected={state.patient} pp={pp} on={on} />
            <div className={o.bento} style={abs(P_BENTO)}>
              {tab === "overview" && (
                <>
                  <Identity pr={pr} pp={pp} cue={cue} />
                  <TreatmentTiles pr={pr} pp={pp} on={on} />
                  <FamilyCard pr={pr} pp={pp} cue={cue} />
                  <AlertsCard pr={pr} pp={pp} cue={cue} />
                  <NextVisit pr={pr} pp={pp} />
                  <VisitsCard pr={pr} pp={pp} cue={cue} on={on} />
                  <ToothCard pr={pr} pp={pp} on={on} />
                  <BoxMark r={{ x: 0, y: 0, w: 700, h: 380 }} name="profile" cue={cue} radius={28} />
                  <BoxMark r={BENTO.alerts} name="alerts" cue={cue} />
                  <BoxMark r={BENTO.family} name="family" cue={cue} />
                  <BoxMark r={BENTO.visits} name="visits" cue={cue} />
                </>
              )}
              {tab === "plan" && <PlanTab pr={pr} planK={planK} on={on} cue={cue} pp={pp} />}
              {tab === "visits" && <VisitsTab pr={pr} pp={pp} />}
              {tab === "prescriptions" && <RxTab pr={pr} pp={pp} />}
              {tab === "bills" && <BillTab pr={pr} pp={pp} />}
              {tab === "documents" && <DocsTab pr={pr} pp={pp} />}
              {tab === "messages" && <MessagesTab pr={pr} pp={pp} />}
            </div>
          </>
        )}
        {toast}
      </PageBody>
    </>
  );
}

/* ———————————————— Screen 8: accounts ———————————————— */

export type AccountsTab = "overview" | "expenses" | "pnl" | "share" | "cash" | "export";
export type AccountsState = {
  tab: AccountsTab;
  /** the profit tile's switch: income on the billed or the collected view */
  view: "billed" | "collected";
};
export type AccountsAction = { type: "tab"; tab: AccountsTab } | { type: "view"; view: "billed" | "collected" };

export const ACCOUNTS_DEFAULT: AccountsState = { tab: "overview", view: "billed" };

export function accountsReduce(state: AccountsState, action: AccountsAction): AccountsState {
  switch (action.type) {
    case "tab":
      return { ...state, tab: action.tab };
    case "view":
      return { ...state, view: action.view };
    default:
      return state;
  }
}

const ACC_TABS: readonly { key: AccountsTab; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "expenses", label: "Expenses" },
  { key: "pnl", label: "Profit and loss" },
  { key: "share", label: "Dentists' share" },
  { key: "cash", label: "Cash and bank" },
  { key: "export", label: "Export" },
];

/* The Overview's boxes, page-relative */
const A_TILE = (i: number): Rect => ({ x: i * 290, y: 0, w: 270, h: 104 });
const A_CHART: Rect = { x: 0, y: 124, w: 640, h: 232 };
const A_RECENT: Rect = { x: 0, y: 372, w: 640, h: 236 };
const A_OWED: Rect = { x: 660, y: 124, w: 480, h: 136 };
const A_DONUT: Rect = { x: 660, y: 276, w: 480, h: 196 };
const A_SHARES: Rect = { x: 660, y: 488, w: 480, h: 120 };

/** Zoom and ring targets on the 1280 x 760 canvas (plan §8.4 scene 9) */
export const ACCOUNTS_BOXES: Record<string, Box> = {
  /** September's expenses donut */
  expenses: canvasBox(A_DONUT),
  /** still to collect by age, ₹4,58,800, beside the advances held */
  owed: canvasBox(A_OWED),
  /** September profit, ₹2,23,900 (16.4%), with its switch */
  profit: canvasBox(A_TILE(2)),
};

/** Expense groups by size: the sequential periwinkle ramp, largest darkest; "Other" a slate remainder */
const EXP_COLORS = ["var(--od-seq-5)", "var(--od-seq-4)", "var(--od-seq-3)", "var(--od-seq-2)", "var(--od-seq-1)", "var(--od-slate-300)"];
/** Money owed by age: lightest for the youngest (brand.md §6.5) */
const AGE_COLORS = ["var(--od-seq-1)", "var(--od-seq-2)", "var(--od-seq-3)", "var(--od-seq-4)"];

const ADVANCE_PATIENTS = ADVANCES.rows.length + ADVANCES.more.count;
const TO_PAY = sum(RECENT_EXPENSES.filter((e) => e.status.startsWith("To pay")).map((e) => e.amount));
const NO_PHOTO = RECENT_EXPENSES.filter((e) => e.warn).length;
const ALL_EXPENSES = [...SEPT_EXPENSES.filter((e) => e.label !== "Other"), ...SEPT_OTHER].sort((a, b) => b.value - a.value);
/** The recent expenses by how they were paid (from their status words) */
const PAID_HOW = (() => {
  const by = new Map<string, number>();
  for (const e of RECENT_EXPENSES) {
    const key = e.status.startsWith("To pay") ? "To pay" : e.status.replace(/^Paid, /, "Paid by ");
    by.set(key, (by.get(key) ?? 0) + e.amount);
  }
  return [...by.entries()].map(([label, value]) => ({ label, value }));
})();

function KpiTile({
  r,
  tone = "white",
  label,
  value,
  sub,
  side,
  valueSide,
  pp,
  at,
  style,
  box,
}: {
  r: Rect;
  tone?: "white" | "peri" | "mint";
  label: ReactNode;
  value: ReactNode;
  sub?: ReactNode;
  side?: ReactNode;
  /** beside the figure, on the right (the profit tile's switch) */
  valueSide?: ReactNode;
  pp: number;
  at: number;
  style?: CSSProperties;
  box?: string;
}) {
  return (
    <div className={cx(o.kpi, tone === "peri" && o.kpiPeri, tone === "mint" && o.kpiMint)} style={mix(abs(r), rise(pp, at), style)} data-box={box}>
      <div className={o.kpiHead}>
        <span className={o.kpiLabel}>{label}</span>
        {side}
      </div>
      <div className={o.kpiValue}>
        {value}
        {valueSide && <span className={o.kpiValueSide}>{valueSide}</span>}
      </div>
      {sub && <p className={o.kpiSub}>{sub}</p>}
    </div>
  );
}

function SharesRows({ compact }: { compact?: boolean }) {
  return (
    <ul className={cx(o.shares, compact && o.sharesCompact)}>
      {SHARES.rows.map((r) => {
        const key = (Object.keys(DENTISTS) as (keyof typeof DENTISTS)[]).find((k) => DENTISTS[k].name === r.dentist);
        const d = key ? DENTISTS[key] : undefined;
        return (
          <li key={r.dentist} className={o.shareRow}>
            <Avatar initials={d?.initials ?? initialsOf(r.dentist)} tint={d?.tint ?? "slate"} size={compact ? 22 : 30} />
            <span className={o.shareName}>{r.dentist}</span>
            <span className={o.shareOf}>
              {r.pct}% of <Inr value={r.of} />
            </span>
            <Inr value={r.amount} className={o.shareAmt} />
            <span className={o.linkBtn}>
              <FileText aria-hidden strokeWidth={1.75} />
              Payout statement
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function ExpenseTable({ rows = RECENT_EXPENSES }: { rows?: typeof RECENT_EXPENSES }) {
  return (
    <table className={o.expTable}>
      <thead>
        <tr>
          <th>Date</th>
          <th>What</th>
          <th className={o.right}>Amount</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((e) => (
          <tr key={e.date + e.what}>
            <td className={o.expDate}>{e.date}</td>
            <td>
              <span className={o.expWhat}>{e.what}</span>
              <span className={o.expCat}>
                {e.category}
                {e.warn && (
                  <StatusChip tone="warning" size="s" icon={Camera} dot={false}>
                    {e.warn}
                  </StatusChip>
                )}
              </span>
            </td>
            <td className={o.right}>
              <Inr value={e.amount} className={o.strong} />
            </td>
            <td>
              <StatusChip tone={e.tone} size="s">
                {e.status}
              </StatusChip>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function AccountsOverview({ st, pp, drawK, on, cue }: { st: AccountsState; pp: number; drawK: number; on?: (a: AccountsAction) => void; cue?: TourCue }) {
  // the profit counts on its own key when the tour gives one (it lands as the camera reaches it), else with the donut
  const profitK = cue?.k?.profit ?? drawK;
  const billed = st.view === "billed";
  const profit = billed ? SEPTEMBER.profit : SEPTEMBER.profitCollected;
  const income = billed ? SEPTEMBER.income : SEPTEMBER.collected;
  const ageTotal = sum(AGEING.map((a) => a.value));
  return (
    <>
      <KpiTile
        r={A_TILE(0)}
        label="September income (billed)"
        value={<Inr value={cu(SEPTEMBER.income, pp)} small prop />}
        sub={
          <>
            Collected <Inr value={SEPTEMBER.collected} />
          </>
        }
        pp={pp}
        at={0}
      />
      <KpiTile
        r={A_TILE(1)}
        label="September expenses"
        value={<Inr value={cu(SEPTEMBER.expenses, pp)} small prop />}
        sub={
          <>
            Largest: salaries <Inr value={SEPT_EXPENSES[0].value} />
          </>
        }
        pp={pp}
        at={0.05}
      />
      <KpiTile
        r={A_TILE(2)}
        tone="peri"
        box="profit"
        label="September profit"
        side={
          <Seg
            compact
            items={[
              { key: "billed", label: "Billed" },
              { key: "collected", label: "Collected" },
            ]}
            value={st.view}
            onPick={on ? (v) => on({ type: "view", view: v }) : undefined}
            label="Income on the billed or the collected view"
            box="billedSwitch"
            style={ringFor(cue, "billedSwitch")}
          />
        }
        value={
          <>
            <Inr value={Math.round(countUp(profit, Math.min(profitK, span(pp, 0.06, 0.76))))} small prop />
            <span className={o.kpiPct}>{billed ? SEPTEMBER.profitPct : SEPTEMBER.profitCollectedPct}</span>
          </>
        }
        sub={
          <>
            {billed ? "Income" : "Collected"} <Inr value={income} />, expenses <Inr value={SEPTEMBER.expenses} />
          </>
        }
        pp={pp}
        at={0.1}
        style={ringFor(cue, "profit")}
      />
      <KpiTile
        r={A_TILE(3)}
        tone="mint"
        label="Cash in, October to date"
        value={<Inr value={cu(MONEY.cashInOct, pp)} small prop />}
        sub={
          <>
            To 26 Oct, with <Inr value={MONEY.advancesReceivedOct} /> in advances
          </>
        }
        pp={pp}
        at={0.15}
      />
      <Card
        title="Billed and collected, last 6 months"
        pad={18}
        className={cx(o.tight, o.accChart)}
        style={mix(abs(A_CHART), rise(pp, 0.12))}
        action={
          <Legend
            items={[
              { label: "Billed", color: "var(--od-billed)" },
              { label: "Collected", color: "var(--od-collected)" },
            ]}
          />
        }
      >
        <Bars
          data={SIX_MONTHS.map((m) => ({ label: m.month, values: [m.billed, m.collected] }))}
          series={[
            { label: "Billed", color: "var(--od-billed)" },
            { label: "Collected", color: "var(--od-collected)" },
          ]}
          w={604}
          h={166}
          max={1500000}
          ticks={[0, 500000, 1000000, 1500000]}
          tickLabel={(v) => (v === 0 ? "0" : lakh(v, 0))}
          valueLabel={(v) => inr(v)}
          highlight={5}
          tag="To 26 Oct"
          barW={16}
          gap={3}
          p={span(pp, 0.1, 0.9)}
          legend={false}
          label="Billed and collected, May to October 2026 (October to the 26th), in rupees"
        />
      </Card>
      <Card
        title="Recent expenses"
        pad={18}
        className={cx(o.tight, o.accRecent)}
        style={mix(abs(A_RECENT), rise(pp, 0.18))}
        action={
          <Btn size="s" icon={Plus} label="Add expense: the phone's camera takes the bill photo">
            Add expense
          </Btn>
        }
      >
        <ExpenseTable />
      </Card>
      <Card title="Still to collect and advances" pad={14} className={cx(o.tight, o.owed)} style={mix(abs(A_OWED), rise(pp, 0.14))}>
        <div className={o.owedBody}>
          <div className={o.owedMain}>
            <p className={o.owedValue}>
              <Inr value={cu(MONEY.allOpen, pp)} small prop className={o.owedBig} />
              <span className={o.muted}>still to collect · {MONEY.openBills} open bills</span>
            </p>
            <StackBar
              segments={AGEING.map((a, i) => ({ value: a.value, color: AGE_COLORS[i], label: `${a.label}: ${inr(a.value)}` }))}
              w={300}
              h={10}
              p={drawK}
              label={`Still to collect by age: ${AGEING.map((a) => `${a.label} ${inr(a.value)}`).join(", ")}`}
            />
            <ul className={o.ageKeys}>
              {AGEING.map((a, i) => (
                <li key={a.label}>
                  <span className={o.ageKeyTop}>
                    <i style={{ background: AGE_COLORS[i] }} aria-hidden />
                    {a.short}
                  </span>
                  <Inr value={a.value} className={o.ageKeyVal} />
                </li>
              ))}
            </ul>
            <span className={K.srOnly}>Total {inr(ageTotal)}</span>
          </div>
          <div className={o.advTile}>
            <span className={o.kpiLabel}>Advances held</span>
            <Inr value={cu(MONEY.advancesHeld, pp)} small prop className={o.advBig} />
            <span className={o.advSub}>Held for {ADVANCE_PATIENTS} patients</span>
          </div>
        </div>
      </Card>
      <Card title="September expenses" pad={14} className={cx(o.tight, o.donutCard)} style={mix(abs(A_DONUT), rise(pp, 0.2))}>
        <div className={o.donutBody}>
          <Donut
            segments={SEPT_EXPENSES.map((e, i) => ({ value: e.value, color: EXP_COLORS[i], label: `${e.label} ${inr(e.value)}` }))}
            size={112}
            thickness={17}
            p={drawK}
            label={`September expenses ${inr(SEPTEMBER.expenses)}: ${SEPT_EXPENSES.map((e) => `${e.label} ${inr(e.value)}`).join(", ")}`}
          >
            <span className={o.donutMid}>
              <Inr value={SEPTEMBER.expenses} className={o.donutTotal} />
              <span className={o.donutSub}>in all</span>
            </span>
          </Donut>
          <div className={o.donutLegend}>
            <Legend column items={SEPT_EXPENSES.map((e, i) => ({ label: e.label, color: EXP_COLORS[i], value: <Inr value={e.value} /> }))} />
            <p className={o.otherLine}>Other: {SEPT_OTHER.map((e) => `${e.label.toLowerCase()} ${inr(e.value)}`).join(" · ")}</p>
          </div>
        </div>
      </Card>
      <Card
        title="Visiting dentists' share, September"
        pad={12}
        className={cx(o.tight, o.sharesCard)}
        style={mix(abs(A_SHARES), rise(pp, 0.26))}
        action={
          <span className={o.sharesTotal}>
            <Inr value={SHARES.total} className={o.strong} />
            <StatusChip tone="good" size="s">
              {SHARES.paid}
            </StatusChip>
          </span>
        }
      >
        <SharesRows compact />
      </Card>
      <BoxMark r={A_OWED} name="owed" cue={cue} />
      <BoxMark r={A_DONUT} name="expenses" cue={cue} />
    </>
  );
}

function AccountsExpenses({ pp }: { pp: number }) {
  const max = ALL_EXPENSES[0].value;
  return (
    <>
      <KpiTile r={A_TILE(0)} label="September expenses" value={<Inr value={SEPTEMBER.expenses} small prop />} sub="10 groups, from the ledger" pp={pp} at={0} />
      <KpiTile
        r={A_TILE(1)}
        label="Largest group"
        value={<Inr value={ALL_EXPENSES[0].value} small prop />}
        sub={`${ALL_EXPENSES[0].label}, ${Math.round((ALL_EXPENSES[0].value / SEPTEMBER.expenses) * 100)}% of the month`}
        pp={pp}
        at={0.05}
      />
      <KpiTile r={A_TILE(2)} label="Bills to pay" value={<Inr value={TO_PAY} small prop />} sub="Lab A, by 2 Nov" pp={pp} at={0.1} />
      <KpiTile r={A_TILE(3)} label="Bill photos missing" value={<span className={o.kpiCount}>{NO_PHOTO}</span>} sub="Electricity, Kakkanad, 22 Oct" pp={pp} at={0.15} />
      <Card
        title="Recent expenses"
        sub="October so far · lab bills arrive from lab orders, supplier bills from purchase orders"
        pad={18}
        style={mix(abs({ x: 0, y: 124, w: 640, h: 484 }), rise(pp, 0.12))}
        action={
          <Btn size="s" icon={Plus} label="Add expense: the phone's camera takes the bill photo">
            Add expense
          </Btn>
        }
      >
        <ExpenseTable />
        <div className={o.paidHow}>
          <p className={o.lbl}>How these were paid</p>
          <ul className={o.paidHowList}>
            {PAID_HOW.map((h) => (
              <li key={h.label}>
                <span className={o.muted}>{h.label}</span>
                <Inr value={h.value} className={o.strong} />
              </li>
            ))}
          </ul>
        </div>
      </Card>
      <Card title="September, by group" sub="Drawn to scale, largest first" pad={18} style={mix(abs({ x: 660, y: 124, w: 480, h: 484 }), rise(pp, 0.16))}>
        <ul className={o.hbars}>
          {ALL_EXPENSES.map((e) => (
            <li key={e.label} className={o.hbar}>
              <span className={o.hbarLabel}>{e.label}</span>
              <span className={o.hbarTrack} aria-hidden>
                <i style={{ width: `${((e.value / max) * 100 * easeOutCubic(span(pp, 0.15, 0.85))).toFixed(2)}%` }} />
              </span>
              <Inr value={e.value} className={o.hbarVal} />
            </li>
          ))}
        </ul>
        <p className={o.hbarTotal}>
          In all <Inr value={sum(ALL_EXPENSES.map((e) => e.value))} className={o.strong} />
        </p>
      </Card>
    </>
  );
}

function AccountsPnl({ st, on, pp }: { st: AccountsState; on?: (a: AccountsAction) => void; pp: number }) {
  const billed = st.view === "billed";
  const income = billed ? SEPTEMBER.income : SEPTEMBER.collected;
  const profit = billed ? SEPTEMBER.profit : SEPTEMBER.profitCollected;
  return (
    <>
      <Card
        title="Profit and loss, September 2026"
        sub="One ledger: every figure comes from the same bills, payments and expenses"
        pad={20}
        style={mix(abs({ x: 0, y: 0, w: 640, h: 608 }), rise(pp, 0))}
        action={
          <Seg
            items={[
              { key: "billed", label: "Billed" },
              { key: "collected", label: "Collected" },
            ]}
            value={st.view}
            onPick={on ? (v) => on({ type: "view", view: v }) : undefined}
            label="Income on the billed or the collected view"
          />
        }
      >
        <table className={o.pnl}>
          <tbody>
            <tr className={o.pnlHead}>
              <td>{billed ? "Income, billed" : "Income, collected"}</td>
              <td className={o.right}>
                <Inr value={income} />
              </td>
            </tr>
            {ALL_EXPENSES.map((e) => (
              <tr key={e.label}>
                <td className={o.pnlIndent}>{e.label}</td>
                <td className={o.right}>
                  <Inr value={-e.value} />
                </td>
              </tr>
            ))}
            <tr className={o.pnlSub}>
              <td>Expenses</td>
              <td className={o.right}>
                <Inr value={-SEPTEMBER.expenses} />
              </td>
            </tr>
            <tr className={o.pnlProfit}>
              <td>
                Profit <span className={o.kpiPct}>{billed ? SEPTEMBER.profitPct : SEPTEMBER.profitCollectedPct}</span>
              </td>
              <td className={o.right}>
                <Inr value={profit} />
              </td>
            </tr>
          </tbody>
        </table>
      </Card>
      <Card title="Month by month" sub="Billed and collected; a closed month is locked, and edits need the owner" pad={20} style={mix(abs({ x: 660, y: 0, w: 480, h: 608 }), rise(pp, 0.08))}>
        <table className={o.months}>
          <thead>
            <tr>
              <th>Month</th>
              <th className={o.right}>Billed</th>
              <th className={o.right}>Collected</th>
              <th>Month</th>
            </tr>
          </thead>
          <tbody>
            {SIX_MONTHS.map((m) => (
              <tr key={m.month} className={m.month === "Sep" ? o.monthOn : undefined}>
                <td className={o.strong}>{m.partial ? `${m.month}, to the 26th` : m.month}</td>
                <td className={o.right}>
                  <Inr value={m.billed} />
                </td>
                <td className={o.right}>
                  <Inr value={m.collected} />
                </td>
                <td>
                  {m.partial ? (
                    <StatusChip tone="info" size="s">
                      Open
                    </StatusChip>
                  ) : (
                    <StatusChip tone="neutral" size="s" icon={Lock} dot={false}>
                      Closed
                    </StatusChip>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={o.pnlNote}>
          September&apos;s profit: <Inr value={SEPTEMBER.profit} className={o.strong} /> on the billed view ({SEPTEMBER.profitPct}), <Inr value={SEPTEMBER.profitCollected} className={o.strong} /> on the collected view (
          {SEPTEMBER.profitCollectedPct}).
        </p>
      </Card>
    </>
  );
}

function AccountsShare({ pp }: { pp: number }) {
  return (
    <>
      <Card
        title="Visiting dentists' share, September"
        sub="Each visiting dentist's share of the fees collected for their work"
        pad={22}
        style={mix(abs({ x: 0, y: 0, w: 760, h: 608 }), rise(pp, 0))}
        action={
          <StatusChip tone="good" size="m">
            {SHARES.paid}
          </StatusChip>
        }
      >
        <table className={o.shareTable}>
          <thead>
            <tr>
              <th>Dentist</th>
              <th>Works</th>
              <th className={o.right}>Fees collected</th>
              <th className={o.right}>Share</th>
              <th className={o.right}>Amount</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {SHARES.rows.map((r) => {
              const d = Object.values(DENTISTS).find((x) => x.name === r.dentist);
              return (
                <tr key={r.dentist}>
                  <td>
                    <span className={o.shareWho}>
                      <Avatar initials={d?.initials ?? initialsOf(r.dentist)} tint={d?.tint ?? "slate"} size={30} />
                      <span className={o.strong}>{r.dentist}</span>
                    </span>
                  </td>
                  <td>
                    {d?.work.replace(", visiting", "")}
                    <span className={o.cellSub}>{d?.days}</span>
                  </td>
                  <td className={o.right}>
                    <Inr value={r.of} />
                  </td>
                  <td className={o.right}>{r.pct}%</td>
                  <td className={o.right}>
                    <Inr value={r.amount} className={o.strong} />
                  </td>
                  <td>
                    <span className={o.linkBtn}>
                      <FileText aria-hidden strokeWidth={1.75} />
                      Payout statement
                    </span>
                  </td>
                </tr>
              );
            })}
            <tr className={o.billTotal}>
              <td colSpan={4}>Total, paid 5 Oct</td>
              <td className={o.right}>
                <Inr value={SHARES.total} />
              </td>
              <td />
            </tr>
          </tbody>
        </table>
      </Card>
      <Card title="How a share is worked out" pad={22} style={mix(abs({ x: 780, y: 0, w: 360, h: 608 }), rise(pp, 0.08))}>
        <ol className={o.howList}>
          <li>
            <span className={o.howNo}>1</span>Each visit is billed to the dentist who did the work.
          </li>
          <li>
            <span className={o.howNo}>2</span>When the patient pays, the fee counts as collected for that dentist.
          </li>
          <li>
            <span className={o.howNo}>3</span>At the month&apos;s end, the share is the dentist&apos;s percentage of what was collected.
          </li>
          <li>
            <span className={o.howNo}>4</span>The owner approves it; the payout statement goes to the dentist.
          </li>
        </ol>
        <div className={o.howExample}>
          <p className={o.lbl}>Dr. Ann, September</p>
          <p className={o.howSum}>
            45% of <Inr value={SHARES.rows[0].of} /> = <Inr value={SHARES.rows[0].amount} className={o.strong} />
          </p>
        </div>
      </Card>
    </>
  );
}

function AccountsCash({ pp }: { pp: number }) {
  const cashParts = [
    { label: "New money on October's bills", value: MONEY.newMoneyOct, color: "var(--od-seq-4)" },
    { label: "Advances received", value: MONEY.advancesReceivedOct, color: "var(--od-mint-500)" },
    { label: "On older bills", value: MONEY.collectedOlderOct, color: "var(--od-seq-1)" },
  ];
  const todayColors = ["var(--od-seq-4)", "var(--od-seq-2)", "var(--od-slate-300)"];
  const cash = MONEY.byMethod.find((m) => m.key === "cash")?.value ?? 0;
  return (
    <>
      <Card title="Collected today" sub="By how patients paid" pad={22} style={mix(abs({ x: 0, y: 0, w: 560, h: 292 }), rise(pp, 0))}>
        <Inr value={MONEY.collectedToday} small prop className={o.cashBig} />
        <StackBar segments={MONEY.byMethod.map((m, i) => ({ value: m.value, color: todayColors[i], label: `${m.label} ${inr(m.value)}` }))} w={516} h={12} p={span(pp, 0.1, 0.9)} label={`Collected today ${inr(MONEY.collectedToday)}: ${MONEY.byMethod.map((m) => `${m.label} ${inr(m.value)}`).join(", ")}`} />
        <ul className={o.methods}>
          {MONEY.byMethod.map((m, i) => {
            const I = m.key === "upi" ? Smartphone : m.key === "cash" ? Banknote : CreditCard;
            return (
              <li key={m.key}>
                <i style={{ background: todayColors[i] }} aria-hidden />
                <I aria-hidden strokeWidth={1.75} />
                <span>{m.label}</span>
                <Inr value={m.value} className={o.strong} />
              </li>
            );
          })}
        </ul>
        <p className={o.cashNote}>
          Billed today <Inr value={MONEY.billedToday} /> · expenses entered today <Inr value={MONEY.expensesToday} />
        </p>
      </Card>
      <Card title="Cash in, October to date" sub="Every payment received, from 1 to 26 Oct" pad={22} style={mix(abs({ x: 580, y: 0, w: 560, h: 292 }), rise(pp, 0.06))}>
        <Inr value={MONEY.cashInOct} small prop className={o.cashBig} />
        <StackBar segments={cashParts.map((c) => ({ value: c.value, color: c.color, label: `${c.label} ${inr(c.value)}` }))} w={516} h={12} p={span(pp, 0.1, 0.9)} label={`Cash in, October to date ${inr(MONEY.cashInOct)}`} />
        <ul className={o.methods}>
          {cashParts.map((c) => (
            <li key={c.label}>
              <i style={{ background: c.color }} aria-hidden />
              <span>{c.label}</span>
              <Inr value={c.value} className={o.strong} />
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Day close" sub="The cash drawer, counted against the system" pad={22} style={mix(abs({ x: 0, y: 312, w: 560, h: 296 }), rise(pp, 0.1))}>
        <div className={o.closeRow}>
          <span className={o.closeIcon} aria-hidden>
            <Wallet strokeWidth={1.75} />
          </span>
          <span>
            <span className={o.strong}>Cash recorded today: </span>
            <Inr value={cash} className={o.strong} />
            <span className={o.cellSub}>At closing (7:00 pm) the desk counts the drawer; any difference is recorded with a reason.</span>
          </span>
        </div>
        <div className={o.closeRow}>
          <span className={o.closeIcon} aria-hidden>
            <Lock strokeWidth={1.75} />
          </span>
          <span>
            <span className={o.strong}>Closed days lock. </span>
            <span className={o.cellSub}>Edits to a closed day need the owner, and every change is in the audit trail.</span>
          </span>
        </div>
        <span className={o.closeBtn}>
          <Btn kind="primary" size="m" icon={CircleCheck}>
            Start the day close
          </Btn>
        </span>
      </Card>
      <Card title="Bank, UPI and card" sub="Where today's money lands" pad={22} style={mix(abs({ x: 580, y: 312, w: 560, h: 296 }), rise(pp, 0.14))}>
        <ul className={o.bankList}>
          <li>
            <Landmark aria-hidden strokeWidth={1.75} />
            <span>
              <span className={o.strong}>UPI</span>
              <span className={o.cellSub}>The clinic&apos;s UPI QR on every bill; payments land in the clinic&apos;s bank account</span>
            </span>
            <Inr value={MONEY.byMethod[0].value} className={o.strong} />
          </li>
          <li>
            <CreditCard aria-hidden strokeWidth={1.75} />
            <span>
              <span className={o.strong}>Card</span>
              <span className={o.cellSub}>Settled by the card machine&apos;s bank</span>
            </span>
            <Inr value={MONEY.byMethod[2].value} className={o.strong} />
          </li>
          <li>
            <Banknote aria-hidden strokeWidth={1.75} />
            <span>
              <span className={o.strong}>Cash</span>
              <span className={o.cellSub}>In the drawer until the day close</span>
            </span>
            <Inr value={MONEY.byMethod[1].value} className={o.strong} />
          </li>
        </ul>
      </Card>
    </>
  );
}

function AccountsExport({ pp }: { pp: number }) {
  const what = ["Bills and payments", "Advances", "Expenses", "Dentists' share", "Stock value"];
  return (
    <>
      <Card title="Export to Excel" sub="For your accountant: one file, one sheet for each part" pad={24} style={mix(abs({ x: 0, y: 0, w: 640, h: 608 }), rise(pp, 0))}>
        <p className={o.lbl}>Period</p>
        <div className={o.chipRow}>
          <span className={cx(o.pick, o.pickOn)}>September 2026</span>
          <span className={o.pick}>October to date</span>
          <span className={o.pick}>A date range</span>
        </div>
        <p className={o.lbl}>What goes in</p>
        <ul className={o.exportList}>
          {what.map((w) => (
            <li key={w}>
              <Switch on label={w} />
              <span>{w}</span>
            </li>
          ))}
        </ul>
        <div className={o.exportBtns}>
          <Btn kind="primary" size="l" icon={FileSpreadsheet}>
            Export to Excel
          </Btn>
          <span className={o.muted}>Tally and other formats later, set up with your accountant</span>
        </div>
      </Card>
      <Card title="Last exports" pad={24} style={mix(abs({ x: 660, y: 0, w: 480, h: 608 }), rise(pp, 0.08))}>
        <ul className={o.exportsDone}>
          <li>
            <FileSpreadsheet aria-hidden strokeWidth={1.75} />
            <span>
              <span className={o.strong}>September 2026</span>
              <span className={o.cellSub}>Bills, payments, advances, expenses and shares</span>
            </span>
            <Download aria-hidden strokeWidth={1.75} />
          </li>
          <li>
            <FileSpreadsheet aria-hidden strokeWidth={1.75} />
            <span>
              <span className={o.strong}>August 2026</span>
              <span className={o.cellSub}>Bills, payments, advances, expenses and shares</span>
            </span>
            <Download aria-hidden strokeWidth={1.75} />
          </li>
        </ul>
      </Card>
    </>
  );
}

/**
 * Screen 8, accounts (/accounts), the Accounts and stock login: income,
 * expenses and profit (billed or collected), cash in, the founder's still to
 * collect beside the advances held, September's expenses and each visiting
 * dentist's share. The tabs show their first view.
 */
export function AccountsPage({ p, s, on, cue }: ScreenProps<AccountsState, AccountsAction>) {
  const state = s ?? ACCOUNTS_DEFAULT;
  const pp = p ?? 1;
  const drawK = cue?.k?.draw ?? span(pp, 0.1, 0.9);
  return (
    <>
      <TopBar
        kicker="Kakkanad · September and October to date"
        title="Accounts"
        search="Search bills, payments or expenses"
        user="accounts"
        extra={
          <PillTabs items={ACC_TABS} active={state.tab} onSelect={on ? (key) => on({ type: "tab", tab: key as AccountsTab }) : undefined} equal={false} label="Accounts" cue={cue} />
        }
        branch="Kakkanad"
        cue={cue}
      />
      <PageBody>
        {state.tab === "overview" && <AccountsOverview st={state} pp={pp} drawK={drawK} on={on} cue={cue} />}
        {state.tab === "expenses" && <AccountsExpenses pp={pp} />}
        {state.tab === "pnl" && <AccountsPnl st={state} on={on} pp={pp} />}
        {state.tab === "share" && <AccountsShare pp={pp} />}
        {state.tab === "cash" && <AccountsCash pp={pp} />}
        {state.tab === "export" && <AccountsExport pp={pp} />}
      </PageBody>
    </>
  );
}

/* ———————————————— Screen 9: stock ———————————————— */

export type StockState = {
  /** the low items on the draft order (the low-stock rule, AR-23, adds both; the viewer can take one off and add it back) */
  inOrder: readonly string[];
};
export type StockAction = { type: "addToOrder"; id: string } | { type: "removeFromOrder"; id: string };

export const STOCK_DEFAULT: StockState = { inOrder: ["composite-a2", "rotary-files"] };

const LOW_IDS: readonly string[] = STOCK_ITEMS.filter((i) => stockStatus(i).label !== "OK").map((i) => i.id);
const ORDER_LINES = DRAFT_ORDER.lines.map((l) => ({ ...l, id: STOCK_ITEMS.find((i) => i.item === l.item)?.id ?? l.item }));

export function stockReduce(state: StockState, action: StockAction): StockState {
  switch (action.type) {
    case "addToOrder":
      return LOW_IDS.includes(action.id) && !state.inOrder.includes(action.id) ? { ...state, inOrder: [...state.inOrder, action.id] } : state;
    case "removeFromOrder":
      return { ...state, inOrder: state.inOrder.filter((x) => x !== action.id) };
    default:
      return state;
  }
}

/* The page's boxes, page-relative */
const S_TILE = (i: number): Rect => ({ x: i * 290, y: 0, w: 270, h: 104 });
const S_TABLE: Rect = { x: 0, y: 124, w: 700, h: 392 };
const S_KITS: Rect = { x: 0, y: 532, w: 700, h: 76 };
const S_FIRST: Rect = { x: 720, y: 124, w: 420, h: 222 };
const S_ORDER: Rect = { x: 720, y: 362, w: 420, h: 246 };
/** Table rows: the head at 50 (26 tall), then 25 a row; the batches from 48, 40 tall with a 5 gap */
const ROW_Y0 = 76;
const ROW_H = 25;
const BATCH_Y0 = 48;
const BATCH_H = 40;
const BATCH_GAP = 5;

/** Zoom and ring targets on the 1280 x 760 canvas (plan §8.4 scene 10) */
export const STOCK_BOXES: Record<string, Box> = {
  table: canvasBox(S_TABLE),
  useFirst: canvasBox(S_FIRST),
  "row-composite-a2": canvasBox({ x: 18, y: ROW_Y0 + ROW_H * STOCK_ITEMS.findIndex((i) => i.id === "composite-a2"), w: 664, h: ROW_H }, S_TABLE.x, S_TABLE.y),
  "batch-la2409": canvasBox({ x: 16, y: BATCH_Y0 + (BATCH_H + BATCH_GAP) * EXPIRING.findIndex((b) => b.batch === "LA2409"), w: 388, h: BATCH_H }, S_FIRST.x, S_FIRST.y),
  draftOrder: canvasBox(S_ORDER),
};

/**
 * Screen 9, stock (/stock), the Accounts and stock login: what it's worth,
 * what expires first, what is low and the draft order; the stock table with
 * a status chip on every row; kits per procedure and implant lots under it.
 * "Add to order" on a low item puts it on the draft order (and "In order"
 * takes it off again).
 */
export function StockPage({ p, s, on, cue }: ScreenProps<StockState, StockAction>) {
  const state = s ?? STOCK_DEFAULT;
  const pp = p ?? 1;
  const amber = cue?.k?.amber;
  const orderK = cue?.k?.order ?? 1;
  const lines = ORDER_LINES.filter((l) => !LOW_IDS.includes(l.id) || state.inOrder.includes(l.id));
  const total = sum(lines.map((l) => l.qty * l.price));
  const first = EXPIRING[0];
  const low = STOCK_ITEMS.filter((i) => LOW_IDS.includes(i.id));
  return (
    <>
      <TopBar
        kicker="Kakkanad · medicines and materials, by batch"
        title="Stock"
        search="Search items, batches or orders"
        user="accounts"
        branch="Kakkanad"
        action={{ label: "Add item", id: "addItem" }}
        cue={cue}
      />
      <PageBody>
        <KpiTile r={S_TILE(0)} tone="peri" label="Stock value" value={<Inr value={cu(STOCK.value, pp)} small prop />} sub="At cost, Kakkanad" pp={pp} at={0} />
        <KpiTile
          r={S_TILE(1)}
          label="Expiring within 30 days"
          value={
            <>
              <span className={o.kpiCount}>{STOCK.expiringCount}</span>
              <span className={o.kpiUnit}>batches</span>
            </>
          }
          sub={`First: ${first.item.toLowerCase()}, ${first.expires}`}
          pp={pp}
          at={0.05}
        />
        <KpiTile
          r={S_TILE(2)}
          label="Low"
          value={
            <>
              <span className={o.kpiCount}>{STOCK.lowCount}</span>
              <span className={o.kpiUnit}>items</span>
            </>
          }
          sub={low.map((i) => (i === low[0] ? i.item : i.item.charAt(0).toLowerCase() + i.item.slice(1))).join(" · ")}
          pp={pp}
          at={0.1}
        />
        <KpiTile
          r={S_TILE(3)}
          label="Orders"
          value={
            <>
              <span className={o.kpiCount}>1</span>
              <span className={o.kpiUnit}>draft</span>
            </>
          }
          sub={`${DRAFT_ORDER.number} · ${inr(total)} ${DRAFT_ORDER.tax}`}
          pp={pp}
          at={0.15}
        />

        <div className={o.stockCard} style={mix(abs(S_TABLE), rise(pp, 0.12), ringFor(cue, "table"))} data-box="table">
          <div className={o.stockHead}>
            <p className={o.cardTitle}>Medicines and materials</p>
            <span className={o.muted}>Generic names · status against each reorder level</span>
            <span className={o.noteSpacer} />
            <span className={o.groupPick}>
              All groups
              <ChevronRight aria-hidden strokeWidth={1.75} />
            </span>
          </div>
          <table className={o.stockTable}>
            <thead>
              <tr>
                <th>Item</th>
                <th>Group</th>
                <th className={o.right}>In stock</th>
                <th className={cx(o.right, o.thTwo)}>Reorder level</th>
                <th>Status</th>
                <th>Last used</th>
                <th>
                  <span className={K.srOnly}>Order</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {STOCK_ITEMS.map((it) => {
                const stt = stockStatus(it);
                const isLow = LOW_IDS.includes(it.id);
                const inOrder = state.inOrder.includes(it.id);
                const rid = `row-${it.id}`;
                return (
                  <tr key={it.id} className={cx(isLow && o.rowLow)} data-box={it.id === "composite-a2" ? "row-composite-a2" : undefined} style={ringOf(cue, rid) ? { ...ringStyle(1), outlineOffset: px(-1) } : undefined}>
                    <td>
                      <span className={o.itemName}>{it.item}</span>
                      {it.pack && <span className={o.itemPack}> {it.pack}</span>}
                      {it.note && <span className={o.itemNote}>{it.note}</span>}
                    </td>
                    <td className={o.muted}>{it.group}</td>
                    <td className={o.right}>
                      <span className={cx(o.qty, isLow && o.qtyLow)}>{it.inStock}</span>
                      <span className={o.unit}> {it.unit}</span>
                    </td>
                    <td className={cx(o.right, o.muted)}>{it.reorder}</td>
                    <td>
                      <StatusChip tone={stt.tone} size="s">
                        {stt.label}
                      </StatusChip>
                    </td>
                    <td className={o.muted}>{it.lastUsed.replace(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) /, "")}</td>
                    <td className={o.right}>
                      {isLow && (
                        <Press
                          className={cx(o.orderBtn, inOrder && o.orderBtnOn)}
                          onClick={on ? () => on(inOrder ? { type: "removeFromOrder", id: it.id } : { type: "addToOrder", id: it.id }) : undefined}
                          pressed={on ? inOrder : undefined}
                          label={on ? (inOrder ? `${it.item} is on the draft order: take it off` : `Add ${it.item} to the draft order`) : undefined}
                        >
                          {inOrder ? <Check aria-hidden strokeWidth={2} /> : <Plus aria-hidden strokeWidth={2} />}
                          {inOrder ? "In order" : "Add to order"}
                        </Press>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className={o.kits} style={mix(abs(S_KITS), rise(pp, 0.2))}>
          <div className={o.kitPart}>
            <span className={o.kitIcon} aria-hidden>
              <Package strokeWidth={1.75} />
            </span>
            <span>
              <span className={o.kitTitle}>Kits per procedure</span>
              <span className={o.kitText}>{STOCK.kits}, so stock goes down when the dentist marks the work done.</span>
            </span>
          </div>
          <span className={o.kitRule} aria-hidden />
          <div className={o.kitPart}>
            <span className={o.kitIcon} aria-hidden>
              <ScanLine strokeWidth={1.75} />
            </span>
            <span>
              <span className={o.kitTitle}>Implant lots, traceable both ways</span>
              <span className={o.kitText}>{STOCK.implantLot}</span>
            </span>
          </div>
        </div>

        <div className={o.firstCard} style={mix(abs(S_FIRST), rise(pp, 0.16))}>
          <div className={o.sideHead}>
            <p className={o.cardTitle}>Use these first</p>
            <span className={o.muted}>First to expire, first out</span>
          </div>
          <ul className={o.batches}>
            {EXPIRING.map((b) => {
              const isLa = b.batch === "LA2409";
              const a = isLa && amber !== undefined ? easeOutCubic(span(amber, 0.2, 0.8)) : 1;
              return (
                <li key={b.batch} className={o.batch} data-box={isLa ? "batch-la2409" : undefined} style={isLa ? ringFor(cue, "batch-la2409") : undefined}>
                  <span className={o.batchIcon} aria-hidden>
                    <Syringe strokeWidth={1.75} />
                  </span>
                  <span className={o.batchBody}>
                    <span className={o.batchItem}>{b.item}</span>
                    <span className={o.batchMeta}>
                      Batch {b.batch} · {b.qty} · expires {b.expires}
                    </span>
                  </span>
                  <span className={o.batchChip}>
                    {a < 1 && (
                      <span className={o.chipUnder} style={{ opacity: Math.round((1 - a) * 1000) / 1000 }}>
                        <StatusChip tone="neutral" size="s">
                          {b.daysLeft} days left
                        </StatusChip>
                      </span>
                    )}
                    <span style={a < 1 ? { opacity: Math.round(a * 1000) / 1000 } : undefined}>
                      <StatusChip tone="warning" size="s">
                        {b.daysLeft} days left
                      </StatusChip>
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
          <p className={o.expiredNote}>
            <StatusChip tone="critical" size="s">
              Expired
            </StatusChip>
            An expired batch shows red and can&apos;t be used or dispensed.
          </p>
        </div>
        <BoxMark r={S_FIRST} name="useFirst" cue={cue} />

        <div className={o.orderCard} style={mix(abs(S_ORDER), rise(pp, 0.22), orderK < 1 ? land(orderK, 40) : undefined)}>
          <div className={o.sideHead}>
            <p className={o.cardTitle}>Draft order {DRAFT_ORDER.number}</p>
            <StatusChip tone="neutral" size="s">
              Draft
            </StatusChip>
          </div>
          <p className={o.orderTo}>To {DRAFT_ORDER.supplier}</p>
          <ul className={o.orderLines}>
            {lines.map((l) => (
              <li key={l.id} className={o.orderLine}>
                <span className={o.orderItem}>
                  {l.item}{" "}
                  <span className={o.orderQty}>
                    {l.qty} {l.unit} × {inr(l.price)}
                  </span>
                </span>
                <Inr value={l.qty * l.price} className={o.strong} />
              </li>
            ))}
          </ul>
          <p className={o.orderTotal}>
            <span>
              <Inr value={total} className={o.orderSum} /> <span className={o.muted}>{DRAFT_ORDER.tax}</span>
            </span>
            <span className={o.orderNote}>
              <Truck aria-hidden strokeWidth={1.75} />
              Low stock adds items here
            </span>
          </p>
          <div className={o.orderBtns}>
            <Btn kind="primary" size="s" icon={Send} label="Send: a PDF by WhatsApp or email">
              Send
            </Btn>
            <span className={o.muted}>PDF by WhatsApp or email</span>
            <span className={o.noteSpacer} />
            <Btn size="s" icon={PackageCheck} label={DRAFT_ORDER.receive}>
              Receive
            </Btn>
          </div>
          <p className={o.receiveNote}>On arrival, Receive asks for each batch number and expiry date.</p>
        </div>
        <BoxMark r={S_ORDER} name="draftOrder" cue={cue} />
      </PageBody>
    </>
  );
}

