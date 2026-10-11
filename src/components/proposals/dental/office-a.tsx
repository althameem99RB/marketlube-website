/**
 * Odanta, screen group office-a (lane F): three desktop screens on the 1280 x 760
 * design canvas, drawn with the kit and data.ts's sample clinic (plan §4.3
 * screens 1, 3 and 7; §4.4 rows 1, 3 and 7; §8.4 scenes 2, 3, 5 and 8).
 *
 *   DashboardPage  /today     Owner               screen 1, tour scenes 2 and 3
 *   CalendarPage   /calendar  Front desk          screen 3, tour scene 5
 *   BillsPage      /bills     Accounts and stock  screen 7, tour scene 8
 *   BillSheet      a bill's sheet: the drawer body on /bills, or the printed bill (mode "print" on the canvas, mode "paper" in flow for the PDF sheet)
 *
 * Each page is pure and server-safe (no hooks). It renders the main column:
 * TopBar, then PageBody, then its own overlays (drawers, menus, toasts),
 * which position themselves on the whole canvas. Lane J's renderScreen wraps
 * it in OdantaRoot and AppShell with the active rail item (today, calendar,
 * bills). Props are ScreenProps<State, Action> (kit.tsx): `s` absent = the
 * default state, `on` absent = inert (print, the tour), `p` the intro progress
 * (1 = settled: cards rise, counters count and charts draw as it runs), `cue`
 * the tour's cue.
 *
 * Tour cue keys (cue.k, each 0 to 1):
 *   Dashboard  count  34 counts up and the status bar fills; 23 counts up; ₹48,350 counts up and its UPI, cash and card bar fills (absent: follows p)
 *              tap    Bindu Ramesh's "Let AI call now": from 0.4 the button is pressed; from 0.7 her row reads "AI calling…"
 *   Calendar   drop   Haris's 4:30 pm block drops into Chair 3 with its AI tag (absent: it is already there)
 *              drag   Aysha Hiba's 3:00 pm block: lifts (0 to 0.08), travels down Chair 1 (to 0.45), holds on the busy 6:00 with the red
 *                     outline and "Chair 1 is busy 6:00 to 6:30" (0.45 to 0.8), moves to 6:30 pm (0.92), drops; the toast shows from 0.96
 *   Bills      pay    with the sheet open (s.sheet = "INV-2026-1043"): below 0.3 before the payment (paid 27%, balance ₹13,500, the panel
 *                     holds ₹6,000 by card); 0.3 to 0.4 Record payment is pressed; 0.4 to 0.9 the row lands, the paid bar grows to 59% and
 *                     the balance counts down to ₹7,500, "due at the crown fit, 3 Nov"; from 0.4 the panel keeps ₹6,000 by card and its
 *                     button reads "Payment recorded" (mint); without the cue (the viewer), the form is ready for the next payment
 * Ring ids (cue.ring): every name in the …_BOXES maps, and the kit's tab-<key> on the follow-up tabs.
 * The screens never draw the tour's cursor: lane J draws TourCursor from cue.cursor in AppShell's overlay
 * (the BOXES give the targets; calendarDragBox(t) gives the dragged block's box at any drag progress).
 *
 * Words come from plan §4.3 through data.ts, with checks.md's sample names.
 * No tel:, mailto: or WhatsApp links: a call or message control is a button with a word.
 */
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  MessageCircle,
  Phone,
  PhoneCall,
  Plus,
  Printer,
  Search,
  Send,
  SlidersHorizontal,
  TriangleAlert,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  Accent,
  AddOnChip,
  AiTag,
  AlertBox,
  Avatar,
  Btn,
  Card,
  ChannelChip,
  Chip,
  ConfirmCard,
  DESK_LAYOUT,
  Drawer,
  IconBtn,
  Inr,
  Legend,
  MaskedPhone,
  PageBody,
  PillTabs,
  SampleBadge,
  StatusChip,
  Switch,
  Tile,
  Toast,
  TopBar,
  VisitBlock,
  WarnBox,
  WaveBars,
  cueK,
  cx,
  px,
  ringFor,
  rise,
  slotClass,
  type Box,
  type ScreenProps,
  type TourCue,
} from "./kit";
import { Bars, MiniMonth, StackBar } from "./charts";
import {
  ADVANCES,
  AGEING,
  ALERTS,
  ALERTS_MORE,
  ATHIRA,
  ATHIRA_BILL,
  BILLS_HEAD,
  BILLS_OPEN,
  BOOKING,
  CALLS,
  CHAIRS,
  CHAIRS_NOW,
  CLINIC,
  CLOSED_DAYS,
  DASH_ASK,
  DENTISTS,
  FOLLOW_UPS,
  FOLLOW_UPS_BY_TAB,
  LABELS,
  LUNCH,
  MONEY,
  NOT_CONFIRMED,
  OCTOBER_VISITS,
  PATIENTS,
  SIX_MONTHS,
  TODAY,
  TREATMENTS,
  VISITS,
  VISITS_TODAY,
  VISIT_STATUS,
  WAITING_NOW,
  WEEK,
  WEEKDAY_SLOTS,
  initialsOf,
  isClosed,
  tintOf,
  visitById,
  type ChairNo,
  type DentistKey,
  type FollowUpRow,
  type OpenBill,
  type Slot,
  type Tone,
  type Visit,
} from "./data";
import { clamp01, countInt, dayShort, easeInOutCubic, easeOutCubic, fromMins, hm12, inr, lakh, mins, parseDay, pct, span, t12 } from "./format";
import o from "./office-a.module.css";

/* ———————————————— Shared ———————————————— */

const PAGE = DESK_LAYOUT.page;

/** A box in the page body's own pixels, moved onto the canvas */
const onCanvas = (x: number, y: number, w: number, h: number): Box => ({ x: PAGE.x + x, y: PAGE.y + y, w, h });

/** Merge style objects (undefined when none) */
function join(...xs: (CSSProperties | undefined | false | null)[]): CSSProperties | undefined {
  let out: CSSProperties | undefined;
  for (const x of xs) if (x) out = { ...out, ...x };
  return out;
}

const firstName = (name: string) => name.split(/\s+/)[0];

/** The sequential periwinkle steps (lightest first): money owed by age */
const SEQ = ["var(--od-seq-1)", "var(--od-seq-2)", "var(--od-seq-3)", "var(--od-seq-4)"] as const;

/** An initials avatar, or a quiet icon disc for a caller without a file or a group of patients */
function Who({ name, size = 28 }: { name: string; size?: number }) {
  if (/^[+\d]/.test(name)) {
    const I = /^\d/.test(name) ? Users : Phone;
    return (
      <span className={o.whoIcon} style={{ width: px(size), height: px(size) }} aria-hidden>
        <I strokeWidth={1.75} />
      </span>
    );
  }
  return <Avatar initials={initialsOf(name)} tint={tintOf(name)} size={size} />;
}

/** A link-styled control: a button in the viewer when it has a handler, else inert words */
function LinkBtn({ children, onClick, label, style }: { children: ReactNode; onClick?: () => void; label?: string; style?: CSSProperties }) {
  return onClick ? (
    <button type="button" className={o.link} onClick={onClick} aria-label={label} style={style}>
      {children}
    </button>
  ) : (
    <span className={o.link} style={style}>
      {children}
    </span>
  );
}

/** The compact pill button the follow-up rows and lists use (22 design pixels tall) */
const SMALL_BTN: CSSProperties = { height: px(22), padding: `0 ${px(9)}`, fontSize: px(11.5), gap: px(5) };

/* ═══════════════════════════════════════════════════════════════════════════
   Screen 1 · Clinic dashboard (/today) · Owner
   ═══════════════════════════════════════════════════════════════════════════ */

export type DashboardTab = "all" | "confirm" | "recalls" | "payments" | "calls";

export type DashboardState = {
  /** Today's follow-ups: the tab shown */
  tab: DashboardTab;
  /** follow-ups marked Done here (their typed ids, "k-kiran"), in the order marked: each ticks and slides to the bottom */
  done: readonly string[];
  /** people Odanta Voice is calling now ("bindu" once "Let AI call now" is pressed) */
  aiCalling: readonly string[];
};

export type DashboardAction =
  | { type: "tab"; tab: DashboardTab }
  /** Done on a row: ticks it and slides it to the bottom (again: undoes it) */
  | { type: "done"; id: string }
  /** "Let AI call now": the row turns into "AI calling…" */
  | { type: "aiCall"; id: string };

export const DASHBOARD_DEFAULT: DashboardState = { tab: "all", done: [], aiCalling: [] };

/** The All tab shows one row of each type; this maps it to the same follow-up under its type's tab */
const FU_CANON: Readonly<Record<string, string>> = { aysha: "k-aysha", kiran: "k-kiran", bindu: "c-bindu", arun: "r-arun", navas: "p-navas" };
const canon = (id: string) => FU_CANON[id] ?? id;
/** The person a follow-up is about ("c-bindu" and "bindu" are Bindu Ramesh) */
const personOf = (id: string) => canon(id).replace(/^[a-z]-/, "");

export function dashboardReduce(s: DashboardState, a: DashboardAction): DashboardState {
  switch (a.type) {
    case "tab":
      return s.tab === a.tab ? s : { ...s, tab: a.tab };
    case "done": {
      const id = canon(a.id);
      return { ...s, done: s.done.includes(id) ? s.done.filter((x) => x !== id) : [...s.done, id] };
    }
    case "aiCall": {
      const who = personOf(a.id);
      return s.aiCalling.includes(who) ? s : { ...s, aiCalling: [...s.aiCalling, who] };
    }
    default:
      return s;
  }
}

/** Every zoom and ring target on the dashboard, in canvas design pixels (page body at 116, 140) */
export const DASHBOARD_BOXES: Record<string, Box> = {
  visits: onCanvas(0, 0, 250, 156),
  voice: onCanvas(270, 0, 190, 156),
  ask: onCanvas(480, 0, 190, 156),
  collected: onCanvas(690, 0, 450, 156),
  chairs: onCanvas(0, 176, 670, 182),
  alerts: onCanvas(0, 370, 670, 24),
  billed: onCanvas(0, 414, 400, 194),
  owed: onCanvas(420, 414, 250, 194),
  followups: onCanvas(690, 176, 450, 432),
  // measured in Chrome with Outfit (the tabs fit their words)
  "tab-all": { x: 827, y: 367, w: 53, h: 26 },
  "tab-confirm": { x: 880, y: 367, w: 81, h: 26 },
  "tab-recalls": { x: 961, y: 367, w: 74, h: 26 },
  "tab-payments": { x: 1035, y: 367, w: 83, h: 26 },
  "tab-calls": { x: 1118, y: 367, w: 57, h: 26 },
  "row-bindu": { x: 822, y: 537, w: 418, h: 52 },
  "row-bindu-action": { x: 1128, y: 537, w: 112, h: 22 },
};

/** The dashboard's tour keys */
export const DASHBOARD_CUES = ["count", "tap"] as const;

const VISIT_PARTS = [
  { n: VISITS_TODAY.done, word: "done", color: "var(--od-good)" },
  { n: VISITS_TODAY.inChair, word: "in chair", color: "var(--od-info)" },
  { n: VISITS_TODAY.waiting, word: "waiting", color: "var(--od-warn)" },
  { n: VISITS_TODAY.toCome, word: "to come", color: "var(--od-slate-300)" },
  { n: VISITS_TODAY.missedOrCancelled, word: "missed or cancelled", color: "var(--od-crit)" },
] as const;

const METHOD_COLORS = ["var(--od-seq-3)", "var(--od-seq-5)", "var(--od-seq-1)"] as const;

export function DashboardPage({ uid, p = 1, s = DASHBOARD_DEFAULT, on, cue }: ScreenProps<DashboardState, DashboardAction>) {
  const cnt = clamp01(cueK(cue, "count", p));
  return (
    <>
      <TopBar
        greet
        title={
          <>
            Good morning, <Accent>Dr. Nisha</Accent>
          </>
        }
        sub={`${TODAY.long} · Kakkanad`}
        branch="Kakkanad"
        user="owner"
        cue={cue}
      />
      <PageBody>
        <div className={o.dash}>
          <div className={o.dashTiles}>
            <VisitsTile uid={uid} p={p} cnt={cnt} cue={cue} />
            <VoiceTile p={p} cnt={cnt} cue={cue} />
            <AskTile p={p} cue={cue} />
          </div>
          <MoneyTile uid={uid} p={p} cnt={cnt} cue={cue} />
          <div className={o.dashLeft}>
            <ChairsCard uid={uid} p={p} cue={cue} />
            <AlertsStrip cue={cue} />
            <div className={o.dashRow3}>
              <BilledCard uid={uid} p={p} cue={cue} />
              <OwedCard p={p} cue={cue} />
            </div>
          </div>
          <FollowUps uid={uid} p={p} s={s} on={on} cue={cue} />
        </div>
      </PageBody>
    </>
  );
}

function VisitsTile({ uid, p, cnt, cue }: { uid: string; p: number; cnt: number; cue?: TourCue }) {
  return (
    <Card tone="dashed" pad={14} className={o.tile} id={`${uid}-visits`} style={join(rise(p, 0), ringFor(cue, "visits"))}>
      <div className={o.visitsTop}>
        <span className={o.tileIcon} aria-hidden>
          <CalendarDays strokeWidth={1.75} />
        </span>
        <span className={o.big} style={{ width: px(40) }}>
          {countInt(VISITS_TODAY.total, cnt)}
        </span>
        <span className={o.stack}>
          <span className={o.tileLabel}>visits today</span>
          <span className={o.tileMuted}>
            {VISITS_TODAY.newPatients} new · {VISITS_TODAY.returning} returning
          </span>
        </span>
      </div>
      <StackBar
        segments={VISIT_PARTS.map((x) => ({ value: x.n, color: x.color, label: x.word }))}
        w={219}
        h={8}
        p={cnt}
        label={`Visits today by status: ${VISIT_PARTS.map((x) => `${x.n} ${x.word}`).join(", ")}`}
      />
      <div className={o.visitLegend}>
        <Legend items={VISIT_PARTS.map((x) => ({ label: `${x.n} ${x.word}`, color: x.color }))} />
      </div>
      <Btn kind="primary" size="s" icon={Plus} style={{ alignSelf: "flex-start" }}>
        New appointment
      </Btn>
    </Card>
  );
}

function VoiceTile({ p, cnt, cue }: { p: number; cnt: number; cue?: TourCue }) {
  return (
    <Card tone="mint" pad={16} className={o.tile} style={join(rise(p, 0.05), ringFor(cue, "voice"))}>
      <div className={o.voiceTop}>
        <span className={o.whiteDisc} aria-hidden>
          <PhoneCall strokeWidth={1.75} />
        </span>
        <span className={o.stack}>
          <span className={o.voiceName}>Odanta Voice</span>
          <span className={o.voiceLive}>
            <i className={o.liveDot} aria-hidden />
            {CALLS.card.live}
          </span>
        </span>
        <WaveBars size={18} style={{ marginLeft: "auto" }} />
      </div>
      <p className={o.voiceCount}>
        <span className={o.big} style={{ width: px(36) }}>
          {countInt(CALLS.total, cnt)}
        </span>
        <span className={o.voiceUnit}>calls today</span>
      </p>
      <p className={o.voiceLine}>{CALLS.card.booked}</p>
      <p className={cx(o.voiceLine, o.voiceHair)}>{CALLS.card.handed}</p>
    </Card>
  );
}

function AskTile({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card tone="peri" pad={16} className={o.tile} style={join(rise(p, 0.1), ringFor(cue, "ask"))}>
      <p className={o.askKicker}>{DASH_ASK.kicker}</p>
      <p className={o.askQ}>{DASH_ASK.question}</p>
      <IconBtn icon={ArrowUpRight} label={`${DASH_ASK.kicker}: ${DASH_ASK.question}`} size={36} kind="charcoal" style={{ marginLeft: "auto", marginTop: "auto" }} />
    </Card>
  );
}

function MoneyTile({ uid, p, cnt, cue }: { uid: string; p: number; cnt: number; cue?: TourCue }) {
  return (
    <Card pad={18} className={o.tile} id={`${uid}-collected`} style={join(rise(p, 0.15), ringFor(cue, "collected"))}>
      <div className={o.moneyTop}>
        <div className={o.stack}>
          <span className={o.tileMuted}>Collected today</span>
          <Inr value={countInt(MONEY.collectedToday, cnt)} small prop className={o.bigMoney} />
        </div>
        <dl className={o.moneyStats}>
          <div>
            <dt>Billed today</dt>
            <dd>
              <Inr value={MONEY.billedToday} />
            </dd>
          </div>
          <div>
            <dt>Expenses entered today</dt>
            <dd>
              <Inr value={MONEY.expensesToday} />
            </dd>
          </div>
        </dl>
      </div>
      <StackBar
        segments={MONEY.byMethod.map((m, i) => ({ value: m.value, color: METHOD_COLORS[i], label: m.label }))}
        w={414}
        h={10}
        p={cnt}
        label={`Collected today by method: ${MONEY.byMethod.map((m) => `${m.label} ${inr(m.value)}`).join(", ")}`}
      />
      <div className={o.moneyLegend}>
        <Legend items={MONEY.byMethod.map((m, i) => ({ label: m.label, value: inr(m.value), color: METHOD_COLORS[i] }))} />
      </div>
    </Card>
  );
}

function ChairsCard({ uid, p, cue }: { uid: string; p: number; cue?: TourCue }) {
  return (
    <Card pad={14} className={o.chairs} id={`${uid}-chairs`} style={join(rise(p, 0.2), ringFor(cue, "chairs"))}>
      <div className={o.cardHead}>
        <p className={o.cardTitle}>Chairs now</p>
        <Chip size="s" icon={Clock}>
          {TODAY.nowLabel}
        </Chip>
      </div>
      <div className={o.chairGrid}>
        {CHAIRS_NOW.map((c) => (
          <Tile key={c.chair} className={o.chair}>
            <p className={o.chairHead}>
              <b>Chair {c.chair}</b> · {c.dentist}
            </p>
            {c.patient ? (
              <>
                <div className={o.chairWho}>
                  <Who name={c.patient} size={26} />
                  <span className={o.stack}>
                    <span className={o.chairName}>{c.patient}</span>
                    <span className={o.chairWork}>{c.work}</span>
                  </span>
                </div>
                <div className={o.chairTime}>
                  <span className={o.timeBar} role="img" aria-label={`${c.minutes} of ${c.of} minutes`}>
                    <i style={{ width: `${Math.round(((c.minutes ?? 0) / (c.of ?? 1)) * 1000) / 10}%` }} />
                  </span>
                  <span>
                    {c.minutes} of {c.of} minutes
                  </span>
                </div>
              </>
            ) : (
              <div className={o.chairFree}>
                <Clock aria-hidden strokeWidth={1.75} />
                {c.free}
              </div>
            )}
            <p className={o.chairNext}>
              <span>Next: {c.next}</span>
              <span className={o.muted}>{c.nextNote}</span>
            </p>
          </Tile>
        ))}
      </div>
    </Card>
  );
}

function AlertsStrip({ cue }: { cue?: TourCue }) {
  const more = `${ALERTS_MORE.label}: ${ALERTS_MORE.items.join("; ")}`;
  return (
    <div className={o.alerts} role="list" aria-label="Alerts" style={ringFor(cue, "alerts")}>
      {ALERTS.map((a) => (
        <span key={a.text} role="listitem">
          <StatusChip tone={a.tone} size="s" icon={TriangleAlert} dot={false}>
            {a.text}
          </StatusChip>
        </span>
      ))}
      <span role="listitem" title={more} aria-label={more}>
        <Chip size="s">{ALERTS_MORE.label}</Chip>
      </span>
    </div>
  );
}

/* The six-month chart's geometry (the kit's Bars on a 368 x 118 box, ticks on the left, no in-chart legend or tag) */
const BILLED_CHART = { w: 368, h: 118, padL: 50, padR: 6, padT: 14, padB: 22, max: 1500000 } as const;

function BilledCard({ uid, p, cue }: { uid: string; p: number; cue?: TourCue }) {
  const series = [
    { label: "Billed", color: "var(--od-billed)" },
    { label: "Collected", color: "var(--od-collected)" },
  ];
  const oct = SIX_MONTHS[SIX_MONTHS.length - 1];
  const g = BILLED_CHART;
  const slotW = (g.w - g.padL - g.padR) / SIX_MONTHS.length;
  const ih = g.h - g.padT - g.padB;
  // "To the 26th" sits over October's pair, clear of September's taller bars
  const tagX = g.padL + slotW * (SIX_MONTHS.length - 0.5) + 2;
  const tagY = g.padT + ih * (1 - oct.billed / g.max) - 30;
  const tagO = easeOutCubic(span(p, 0.75, 1));
  return (
    <Card pad={16} className={o.billed} id={`${uid}-billed`} style={join(rise(p, 0.25), ringFor(cue, "billed"))}>
      <p className={o.cardTitle}>Billed and collected, last 6 months</p>
      <div className={o.billedSub}>
        <span>Oct to the 26th:</span>
        <Legend items={[{ ...series[0], value: inr(oct.billed) }, { ...series[1], value: inr(oct.collected) }]} />
      </div>
      <div className={o.billedChart}>
        <Bars
          data={SIX_MONTHS.map((m) => ({ label: m.month, values: [m.billed, m.collected] }))}
          series={series}
          w={g.w}
          h={g.h}
          max={g.max}
          ticks={[0, 500000, 1000000, 1500000]}
          tickLabel={(v) => (v === 0 ? "0" : lakh(v, 0))}
          valueLabel={(v) => inr(v)}
          highlight={SIX_MONTHS.length - 1}
          p={p}
          legend={false}
          label={`Billed and collected, last 6 months: ${SIX_MONTHS.map((m) => `${m.month} ${inr(m.billed)} billed, ${inr(m.collected)} collected`).join("; ")}`}
        />
        <span className={o.billedTag} style={{ left: px(tagX), top: px(tagY), opacity: tagO < 1 ? Math.round(tagO * 100) / 100 : undefined }}>
          To the 26th
        </span>
      </div>
    </Card>
  );
}

function OwedCard({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card pad={16} className={o.owed} style={join(rise(p, 0.3), ringFor(cue, "owed"))}>
      <span className={o.tileMuted}>Still to collect</span>
      <Inr value={MONEY.allOpen} small prop className={o.bigMoney30} />
      <StackBar
        segments={AGEING.map((a, i) => ({ value: a.value, color: SEQ[i], label: a.label }))}
        w={218}
        h={8}
        p={p}
        label={`Still to collect by age: ${AGEING.map((a) => `${a.label} ${inr(a.value)}`).join(", ")}`}
      />
      <div className={o.owedLegend}>
        <Legend column items={AGEING.map((a, i) => ({ label: a.label, value: inr(a.value), color: SEQ[i] }))} />
      </div>
      <p className={o.advLine}>
        <i aria-hidden />
        Advances held
        <Inr value={MONEY.advancesHeld} className={o.advValue} />
      </p>
    </Card>
  );
}

/* ———— Today's follow-ups (plan §3.4.4) ———— */

/** Rows whose last line runs to two lines on the 450 card */
const FU_LONG = new Set(["kiran"]);
const FU = { l1: 22, l2: 15, l3: 15, extra: 14, gap: 6, list: 300 } as const;
const fuHeight = (r: FollowUpRow) => FU.l1 + FU.l2 + FU.l3 + (FU_LONG.has(r.id) ? FU.extra : 0);

const FU_ACTION_ICON: Readonly<Record<string, LucideIcon>> = {
  "Call back": Phone,
  "Call now": Phone,
  Call: Phone,
  "Let AI call now": PhoneCall,
  "Send link again": Send,
  "Payment reminder": Send,
  Open: ChevronRight,
};

function fuRowsOf(tab: DashboardTab): readonly FollowUpRow[] {
  return tab === "all" ? FOLLOW_UPS.rows : FOLLOW_UPS_BY_TAB[tab];
}

function FollowUps({ uid, p, s, on, cue }: { uid: string; p: number; s: DashboardState; on?: (a: DashboardAction) => void; cue?: TourCue }) {
  const rows = fuRowsOf(s.tab);
  const isDone = (r: FollowUpRow) => !!r.done || s.done.includes(canon(r.id));
  const marked = s.done.map((id) => rows.find((r) => !r.done && canon(r.id) === id)).filter((r): r is FollowUpRow => !!r);
  const order = [...rows.filter((r) => !isDone(r)), ...rows.filter((r) => r.done), ...marked];
  const tops = new Map<string, number>();
  let y = 0;
  for (const r of order) {
    tops.set(r.id, y);
    y += fuHeight(r) + FU.gap;
  }
  const doneCount = FOLLOW_UPS.done + s.done.length;
  const tap = cue?.k?.tap;
  return (
    <Card pad={16} className={o.fu} id={`${uid}-followups`} style={join(rise(p, 0.12), ringFor(cue, "followups"))}>
      <div className={o.fuHead}>
        <p className={o.cardTitle}>Today&apos;s follow-ups</p>
        <span className={o.fuProgress}>
          {doneCount} of {FOLLOW_UPS.total} done
          <span className={o.fuBar} role="img" aria-label={`${doneCount} of ${FOLLOW_UPS.total} follow-ups done`}>
            <i style={{ width: `${Math.round((doneCount / FOLLOW_UPS.total) * 1000) / 10}%` }} />
          </span>
        </span>
        <LinkBtn>
          {FOLLOW_UPS.footer.all}
          <ChevronRight aria-hidden strokeWidth={1.75} />
        </LinkBtn>
      </div>
      <PillTabs
        items={FOLLOW_UPS.tabs}
        active={s.tab}
        onSelect={on ? (k) => on({ type: "tab", tab: k as DashboardTab }) : undefined}
        size="s"
        equal={false}
        onCard
        label="Follow-up types"
        cue={cue}
        style={{ alignSelf: "flex-start" }}
      />
      <div className={o.fuList}>
        {rows.map((r) => (
          <FollowUpLine
            key={r.id}
            r={r}
            top={tops.get(r.id) ?? 0}
            first={(tops.get(r.id) ?? 0) === 0}
            done={isDone(r)}
            hidden={(tops.get(r.id) ?? 0) + fuHeight(r) > FU.list}
            calling={s.aiCalling.includes(personOf(r.id)) || (personOf(r.id) === "bindu" && tap !== undefined && tap >= 0.7)}
            pressed={personOf(r.id) === "bindu" && tap !== undefined && tap >= 0.4 && tap < 0.7}
            on={on}
            cue={cue}
          />
        ))}
      </div>
      <p className={o.fuFoot}>
        <PhoneCall aria-hidden strokeWidth={1.75} />
        <span>{FOLLOW_UPS.footer.text}</span>
        <LinkBtn>{FOLLOW_UPS.footer.action}</LinkBtn>
      </p>
    </Card>
  );
}

function FollowUpLine({
  r,
  top,
  first,
  hidden,
  done,
  calling,
  pressed,
  on,
  cue,
}: {
  r: FollowUpRow;
  top: number;
  first: boolean;
  hidden: boolean;
  done: boolean;
  calling: boolean;
  pressed: boolean;
  on?: (a: DashboardAction) => void;
  cue?: TourCue;
}) {
  const bindu = personOf(r.id) === "bindu";
  const chip: { tone: Tone; label: string } = done ? { tone: "good", label: "Done" } : calling ? FOLLOW_UPS.aiCalling : r.chip;
  const tagLast = !!r.via && r.detail === r.via;
  const tagInline = !!r.via && !tagLast;
  const detail = calling && r.detail ? r.detail.split(" · ")[0] : r.detail;
  const urgent = r.chip.label === LABELS.needsPerson;
  const ring = bindu ? ringFor(cue, "row-bindu-action") : undefined;
  const I = FU_ACTION_ICON[r.action];
  let action: ReactNode = null;
  if (!done && calling) {
    action = (
      <span className={o.aiCallPill} style={ring}>
        <WaveBars size={12} />
        {LABELS.aiCall}
      </span>
    );
  } else if (!done) {
    const live = on && r.action === "Let AI call now" ? () => on({ type: "aiCall", id: r.id }) : undefined;
    action = (
      <Btn
        kind={r.action === "Let AI call now" ? "mint" : urgent ? "primary" : "outline"}
        size="s"
        icon={I}
        onClick={live}
        label={`${r.action}: ${r.who}`}
        style={join(SMALL_BTN, pressed && { transform: "scale(0.94)", background: "var(--od-mint-400)" }, ring)}
      >
        {r.action}
      </Btn>
    );
  }
  const box = (
    <>
      {done && <Check aria-hidden strokeWidth={2.5} />}
    </>
  );
  const check =
    on && !r.done ? (
      <button type="button" className={cx(o.check, done && o.checkOn)} aria-pressed={done} aria-label={`Done: ${r.who}, ${r.reason}`} onClick={() => on({ type: "done", id: r.id })}>
        {box}
      </button>
    ) : (
      <span className={cx(o.check, done && o.checkOn)} role="img" aria-label={done ? "Done" : "To do"}>
        {box}
      </span>
    );
  return (
    <div
      className={cx(o.fuRow, done && o.fuRowDone, first && o.fuRowFirst)}
      style={{ transform: `translateY(${px(top)})`, height: px(fuHeight(r)), visibility: hidden ? "hidden" : undefined }}
      aria-hidden={hidden || undefined}
      data-row={r.id}
    >
      {check}
      <Who name={r.who} size={28} />
      <div className={o.fuBody}>
        <div className={o.fuL1}>
          <span className={o.fuName}>{r.who}</span>
          <StatusChip tone={chip.tone} size="s">
            {chip.label}
          </StatusChip>
          <span className={o.grow} />
          {action}
        </div>
        <p className={o.fuL2}>
          <span className={o.fuReason}>{r.reason}</span>
          {tagInline && <AiTag style={{ height: px(15) }}>{r.via}</AiTag>}
        </p>
        <div className={o.fuL3}>{tagLast ? <AiTag style={{ height: px(15) }}>{r.via}</AiTag> : <span className={o.fuDetail}>{detail}</span>}</div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Screen 3 · Calendar (/calendar) · Front desk
   ═══════════════════════════════════════════════════════════════════════════ */

export type CalendarView = "chair" | "dentist" | "week" | "month";

export type CalendarState = {
  view: CalendarView;
  /** the visit picked (a click, or Enter on it); M then opens its list of free times */
  selected: string | null;
  /** the visit whose list of free times is open (keyboard: select a visit, press M) */
  menu: string | null;
  /** visits moved today: id → chair and start ("18:30") */
  moved: Readonly<Record<string, { chair: ChairNo; start: string }>>;
  /** a drag in progress: the visit, the slot under it, and where the pointer took hold (minutes below its start) */
  drag: { id: string; chair: ChairNo; start: string; grab: number } | null;
  /** the toast after a move ("Moved to 6:30 pm. Send Aysha a WhatsApp?") or a booking ("Booked. WhatsApp sent.") */
  toast: { kind: "moved"; id: string } | { kind: "booked" } | null;
  /** the booking drawer, opened from an empty slot: where it was opened, the time chosen, and the new-patient form */
  drawer: { chair: ChairNo; start: string; time: string; newPatient: boolean } | null;
};

export type CalendarAction =
  | { type: "view"; view: CalendarView }
  | { type: "select"; id: string | null }
  | { type: "menu"; id: string | null }
  | { type: "moveTo"; id: string; chair: ChairNo; start: string }
  | { type: "dragStart"; id: string; grab: number }
  | { type: "dragMove"; chair: ChairNo; start: string }
  | { type: "drop" }
  | { type: "dragCancel" }
  | { type: "toast"; act: "send" | "dismiss" }
  | { type: "openDrawer"; chair: ChairNo; start: string }
  | { type: "drawerTime"; time: string }
  | { type: "newPatient"; on: boolean }
  | { type: "book" }
  | { type: "closeDrawer" };

export const CALENDAR_DEFAULT: CalendarState = { view: "chair", selected: null, menu: null, moved: {}, drag: null, toast: null, drawer: null };

/** The calendar's tour keys */
export const CALENDAR_CUES = ["drop", "drag"] as const;

/* The grid on the canvas: the left column is 250 wide, the grid card 870 (page x 270); the card's header row is 48,
   its time column 58, each chair column 200; 9:00 am to 7:00 pm at 0.9 design pixels a minute (54 an hour). */
const CAL = { leftW: 250, gridX: 270, gridW: 870, headH: 48, timeW: 58, colW: 200, pxMin: 0.9, open: 540, close: 1140 } as const;
const NOW = mins(TODAY.now);
/** The first half hour still to come (12:00) */
const FIRST_FREE = Math.ceil(NOW / 30) * 30;
const LUNCH_FROM = mins(LUNCH.start);
const LUNCH_TO = mins(LUNCH.end);
const calY = (m: number) => CAL.headH + (m - CAL.open) * CAL.pxMin;
const GRID_CANVAS_X = PAGE.x + CAL.gridX;
const durOf = (v: Visit) => mins(v.end) - mins(v.start);
const canMove = (v: Visit) => v.status === "confirmed" || v.status === "notConfirmed";
const nameOf = (v: Visit) => (v.age ? `${v.patient} (${v.age})` : v.patient);

/** Where a visit sits now (moved or as booked) */
function placeOf(v: Visit, moved: CalendarState["moved"]): { chair: ChairNo; start: number; end: number } {
  const mv = moved[v.id];
  const start = mv ? mins(mv.start) : mins(v.start);
  return { chair: mv?.chair ?? v.chair, start, end: start + durOf(v) };
}

/** Why a slot can't take a visit: busy with another visit, lunch, or before now (null when it can) */
function clashOf(id: string, chair: ChairNo, start: number, dur: number, moved: CalendarState["moved"]): { text: string } | null {
  const end = start + dur;
  if (start < FIRST_FREE || start < CAL.open || end > CAL.close) return { text: "" };
  if (start < LUNCH_TO && LUNCH_FROM < end) return { text: LUNCH.label };
  for (const v of VISITS) {
    if (v.id === id || v.status === "cancelled") continue;
    const pl = placeOf(v, moved);
    if (pl.chair === chair && pl.start < end && start < pl.end) return { text: `Chair ${chair} is busy ${hm12(fromMins(pl.start))} to ${hm12(fromMins(pl.end))}` };
  }
  return null;
}

/** The free starts (every half hour still to come) in a chair for a visit of this length */
function freeStarts(chair: ChairNo, dur: number, moved: CalendarState["moved"], ignore = "", from = FIRST_FREE): number[] {
  const out: number[] = [];
  for (let m = Math.max(from, FIRST_FREE); m + dur <= CAL.close; m += 30) if (!clashOf(ignore, chair, m, dur, moved)) out.push(m);
  return out;
}

/** The booking drawer books Athira Varghese's next step from her plan, a 30-minute crown fit with Dr. Nisha (Chair 1) */
const DRAWER_CHAIR: ChairNo = 1;
const DRAWER_DUR = 30;
function drawerChips(st: { chair: ChairNo; start: string; newPatient: boolean }, moved: CalendarState["moved"]): string[] {
  const chair = st.newPatient ? st.chair : DRAWER_CHAIR;
  return freeStarts(chair, DRAWER_DUR, moved, "", mins(st.start)).slice(0, 3).map(fromMins);
}

export function calendarReduce(s: CalendarState, a: CalendarAction): CalendarState {
  switch (a.type) {
    case "view":
      return s.view === a.view ? s : { ...s, view: a.view, menu: null, drag: null };
    case "select":
      return s.selected === a.id && !s.menu ? s : { ...s, selected: a.id, menu: null };
    case "menu":
      return { ...s, menu: a.id, selected: a.id ?? s.selected };
    case "moveTo": {
      const v = visitById(a.id);
      if (!v || !canMove(v) || clashOf(a.id, a.chair, mins(a.start), durOf(v), s.moved)) return s;
      return { ...s, moved: { ...s.moved, [a.id]: { chair: a.chair, start: a.start } }, menu: null, drag: null, selected: a.id, toast: { kind: "moved", id: a.id } };
    }
    case "dragStart": {
      const v = visitById(a.id);
      if (!v || !canMove(v) || s.view !== "chair") return s;
      const pl = placeOf(v, s.moved);
      return { ...s, drag: { id: a.id, chair: pl.chair, start: fromMins(pl.start), grab: a.grab }, menu: null, selected: a.id, toast: null };
    }
    case "dragMove":
      if (!s.drag || (s.drag.chair === a.chair && s.drag.start === a.start)) return s;
      return { ...s, drag: { ...s.drag, chair: a.chair, start: a.start } };
    case "drop": {
      if (!s.drag) return s;
      const v = visitById(s.drag.id);
      if (!v) return { ...s, drag: null };
      const pl = placeOf(v, s.moved);
      const to = mins(s.drag.start);
      if ((pl.chair === s.drag.chair && pl.start === to) || clashOf(v.id, s.drag.chair, to, durOf(v), s.moved)) return { ...s, drag: null };
      return { ...s, drag: null, moved: { ...s.moved, [v.id]: { chair: s.drag.chair, start: s.drag.start } }, toast: { kind: "moved", id: v.id } };
    }
    case "dragCancel":
      return s.drag ? { ...s, drag: null } : s;
    case "toast":
      return s.toast ? { ...s, toast: null } : s;
    case "openDrawer": {
      const d = { chair: a.chair, start: a.start, newPatient: false };
      return { ...s, drawer: { ...d, time: drawerChips(d, s.moved)[0] ?? a.start }, menu: null, drag: null, toast: null };
    }
    case "drawerTime":
      return s.drawer ? { ...s, drawer: { ...s.drawer, time: a.time } } : s;
    case "newPatient": {
      if (!s.drawer) return s;
      const d = { ...s.drawer, newPatient: a.on };
      return { ...s, drawer: { ...d, time: drawerChips(d, s.moved)[0] ?? d.start } };
    }
    case "book":
      return s.drawer ? { ...s, drawer: null, toast: { kind: "booked" } } : s;
    case "closeDrawer":
      return s.drawer ? { ...s, drawer: null } : s;
    default:
      return s;
  }
}

/** A visit's block on the canvas (chair view) */
function blockBox(chair: ChairNo, start: number, dur: number): Box {
  return { x: GRID_CANVAS_X + CAL.timeW + (chair - 1) * CAL.colW + 3, y: PAGE.y + calY(start) + 1, w: CAL.colW - 6, h: dur * CAL.pxMin - 2 };
}

/** Every zoom and ring target on the calendar, in canvas design pixels */
export const CALENDAR_BOXES: Record<string, Box> = {
  grid: onCanvas(CAL.gridX, 0, CAL.gridW, 608),
  chair1: { x: GRID_CANVAS_X + CAL.timeW, y: PAGE.y, w: CAL.colW, h: 588 },
  chair3: { x: GRID_CANVAS_X + CAL.timeW + 2 * CAL.colW, y: PAGE.y, w: CAL.colW, h: 500 },
  aysha: blockBox(1, mins("15:00"), 30),
  "slot-chair1-1830": blockBox(1, mins("18:30"), 30),
  haris: blockBox(3, mins("16:30"), 30),
  month: onCanvas(0, 0, CAL.leftW, 360),
  queue: onCanvas(0, 372, CAL.leftW, 236),
  /** the toast after the drop at 6:30 pm (measured): just above Aysha's new slot */
  toast: { x: 380, y: 647, w: 440, h: 48 },
};

/** The tour's drag of Aysha's block (scene 5): its start minute along the path, and the moment it is in */
function tourDrag(t: number): { m: number; phase: "rest" | "lift" | "move" | "clash" | "drop" | "done" } {
  if (t <= 0) return { m: 900, phase: "rest" };
  if (t < 0.08) return { m: 900, phase: "lift" };
  if (t < 0.45) return { m: 900 + 180 * easeInOutCubic(span(t, 0.08, 0.45)), phase: "move" };
  if (t < 0.8) return { m: 1080, phase: "clash" };
  if (t < 0.92) return { m: 1080 + 30 * easeInOutCubic(span(t, 0.8, 0.92)), phase: "move" };
  if (t < 1) return { m: 1110, phase: "drop" };
  return { m: 1110, phase: "done" };
}

/** The dragged block's box on the canvas at the tour's drag progress t (for the cursor) */
export function calendarDragBox(t: number): Box {
  return blockBox(1, tourDrag(clamp01(t)).m, 30);
}

/* The week view: Monday is today's real list; the other days are drawn from each day's visits (data.ts WEEK) and who works
   that day (Dr. Ann's braces on Tuesday and Friday, Dr. Faisal's root canals on Thursday, Dr. Hari's implants on Saturday). */
type WeekBlock = { lane: number; start: number; dur: number; slot: Slot };
const WEEK_PLAN: Readonly<Record<number, readonly { lane: number; n: number; mix: readonly Slot[] }[]>> = {
  2: [
    { lane: 0, n: 8, mix: [4, 7, 5, 4, "other", 2] },
    { lane: 1, n: 12, mix: [6] },
    { lane: 2, n: 8, mix: [2, 4, 5, 3, 2, 4] },
  ],
  3: [
    { lane: 0, n: 9, mix: [4, 5, 7, 2, 4, "other"] },
    { lane: 2, n: 12, mix: [2, 4, 5, 2, 3, 4] },
    { lane: 3, n: 9, mix: [4, 2, 5] },
  ],
  4: [
    { lane: 0, n: 10, mix: [4, 7, 5, 4, "other", 2] },
    { lane: 1, n: 7, mix: [1] },
    { lane: 2, n: 14, mix: [2, 4, 5, 3, 2, 4] },
  ],
  5: [
    { lane: 0, n: 7, mix: [4, 7, 5, 2, "other"] },
    { lane: 1, n: 10, mix: [6] },
    { lane: 2, n: 7, mix: [2, 4, 5, 3] },
    { lane: 3, n: 5, mix: [4, 2, 5] },
  ],
  6: [
    { lane: 0, n: 7, mix: [4, 7, 5, 2, "other"] },
    { lane: 1, n: 4, mix: ["other"] },
    { lane: 2, n: 8, mix: [2, 4, 5, 3] },
    { lane: 3, n: 5, mix: [4, 2, 5] },
  ],
};
const slotDur = (slot: Slot) => (slot === 1 || slot === 7 || slot === "other" ? 60 : 30);

function laneBlocks(lane: number, n: number, mix: readonly Slot[]): WeekBlock[] {
  const slots = Array.from({ length: n }, (_, i) => mix[i % mix.length]);
  const halfHours = slots.reduce((a, sl) => a + slotDur(sl) / 30, 0);
  for (let free = 18 - halfHours; free >= 0; free--) {
    const out: WeekBlock[] = [];
    let t: number = CAL.open;
    let ok = true;
    slots.forEach((sl, i) => {
      const dur = slotDur(sl);
      if (t < LUNCH_TO && t + dur > LUNCH_FROM) t = LUNCH_TO;
      out.push({ lane, start: t, dur, slot: sl });
      t += dur;
      if (Math.floor(((i + 1) * free) / n) > Math.floor((i * free) / n)) t += 30;
      if (t > CAL.close) ok = false;
    });
    if (ok && out.every((b) => b.start + b.dur <= CAL.close)) return out;
  }
  return [];
}

function weekBlocks(iso: string): WeekBlock[] {
  const { dow } = parseDay(iso);
  if (iso === TODAY.iso) return VISITS.filter((v) => v.status !== "cancelled").map((v) => ({ lane: v.chair - 1, start: mins(v.start), dur: durOf(v), slot: v.slot }));
  return (WEEK_PLAN[dow] ?? []).flatMap((l) => laneBlocks(l.lane, l.n, l.mix));
}

/** Booked chair hours against the day's 36 (4 chairs, 9 open hours each) */
const CHAIR_HOURS = 4 * ((CAL.close - CAL.open - (LUNCH_TO - LUNCH_FROM)) / 60);

const VISITING_ON: Readonly<Record<number, DentistKey>> = { 1: "faisal", 2: "ann", 4: "faisal", 5: "ann", 6: "hari" };

const DENTIST_COLS: readonly { key: DentistKey; chair?: ChairNo }[] = [
  { key: "nisha", chair: 1 },
  { key: "faisal", chair: 2 },
  { key: "joel", chair: 3 },
  { key: "sara", chair: 4 },
  { key: "ann" },
  { key: "hari" },
];

const CAL_VIEWS = [
  { key: "chair", label: "By chair" },
  { key: "dentist", label: "By dentist" },
  { key: "week", label: "Week" },
  { key: "month", label: "Month" },
] as const;

export function CalendarPage({ uid, p = 1, s = CALENDAR_DEFAULT, on, cue }: ScreenProps<CalendarState, CalendarAction>) {
  const dragT = cue?.k?.drag;
  const tour = dragT === undefined ? null : tourDrag(clamp01(dragT));
  const moved = tour && (tour.phase === "drop" || tour.phase === "done") ? { ...s.moved, "c1-1500": { chair: 1 as ChairNo, start: "18:30" } } : s.moved;
  const ayshaToast = tour && dragT !== undefined && dragT >= 0.96 ? clamp01((dragT - 0.96) / 0.04) : 0;
  const openDrawer = on ? () => on({ type: "openDrawer", chair: 1, start: "15:30" }) : undefined;
  return (
    <>
      <TopBar
        kicker="Kakkanad"
        title="Calendar"
        user="frontDesk"
        search="Search patients, phone numbers, bills"
        action={{ label: "New appointment", onClick: openDrawer }}
        extra={
          <>
            <PillTabs
              items={CAL_VIEWS}
              active={s.view}
              onSelect={on ? (k) => on({ type: "view", view: k as CalendarView }) : undefined}
              size="s"
              label="Calendar views"
              cue={cue}
            />
            <span className={o.dateNav}>
              <span className={o.dateArrow} aria-hidden>
                <ChevronLeft strokeWidth={1.75} />
              </span>
              {s.view === "month" ? TODAY.month : s.view === "week" ? "26 to 31 Oct 2026" : TODAY.calendar}
              <span className={o.dateArrow} aria-hidden>
                <ChevronRight strokeWidth={1.75} />
              </span>
            </span>
            <Btn size="s">Today</Btn>
            <IconBtn icon={SlidersHorizontal} label="Filter" size={36} />
          </>
        }
        cue={cue}
      />
      <PageBody>
        <div className={o.cal}>
          <div className={o.calLeft}>
            <MonthCard p={p} cue={cue} />
            <QueueCard p={p} cue={cue} />
          </div>
          <div className={o.calGridCard} style={join(rise(p, 0.1), ringFor(cue, "grid"))}>
            {s.view === "week" ? (
              <WeekView uid={uid} />
            ) : s.view === "month" ? (
              <MonthView />
            ) : (
              <DayGrid uid={uid} s={s} on={on} cue={cue} moved={moved} tour={tour} />
            )}
          </div>
          {(s.toast || ayshaToast > 0) && (
            <div className={o.calToast} style={join(toastPlace(s.toast ?? { kind: "moved", id: "c1-1500" }, moved), ayshaToast > 0 && !s.toast ? { opacity: Math.round(ayshaToast * 100) / 100 } : undefined)}>
              <CalendarToast toast={s.toast ?? { kind: "moved", id: "c1-1500" }} moved={moved} on={on} />
            </div>
          )}
        </div>
      </PageBody>
      {s.drawer && <BookingDrawer uid={uid} d={s.drawer} moved={s.moved} on={on} />}
    </>
  );
}

/** Where the toast sits (page pixels): a move's toast just above the moved block, from its chair's left edge; a booking's at the grid's foot */
function toastPlace(toast: NonNullable<CalendarState["toast"]>, moved: CalendarState["moved"]): CSSProperties {
  const v = toast.kind === "moved" ? visitById(toast.id) : undefined;
  if (!v) return { left: px(CAL.gridX + CAL.gridW / 2), bottom: px(18), transform: "translateX(-50%)" };
  const pl = placeOf(v, moved);
  const y = calY(pl.start);
  const left = Math.min(CAL.gridX + CAL.timeW + (pl.chair - 1) * CAL.colW - 64, 1140 - 440);
  return y > 120 ? { left: px(left), top: px(y - 54) } : { left: px(left), top: px(y + durOf(v) * CAL.pxMin + 8) };
}

function CalendarToast({ toast, moved, on }: { toast: NonNullable<CalendarState["toast"]>; moved: CalendarState["moved"]; on?: (a: CalendarAction) => void }) {
  if (toast.kind === "booked") return <Toast>{BOOKING.booked}</Toast>;
  const v = visitById(toast.id);
  if (!v) return null;
  const pl = placeOf(v, moved);
  return (
    <Toast
      actions={[
        { label: "Send", onClick: on ? () => on({ type: "toast", act: "send" }) : undefined },
        { label: "Not now", ghost: true, onClick: on ? () => on({ type: "toast", act: "dismiss" }) : undefined },
      ]}
    >
      Moved to {t12(fromMins(pl.start))}. Send {firstName(v.patient)} a WhatsApp?
    </Toast>
  );
}

function MonthCard({ p, cue }: { p: number; cue?: TourCue }) {
  const days: Record<number, { load: number }> = {};
  for (const [d, n] of Object.entries(OCTOBER_VISITS)) days[Number(d)] = { load: n / 36 };
  const closed = Array.from({ length: 31 }, (_, i) => i + 1).filter((d) => isClosed(`2026-10-${String(d).padStart(2, "0")}`));
  return (
    <Card pad={14} className={o.monthCard} style={join(rise(p, 0), ringFor(cue, "month"))}>
      <MiniMonth
        year={2026}
        month={10}
        today={parseDay(TODAY.iso).d}
        days={days}
        closed={closed}
        mode="load"
        w={222}
        title={
          <>
            <span>{TODAY.month}</span>
            <span className={o.monthArrows} aria-hidden>
              <ChevronLeft strokeWidth={1.75} />
              <ChevronRight strokeWidth={1.75} />
            </span>
          </>
        }
        label={`${TODAY.month}: a dot under each day sized by its visits; closed on Sundays, ${Object.keys(CLOSED_DAYS)
          .map((k) => `${parseDay(k).d} Oct`)
          .join(" and ")}`}
      />
      <ul className={o.key} aria-label="Treatment colours">
        {TREATMENTS.map((t) => (
          <li key={String(t.slot)}>
            <i style={{ background: t.color }} aria-hidden />
            {t.short}
          </li>
        ))}
        <li>
          <i className={o.keyBlocked} aria-hidden />
          Blocked
        </li>
      </ul>
    </Card>
  );
}

function QueueCard({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card pad={14} className={o.queue} style={join(rise(p, 0.05), ringFor(cue, "queue"))}>
      <p className={o.qTitle}>
        Waiting now <span>({WAITING_NOW.length})</span>
      </p>
      {WAITING_NOW.map((w) => (
        <div key={w.patient} className={o.qRow}>
          <Who name={w.patient} size={28} />
          <span className={o.stack}>
            <span className={o.qName}>{w.patient}</span>
            <span className={o.qMeta}>
              {w.since} for Chair {w.chair}
            </span>
          </span>
          <Btn size="s" style={SMALL_BTN}>
            Send in
          </Btn>
        </div>
      ))}
      <p className={cx(o.qTitle, o.qTitle2)}>
        Not confirmed <span>({NOT_CONFIRMED.length})</span>
      </p>
      {NOT_CONFIRMED.map((n) => (
        <div key={n.patient} className={o.qRow2}>
          <StatusChip tone="warning" size="s" dot>
            {n.time}
          </StatusChip>
          <span className={o.qName}>{n.short}</span>
          <span className={o.qSub}>{n.patient.split(" ").slice(1).join(" ")}</span>
          <span className={o.qIcon} aria-hidden>
            <MessageCircle strokeWidth={1.75} />
          </span>
        </div>
      ))}
    </Card>
  );
}

/* ———— The day, by chair or by dentist ———— */

/** The day's columns: four chairs of 200; by dentist, the four working today at 160 and the two not in today at 80 */
function dayLanes(byDentist: boolean): { xs: number[]; ws: number[]; total: number } {
  const ws = byDentist ? DENTIST_COLS.map((c) => (c.chair ? 160 : 80)) : CHAIRS.map(() => CAL.colW);
  const xs = ws.map((_, i) => CAL.timeW + ws.slice(0, i).reduce((acc, w) => acc + w, 0));
  return { xs, ws, total: ws.reduce((acc, w) => acc + w, 0) };
}

function DayGrid({
  uid,
  s,
  on,
  cue,
  moved,
  tour,
}: {
  uid: string;
  s: CalendarState;
  on?: (a: CalendarAction) => void;
  cue?: TourCue;
  moved: CalendarState["moved"];
  tour: ReturnType<typeof tourDrag> | null;
}) {
  const byDentist = s.view === "dentist";
  const { xs, ws, total } = dayLanes(byDentist);
  const laneOf = (chair: ChairNo) => (byDentist ? DENTIST_COLS.findIndex((c) => c.chair === chair) : chair - 1);
  const hours = Array.from({ length: (CAL.close - CAL.open) / 60 + 1 }, (_, i) => CAL.open + i * 60);
  const drop = cue?.k?.drop;
  const dragV = s.drag ? visitById(s.drag.id) : undefined;
  const dragClash = s.drag && dragV ? clashOf(dragV.id, s.drag.chair, mins(s.drag.start), durOf(dragV), moved) : null;
  const tint = s.drag && dragV ? freeStarts(s.drag.chair, durOf(dragV), moved, dragV.id).map((m) => ({ chair: s.drag!.chair, m, dur: durOf(dragV) })) : [];
  const lifting = !!tour && (tour.phase === "lift" || tour.phase === "move" || tour.phase === "clash");
  const tourTint = lifting ? freeStarts(1, 30, moved, "c1-1500").map((m) => ({ chair: 1 as ChairNo, m, dur: 30 })) : [];
  const free = on && !byDentist && !s.drag ? CHAIRS.flatMap((c) => freeStarts(c.chair, 30, moved).map((m) => ({ chair: c.chair, m }))) : [];
  const slotStyle = (chair: ChairNo, m: number, dur: number): CSSProperties => ({
    left: px(xs[chair - 1] + 3),
    top: px(calY(m) - CAL.headH + 1),
    width: px(ws[chair - 1] - 6),
    height: px(dur * CAL.pxMin - 2),
  });
  return (
    <div className={o.grid} data-cal-grid="" id={`${uid}-grid`}>
      {/* column heads */}
      <div className={o.gridHead} style={{ gridTemplateColumns: `${px(CAL.timeW)} ${ws.map((w) => px(w)).join(" ")}` }}>
        <span />
        {byDentist
          ? DENTIST_COLS.map((c) => {
              const d = DENTISTS[c.key];
              const n = c.chair ? VISITS.filter((v) => placeOf(v, moved).chair === c.chair).length : 0;
              return (
                <div key={c.key} className={cx(o.colHead, !c.chair && o.colHeadOff)}>
                  {c.chair && <Avatar initials={d.initials} tint={d.tint} size={24} />}
                  <span className={o.stack}>
                    <span className={o.colTitle}>{d.name}</span>
                    <span className={o.colSub}>{c.chair ? `Chair ${c.chair} · ${n} visits` : "Not in today"}</span>
                  </span>
                </div>
              );
            })
          : CHAIRS.map((c) => {
              const d = DENTISTS[c.dentist];
              const n = VISITS.filter((v) => placeOf(v, moved).chair === c.chair).length;
              const [chairWord, ...rest] = c.label.split(" · ");
              return (
                <div key={c.chair} className={o.colHead} style={ringFor(cue, `chair${c.chair}`)}>
                  <Avatar initials={d.initials} tint={d.tint} size={26} />
                  <span className={o.stack}>
                    <span className={o.colTitle}>
                      {chairWord} <span className={o.colCount}>{n} visits</span>
                    </span>
                    <span className={o.colSub}>{rest.join(" · ")}</span>
                  </span>
                </div>
              );
            })}
      </div>
      {/* the body: hours, lunch, the now line, blocks */}
      <div className={o.gridBody}>
        {hours.map((h) => (
          <div key={h} className={o.hourLine} style={{ top: px(calY(h) - CAL.headH) }}>
            <span className={o.hourLabel}>{t12(fromMins(h))}</span>
          </div>
        ))}
        {hours.slice(0, -1).map((h) => (
          <div key={`half${h}`} className={o.halfLine} style={{ top: px(calY(h + 30) - CAL.headH) }} />
        ))}
        {byDentist &&
          DENTIST_COLS.map((c, i) =>
            c.chair ? null : (
              <div key={c.key} className={o.offCol} style={{ left: px(xs[i] + 3), width: px(ws[i] - 6) }}>
                <span>Not in today</span>
              </div>
            ),
          )}
        <div className={o.lunch} style={{ top: px(calY(LUNCH_FROM) - CAL.headH), height: px((LUNCH_TO - LUNCH_FROM) * CAL.pxMin), left: px(CAL.timeW + 3), width: px(total - 6) }}>
          <span>{LUNCH.label}</span>
        </div>
        {[...tint, ...tourTint].map((t) => (
          <div key={`t${t.chair}-${t.m}`} className={o.tint} style={slotStyle(t.chair, t.m, t.dur)} />
        ))}
        {free.map((f) => (
          <button
            key={`f${f.chair}-${f.m}`}
            type="button"
            tabIndex={-1}
            className={o.freeSlot}
            style={slotStyle(f.chair, f.m, 30)}
            aria-label={`Book Chair ${f.chair} at ${t12(fromMins(f.m))}`}
            onClick={() => on?.({ type: "openDrawer", chair: f.chair, start: fromMins(f.m) })}
          >
            <Plus aria-hidden strokeWidth={1.75} />
            {t12(fromMins(f.m))}
          </button>
        ))}
        {VISITS.map((v) => {
          const pl = placeOf(v, moved);
          const lane = laneOf(pl.chair);
          if (lane < 0) return null;
          const tourGhost = v.id === "c1-1500" && lifting;
          return (
            <CalVisit
              key={v.id}
              v={v}
              uid={uid}
              x={xs[lane]}
              w={ws[lane]}
              start={tourGhost ? mins(v.start) : pl.start}
              chair={pl.chair}
              s={s}
              on={byDentist ? undefined : on}
              cue={cue}
              ghost={s.drag?.id === v.id || tourGhost}
              dropIn={v.id === "c3-1630" && drop !== undefined ? clamp01(drop) : undefined}
              hoverLeft={!byDentist && lane >= 3}
              hoverUp={pl.start >= 960}
            />
          );
        })}
        {/* the lifted block: the viewer's drag, or the tour's */}
        {s.drag && dragV && <Lifted v={dragV} x={xs[s.drag.chair - 1]} w={ws[s.drag.chair - 1]} start={mins(s.drag.start)} clash={dragClash?.text ? dragClash.text : null} />}
        {tour && lifting && (
          <Lifted v={visitById("c1-1500")!} x={xs[0]} w={ws[0]} start={tour.m} clash={tour.phase === "clash" ? clashOf("c1-1500", 1, 1080, 30, moved)?.text ?? null : null} />
        )}
        <div className={o.nowLine} style={{ top: px(calY(NOW) - CAL.headH), width: px(total) }}>
          <span className={o.nowPill}>{TODAY.nowLabel}</span>
        </div>
        {s.menu && <SlotMenu id={s.menu} moved={moved} on={on} />}
      </div>
    </div>
  );
}

function CalVisit({
  v,
  uid,
  x,
  w,
  start,
  chair,
  s,
  on,
  cue,
  ghost,
  dropIn,
  hoverLeft,
  hoverUp,
}: {
  v: Visit;
  uid: string;
  x: number;
  w: number;
  start: number;
  chair: ChairNo;
  s: CalendarState;
  on?: (a: CalendarAction) => void;
  cue?: TourCue;
  ghost: boolean;
  dropIn?: number;
  hoverLeft: boolean;
  hoverUp: boolean;
}) {
  const dur = durOf(v);
  const movable = canMove(v);
  const size = dur <= 30 ? "s" : dur <= 45 ? "m" : "l";
  const e = dropIn === undefined ? 1 : easeOutCubic(dropIn);
  const ringId = v.id === "c1-1500" ? "aysha" : v.id === "c3-1630" ? "haris" : undefined;
  const pos: CSSProperties = {
    left: px(x + 3),
    top: px(calY(start) - CAL.headH + 1),
    width: px(w - 6),
    height: px(dur * CAL.pxMin - 2),
  };
  const fall: CSSProperties | undefined =
    dropIn === undefined || e >= 1 ? undefined : { opacity: Math.round(e * 1000) / 1000, transform: `translateY(${px(-(1 - e) * 40)}) scale(${(0.96 + 0.04 * e).toFixed(3)})` };
  const handlers =
    on && movable
      ? {
          onPointerDown: (ev: PointerEvent<HTMLDivElement>) => {
            if (ev.button !== 0) return;
            const g = gridPoint(ev);
            if (!g) return;
            ev.currentTarget.setPointerCapture(ev.pointerId);
            on({ type: "dragStart", id: v.id, grab: g.min - start });
          },
          onPointerMove: (ev: PointerEvent<HTMLDivElement>) => {
            if (!s.drag || s.drag.id !== v.id) return;
            const g = gridPoint(ev);
            if (!g) return;
            const top = Math.min(CAL.close - dur, Math.max(CAL.open, Math.round((g.min - s.drag.grab) / 30) * 30));
            on({ type: "dragMove", chair: g.chair, start: fromMins(top) });
          },
          onPointerUp: (ev: PointerEvent<HTMLDivElement>) => {
            if (!s.drag || s.drag.id !== v.id) return;
            if (ev.currentTarget.hasPointerCapture(ev.pointerId)) ev.currentTarget.releasePointerCapture(ev.pointerId);
            on({ type: "drop" });
          },
          onPointerCancel: () => on({ type: "dragCancel" }),
          onKeyDown: (ev: KeyboardEvent<HTMLDivElement>) => {
            if (ev.key === "m" || ev.key === "M") {
              ev.preventDefault();
              on({ type: "menu", id: v.id });
            } else if (ev.key === "Escape" && s.menu) {
              on({ type: "menu", id: null });
            }
          },
        }
      : {};
  const phone = PATIENTS_BY_NAME.get(v.patient)?.phone;
  const owed = v.patient === ATHIRA.name ? BOOKING.hover.balance : (() => {
    const b = BILLS_OPEN.find((x) => x.patient === v.patient);
    return b ? `${inr(b.balance)} due, ${b.next}` : undefined;
  })();
  const st = VISIT_STATUS[v.status];
  return (
    <div
      className={cx(o.visitWrap, movable && on && o.movable, ghost && o.ghost, s.selected === v.id && o.selected)}
      style={join(pos, fall, ringFor(cue, ringId ?? `visit-${v.id}`))}
      data-visit={v.id}
      {...handlers}
    >
      <VisitBlock
        slot={v.slot}
        name={nameOf(v)}
        work={v.work}
        status={v.status}
        ai={v.bookedBy === "Odanta Voice"}
        alert={!!v.alert}
        size={size}
        onClick={on ? () => on({ type: "select", id: v.id }) : undefined}
        id={`${uid}-${v.id}`}
        style={{ width: "100%", height: "100%" }}
      />
      {!ghost && (
        <div className={cx(o.hover, hoverLeft && o.hoverLeft, hoverUp && o.hoverUp)} aria-hidden={on ? undefined : true}>
          <p className={o.hoverName}>{nameOf(v)}</p>
          <p className={o.hoverMeta}>
            {t12(fromMins(start))} to {t12(fromMins(start + dur))} · Chair {chair} · {v.work}
          </p>
          <StatusChip tone={st.tone} size="s">
            {st.word}
            {v.bookedBy ? `, booked by ${v.bookedBy} at ${v.bookedAt}` : ""}
          </StatusChip>
          {phone && (
            <p className={o.hoverLine}>
              <Phone aria-hidden strokeWidth={1.75} />
              <MaskedPhone value={phone} />
            </p>
          )}
          {owed && <p className={cx(o.hoverLine, o.hoverOwed)}>{owed}</p>}
          {v.alert && (
            <p className={cx(o.hoverLine, o.hoverAlert)}>
              <TriangleAlert aria-hidden strokeWidth={1.75} />
              {v.alert}
            </p>
          )}
          {v.patient === ATHIRA.name && <p className={o.hoverLine}>Last visit: {BOOKING.hover.lastVisit}</p>}
          <div className={o.hoverActions}>
            {BOOKING.hover.actions.map((a) =>
              a === "Move" && on && movable ? (
                <button key={a} type="button" className={o.hoverBtn} onClick={() => on({ type: "menu", id: v.id })}>
                  {a}
                </button>
              ) : (
                <span key={a} className={o.hoverBtn}>
                  {a}
                </span>
              ),
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const PATIENTS_BY_NAME = new Map<string, { phone?: string }>(Object.values(PATIENTS).map((x) => [x.name, x as { phone?: string }]));

/** The pointer's place on the day grid: the chair under it and the minute (the grid card is 870 design pixels wide) */
function gridPoint(ev: PointerEvent<HTMLElement>): { chair: ChairNo; min: number } | null {
  const grid = ev.currentTarget.closest("[data-cal-grid]");
  if (!grid) return null;
  const r = grid.getBoundingClientRect();
  if (!r.width) return null;
  const k = r.width / CAL.gridW;
  const x = (ev.clientX - r.left) / k;
  const y = (ev.clientY - r.top) / k;
  const lane = Math.min(3, Math.max(0, Math.floor((x - CAL.timeW) / CAL.colW)));
  return { chair: (lane + 1) as ChairNo, min: CAL.open + (y - CAL.headH) / CAL.pxMin };
}

function Lifted({ v, x, w, start, clash }: { v: Visit; x: number; w: number; start: number; clash: string | null }) {
  const dur = durOf(v);
  return (
    <div
      className={cx(o.lifted, clash !== null && o.clash)}
      style={{ left: px(x + 3), top: px(calY(start) - CAL.headH + 1), width: px(w - 6), height: px(dur * CAL.pxMin - 2) }}
      aria-hidden
    >
      <VisitBlock slot={v.slot} name={nameOf(v)} work={v.work} status={v.status} size={dur <= 30 ? "s" : "m"} style={{ width: "100%", height: "100%" }} />
      {clash && <span className={o.clashLabel}>{clash}</span>}
    </div>
  );
}

function SlotMenu({ id, moved, on }: { id: string; moved: CalendarState["moved"]; on?: (a: CalendarAction) => void }) {
  const v = visitById(id);
  if (!v) return null;
  const pl = placeOf(v, moved);
  const starts = freeStarts(pl.chair, durOf(v), moved, v.id).filter((m) => m !== pl.start);
  const lane = pl.chair - 1;
  const left = lane >= 3 ? CAL.timeW + lane * CAL.colW - 232 : CAL.timeW + (lane + 1) * CAL.colW + 6;
  const menuH = 24 + 18 + 14 + 18 + starts.length * 34 - 4 + 24;
  const top = Math.max(4, Math.min(calY(pl.start) - CAL.headH, 556 - menuH));
  return (
    <div
      className={o.menu}
      style={{ left: px(left), top: px(top) }}
      role="dialog"
      aria-label={`Move ${v.patient}`}
      onKeyDown={
        on
          ? (ev) => {
              if (ev.key === "Escape") {
                on({ type: "menu", id: null });
                return;
              }
              if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") return;
              // the arrow keys walk the list of free times (no hooks: the focus moves in the DOM)
              const items = [...ev.currentTarget.querySelectorAll<HTMLButtonElement>("button[data-slot]")];
              const at = items.indexOf(document.activeElement as HTMLButtonElement);
              const next = ev.key === "ArrowDown" ? (at + 1) % items.length : (at - 1 + items.length) % items.length;
              ev.preventDefault();
              items[next]?.focus();
            }
          : undefined
      }
    >
      <p className={o.menuTitle}>Move {v.patient}</p>
      <p className={o.menuSub}>
        {CHAIRS[pl.chair - 1].label} · now {t12(fromMins(pl.start))}
      </p>
      <ul className={o.menuList}>
        {starts.map((m, i) =>
          on ? (
            <li key={m}>
              <button type="button" className={o.menuItem} data-slot="" autoFocus={i === 0} onClick={() => on({ type: "moveTo", id: v.id, chair: pl.chair, start: fromMins(m) })}>
                <Clock aria-hidden strokeWidth={1.75} />
                {t12(fromMins(m))}
              </button>
            </li>
          ) : (
            <li key={m}>
              <span className={o.menuItem}>
                <Clock aria-hidden strokeWidth={1.75} />
                {t12(fromMins(m))}
              </span>
            </li>
          ),
        )}
      </ul>
      <Btn kind="ghost" size="s" onClick={on ? () => on({ type: "menu", id: null }) : undefined} style={SMALL_BTN}>
        Cancel
      </Btn>
    </div>
  );
}

/* ———— Week and month ———— */

function WeekView({ uid }: { uid: string }) {
  const lanesW = (CAL.colW * 4) / WEEK.length;
  const pxMin = 0.85;
  const top0 = 74;
  const y = (m: number) => top0 + (m - CAL.open) * pxMin;
  const hours = Array.from({ length: (CAL.close - CAL.open) / 60 + 1 }, (_, i) => CAL.open + i * 60);
  return (
    <div className={o.week} id={`${uid}-week`}>
      {WEEK.map((d, i) => {
        const blocks = weekBlocks(d.iso);
        const booked = blocks.reduce((a, b) => a + b.dur, 0) / 60;
        const dow = parseDay(d.iso).dow;
        const vis = VISITING_ON[dow];
        const today = d.iso === TODAY.iso;
        const label = `${dayShort(d.iso)}: ${d.visits} visits, ${Math.round(booked)} of ${CHAIR_HOURS} chair hours`;
        return (
          <div key={d.iso} className={cx(o.weekHead, today && o.weekToday)} style={{ left: px(CAL.timeW + i * lanesW + 3), width: px(lanesW - 6) }} aria-label={label}>
            <span className={o.weekDay}>
              {dayShort(d.iso).split(" ").slice(0, 2).join(" ")}
              {vis && <span className={o.weekVis}>{DENTISTS[vis].name}</span>}
            </span>
            <span className={o.weekCount}>{d.visits} visits</span>
            <span className={o.weekBar} aria-hidden>
              <i style={{ width: `${Math.round((booked / CHAIR_HOURS) * 1000) / 10}%` }} />
            </span>
            <span className={o.weekHours}>
              {Math.round(booked)} of {CHAIR_HOURS} chair hours
            </span>
          </div>
        );
      })}
      {hours.map((h) => (
        <div key={h} className={o.hourLine} style={{ top: px(y(h)) }}>
          <span className={o.hourLabel}>{t12(fromMins(h))}</span>
        </div>
      ))}
      <div className={o.lunch} style={{ top: px(y(LUNCH_FROM)), height: px((LUNCH_TO - LUNCH_FROM) * pxMin), left: px(CAL.timeW + 3), width: px(WEEK.length * lanesW - 6) }}>
        <span>{LUNCH.label}</span>
      </div>
      {WEEK.flatMap((d, i) =>
        weekBlocks(d.iso).map((b, j) => {
          const laneW = (lanesW - 12) / 4;
          const t = TREATMENTS.find((x) => x.slot === b.slot);
          return (
            <span
              key={`${d.iso}-${j}`}
              className={cx(o.weekBlock, slotClass(b.slot))}
              style={{ left: px(CAL.timeW + i * lanesW + 6 + b.lane * (laneW + 0)), top: px(y(b.start) + 1), width: px(laneW - 2), height: px(b.dur * pxMin - 2) }}
              title={`${dayShort(d.iso)}, Chair ${b.lane + 1}, ${t12(fromMins(b.start))}: ${t?.label ?? ""}`}
            />
          );
        }),
      )}
      <div className={o.nowLine} style={{ top: px(y(NOW)), left: px(CAL.timeW), width: px(lanesW) }} />
    </div>
  );
}

function MonthView() {
  const first = parseDay("2026-10-01").dow;
  const lead = (first + 6) % 7;
  const cells = [...Array.from({ length: lead }, () => 0), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(0);
  return (
    <div className={o.monthView}>
      <div className={o.monthDows}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className={o.monthCells}>
        {cells.map((d, i) => {
          if (!d) return <span key={`b${i}`} className={o.mCellBlank} />;
          const iso = `2026-10-${String(d).padStart(2, "0")}`;
          const { dow } = parseDay(iso);
          const closed = isClosed(iso);
          const holiday = CLOSED_DAYS[iso];
          const n = OCTOBER_VISITS[d];
          const vis = VISITING_ON[dow];
          const today = iso === TODAY.iso;
          return (
            <div key={iso} className={cx(o.mCell, closed && o.mClosed, today && o.mToday)} aria-label={closed ? `${d} October: closed${holiday ? `, ${holiday}` : ""}` : `${d} October: ${n} visits`}>
              <span className={o.mDate}>{d}</span>
              {closed ? (
                <span className={o.mClosedText}>
                  Closed
                  {holiday && <span>{holiday}</span>}
                </span>
              ) : (
                <>
                  <span className={o.mCount}>{n} visits</span>
                  <span className={o.mDots} aria-hidden>
                    {(WEEKDAY_SLOTS[dow] ?? []).map((sl, j) => (
                      <i key={j} style={{ background: TREATMENTS.find((t) => t.slot === sl)?.color }} />
                    ))}
                  </span>
                  {vis && <span className={o.mVis}>{DENTISTS[vis].name}</span>}
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ———— The booking drawer (420 wide, from an empty slot) ———— */

function BookingDrawer({ uid, d, moved, on }: { uid: string; d: NonNullable<CalendarState["drawer"]>; moved: CalendarState["moved"]; on?: (a: CalendarAction) => void }) {
  const chips = drawerChips(d, moved);
  const chair = d.newPatient ? d.chair : DRAWER_CHAIR;
  const dentist = DENTISTS[CHAIRS[chair - 1].dentist];
  const family = [
    { name: ATHIRA.name, file: ATHIRA.file, picked: !d.newPatient },
    { name: PATIENTS.tobin.name, file: PATIENTS.tobin.file },
    { name: `${PATIENTS.ivana.name}, ${PATIENTS.ivana.age}`, file: PATIENTS.ivana.file },
  ];
  return (
    <Drawer
      title="New appointment"
      sub={
        <span className={o.drawerSub}>
          {TODAY.calendar}, from {t12(d.start)}
          <SampleBadge />
        </span>
      }
      onClose={on ? () => on({ type: "closeDrawer" }) : undefined}
      footer={
        <>
          <Btn kind="ghost" onClick={on ? () => on({ type: "closeDrawer" }) : undefined}>
            Cancel
          </Btn>
          <Btn kind="primary" onClick={on ? () => on({ type: "book" }) : undefined}>
            Book
          </Btn>
        </>
      }
    >
      <div className={o.dBody}>
      <section className={o.dSection} aria-labelledby={`${uid}-d-patient`}>
        <div className={o.dLabelRow}>
          <p className={o.dLabel} id={`${uid}-d-patient`}>
            Patient
          </p>
          <Btn size="s" icon={UserPlus} onClick={on ? () => on({ type: "newPatient", on: !d.newPatient }) : undefined} pressed={d.newPatient} style={SMALL_BTN}>
            New patient
          </Btn>
        </div>
        <span className={o.dSearch}>
          <Search aria-hidden strokeWidth={1.75} />
          98••• 214
        </span>
        {d.newPatient ? (
          <div className={o.dNew}>
            <span className={o.dField}>Full name</span>
            <span className={cx(o.dField, o.dFieldFilled)}>
              <MaskedPhone value={ATHIRA.phone} />
            </span>
            <WarnBox title={BOOKING.duplicate} icon={Users} />
          </div>
        ) : (
          <ul className={o.dFamily} aria-label="The Varghese family, one phone number">
            {family.map((f) => (
              <li key={f.file} className={cx(o.dPerson, f.picked && o.dPicked)}>
                <Who name={f.name} size={24} />
                <span className={o.dPersonName}>{f.name}</span>
                <span className={o.dPersonFile}>{f.file}</span>
                {f.picked && <Check aria-hidden strokeWidth={2} />}
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className={o.dSection}>
        <p className={o.dLabel}>Visit</p>
        <div className={o.dChips}>
          {!d.newPatient && (
            <span className={cx(o.dChip, o.dChipOn)}>
              <i style={{ background: "var(--od-s7)" }} aria-hidden />
              Next step from the plan: {BOOKING.nextStep}
            </span>
          )}
          {TREATMENTS.slice(0, 5).map((t) => (
            <span key={String(t.slot)} className={o.dChip}>
              <i style={{ background: t.color }} aria-hidden />
              {t.short}
            </span>
          ))}
        </div>
      </section>
      <section className={o.dSection}>
        <p className={o.dLabel}>Dentist and chair</p>
        <div className={o.dDentist}>
          <Avatar initials={dentist.initials} tint={dentist.tint} size={26} />
          <span>{CHAIRS[chair - 1].label}</span>
          <span className={o.dMuted}>{DRAWER_DUR} min</span>
        </div>
      </section>
      <section className={o.dSection}>
        <p className={o.dLabel}>Free times, {TODAY.short}</p>
        <div className={o.dChips}>
          {chips.map((c) =>
            on ? (
              <button key={c} type="button" className={cx(o.timeChip, c === d.time && o.timeChipOn)} aria-pressed={c === d.time} onClick={() => on({ type: "drawerTime", time: c })}>
                {hm12(c)}
              </button>
            ) : (
              <span key={c} className={cx(o.timeChip, c === d.time && o.timeChipOn)}>
                {hm12(c)}
              </span>
            ),
          )}
        </div>
      </section>
      <section className={o.dSection}>
        <div className={o.dMsg}>
          <span className={o.stack}>
            <span className={o.dMsgTitle}>Send confirmation</span>
            <span className={o.dMuted}>{d.newPatient ? "Asks for WhatsApp consent first" : BOOKING.optedIn}</span>
          </span>
          <ChannelChip channel="whatsapp" />
          <Switch on={!d.newPatient} label="Send confirmation by WhatsApp" />
        </div>
      </section>
      {!d.newPatient && (
        <section className={o.dWarn}>
          <AlertBox title={ATHIRA.allergy.label}>{ATHIRA.allergy.detail}</AlertBox>
          <WarnBox title={BOOKING.due} />
        </section>
      )}
      </div>
    </Drawer>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   Screen 7 · Bills and money owed (/bills) · Accounts and stock
   ═══════════════════════════════════════════════════════════════════════════ */

export type BillsState = {
  /** the bill whose sheet is open ("INV-2026-1043"), or null */
  sheet: string | null;
  /** "Send reminders (7)": closed, showing what will go, or sent */
  preview: "closed" | "open" | "sent";
};

export type BillsAction = { type: "open"; bill: string } | { type: "close" } | { type: "preview"; open: boolean } | { type: "send" };

export const BILLS_DEFAULT: BillsState = { sheet: null, preview: "closed" };

/** The bills' tour keys */
export const BILLS_CUES = ["pay"] as const;

export function billsReduce(s: BillsState, a: BillsAction): BillsState {
  switch (a.type) {
    case "open":
      return s.sheet === a.bill ? s : { ...s, sheet: a.bill, preview: "closed" };
    case "close":
      return s.sheet ? { ...s, sheet: null } : s;
    case "preview":
      return { ...s, preview: a.open ? "open" : "closed" };
    case "send":
      return s.preview === "open" ? { ...s, preview: "sent" } : s;
    default:
      return s;
  }
}

/* The sheet drawer: 720 wide at the canvas's right edge (x 548 to 1268); its body holds the bill (400) and the payment panel (254). */
const SHEET_W = 720;

/** Every zoom and ring target on the bills screen, in canvas design pixels (advance, recordPayment and balance with the sheet open) */
export const BILLS_BOXES: Record<string, Box> = {
  tiles: onCanvas(0, 0, 1140, 108),
  table: onCanvas(0, 128, 770, 480),
  age: onCanvas(790, 128, 350, 190),
  advances: onCanvas(790, 338, 350, 270),
  sheet: { x: 1280 - 12 - SHEET_W, y: 12, w: SHEET_W, h: 736 },
  // measured in Chrome with the sheet open (the same at every pay value: nothing moves)
  paper: { x: 570, y: 96, w: 400, h: 515 },
  advance: { x: 589, y: 374, w: 362, h: 25 },
  recordPayment: { x: 992, y: 96, w: 254, h: 412 },
  recordBtn: { x: 1008, y: 429, w: 222, h: 36 },
  balance: { x: 589, y: 480, w: 362, h: 114 },
};

const isoOfShort = (d: string): string | null => {
  const m = /^(\d{1,2}) (Oct|Nov)$/.exec(d);
  return m ? `2026-${m[2] === "Oct" ? "10" : "11"}-${m[1].padStart(2, "0")}` : null;
};

export function BillsPage({ uid, p = 1, s = BILLS_DEFAULT, on, cue }: ScreenProps<BillsState, BillsAction>) {
  const open = s.sheet ? BILLS_OPEN.find((b) => b.bill === s.sheet) : undefined;
  const tiles: { label: string; value: number; sub: string; mint?: true }[] = [
    { label: "Billed in October", value: MONEY.billedOct, sub: "1 to 26 October" },
    { label: "Paid on them", value: MONEY.paidOnOct, sub: `${inr(MONEY.advancesUsedOct)} from advances` },
    { label: "Still to collect", value: MONEY.allOpen, sub: `October's bills ${inr(MONEY.stillToCollectOct)} + older bills ${inr(MONEY.olderOpen)}` },
    { label: "Advances held", value: MONEY.advancesHeld, sub: `${ADVANCES.rows.length + ADVANCES.more.count} patients`, mint: true },
  ];
  return (
    <>
      <TopBar kicker="Kakkanad · 1 to 26 October 2026" title="Bills" user="accounts" action={{ label: "New bill" }} cue={cue} />
      <PageBody>
        <div className={o.bills}>
          <div className={o.billTiles}>
            {tiles.map((t, i) => (
              <Card key={t.label} tone={t.mint ? "mint" : "white"} pad={16} className={o.billTile} style={rise(p, i * 0.05)}>
                <span className={t.mint ? o.tileLabelInk : o.tileMuted}>{t.label}</span>
                <Inr value={countInt(t.value, p)} small prop className={o.bigMoney} />
                <span className={t.mint ? o.tileSubInk : o.tileSub}>{t.sub}</span>
              </Card>
            ))}
          </div>
          <BillsTable uid={uid} p={p} s={s} on={on} cue={cue} />
          <div className={o.billSide}>
            <AgeCard p={p} cue={cue} />
            <AdvancesCard p={p} cue={cue} />
          </div>
        </div>
      </PageBody>
      {open && (
        <Drawer
          title={open.bill}
          sub={
            <span className={o.drawerSub}>
              {open.patient} · {open.file}
              <SampleBadge />
            </span>
          }
          width={SHEET_W}
          onClose={on ? () => on({ type: "close" }) : undefined}
          footer={
            <>
              <Btn kind="ghost" icon={Printer}>
                Print the bill
              </Btn>
              <Btn icon={MessageCircle}>Send the bill on WhatsApp</Btn>
            </>
          }
        >
          <BillSheet uid={`${uid}-sheet`} bill={open} p={p} cue={cue} />
        </Drawer>
      )}
    </>
  );
}

function BillsTable({ uid, p, s, on, cue }: { uid: string; p: number; s: BillsState; on?: (a: BillsAction) => void; cue?: TourCue }) {
  return (
    <Card pad={18} className={o.billTable} id={`${uid}-table`} style={join(rise(p, 0.15), ringFor(cue, "table"))}>
      <div className={o.cardHead}>
        <div className={o.stack}>
          <p className={o.cardTitle}>{BILLS_HEAD.title}</p>
          <p className={o.cardSub}>{BILLS_HEAD.sub}</p>
        </div>
        <Btn kind="primary" size="s" icon={Send} onClick={on ? () => on({ type: "preview", open: s.preview === "closed" }) : undefined} pressed={s.preview !== "closed"}>
          {BILLS_HEAD.send}
        </Btn>
      </div>
      <div className={o.tHead} aria-hidden>
        <span>Patient and bill</span>
        <span className={o.tRight}>Total</span>
        <span className={o.tPaidHead}>Paid</span>
        <span className={o.tRight}>Balance</span>
        <span className={o.tDueHead}>Due</span>
        <span>Next step</span>
        <span />
      </div>
      <ul className={o.tBody} aria-label={BILLS_HEAD.sub}>
        {BILLS_OPEN.map((b) => (
          <li key={b.bill}>
            <BillRow b={b} on={on} open={s.sheet === b.bill} />
          </li>
        ))}
      </ul>
      {s.preview !== "closed" && (
        <div className={o.previewPop}>
          <ConfirmCard
            title={
              <>
                <Send aria-hidden strokeWidth={1.75} />
                {BILLS_HEAD.send}
              </>
            }
            state={s.preview === "sent" ? "done" : "ask"}
            done="Done. 7 payment reminders sent on WhatsApp."
            onConfirm={on ? () => on({ type: "send" }) : undefined}
            onCancel={on ? () => on({ type: "preview", open: false }) : undefined}
            cue={cue}
          >
            {BILLS_HEAD.preview}
          </ConfirmCard>
        </div>
      )}
    </Card>
  );
}

function BillRow({ b, on, open }: { b: OpenBill; on?: (a: BillsAction) => void; open: boolean }) {
  const dueIso = isoOfShort(b.due);
  const overdue = !!dueIso && dueIso < TODAY.iso;
  const share = b.paid / b.total;
  const inner = (
    <>
      <span className={o.tPatient}>
        <Who name={b.patient} size={30} />
        <span className={o.stack}>
          <span className={o.tName}>{b.patient}</span>
          {/* the bill number alone: with the file number too, every row's line was cut off ("KKD-2…"); the file is on the sheet */}
          <span className={o.tSub} title={`${b.bill} · ${b.file}`}>
            {b.bill}
          </span>
        </span>
      </span>
      <span className={o.tRight}>
        <Inr value={b.total} />
      </span>
      <span className={o.tPaid}>
        <span className={o.tPaidTop}>
          <Inr value={b.paid} />
          <span className={o.tSub}>{pct(share)}</span>
        </span>
        <span className={o.paidBar} aria-hidden>
          <i style={{ width: `${Math.round(share * 1000) / 10}%` }} />
        </span>
      </span>
      <span className={cx(o.tRight, o.tStrong)}>
        <Inr value={b.balance} />
      </span>
      <span className={o.tDue}>
        {/* every row keeps the dot's place, so the dates line up; only an overdue row shows it */}
        <i className={cx(o.dueDot, !overdue && o.dueDotOff)} aria-hidden />
        {b.due}
        {overdue && <span className={o.srOnly}>, overdue</span>}
      </span>
      <span className={o.tNext}>
        <StatusChip tone={b.tone} size="s">
          {b.next}
        </StatusChip>
      </span>
      <span className={o.tChev} aria-hidden>
        <ChevronRight strokeWidth={1.75} />
      </span>
    </>
  );
  return on ? (
    <button type="button" className={cx(o.tRow, open && o.tRowOn)} onClick={() => on({ type: "open", bill: b.bill })} aria-label={`Open bill ${b.bill}, ${b.patient}, balance ${inr(b.balance)}`}>
      {inner}
    </button>
  ) : (
    <div className={cx(o.tRow, open && o.tRowOn)}>{inner}</div>
  );
}

function AgeCard({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card pad={16} className={o.ageCard} style={join(rise(p, 0.2), ringFor(cue, "age"))}>
      <div className={o.cardHead}>
        <p className={o.cardTitle}>Still to collect, by age</p>
        <span className={o.tSub}>{MONEY.openBills} open bills</span>
      </div>
      <Inr value={MONEY.allOpen} small prop className={o.bigMoney30} />
      <StackBar
        segments={AGEING.map((a, i) => ({ value: a.value, color: SEQ[i], label: a.label }))}
        w={318}
        h={14}
        p={p}
        label={`Still to collect by age: ${AGEING.map((a) => `${a.label} ${inr(a.value)}`).join(", ")}`}
      />
      <ul className={o.ageRows}>
        {AGEING.map((a, i) => (
          <li key={a.label}>
            <i style={{ background: SEQ[i] }} aria-hidden />
            <span>{a.label}</span>
            <span className={o.agePct}>{pct(a.value / MONEY.allOpen)}</span>
            <Inr value={a.value} className={o.ageVal} />
          </li>
        ))}
      </ul>
    </Card>
  );
}

function AdvancesCard({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card pad={16} className={o.advCard} style={join(rise(p, 0.25), ringFor(cue, "advances"))}>
      <div className={o.cardHead}>
        <p className={o.cardTitle}>Advances held</p>
        <span className={o.mintPill}>
          <Inr value={ADVANCES.total} />
        </span>
      </div>
      <ul className={o.advRows}>
        {ADVANCES.rows.map((r) => (
          <li key={r.name}>
            <Who name={r.name} size={24} />
            <span className={o.stack}>
              <span className={o.tName}>{r.name}</span>
              <span className={o.tSub}>{r.what}</span>
            </span>
            <span className={o.advAmt}>
              <Inr value={r.amount} />
              <span className={o.tSub}>{r.date}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className={o.advMore}>
        <span>
          {ADVANCES.more.label}, {inr(ADVANCES.more.amount)}
        </span>
        <span className={o.refund}>
          <Lock aria-hidden strokeWidth={1.75} />
          {ADVANCES.refund}
        </span>
      </p>
    </Card>
  );
}

/* ———— BillSheet ———— */

export type BillSheetProps = {
  uid: string;
  /** the open bill (default: Athira Varghese's INV-2026-1043, the only one with its lines and payments in the sample) */
  bill?: OpenBill;
  p?: number;
  /** the tour's cue: k.pay (see the file's head) */
  cue?: TourCue;
  /** "sheet": the bill and the record-a-payment panel (the drawer's body on /bills, 676 wide);
   *  "print": the printed bill alone as paper on the 1280 x 760 canvas (the dev page; render it inside OdantaRoot);
   *  "paper": that paper alone, 600 design pixels wide, in flow (the PDF's extra sheet draws it on its own board) */
  mode?: "sheet" | "print" | "paper";
};

export function BillSheet({ uid, bill = BILLS_OPEN[0], p = 1, cue, mode = "sheet" }: BillSheetProps) {
  const athira = bill.bill === ATHIRA_BILL.number;
  const k = athira ? cue?.k?.pay : undefined;
  const recorded = k === undefined || k >= 0.4;
  const grow = k === undefined ? 1 : easeOutCubic(span(k, 0.4, 0.9));
  const paidNow = athira ? Math.round((ATHIRA_BILL.paid - 6000 * (1 - grow)) / 10) * 10 : bill.paid;
  const balanceNow = bill.total - paidNow;
  const share = paidNow / bill.total;
  const rowO = k === undefined ? 1 : span(k, 0.4, 0.55);
  const pressed = k !== undefined && k >= 0.3 && k < 0.4;
  const paper = (
    <div className={cx(o.paper, mode !== "sheet" && o.paperPrint)} id={`${uid}-paper`}>
      <div className={o.letter}>
        <span className={o.clinicLogo} aria-hidden>
          <ClinicTooth />
        </span>
        <span className={o.stack}>
          <span className={o.clinicName}>{CLINIC.letterhead}</span>
          <span className={o.clinicMeta}>
            <MaskedPhone value={CLINIC.phone} />
          </span>
        </span>
        <span className={o.invNo}>
          <span className={o.invWord}>Bill</span>
          <b>{bill.bill}</b>
        </span>
      </div>
      <div className={o.billTo}>
        <span className={o.invWord}>Bill to</span>
        <span>
          <b>{bill.patient}</b> · {bill.file}
        </span>
      </div>
      {athira ? (
        <>
          <div className={o.lines}>
            <div className={o.lineHead} aria-hidden>
              <span>Date</span>
              <span>Treatment</span>
              <span>Dentist</span>
              <span className={o.tRight}>Amount</span>
            </div>
            {ATHIRA_BILL.lines.map((l) => (
              <div key={l.what} className={o.lineRow}>
                <span>{l.date}</span>
                <span>{l.what}</span>
                <span>{l.by}</span>
                <Inr value={l.amount} className={o.tRight} />
              </div>
            ))}
            <div className={o.lineTotal}>
              <span>Total</span>
              <Inr value={ATHIRA_BILL.total} />
            </div>
            <p className={o.tax}>{ATHIRA_BILL.tax}</p>
          </div>
          <div className={o.pays}>
            <p className={o.payTitle}>Payments</p>
            {ATHIRA_BILL.payments.map((pm, i) => (
              <div
                key={pm.date + pm.kind}
                className={o.payRow}
                id={i === 0 ? `${uid}-advance` : undefined}
                style={join(i === 0 ? ringFor(cue, "advance") : undefined, i === 1 && rowO < 1 ? { opacity: Math.round(rowO * 100) / 100 } : undefined)}
              >
                <span>{pm.date}</span>
                <span>
                  {pm.kind}, {pm.method === "UPI" ? pm.method : pm.method.toLowerCase()}
                  {pm.note && <span className={o.payNote}> ({pm.note})</span>}
                </span>
                <Inr value={pm.amount} className={o.tRight} />
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className={o.lines}>
          <div className={o.lineTotal}>
            <span>Total</span>
            <Inr value={bill.total} />
          </div>
          <p className={o.tax}>Next step: {bill.next}</p>
        </div>
      )}
      <div className={o.paidBlock}>
        <span className={o.paidLine}>
          <span>
            Paid <Inr value={paidNow} />
          </span>
          <span className={o.paidPct}>{pct(share)}</span>
        </span>
        <span className={o.paidBarBig} role="img" aria-label={`Paid ${pct(share)} of the bill`}>
          <i style={{ width: `${Math.round(share * 1000) / 10}%` }} />
        </span>
      </div>
      <div className={o.balance} id={`${uid}-balance`} style={ringFor(cue, "balance")}>
        <span className={o.stack}>
          <span className={o.balLabel}>Balance</span>
          <Inr value={balanceNow} small prop className={o.balValue} />
          <span className={o.balDue}>{athira ? ATHIRA_BILL.due : `Due ${bill.due === "At the fit" ? "at the fit" : bill.due}`}</span>
        </span>
        <figure className={o.qr}>
          <QrDrawn seed={Number(bill.bill.slice(-4))} />
          <figcaption>UPI</figcaption>
        </figure>
      </div>
    </div>
  );
  if (mode === "paper") return paper;
  if (mode === "print") {
    return (
      <div className={o.printPage}>
        <span className={o.printBadge}>
          <SampleBadge />
        </span>
        {paper}
      </div>
    );
  }
  // the viewer (no cue): the form ready for the next payment, the balance filled in. The tour: ₹6,000 by card
  // stays in the form while the bill counts down, and the button turns to "Payment recorded" (it never counts)
  const touring = athira && k !== undefined;
  const amount = touring ? 6000 : balanceNow;
  const method = touring ? "Card" : null;
  const done = touring && recorded;
  return (
    <div className={o.sheet} style={rise(p, 0)}>
      {paper}
      <div className={o.record} id={`${uid}-record`} style={ringFor(cue, "recordPayment")}>
        <p className={o.recTitle}>Record a payment</p>
        <div className={o.field}>
          <span className={o.fieldLabel}>Amount</span>
          <span className={o.input}>
            <Inr value={amount} />
          </span>
        </div>
        <div className={o.field}>
          <span className={o.fieldLabel}>Method</span>
          <span className={o.methods}>
            {ATHIRA_BILL.record.methods.map((m) => (
              <span key={m} className={cx(o.method, m === method && o.methodOn)}>
                {m === method && <Check aria-hidden strokeWidth={2} />}
                {m}
              </span>
            ))}
          </span>
        </div>
        <div className={o.toggle}>
          <span>{ATHIRA_BILL.record.advance}</span>
          <Switch on={false} label={ATHIRA_BILL.record.advance} />
        </div>
        <div className={o.toggle}>
          <span>{ATHIRA_BILL.record.receipt}</span>
          <Switch on label={ATHIRA_BILL.record.receipt} />
        </div>
        <div className={cx(o.toggle, o.toggleLink)}>
          <span>{ATHIRA_BILL.record.link}</span>
          <AddOnChip>{ATHIRA_BILL.record.linkNote}</AddOnChip>
        </div>
        <Btn
          kind={done ? "mint" : "primary"}
          icon={done ? Check : undefined}
          block
          id={`${uid}-recordBtn`}
          style={join(pressed && { transform: "scale(0.97)", opacity: 0.86 }, ringFor(cue, "recordBtn"))}
        >
          {done ? "Payment recorded" : "Record payment"}
        </Btn>
        <p className={o.recNote}>{ATHIRA_BILL.record.qr}</p>
      </div>
    </div>
  );
}

/** The sample clinic's own logo: a plain tooth outline on a tile (never Odanta's mark) */
function ClinicTooth() {
  return (
    <svg viewBox="0 0 24 24">
      <path
        d="M7.2 3.4c1.7 0 2.9.8 4.8.8s3.1-.8 4.8-.8c2.4 0 4 1.9 4 4.6 0 2.3-.9 3.9-1.6 5.8-.7 2-1 4.4-1.6 6.1-.4 1.1-1 1.7-1.8 1.7-1.6 0-1.6-2.3-2.1-4.2-.3-1.2-.8-1.9-1.7-1.9s-1.4.7-1.7 1.9c-.5 1.9-.5 4.2-2.1 4.2-.8 0-1.4-.6-1.8-1.7-.6-1.7-.9-4.1-1.6-6.1C4.1 11.9 3.2 10.3 3.2 8c0-2.7 1.6-4.6 4-4.6Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * The printed bill's UPI QR, drawn: the three finder squares and a fixed
 * pattern of modules from a seed. It encodes nothing (no format or version
 * bits), so no app reads a payment address from a sample screen.
 */
function QrDrawn({ seed = 1043 }: { seed?: number }) {
  const n = 25;
  let x = (seed * 2654435761) >>> 0;
  const rnd = () => {
    x ^= x << 13;
    x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5;
    x >>>= 0;
    return x / 4294967296;
  };
  const finder = (cx0: number, cy0: number) => cx0 >= 0 && cx0 < 8 && cy0 >= 0 && cy0 < 8;
  let d = "";
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const inF = finder(c, r) || finder(n - 1 - c, r) || finder(c, n - 1 - r);
      if (inF) continue;
      if (rnd() < 0.47) d += `M${c} ${r}h1v1h-1z`;
    }
  const sq = (fx: number, fy: number) => `M${fx} ${fy}h7v7h-7zM${fx + 1} ${fy + 1}v5h5v-5zM${fx + 2} ${fy + 2}h3v3h-3z`;
  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} aria-hidden>
      <rect x="-1" y="-1" width={n + 2} height={n + 2} rx="1.5" fill="#ffffff" />
      <path d={d} fill="#2A2A2A" />
      <path d={`${sq(0, 0)}${sq(n - 7, 0)}${sq(0, n - 7)}`} fill="#2A2A2A" fillRule="evenodd" />
    </svg>
  );
}
