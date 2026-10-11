/**
 * Odanta screen 10, the patient app (plan §3.5, §4.3 screen 10, §4.4 row 10,
 * §8.4 scene 13; screens.md §5.7, §5.17): Athira Varghese's phone, 390 x 844
 * design pixels, under the clinic's own name and logo ("Sample Dental Clinic"
 * with a plain tooth tile, never Odanta's mark), on the kit's flat band, with
 * white cards and the bottom tabs Home · Visits · Bills · Records · Profile.
 *
 * Render it inside the phone frame and the phone canvas:
 *
 *   <PhoneFrame>
 *     <OdantaRoot canvas="phone" label="Sample screen: Odanta Patient app (sample data)">
 *       <PatientAppScreen uid="pa" s={state} on={dispatch} />
 *     </OdantaRoot>
 *   </PhoneFrame>
 *
 * Pure and server-safe (no hooks): the viewer holds the state
 * (PATIENT_APP_DEFAULT, patientAppReduce); print and the tour pass none.
 *
 * The tour (scene 13) drives it through `cue`; it never needs `s`:
 *   cue.k.tab   0 = Home, 1 = Records, 2 = Bills. A fraction is the move
 *               between two tabs (1.4 = 40% of the way from Records to
 *               Bills), eased: a fade-through, the outgoing body and title
 *               fading out and sliding 16 px left over the first half, the
 *               incoming ones fading in from 16 px right over the second;
 *               the bottom tab switches at the halfway point.
 *   cue.k.tap   the press on the next visit's Confirm: above 0 and below 1
 *               the button is held down; from 0.5 it reads "Confirmed" with
 *               a check (the tour runs it 0 to 1 over its tap, about 0.2 s).
 *   cue.ring    ids it may ring: "nextVisit", "confirm", "prescription",
 *               "bill", "pay", and the kit's bottom tabs "ptab-home",
 *               "ptab-records", "ptab-bills" (any "ptab-<tab>").
 *   cue.cursor  the tour's arrow, drawn over the phone in its design pixels.
 * `p` (0 to 1) lets the cards rise in one after another; 1 is settled.
 * PATIENT_APP_BOXES holds the zoom targets and the cursor's targets.
 *
 * What the app never shows (plan §3.5): clinical notes, other patients,
 * anything that reads an X-ray (the X-ray is a drawn placeholder tile). The
 * clinic's number is plain text, masked like every sample number; there are
 * no tel:, mailto: or WhatsApp links. "Sample data" sits on every view.
 */
import type { CSSProperties, ReactNode } from "react";
import {
  Bell,
  Bookmark,
  BookmarkCheck,
  CalendarCheck,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronRight,
  CircleCheck,
  Clock,
  Download,
  FileSignature,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Pill,
  QrCode,
  ReceiptIndianRupee,
  Share2,
  Trash2,
  TriangleAlert,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import {
  Accent,
  Avatar,
  Btn,
  Chip,
  IconBtn,
  Inr,
  MaskedPhone,
  PhoneShell,
  SampleBadge,
  StatusChip,
  Switch,
  TourCursor,
  WarnBox,
  cx,
  kitStyles,
  px,
  ringOf,
  ringStyle,
  rise,
  slotClass,
  type Box,
  type ScreenProps,
  type TourCue,
} from "./kit";
import { WeekStrip } from "./charts";
import {
  ATHIRA,
  ATHIRA_BILL,
  ATHIRA_PLAN,
  ATHIRA_RX,
  ATHIRA_VISITS,
  BRANCHES,
  CLINIC,
  DENTISTS,
  EMERGENCY,
  LAB_CASES,
  PATIENTS,
  PATIENT_APP,
  TODAY,
  VISITS,
  VISIT_STATUS,
  initialsOf,
  tintOf,
  type Slot,
} from "./data";
import { addDays, clamp01, dayMonth, daysBetween, dowName, easeInOutCubic, indian, monthName, parseDay, t12 } from "./format";
import css from "./phone.module.css";

/* ———————————————— State, actions, the reducer (§4.4 row 10, plus the app's own small moves) ———————————————— */

export type PatientAppTab = "home" | "visits" | "bills" | "records" | "profile";
/** A reason chip on Book a visit; "urgent" is "Pain or a broken tooth" (it says "Call the clinic now") */
export type BookReason = (typeof PATIENT_APP.book.reasons)[number] | "urgent";
export type BookDentist = "any" | "nisha" | "joel" | "sara";
export type ReminderKey = "whatsapp" | "sms" | "email" | "offers";

export type PatientAppState = {
  /** The bottom tab */
  tab: PatientAppTab;
  /** A page over the tab (Book a visit, from Home's tile), with a back button */
  page: "book" | null;
  /** Confirm on the next visit pressed: "Confirmed" with a check */
  confirmed: boolean;
  /** Visits: "Add to my calendar" pressed */
  calendar: boolean;
  /** Records: the prescription saved to the phone */
  saved: boolean;
  /** The clinic's UPI QR sheet (Pay, Pay balance) */
  pay: boolean;
  book: { reason: BookReason; dentist: BookDentist; day: string; time: string | null; requested: boolean };
  /** Profile: reminder channels, and offers and news (separate, off by default) */
  reminders: Record<ReminderKey, boolean>;
};

export type PatientAppAction =
  | { type: "tab"; tab: PatientAppTab }
  | { type: "confirm" }
  | { type: "book" }
  | { type: "back" }
  | { type: "reason"; reason: BookReason }
  | { type: "dentist"; dentist: BookDentist }
  | { type: "day"; iso: string }
  | { type: "time"; time: string }
  | { type: "request" }
  | { type: "pay" }
  | { type: "closePay" }
  | { type: "calendar" }
  | { type: "save" }
  | { type: "toggle"; key: ReminderKey };

export const PATIENT_APP_DEFAULT: PatientAppState = {
  tab: "home",
  page: null,
  confirmed: false,
  calendar: false,
  saved: false,
  pay: false,
  book: { reason: "Check-up", dentist: "any", day: PATIENT_APP.book.days[1], time: PATIENT_APP.book.times[0], requested: false },
  reminders: { whatsapp: true, sms: true, email: false, offers: false },
};

export function patientAppReduce(st: PatientAppState, a: PatientAppAction): PatientAppState {
  switch (a.type) {
    case "tab":
      return { ...st, tab: a.tab, page: null, pay: false };
    case "confirm":
      return { ...st, confirmed: true };
    case "book":
      return { ...st, page: "book", pay: false, book: { ...st.book, requested: false } };
    case "back":
      return { ...st, page: null };
    case "reason":
      return { ...st, book: { ...st.book, reason: a.reason, requested: false } };
    case "dentist":
      return { ...st, book: { ...st.book, dentist: a.dentist, requested: false } };
    case "day":
      return { ...st, book: { ...st.book, day: a.iso, requested: false } };
    case "time":
      return { ...st, book: { ...st.book, time: a.time, requested: false } };
    case "request":
      return st.book.reason === "urgent" || !st.book.time ? st : { ...st, book: { ...st.book, requested: true } };
    case "pay":
      return { ...st, pay: true };
    case "closePay":
      return { ...st, pay: false };
    case "calendar":
      return { ...st, calendar: true };
    case "save":
      return { ...st, saved: !st.saved };
    case "toggle":
      return { ...st, reminders: { ...st.reminders, [a.key]: !st.reminders[a.key] } };
  }
}

/**
 * Zoom and cursor targets on the 390 x 844 phone canvas, in design pixels
 * (measured in Chrome on /dev/dental-phone): `nextVisit` on Home, the
 * `prescription` card on Records, the `bill` card on Bills (the three the
 * tour names); inside the tall prescription card, its two medicines
 * (`rx-meds`) and PDF, Share and Save (`rx-actions`) for a closer shot; and
 * for the cursor the next visit's `confirm`, Bills' `pay` and the bottom tabs.
 */
export const PATIENT_APP_BOXES: Record<string, Box> = {
  nextVisit: { x: 16, y: 156, w: 358, h: 185 },
  confirm: { x: 32, y: 285, w: 113, h: 40 },
  prescription: { x: 16, y: 156, w: 358, h: 431 },
  "rx-meds": { x: 32, y: 292, w: 326, h: 117 },
  "rx-actions": { x: 32, y: 523, w: 326, h: 48 },
  bill: { x: 16, y: 156, w: 358, h: 262 },
  pay: { x: 32, y: 331, w: 326, h: 48 },
  "tab-home": { x: 14, y: 773, w: 66, h: 47 },
  "tab-visits": { x: 88, y: 773, w: 66, h: 47 },
  "tab-bills": { x: 162, y: 773, w: 66, h: 47 },
  "tab-records": { x: 236, y: 773, w: 66, h: 47 },
  "tab-profile": { x: 310, y: 773, w: 66, h: 47 },
};

/* ———————————————— Small pieces ———————————————— */

type On = ((a: PatientAppAction) => void) | undefined;

/** A real <button> when the viewer gives it something to do, else an inert span (print, the tour) */
function Tap({
  onClick,
  label,
  className,
  style,
  children,
  pressed,
}: {
  onClick?: () => void;
  label?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
  pressed?: boolean;
}) {
  return onClick ? (
    <button type="button" className={className} style={style} onClick={onClick} aria-label={label} aria-pressed={pressed}>
      {children}
    </button>
  ) : (
    <span className={className} style={style} aria-label={label} role={label ? "img" : undefined}>
      {children}
    </span>
  );
}

/** The clinic's logo: a plain line tooth on a white tile (a stand-in for the clinic's own; never Odanta's mark) */
function ClinicLogo({ large }: { large?: boolean }) {
  return (
    <span className={cx(css.logo, large && css.logoL)} aria-hidden>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round">
        <path d="M8 3.2c-2.7 0-4.6 2-4.6 4.9 0 2.2.9 3.5 1.4 5.4.6 2.4.7 7.3 3 7.3 2 0 1.9-5 4.2-5s2.2 5 4.2 5c2.3 0 2.4-4.9 3-7.3.5-1.9 1.4-3.2 1.4-5.4 0-2.9-1.9-4.9-4.6-4.9-1.8 0-2.8 1-4 1s-2.2-1-4-1Z" />
      </svg>
    </span>
  );
}

function ClinicRow() {
  return (
    <div className={css.clinicRow}>
      <ClinicLogo />
      <span className={css.clinicText}>
        <span className={css.clinicName}>{CLINIC.name}</span>
        <span className={css.clinicPlace}>{CLINIC.place}</span>
      </span>
      <SampleBadge />
    </div>
  );
}

/** English · മലയാളം as a two-part label: English is on; no Malayalam text this release */
function LangLabel() {
  return (
    <span className={css.seg} role="img" aria-label="Language: English (Malayalam also offered)">
      <span className={cx(css.segItem, css.segOn)}>{PATIENT_APP.profile.languages[0]}</span>
      <span className={cx(css.segItem, kitStyles.ml)} lang="ml">
        {PATIENT_APP.profile.languages[1]}
      </span>
    </span>
  );
}

const rupees = (n: number) => `₹${indian(n)}`;

/** "12 Oct" and "19 Oct" → "12 and 19 Oct" */
function joinDays(days: readonly string[]): string {
  if (days.length < 2) return days[0] ?? "";
  const mon = days.map((d) => d.split(" ").slice(1).join(" "));
  if (mon.every((m) => m === mon[0])) return `${days.slice(0, -1).map((d) => d.split(" ")[0]).join(", ")} and ${days[days.length - 1]}`;
  return `${days.slice(0, -1).join(", ")} and ${days[days.length - 1]}`;
}

const NEXT = ATHIRA.next;
const TOOTH = PATIENT_APP.treatment.tooth;
const DAYS_TO_NEXT = daysBetween(TODAY.iso, NEXT.iso);
/** When each treatment step happened (the visits list) or will (the next visit) */
const STEP_WHEN = [
  joinDays(
    ATHIRA_VISITS.filter((v) => v.what.startsWith("Root canal"))
      .map((v) => v.date)
      .reverse(),
  ),
  ATHIRA_VISITS.find((v) => v.what.startsWith("Crown prep"))?.date ?? "",
  NEXT.date,
];
const TITLES: Record<PatientAppTab, ReactNode> = {
  home: (
    <>
      Hi <Accent>{ATHIRA.first}</Accent>
    </>
  ),
  visits: "Your visits",
  bills: "Bills",
  records: "Records",
  profile: "Profile",
};
const TITLE_WORDS: Record<PatientAppTab, string> = { home: PATIENT_APP.greeting, visits: "Your visits", bills: "Bills", records: "Records", profile: "Profile" };

/* ———————————————— The tour's tab moves ———————————————— */

const TOUR_TABS: readonly PatientAppTab[] = ["home", "records", "bills"];

type Phase = { from: PatientAppTab; to: PatientAppTab | null; e: number };

function phaseOf(st: PatientAppState, cue?: TourCue): Phase {
  const k = cue?.k?.tab;
  if (k === undefined) return { from: st.tab, to: null, e: 0 };
  const x = Math.min(TOUR_TABS.length - 1, Math.max(0, k));
  const i = Math.floor(x);
  const f = x - i;
  if (f < 0.002 || i >= TOUR_TABS.length - 1) return { from: TOUR_TABS[Math.min(TOUR_TABS.length - 1, Math.round(x))], to: null, e: 0 };
  return { from: TOUR_TABS[i], to: TOUR_TABS[i + 1], e: easeInOutCubic(f) };
}

/** The layers a phase draws: one, or two in a fade-through (outgoing slides left, incoming from the right) */
function layersOf(ph: Phase): { tab: PatientAppTab; style?: CSSProperties; hidden?: boolean }[] {
  if (!ph.to) return [{ tab: ph.from }];
  const e = ph.e;
  // the outgoing body fades out over the first half of the move and the incoming one in over the second: no double exposure
  const out = 1 - clamp01(e / 0.5);
  const inn = clamp01((e - 0.5) / 0.5);
  return [
    { tab: ph.from, style: { opacity: Math.round(out * 1000) / 1000, transform: `translateX(${px(-16 * e)})` }, hidden: e >= 0.5 },
    { tab: ph.to, style: { opacity: Math.round(inn * 1000) / 1000, transform: `translateX(${px(16 * (1 - e))})` }, hidden: e < 0.5 },
  ];
}

/* ———————————————— The header on the band ———————————————— */

function Header({ ph, on }: { ph: Phase; on: On }) {
  return (
    <div className={css.head}>
      <ClinicRow />
      <div className={css.titleRow}>
        <span className={css.titleStage}>
          {layersOf(ph).map((L) => (
            <span key={L.tab} className={css.title} style={L.style} aria-hidden={L.hidden || undefined}>
              {TITLES[L.tab]}
            </span>
          ))}
        </span>
        <IconBtn icon={Bell} label="Notifications: 1 new" size={36} dot />
        <Tap className={css.me} onClick={on && (() => on({ type: "tab", tab: "profile" }))} label={`Profile: ${ATHIRA.name}`}>
          <Avatar initials={ATHIRA.initials} tint="rose" size={36} />
        </Tap>
      </div>
    </div>
  );
}

/* ———————————————— Home ———————————————— */

type Ctx = { uid: string; p: number; st: PatientAppState; on: On; cue?: TourCue; confirmed: boolean; pressed: boolean };

/** The next visit's three buttons sit in fixed columns: less side padding, so "Confirmed" fits where "Confirm" was */
const ROW_BTN: CSSProperties = { paddingLeft: px(10), paddingRight: px(10) };

function ConfirmBtn({ c }: { c: Ctx }) {
  const ring = ringOf(c.cue, "confirm") || ringOf(c.cue, "confirmBtn");
  const style: CSSProperties = { ...ROW_BTN, ...(c.pressed ? { transform: "scale(0.95)" } : undefined), ...ringStyle(ring) };
  if (c.confirmed) {
    return (
      <span role="status" className={css.confirmed} style={{ display: "grid" }}>
        <Btn kind="mint" size="l" icon={Check} block style={style}>
          {PATIENT_APP.confirmed}
        </Btn>
      </span>
    );
  }
  return (
    <Btn kind="primary" size="l" block onClick={c.on && (() => c.on?.({ type: "confirm" }))} label={`Confirm your visit on ${NEXT.day} ${NEXT.date}, ${NEXT.time}`} style={style}>
      Confirm
    </Btn>
  );
}

function NextVisit({ c }: { c: Ctx }) {
  const id = `${c.uid}-next`;
  return (
    <section className={css.next} aria-labelledby={id} style={{ ...rise(c.p, 0), ...ringStyle(ringOf(c.cue, "nextVisit")) }}>
      <div className={css.nextTop}>
        <p className={css.nextLabel} id={id}>
          {NEXT.label}
        </p>
        <span className={css.whiteChip}>
          <Clock aria-hidden strokeWidth={1.75} />
          In {DAYS_TO_NEXT} days
        </span>
      </div>
      <p className={css.nextDate}>{NEXT.date}</p>
      <p className={css.nextLine}>{PATIENT_APP.nextLine}</p>
      <div className={css.nextActions}>
        <ConfirmBtn c={c} />
        <Btn kind="white" size="l" block style={ROW_BTN}>
          Change
        </Btn>
        <Btn kind="white" size="l" icon={MapPin} block style={ROW_BTN}>
          Directions
        </Btn>
      </div>
    </section>
  );
}

function Treatment({ c }: { c: Ctx }) {
  const id = `${c.uid}-treat`;
  return (
    <section className={css.card} aria-labelledby={id} style={rise(c.p, 0.1)}>
      <div className={css.cardHead}>
        <p className={css.cardTitle} id={id}>
          {PATIENT_APP.treatment.title}
        </p>
        <Chip>Tooth {TOOTH}</Chip>
      </div>
      <div className={css.stepsWrap}>
        <span className={cx(css.stepLine, css.stepLineDone)} aria-hidden />
        <span className={cx(css.stepLine, css.stepLineNext)} aria-hidden />
        <ol className={css.steps}>
          {PATIENT_APP.treatment.steps.map((step, i) => (
            <li key={step.label} className={css.step}>
              <span className={cx(css.stepDisc, step.state === "done" ? css.stepDone : css.stepNext)} aria-hidden>
                {step.state === "done" ? <Check strokeWidth={2.25} /> : i + 1}
              </span>
              <span className={css.stepLabel}>{step.label}</span>
              <span className={css.stepWhen}>
                {step.state === "next" ? `Next, ${STEP_WHEN[i]}` : STEP_WHEN[i]}
                <span className={kitStyles.srOnly}>{step.state === "done" ? ", done" : ""}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <p className={css.lab}>
        <span className={css.labIcon} aria-hidden>
          <FlaskConical strokeWidth={1.75} />
        </span>
        {PATIENT_APP.lab}
      </p>
    </section>
  );
}

function Balance({ c }: { c: Ctx }) {
  const b = PATIENT_APP.bill;
  return (
    <section className={cx(css.card, css.balance)} aria-label={`Balance ${rupees(b.balance)} due ${PATIENT_APP.balance.due}`} style={rise(c.p, 0.2)}>
      <div>
        <p className={css.balLabel}>Balance</p>
        <p className={css.balAmount}>
          <Inr value={PATIENT_APP.balance.amount} className={css.balFig} prop />
          <span className={css.balDue}>due {PATIENT_APP.balance.due}</span>
        </p>
        <span className={css.bar} aria-hidden>
          <i style={{ width: `${ATHIRA_BILL.paidPct}%` }} />
        </span>
        <p className={css.balNote}>
          Paid {rupees(b.paid)} of {rupees(b.total)}
        </p>
      </div>
      <Btn
        kind="mint"
        size="l"
        icon={QrCode}
        onClick={c.on && (() => c.on?.({ type: "pay" }))}
        label={`Pay ${rupees(b.balance)}`}
        style={{ minWidth: px(84), ...ringStyle(ringOf(c.cue, "pay")) }}
      >
        Pay
      </Btn>
    </section>
  );
}

const TILE_ICON: Record<string, LucideIcon> = {
  Prescriptions: Pill,
  Bills: ReceiptIndianRupee,
  Documents: FileText,
  "Book a visit": CalendarPlus,
  Family: UsersRound,
};
const TILE_GO: Record<string, PatientAppAction> = {
  Prescriptions: { type: "tab", tab: "records" },
  Bills: { type: "tab", tab: "bills" },
  Documents: { type: "tab", tab: "records" },
  "Book a visit": { type: "book" },
  Family: { type: "tab", tab: "profile" },
};

function Tiles({ c }: { c: Ctx }) {
  return (
    <nav className={css.tiles} aria-label="Quick links" style={rise(c.p, 0.3)}>
      {PATIENT_APP.tiles.map((t) => {
        const I = TILE_ICON[t] ?? FileText;
        const go = TILE_GO[t];
        return (
          <Tap key={t} className={css.tile} onClick={c.on && go ? () => c.on?.(go) : undefined}>
            <span className={cx(css.tileIcon, t === "Book a visit" && css.tileIconStrong)} aria-hidden>
              <I strokeWidth={1.75} />
            </span>
            <span className={css.tileLabel}>{t}</span>
          </Tap>
        );
      })}
    </nav>
  );
}

function HomeBody({ c }: { c: Ctx }) {
  return (
    <>
      <NextVisit c={c} />
      <Treatment c={c} />
      <Balance c={c} />
      <Tiles c={c} />
    </>
  );
}

/* ———————————————— Visits ———————————————— */

/** Ivana's visit today on the chair list (her mother's login manages her record) */
const IVANA_TODAY = VISITS.find((v) => v.patient === PATIENTS.ivana.name);

/** The treatment colour of a visit (the colour follows the treatment everywhere) */
function slotOf(what: string): Slot {
  if (/root canal/i.test(what)) return 1;
  if (/clean/i.test(what)) return 2;
  if (/crown/i.test(what)) return 7;
  return 4;
}

function VisitsBody({ c }: { c: Ctx }) {
  const up = `${c.uid}-up`;
  const past = `${c.uid}-past`;
  const ivana = PATIENTS.ivana;
  const iv = IVANA_TODAY;
  return (
    <>
      <section className={css.card} aria-labelledby={up} style={rise(c.p, 0)}>
        <div className={css.cardHead}>
          <p className={css.cardTitle} id={up}>
            Coming up
          </p>
          {c.confirmed ? (
            <StatusChip tone={VISIT_STATUS.confirmed.tone} icon={Check} dot={false}>
              {VISIT_STATUS.confirmed.word}
            </StatusChip>
          ) : (
            <StatusChip tone={VISIT_STATUS.notConfirmed.tone}>{VISIT_STATUS.notConfirmed.word}</StatusChip>
          )}
        </div>
        <div className={css.upRow}>
          <span className={css.dateTile} aria-hidden>
            <span className={css.dateMon}>{monthName(parseDay(NEXT.iso).m).slice(0, 3)}</span>
            <span className={css.dateDay}>{parseDay(NEXT.iso).d}</span>
            <span className={css.dateDow}>{NEXT.day}</span>
          </span>
          <div className={css.upText}>
            <p className={css.upWhat}>
              <span className={kitStyles.srOnly}>
                {NEXT.day} {NEXT.date},{" "}
              </span>
              {NEXT.what}, tooth {TOOTH}
            </p>
            <p className={css.upLine}>
              {NEXT.time} · {NEXT.dentist} · {NEXT.branch}
            </p>
            <div className={css.chips}>
              <Chip icon={FlaskConical} size="s">
                Crown ready by {LAB_CASES[0].due}
              </Chip>
            </div>
          </div>
        </div>
        <div className={css.twoBtns}>
          {c.st.calendar ? (
            <span role="status" style={{ display: "grid" }}>
              <Btn kind="ghost" size="l" icon={CalendarCheck} block>
                In your calendar
              </Btn>
            </span>
          ) : (
            <Btn size="l" icon={CalendarPlus} block onClick={c.on && (() => c.on?.({ type: "calendar" }))}>
              {PATIENT_APP.visits.calendar}
            </Btn>
          )}
          <Btn size="l" icon={MapPin} block>
            Directions
          </Btn>
        </div>
      </section>
      <section className={css.card} aria-labelledby={past} style={rise(c.p, 0.12)}>
        <div className={css.cardHead}>
          <p className={css.cardTitle} id={past}>
            Past visits
          </p>
          <span className={css.small}>What was done</span>
        </div>
        <ol className={css.timeline}>
          {PATIENT_APP.visits.past.map((line, i) => {
            const [date, ...rest] = line.split(" · ");
            const what = rest.join(" · ");
            const [day, mon] = date.split(" ");
            const by = ATHIRA_VISITS[i]?.by ?? "";
            const year = ATHIRA_VISITS[i]?.date.split(" ")[2];
            const tooth = /clean/i.test(what) ? "" : `Tooth ${TOOTH} · `;
            const xray = /X-ray/.test(what);
            return (
              <li key={line} className={css.tlRow}>
                <span className={css.tlDate}>
                  <span className={css.tlDay}>{day}</span>
                  <span className={css.tlMon}>{year ? `${mon} ${year}` : mon}</span>
                </span>
                <span className={css.tlRail} aria-hidden>
                  <i className={cx(css.tlDot, slotClass(slotOf(what)))} />
                </span>
                <span className={css.tlBody}>
                  <span className={css.tlWhat}>{what}</span>
                  <span className={css.tlBy}>
                    {tooth}
                    {by}
                    {xray && (
                      <>
                        {" · "}
                        <Tap className={css.linkChip} onClick={c.on && (() => c.on?.({ type: "tab", tab: "records" }))} label="See the X-ray in Records">
                          <ImageIcon aria-hidden strokeWidth={1.75} />
                          In Records
                        </Tap>
                      </>
                    )}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      </section>
      {iv && (
        <section className={css.card} aria-label={`Family: ${ivana.name}`} style={rise(c.p, 0.24)}>
          <div className={css.person}>
            <Avatar initials={initialsOf(ivana.name)} tint={tintOf(ivana.name)} size={40} />
            <span className={css.personText}>
              <span className={css.personName}>
                {ivana.name.split(" ")[0]}, today {t12(iv.start)}
              </span>
              <span className={css.personSub}>
                Daughter · {iv.work} · {DENTISTS[iv.dentist].name}
              </span>
            </span>
          </div>
        </section>
      )}
    </>
  );
}

/* ———————————————— Bills ———————————————— */

/**
 * The bill's payment plan (plan §3.6): the advance and the part payment with
 * their receipts as PDFs, then the balance due at the fit
 */
const PAY_ROWS = ATHIRA_PLAN.payments.map((pl, i) => {
  const paid = ATHIRA_BILL.payments[i];
  return paid
    ? { date: paid.date, main: `${paid.kind} · ${paid.method}`, sub: paid.note ? paid.note.charAt(0).toUpperCase() + paid.note.slice(1) : pl.label, amount: paid.amount, paid: true }
    : { date: NEXT.date, main: "At your crown fit", sub: "The balance", amount: pl.amount, paid: false };
});

function BillsBody({ c }: { c: Ctx }) {
  const b = PATIENT_APP.bill;
  const id = `${c.uid}-bill`;
  const det = `${c.uid}-bill-lines`;
  return (
    <>
      <section className={css.card} aria-labelledby={id} style={{ paddingBottom: px(14), ...rise(c.p, 0), ...ringStyle(ringOf(c.cue, "bill")) }}>
        <div className={css.cardHead}>
          <span className={css.headLeft}>
            <span className={css.iconTile} aria-hidden>
              <ReceiptIndianRupee strokeWidth={1.75} />
            </span>
            <span className={css.headText}>
              <span className={css.cardTitle} id={id}>
                {b.number}
              </span>
              <span className={css.cardSub}>Root canal and crown, tooth {TOOTH}</span>
            </span>
          </span>
          <StatusChip tone="warning">Part paid</StatusChip>
        </div>
        <p className={css.balLabel} style={{ marginTop: px(14) }}>
          Balance
        </p>
        <p className={css.billBig}>
          <Inr value={b.balance} className={css.billFig} prop />
          <span className={css.billDue}>due {PATIENT_APP.balance.due}, at your crown fit</span>
        </p>
        <span className={cx(css.bar, css.barL)} role="img" aria-label={`Paid ${rupees(b.paid)} of ${rupees(b.total)}, ${ATHIRA_BILL.paidPct}%`}>
          <i style={{ width: `${ATHIRA_BILL.paidPct}%` }} />
        </span>
        <p className={css.barRow}>
          <span>
            <span className={css.paidWord}>Paid {rupees(b.paid)}</span> ({ATHIRA_BILL.paidPct}%)
          </span>
          <span>of {rupees(b.total)}</span>
        </p>
        <div style={{ marginTop: px(14) }}>
          <Btn kind="primary" size="phone" icon={QrCode} block onClick={c.on && (() => c.on?.({ type: "pay" }))} style={ringStyle(ringOf(c.cue, "pay"))}>
            {b.pay}
          </Btn>
        </div>
        <p className={css.payNote}>
          <QrCode aria-hidden strokeWidth={1.75} />
          {b.how}
        </p>
      </section>
      <section className={css.card} aria-labelledby={det} style={rise(c.p, 0.12)}>
        <div className={css.cardHead}>
          <p className={css.cardTitle} id={det}>
            What the bill covers
          </p>
          <span className={css.small}>{rupees(ATHIRA_BILL.total)}</span>
        </div>
        <div className={css.lines}>
          {ATHIRA_BILL.lines.map((l) => (
            <div key={l.what} className={css.line}>
              <span className={css.lineDate}>{l.date}</span>
              <span className={css.lineWhat}>
                <span className={css.lineMain}>{l.what}</span>
                <span className={css.lineSub}>{l.by}</span>
              </span>
              <span className={css.lineAmt}>{rupees(l.amount)}</span>
            </div>
          ))}
        </div>
        <p className={css.subHead}>Payments and receipts</p>
        <div className={css.lines}>
          {PAY_ROWS.map((row) => (
            <div key={row.date + row.main} className={css.line}>
              <span className={css.lineDate}>{row.date}</span>
              <span className={css.lineWhat}>
                <span className={css.lineMain}>{row.main}</span>
                <span className={css.lineSub}>{row.sub}</span>
              </span>
              <span className={css.receiptEnd}>
                <span className={css.lineAmt}>{rupees(row.amount)}</span>
                {row.paid ? (
                  <span className={css.pdfChip} aria-label={`Receipt for ${rupees(row.amount)}, ${row.date}, as a PDF`} role="img">
                    <Download aria-hidden strokeWidth={1.75} />
                    PDF
                  </span>
                ) : (
                  <StatusChip tone="info" size="s">
                    Due
                  </StatusChip>
                )}
              </span>
            </div>
          ))}
        </div>
        <p className={css.foot}>
          {ATHIRA_BILL.tax} · Advance held: {rupees(ATHIRA_PLAN.ledger.advanceHeld)}
        </p>
      </section>
    </>
  );
}

/* ———————————————— Records: the medicine card (exported: lane J prints it as the prescription sheet) ———————————————— */

/** A drawn tablet strip (never a photo): an oval-tablet strip and a round-tablet strip, flat fills */
function TabletStrip() {
  const ovals: { x: number; y: number }[] = [];
  for (const y of [19, 41]) for (const x of [26, 60, 128, 162]) ovals.push({ x, y });
  const rounds: { x: number; y: number }[] = [];
  for (const y of [21, 39]) for (const x of [214, 244, 274]) rounds.push({ x, y });
  return (
    <svg viewBox="0 0 300 60" aria-hidden>
      <rect x="6" y="4" width="182" height="52" rx="12" style={{ fill: "var(--od-card)", stroke: "var(--od-peri-300)", strokeWidth: 1.2 }} />
      <line x1="94" x2="94" y1="9" y2="51" style={{ stroke: "var(--od-peri-300)", strokeWidth: 1.2, strokeDasharray: "2 3" }} />
      {ovals.map((o) => (
        <g key={`${o.x}-${o.y}`}>
          <ellipse cx={o.x + 3} cy={o.y} rx="13" ry="7.5" style={{ fill: "var(--od-peri-100)", stroke: "var(--od-periwinkle)", strokeWidth: 1.2 }} />
          <line x1={o.x - 3} x2={o.x + 9} y1={o.y} y2={o.y} style={{ stroke: "var(--od-periwinkle)", strokeWidth: 1, strokeLinecap: "round" }} />
        </g>
      ))}
      <rect x="196" y="8" width="98" height="44" rx="11" style={{ fill: "var(--od-card)", stroke: "var(--od-slate-200)", strokeWidth: 1.2 }} />
      {rounds.map((o) => (
        <g key={`${o.x}-${o.y}`}>
          <circle cx={o.x} cy={o.y} r="7.5" style={{ fill: "var(--od-ground)", stroke: "var(--od-slate-400)", strokeWidth: 1.2 }} />
          <line x1={o.x - 4} x2={o.x + 4} y1={o.y} y2={o.y} style={{ stroke: "var(--od-slate-400)", strokeWidth: 1, strokeLinecap: "round" }} />
        </g>
      ))}
    </svg>
  );
}

/** "19 Oct" plus "3 days" → "19 to 21 Oct" (the dates the course runs) */
function courseDates(days: string): string {
  const n = Number(days.match(/\d+/)?.[0] ?? 1);
  const end = addDays(ATHIRA_RX.dateIso, n - 1);
  const a = parseDay(ATHIRA_RX.dateIso);
  const b = parseDay(end);
  return a.m === b.m ? `${a.d} to ${dayMonth(end)}` : `${dayMonth(ATHIRA_RX.dateIso)} to ${dayMonth(end)}`;
}

/**
 * Athira's prescription RX-2026-0877 as ref-2's medicine card: the medicines
 * by generic name with their dose lines and dates, the dentist's advice, the
 * allergy on record, the instructions' language (English; "മലയാളം" is a label
 * only this release), and PDF, Share and Save; a drawn tablet strip, never a
 * photo. `variant` "sheet" is the printed prescription (letterhead, patient,
 * signature; no buttons) for lane J's extra PDF sheet: render either inside
 * OdantaRoot canvas="phone" (the card fills the root's width).
 */
export function MedicineCard({
  uid,
  variant = "phone",
  ring,
  saved,
  onSave,
  style,
}: {
  uid: string;
  variant?: "phone" | "sheet";
  /** The tour's ring (0 to 1) */
  ring?: number;
  saved?: boolean;
  /** The viewer's Save (it toggles to "Saved") */
  onSave?: () => void;
  style?: CSSProperties;
}) {
  const rx = ATHIRA_RX;
  const id = `${uid}-rx`;
  const sheet = variant === "sheet";
  const meds = (
    <div className={css.meds}>
      {rx.items.map((m) => (
        <div key={m.name} className={css.med}>
          <p className={css.medName}>
            {m.name} {m.strength} <span className={css.medForm}>{m.form}</span>
          </p>
          <div className={css.medRow}>
            <span className={css.dose}>{m.dose}</span>
            <Chip>
              {m.days} · {courseDates(m.days)}
            </Chip>
          </div>
        </div>
      ))}
    </div>
  );
  const advice = (
    <p className={css.advice}>
      <Info aria-hidden strokeWidth={1.75} />
      <span>
        <span className={css.adviceBy}>{rx.by}&apos;s advice:</span> {rx.advice}
      </span>
    </p>
  );
  if (sheet) {
    return (
      <section className={cx(css.rx, css.sheet)} aria-labelledby={id} style={style}>
        <div className={css.inline} style={{ marginBottom: px(12) }}>
          <span className={css.small}>Printed prescription</span>
          <SampleBadge />
        </div>
        <div className={css.letter}>
          <ClinicLogo large />
          <span className={css.headText}>
            <span className={css.letterName}>{CLINIC.name}</span>
            <span className={css.small} style={{ whiteSpace: "nowrap" }}>
              {CLINIC.place} · <MaskedPhone value={CLINIC.phone} />
            </span>
          </span>
        </div>
        <p className={css.small} style={{ marginTop: px(12) }}>
          {rx.by} · {DENTISTS.faisal.work} · Reg. no. •••••
        </p>
        <div className={css.patientBox}>
          <span className={css.patientName}>{ATHIRA.name}</span>
          <span>
            {ATHIRA.age} years · {ATHIRA.sex} · {ATHIRA.file}
          </span>
          <span className={css.allergyInk}>
            {ATHIRA.allergy.label} ({ATHIRA.allergy.detail})
          </span>
        </div>
        <div className={css.inline} style={{ marginTop: px(14) }}>
          <p className={css.cardTitle} id={id}>
            Prescription {rx.number}
          </p>
          <span className={css.small}>{dayMonth(rx.dateIso)} 2026</span>
        </div>
        {meds}
        {advice}
        <div className={css.langRow}>
          <span className={css.langLabel}>Instructions in</span>
          <LangLabel />
        </div>
        <div className={css.signRow}>
          <span style={{ whiteSpace: "nowrap" }}>
            <span className={css.signName}>{rx.by}</span>
            <br />
            Signed {dayMonth(rx.dateIso)} 2026
          </span>
          <span style={{ flex: 1, textAlign: "right" }}>Sent to the patient app and on WhatsApp</span>
        </div>
      </section>
    );
  }
  return (
    <section className={css.rx} aria-labelledby={id} style={{ ...style, ...ringStyle(ring) }}>
      <div className={css.cardHead}>
        <span className={css.headLeft}>
          <span className={css.iconTile} aria-hidden>
            <Pill strokeWidth={1.75} />
          </span>
          <span className={css.headText}>
            <span className={css.cardTitle} id={id}>
              Prescription
            </span>
            <span className={css.cardSub}>
              {rx.number} · {rx.date}
            </span>
          </span>
        </span>
        <StatusChip tone="critical" size="s">
          {ATHIRA.allergy.chip} allergy
        </StatusChip>
      </div>
      <div className={css.strip}>
        <TabletStrip />
      </div>
      {meds}
      {advice}
      <div className={css.langRow}>
        <span className={css.langLabel}>Instructions in</span>
        <LangLabel />
      </div>
      <div className={css.rxActions}>
        <Btn size="phone" icon={Download} block>
          {rx.actions[0]}
        </Btn>
        <Btn size="phone" icon={Share2} block>
          {rx.actions[1]}
        </Btn>
        <Btn kind="primary" size="phone" icon={saved ? BookmarkCheck : Bookmark} block onClick={onSave} pressed={onSave ? !!saved : undefined}>
          {saved ? "Saved" : rx.actions[2]}
        </Btn>
      </div>
    </section>
  );
}

const DOC_ICON: Record<string, LucideIcon> = { xray: ImageIcon, consent: FileSignature, estimate: FileText };

function RecordsBody({ c }: { c: Ctx }) {
  const docs = `${c.uid}-docs`;
  const items = PATIENT_APP.documents.map((d) => {
    if (d.startsWith("X-ray")) {
      const [name, date] = d.split(", ");
      return { kind: "xray", name, meta: date };
    }
    if (d.startsWith("Consent")) {
      // "Consent: root canal, signed 12 Oct"
      const signed = d.split(", ").pop() ?? "";
      return { kind: "consent", name: "Consent", meta: signed.charAt(0).toUpperCase() + signed.slice(1) };
    }
    const date = d.split(", ")[1] ?? "";
    return { kind: "estimate", name: "Estimate", meta: `Accepted ${date}` };
  });
  return (
    <>
      <MedicineCard
        uid={c.uid}
        ring={ringOf(c.cue, "prescription")}
        saved={c.st.saved}
        onSave={c.on && (() => c.on?.({ type: "save" }))}
        style={rise(c.p, 0)}
      />
      <section className={css.card} aria-labelledby={docs} style={{ paddingBottom: px(14), ...rise(c.p, 0.12) }}>
        <div className={css.cardHead}>
          <p className={css.cardTitle} id={docs}>
            Documents
          </p>
          <Btn kind="ghost" size="s" icon={Download}>
            Download all
          </Btn>
        </div>
        <div className={css.docs}>
          {items.map((d) => {
            const I = DOC_ICON[d.kind] ?? FileText;
            return (
              <div key={d.name} className={css.doc}>
                <span className={cx(css.docThumb, d.kind === "xray" && css.docXray)} aria-hidden>
                  <I strokeWidth={1.75} />
                </span>
                <span className={css.docName}>{d.name}</span>
                <span className={css.docMeta}>{d.meta}</span>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

/* ———————————————— Profile ———————————————— */

const CHANNELS: { key: ReminderKey; label: string; icon: LucideIcon; sub?: ReactNode }[] = [
  { key: "whatsapp", label: PATIENT_APP.profile.channels[0], icon: MessageCircle, sub: ATHIRA.whatsapp.replace(/^WhatsApp: o/, "O") },
  { key: "sms", label: PATIENT_APP.profile.channels[1], icon: MessageSquareText, sub: <MaskedPhone value={ATHIRA.phone} /> },
  { key: "email", label: PATIENT_APP.profile.channels[2], icon: Mail },
];

function ProfileBody({ c }: { c: Ctx }) {
  const r = c.st.reminders;
  const toggle = (key: ReminderKey) => (c.on ? () => c.on?.({ type: "toggle", key }) : undefined);
  const fam = `${c.uid}-family`;
  const rem = `${c.uid}-reminders`;
  const family = [
    { name: ATHIRA.name, sub: `You · ${ATHIRA.file}` },
    { name: ATHIRA.family.members[0].name, sub: `Husband · ${PATIENTS.tobin.file}` },
    { name: ATHIRA.family.members[1].name, sub: `Daughter, ${PATIENTS.ivana.age} · you manage her record` },
  ];
  return (
    <>
      <section className={css.card} aria-labelledby={rem} style={{ paddingBottom: px(8), ...rise(c.p, 0) }}>
        <div className={css.cardHead}>
          <span className={css.headText}>
            <span className={css.cardTitle} id={rem}>
              Reminders
            </span>
            <span className={css.cardSub}>Visits, bills and prescriptions</span>
          </span>
        </div>
        <div className={css.setRows}>
          {CHANNELS.map((ch) => (
            <div key={ch.key} className={css.setRow}>
              <span className={css.setIcon} aria-hidden>
                <ch.icon strokeWidth={1.75} />
              </span>
              <span className={css.setText}>
                <span className={css.setLabel}>{ch.label}</span>
                {ch.sub && <span className={css.setSub}>{ch.sub}</span>}
              </span>
              <Switch on={r[ch.key]} label={`${ch.label} reminders`} onToggle={toggle(ch.key)} />
            </div>
          ))}
        </div>
      </section>
      <section className={css.card} aria-label="Offers and news" style={{ paddingTop: px(10), paddingBottom: px(10), ...rise(c.p, 0.08) }}>
        <div className={css.setRow}>
          <span className={css.setText}>
            <span className={css.setLabel}>Offers and news</span>
            <span className={css.setSub}>Separate from reminders, off unless you turn it on</span>
          </span>
          <Switch on={r.offers} label="Offers and news" onToggle={toggle("offers")} />
        </div>
      </section>
      <section className={css.card} aria-label="Language" style={{ paddingTop: px(10), paddingBottom: px(10), ...rise(c.p, 0.14) }}>
        <div className={css.setRow}>
          <span className={css.setText}>
            <span className={css.setLabel}>Language</span>
          </span>
          <LangLabel />
        </div>
      </section>
      <section className={css.card} aria-labelledby={fam} style={{ paddingBottom: px(8), ...rise(c.p, 0.2) }}>
        <div className={css.cardHead}>
          <span className={css.cardTitle} id={fam}>
            {PATIENT_APP.login.who}
          </span>
        </div>
        <div className={css.setRows}>
          {family.map((m) => (
            <div key={m.name} className={css.setRow}>
              <Avatar initials={initialsOf(m.name)} tint={m.name === ATHIRA.name ? "rose" : tintOf(m.name)} size={30} />
              <span className={css.setText}>
                <span className={css.setLabel}>{m.name}</span>
                <span className={css.setSub}>{m.sub}</span>
              </span>
              {m.name === ATHIRA.name && (
                <span role="img" aria-label="Using the app now" style={{ display: "inline-grid" }}>
                  <Check aria-hidden className={css.setChevron} strokeWidth={2} />
                </span>
              )}
            </div>
          ))}
        </div>
      </section>
      <section className={css.card} aria-label="Your data" style={{ paddingTop: px(4), paddingBottom: px(4), ...rise(c.p, 0.26) }}>
        <div className={css.setRows} style={{ marginTop: 0 }}>
          <span className={css.setRow}>
            <span className={css.setIcon} aria-hidden>
              <Download strokeWidth={1.75} />
            </span>
            <span className={css.setText}>
              <span className={css.setLabel}>{PATIENT_APP.profile.download}</span>
            </span>
            <ChevronRight aria-hidden className={css.setChevron} strokeWidth={1.75} />
          </span>
          <span className={css.setRow}>
            <span className={css.setIcon} aria-hidden>
              <Trash2 strokeWidth={1.75} />
            </span>
            <span className={css.setText}>
              <span className={css.setLabel}>{PATIENT_APP.profile.delete}</span>
              <span className={css.setSub}>Handled within the country&apos;s record-keeping rules</span>
            </span>
            <ChevronRight aria-hidden className={css.setChevron} strokeWidth={1.75} />
          </span>
        </div>
      </section>
    </>
  );
}

/* ———————————————— Book a visit (a page over Home, ref-2's back button and centred title) ———————————————— */

const BOOK_DENTISTS: { key: BookDentist; label: string }[] = [
  { key: "any", label: "Any" },
  { key: "nisha", label: DENTISTS.nisha.name },
  { key: "joel", label: DENTISTS.joel.name },
  { key: "sara", label: DENTISTS.sara.name },
];
/** The week strip: the five days the app offers, Sunday (closed) and the Monday after */
const BOOK_WEEK = (() => {
  const days = PATIENT_APP.book.days;
  const sun = addDays(days[days.length - 1], 1);
  const mon = addDays(sun, 1);
  const free = [3, 3, 2, 3, 2];
  return [...days.map((iso, i) => ({ iso, dots: free[i] ?? 2 })), { iso: sun, closed: true }, { iso: mon, dots: 3 }];
})();

function dayLabel(iso: string) {
  const d = parseDay(iso);
  return `${dowName(d.dow)} ${d.d} ${monthName(d.m).slice(0, 3)}`;
}

function BookBody({ c }: { c: Ctx }) {
  const b = c.st.book;
  const set = (a: PatientAppAction) => (c.on ? () => c.on?.(a) : undefined);
  const urgent = b.reason === "urgent";
  const reasonId = `${c.uid}-reason`;
  const dentistLabel = b.dentist === "any" ? "Any dentist" : (BOOK_DENTISTS.find((x) => x.key === b.dentist)?.label ?? "Any dentist");
  return (
    <>
      <section className={css.card} aria-labelledby={reasonId} style={rise(c.p, 0)}>
        <p className={css.cardTitle} id={reasonId}>
          What is it for?
        </p>
        <div className={css.choices}>
          {PATIENT_APP.book.reasons.map((r) => (
            <Tap key={r} className={cx(css.choice, b.reason === r && css.choiceOn)} onClick={set({ type: "reason", reason: r })} pressed={c.on ? b.reason === r : undefined}>
              {b.reason === r && <Check aria-hidden strokeWidth={2} />}
              {r}
            </Tap>
          ))}
          <Tap className={cx(css.choice, css.choiceUrgent, urgent && css.choiceUrgentOn)} onClick={set({ type: "reason", reason: "urgent" })} pressed={c.on ? urgent : undefined}>
            <TriangleAlert aria-hidden strokeWidth={1.75} />
            {PATIENT_APP.book.urgent.label}
          </Tap>
        </div>
      </section>
      {urgent ? (
        <WarnBox
          icon={TriangleAlert}
          title={PATIENT_APP.book.urgent.text}
          style={{ padding: `${px(16)} ${px(18)}`, borderRadius: px(24), rowGap: px(4) }}
        >
          <span className={css.callNumber} style={{ display: "block", margin: `${px(4)} 0 ${px(6)}` }}>
            <MaskedPhone value={PATIENT_APP.book.urgent.phone} />
          </span>
          <span className={css.callText} style={{ display: "block" }}>
            Pain or a broken tooth goes to a person, not a booking form. {BRANCHES[0].name}: {BRANCHES[0].hours}.
          </span>
          <span className={css.callText} style={{ display: "block", marginTop: px(6), fontWeight: 600 }}>
            {EMERGENCY.label}
          </span>
        </WarnBox>
      ) : (
        <>
          <section className={css.card} aria-label="Dentist" style={rise(c.p, 0.1)}>
            <p className={css.cardTitle}>Dentist</p>
            <div className={css.choices}>
              {BOOK_DENTISTS.map((d) => (
                <Tap key={d.key} className={cx(css.choice, css.choiceS, b.dentist === d.key && css.choiceOn)} onClick={set({ type: "dentist", dentist: d.key })} pressed={c.on ? b.dentist === d.key : undefined}>
                  {d.label}
                </Tap>
              ))}
            </div>
          </section>
          <section className={css.card} aria-label="Day and time" style={rise(c.p, 0.2)}>
            <div className={css.cardHead}>
              <p className={css.cardTitle}>Day</p>
              <span className={css.legendLine}>
                <i className={css.legendDot} aria-hidden />
                Free times
              </span>
            </div>
            <div className={css.weekWrap}>
              <WeekStrip days={BOOK_WEEK} selected={b.day} onSelect={c.on ? (iso) => c.on?.({ type: "day", iso }) : undefined} label="Pick a day" />
            </div>
            <p className={css.small} style={{ marginTop: px(12) }}>
              Free times, {dayLabel(b.day)}
            </p>
            <div className={css.choices} style={{ marginTop: px(8) }}>
              {PATIENT_APP.book.times.map((t) => (
                <Tap key={t} className={cx(css.choice, css.choiceS, b.time === t && css.choiceOn)} onClick={set({ type: "time", time: t })} pressed={c.on ? b.time === t : undefined}>
                  {t}
                </Tap>
              ))}
            </div>
          </section>
          <div className={css.actionSlot}>
            {b.requested ? (
              <p className={css.requested} role="status">
                <CircleCheck aria-hidden strokeWidth={1.75} />
                <span>
                  {PATIENT_APP.book.requested}
                  <span className={css.small} style={{ display: "block", fontWeight: 500, color: "inherit" }}>
                    {b.reason} · {dayLabel(b.day)} · {b.time} · {dentistLabel}
                  </span>
                </span>
              </p>
            ) : (
              <Btn kind="primary" size="phone" block onClick={set({ type: "request" })} style={{ height: "100%" }} label={`Confirm: ${b.reason}, ${dayLabel(b.day)}, ${b.time ?? "no time picked"}`}>
                Confirm
              </Btn>
            )}
          </div>
        </>
      )}
    </>
  );
}

function ForRow() {
  return (
    <div className={css.forRow}>
      <span className={css.forWho}>
        <Avatar initials={ATHIRA.initials} tint="rose" size={24} />
        For {ATHIRA.first}
        <ChevronDown aria-hidden strokeWidth={1.75} />
      </span>
      <SampleBadge />
    </div>
  );
}

/* ———————————————— The UPI QR sheet (Pay, Pay balance) ———————————————— */

/**
 * A drawn QR-like pattern (finder squares, timing rows and seeded modules):
 * a picture of the clinic's UPI QR that never scans as anything.
 */
const QR_N = 25;
const QR_PATH = (() => {
  const n = QR_N;
  const g: boolean[][] = Array.from({ length: n }, () => Array<boolean>(n).fill(false));
  let seed = 20261026;
  const rnd = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) g[y][x] = rnd() < 0.48;
  const finder = (ox: number, oy: number) => {
    for (let dy = -1; dy <= 7; dy++)
      for (let dx = -1; dx <= 7; dx++) {
        const x = ox + dx;
        const y = oy + dy;
        if (x < 0 || y < 0 || x >= n || y >= n) continue;
        const ring = dx === 0 || dx === 6 || dy === 0 || dy === 6;
        const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
        g[y][x] = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6 && (ring || core);
      }
  };
  finder(0, 0);
  finder(n - 7, 0);
  finder(0, n - 7);
  for (let i = 8; i < n - 8; i++) {
    g[6][i] = i % 2 === 0;
    g[i][6] = i % 2 === 0;
  }
  const a = n - 9;
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) g[a + dy][a + dx] = Math.max(Math.abs(dx), Math.abs(dy)) !== 1;
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (g[y][x]) d += `M${x} ${y}h1v1h-1z`;
  return d;
})();

function PaySheet({ on }: { on: On }) {
  const b = PATIENT_APP.bill;
  return (
    <div className={css.scrim}>
      <div className={css.sheetCard} role="dialog" aria-label={`Pay ${rupees(b.balance)} by UPI`}>
        <span className={css.grab} aria-hidden />
        <p className={css.sheetTitle}>Pay {CLINIC.name}</p>
        <Inr value={b.balance} className={css.sheetAmount} prop />
        <span className={css.small}>
          {b.number} · balance due {PATIENT_APP.balance.due}
        </span>
        <span className={css.qr} role="img" aria-label="The clinic's UPI QR (a drawing in the sample)">
          <svg viewBox={`-0.5 -0.5 ${QR_N + 1} ${QR_N + 1}`} shapeRendering="crispEdges">
            <path d={QR_PATH} style={{ fill: "#2A2A2A" }} />
          </svg>
        </span>
        <span className={css.small}>Scan with any UPI app. Your receipt comes on WhatsApp.</span>
        <div className={css.sheetBtns}>
          <Btn kind="primary" size="phone" block onClick={on && (() => on({ type: "closePay" }))}>
            Done
          </Btn>
        </div>
      </div>
    </div>
  );
}

/* ———————————————— The screen ———————————————— */

function bodyOf(tab: PatientAppTab, c: Ctx): ReactNode {
  switch (tab) {
    case "home":
      return <HomeBody c={c} />;
    case "visits":
      return <VisitsBody c={c} />;
    case "bills":
      return <BillsBody c={c} />;
    case "records":
      return <RecordsBody c={c} />;
    case "profile":
      return <ProfileBody c={c} />;
  }
}

/**
 * Screen 10, the patient app: Home by default (p = 1, as plan §4.3 draws it);
 * the bottom tabs, Confirm on the next visit, Book a visit (from Home's tile)
 * and the UPI QR sheet in the viewer; `cue` in the tour (see the file's head).
 */
export function PatientAppScreen({ uid, p = 1, s: state, on, cue }: ScreenProps<PatientAppState, PatientAppAction>) {
  const st = state ?? PATIENT_APP_DEFAULT;
  const tap = cue?.k?.tap;
  const ctx: Ctx = {
    uid,
    p: clamp01(p),
    st,
    on,
    cue,
    confirmed: st.confirmed || (tap !== undefined && tap >= 0.5),
    pressed: tap !== undefined && tap > 0 && tap < 1,
  };
  const onTab = on ? (key: string) => on({ type: "tab", tab: key as PatientAppTab }) : undefined;
  const cursor = cue?.cursor ? <TourCursor x={cue.cursor.x} y={cue.cursor.y} down={cue.cursor.down} /> : null;
  const overlay = (
    <>
      {st.pay && !cue && <PaySheet on={on} />}
      {cursor}
    </>
  );
  const tourTabs = cue?.k?.tab !== undefined;
  if (st.page === "book" && !tourTabs) {
    return (
      <PhoneShell back title="Book a visit" onBack={on && (() => on({ type: "back" }))} header={<ForRow />} tab="home" onTab={onTab} overlay={overlay} cue={cue}>
        <div className={css.stage}>
          <div className={css.layer}>
            <BookBody c={ctx} />
          </div>
        </div>
      </PhoneShell>
    );
  }
  const ph = phaseOf(st, cue);
  const shown = ph.to && ph.e >= 0.5 ? ph.to : ph.from;
  return (
    <PhoneShell header={<Header ph={ph} on={on} />} tab={shown} onTab={onTab} overlay={overlay} cue={cue}>
      <span className={kitStyles.srOnly} aria-live="polite">
        {TITLE_WORDS[shown]}
      </span>
      <div className={css.stage}>
        {layersOf(ph).map((L) => (
          <div key={L.tab} className={css.layer} style={L.style} aria-hidden={L.hidden || undefined}>
            {bodyOf(L.tab, ctx)}
          </div>
        ))}
      </div>
    </PhoneShell>
  );
}
