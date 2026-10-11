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
 * snaps to whole days; a board card drops on the column under the pointer) and steps through the reducer, so the
 * keyboard and the tour reach the same states: the arrow keys move a focused bar or card, a click on the roof bar
 * makes the 4-day move, and the tour's `cue.k.drag` (schedule) and `cue.k.fly` (boards) play the moves.
 */
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import {
  ArrowRight,
  Ban,
  BadgeCheck,
  CalendarClock,
  Camera,
  CircleCheck,
  CloudRain,
  Eye,
  HardHat,
  Info,
  Link2,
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
  VILLA,
  VILLA_BILLING,
  VILLA_COST,
  VILLA_GANTT,
  VILLA_SCHEDULE,
  type BoardCard,
  type BoardId,
  type Person,
  type Stage,
} from "./data";
import { Avatar, AvatarStack } from "./art";
import { Gantt, type GanttRow } from "./charts";
import { clamp01, days, inr, span } from "./format";
import {
  Btn,
  Card,
  Chip,
  IconBtn,
  KanbanCard,
  KanbanColumn,
  Legend,
  Meta,
  Page,
  Segmented,
  Switch,
  TONES,
  Tabs,
  Toast,
  TopBar,
  cx,
  kitStyles,
  ringFor,
  rise,
  u,
  type Box,
  type ScreenProps,
  type Tone,
} from "./kit";
import c from "./projects.module.css";

/* ———————————————— shared ———————————————— */

const P101 = PROJECTS["P-101"];
const FAISAL = CLIENTS[P101.client];
const DEEPA = STAFF.deepa;
const JITHIN = STAFF.jithin;
const AJMAL = STAFF.ajmal;

/** Enter or Space presses an element that acts as a button */
const press = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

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

/* ═══════════════════════════════ 4. Project and schedule ═══════════════════════════════ */

/** The Gantt's geometry in design px: the card's inner width, the kit Gantt's 40 header and 34 right pad (charts.tsx) */
const G = { w: 1004, labelW: 220, rowH: 23, headH: 40, padR: 34 } as const;
const DAY_W = (G.w - G.padR - G.labelW) / GANTT.days;
const gx = (d: number) => G.labelW + d * DAY_W;
const gy = (i: number) => G.headH + i * G.rowH + G.rowH / 2;
const BAR_H = Math.min(14, G.rowH * 0.46);
const chartH = (n: number) => G.headH + n * G.rowH + 4;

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

const MORNING_PLAN = RULES.find((r) => r.name === "Morning plan");
const ROOF = VILLA_GANTT.find((r) => r.id === DRAG_ROW);
const PAINTING = VILLA_GANTT.find((r) => r.id === "painting");
const BRICK = VILLA_GANTT.find((r) => r.id === "brick");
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
  toast: string | null;
};
export type ScheduleAction =
  | { type: "baseline" }
  | { type: "critical" }
  | { type: "drag"; days: number }
  | { type: "drop" }
  | { type: "move"; days: number }
  | { type: "stage"; n: number | null }
  | { type: "save" }
  | { type: "send" };

export const SCHEDULE_DEFAULT: ScheduleState = { baseline: true, critical: false, shift: 0, dragging: false, stage: null, saved: false, toast: null };

export function scheduleReduce(s: ScheduleState, a: ScheduleAction): ScheduleState {
  switch (a.type) {
    case "baseline":
      return { ...s, baseline: !s.baseline };
    case "critical":
      return { ...s, critical: !s.critical };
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
      return s.shift ? { ...s, saved: true, toast: "New plan saved. The baseline stays as it was." } : s;
    case "send":
      return { ...s, toast: `Look-ahead sent to ${JITHIN.name}${MORNING_PLAN ? ` for the morning plan (${MORNING_PLAN.id})` : ""}` };
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-projects) */
export const SCHEDULE_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  controls: { x: 838, y: 29, w: 237, h: 30 },
  baseline: { x: 838, y: 32, w: 98, h: 24 },
  critical: { x: 946, y: 32, w: 129, h: 24 },
  gantt: { x: 224, y: 92, w: 1040, h: 478 },
  chart: { x: 242, y: 142, w: 1004, h: 412 },
  /** the today line and its tag (day 268, 28 Oct) */
  today: { x: 902, y: 142, w: 70, h: 412 },
  /** the brickwork stage bill (billed, due Fri) and its tag */
  "pay-5": { x: 892, y: 288, w: 116, h: 18 },
  "pay-6": { x: 945, y: 334, w: 186, h: 18 },
  /** the roof waterproofing bar, the one the PM drags (before the move) */
  roof: { x: 976, y: 349, w: 50, h: 20 },
  /** the note after the move */
  note: { x: 470, y: 466, w: 440, h: 80 },
  /** with `stage` 5 open */
  pop: { x: 592, y: 241, w: 276, h: 196 },
  health: { x: 224, y: 582, w: 320, h: 166 },
  delays: { x: 556, y: 582, w: 340, h: 166 },
  lookahead: { x: 908, y: 582, w: 356, h: 166 },
  sendBtn: { x: 1130, y: 598, w: 116, h: 28 },
};

/* ———————————————— Schedule: pieces ———————————————— */

function ganttRows(shift: number, critical: boolean): GanttRow[] {
  return VILLA_GANTT.filter((r) => !critical || r.critical).map((r) => {
    const m = MOVES_WITH.includes(r.id) ? shift : 0;
    // tasks not started show as a tint only; the done share is drawn on the overlay (showPct off)
    return { id: r.id, label: r.label, start: r.start + m, end: r.end + m, progress: r.progress > 0 ? r.progress : undefined, critical: r.critical };
  });
}

/** A stage bill's pop-up: amount, status, dates, the change billed with it, the task it hangs on */
function StagePop({ st, x, y, h, on, cue }: { st: Stage; x: number; y: number; h: number; on?: (a: ScheduleAction) => void; cue?: ScreenProps["cue"] }) {
  const W = 276;
  const H = 196;
  const left = x > G.w / 2 ? x - 16 - W : x + 16;
  const top = Math.max(6, Math.min(h - H - 6, y - 40));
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
  } else {
    rows.push({ k: st.status === "paid" ? "Paid" : "Planned", v: st.date });
  }
  if (co) rows.push({ k: "Billed with it", v: `${co.id}, ${inr(co.amount)}` });
  if (task) rows.push({ k: "Tied to", v: task.label });
  return (
    <aside className={c.pop} style={{ left: u(left), top: u(top), width: u(W), ...ringFor(cue, "pop") }} data-box="pop" role={on ? "dialog" : undefined} aria-label={on ? `Stage ${st.n}: ${st.name}` : undefined}>
      <div className={c.popHead}>
        <div style={{ minWidth: 0 }}>
          <p className={c.popKicker}>
            Stage {st.n} of {STAGES.length} · {st.pct}% of the contract
          </p>
          <h4 className={c.popTitle}>{st.name}</h4>
        </div>
        <IconBtn icon={X} label="Close" kind="ghost" onClick={close} style={{ width: u(26), height: u(26) }} />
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

function HealthCard({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const h = P101.health;
  const rows: { id: string; label: string; tone: Tone; word: string; value: ReactNode; sub: string }[] = [
    { id: "schedule", label: "Schedule", tone: h.schedule, word: h.schedule === "green" ? "On track" : "Watch", value: P101.schedule.label, sub: `finish ${GANTT.finish.replace(/ \d{4}$/, "")} holds` },
    { id: "cost", label: "Cost", tone: h.cost, word: h.cost === "green" ? "On track" : "Watch", value: `${VILLA_COST.forecastMargin.toFixed(1)}% margin`, sub: `plan ${VILLA_COST.plannedMargin.toFixed(1)}%` },
    { id: "cash", label: "Cash", tone: h.cash, word: h.cash === "green" ? "On track" : "Watch", value: inr(VILLA_BILLING.due.total), sub: `due ${VILLA_BILLING.due.dueOn}` },
  ];
  return (
    <Card title="Health" action={<span className={c.cardNote}>From the plan, the budget and the bills</span>} id="health" style={{ ...rise(p, 0.16), ...ringFor(cue, "health") }}>
      <ul className={c.health}>
        {rows.map((r) => (
          <li key={r.id} style={{ ["--tone-bg" as string]: TONES[r.tone].bg, ["--tone-ink" as string]: TONES[r.tone].ink }}>
            <span className={c.hLabel}>
              <i style={{ background: TONES[r.tone].dot }} aria-hidden />
              {r.label}
              <span className={kitStyles.srOnly}>, {r.word}</span>
            </span>
            <b className={c.hValue}>{r.value}</b>
            <span className={c.hSub}>{r.sub}</span>
          </li>
        ))}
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

function LookAheadCard({ p, on, cue }: { p: number; on?: (a: ScheduleAction) => void; cue?: ScreenProps["cue"] }) {
  const icon = [HardHat, Zap, ShieldCheck];
  return (
    <Card
      title="Next 2 weeks"
      action={
        <Btn kind="primary" small icon={Send} onClick={on ? () => on({ type: "send" }) : undefined} id="sendBtn" style={ringFor(cue, "sendBtn")}>
          Send to site
        </Btn>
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
              <b>{l.what}</b>
              <span>{l.needs}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ———————————————— Schedule: the page ———————————————— */

export function SchedulePage({ p = 1, s = SCHEDULE_DEFAULT, on, cue }: ScreenProps<ScheduleState, ScheduleAction>) {
  const dragK = cue?.k?.drag;
  const shift = dragK !== undefined ? STEP * clamp01(dragK) : s.shift;
  const rows = ganttRows(shift, s.critical);
  const idx = new Map(rows.map((r, i) => [r.id, i]));
  const H = chartH(rows.length);
  const late = span(p, 0.6, 0.95);
  const stage = s.stage !== null ? STAGES.find((x) => x.n === s.stage) : undefined;
  const stageRow = stage ? idx.get(STAGE_ROW[stage.n]) : undefined;
  const ri = idx.get(DRAG_ROW);
  const moved = Math.round(shift);
  const noteOn = shift > 0 && (dragK === undefined || dragK >= 1);
  const floatLeft = GANTT.float - moved;
  const live = !!on;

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
      <TopBar kicker={`${P101.id} · ${P101.place} · ${P101.done}% done · PM ${P101.pm}`} title={P101.name} user={DEEPA.name} actions={controls} search={null} newLabel={null} />
      <Page className={c.sched}>
        <Card className={c.ganttCard} id="gantt" style={{ ...rise(p, 0), ...ringFor(cue, "gantt") }}>
          <div className={c.gHead}>
            <div className={c.gTitle}>
              <h3>Schedule</h3>
              <span>
                {P101.startLabel} to {P101.endLabel}
              </span>
              <Chip tone="green">
                Finish holds: {days(floatLeft)} of float
              </Chip>
            </div>
            <Legend
              items={[
                { label: "Critical path", color: TONES.red.solid },
                { label: "Baseline", color: "#8D99AE", kind: "line" },
                { label: "Paid", color: STAGE_FILL.paid.fill, kind: "diamond" },
                { label: "Billed", color: STAGE_FILL.due.fill, kind: "diamond" },
                { label: "Planned bill", color: "#B9BEC8", kind: "diamond" },
              ]}
            />
          </div>

          <div className={c.chart} data-chart="" data-box="chart" style={{ width: u(G.w), height: u(H), ...ringFor(cue, "chart") }}>
            <Gantt
              rows={rows}
              days={GANTT.days}
              today={GANTT.today}
              w={G.w}
              rowH={G.rowH}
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
            <svg className={c.overlay} viewBox={`0 0 ${G.w} ${H}`} aria-hidden focusable={false} style={{ opacity: late }}>
              <text x={0} y={G.headH - 12} fontSize="10.5" fill="#5B6270">
                Task
              </text>
              {s.baseline &&
                rows.map((r, i) => {
                  const L = VILLA_GANTT.find((v) => v.id === r.id);
                  if (!L) return null;
                  const b0 = L.baseStart ?? L.start;
                  const b1 = L.baseEnd ?? L.end;
                  return <rect key={`b${r.id}`} x={gx(b0)} y={gy(i) + BAR_H / 2 + 1.5} width={(b1 - b0) * DAY_W} height={3.2} rx={1.6} fill="#8D99AE" opacity={0.8} />;
                })}
              {shift > 0 &&
                rows.map((r, i) => {
                  if (!MOVES_WITH.includes(r.id)) return null;
                  const L = VILLA_GANTT.find((v) => v.id === r.id);
                  if (!L) return null;
                  return <rect key={`g${r.id}`} x={gx(L.start)} y={gy(i) - BAR_H / 2} width={(L.end - L.start) * DAY_W} height={BAR_H} rx={4} fill="none" stroke={TONES.blue.solid} strokeWidth="1.1" strokeDasharray="3 2.5" opacity="0.75" />;
                })}
              {rows.map((r, i) => {
                const pr = r.progress ?? 0;
                if (pr <= 0 || pr >= 1) return null;
                const xs = gx(r.start);
                const full = (r.end - r.start) * DAY_W;
                const done = full * pr;
                const inDone = done >= 36;
                const tx = inDone ? xs + done - 6 : xs + full + 6;
                return (
                  <text key={`p${r.id}`} x={tx} y={gy(i) + 3.7} textAnchor={inDone ? "end" : "start"} fontSize="10.5" fontWeight="600" fill={inDone ? "#FFFFFF" : "#15181E"}>
                    {Math.round(pr * 100)}%
                  </text>
                );
              })}
            </svg>

            {/* the stage bills on their tasks */}
            {STAGES.map((st) => {
              const rowId = STAGE_ROW[st.n];
              const i = idx.get(rowId);
              if (i === undefined) return null;
              const d = st.day + (MOVES_WITH.includes(rowId) ? shift : 0);
              const x = gx(d + 1) + 2;
              const y = gy(i);
              const f = STAGE_FILL[st.status];
              const chosen = s.stage === st.n;
              const label = `Stage ${st.n}, ${st.name}: ${inr(st.amount)} plus GST, ${st.status === "due" ? `billed, due ${VILLA_BILLING.due.dueOn}` : st.note}`;
              const mark = (
                <svg viewBox="0 0 18 18" aria-hidden focusable={false}>
                  <path d="M9 2.2 15.8 9 9 15.8 2.2 9Z" fill={f.fill} stroke={f.stroke} strokeWidth={st.status === "paid" ? 1.4 : 1.5} strokeLinejoin="round" />
                </svg>
              );
              const style: CSSProperties = { left: u(x - 9), top: u(y - 9), opacity: late, ...ringFor(cue, `pay-${st.n}`) };
              const tag =
                st.status === "due" ? (
                  <span className={cx(c.tag, c.tagDue)} style={{ left: u(x + 11), top: u(y - 9), opacity: late }}>
                    Billed, due {firstWord(VILLA_BILLING.due.dueOn)}
                  </span>
                ) : st.status === "next" ? (
                  <span className={cx(c.tag, c.tagNext)} style={{ left: u(x + 11), top: u(y - 9), opacity: late }}>
                    {VILLA_BILLING.next.planned}, {inr(VILLA_BILLING.next.amount)} + GST
                  </span>
                ) : null;
              return (
                <span key={`s${st.n}`} data-box={`pay-${st.n}`}>
                  {live ? (
                    <button type="button" className={cx(c.dia, chosen && c.diaOn)} style={style} aria-label={label} aria-expanded={chosen} onClick={() => on?.({ type: "stage", n: st.n })}>
                      {mark}
                    </button>
                  ) : (
                    <span className={cx(c.dia, chosen && c.diaOn)} style={style}>
                      {mark}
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
                    aria-label={`${ROOF.label}, ${moved ? `moved ${days(moved)} later` : "on plan"}. Drag, or use the arrow keys, to move it.`}
                    data-box="roof"
                  />
                ) : (
                  <span className={c.handleStill} style={{ left: u(gx(ROOF.start + shift) - 3), top: u(gy(ri) - 10), width: u((ROOF.end - ROOF.start) * DAY_W + 6), height: u(20), ...ringFor(cue, "roof") }} data-box="roof" />
                )}
                {live && !s.dragging && (
                  <span className={c.grip} style={{ left: u(gx(ROOF.end + shift) + 7), top: u(gy(ri) - 9) }} aria-hidden>
                    <MoveHorizontal strokeWidth={2} />
                    {shift ? `+${days(moved)}` : "Drag"}
                  </span>
                )}
              </>
            )}

            {/* what the move did */}
            {noteOn && ROOF && (
              <div className={c.note} style={{ left: u(G.labelW + 8), top: u(H - 92), opacity: dragK !== undefined ? span(dragK, 0.9, 1) : 1, ...ringFor(cue, "note") }} data-box="note" role="status">
                <span className={c.noteIcon} aria-hidden>
                  <CalendarClock strokeWidth={2} />
                </span>
                <div className={c.noteText}>
                  <b>
                    {ROOF.label} ({ROOF.note?.split(" ")[0]}) and {PAINTING?.label.toLowerCase()}: {days(moved)} later
                  </b>
                  <span>{moved === STEP ? VILLA_SCHEDULE.dragNote : `Handover still ${GANTT.finish}: ${days(floatLeft)} of float left`}</span>
                </div>
                <div className={c.noteActs}>
                  {s.saved ? (
                    <Chip tone="green" icon={CircleCheck}>
                      Saved
                    </Chip>
                  ) : (
                    <>
                      <Btn kind="ghost" small icon={Undo2} onClick={on ? () => on({ type: "move", days: 0 }) : undefined}>
                        Undo
                      </Btn>
                      <Btn kind="primary" small icon={Save} onClick={on ? () => on({ type: "save" }) : undefined}>
                        Save plan
                      </Btn>
                    </>
                  )}
                </div>
              </div>
            )}

            {stage && stageRow !== undefined && (
              <StagePop st={stage} x={gx(stage.day + (MOVES_WITH.includes(STAGE_ROW[stage.n]) ? shift : 0) + 1) + 2} y={gy(stageRow)} h={H} on={on} cue={cue} />
            )}

            {s.critical && (
              <p className={c.critNote} style={{ top: u(H + 10) }}>
                <Info aria-hidden strokeWidth={2} />
                {rows.length} of {VILLA_GANTT.length} tasks are on the critical path. A day lost on any of them moves the handover.
              </p>
            )}
          </div>
        </Card>

        <div className={c.bottom}>
          <HealthCard p={p} cue={cue} />
          <DelayCard p={p} cue={cue} />
          <LookAheadCard p={p} on={on} cue={cue} />
        </div>

        <Toast show={!!s.toast}>
          <CircleCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 5. Team boards ═══════════════════════════════ */

type Col = { id: string; label: string; tone: Tone; cards: readonly string[] };
type OtherBoard = "finishing" | "procurement" | "design";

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
/** The cards with a share of work done, from today's site report (the card to the report line) */
const WORK_OF: Readonly<Record<string, number>> = { "C-36": 0, "C-38": 2, "C-37": 3 };
const LINKED_FROM: Readonly<Record<string, string>> = Object.fromEntries(Object.values(CARDS).flatMap((k) => (k.linkedTo ? [[k.linkedTo, k.id] as const] : [])));
const TILE_FOLLOW = FOLLOW_UPS.find((f) => f.who === FAISAL.name);
/** The page body's board area, for pointer drags (design px) */
const BOARD_W = 1040;
const MAX_SHOWN = 5;

export type BoardMove = { id: string; board: BoardId; col: string };
export type BoardsState = {
  tab: BoardId;
  /** cards moved in this visit, in order (the last move of a card is where it sits) */
  moves: readonly BoardMove[];
  /** done cards whose "Show to client" switch was flipped in this visit */
  flipped: readonly string[];
  /** the card being dragged, the column under the pointer and the card's offset (design px) */
  lift: string | null;
  over: string | null;
  dx: number;
  dy: number;
  /** the amber box after a move the plan does not allow */
  note: string | null;
  toast: string | null;
  /** the card that just arrived (tinted until the next action) */
  fresh: string | null;
};
export type BoardsAction =
  | { type: "tab"; tab: BoardId }
  | { type: "lift"; id: string }
  | { type: "over"; col: string | null; dx: number; dy: number }
  | { type: "drop" }
  | { type: "cancel" }
  | { type: "move"; id: string; col: string }
  | { type: "handoff"; id: string }
  | { type: "client"; id: string }
  | { type: "dismiss" };

export const BOARDS_DEFAULT: BoardsState = { tab: "civil", moves: [], flipped: [], lift: null, over: null, dx: 0, dy: 0, note: null, toast: null, fresh: null };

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

function moveCard(s: BoardsState, id: string, col: string): BoardsState {
  const at = placeOf(s, id);
  const base = { ...s, lift: null, over: null, dx: 0, dy: 0 };
  if (!at || at.col === col || !COLS[at.board].some((x) => x.id === col)) return base;
  const card = CARDS[id];
  // a linked card waits in To do until the card it hangs on is done
  if (card?.linkedTo && col !== "todo") return { ...base, note: HANDOFF.blockedNote, toast: null, fresh: null };
  return { ...base, moves: [...s.moves, { id, board: at.board, col }], note: null, toast: null, fresh: id };
}

export function boardsReduce(s: BoardsState, a: BoardsAction): BoardsState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab, lift: null, over: null, dx: 0, dy: 0, note: null, toast: null, fresh: null };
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
    case "handoff": {
      const at = placeOf(s, a.id);
      const to = at ? nextTeam(at.board) : null;
      if (!at || !to) return s;
      const photos = CARDS[a.id]?.photos;
      const toast = a.id === HANDOFF.card ? HANDOFF.toast : `${AJMAL.name} told${photos ? `, with ${photos} photos` : ""}`;
      return { ...s, moves: [...s.moves, { id: a.id, board: to, col: HANDOFF.to }], tab: to, lift: null, over: null, note: null, toast, fresh: a.id };
    }
    case "client":
      return { ...s, flipped: s.flipped.includes(a.id) ? s.flipped.filter((x) => x !== a.id) : [...s.flipped, a.id], note: null, toast: null };
    case "dismiss":
      return { ...s, note: null, toast: null };
  }
}

/** Camera targets on the 1280 x 760 canvas (the Civil board; checked against the DOM on /dev/cx-projects) */
export const BOARDS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  views: { x: 600, y: 27, w: 294, h: 34 },
  tabs: { x: 224, y: 92, w: 520, h: 34 },
  "tab-civil": { x: 224, y: 92, w: 78, h: 34 },
  "tab-mep": { x: 322, y: 92, w: 72, h: 34 },
  board: { x: 224, y: 138, w: 1040, h: 610 },
  "col-todo": { x: 224, y: 138, w: 200, h: 610 },
  "col-doing": { x: 434, y: 138, w: 200, h: 610 },
  "col-inspect": { x: 644, y: 138, w: 200, h: 610 },
  "col-ready": { x: 854, y: 138, w: 200, h: 610 },
  "col-done": { x: 1064, y: 138, w: 200, h: 610 },
  /** C-35, the hand-off card, and its "Ready for MEP" button */
  handoff: { x: 864, y: 182, w: 180, h: 236 },
  readyBtn: { x: 876, y: 374, w: 156, h: 28 },
  /** C-41, the linked plaster card */
  linked: { x: 234, y: 182, w: 180, h: 148 },
  /** C-32's "Show to client" switch */
  client: { x: 1074, y: 182, w: 180, h: 132 },
  /** on MEP after the hand-off: the Conduits column and the card that arrived */
  "col-conduits": { x: 224, y: 138, w: 200, h: 610 },
  arrived: { x: 234, y: 182, w: 180, h: 236 },
  toast: { x: 536, y: 680, w: 416, h: 46 },
};

/* ———————————————— Boards: pieces ———————————————— */

/** A drawn site photo: block walls (three views), stamped */
function WallPhoto({ v }: { v: number }) {
  const opening = v === 1 ? { x: 30, y: 15, w: 16, h: 13 } : v === 2 ? { x: 12, y: 13, w: 13, h: 27 } : null;
  const blocks: ReactNode[] = [];
  for (let r = 0; r < 8; r++) {
    const y = 4 + r * 5;
    const off = r % 2 ? -6 : 0;
    for (let k = 0; k < 6; k++) {
      const x = off + k * 12;
      blocks.push(<rect key={`${r}-${k}`} x={x + 0.5} y={y + 0.5} width={11} height={4} rx={0.6} fill={(r + k + v) % 3 ? "#C9C4BA" : "#BDB7AC"} />);
    }
  }
  return (
    <svg viewBox="0 0 60 44" className={c.photo} aria-hidden focusable={false}>
      <rect width="60" height="44" fill="#9C978D" />
      {blocks}
      {opening && <rect x={opening.x} y={opening.y} width={opening.w} height={opening.h} fill="#5E6B7E" />}
      {v === 0 && <rect x="0" y="40" width="60" height="4" fill="#8A8479" />}
      <rect x="0" y="0" width="60" height="3.5" fill="#7E8A99" opacity="0.6" />
    </svg>
  );
}

function Photos() {
  return (
    <div className={c.photos}>
      {HANDOFF_PHOTOS.photos.map((ph, i) => (
        <figure key={ph.id} title={`${ph.what}, ${ph.at}, ${HANDOFF_PHOTOS.gps}, ${HANDOFF_PHOTOS.stamp}`}>
          <WallPhoto v={i} />
          <figcaption>{ph.at.replace(/ am$| pm$/, "")}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Who({ initials, code }: { initials?: string; code: string }) {
  const person = initials ? BY_INITIALS[initials] : undefined;
  return (
    <span className={c.who}>
      {person && <Avatar name={person.name} size={20} />}
      <span>{code}</span>
    </span>
  );
}

function CardView({ id, board, col, s, on, cue }: { id: string; board: BoardId; col: string; s: BoardsState; on?: (a: BoardsAction) => void; cue?: ScreenProps["cue"] }) {
  const k = CARDS[id];
  const home = HOME[id];
  const arrived = home.board !== board;
  const done = col === "done";
  const ready = col === "ready" && !!nextTeam(board);
  const link = k.linkedTo ? CARDS[k.linkedTo] : undefined;
  const waitedOnBy = LINKED_FROM[id];
  const work = WORK_OF[id] !== undefined ? SITE_REPORT.work[WORK_OF[id]] : undefined;
  const show = done && clientOn(s, id);
  const approved = show && !!k.showToClient && !s.flipped.includes(id);

  let chip: ReactNode = null;
  if (arrived)
    chip = (
      <Chip tone="green" small icon={ArrowRight}>
        From {BOARDS.find((b) => b.id === home.board)?.label}
      </Chip>
    );
  else if (link)
    chip = (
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
        Repeats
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
        {waitedOnBy} waits
      </Chip>
    );
  else if (k.photos)
    chip = (
      <Chip tone="slate" small icon={Camera}>
        {k.photos} photos
      </Chip>
    );
  else if (k.flag === "amber")
    chip = (
      <Chip tone="amber" small>
        Waiting
      </Chip>
    );

  const sub: ReactNode[] = [];
  if (link) {
    sub.push(<span key="n">{k.note}</span>);
    sub.push(
      <span key="l" className={c.linkLine}>
        <Link2 aria-hidden strokeWidth={2} />
        <span>
          Waits for {link.id}, {link.title.replace(/^FF /, "").replace(/^conduits, /, "conduits ")}
        </span>
      </span>,
    );
  } else if (k.blocked && TILE_FOLLOW) {
    sub.push(
      <span key="f" className={c.linkLine}>
        <CalendarClock aria-hidden strokeWidth={2} />
        <span>
          Follow-up: {TILE_FOLLOW.status.toLowerCase()}, {TILE_FOLLOW.what.toLowerCase()}
        </span>
      </span>,
    );
  } else if (ready || (arrived && k.photos)) {
    sub.push(
      <span key="st" className={c.stamp}>
        {HANDOFF_PHOTOS.photos.length} photos · {HANDOFF_PHOTOS.gps} · {HANDOFF_PHOTOS.stamp}
      </span>,
    );
  } else if (done) {
    if (approved && k.note) sub.push(<span key="ap" className={c.approved}>{k.note}</span>);
    else if (show)
      sub.push(
        <span key="w" className={c.waits}>
          {HANDOFF.showNote}
        </span>,
      );
  } else if (k.note && !work) sub.push(<span key="n">{k.note}</span>);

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
  return (
    <KanbanCard
      code={chip || done || ready ? id : undefined}
      chip={chip ?? (done && k.photos ? <Meta icon={Camera}>{k.photos}</Meta> : undefined)}
      title={k.title}
      sub={sub.length ? <span className={c.sub}>{sub}</span> : undefined}
      thumb={ready || (arrived && k.photos) ? <Photos /> : undefined}
      progress={work?.of ? work.done / work.of : undefined}
      people={foot}
      meta={meta}
      flag={k.blocked ? "red" : link ? "amber" : col === "inspect" ? "orange" : k.flag}
      lift={s.lift === id}
      style={{ gap: u(8), padding: `${u(11)} ${u(12)} ${u(10)}`, ...(s.fresh === id ? { boxShadow: `inset 0 0 0 ${u(1.5)} ${TONES.blue.solid}` } : null) }}
    />
  );
}

/* ———————————————— Boards: the page ———————————————— */

export function BoardsPage({ p = 1, s = BOARDS_DEFAULT, on, cue }: ScreenProps<BoardsState, BoardsAction>) {
  const fly = cue?.k?.fly;
  const cols = COLS[s.tab];
  const counts = Object.fromEntries(BOARDS.map((b) => [b.id, countOn(s, b.id)])) as Record<BoardId, number>;
  const all = Object.values(CARDS);
  const linked = all.filter((k) => k.linkedTo).length;
  const repeats = all.filter((k) => k.recurring).length;
  const blocked = all.filter((k) => k.blocked).length;
  const leads = [JITHIN, AJMAL, STAFF.rejin, STAFF.muneer, STAFF.neethu].map((x) => x.name);
  const total = BOARDS.reduce((n, b) => n + counts[b.id], 0);

  const startDrag = (e: ReactPointerEvent<HTMLElement>, id: string) => {
    if (!on || e.button !== 0) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const board = (e.currentTarget.closest("[data-board]") as HTMLElement | null)?.getBoundingClientRect();
    if (!board) return;
    const scale = board.width / BOARD_W;
    const x0 = e.clientX;
    const y0 = e.clientY;
    const n = cols.length;
    let dragged = false;
    const colAt = (cx0: number) => {
      const i = Math.floor(((cx0 - board.left) / board.width) * 5);
      return i >= 0 && i < n ? cols[i].id : null;
    };
    const move = (ev: PointerEvent) => {
      const dx = (ev.clientX - x0) / scale;
      const dy = (ev.clientY - y0) / scale;
      if (!dragged) {
        if (Math.hypot(dx, dy) < 6) return;
        dragged = true;
        on({ type: "lift", id });
      }
      on({ type: "over", col: colAt(ev.clientX), dx, dy });
    };
    const stop = (dropIt: boolean) => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      if (dragged) on(dropIt ? { type: "drop" } : { type: "cancel" });
    };
    const up = () => stop(true);
    const cancel = () => stop(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  };
  const keyMove = (e: KeyboardEvent, id: string, ci: number) => {
    if (!on) return;
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d || ci + d < 0 || ci + d >= cols.length) return;
    e.preventDefault();
    on({ type: "move", id, col: cols[ci + d].id });
  };

  const views = (
    <Segmented
      label="Board view"
      id="views"
      value={BOARD_VIEWS[0]}
      items={BOARD_VIEWS.map((v) => ({ id: v, label: v }))}
      style={ringFor(cue, "views")}
    />
  );

  // the tour's hand-off: C-35 flies from the Ready column to the MEP tab
  const flyBox = fly !== undefined && fly > 0 && fly < 1 ? (() => {
    const a = BOARDS_BOXES.handoff;
    const b = BOARDS_BOXES["tab-mep"];
    const t = 1 - Math.pow(1 - fly, 3);
    const w = a.w + (b.w + 40 - a.w) * t;
    const h = a.h + (40 - a.h) * t;
    return { x: a.x + (b.x - 20 - a.x) * t - 224, y: a.y + (b.y - 4 - a.y) * t - 84, w, h, o: fly > 0.85 ? (1 - fly) / 0.15 : 1 };
  })() : null;

  return (
    <>
      <TopBar kicker={`${P101.id} · ${P101.name} · ${BOARD_TOTAL} cards on ${BOARDS.length} team boards`} title="Team boards" user={JITHIN.name} actions={views} search="Search cards" newLabel={null} />
      <Page className={c.boards}>
        <div className={c.toolbar}>
          <Tabs
            label="Team boards"
            id="tabs"
            value={s.tab}
            items={BOARDS.map((b) => ({ id: b.id, label: b.label, count: counts[b.id] }))}
            onChange={on ? (tab) => on({ type: "tab", tab }) : undefined}
            style={ringFor(cue, "tabs")}
          />
          <div className={c.toolRight}>
            <Meta icon={Link2}>{linked} linked</Meta>
            <Meta icon={Repeat}>{repeats} repeats</Meta>
            <Meta icon={Ban}>{blocked} blocked</Meta>
            <span className={c.sep} aria-hidden />
            <AvatarStack names={leads} size={24} max={5} />
            <span className={kitStyles.srOnly}>{total} cards in all</span>
          </div>
        </div>

        <div className={c.board} data-board="" data-box="board" style={ringFor(cue, "board")}>
          {cols.map((col, ci) => {
            const ids = cardsIn(s, s.tab, col.id);
            const shown = ids.slice(0, MAX_SHOWN);
            const more = ids.length - shown.length;
            const home = s.lift ? placeOf(s, s.lift) : undefined;
            const drop = !!s.lift && s.over === col.id && home?.col !== col.id;
            return (
              <KanbanColumn
                key={col.id}
                title={col.label}
                count={ids.length}
                tone={col.tone}
                total={col.id === "ready" && nextTeam(s.tab) ? <span className={c.colHint}>Hand-off</span> : undefined}
                drop={drop}
                className={c.col}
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
                  const label = `${id}, ${CARDS[id].title}. ${on ? "Drag, or use the arrow keys, to move it to another column." : ""}`;
                  return on ? (
                    <div
                      key={id}
                      className={cx(c.cw, lifted && c.cwLift, s.fresh === id && c.cwFresh)}
                      style={style}
                      data-box={boxId}
                      tabIndex={0}
                      role="button"
                      aria-label={label}
                      onPointerDown={(e) => startDrag(e, id)}
                      onKeyDown={(e) => keyMove(e, id, ci)}
                    >
                      <CardView id={id} board={s.tab} col={col.id} s={s} on={on} cue={cue} />
                    </div>
                  ) : (
                    <div key={id} className={cx(c.cw, s.fresh === id && c.cwFresh)} style={style} data-box={boxId}>
                      <CardView id={id} board={s.tab} col={col.id} s={s} cue={cue} />
                    </div>
                  );
                })}
                {more > 0 && <p className={c.more}>{more} more</p>}
                {ids.length === 0 && <p className={c.empty}>{col.id === "commissioning" ? "Move a card here when its second fix is done." : "Move a card here when it is done."}</p>}
              </KanbanColumn>
            );
          })}
        </div>

        {flyBox && (
          <div className={c.fly} style={{ left: u(flyBox.x), top: u(flyBox.y), width: u(flyBox.w), height: u(flyBox.h), opacity: flyBox.o }} aria-hidden>
            <ArrowRight strokeWidth={2} />
            <span>{CARDS[HANDOFF.card].title}</span>
          </div>
        )}

        {s.note && (
          <div className={c.blockNote} role="alert" data-box="blockNote" style={ringFor(cue, "blockNote")}>
            <span className={c.blockIcon} aria-hidden>
              <Link2 strokeWidth={2} />
            </span>
            <div>
              <b>{s.note}</b>
              {(() => {
                const k = Object.values(CARDS).find((x) => x.linkedTo);
                const t = k?.linkedTo ? CARDS[k.linkedTo] : undefined;
                return k && t ? (
                  <span>
                    {k.id} starts after {t.id}, {t.title} ({BOARDS.find((b) => b.id === HOME[t.id].board)?.label}, due {t.due})
                  </span>
                ) : null;
              })()}
            </div>
            <IconBtn icon={X} label="Close" kind="ghost" onClick={on ? () => on({ type: "dismiss" }) : undefined} style={{ width: u(26), height: u(26) }} />
          </div>
        )}

        <Toast show={!!s.toast && !s.note}>
          <BadgeCheck aria-hidden strokeWidth={2} />
          {s.toast}
          {s.toast && s.fresh === HANDOFF.card && <span className={c.toastRule}>{HANDOFF.rule}</span>}
        </Toast>
      </Page>
    </>
  );
}

/** A sample check the tour can use: the counts after the hand-off equal data.ts's (Civil 13, MEP 12) */
export const boardCounts = (s: BoardsState) => Object.fromEntries(BOARDS.map((b) => [b.id, countOn(s, b.id)])) as Record<BoardId, number>;
