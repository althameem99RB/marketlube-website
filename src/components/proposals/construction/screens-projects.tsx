/**
 * Lintora's delivery screens (docs/research/construction-2026-10-11/screens.md §3.4 and §3.5): Project and schedule
 * (screen 4, the PM's laptop: P-101's Gantt with its baseline, the stage bills on their milestones, the health
 * lights, the delay log and the next two weeks) and Team boards (screen 5, the team lead's browser: P-101's boards
 * for civil, MEP, finishing, procurement and design, and a hand-off from civil to MEP). Each exports its page, its
 * state, its actions, its default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760
 * canvas; the page body is the kit's BODY, x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. Drags are real pointer drags in the viewer (the Gantt bar
 * snaps to whole days; a board card drops on the column under the pointer; on a touch screen a card lifts after a
 * short press, so a swipe still pans the panel) and steps through the reducer, so the keyboard and the tour reach
 * the same states: the arrow keys move a focused bar or card, a click on the roof bar makes the 4-day move, and the
 * tour's `cue.k.drag` (schedule) and `cue.k.fly` (boards) play the moves.
 *
 * Kit workarounds (kept local, the kit is shared): the boards draw their own tabs with the kit's tab classes so each
 * tab carries a data-box (the tour flies to "tab-mep"); both pages draw the kit's page and toast classes themselves
 * so "page" and "toast" carry one too; the schedule draws its own key so the four bill marks match the chart.
 */
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  ArrowRight,
  Ban,
  BadgeCheck,
  CalendarClock,
  CalendarDays,
  Camera,
  ChevronDown,
  CircleCheck,
  CloudRain,
  Eye,
  HardHat,
  Info,
  Link2,
  MapPin,
  MoveHorizontal,
  Repeat,
  Save,
  Send,
  ShieldCheck,
  TriangleAlert,
  Undo2,
  Users,
  X,
  Zap,
} from "lucide-react";
import {
  BOARDS,
  BOARD_TOTAL,
  BOARD_VIEWS,
  CHANGE_ORDERS,
  CIVIL_COLUMNS,
  CLIENTS,
  FOLLOW_UPS,
  GANTT,
  HANDOFF,
  HANDOFF_PHOTOS,
  MEP_COLUMNS,
  OTHER_BOARDS,
  PROJECTS,
  RULES,
  SITE_REPORT,
  STAFF,
  STAGES,
  TODAY,
  VILLA,
  VILLA_BILLING,
  VILLA_COST,
  VILLA_GANTT,
  VILLA_SCHEDULE,
  type BoardCard,
  type BoardId,
  type Health,
  type Person,
  type Stage,
} from "./data";
import { Avatar } from "./art";
import { Gantt, type GanttRow } from "./charts";
import { addDays, clamp01, dayMonth, days, daysBetween, inr, parseDay, span, weekday } from "./format";
import {
  Btn,
  Card,
  Chip,
  Count,
  Dash,
  IconBtn,
  KanbanCard,
  KanbanColumn,
  Meta,
  Segmented,
  Switch,
  TONES,
  Table,
  TopBar,
  cx,
  kitStyles,
  ringFor,
  rise,
  u,
  type Box,
  type Column,
  type ScreenProps,
  type Tone,
} from "./kit";
import { edgePan, inViewRef, revealRef, sheetRef } from "./screens-sales";
import c from "./projects.module.css";

/* ———————————————— shared ———————————————— */

const P101 = PROJECTS["P-101"];
const FAISAL = CLIENTS[P101.client];
const DEEPA = STAFF.deepa;
const JITHIN = STAFF.jithin;
const AJMAL = STAFF.ajmal;

/** A filter chip: solid when chosen, outline when not (rule 5); a button with a handler, inert without */
function FilterChip({ on, onClick, children, id, style }: { on: boolean; onClick?: () => void; children: ReactNode; id?: string; style?: CSSProperties }) {
  const cls = cx(c.filter, on && c.filterOn);
  return onClick ? (
    <button type="button" className={cls} aria-pressed={on} onClick={onClick} data-box={id} style={style}>
      {children}
    </button>
  ) : (
    <span className={cls} data-box={id} style={style}>
      {children}
    </span>
  );
}

/**
 * The kit's toast, drawn here so the tour can find it by its data-box. With `onDone` (the viewer) it is drawn only
 * while it shows and goes by itself after a few seconds: the CSS animation's end calls `onDone`, which drops it from
 * the state too, so it is not there on the way back from another screen (with reduced motion it stays until the next
 * action). Without `onDone` (print, the hero, the tour) it is the kit's still toast, as the state says.
 */
function ScreenToast({ show, cue, children, className, onDone }: { show: boolean; cue?: ScreenProps["cue"]; children: ReactNode; className?: string; onDone?: () => void }) {
  if (onDone)
    return show ? (
      <div className={cx(kitStyles.toast, kitStyles.toastOn, c.toastLive, className)} role="status" data-box="toast" ref={inViewRef} onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}>
        {children}
      </div>
    ) : null;
  return (
    <div className={cx(kitStyles.toast, show && kitStyles.toastOn, className)} role={show ? "status" : undefined} data-box="toast" style={ringFor(cue, "toast")}>
      {children}
    </div>
  );
}

const HEALTH_WORD: Record<Health, string> = { green: "On track", amber: "Watch", red: "Act now" };

/* ═══════════════════════════════ 4. Project and schedule ═══════════════════════════════ */

/** The Gantt's geometry in design px: the card's inner width, the kit Gantt's 40 header and 34 right pad (charts.tsx) */
const G = { w: 1004, labelW: 220, headH: 40, padR: 34 } as const;
/** Row height with all tasks. The chart keeps one height, so "Critical path only" draws fewer, taller rows */
const ROW_H = 21;
const CHART_H = G.headH + VILLA_GANTT.length * ROW_H + 4;
const CRIT_LINE = 30;
const DAY_W = (G.w - G.padR - G.labelW) / GANTT.days;
const gx = (d: number) => G.labelW + d * DAY_W;
type Geo = { rowH: number; H: number; gy: (i: number) => number; barH: number };
function geoOf(n: number, critical: boolean): Geo {
  const rowH = critical ? Math.floor(((CHART_H - CRIT_LINE - G.headH - 4) / Math.max(1, n)) * 10) / 10 : ROW_H;
  return { rowH, H: G.headH + n * rowH + 4, gy: (i) => G.headH + i * rowH + rowH / 2, barH: Math.min(14, rowH * 0.46) };
}

/** The bar the PM drags, what moves with it, and the move screens.md names (10 days of float less the 6 left: 4) */
const DRAG_ROW = "roof";
const MOVES_WITH: readonly string[] = ["roof", "painting"];
const STEP = GANTT.float - GANTT.floatAfterDrag;
const MAX_SHIFT = GANTT.float;
const clampShift = (d: number) => Math.max(0, Math.min(MAX_SHIFT, Math.round(d)));

/** Which Gantt task each stage bill hangs on (the stage number to the row) */
const STAGE_ROW: Readonly<Record<number, string>> = { 1: "setup", 2: "plinth", 3: "gf", 4: "ff", 5: "brick", 6: "plaster", 7: "wires", 8: "flooring", 9: "doors", 10: "painting", 11: "handover" };

const STAGE_FILL: Record<Stage["status"], { fill: string; stroke: string }> = {
  paid: { fill: TONES.green.solid, stroke: "#FFFFFF" },
  due: { fill: TONES.amber.solid, stroke: "#15181E" },
  next: { fill: "#FFFFFF", stroke: TONES.blue.solid },
  planned: { fill: TONES.slate.bg, stroke: "#8D99AE" },
};
const STAGE_WORD: Record<Stage["status"], string> = { paid: "Paid", due: "Billed, due", next: "Next bill", planned: "Planned" };
const STAGE_TONE: Record<Stage["status"], Tone> = { paid: "green", due: "amber", next: "blue", planned: "slate" };
const BASELINE = "#8D99AE";

const MORNING_PLAN = RULES.find((r) => r.name === "Morning plan");
const ROOF = VILLA_GANTT.find((r) => r.id === DRAG_ROW);
const PAINTING = VILLA_GANTT.find((r) => r.id === "painting");
const BRICK = VILLA_GANTT.find((r) => r.id === "brick");
const DUE_STAGE = STAGES.find((x) => x.status === "due");
const ROOF_CO = ROOF?.note?.split(" ")[0];
const firstWord = (x: string) => x.slice(0, x.indexOf(" "));

export type ScheduleState = {
  /** the baseline bars under the current plan */
  baseline: boolean;
  /** the "Critical path only" chip */
  critical: boolean;
  /** whole days the roof waterproofing bar (and painting after it) has moved later, 0 to the float */
  shift: number;
  /** a pointer drag is under way */
  dragging: boolean;
  /** the stage bill whose pop-up is open (its number), or null */
  stage: number | null;
  /** the moved plan was saved */
  saved: boolean;
  /** the two-week look-ahead was sent to the site */
  sent: boolean;
  /** the line after "Send to site" (it goes by itself); `n` counts the toasts, so each one is drawn anew */
  toast: { n: number; title: string; sub?: string } | null;
};
export type ScheduleAction =
  | { type: "baseline" }
  | { type: "critical" }
  | { type: "drag"; days: number }
  | { type: "drop" }
  | { type: "move"; days: number }
  | { type: "stage"; n: number | null }
  | { type: "save" }
  | { type: "send" }
  /** toast `n` has had its time on screen */
  | { type: "dismiss"; n: number };

export const SCHEDULE_DEFAULT: ScheduleState = { baseline: true, critical: false, shift: 0, dragging: false, stage: null, saved: false, sent: false, toast: null };

/** Every action clears the toast of the one before it, so a toast never outlives what it tells of */
export function scheduleReduce(s: ScheduleState, a: ScheduleAction): ScheduleState {
  switch (a.type) {
    case "baseline":
      return { ...s, baseline: !s.baseline, toast: null };
    case "critical":
      return { ...s, critical: !s.critical, stage: null, toast: null };
    case "drag": {
      const d = clampShift(a.days);
      return d === s.shift && s.dragging ? s : { ...s, shift: d, dragging: true, saved: d === s.shift && s.saved, stage: null, toast: null };
    }
    case "drop":
      return s.dragging ? { ...s, dragging: false } : s;
    case "move": {
      const d = clampShift(a.days);
      return { ...s, shift: d, dragging: false, saved: d === s.shift && s.saved, stage: null, toast: null };
    }
    case "stage":
      return { ...s, stage: a.n === s.stage ? null : a.n, toast: null };
    case "save":
      // no toast: the note on the chart turns to "Saved" and says the baseline stays
      return s.shift ? { ...s, saved: true, toast: null } : s;
    case "send":
      return s.sent
        ? s
        : { ...s, stage: null, sent: true, toast: { n: (s.toast?.n ?? 0) + 1, title: `Look-ahead sent to ${JITHIN.name}`, sub: MORNING_PLAN ? `For the morning plan (${MORNING_PLAN.id})` : undefined } };
    case "dismiss":
      return s.toast?.n === a.n ? { ...s, toast: null } : s;
  }
}

/** Camera targets on the 1280 x 760 canvas (measured on /dev/cx-projects; each is a data-box in the DOM) */
export const SCHEDULE_BOXES: Record<string, Box> = {
  /** the page body under the top bar (its top 8 is the kit's padding; the cards start at y 84) */
  page: { x: 224, y: 76, w: 1040, h: 672 },
  controls: { x: 813, y: 30, w: 244, h: 28 },
  baseline: { x: 813, y: 30, w: 109, h: 28 },
  critical: { x: 932, y: 30, w: 125, h: 28 },
  gantt: { x: 224, y: 84, w: 1040, h: 458 },
  /** the four figures over the chart: done, behind, the finish, the float */
  kpis: { x: 242, y: 101, w: 559, h: 38 },
  chart: { x: 242, y: 148, w: 1004, h: 380 },
  /** the today line and its tag (day 269, Thu 29 Oct) */
  today: { x: 917, y: 148, w: 44, h: 380 },
  /** the brickwork stage bill (billed, due Fri) and its tag */
  "pay-5": { x: 916, y: 293, w: 105, h: 20 },
  /** the plastering stage bill (the next one) and its tag */
  "pay-6": { x: 969, y: 335, w: 189, h: 20 },
  /** the roof waterproofing bar, the one the PM drags (before the move) */
  roof: { x: 973, y: 377, w: 36, h: 20 },
  /** the note after the move */
  note: { x: 470, y: 407, w: 432, h: 115 },
  /** with `stage` 5 open */
  pop: { x: 625, y: 263, w: 284, h: 237 },
  health: { x: 224, y: 554, w: 344, h: 194 },
  delays: { x: 580, y: 554, w: 320, h: 194 },
  lookahead: { x: 912, y: 554, w: 352, h: 194 },
  sendBtn: { x: 1139, y: 570, w: 107, h: 28 },
};

/* ———————————————— Schedule: pieces ———————————————— */

function ganttRows(shift: number, critical: boolean): GanttRow[] {
  return VILLA_GANTT.filter((r) => !critical || r.critical).map((r) => {
    const m = MOVES_WITH.includes(r.id) ? shift : 0;
    // tasks not started show as a tint only; the done share is drawn on the overlay (showPct off)
    return { id: r.id, label: r.label, start: r.start + m, end: r.end + m, progress: r.progress > 0 ? r.progress : undefined, critical: r.critical };
  });
}

/** Where a stage bill's diamond sits (its centre, design px): after its day, or before the bar when it falls on the
 *  task's first day (the advance), so it never sits on a bar */
function billX(st: Stage, shift: number): number {
  const rowId = STAGE_ROW[st.n];
  const m = MOVES_WITH.includes(rowId) ? shift : 0;
  const line = VILLA_GANTT.find((v) => v.id === rowId);
  return line && st.day === line.start ? gx(st.day + m) - 11 : gx(st.day + m + 1) + 2;
}

/** A stage bill's mark (the same diamond on the chart and in the key) */
function BillMark({ status, size = 18 }: { status: Stage["status"]; size?: number }) {
  const f = STAGE_FILL[status];
  return (
    <svg viewBox="0 0 18 18" aria-hidden focusable={false} style={{ width: u(size), height: u(size), display: "block", flex: "none" }}>
      <path d="M9 2.2 15.8 9 9 15.8 2.2 9Z" fill={f.fill} stroke={f.stroke} strokeWidth={status === "paid" ? 1.4 : 1.5} strokeLinejoin="round" />
    </svg>
  );
}

/** The chart's key, two rows: the bars, then the four kinds of stage bill */
function ScheduleKey() {
  const bars: { label: string; el: ReactNode }[] = [
    { label: "Critical path", el: <i className={kitStyles.keySwatch} style={{ background: TONES.red.solid }} /> },
    { label: "Other tasks", el: <i className={kitStyles.keySwatch} style={{ background: TONES.blue.solid }} /> },
    { label: "Baseline", el: <i className={kitStyles.keyLine} style={{ background: BASELINE }} /> },
  ];
  const bills = (["paid", "due", "next", "planned"] as const).map((st) => ({ label: st === "due" ? "Billed" : st === "next" ? "Next bill" : st === "paid" ? "Paid" : "Planned bill", el: <BillMark status={st} size={13} /> }));
  return (
    <div className={c.key}>
      {[bars, bills].map((row, i) => (
        <div key={i} className={kitStyles.legend}>
          {row.map((it) => (
            <span key={it.label} className={kitStyles.legendItem}>
              {it.el}
              {it.label}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** A stage's planned day after its task has moved `shift` days later, written the way data.ts writes it ("Mon 1 Mar 2027") */
function movedDate(st: Stage, shift: number): string {
  const iso = addDays(GANTT.start, st.day + shift);
  return `${weekday(iso)} ${dayMonth(iso)}${/ \d{4}$/.test(st.date) ? ` ${parseDay(iso).getUTCFullYear()}` : ""}`;
}

/**
 * A stage bill's pop-up: amount, status, dates, the change billed with it, the task it hangs on. `shift`: the days
 * its task has moved later in this visit (the painting bill moves with the roof bar), so its planned day moves too.
 */
function StagePop({ st, x, y, h, shift = 0, on, cue }: { st: Stage; x: number; y: number; h: number; shift?: number; on?: (a: ScheduleAction) => void; cue?: ScreenProps["cue"] }) {
  const W = 284;
  const co = CHANGE_ORDERS.find((o) => o.billedWith === st.name && o.status === "Approved");
  const task = VILLA_GANTT.find((r) => r.id === STAGE_ROW[st.n]);
  const due = st.status === "due" ? VILLA_BILLING.due : undefined;
  const next = st.status === "next" ? VILLA_BILLING.next : undefined;
  const close = on ? () => on({ type: "stage", n: null }) : undefined;
  const rows: { k: string; v: ReactNode }[] = [];
  if (due) {
    rows.push({ k: `GST at ${Math.round(VILLA.gstRate * 100)}%`, v: inr(due.gst) });
    rows.push({ k: "To collect", v: <b>{inr(due.total)}</b> });
    rows.push({ k: "Billed", v: `${due.raised}, due ${due.dueOn}` });
    rows.push({ k: "Reminder", v: due.reminder.replace(/^Reminder sent /, "Sent ") });
  } else if (next) {
    rows.push({ k: `GST at ${Math.round(VILLA.gstRate * 100)}%`, v: inr(next.gst) });
    rows.push({ k: "Total", v: <b>{inr(next.total)}</b> });
    rows.push({ k: "Planned", v: next.planned });
  } else if (st.status === "planned" && shift > 0) {
    rows.push({ k: "Planned", v: <b>{movedDate(st, shift)}</b> });
    rows.push({ k: "Moved", v: `${days(shift)} later, from ${st.date.replace(/ \d{4}$/, "")}` });
  } else {
    rows.push({ k: st.status === "paid" ? "Paid" : "Planned", v: st.date });
  }
  if (co) rows.push({ k: "Billed with it", v: `${co.id}, ${inr(co.amount)}` });
  if (task) rows.push({ k: "Tied to", v: task.label });
  // its height as it draws (the head, the figure, then a row each), to keep it inside the chart
  const H = 102 + rows.length * 27;
  const left = x > G.w / 2 ? x - 16 - W : x + 16;
  const top = Math.max(6, Math.min(h - H - 6, y - 40));
  return (
    // in the viewer the pop-up takes the keyboard (Escape closes it: the chart listens), comes into view on a phone,
    // and gives the keyboard back to the mark that opened it (sheetRef)
    <aside
      className={c.pop}
      style={{ left: u(left), top: u(top), width: u(W), ...ringFor(cue, "pop") }}
      data-box="pop"
      role={on ? "dialog" : undefined}
      aria-label={on ? `Stage ${st.n}: ${st.name}` : undefined}
      tabIndex={on ? -1 : undefined}
      ref={on ? sheetRef : undefined}
    >
      <div className={c.popHead}>
        <div style={{ minWidth: 0 }}>
          <p className={c.popKicker}>
            Stage {st.n} of {STAGES.length} · {st.pct}% of the contract
          </p>
          <h4 className={c.popTitle}>{st.name}</h4>
        </div>
        <IconBtn icon={X} label="Close" kind="ghost" onClick={close} style={{ width: u(28), height: u(28) }} />
      </div>
      <div className={c.popFig}>
        <b>{inr(st.amount)}</b>
        <span>+ GST</span>
        <Chip tone={STAGE_TONE[st.status]} style={{ marginLeft: "auto" }}>
          {st.status === "due" && due ? `Due ${firstWord(due.dueOn)}` : STAGE_WORD[st.status]}
        </Chip>
      </div>
      <dl className={c.popRows}>
        {rows.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>{r.v}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function HealthCard({ p, on, cue }: { p: number; on?: (a: ScheduleAction) => void; cue?: ScreenProps["cue"] }) {
  const h = P101.health;
  const brickDone = BRICK?.note?.split(",")[0].replace(/^Done /, "done ");
  const rows: { id: string; label: string; tone: Health; value: string; sub: string; act?: () => void; actLabel?: string }[] = [
    { id: "schedule", label: "Schedule", tone: h.schedule, value: P101.schedule.label, sub: brickDone ? `Brickwork ${brickDone}` : P101.endLabel },
    { id: "cost", label: "Cost", tone: h.cost, value: `${VILLA_COST.forecastMargin.toFixed(1)}% margin`, sub: `Plan ${VILLA_COST.plannedMargin.toFixed(1)}%, forecast ${inr(VILLA_COST.forecast)}` },
    {
      id: "cash",
      label: "Cash",
      tone: h.cash,
      value: inr(VILLA_BILLING.due.total),
      sub: `Stage ${DUE_STAGE?.n ?? ""} bill, due ${VILLA_BILLING.due.dueOn}`,
      act: on && DUE_STAGE ? () => on({ type: "stage", n: DUE_STAGE.n }) : undefined,
      actLabel: `Open the stage ${DUE_STAGE?.n ?? ""} bill`,
    },
  ];
  return (
    <Card title="Health" action={<span className={c.cardNote}>From the plan, the budget and the bills</span>} id="health" style={{ ...rise(p, 0.16), ...ringFor(cue, "health") }}>
      <ul className={c.health}>
        {rows.map((r) => {
          const inner = (
            <>
              <span className={c.hLeft}>
                <span className={c.hLabel}>{r.label}</span>
                <span className={c.hWord}>
                  <i aria-hidden />
                  {HEALTH_WORD[r.tone]}
                </span>
              </span>
              <span className={c.hRight}>
                <b>{r.value}</b>
                <span>{r.sub}</span>
              </span>
            </>
          );
          const style = { ["--tone-bg" as string]: TONES[r.tone].bg, ["--tone-ink" as string]: TONES[r.tone].ink, ["--tone-dot" as string]: TONES[r.tone].dot } as CSSProperties;
          return (
            <li key={r.id} style={style}>
              {r.act ? (
                <button type="button" className={cx(c.hRow, c.hLive)} onClick={r.act} aria-label={`${r.label}: ${r.value}. ${r.actLabel}`}>
                  {inner}
                </button>
              ) : (
                <div className={c.hRow}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function DelayCard({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const total = VILLA_SCHEDULE.delays.reduce((a, b) => a + b.days, 0);
  const icon = [CloudRain, Users];
  return (
    <Card title="Delay log" action={<Chip tone="amber">{days(total)} behind</Chip>} id="delays" style={{ ...rise(p, 0.19), ...ringFor(cue, "delays") }}>
      <ul className={c.delays}>
        {VILLA_SCHEDULE.delays.map((d, i) => {
          const I = icon[i % icon.length];
          return (
            <li key={d.reason}>
              <I aria-hidden strokeWidth={1.9} />
              <span>{d.reason}</span>
              <span className={c.dLine} aria-hidden />
              <b>{days(d.days)}</b>
            </li>
          );
        })}
      </ul>
      <p className={c.risk}>
        <TriangleAlert aria-hidden strokeWidth={2} />
        <span>
          <b>Risk ahead.</b> {VILLA_SCHEDULE.risk}
        </span>
      </p>
    </Card>
  );
}

function LookAheadCard({ p, on, cue, quiet, sent }: { p: number; on?: (a: ScheduleAction) => void; cue?: ScreenProps["cue"]; quiet: boolean; sent: boolean }) {
  const icon = [HardHat, Zap, ShieldCheck];
  return (
    <Card
      title="Next 2 weeks"
      action={
        sent ? (
          // as tall as the button it takes the place of, so the rows under it stay where they are
          <span className={c.sentChip}>
            <Chip tone="green" icon={CircleCheck}>
              Sent to site
            </Chip>
          </span>
        ) : (
          <Btn kind={quiet ? "soft" : "primary"} small icon={Send} onClick={on ? () => on({ type: "send" }) : undefined} id="sendBtn" style={ringFor(cue, "sendBtn")}>
            Send to site
          </Btn>
        )
      }
      id="lookahead"
      style={{ ...rise(p, 0.22), ...ringFor(cue, "lookahead") }}
    >
      <ul className={c.look}>
        {VILLA_SCHEDULE.lookAhead.map((l, i) => {
          const I = icon[i % icon.length];
          return (
            <li key={l.what}>
              <span className={c.lookIcon} aria-hidden>
                <I strokeWidth={1.9} />
              </span>
              <span className={c.lookText}>
                <b>{l.what}</b>
                <span>{l.needs}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/** The four figures over the chart (screens.md's header line) */
function Kpis({ floatLeft, cue }: { floatLeft: number; cue?: ScreenProps["cue"] }) {
  const ft: Tone = floatLeft >= 5 ? "green" : floatLeft > 0 ? "amber" : "red";
  const items: { id: string; value: string; label: string; tone?: Tone }[] = [
    { id: "done", value: `${P101.done}%`, label: "Done" },
    { id: "behind", value: days(P101.schedule.days), label: "Behind plan", tone: "amber" },
    { id: "finish", value: GANTT.finish, label: "Forecast finish holds", tone: "green" },
    { id: "float", value: days(floatLeft), label: floatLeft > 0 ? "Float left in the finishing" : "No float left in the finishing", tone: ft },
  ];
  return (
    <div className={c.kpis} data-box="kpis" style={ringFor(cue, "kpis")}>
      {items.map((it) => (
        <div key={it.id} className={c.kpi} style={it.tone ? ({ ["--tone-dot" as string]: TONES[it.tone].dot, ["--tone-ink" as string]: TONES[it.tone].ink } as CSSProperties) : undefined}>
          <b>{it.value}</b>
          <span className={it.tone ? c.kpiTone : undefined}>
            {it.tone && <i aria-hidden />}
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ———————————————— Schedule: the page ———————————————— */

export function SchedulePage({ p = 1, s = SCHEDULE_DEFAULT, on, cue }: ScreenProps<ScheduleState, ScheduleAction>) {
  const dragK = cue?.k?.drag;
  const shift = dragK !== undefined ? STEP * clamp01(dragK) : s.shift;
  const rows = ganttRows(shift, s.critical);
  const idx = new Map(rows.map((r, i) => [r.id, i]));
  const g = geoOf(rows.length, s.critical);
  const { H, gy, barH } = g;
  const late = span(p, 0.6, 0.95);
  const stage = s.stage !== null ? STAGES.find((x) => x.n === s.stage) : undefined;
  const stageRow = stage ? idx.get(STAGE_ROW[stage.n]) : undefined;
  const ri = idx.get(DRAG_ROW);
  const moved = Math.round(shift);
  const noteOn = shift > 0 && (dragK === undefined || dragK >= 1);
  // a stage's pop-up opens over the same part of the chart: the note steps aside until it closes
  const noteShown = noteOn && !stage;
  const floatLeft = GANTT.float - moved;
  const live = !!on;
  const todayX = gx(GANTT.today);
  const NOTE_W = 432;

  const startDrag = (e: ReactPointerEvent<HTMLElement>) => {
    if (!on || e.button !== 0) return;
    const chart = (e.currentTarget.closest("[data-chart]") as HTMLElement | null)?.getBoundingClientRect();
    if (!chart) return;
    e.preventDefault();
    const scale = chart.width / G.w;
    const x0 = e.clientX;
    const from = s.shift;
    let dragged = false;
    const move = (ev: PointerEvent) => {
      const dx = (ev.clientX - x0) / scale;
      if (!dragged && Math.abs(dx) < 4) return;
      dragged = true;
      on({ type: "drag", days: from + dx / DAY_W });
    };
    const stop = (done: boolean) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      if (dragged) on({ type: "drop" });
      else if (done) on({ type: "move", days: from ? 0 : STEP });
    };
    const up = () => stop(true);
    const cancel = () => stop(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };
  const keyDrag = (e: KeyboardEvent) => {
    if (!on) return;
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (d) {
      e.preventDefault();
      on({ type: "move", days: s.shift + d });
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      on({ type: "move", days: s.shift ? 0 : STEP });
    }
  };

  const controls = (
    <div className={c.controls} data-box="controls" style={ringFor(cue, "controls")}>
      <span className={c.ctl} data-box="baseline" style={ringFor(cue, "baseline")}>
        <Switch on={s.baseline} label="Show the baseline" onToggle={on ? () => on({ type: "baseline" }) : undefined} />
        Baseline
      </span>
      <FilterChip on={s.critical} onClick={on ? () => on({ type: "critical" }) : undefined} id="critical" style={ringFor(cue, "critical")}>
        Critical path only
      </FilterChip>
    </div>
  );

  return (
    <>
      <TopBar kicker={`${P101.id} · ${P101.contract} · PM ${P101.pm}`} title={P101.name} user={DEEPA.name} actions={controls} search={null} newLabel={null} />
      <div className={cx(kitStyles.page, c.sched)} data-box="page">
        <Card className={c.ganttCard} id="gantt" style={{ ...rise(p, 0), ...ringFor(cue, "gantt") }}>
          <div className={c.gHead}>
            <Kpis floatLeft={floatLeft} cue={cue} />
            <ScheduleKey />
          </div>

          <div
            className={c.chart}
            data-chart=""
            data-box="chart"
            style={{ width: u(G.w), height: u(CHART_H), ...ringFor(cue, "chart") }}
            onKeyDown={
              on && s.stage !== null
                ? (e) => {
                    if (e.key === "Escape") on({ type: "stage", n: null });
                  }
                : undefined
            }
          >
            <Gantt
              rows={rows}
              days={GANTT.days}
              today={GANTT.today}
              w={G.w}
              rowH={g.rowH}
              labelW={G.labelW}
              startDate={GANTT.start}
              tickEvery={28}
              p={p}
              links={false}
              showPct={false}
              ring={s.dragging && ri !== undefined ? DRAG_ROW : stage && stageRow !== undefined ? STAGE_ROW[stage.n] : undefined}
              title={`${P101.id} schedule, ${P101.startLabel} to ${P101.endLabel}, ${P101.done}% done, ${P101.schedule.label} (sample)`}
            />

            {/* baselines, the moved bars' old places, the done shares, the label column's head */}
            <svg className={c.overlay} viewBox={`0 0 ${G.w} ${CHART_H}`} preserveAspectRatio="xMinYMin meet" aria-hidden focusable={false} style={{ opacity: late }}>
              <text x={0} y={G.headH - 12} fontSize="11" fontWeight="500" fill="#5B6270">
                Task
              </text>
              {s.baseline &&
                rows.map((r, i) => {
                  const L = VILLA_GANTT.find((v) => v.id === r.id);
                  if (!L) return null;
                  const b0 = L.baseStart ?? L.start;
                  const b1 = L.baseEnd ?? L.end;
                  return <rect key={`b${r.id}`} x={gx(b0)} y={gy(i) + barH / 2 + 1.5} width={(b1 - b0) * DAY_W} height={3.2} rx={1.6} fill={BASELINE} opacity={0.8} />;
                })}
              {shift > 0 &&
                rows.map((r, i) => {
                  if (!MOVES_WITH.includes(r.id)) return null;
                  const L = VILLA_GANTT.find((v) => v.id === r.id);
                  if (!L) return null;
                  const y0 = gy(i) - barH / 2;
                  return (
                    <g key={`g${r.id}`}>
                      <rect x={gx(L.start)} y={y0} width={(L.end - L.start) * DAY_W} height={barH} rx={4} fill="none" stroke="#5B6270" strokeWidth="1.1" strokeDasharray="3 2.5" opacity="0.8" />
                      <path d={`M${gx(L.start) + 2} ${y0 - 3.5}H${gx(L.start + shift) - 1}m-3.5 -2.5l3.5 2.5l-3.5 2.5`} fill="none" stroke={TONES.blue.solid} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </g>
                  );
                })}
              {rows.map((r, i) => {
                const pr = r.progress ?? 0;
                if (pr <= 0 || pr >= 1) return null;
                const xs = gx(r.start);
                const done = (r.end - r.start) * DAY_W * pr;
                // inside the done part from its start, clear of the today line; else after the bar
                const inDone = done >= 30;
                return (
                  <text key={`p${r.id}`} x={inDone ? xs + 5 : gx(r.end) + 6} y={gy(i) + 3.9} fontSize="11" fontWeight="600" fill={inDone ? "#FFFFFF" : "#15181E"}>
                    {Math.round(pr * 100)}%
                  </text>
                );
              })}
            </svg>

            {/* the today line and its tag, for the tour's ring */}
            <span className={c.todayBox} style={{ left: u(todayX - 22), width: u(44), height: u(H), ...ringFor(cue, "today") }} data-box="today" aria-hidden />

            {/* the stage bills on their tasks */}
            {STAGES.map((st) => {
              const rowId = STAGE_ROW[st.n];
              const i = idx.get(rowId);
              if (i === undefined) return null;
              const x = billX(st, shift);
              const y = gy(i);
              const chosen = s.stage === st.n;
              const label = `Stage ${st.n}, ${st.name}: ${inr(st.amount)} plus GST, ${st.status === "due" ? `billed, due ${VILLA_BILLING.due.dueOn}` : st.note}`;
              const tag =
                st.status === "due" ? (
                  <span className={cx(c.tag, c.tagDue)}>Billed, due {firstWord(VILLA_BILLING.due.dueOn)}</span>
                ) : st.status === "next" ? (
                  <span className={cx(c.tag, c.tagNext)}>
                    {VILLA_BILLING.next.planned}, {inr(VILLA_BILLING.next.amount)} + GST
                  </span>
                ) : null;
              return (
                <span key={`s${st.n}`} className={c.pay} style={{ left: u(x - 9), top: u(y - 10), opacity: late, ...ringFor(cue, `pay-${st.n}`) }} data-box={`pay-${st.n}`}>
                  {live ? (
                    <button type="button" className={cx(c.dia, chosen && c.diaOn)} aria-label={label} aria-expanded={chosen} onClick={() => on?.({ type: "stage", n: st.n })}>
                      <BillMark status={st.status} />
                    </button>
                  ) : (
                    <span className={cx(c.dia, chosen && c.diaOn)}>
                      <BillMark status={st.status} />
                    </span>
                  )}
                  {tag}
                </span>
              );
            })}

            {/* the roof waterproofing bar: drag it (or arrow keys, or a click for the 4-day move) */}
            {ROOF && ri !== undefined && (
              <>
                {live ? (
                  <button
                    type="button"
                    className={cx(c.handle, s.dragging && c.handleOn)}
                    style={{ left: u(gx(ROOF.start + shift) - 3), top: u(gy(ri) - 10), width: u((ROOF.end - ROOF.start) * DAY_W + 6), height: u(20) }}
                    onPointerDown={startDrag}
                    onKeyDown={keyDrag}
                    data-drag=""
                    aria-label={`${ROOF.label}, ${moved ? `moved ${days(moved)} later` : "on plan"}. Drag, or use the arrow keys, to move it.`}
                    data-box="roof"
                  />
                ) : (
                  <span className={c.handleStill} style={{ left: u(gx(ROOF.start + shift) - 3), top: u(gy(ri) - 10), width: u((ROOF.end - ROOF.start) * DAY_W + 6), height: u(20), ...ringFor(cue, "roof") }} data-box="roof" />
                )}
                {live && !s.dragging && (
                  <span className={c.grip} style={{ left: u(gx(ROOF.end + shift) + 7), top: u(gy(ri) - 10) }} aria-hidden>
                    <MoveHorizontal strokeWidth={2} />
                    {shift ? `+${days(moved)}` : "Drag"}
                  </span>
                )}
              </>
            )}

            {/* what the move did */}
            {noteShown && ROOF && (
              <div
                className={c.note}
                style={{ left: u(G.labelW + 8), bottom: u(CHART_H - H + 6), width: u(Math.min(NOTE_W, todayX - G.labelW - 26)), opacity: dragK !== undefined ? span(dragK, 0.9, 1) : 1, ...ringFor(cue, "note") }}
                data-box="note"
                role="status"
                // on a phone the note may be out of view to the left of the bar: once the bar is let go, the screen slides to show it
                ref={on && !s.dragging ? revealRef : undefined}
              >
                <span className={c.noteIcon} aria-hidden>
                  <CalendarClock strokeWidth={2} />
                </span>
                <div className={c.noteText}>
                  <b>
                    {ROOF.label}
                    {ROOF_CO ? ` (${ROOF_CO})` : ""}, then {PAINTING?.label.toLowerCase()}: {days(moved)} later
                  </b>
                  <span>{moved === STEP ? VILLA_SCHEDULE.dragNote : floatLeft > 0 ? `Handover still ${GANTT.finish}: ${days(floatLeft)} of float left` : `Handover still ${GANTT.finish}, with no float left`}</span>
                  <div className={c.noteActs}>
                    {s.saved ? (
                      <>
                        <Chip tone="green" icon={CircleCheck}>
                          New plan saved
                        </Chip>
                        <span className={c.noteSaved}>The baseline stays as it was.</span>
                      </>
                    ) : (
                      <>
                        <Btn kind="primary" small icon={Save} onClick={on ? () => on({ type: "save" }) : undefined}>
                          Save plan
                        </Btn>
                        <Btn kind="ghost" small icon={Undo2} onClick={on ? () => on({ type: "move", days: 0 }) : undefined}>
                          Undo
                        </Btn>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {stage && stageRow !== undefined && (
              <>
                {live && <span className={c.scrim} onClick={() => on?.({ type: "stage", n: null })} aria-hidden />}
                <StagePop key={stage.n} st={stage} x={billX(stage, shift)} y={gy(stageRow)} h={H} shift={MOVES_WITH.includes(STAGE_ROW[stage.n]) ? moved : 0} on={on} cue={cue} />
              </>
            )}

            {s.critical && (
              <p className={c.critNote} style={{ top: u(H + 8) }}>
                <Info aria-hidden strokeWidth={2} />
                {rows.length} of {VILLA_GANTT.length} tasks are on the critical path. A day lost on any of them moves the handover.
              </p>
            )}

            {/* "Send to site" answers here, top right of the chart: over the grid right of the early tasks, where no bar, bill or label is */}
            <ScreenToast key={s.toast?.n ?? 0} show={!!s.toast} cue={cue} className={c.schedToast} onDone={on ? () => s.toast && on({ type: "dismiss", n: s.toast.n }) : undefined}>
              <CircleCheck aria-hidden strokeWidth={2} />
              <span className={c.toastText}>
                <b>{s.toast?.title}</b>
                {s.toast?.sub && <span>{s.toast.sub}</span>}
              </span>
            </ScreenToast>
          </div>
        </Card>

        <div className={c.bottom}>
          <HealthCard p={p} on={on} cue={cue} />
          <DelayCard p={p} cue={cue} />
          <LookAheadCard p={p} on={on} cue={cue} quiet={noteOn && !s.saved} sent={s.sent} />
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════ 5. Team boards ═══════════════════════════════ */

type Col = { id: string; label: string; tone: Tone; cards: readonly string[] };
type OtherBoard = "finishing" | "procurement" | "design";
export type BoardView = (typeof BOARD_VIEWS)[number];

const COL_TONE: Readonly<Record<string, Tone>> = {
  todo: "slate",
  doing: "blue",
  inspect: "orange",
  ready: "amber",
  done: "green",
  conduits: "blue",
  first: "blue",
  testing: "orange",
  second: "blue",
  commissioning: "green",
  waiting: "amber",
  ordered: "blue",
};

/** Where the finishing, procurement and design cards sit (data.ts lists them flat; this is the sample's layout) */
const OTHER_LAYOUT: Record<OtherBoard, readonly { id: string; label: string; cards: readonly string[] }[]> = {
  finishing: [
    { id: "todo", label: "To do", cards: ["F-12", "F-13", "F-16"] },
    { id: "doing", label: "In progress", cards: ["F-11", "F-14"] },
    { id: "waiting", label: "Waiting", cards: ["F-15"] },
    { id: "done", label: "Done this week", cards: [] },
  ],
  procurement: [
    { id: "todo", label: "To do", cards: ["P-24", "P-25"] },
    { id: "ordered", label: "Ordered", cards: ["P-22", "P-23"] },
    { id: "waiting", label: "Waiting", cards: ["P-21"] },
    { id: "done", label: "Delivered", cards: [] },
  ],
  design: [
    { id: "todo", label: "To do", cards: ["D-09"] },
    { id: "doing", label: "In progress", cards: ["D-08"] },
    { id: "waiting", label: "Waiting for the client", cards: ["D-07"] },
    { id: "done", label: "Done this week", cards: [] },
  ],
};

const fromData = (cols: typeof CIVIL_COLUMNS): Col[] => cols.map((x) => ({ id: x.id, label: x.label, tone: COL_TONE[x.id] ?? "slate", cards: x.cards.map((k) => k.id) }));
const COLS: Record<BoardId, readonly Col[]> = {
  civil: fromData(CIVIL_COLUMNS),
  mep: fromData(MEP_COLUMNS),
  finishing: OTHER_LAYOUT.finishing.map((x) => ({ ...x, tone: COL_TONE[x.id] ?? "slate" })),
  procurement: OTHER_LAYOUT.procurement.map((x) => ({ ...x, tone: COL_TONE[x.id] ?? "slate" })),
  design: OTHER_LAYOUT.design.map((x) => ({ ...x, tone: COL_TONE[x.id] ?? "slate" })),
};

/** Every card by id */
const CARDS: Readonly<Record<string, BoardCard>> = Object.fromEntries(
  [...CIVIL_COLUMNS.flatMap((x) => x.cards), ...MEP_COLUMNS.flatMap((x) => x.cards), ...OTHER_BOARDS.finishing, ...OTHER_BOARDS.procurement, ...OTHER_BOARDS.design].map((k) => [k.id, k]),
);
/** Each card's starting place */
const HOME: Readonly<Record<string, { board: BoardId; col: string }>> = Object.fromEntries(
  (Object.keys(COLS) as BoardId[]).flatMap((b) => COLS[b].flatMap((col) => col.cards.map((id) => [id, { board: b, col: col.id }] as const))),
);
/** The staff by initials (the cards name people by initials) */
const BY_INITIALS: Readonly<Record<string, Person>> = Object.fromEntries(Object.values(STAFF).map((x) => [x.initials, x]));
/** The cards with a share of work done, matched to today's site report by its line (so a reorder there cannot break it) */
const WORK_LINE: Readonly<Record<string, string>> = { "C-36": "FF internal plaster, bedroom 2", "C-38": "FF door frames", "C-37": "Curing, sunshade slab" };
const workOf = (id: string) => (WORK_LINE[id] ? SITE_REPORT.work.find((w) => w.label === WORK_LINE[id]) : undefined);
const LINKED_FROM: Readonly<Record<string, string>> = Object.fromEntries(Object.values(CARDS).flatMap((k) => (k.linkedTo ? [[k.linkedTo, k.id] as const] : [])));
const TILE_FOLLOW = FOLLOW_UPS.find((f) => f.who === FAISAL.name);
/** The board's lead: whoever holds most of its cards */
const LEAD: Readonly<Record<BoardId, Person | undefined>> = Object.fromEntries(
  (Object.keys(COLS) as BoardId[]).map((b) => {
    const n = new Map<string, number>();
    COLS[b].forEach((col) => col.cards.forEach((id) => CARDS[id]?.who && n.set(CARDS[id].who as string, (n.get(CARDS[id].who as string) ?? 0) + 1)));
    const top = [...n.entries()].sort((a, z) => z[1] - a[1])[0]?.[0];
    return [b, top ? BY_INITIALS[top] : undefined];
  }),
) as Record<BoardId, Person | undefined>;
/** The page body's board area, for pointer drags (design px) */
const BOARD_W = 1040;
/** A column's card area (design px: the board's 610 less the column's padding and head) */
const COL_BODY_H = 610 - 20 - 26 - 8;

export type BoardMove = { id: string; board: BoardId; col: string };
export type BoardsState = {
  tab: BoardId;
  /** Kanban, List, Calendar or Gantt */
  view: BoardView;
  /** cards moved in this visit, in order (the last move of a card is where it sits) */
  moves: readonly BoardMove[];
  /** done cards whose "Show to client" switch was flipped in this visit */
  flipped: readonly string[];
  /** the card being dragged, the column under the pointer and the card's offset (design px) */
  lift: string | null;
  over: string | null;
  dx: number;
  dy: number;
  /** a column opened past its first cards ("N more") */
  open: string | null;
  /** the amber box after a move the plan does not allow */
  note: string | null;
  toast: string | null;
  /** the card that just arrived (tinted until the next action) */
  fresh: string | null;
};
export type BoardsAction =
  | { type: "tab"; tab: BoardId }
  | { type: "view"; view: BoardView }
  | { type: "lift"; id: string }
  | { type: "over"; col: string | null; dx: number; dy: number }
  | { type: "drop" }
  | { type: "cancel" }
  | { type: "move"; id: string; col: string }
  | { type: "more"; col: string }
  | { type: "handoff"; id: string }
  | { type: "client"; id: string }
  | { type: "dismiss" };

export const BOARDS_DEFAULT: BoardsState = { tab: "civil", view: "Kanban", moves: [], flipped: [], lift: null, over: null, dx: 0, dy: 0, open: null, note: null, toast: null, fresh: null };

/** Where a card sits now */
export function placeOf(s: BoardsState, id: string): { board: BoardId; col: string } {
  for (let i = s.moves.length - 1; i >= 0; i--) if (s.moves[i].id === id) return { board: s.moves[i].board, col: s.moves[i].col };
  return HOME[id];
}

/** A column's cards: the ones moved in (newest first), then its own that stayed */
function cardsIn(s: BoardsState, board: BoardId, col: string): string[] {
  const seen = new Set<string>();
  const moved: string[] = [];
  for (let i = s.moves.length - 1; i >= 0; i--) {
    const m = s.moves[i];
    if (seen.has(m.id)) continue;
    seen.add(m.id);
    if (m.board === board && m.col === col) moved.push(m.id);
  }
  const own = (COLS[board].find((x) => x.id === col)?.cards ?? []).filter((id) => !seen.has(id));
  return [...moved, ...own];
}

const countOn = (s: BoardsState, board: BoardId) => COLS[board].reduce((n, col) => n + cardsIn(s, board, col.id).length, 0);
const clientOn = (s: BoardsState, id: string) => !!CARDS[id]?.showToClient !== s.flipped.includes(id);
const nextTeam = (board: BoardId): BoardId | null => (board === "civil" ? "mep" : null);
const colIndex = (board: BoardId, col: string) => COLS[board].findIndex((x) => x.id === col);
/** A card is done with its step once it has moved on from where it started (or sits in a done column) */
function stepDone(s: BoardsState, id: string): boolean {
  const at = placeOf(s, id);
  const home = HOME[id];
  if (!at || !home) return false;
  if (at.col === "done" || at.col === "commissioning") return true;
  return at.board === home.board && colIndex(at.board, at.col) > colIndex(home.board, home.col);
}
/** Can this card go to that column? A linked card waits in To do until the card it hangs on is done */
const allowed = (s: BoardsState, id: string, col: string) => {
  const k = CARDS[id];
  return !(k?.linkedTo && col !== "todo" && !stepDone(s, k.linkedTo));
};

function moveCard(s: BoardsState, id: string, col: string): BoardsState {
  const at = placeOf(s, id);
  const base = { ...s, lift: null, over: null, dx: 0, dy: 0 };
  if (!at || at.col === col || !COLS[at.board].some((x) => x.id === col)) return base;
  if (!allowed(s, id, col)) return { ...base, note: HANDOFF.blockedNote, toast: null, fresh: null };
  return { ...base, moves: [...s.moves, { id, board: at.board, col }], note: null, toast: null, fresh: id };
}

export function boardsReduce(s: BoardsState, a: BoardsAction): BoardsState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab, lift: null, over: null, dx: 0, dy: 0, open: null, note: null, toast: null, fresh: null };
    case "view":
      return a.view === s.view ? s : { ...s, view: a.view, lift: null, over: null, dx: 0, dy: 0, note: null, toast: null };
    case "lift":
      return { ...s, lift: a.id, over: placeOf(s, a.id)?.col ?? null, dx: 0, dy: 0, note: null, toast: null, fresh: null };
    case "over":
      return s.lift ? { ...s, over: a.col, dx: a.dx, dy: a.dy } : s;
    case "drop":
      return s.lift ? (s.over ? moveCard(s, s.lift, s.over) : { ...s, lift: null, over: null, dx: 0, dy: 0 }) : s;
    case "cancel":
      return { ...s, lift: null, over: null, dx: 0, dy: 0 };
    case "move":
      return moveCard(s, a.id, a.col);
    case "more":
      return { ...s, open: s.open === a.col ? null : a.col, toast: null };
    case "handoff": {
      const at = placeOf(s, a.id);
      const to = at ? nextTeam(at.board) : null;
      if (!at || !to) return s;
      const photos = CARDS[a.id]?.photos;
      const toast = a.id === HANDOFF.card ? HANDOFF.toast : `${AJMAL.name} told${photos ? `, with ${photos} photos` : ""}`;
      return { ...s, view: "Kanban", moves: [...s.moves, { id: a.id, board: to, col: HANDOFF.to }], tab: to, lift: null, over: null, open: null, note: null, toast, fresh: a.id };
    }
    case "client":
      return { ...s, flipped: s.flipped.includes(a.id) ? s.flipped.filter((x) => x !== a.id) : [...s.flipped, a.id], note: null, toast: null };
    case "dismiss":
      return { ...s, note: null, toast: null };
  }
}

/** Camera targets on the 1280 x 760 canvas (the Civil board; measured on /dev/cx-projects; each is a data-box) */
export const BOARDS_BOXES: Record<string, Box> = {
  /** the page body under the top bar (its top 8 is the kit's padding; the tabs start at y 84) */
  page: { x: 224, y: 76, w: 1040, h: 672 },
  views: { x: 552, y: 27, w: 266, h: 34 },
  tabs: { x: 224, y: 84, w: 656, h: 34 },
  "tab-civil": { x: 224, y: 84, w: 54, h: 34 },
  "tab-mep": { x: 298, y: 84, w: 49, h: 34 },
  board: { x: 224, y: 130, w: 1040, h: 618 },
  "col-todo": { x: 224, y: 130, w: 200, h: 618 },
  "col-doing": { x: 434, y: 130, w: 200, h: 618 },
  "col-inspect": { x: 644, y: 130, w: 200, h: 618 },
  "col-ready": { x: 854, y: 130, w: 200, h: 618 },
  "col-done": { x: 1064, y: 130, w: 200, h: 618 },
  /** C-35, the hand-off card, and its "Ready for MEP" button */
  handoff: { x: 864, y: 174, w: 180, h: 192 },
  readyBtn: { x: 876, y: 328, w: 156, h: 28 },
  /** C-41, the linked plaster card */
  linked: { x: 234, y: 174, w: 180, h: 199 },
  /** C-32, the done card shown to the client, with its switch */
  client: { x: 1074, y: 174, w: 180, h: 134 },
  /** on MEP after the hand-off: the Conduits column and the card that arrived */
  "col-conduits": { x: 224, y: 130, w: 200, h: 618 },
  arrived: { x: 234, y: 174, w: 180, h: 187 },
  /** the amber box after the linked card is moved too early */
  blockNote: { x: 474, y: 666, w: 540, h: 60 },
  /** the hand-off's toast, "Ajmal T. told, with 3 photos" */
  toast: { x: 605, y: 685, w: 278, h: 41 },
};

/* ———————————————— Boards: pieces ———————————————— */

/** A drawn site photo: block walls (three views) */
function WallPhoto({ v }: { v: number }) {
  const opening = v === 1 ? { x: 30, y: 15, w: 16, h: 13 } : v === 2 ? { x: 12, y: 13, w: 13, h: 27 } : null;
  const blocks: ReactNode[] = [];
  for (let r = 0; r < 10; r++) {
    const y = 4 + r * 5;
    const off = r % 2 ? -6 : 0;
    for (let k = 0; k < 6; k++) {
      const x = off + k * 12;
      blocks.push(<rect key={`${r}-${k}`} x={x + 0.5} y={y + 0.5} width={11} height={4} rx={0.6} fill={(r + k + v) % 3 ? "#C9C4BA" : "#BDB7AC"} />);
    }
  }
  return (
    <svg viewBox="0 0 60 50" className={c.photo} aria-hidden focusable={false} preserveAspectRatio="xMidYMid slice">
      <rect width="60" height="50" fill="#9C978D" />
      {blocks}
      {opening && <rect x={opening.x} y={opening.y} width={opening.w} height={opening.h} fill="#5E6B7E" />}
      {v === 0 && <rect x="0" y="45" width="60" height="5" fill="#8A8479" />}
      <rect x="0" y="0" width="60" height="3.5" fill="#7E8A99" opacity="0.6" />
    </svg>
  );
}

/** The hand-off card's three photos, each stamped with the time, a GPS pin and the initials (rule 8) */
function Photos() {
  return (
    <div className={c.photos}>
      {HANDOFF_PHOTOS.photos.map((ph, i) => (
        <figure key={ph.id} title={`${ph.what}, ${ph.at}, ${HANDOFF_PHOTOS.gps}, ${HANDOFF_PHOTOS.stamp}`}>
          <WallPhoto v={i} />
          <span className={c.photoBy}>{HANDOFF_PHOTOS.stamp}</span>
          <figcaption>
            <MapPin aria-hidden strokeWidth={2.4} />
            {ph.at.replace(/ am$| pm$/, "")}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function Who({ initials, code }: { initials?: string; code: string }) {
  const person = initials ? BY_INITIALS[initials] : undefined;
  return (
    <span className={c.who}>
      {person && <Avatar name={person.name} size={22} title />}
      <span>{code}</span>
    </span>
  );
}

/** How many lines a text wraps to at a width (design px), at about `charW` a character (Poppins) */
function wrapLines(text: string, width: number, charW: number): number {
  let lines = 1;
  let at = 0;
  for (const w of text.split(" ")) {
    const len = w.length * charW;
    if (at > 0 && at + charW + len > width) {
      lines++;
      at = len;
    } else at += (at > 0 ? charW : 0) + len;
  }
  return lines;
}

/** A card's parts, and about how tall it draws (design px), so a column shows what fits and "N more" for the rest */
function cardParts(id: string, board: BoardId, col: string, s: BoardsState, colW: number) {
  const k = CARDS[id];
  const home = HOME[id];
  const arrived = home.board !== board;
  const done = col === "done";
  const ready = col === "ready" && !!nextTeam(board);
  const link = k.linkedTo ? CARDS[k.linkedTo] : undefined;
  const waitedOnBy = LINKED_FROM[id];
  const work = workOf(id);
  const show = done && clientOn(s, id);
  const approved = show && !!k.showToClient && !s.flipped.includes(id);
  const photos = ready || (arrived && !!k.photos);

  let chip: ReactNode = null;
  if (arrived)
    chip = (
      <Chip tone="green" small icon={ArrowRight}>
        From {BOARDS.find((b) => b.id === home.board)?.label}
      </Chip>
    );
  else if (link)
    chip = stepDone(s, link.id) ? (
      <Chip tone="green" small icon={Link2}>
        Ready to start
      </Chip>
    ) : (
      <Chip tone="amber" small icon={Link2}>
        Linked
      </Chip>
    );
  else if (k.blocked)
    chip = (
      <Chip tone="red" small icon={Ban}>
        Blocked
      </Chip>
    );
  else if (k.recurring)
    chip = (
      <Chip tone="blue" small icon={Repeat}>
        Repeats daily
      </Chip>
    );
  else if (col === "inspect")
    chip = (
      <Chip tone="orange" small icon={ShieldCheck}>
        Hold point
      </Chip>
    );
  else if (waitedOnBy)
    chip = (
      <Chip tone="slate" small icon={Link2}>
        {waitedOnBy} waits on this
      </Chip>
    );
  else if (k.photos && !done)
    chip = (
      <Chip tone="slate" small icon={Camera}>
        {k.photos} photos
      </Chip>
    );
  else if (k.flag === "amber")
    chip = <Chip tone="amber" small>Waiting</Chip>;
  else if (k.flag === "blue")
    chip = <Chip tone="blue" small>In progress</Chip>;

  const inner = colW - 20 - 24;
  const sub: ReactNode[] = [];
  // the line's height (design px) as it draws, for the column's fit
  let subH = 0;
  const note = (t: string) => wrapLines(t, inner, 5.5) * 14.9;
  const boxed = (t: string) => 10 + wrapLines(t, inner - 31, 5.5) * 15.4;
  if (link) {
    const free = stepDone(s, link.id);
    const what = link.title.replace(/^FF /, "").replace(/^conduits, /, "conduits ");
    const text = free ? `${link.id} done: ${what}` : `Waits for ${link.id}, ${what}`;
    if (!free) sub.push(<span key="n">{k.note}</span>);
    sub.push(
      <span key="l" className={cx(c.linkLine, free && c.linkFree)}>
        {free ? <CircleCheck aria-hidden strokeWidth={2} /> : <Link2 aria-hidden strokeWidth={2} />}
        <span>{text}</span>
      </span>,
    );
    subH = (free ? 0 : note(k.note ?? "") + 5) + boxed(text);
  } else if (k.blocked && TILE_FOLLOW) {
    const text = `Follow-up: ${TILE_FOLLOW.status.charAt(0).toLowerCase() + TILE_FOLLOW.status.slice(1)}. ${TILE_FOLLOW.what}.`;
    sub.push(
      <span key="f" className={c.linkLine}>
        <CalendarClock aria-hidden strokeWidth={2} />
        <span>{text}</span>
      </span>,
    );
    subH = boxed(text);
  } else if (photos) {
    sub.push(
      <span key="st" className={c.stamp}>
        {HANDOFF_PHOTOS.photos.length} photos · {HANDOFF_PHOTOS.gps} · {HANDOFF_PHOTOS.stamp}
      </span>,
    );
    subH = 14.9;
  } else if (done) {
    if (approved && k.note) {
      sub.push(
        <span key="ap" className={c.approved}>
          <CircleCheck aria-hidden strokeWidth={2.2} />
          {k.note}
        </span>,
      );
      subH = wrapLines(k.note, inner - 18, 6.3) * 14.9;
    } else if (show) {
      sub.push(
        <span key="w" className={c.waits}>
          {HANDOFF.showNote}
        </span>,
      );
      subH = 21;
    }
  } else if (k.note) {
    sub.push(<span key="n">{k.note}</span>);
    subH = note(k.note);
  }

  const top = !!chip || done || ready;
  // about how tall it draws: padding, the parts and the gaps between them
  const parts = [top ? 19 : 0, photos ? ((inner - 8) / 3) * (5 / 6) : 0, wrapLines(k.title, inner, 6.75) * 16.25, subH ? subH - 5 : 0, work?.of ? 16 : 0, ready ? 37 : done ? 29 : 31].filter((x) => x > 0);
  const est = 21 + parts.reduce((a, b) => a + b, 0) + 8 * (parts.length - 1);
  return { k, done, ready, link, work, show, chip, sub, photos, est };
}

function CardView({ id, board, col, s, colW, on, cue }: { id: string; board: BoardId; col: string; s: BoardsState; colW: number; on?: (a: BoardsAction) => void; cue?: ScreenProps["cue"] }) {
  const x = cardParts(id, board, col, s, colW);
  const { k, done, ready, link, work, show } = x;
  const foot = ready ? (
    <Btn kind="primary" small icon={ArrowRight} onClick={on ? () => on({ type: "handoff", id }) : undefined} id={id === HANDOFF.card ? "readyBtn" : undefined} style={{ width: "100%", ...ringFor(cue, "readyBtn") }}>
      Ready for {BOARDS.find((b) => b.id === nextTeam(board))?.label}
    </Btn>
  ) : done ? (
    <span className={c.clientRow}>
      <Eye aria-hidden strokeWidth={1.9} />
      Show to client
      <Switch on={show} label={`Show ${k.title} to the client`} onToggle={on ? () => on({ type: "client", id }) : undefined} style={{ marginLeft: "auto", ...ringFor(cue, `client-${id}`) }} />
    </span>
  ) : (
    <Who initials={k.who} code={id} />
  );
  const meta = !ready && !done && k.due ? <Meta icon={CalendarClock}>{k.due}</Meta> : undefined;
  // the id shows once: at the top beside the chip when the foot holds a control, else in the foot
  const code = done || ready ? id : x.chip ? x.chip : undefined;
  const chip = done || ready ? (x.chip ?? (done && k.photos ? <Meta icon={Camera}>{k.photos} photos</Meta> : undefined)) : undefined;
  return (
    <KanbanCard
      code={code}
      chip={chip}
      title={k.title}
      sub={x.sub.length ? <span className={c.sub}>{x.sub}</span> : undefined}
      thumb={x.photos ? <Photos /> : undefined}
      progress={work?.of ? work.done / work.of : undefined}
      people={foot}
      meta={meta}
      flag={k.blocked ? "red" : link ? (stepDone(s, link.id) ? "green" : "amber") : col === "inspect" ? "orange" : k.flag}
      lift={s.lift === id}
      style={{ gap: u(8), padding: `${u(11)} ${u(12)} ${u(10)}`, ...(s.fresh === id ? { boxShadow: `inset 0 0 0 ${u(1.5)} ${TONES.blue.solid}` } : null) }}
    />
  );
}

/** The team tabs, drawn with the kit's tab classes so each tab carries a data-box for the tour */
function BoardTabs({ value, counts, onChange, cue }: { value: BoardId; counts: Record<BoardId, number>; onChange?: (id: BoardId) => void; cue?: ScreenProps["cue"] }) {
  const live = !!onChange;
  const keys = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!onChange) return;
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + BOARDS.length) % BOARDS.length;
    onChange(BOARDS[n].id);
    ((e.currentTarget.parentElement?.querySelectorAll("button") ?? []) as NodeListOf<HTMLButtonElement>)[n]?.focus();
  };
  return (
    <div className={kitStyles.tabs} role={live ? "tablist" : undefined} aria-label={live ? "Team boards" : undefined} data-box="tabs" style={ringFor(cue, "tabs")}>
      {BOARDS.map((b, i) => {
        const on = b.id === value;
        const body = (
          <>
            {b.label}
            <Count n={counts[b.id]} />
          </>
        );
        const props = { className: cx(kitStyles.tab, on && kitStyles.tabOn), "data-box": `tab-${b.id}`, style: ringFor(cue, `tab-${b.id}`) };
        return live ? (
          <button key={b.id} type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1} onClick={() => onChange?.(b.id)} onKeyDown={(e) => keys(e, i)} {...props}>
            {body}
          </button>
        ) : (
          <span key={b.id} {...props}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

/* ———————————————— Boards: the other views ———————————————— */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** A card's due day ("Tue 3 Nov") as a date, in the sample's year */
function dueIso(due?: string): string | undefined {
  const m = due?.match(/(\d{1,2}) ([A-Z][a-z]{2})/);
  if (!m) return undefined;
  const mi = MONTHS.indexOf(m[2]);
  if (mi < 0) return undefined;
  const y0 = parseDay(TODAY.iso).getUTCFullYear();
  const y = mi < parseDay(TODAY.iso).getUTCMonth() - 6 ? y0 + 1 : y0;
  return `${y}-${String(mi + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}
/** The Monday of today's week, and three weeks from it */
const WEEK0 = addDays(TODAY.iso, -((parseDay(TODAY.iso).getUTCDay() + 6) % 7));
const CAL_DAYS = 21;

type Row = { id: string; col: Col };
function boardRows(s: BoardsState, board: BoardId): Row[] {
  return COLS[board].flatMap((col) => cardsIn(s, board, col.id).map((id) => ({ id, col })));
}

function ListView({ s, cue }: { s: BoardsState; cue?: ScreenProps["cue"] }) {
  const rows = boardRows(s, s.tab);
  const cols: Column<Row>[] = [
    { key: "id", label: "Card", w: 76, cell: (r) => <span className={c.listCode}>{r.id}</span> },
    {
      key: "title",
      label: "Task",
      cell: (r) => {
        const k = CARDS[r.id];
        // the card's state as a chip that keeps its place; a long title takes a second line and never pushes it out
        const flag: { text: string; tone: Tone; icon: typeof Ban } | undefined = k.blocked
          ? { text: "Blocked", tone: "red", icon: Ban }
          : k.linkedTo && !stepDone(s, k.linkedTo)
            ? { text: `Waits for ${k.linkedTo}`, tone: "amber", icon: Link2 }
            : k.recurring
              ? { text: "Repeats daily", tone: "blue", icon: Repeat }
              : undefined;
        const note = !flag && k.note && !workOf(r.id) ? k.note : undefined;
        return (
          <span className={c.listTitle}>
            <b title={k.title}>{k.title}</b>
            {flag && (
              <Chip tone={flag.tone} small icon={flag.icon} style={{ flex: "none" }}>
                {flag.text}
              </Chip>
            )}
            {note && <span className={c.listNote}>{note}</span>}
          </span>
        );
      },
    },
    {
      key: "col",
      label: "Column",
      w: 200,
      cell: (r) => (
        <Chip tone={r.col.tone} small>
          {r.col.label}
        </Chip>
      ),
    },
    {
      key: "who",
      label: "Who",
      w: 150,
      cell: (r) => {
        const p = CARDS[r.id].who ? BY_INITIALS[CARDS[r.id].who as string] : undefined;
        return p ? (
          <span className={c.listWho}>
            <Avatar name={p.name} size={22} />
            {p.name}
          </span>
        ) : (
          <Dash />
        );
      },
    },
    { key: "due", label: "Due", w: 110, cell: (r) => (CARDS[r.id].due ? CARDS[r.id].due : <Dash label="No due date" />) },
    {
      key: "work",
      label: "Done",
      w: 120,
      align: "right",
      cell: (r) => {
        const w = workOf(r.id);
        return w?.of ? (
          <span className={c.listWork}>
            <i style={{ ["--w" as string]: `${Math.round((100 * w.done) / w.of)}%` } as CSSProperties} aria-hidden />
            {Math.round((100 * w.done) / w.of)}%
          </span>
        ) : r.col.id === "done" ? (
          "100%"
        ) : (
          <Dash />
        );
      },
    },
  ];
  return (
    <Card pad={false} className={c.listCard} id="list" style={ringFor(cue, "list")}>
      <Table cols={cols} rows={rows} rowKey={(r) => r.id} dense label={`${BOARDS.find((b) => b.id === s.tab)?.label} board as a list`} />
    </Card>
  );
}

function CalendarView({ s, cue }: { s: BoardsState; cue?: ScreenProps["cue"] }) {
  const rows = boardRows(s, s.tab);
  const dated = rows.filter((r) => dueIso(CARDS[r.id].due));
  const byDay = new Map<string, Row[]>();
  dated.forEach((r) => {
    const d = dueIso(CARDS[r.id].due) as string;
    byDay.set(d, [...(byDay.get(d) ?? []), r]);
  });
  const undated = rows.length - dated.length;
  const cells = Array.from({ length: CAL_DAYS }, (_, i) => addDays(WEEK0, i));
  const shown = cells.reduce((n, d) => n + (byDay.get(d)?.length ?? 0), 0);
  const outside = dated.length - shown;
  const foot = [
    shown ? `${shown} ${shown === 1 ? "card is" : "cards are"} due in these three weeks.` : dated.length ? "No card is due in these three weeks." : "No card on this board has a due date yet.",
    outside ? `${outside} ${outside === 1 ? "is" : "are"} due outside them.` : "",
    !dated.length ? "Give a card a due date to place it here." : undated ? `${undated} ${undated === 1 ? "has" : "have"} no due date: give a card a due date to place it here.` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Card pad={false} className={c.calCard} id="calendar" style={ringFor(cue, "calendar")}>
      <div className={c.calHead}>
        {cells.slice(0, 7).map((d) => (
          <span key={d}>{weekday(d)}</span>
        ))}
      </div>
      <div className={c.cal}>
        {cells.map((d) => {
          const items = byDay.get(d) ?? [];
          const isToday = d === TODAY.iso;
          const off = parseDay(d).getUTCDay() === 0;
          const past = daysBetween(TODAY.iso, d) < 0;
          return (
            <div key={d} className={cx(c.calDay, isToday && c.calToday, off && c.calOff, past && c.calPast)}>
              <span className={c.calNum}>
                {isToday ? (
                  <>
                    <b>{dayMonth(d)}</b> Today
                  </>
                ) : (
                  dayMonth(d)
                )}
              </span>
              {items.map((r) => (
                <span key={r.id} className={c.calItem} style={{ ["--dot" as string]: TONES[r.col.tone].dot } as CSSProperties} title={`${r.id}, ${CARDS[r.id].title}`}>
                  <b>
                    {r.id} · {r.col.label}
                  </b>
                  <span>{CARDS[r.id].title}</span>
                </span>
              ))}
            </div>
          );
        })}
      </div>
      <p className={c.calFoot}>
        <CalendarDays aria-hidden strokeWidth={1.9} />
        {foot}
      </p>
    </Card>
  );
}

/** The board as a Gantt: its open cards over three weeks, each bar from today to the card's due day */
function GanttView({ s, cue }: { s: BoardsState; cue?: ScreenProps["cue"] }) {
  const rows = boardRows(s, s.tab).filter((r) => r.col.id !== "done");
  const today = daysBetween(WEEK0, TODAY.iso);
  const LW = 296;
  const W = 1004;
  const DW = (W - LW) / CAL_DAYS;
  const X = (d: number) => LW + d * DW;
  // the head: a row for the weeks, then a row for the days (so no day line crosses a week's label)
  const WEEK_H = 18;
  const HEAD = 46;
  // the rows share what the card leaves under the head (about 507, which keeps a clear gap over the foot line)
  const RH = Math.min(52, Math.max(38, Math.floor(507 / Math.max(1, rows.length))));
  const H = HEAD + rows.length * RH;
  const days21 = Array.from({ length: CAL_DAYS }, (_, i) => addDays(WEEK0, i));
  const bars = rows.map((r) => {
    const due = dueIso(CARDS[r.id].due);
    const work = workOf(r.id);
    // a card counted in days (curing, day 4 of 7) knows its own span; one with a due day runs from today to it
    const byDays = work?.of && work.unit === "days" ? { from: today - (work.done - 1), to: today + (work.of - work.done) } : undefined;
    const to = due ? daysBetween(WEEK0, due) : byDays?.to;
    return { r, due, work, byDays, to };
  });
  const dated = bars.filter((x) => x.due).length;
  const placed = bars.filter((x) => x.to !== undefined).length;
  const none = rows.length - placed;
  const foot = [
    dated ? "Each bar runs from today to the card's due day." : placed ? "No open card on this board has a due date yet." : "No open card on this board has a due date yet. Give a card a due date to place it on the chart.",
    placed && none ? `${none} ${none === 1 ? "card has" : "cards have"} no due date: give a card a due date to place it on the chart.` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <Card className={c.tlCard} id="ganttView" style={ringFor(cue, "ganttView")}>
      <div className={c.tl} style={{ height: u(H) }} role="img" aria-label={`${BOARDS.find((b) => b.id === s.tab)?.label} board as a Gantt: ${dated} of ${rows.length} open cards have a due date (sample)`}>
        {days21.map((d, i) => (
          <span key={d} className={cx(c.tlDay, parseDay(d).getUTCDay() === 0 && c.tlOff, i === today && c.tlToday)} style={{ left: u(X(i)), top: u(WEEK_H), width: u(DW), height: u(H - WEEK_H) }} aria-hidden>
            <em>{parseDay(d).getUTCDate()}</em>
          </span>
        ))}
        {days21.map((d, i) =>
          i % 7 === 0 ? (
            <span key={`w${d}`} className={c.tlWeek} style={{ left: u(X(i)), width: u(DW * 7), height: u(H) }} aria-hidden>
              {weekday(d)} {dayMonth(d)}
            </span>
          ) : null,
        )}
        <span className={c.tlCorner} style={{ top: u(HEAD - 20) }} aria-hidden>
          Card
        </span>
        <span className={c.tlHeadLine} style={{ top: u(HEAD) }} aria-hidden />
        <span className={c.tlNow} style={{ left: u(X(today)), top: u(HEAD - 6), height: u(H - HEAD + 6) }} aria-hidden />
        {bars.map(({ r, work, byDays, to }, i) => {
          const k = CARDS[r.id];
          const y = HEAD + i * RH;
          const t = TONES[r.col.tone];
          const x0 = X(Math.max(0, Math.min(byDays?.from ?? today, to ?? today)));
          const x1 = to !== undefined ? X(Math.min(CAL_DAYS, to + 1)) : x0;
          const doneW = byDays && work?.of ? X(today + 1) - x0 : 0;
          // a bar that ends in the chart's last days has no room after it: its words sit inside its end
          const inside = to !== undefined && to >= CAL_DAYS - 4;
          return (
            <div key={r.id} className={c.tlRow} style={{ top: u(y), height: u(RH) }}>
              {/* the card's number and column, then its name: the name takes a second line before it is cut */}
              <span className={c.tlLabel} style={{ width: u(LW - 16) }}>
                <em>
                  <i style={{ background: t.dot }} aria-hidden />
                  <b>{r.id}</b>
                  {r.col.label}
                  {k.blocked && (
                    <span className={c.tlFlag} style={{ color: TONES.red.ink }}>
                      <Ban aria-hidden strokeWidth={2.2} />
                      Blocked
                    </span>
                  )}
                </em>
                <span title={k.title}>{k.title}</span>
              </span>
              {to !== undefined ? (
                <>
                  <span className={c.tlBar} style={{ left: u(x0), width: u(Math.max(DW * 0.6, x1 - x0)), background: t.bg, boxShadow: `inset 0 0 0 ${u(1)} ${t.dot}` }}>
                    {doneW > 0 && <i style={{ width: u(doneW), background: t.dot }} />}
                  </span>
                  <span className={c.tlDue} style={inside ? { right: u(W - x1 + 8), color: t.ink } : { left: u(x1 + 6), color: t.ink }}>
                    {k.due ? `Due ${k.due}` : byDays && work ? `Day ${work.done} of ${work.of}, ends ${weekday(addDays(WEEK0, byDays.to))} ${dayMonth(addDays(WEEK0, byDays.to))}` : ""}
                  </span>
                </>
              ) : (
                <span className={c.tlNone} style={{ left: u(X(today) + 8) }}>
                  {work?.of ? `${Math.round((100 * work.done) / work.of)}% done · no due date` : "No due date"}
                </span>
              )}
            </div>
          );
        })}
      </div>
      <p className={c.calFoot}>
        <CalendarDays aria-hidden strokeWidth={1.9} />
        {foot}
      </p>
    </Card>
  );
}

/* ———————————————— Boards: the page ———————————————— */

export function BoardsPage({ p = 1, s = BOARDS_DEFAULT, on, cue }: ScreenProps<BoardsState, BoardsAction>) {
  const fly = cue?.k?.fly;
  const view: BoardView = s.view ?? "Kanban";
  const cols = COLS[s.tab];
  const n = cols.length;
  const colW = (BOARD_W - 10 * (n - 1)) / n;
  const counts = Object.fromEntries(BOARDS.map((b) => [b.id, countOn(s, b.id)])) as Record<BoardId, number>;
  const all = Object.values(CARDS);
  const linked = all.filter((k) => k.linkedTo).length;
  const repeats = all.filter((k) => k.recurring).length;
  const blocked = all.filter((k) => k.blocked).length;
  const lead = LEAD[s.tab];
  const total = BOARDS.reduce((m, b) => m + counts[b.id], 0);

  const startDrag = (e: ReactPointerEvent<HTMLElement>, id: string) => {
    if (!on || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const boardEl = e.currentTarget.closest("[data-board]") as HTMLElement | null;
    const board = boardEl?.getBoundingClientRect();
    if (!boardEl || !board) return;
    const scale = board.width / BOARD_W;
    const x0 = e.clientX;
    const y0 = e.clientY;
    const touch = e.pointerType === "touch";
    // a touch lifts the card after a short press, so a swipe still pans the panel; a mouse lifts it on the move
    let armed = !touch;
    let dragged = false;
    let timer = 0;
    let at = { x: x0, y: y0 };
    // the column under the pointer and the card's offset (the board's place is read again: on a phone it slides)
    const tell = () => {
      const r = boardEl.getBoundingClientRect();
      const i = Math.floor(((at.x - r.left) / r.width) * n);
      on({ type: "over", col: i >= 0 && i < n ? cols[i].id : null, dx: (at.x - x0 + slide.shift()) / scale, dy: (at.y - y0) / scale });
    };
    // on a phone the panned screen slides when the card nears the panel's edge, so it can reach the next columns
    const slide = edgePan(boardEl, tell);
    const block = (ev: TouchEvent) => {
      if (dragged && ev.cancelable) ev.preventDefault();
    };
    const move = (ev: PointerEvent) => {
      const dx = (ev.clientX - x0) / scale;
      const dy = (ev.clientY - y0) / scale;
      if (!dragged) {
        if (!armed) {
          if (Math.hypot(dx, dy) > 8) stop(false);
          return;
        }
        if (Math.hypot(dx, dy) < 6) return;
        dragged = true;
        on({ type: "lift", id });
      }
      at = { x: ev.clientX, y: ev.clientY };
      tell();
      slide.at(ev.clientX);
    };
    const stop = (dropIt: boolean) => {
      window.clearTimeout(timer);
      slide.stop();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      window.removeEventListener("touchmove", block);
      if (dragged) on(dropIt ? { type: "drop" } : { type: "cancel" });
    };
    const up = () => stop(true);
    const cancel = () => stop(false);
    if (touch) {
      timer = window.setTimeout(() => {
        armed = true;
        dragged = true;
        on({ type: "lift", id });
      }, 320);
      window.addEventListener("touchmove", block, { passive: false });
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };
  const keyMove = (e: KeyboardEvent<HTMLElement>, id: string, ci: number) => {
    // the card's own keys only: an arrow pressed on its button or its switch is theirs
    if (!on || e.target !== e.currentTarget) return;
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d || ci + d < 0 || ci + d >= cols.length) return;
    e.preventDefault();
    // the card is drawn again in its new column: keep the keyboard on it, so the next arrow moves it again
    const board = e.currentTarget.closest("[data-board]");
    on({ type: "move", id, col: cols[ci + d].id });
    window.requestAnimationFrame(() => board?.querySelector<HTMLElement>(`[data-card="${id}"]`)?.focus());
  };

  const views = (
    <Segmented
      label="Board view"
      id="views"
      value={view}
      items={BOARD_VIEWS.map((v) => ({ id: v, label: v }))}
      onChange={on ? (v) => on({ type: "view", view: v }) : undefined}
      style={ringFor(cue, "views")}
    />
  );

  // the tour's hand-off: C-35 flies from the Ready column to the MEP tab and shrinks to a pill under it
  const flyBox =
    fly !== undefined && fly > 0 && fly < 1
      ? (() => {
          const a = BOARDS_BOXES.handoff;
          const b = BOARDS_BOXES["tab-mep"];
          const t = 1 - Math.pow(1 - fly, 3);
          const w1 = 132;
          const h1 = 30;
          const x1 = b.x + b.w / 2 - w1 / 2;
          const y1 = b.y + b.h + 4;
          return { x: a.x + (x1 - a.x) * t - 224, y: a.y + (y1 - a.y) * t - 84, w: a.w + (w1 - a.w) * t, h: a.h + (h1 - a.h) * t, o: fly > 0.85 ? (1 - fly) / 0.15 : 1 };
        })()
      : null;

  const liftOk = s.lift ? allowed(s, s.lift, s.over ?? "") : true;
  const linkCard = Object.values(CARDS).find((x) => x.linkedTo);
  const linkTo = linkCard?.linkedTo ? CARDS[linkCard.linkedTo] : undefined;

  return (
    <>
      <TopBar kicker={`${P101.id} · ${P101.name} · ${BOARD_TOTAL} cards on ${BOARDS.length} team boards`} title="Team boards" user={JITHIN.name} actions={views} search="Search cards" newLabel={null} />
      <div className={cx(kitStyles.page, c.boards)} data-box="page">
        <div className={c.toolbar}>
          <BoardTabs value={s.tab} counts={counts} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} cue={cue} />
          <div className={c.toolRight}>
            <Meta icon={Link2}>{linked} linked</Meta>
            <Meta icon={Repeat}>{repeats} repeating</Meta>
            <Meta icon={Ban}>{blocked} blocked</Meta>
            <span className={c.sep} aria-hidden />
            {lead && (
              <span className={c.lead}>
                <Avatar name={lead.name} size={24} />
                <span>
                  Lead <b>{lead.name}</b>
                </span>
              </span>
            )}
            <span className={kitStyles.srOnly}>{total} cards in all</span>
          </div>
        </div>

        {view === "List" ? (
          <ListView s={s} cue={cue} />
        ) : view === "Calendar" ? (
          <CalendarView s={s} cue={cue} />
        ) : view === "Gantt" ? (
          <GanttView s={s} cue={cue} />
        ) : (
          <div className={c.board} data-board="" data-box="board" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, ...ringFor(cue, "board") }}>
            {cols.map((col, ci) => {
              const ids = cardsIn(s, s.tab, col.id);
              const opened = s.open === col.id;
              // show what fits; the rest sit behind "N more" (a button in the viewer that opens the column)
              let used = 0;
              let fits = 0;
              for (const id of ids) {
                const h = cardParts(id, s.tab, col.id, s, colW).est + (fits ? 8 : 0);
                if (used + h > COL_BODY_H - (fits + 1 < ids.length ? 34 : 0)) break;
                used += h;
                fits++;
              }
              const shown = opened ? ids : ids.slice(0, Math.max(1, fits));
              const more = ids.length - shown.length;
              const home = s.lift ? placeOf(s, s.lift) : undefined;
              const over = !!s.lift && s.over === col.id && home?.col !== col.id;
              return (
                <KanbanColumn
                  key={col.id}
                  title={col.label}
                  count={ids.length}
                  tone={col.tone}
                  drop={over && liftOk}
                  className={cx(c.col, over && !liftOk && c.colNo, opened && c.colOpen)}
                  id={`col-${col.id}`}
                  style={{ ...rise(p, 0.04 * ci), ...ringFor(cue, `col-${col.id}`) }}
                >
                  {shown.map((id) => {
                    const lifted = s.lift === id;
                    const boxId = id === HANDOFF.card ? (s.tab === "civil" ? "handoff" : "arrived") : CARDS[id]?.linkedTo ? "linked" : CARDS[id]?.showToClient ? "client" : undefined;
                    const style: CSSProperties = {
                      ...(lifted ? { transform: `translate(${u(s.dx)}, ${u(s.dy)})` } : null),
                      ...(boxId ? ringFor(cue, boxId) : null),
                      ...(fly !== undefined && fly > 0 && fly < 1 && id === HANDOFF.card ? { opacity: 0.25 } : null),
                    };
                    return on ? (
                      <div
                        key={id}
                        className={cx(c.cw, c.cwLive, lifted && c.cwLift, s.fresh === id && c.cwFresh)}
                        style={style}
                        data-box={boxId}
                        data-card={id}
                        data-drag=""
                        tabIndex={0}
                        role="group"
                        aria-roledescription="card"
                        aria-label={`${id}, ${CARDS[id].title}. Drag, or use the arrow keys, to move it to another column.`}
                        onPointerDown={(e) => startDrag(e, id)}
                        onKeyDown={(e) => keyMove(e, id, ci)}
                      >
                        <CardView id={id} board={s.tab} col={col.id} s={s} colW={colW} on={on} cue={cue} />
                      </div>
                    ) : (
                      <div key={id} className={cx(c.cw, s.fresh === id && c.cwFresh)} style={style} data-box={boxId}>
                        <CardView id={id} board={s.tab} col={col.id} s={s} colW={colW} cue={cue} />
                      </div>
                    );
                  })}
                  {(more > 0 || opened) &&
                    (on ? (
                      <button type="button" className={c.more} onClick={() => on({ type: "more", col: col.id })} aria-expanded={opened}>
                        <ChevronDown aria-hidden strokeWidth={2} style={opened ? { transform: "rotate(180deg)" } : undefined} />
                        {opened ? "Show fewer" : `${more} more`}
                      </button>
                    ) : (
                      more > 0 && (
                        <span className={c.more}>
                          <ChevronDown aria-hidden strokeWidth={2} />
                          {more} more
                        </span>
                      )
                    ))}
                  {ids.length === 0 && <p className={c.empty}>{col.id === "commissioning" ? "Move a card here when its second fix is done." : "Move a card here when it is done."}</p>}
                </KanbanColumn>
              );
            })}
          </div>
        )}

        {flyBox && (
          <div className={c.fly} style={{ left: u(flyBox.x), top: u(flyBox.y), width: u(flyBox.w), height: u(flyBox.h), opacity: flyBox.o }} aria-hidden>
            <ArrowRight strokeWidth={2} />
            <b>{HANDOFF.card}</b>
            <span>{CARDS[HANDOFF.card].title}</span>
          </div>
        )}

        {s.note && (
          <div className={c.blockNote} role="alert" data-box="blockNote" ref={on ? revealRef : undefined} style={ringFor(cue, "blockNote")}>
            <span className={c.blockIcon} aria-hidden>
              <Link2 strokeWidth={2} />
            </span>
            <div>
              <b>{s.note}</b>
              {linkCard && linkTo && (
                <span>
                  {linkCard.id} starts after {linkTo.id}, {linkTo.title.split(",")[0]} ({BOARDS.find((b) => b.id === HOME[linkTo.id].board)?.label}, due {linkTo.due})
                </span>
              )}
            </div>
            <IconBtn icon={X} label="Close" kind="ghost" onClick={on ? () => on({ type: "dismiss" }) : undefined} style={{ width: u(28), height: u(28) }} />
          </div>
        )}

        <ScreenToast key={on ? s.moves.length : 0} show={!!s.toast && !s.note} cue={cue} onDone={on ? () => on({ type: "dismiss" }) : undefined}>
          <BadgeCheck aria-hidden strokeWidth={2} />
          {s.toast}
          {s.toast && s.fresh === HANDOFF.card && <span className={c.toastRule}>{HANDOFF.rule}</span>}
        </ScreenToast>
      </div>
    </>
  );
}

/** A sample check the tour can use: the counts after the hand-off equal data.ts's (Civil 13, MEP 12) */
export const boardCounts = (s: BoardsState) => Object.fromEntries(BOARDS.map((b) => [b.id, countOn(s, b.id)])) as Record<BoardId, number>;
