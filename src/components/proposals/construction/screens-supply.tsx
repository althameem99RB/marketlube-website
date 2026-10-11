/**
 * Lintora's supply screens (docs/research/construction-2026-10-11/screens.md §3.8 and §3.9): Procurement and stock
 * (screen 8, the purchase officer's laptop) and Subcontractors (screen 9, the QS's laptop). Each exports its page,
 * its state, its actions, its default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760
 * canvas; the page body is the kit's BODY, x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. Tour moves: procurement's `amber` (0 to 1) tints the cement
 * row of the material check; subcontractors' `stack` (0 to 1) brings RA-05's deductions in one by one while the net
 * counts down to its figure.
 */
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Camera,
  CircleCheck,
  CircleDashed,
  Clock,
  FileText,
  MapPin,
  Minus,
  PackageCheck,
  PenLine,
  Plus,
  Receipt,
  Send,
  Star,
  StickyNote,
  TrendingUp,
  TriangleAlert,
  X,
} from "lucide-react";
import {
  CEMENT_TREND,
  CLOSED_WORK_ORDERS,
  GRNS,
  MATERIAL_CHECK,
  MR_0418,
  P101_STORE,
  PO_1187,
  POS,
  PREVIEWS,
  PROJECTS,
  QUOTES,
  QUOTE_PICK,
  RA05,
  RA05_EDIT,
  RETURNABLES,
  RULES,
  STAFF,
  SUBCONTRACTORS,
  TAX,
  TODAY,
  WORKERS,
  WORK_ORDERS,
  rasheedBill,
  sum,
  type DeductionId,
  type Quote,
  type Sub,
} from "./data";
import { Avatar } from "./art";
import { countUp, easeOutCubic, indian, inr, span, western } from "./format";
import {
  Btn,
  Card,
  Cell,
  Chip,
  Check,
  IconBtn,
  Page,
  Progress,
  Switch,
  TONES,
  Table,
  Tabs,
  Toast,
  TopBar,
  WhatsAppBubble,
  WhatsAppThread,
  cueK,
  cx,
  kitStyles,
  ringFor,
  rise,
  toneClass,
  type Box,
  type Column,
  type ScreenProps,
  type Tone,
} from "./kit";
import x from "./supply.module.css";

/* ———————————————— shared ———————————————— */

const YEAR = TODAY.iso.slice(0, 4);
const MUNEER = STAFF.muneer;
const SREEJA = STAFF.sreeja;
const ANIL = STAFF.anil;
const FASIL = STAFF.fasil;
const kicker = (who: string) => `${TODAY.short} ${YEAR} · ${TODAY.time} · ${who}`;

/** A figure with its currency: ₹ in the number, AED as a small prefix */
function Money({ n, cur }: { n: number; cur: "INR" | "AED" }) {
  return cur === "AED" ? (
    <span>
      <span className={x.cur}>AED</span>
      {western(n)}
    </span>
  ) : (
    <span>{inr(n)}</span>
  );
}
const moneyText = (n: number, cur: "INR" | "AED") => (cur === "AED" ? `AED ${western(n)}` : inr(n));

/** A quantity in its unit: bags and metres whole with Indian grouping, tonnes and cubic metres to one decimal */
const qty = (n: number, unit: string) => (unit === "bags" || unit === "m" || unit === "boxes" || unit === "m²" ? `${indian(n)} ${unit}` : `${n.toFixed(1)} ${unit}`);

/** A tone panel: an icon, a title and a line, and an optional action */
function Panel({ tone, icon: I, title, children, action, id, style, className }: { tone: Tone; icon: typeof Star; title: ReactNode; children?: ReactNode; action?: ReactNode; id?: string; style?: CSSProperties; className?: string }) {
  return (
    <div className={cx(x.panel, toneClass(tone), className)} data-box={id} style={style}>
      <span className={x.panelIcon} aria-hidden>
        <I strokeWidth={2} />
      </span>
      <span className={x.panelText}>
        <b>{title}</b>
        {children && <span>{children}</span>}
      </span>
      {action}
    </div>
  );
}

type StepState = "done" | "wait" | "todo";
const STEP_TONE: Record<StepState, Tone> = { done: "green", wait: "amber", todo: "slate" };
function Step({ state, title, sub }: { state: StepState; title: ReactNode; sub?: ReactNode }) {
  const I = state === "done" ? CircleCheck : state === "wait" ? Clock : CircleDashed;
  return (
    <li className={cx(x.step, toneClass(STEP_TONE[state]))}>
      <span className={x.stepDot}>
        <I aria-hidden strokeWidth={2.2} />
        <span className={kitStyles.srOnly}>{state === "done" ? "Done" : state === "wait" ? "Waiting" : "Next"}</span>
      </span>
      <span className={x.stepText}>
        <b>{title}</b>
        {sub && <span>{sub}</span>}
      </span>
    </li>
  );
}

const ruleOf = (id: string) => RULES.find((r) => r.id === id);

/* ═══════════════════════════════ 8. Procurement and stock ═══════════════════════════════ */

export type ProcTab = "requests" | "compare" | "pos" | "grn" | "stock" | "check";
export type QuoteId = Quote["id"];
export type ProcurementState = {
  tab: ProcTab;
  /** the supplier picked on the comparison (C is the purchase officer's pick, with its reason) */
  pick: QuoteId;
  /** a note was added for picking another supplier */
  note: boolean;
  /** the PO went out on WhatsApp (in the sample, Anil K.'s approval comes at once) */
  sent: boolean;
  /** the cement row's weekly trend is open (material check tab) */
  trend: boolean;
  toast: string | null;
};
export type ProcurementAction =
  | { type: "tab"; tab: ProcTab }
  | { type: "pick"; id: QuoteId }
  | { type: "note" }
  | { type: "send" }
  | { type: "trend"; open?: boolean };

export const PROCUREMENT_DEFAULT: ProcurementState = { tab: "compare", pick: QUOTE_PICK.id, note: false, sent: false, trend: false, toast: null };

const quoteOf = (id: QuoteId) => QUOTES.find((q) => q.id === id) ?? QUOTES[QUOTES.length - 1];
/** The PO's value for a supplier: the request's tonnes at its landed rate (PO-2026-1187 for the pick) */
const poAmount = (q: Quote) => (q.supplier === PO_1187.supplier ? PO_1187.amount : Math.round(q.landed * MR_0418.total));
const nameOf = (q: Quote) => q.supplier.split(", ")[0];
const placeOf = (q: Quote) => q.supplier.split(", ")[1] ?? "";
/** The note the purchase officer adds when he changes the pick */
const ALT_NOTE: Record<QuoteId, string> = {
  A: `Same landed rate as ${nameOf(quoteOf("C"))}. We want to keep a second steel supplier in use.`,
  B: `Lowest landed rate: ${inr(QUOTE_PICK.bSaves)} less on ${MR_0418.total} t.`,
  C: QUOTE_PICK.reason,
};
const needsNote = (s: ProcurementState) => s.pick !== QUOTE_PICK.id && !s.note;

export function procurementReduce(s: ProcurementState, a: ProcurementAction): ProcurementState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab, toast: null };
    case "pick":
      if (s.sent || a.id === s.pick) return s;
      return { ...s, pick: a.id, note: false, toast: null };
    case "note":
      return s.pick === QUOTE_PICK.id || s.note ? s : { ...s, note: true };
    case "send": {
      if (s.sent || needsNote(s)) return s;
      return { ...s, sent: true, toast: `${PO_1187.id} sent to ${quoteOf(s.pick).supplier} on WhatsApp (AR-32)` };
    }
    case "trend": {
      const open = a.open ?? !s.trend;
      return open === s.trend && s.tab === "check" ? s : { ...s, tab: "check", trend: open, toast: null };
    }
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-supply) */
export const PROCUREMENT_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 92, w: 1040, h: 34 },
  request: { x: 224, y: 138, w: 688, h: 116 },
  compare: { x: 224, y: 266, w: 688, h: 482 },
  "q-A": { x: 372, y: 330, w: 170, h: 290 },
  "q-B": { x: 552, y: 330, w: 170, h: 290 },
  "q-C": { x: 732, y: 330, w: 170, h: 290 },
  reason: { x: 242, y: 632, w: 652, h: 98 },
  po: { x: 928, y: 138, w: 336, h: 328 },
  sendBtn: { x: 1085, y: 414, w: 162, h: 36 },
  check: { x: 928, y: 478, w: 336, h: 270 },
  "chk-cement": { x: 936, y: 540, w: 320, h: 82 },
};

/* ———————————————— procurement: the comparison ———————————————— */

const minLanded = Math.min(...QUOTES.map((q) => q.landed));
const maxCredit = Math.max(...QUOTES.map((q) => q.credit));
const minDays = Math.min(...QUOTES.map((q) => q.days));
const maxRating = Math.max(...QUOTES.map((q) => q.rating));

type CmpRow = { key: string; label: string; h: number; cell: (q: Quote) => ReactNode; best?: (q: Quote) => boolean };
const CMP_ROWS: readonly CmpRow[] = [
  { key: "landed", label: "Landed rate, a tonne", h: 46, cell: (q) => <span className={x.qBig}>{inr(q.landed)}</span>, best: (q) => q.landed === minLanded },
  { key: "rate", label: "Rate and freight", h: 30, cell: (q) => (q.freight ? `${inr(q.rate)} + ${inr(q.freight)}` : `${inr(q.rate)}, freight in` ) },
  { key: "total", label: `For ${MR_0418.total} t`, h: 30, cell: (q) => inr(poAmount(q)) },
  { key: "credit", label: "Credit", h: 30, cell: (q) => `${q.credit} days`, best: (q) => q.credit === maxCredit },
  { key: "days", label: "Delivers in", h: 30, cell: (q) => `${q.days} days`, best: (q) => q.days === minDays },
  {
    key: "rating",
    label: "Rating",
    h: 30,
    cell: (q) => (
      <>
        <Star className={x.star} aria-hidden strokeWidth={1.6} />
        {q.rating.toFixed(1)} of 5
      </>
    ),
    best: (q) => q.rating === maxRating,
  },
];
const HEAD_H = 52;
const PICK_H = 46;

function RequestStrip({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const used = MR_0418.total / MR_0418.boqLeft;
  return (
    <section className={cx(kitStyles.card, x.req)} data-box="request" style={{ ...rise(p, 0.02), ...ringFor(cue, "request") }}>
      <div className={x.reqLeft}>
        <span className={x.reqKicker}>
          <b>{MR_0418.id}</b>
          {MR_0418.project} · {PROJECTS["P-102"].place}
          <span>·</span>
          <Avatar name={FASIL.name} size={18} />
          {FASIL.name}, {MR_0418.date}
        </span>
        <h3 className={x.reqTitle}>
          TMT steel Fe 500D, {MR_0418.total} t for the {MR_0418.forWhat}
        </h3>
        <div className={x.sizes}>
          {MR_0418.lines.map((l) => (
            <span key={l.item} className={x.size}>
              {l.item.split(", ")[1]} <b>{l.t.toFixed(1)} t</b>
            </span>
          ))}
          <Chip tone="amber">Needed by {MR_0418.needBy}</Chip>
        </div>
      </div>
      <div className={x.reqRight}>
        <div className={x.boqTop}>
          <span>BOQ steel left</span>
          <b>{MR_0418.boqLeft} t</b>
        </div>
        <span className={x.boqBar} role="img" aria-label={`This request uses ${MR_0418.total} of the ${MR_0418.boqLeft} t left in the BOQ`}>
          <i style={{ width: `${(used * 100 * easeOutCubic(span(p, 0.1, 0.8))).toFixed(1)}%` }} />
        </span>
        <div className={x.boqFoot}>
          <span>This request {MR_0418.total} t</span>
          <Chip tone="green">Within budget</Chip>
        </div>
      </div>
    </section>
  );
}

function Reason({ s, on, cue }: { s: ProcurementState; on?: (a: ProcurementAction) => void; cue?: ScreenProps["cue"] }) {
  const q = quoteOf(s.pick);
  const style = ringFor(cue, "reason");
  if (s.pick === QUOTE_PICK.id)
    return (
      <Panel className={x.reason} tone="blue" icon={BadgeCheck} title={`Why ${nameOf(q)}`} id="reason" style={style}>
        {QUOTE_PICK.reason}
      </Panel>
    );
  if (!s.note)
    return (
      <Panel
        className={x.reason}
        tone="amber"
        icon={PenLine}
        title={`You picked ${nameOf(q)}, not ${nameOf(quoteOf(QUOTE_PICK.id))}`}
        id="reason"
        style={style}
        action={
          <Btn kind="dark" small icon={StickyNote} onClick={on ? () => on({ type: "note" }) : undefined}>
            Add a note
          </Btn>
        }
      >
        Add a note for {ANIL.name} to say why. The PO waits until you do.
      </Panel>
    );
  return (
    <Panel className={x.reason} tone="green" icon={StickyNote} title={`Your note for ${ANIL.name}`} id="reason" style={style}>
      {ALT_NOTE[s.pick]}
    </Panel>
  );
}

function CompareCard({ s, on, p, cue }: { s: ProcurementState; on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  return (
    <Card
      className={x.cmp}
      title="Supplier comparison"
      sub={`${QUOTES.length} quotes for ${MR_0418.id}, a tonne before GST`}
      action={
        <span className={x.legendBest}>
          <CircleCheck aria-hidden strokeWidth={2.2} />
          Best in the row
        </span>
      }
      id="compare"
      style={{ ...rise(p, 0.06), ...ringFor(cue, "compare") }}
    >
      <div className={x.cmpGrid}>
        <div className={x.qLabels} aria-hidden>
          <span className={cx(x.qCell, x.qHead)} style={{ height: `calc(var(--cku) * ${HEAD_H})` }} />
          {CMP_ROWS.map((r) => (
            <span key={r.key} className={x.qCell} style={{ height: `calc(var(--cku) * ${r.h})` }}>
              {r.label}
            </span>
          ))}
        </div>
        {QUOTES.map((q) => {
          const picked = q.id === s.pick;
          return (
            <div key={q.id} className={cx(x.qCol, picked && x.qOn)} data-box={`q-${q.id}`} style={ringFor(cue, `q-${q.id}`)} aria-label={`${q.supplier}${picked ? ", picked" : ""}`} role="group">
              <span className={cx(x.qCell, x.qHead)} style={{ height: `calc(var(--cku) * ${HEAD_H})` }}>
                <span className={x.qLetter} aria-hidden>
                  {q.id}
                </span>
                <span className={x.qName}>
                  <b>{nameOf(q)}</b>
                  <span>{placeOf(q)}</span>
                </span>
              </span>
              {CMP_ROWS.map((r) => {
                const best = r.best?.(q);
                return (
                  <span key={r.key} className={cx(x.qCell, best && x.qBest)} style={{ height: `calc(var(--cku) * ${r.h})` }}>
                    {r.cell(q)}
                    {best && <CircleCheck aria-label="Best in the row" strokeWidth={2.2} />}
                  </span>
                );
              })}
              <span className={cx(x.qCell, x.qPick)} style={{ height: `calc(var(--cku) * ${PICK_H})` }}>
                {picked ? (
                  <Btn kind="primary" small icon={CircleCheck}>
                    Picked
                  </Btn>
                ) : (
                  <Btn kind="ghost" small onClick={on && !s.sent ? () => on({ type: "pick", id: q.id }) : undefined} label={`Pick ${q.supplier}`}>
                    Pick {nameOf(q)}
                  </Btn>
                )}
              </span>
            </div>
          );
        })}
      </div>
      <Reason s={s} on={on} cue={cue} />
    </Card>
  );
}

/* ———————————————— procurement: the side ———————————————— */

const LIMIT_NOTE = PO_1187.note.replace(/^Plus GST\.\s*/, "").replace(/\.$/, "");

function PoCard({ s, on, p, cue }: { s: ProcurementState; on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const q = quoteOf(s.pick);
  const blocked = needsNote(s);
  const send = on && !blocked && !s.sent ? () => on({ type: "send" }) : undefined;
  return (
    <Card
      className={x.po}
      title={PO_1187.id}
      sub={`${PO_1187.project} · from ${MR_0418.id} · ${q.supplier}`}
      action={<Chip tone={s.sent ? "green" : "amber"}>{s.sent ? "Sent" : "Waiting"}</Chip>}
      id="po"
      style={{ ...rise(p, 0.1), ...ringFor(cue, "po") }}
    >
      <div className={x.poFig}>
        {inr(countUp(poAmount(q), p))}
        <span>plus GST</span>
      </div>
      <p className={x.poLine}>
        {MR_0418.total} t × {inr(q.landed)} a tonne, landed
      </p>
      <ol className={x.steps}>
        <Step state="done" title={`Raised by ${MUNEER.name}`} sub={`From ${FASIL.name}'s request, ${MR_0418.date}`} />
        <Step state={s.sent ? "done" : "wait"} title={s.sent ? `Approved by ${ANIL.name}` : PO_1187.status} sub={`${LIMIT_NOTE}${s.sent ? " (sample: at once)" : ""}`} />
        <Step state={s.sent ? "done" : "todo"} title={s.sent ? `Sent to ${nameOf(q)} on WhatsApp` : "Send to the supplier on WhatsApp"} sub={s.sent ? `${TODAY.time} · rule AR-32 · PDF attached` : "Rule AR-32 sends it once approved"} />
      </ol>
      <div className={x.poFoot}>
        <span className={x.hint}>{blocked ? "Add a note first" : s.sent ? `Delivery reminder the day before (AR-33)` : `${ANIL.name} gets it on his phone`}</span>
        <Btn kind="primary" icon={s.sent ? CircleCheck : Send} onClick={send} id="sendBtn" style={{ ...(blocked ? { opacity: 0.45 } : null), ...ringFor(cue, "sendBtn") }}>
          {s.sent ? "PO sent" : "Send PO on WhatsApp"}
        </Btn>
      </div>
    </Card>
  );
}

const CHECK_MAX = Math.max(...MATERIAL_CHECK.flatMap((m) => [m.pct, m.allowedPct])) * 1.15;
const AR36 = ruleOf("AR-36");
const CHECK_TO = CEMENT_TREND[CEMENT_TREND.length - 1].week;

function Meter({ pct, limit, tone, k = 1 }: { pct: number; limit: number; tone: Tone; k?: number }) {
  return (
    <span className={x.meter} role="img" aria-label={`${pct}% over need, limit ${limit}%`}>
      <i style={{ width: `${((pct / CHECK_MAX) * 100 * k).toFixed(1)}%`, background: tone === "amber" ? TONES.amber.solid : TONES.green.solid }} />
      <em style={{ left: `calc(${((limit / CHECK_MAX) * 100).toFixed(1)}% - var(--cku))` }} aria-hidden />
    </span>
  );
}

function CheckMini({ on, p, cue }: { on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const amber = cueK(cue, "amber", 1);
  const grow = easeOutCubic(span(p, 0.15, 0.85));
  return (
    <Card
      className={x.mc}
      title="Material check, P-101"
      sub={`Whole project ${CHECK_TO} · run ${AR36?.lastRun ?? ""}`}
      action={
        <Btn kind="ghost" small iconRight={ArrowRight} onClick={on ? () => on({ type: "trend", open: true }) : undefined}>
          Open
        </Btn>
      }
      id="check"
      style={{ ...rise(p, 0.14), ...ringFor(cue, "check") }}
    >
      <ul className={x.mcList}>
        {MATERIAL_CHECK.map((m) => {
          const over = "overLimit" in m;
          const tone: Tone = over && amber > 0.5 ? "amber" : "green";
          return (
            <li key={m.item} className={x.mcRow} data-box={`chk-${m.item.split(" ")[0].toLowerCase()}`} style={{ ...(over ? { background: `rgb(255 243 214 / ${amber})` } : null), ...ringFor(cue, `chk-${m.item.split(" ")[0].toLowerCase()}`) }}>
              <div className={x.mcTop}>
                <b>{m.item}</b>
                <span className={tone === "amber" ? x.warnInk : x.good}>{m.pct}% over need</span>
              </div>
              <Meter pct={m.pct} limit={m.allowedPct} tone={tone} k={grow} />
              <div className={x.mcFoot}>
                <span>Limit {m.allowedPct}%</span>
                {over ? (
                  <b>
                    {m.overLimit} bags over the limit · about {inr(m.value)}
                  </b>
                ) : (
                  <span className={x.good}>Within the limit</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function DeliveriesMini({ on, p }: { on?: (a: ProcurementAction) => void; p: number }) {
  return (
    <Card
      className={x.mc}
      title="Deliveries, P-101"
      sub="The last two delivery notes (GRN)"
      action={
        <Btn kind="ghost" small iconRight={ArrowRight} onClick={on ? () => on({ type: "tab", tab: "grn" }) : undefined}>
          Open
        </Btn>
      }
      id="check"
      style={rise(p, 0.14)}
    >
      <ul className={x.mcList}>
        {GRNS.map((g) => (
          <li key={g.id} className={x.mcRow} style={g.short ? { background: TONES.amber.bg } : undefined}>
            <div className={x.mcTop}>
              <b>
                {g.id} · {g.item}
              </b>
              <span className={g.short ? x.warnInk : x.good}>{g.short ? `${qty(g.short, g.unit)} short` : `${g.received} of ${g.ordered} ${g.unit}`}</span>
            </div>
            <div className={x.mcFoot}>
              <span>{g.when}</span>
              <span>{g.short ? "Supplier told (AR-34)" : "Three-way match"}</span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ———————————————— procurement: the other tabs ———————————————— */

function RequestsTab({ s, p }: { s: ProcurementState; p: number }) {
  const q = quoteOf(s.pick);
  type L = (typeof MR_0418.lines)[number] | { item: "Total"; t: number };
  const rows: L[] = [...MR_0418.lines, { item: "Total", t: MR_0418.total }];
  const cols: Column<L>[] = [
    { key: "item", label: "Item", cell: (l) => (l.item === "Total" ? <b>Total</b> : l.item) },
    { key: "t", label: "Quantity", w: 110, align: "right", cell: (l) => (l.item === "Total" ? <b>{l.t.toFixed(1)} t</b> : `${l.t.toFixed(1)} t`) },
  ];
  return (
    <div className={x.row} style={{ height: "100%" }}>
      <Card className={x.grow} title={`${MR_0418.id}: steel for the ${MR_0418.forWhat}`} sub={`${MR_0418.project} · raised by ${FASIL.name}, ${MR_0418.date} · needed by ${MR_0418.needBy}`} style={rise(p, 0.02)}>
        <Table cols={cols} rows={rows} rowKey={(l) => l.item} label={`${MR_0418.id} lines`} />
        <div style={{ marginTop: "calc(var(--cku) * 16)" }}>
          <Progress value={MR_0418.total / MR_0418.boqLeft} h={10} label={`BOQ check: ${MR_0418.total} t of the ${MR_0418.boqLeft} t of steel left`} right="Within budget" />
        </div>
        <div style={{ marginTop: "auto" }}>
          <Panel tone="blue" icon={FileText} title="Every request checks the BOQ first">
            A request over what is left in the BOQ goes to the PM before any quote.
          </Panel>
        </div>
      </Card>
      <Card title="What happened" sub="This request, step by step" style={{ width: "calc(var(--cku) * 270)", flex: "none", ...rise(p, 0.05) }}>
        <ol className={x.steps}>
          <Step state="done" title={`Raised by ${FASIL.name}`} sub={`${MR_0418.date} · site engineer, ${MR_0418.project}`} />
          <Step state="done" title={`${QUOTES.length} quotes in`} sub={QUOTES.map(nameOf).join(", ")} />
          <Step state="done" title={`${nameOf(q)} picked by ${MUNEER.name}`} sub={`${inr(q.landed)} a tonne, landed`} />
          <Step state={s.sent ? "done" : "wait"} title={`${PO_1187.id}`} sub={s.sent ? "Approved and sent" : PO_1187.status} />
          <Step state="todo" title="Delivery and GRN" sub={`Due by ${MR_0418.needBy}`} />
        </ol>
      </Card>
    </div>
  );
}

function PosTab({ s, p }: { s: ProcurementState; p: number }) {
  type R = (typeof POS)[number];
  const cols: Column<R>[] = [
    { key: "id", label: "PO", w: 128, cell: (r) => <Cell main={r.id} sub={r.project} /> },
    { key: "what", label: "Item", cell: (r) => <Cell main={r.what} sub={r.supplier} /> },
    { key: "amount", label: "Amount", w: 104, align: "right", cell: (r) => <b>{inr(r.amount)}</b> },
    {
      key: "status",
      label: "Status",
      w: 168,
      cell: (r) => (r.id === PO_1187.id && s.sent ? <Chip tone="blue">Sent</Chip> : <Chip tone={r.tone}>{r.status}</Chip>),
    },
  ];
  const rules = RULES.filter((r) => r.group === "Procurement");
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card title="Purchase orders" sub={`The last ${POS.length}, newest first · amounts before GST`} pad style={rise(p, 0.02)}>
        <Table cols={cols} rows={POS} rowKey={(r) => r.id} active={PO_1187.id} label="Purchase orders" />
      </Card>
      <Card className={x.grow} title="What runs on its own" sub="Purchase rules, from Automations" style={rise(p, 0.06)}>
        <div className={x.rules}>
          {rules.map((r) => (
            <div key={r.id} className={x.ruleRow}>
              <span className={x.ruleId}>{r.id}</span>
              <span className={x.ruleText}>
                <b>{r.name}</b>
                <span>When: {r.when}</span>
              </span>
              <span className={x.ruleRun}>{r.runsToday ? `${r.runsToday} today` : r.lastRun ? `Last: ${r.lastRun}` : <Switch on={r.on} label={r.name} />}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/** The delivery slip's photo, drawn (a sample picture, not a real slip) */
function SlipArt() {
  return (
    <svg viewBox="0 0 320 132" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="132" fill="#E9E5DC" />
      <rect x="0" y="96" width="320" height="36" fill="#D9D3C6" />
      <g transform="rotate(-4 160 66)">
        <rect x="92" y="14" width="140" height="104" rx="3" fill="#FFFFFF" stroke="#D6D0C4" />
        <rect x="104" y="26" width="58" height="7" rx="2" fill="#8D99AE" />
        <rect x="190" y="25" width="30" height="9" rx="2" fill="#C9372C" opacity="0.7" />
        {[44, 54, 64, 74, 84].map((y, i) => (
          <g key={y}>
            <rect x="104" y={y} width={i % 2 ? 70 : 84} height="4" rx="2" fill="#C9CDD5" />
            <rect x="196" y={y} width="24" height="4" rx="2" fill="#AEB8C8" />
          </g>
        ))}
        <path d="M168 100c6-8 12 6 18-2s10 4 16-3" fill="none" stroke="#2457D6" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g opacity="0.85">
        <rect x="248" y="70" width="52" height="40" rx="3" fill="#B8AE9C" />
        <rect x="252" y="62" width="44" height="12" rx="3" fill="#C7BDAA" />
      </g>
    </svg>
  );
}

function GrnTab({ p }: { p: number }) {
  const [ok, short] = GRNS;
  const ar34 = PREVIEWS["AR-34"];
  return (
    <div className={x.grnGrid}>
      <Card title={ok.id} sub={`${ok.project} · ${ok.when} · synced ${ok.synced}`} action={<Chip tone="green">{`${ok.received} of ${ok.ordered} ${ok.unit}`}</Chip>} id="grn-ok" style={rise(p, 0.02)}>
        <div className={x.fill}>
          <div className={x.slip}>
            <SlipArt />
            <span className={x.stamp}>
              <MapPin aria-hidden strokeWidth={2} />
              {ok.when.replace("Today, ", "")} · GPS inside site · Store
            </span>
          </div>
          <dl className={x.dl}>
            <div>
              <dt>{ok.item}</dt>
              <dd>
                {ok.received} {ok.unit} · {inr(ok.value)}
              </dd>
            </div>
            <div>
              <dt>Vehicle</dt>
              <dd>{ok.vehicle}</dd>
            </div>
            <div>
              <dt>E-way bill</dt>
              <dd>{ok.ewayBill ? `Number on file (over ${inr(TAX.ewayLimit)})` : "Not needed"}</dd>
            </div>
          </dl>
          <span className={x.matchLabel}>Three-way match</span>
          <div className={x.match}>
            {[ok.po, "Delivery note", "Dealer's bill"].map((m) => (
              <span key={m} className={x.matchItem}>
                <CircleCheck aria-hidden strokeWidth={2.2} />
                {m}
              </span>
            ))}
          </div>
        </div>
      </Card>
      <Card title={short.id} sub={`${short.project} · ${short.when} · ${short.po}`} action={<Chip tone="amber">{`${qty(short.short, short.unit)} short`}</Chip>} id="grn-short" style={rise(p, 0.05)}>
        <div className={x.fill}>
          <div className={x.qtyRow}>
            <span className={x.qty}>
              <span>Ordered</span>
              <b>{qty(short.ordered, short.unit)}</b>
            </span>
            <span className={x.qty}>
              <span>Received</span>
              <b>{qty(short.received, short.unit)}</b>
            </span>
            <span className={cx(x.qty, x.qtyBad)}>
              <span>Short</span>
              <b>{qty(short.short, short.unit)}</b>
            </span>
          </div>
          <WhatsAppThread name={ar34.to} sub={`Rule ${ar34.rule} · WhatsApp preview`} day={short.when}>
            <WhatsAppBubble dir="out" time={short.synced.split(", ")[1]} status="read" attach={{ name: `${ar34.photos} photos`, meta: "Delivery and the heap", kind: "IMG" }}>
              {ar34.texts.en}
            </WhatsAppBubble>
          </WhatsAppThread>
          <Panel tone="amber" icon={Clock} title="No reply yet">
            It shows in today&apos;s follow-ups until the balance comes or the bill is fixed.
          </Panel>
        </div>
      </Card>
    </div>
  );
}

function StockTab({ p }: { p: number }) {
  type R = (typeof P101_STORE)[number];
  const cement = P101_STORE[0];
  const cols: Column<R>[] = [
    { key: "item", label: "Item", cell: (r) => <b style={{ fontWeight: 500 }}>{r.item}</b> },
    { key: "qty", label: "In store", w: 120, align: "right", cell: (r) => (r.qty ? <b>{qty(r.qty, r.unit)}</b> : <Chip tone="amber">None</Chip>) },
    { key: "note", label: "Note", w: 290, cell: (r) => ("note" in r ? r.note : <span style={{ color: "var(--ink-3)" }}>Counted at 8 am</span>) },
  ];
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card title="P-101 store now" sub={`${PROJECTS["P-101"].name} · stock moves with each GRN and issue slip`} style={rise(p, 0.02)}>
        <Table cols={cols} rows={P101_STORE} rowKey={(r) => r.item} dense label="P-101 store" />
      </Card>
      <div className={cx(x.row, x.grow)}>
        <Card className={x.grow} title="Cement today" sub="How the 212 bags add up" style={rise(p, 0.05)}>
          <div className={x.flow}>
            <span className={x.flowBox}>
              <span>At 8 am</span>
              <b>{cement.start}</b>
            </span>
            <span className={x.flowOp}>+</span>
            <span className={x.flowBox}>
              <span>In, {GRNS[0].id}</span>
              <b>{cement.in}</b>
            </span>
            <span className={x.flowOp}>−</span>
            <span className={x.flowBox}>
              <span>Used today</span>
              <b>{cement.used}</b>
            </span>
            <span className={x.flowOp}>=</span>
            <span className={cx(x.flowBox, x.flowTotal)}>
              <span>In store, bags</span>
              <b>{cement.qty}</b>
            </span>
          </div>
          <p className={x.hint} style={{ marginTop: "auto" }}>
            Used today comes from the site report. Issues from the store feed the material check.
          </p>
        </Card>
        <Card title="Returnables" sub="Shuttering on sites" style={{ width: "calc(var(--cku) * 236)", flex: "none", ...rise(p, 0.08) }}>
          <div className={x.retList}>
            {RETURNABLES.map((r) => (
              <span key={r.item} className={x.retItem}>
                <span>
                  {r.item}
                  <br />
                  <span className={x.hint}>At {r.site}</span>
                </span>
                <b>{indian(r.qty)}</b>
              </span>
            ))}
            <span className={x.hint}>None left at P-101.</span>
          </div>
        </Card>
      </div>
    </div>
  );
}

/** The cement row's weekly trend: % over need each Monday, the limit as a dashed line */
function CementTrend({ p, w = 620, h = 170 }: { p: number; w?: number; h?: number }) {
  const limit = MATERIAL_CHECK[0].allowedPct;
  const max = Math.ceil(Math.max(...CEMENT_TREND.map((t) => t.pct), limit) + 1);
  const padL = 34;
  const padB = 24;
  const padT = 18;
  const ih = h - padB - padT;
  const gw = (w - padL) / CEMENT_TREND.length;
  const bw = Math.min(44, gw * 0.5);
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const Y = (v: number) => padT + ih - (v / max) * ih;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: `calc(var(--cku) * ${w})`, height: `calc(var(--cku) * ${h})`, display: "block" }} role="img" aria-label={`Cement, % over need each week: ${CEMENT_TREND.map((t) => `${t.week} ${t.pct}%`).join(", ")}; limit ${limit}% (sample)`}>
      {Array.from({ length: max + 1 }, (_, i) => i)
        .filter((v) => v % 1 === 0)
        .map((v) => (
          <g key={v}>
            <line x1={padL} x2={w} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "#DAD6CE" : "#EFEDE8"} strokeWidth="1" />
            <text x={padL - 8} y={Y(v) + 4} textAnchor="end" fontSize="11" fill="#5B6270">
              {v}%
            </text>
          </g>
        ))}
      {CEMENT_TREND.map((t, i) => {
        const bh = (t.pct / max) * ih * grow;
        const cx0 = padL + gw * i + gw / 2;
        const over = t.pct > limit;
        return (
          <g key={t.week}>
            <rect x={cx0 - bw / 2} y={padT + ih - bh} width={bw} height={bh} rx="5" fill={over ? TONES.amber.solid : "#2457D6"} />
            <text x={cx0} y={padT + ih - bh - 6} textAnchor="middle" fontSize="12" fontWeight="600" fill={over ? TONES.amber.ink : "#15181E"}>
              {t.pct}%
            </text>
            <text x={cx0} y={h - 6} textAnchor="middle" fontSize="11" fill={i === CEMENT_TREND.length - 1 ? "#15181E" : "#5B6270"} fontWeight={i === CEMENT_TREND.length - 1 ? 600 : 400}>
              {t.week}
            </text>
          </g>
        );
      })}
      <line x1={padL} x2={w} y1={Y(limit)} y2={Y(limit)} stroke="#15181E" strokeWidth="1.4" strokeDasharray="5 4" />
      <rect x={w - 74} y={Y(limit) - 20} width="74" height="16" rx="4" fill="#15181E" />
      <text x={w - 37} y={Y(limit) - 9} textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
        Limit {limit}%
      </text>
    </svg>
  );
}

function CheckTab({ s, on, p, cue }: { s: ProcurementState; on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  type R = (typeof MATERIAL_CHECK)[number];
  const c = MATERIAL_CHECK[0];
  const cols: Column<R>[] = [
    { key: "item", label: "Material", cell: (r) => <Cell main={r.item} sub={"overLimit" in r ? (s.trend ? "Trend open below" : "Open for the weekly trend") : undefined} /> },
    { key: "need", label: "Need (BOQ)", w: 104, align: "right", cell: (r) => qty(r.need, r.unit) },
    { key: "issued", label: "Issued", w: 96, align: "right", cell: (r) => qty(r.issued, r.unit) },
    { key: "over", label: "Over", w: 88, align: "right", cell: (r) => <b>{`${r.pct}%`}</b> },
    { key: "limit", label: "Limit", w: 64, align: "right", cell: (r) => `${r.allowedPct}%` },
    { key: "status", label: "Status", w: 150, cell: (r) => ("overLimit" in r ? <Chip tone="amber">{`${r.overLimit} bags over`}</Chip> : <Chip tone="green">Within the limit</Chip>) },
  ];
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card title="Material check, P-101" sub={`Issued from the store against what the BOQ needs for the work done · whole project ${CHECK_TO}`} id="checkTable" style={{ ...rise(p, 0.02), ...ringFor(cue, "checkTable") }}>
        <Table cols={cols} rows={MATERIAL_CHECK} rowKey={(r) => r.item} active={s.trend ? c.item : undefined} onRow={on ? (k) => (k === c.item ? on({ type: "trend" }) : undefined) : undefined} label="Material check" />
      </Card>
      <Card className={x.grow} id="trend" style={{ ...rise(p, 0.06), ...ringFor(cue, "trend") }}>
        {s.trend ? (
          <div className={x.fill}>
            <div className={x.trendHead}>
              <div>
                <p className={x.trendTitle}>Cement, % over need each week</p>
                <p className={x.trendSub}>From the Monday run (AR-36). It has gone up five weeks in a row.</p>
              </div>
              <IconBtn icon={X} label="Close the trend" kind="ghost" onClick={on ? () => on({ type: "trend", open: false }) : undefined} />
            </div>
            <CementTrend p={p} />
          </div>
        ) : (
          <div className={x.fill} style={{ height: "100%" }}>
            <p className={x.trendTitle}>How the cement check works</p>
            <div className={x.formula}>
              <span className={x.fBox}>
                <span>Need, from the BOQ</span>
                <b>{indian(c.need)}</b>
                <small>bags for the work done</small>
              </span>
              <span className={x.fBox}>
                <span>Issued from the store</span>
                <b>{indian(c.issued)}</b>
                <small>
                  {c.over} more ({c.pct}%)
                </small>
              </span>
              <span className={cx(x.fBox, x.fWarn)}>
                <span>Over your {c.allowedPct}% limit</span>
                <b>{c.overLimit} bags</b>
                <small>
                  about {inr(c.value)} at {inr(c.rate)} a bag
                </small>
              </span>
            </div>
            <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(var(--cku) * 12)" }}>
              <span className={x.hint}>Open the cement row to see its weekly trend.</span>
              <Btn kind="soft" small icon={TrendingUp} onClick={on ? () => on({ type: "trend", open: true }) : undefined}>
                Show the trend
              </Btn>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

/* ———————————————— procurement: the page ———————————————— */

export function ProcurementPage({ p = 1, s = PROCUREMENT_DEFAULT, on, cue }: ScreenProps<ProcurementState, ProcurementAction>) {
  const tabs: { id: ProcTab; label: string; count?: number }[] = [
    { id: "requests", label: "Requests", count: 1 },
    { id: "compare", label: "Comparison", count: QUOTES.length },
    { id: "pos", label: "POs", count: POS.length },
    { id: "grn", label: "Deliveries", count: GRNS.length },
    { id: "stock", label: "Stock" },
    { id: "check", label: "Material check" },
  ];
  return (
    <>
      <TopBar kicker={kicker(`${MUNEER.name}, purchase`)} title="Procurement and stock" user={MUNEER.name} search="Search items, orders, suppliers" newLabel="New request" />
      <Page className={x.proc}>
        <Tabs label="Procurement sections" id="tabs" items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} style={{ gridColumn: "1 / -1", ...ringFor(cue, "tabs") }} />
        <div className={x.fill}>
          {s.tab === "compare" && (
            <>
              <RequestStrip p={p} cue={cue} />
              <CompareCard s={s} on={on} p={p} cue={cue} />
            </>
          )}
          {s.tab === "requests" && <RequestsTab s={s} p={p} />}
          {s.tab === "pos" && <PosTab s={s} p={p} />}
          {s.tab === "grn" && <GrnTab p={p} />}
          {s.tab === "stock" && <StockTab p={p} />}
          {s.tab === "check" && <CheckTab s={s} on={on} p={p} cue={cue} />}
        </div>
        <div className={x.side}>
          <PoCard s={s} on={on} p={p} cue={cue} />
          {s.tab === "check" ? <DeliveriesMini on={on} p={p} /> : <CheckMini on={on} p={p} cue={cue} />}
        </div>
        <Toast show={!!s.toast}>
          <Send aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 9. Subcontractors ═══════════════════════════════ */

export type SubsTab = "orders" | "bills" | "retention" | "papers";
export type SubcontractorsState = {
  tab: SubsTab;
  /** RA-05's "This bill" block work, m³ (the claim is the most it can be) */
  block: number;
  /** deductions switched off */
  off: Partial<Record<DeductionId, boolean>>;
  /** a reason was given for taking the back-charge off */
  reason: boolean;
  /** RA-05 approved and the payment advice sent (AR-38) */
  sent: boolean;
  /** the WhatsApp preview sheet is open */
  sheet: boolean;
  toast: string | null;
};
export type SubcontractorsAction =
  | { type: "tab"; tab: SubsTab }
  | { type: "block"; m3: number }
  | { type: "step"; dir: 1 | -1 }
  | { type: "deduction"; id: DeductionId }
  | { type: "reason" }
  | { type: "approve" }
  | { type: "sheet"; open: boolean };

const CLAIM = RA05.lines[0].now;
const PLASTER = RA05.lines[1].now;
const RASHEED = SUBCONTRACTORS.find((x) => x.id === RA05.sub) as Sub;

export const SUBCONTRACTORS_DEFAULT: SubcontractorsState = { tab: "bills", block: CLAIM, off: {}, reason: false, sent: false, sheet: false, toast: null };

const round1 = (n: number) => Math.round(n * 10) / 10;
const blockedBy = (s: SubcontractorsState) => !!s.off.backCharge && !s.reason;

export function subcontractorsReduce(s: SubcontractorsState, a: SubcontractorsAction): SubcontractorsState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab, sheet: false, toast: null };
    case "block":
    case "step": {
      if (s.sent) return s;
      const v = round1(Math.min(CLAIM, Math.max(0, a.type === "block" ? a.m3 : s.block + a.dir * RA05_EDIT.step)));
      return v === s.block ? s : { ...s, block: v, toast: null };
    }
    case "deduction": {
      if (s.sent) return s;
      const nowOff = !s.off[a.id];
      return { ...s, off: { ...s.off, [a.id]: nowOff }, reason: a.id === "backCharge" ? false : s.reason, toast: null };
    }
    case "reason":
      return s.off.backCharge && !s.reason ? { ...s, reason: true } : s;
    case "approve":
      if (s.sent || blockedBy(s)) return s;
      return { ...s, sent: true, sheet: true, toast: `Payment advice sent to ${RASHEED.name} on WhatsApp (AR-38)` };
    case "sheet":
      return s.sheet === a.open ? s : { ...s, sheet: a.open };
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-supply) */
export const SUBCONTRACTORS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 92, w: 1040, h: 34 },
  list: { x: 224, y: 138, w: 296, h: 610 },
  "sub-rasheed": { x: 232, y: 206, w: 280, h: 74 },
  bill: { x: 536, y: 138, w: 728, h: 236 },
  "m-block": { x: 554, y: 228, w: 692, h: 44 },
  deductions: { x: 536, y: 386, w: 480, h: 362 },
  "d-retention": { x: 554, y: 470, w: 444, h: 38 },
  "d-advance": { x: 554, y: 508, w: 444, h: 38 },
  "d-tds": { x: 554, y: 546, w: 444, h: 38 },
  "d-backCharge": { x: 554, y: 584, w: 444, h: 38 },
  net: { x: 554, y: 660, w: 444, h: 70 },
  advance: { x: 1028, y: 386, w: 236, h: 112 },
  retention: { x: 1028, y: 510, w: 236, h: 112 },
  approve: { x: 1028, y: 634, w: 236, h: 114 },
  approveBtn: { x: 1044, y: 696, w: 204, h: 36 },
  /** with `sheet` open */
  sheet: { x: 864, y: 92, w: 400, h: 656 },
};

/* ———————————————— subcontractors: the list ———————————————— */

function SubList({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const india = SUBCONTRACTORS.filter((x) => x.currency === "INR").length;
  return (
    <Card className={x.list} title="Subcontractors" sub={`${SUBCONTRACTORS.length} active · ${india} in India, ${SUBCONTRACTORS.length - india} in Dubai`} id="list" style={{ ...rise(p, 0.02), ...ringFor(cue, "list") }}>
      <ul className={x.subList}>
        {SUBCONTRACTORS.map((sub) => {
          const warn = sub.papersTone === "amber";
          const on = sub.id === RA05.sub;
          return (
            <li key={sub.id} className={cx(x.subRow, on && x.subOn)} data-box={`sub-${sub.id}`} style={ringFor(cue, `sub-${sub.id}`)} aria-current={on ? "true" : undefined}>
              {sub.currency === "AED" ? (
                <span className={x.firm} aria-hidden>
                  {sub.initials}
                </span>
              ) : (
                <Avatar name={sub.name} size={30} />
              )}
              <span className={x.subText}>
                <span className={x.subName}>
                  <span>{sub.name}</span>
                  <span className={x.rating}>
                    <Star className={x.star} aria-hidden strokeWidth={1.6} />
                    {sub.rating.toFixed(1)}
                  </span>
                </span>
                <span className={x.subTrade}>
                  {sub.trade.replace(" (labour only)", "")} · {sub.projects.join(", ")}
                </span>
                {warn && (
                  <span className={x.subPapers}>
                    <TriangleAlert aria-hidden strokeWidth={2.2} />
                    {sub.papers.replace(/\. Payments hold that day\.?$/, "")}
                  </span>
                )}
              </span>
              <span className={x.subNums}>
                <b>
                  <Money n={sub.billed} cur={sub.currency} />
                </b>
                <span>{sub.workOrders ? `${sub.workOrders} work order${sub.workOrders > 1 ? "s" : ""}` : "No open order"}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ———————————————— subcontractors: RA-05 ———————————————— */

type Bill = ReturnType<typeof rasheedBill>;
const DED_IDS: readonly DeductionId[] = ["retention", "advance", "tds", "backCharge"];
const DED: Record<DeductionId, (typeof RA05.deductions)[number]> = Object.fromEntries(RA05.deductions.map((d) => [d.id, d])) as Record<DeductionId, (typeof RA05.deductions)[number]>;
const BASE = rasheedBill(CLAIM, PLASTER);
const ADVANCE_LEFT_BEFORE = RA05.advance.given - RA05.advance.recoveredBefore;
const RETENTION_BEFORE = RA05.retentionHeld - BASE.amounts.retention;
const RAJU = WORKERS.raju;
const DED_SUB: Record<DeductionId, ReactNode> = {
  retention: "Held until the defect period ends",
  advance: `From the ${inr(RA05.advance.given)} advance, ${inr(ADVANCE_LEFT_BEFORE)} was left`,
  tds: `${RASHEED.name} is an individual`,
  backCharge: (
    <>
      <Camera aria-hidden strokeWidth={2} />
      {DED.backCharge.note}, sent to {RAJU.name}
    </>
  ),
};
const DED_COLOR: Record<DeductionId, string> = { retention: "#8C6200", advance: "#6B4FBB", tds: "#0E7C86", backCharge: "#C9372C" };

type MRow = { kind: "line"; i: 0 | 1 } | { kind: "gross" };

function BillCard({ s, on, bill, p, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const edited = s.block !== CLAIM;
  const qtyNow = (i: 0 | 1) => (i === 0 ? s.block : PLASTER);
  const amount = (i: 0 | 1) => (i === 0 ? bill.block : bill.plaster);
  const fmtQ = (n: number, unit: string) => (unit === "m³" ? n.toFixed(1) : indian(n));
  const live = !!on && !s.sent;
  const cols: Column<MRow>[] = [
    {
      key: "item",
      label: "Item",
      cell: (r) => {
        if (r.kind === "gross") return <b>Gross</b>;
        const l = RA05.lines[r.i];
        return (
          <span className={x.itemCell}>
            <span className={x.photo} aria-hidden>
              <Camera strokeWidth={2} />
            </span>
            <span className={x.itemText}>
              <b>{l.item.replace(" (labour)", "")}</b>
              {r.i === 0 && edited ? <span className={x.edited}>Changed from {l.now.toFixed(1)} by {SREEJA.name}</span> : <span>Measured by {FASIL.name}, with photo</span>}
            </span>
          </span>
        );
      },
    },
    { key: "rate", label: "Rate", w: 96, align: "right", cell: (r) => (r.kind === "gross" ? null : `${inr(RA05.lines[r.i].rate)} a ${RA05.lines[r.i].unit}`) },
    {
      key: "prev",
      label: "Previous",
      w: 88,
      align: "right",
      cell: (r) => (r.kind === "gross" ? <b>{inr(RA05.gross.prev)}</b> : `${fmtQ(RA05.lines[r.i].prev, RA05.lines[r.i].unit)} ${RA05.lines[r.i].unit}`),
    },
    {
      key: "now",
      label: "This bill",
      w: 128,
      align: "right",
      cell: (r) => {
        if (r.kind === "gross") return null;
        const l = RA05.lines[r.i];
        if (r.i === 1) return `${fmtQ(l.now, l.unit)} ${l.unit}`;
        const less = live && s.block > 0 ? () => on?.({ type: "step", dir: -1 }) : undefined;
        const more = live && s.block < CLAIM ? () => on?.({ type: "step", dir: 1 }) : undefined;
        return (
          <span className={cx(x.stepper, edited && x.stepOn)} data-box="stepper">
            {less ? (
              <button type="button" className={x.stepBtn} aria-label="Less block work" onClick={less}>
                <Minus aria-hidden strokeWidth={2.4} />
              </button>
            ) : (
              <span className={cx(x.stepBtn, x.stepBtnOff)} aria-hidden>
                <Minus strokeWidth={2.4} />
              </span>
            )}
            <span className={x.stepVal} aria-live="polite">
              {s.block.toFixed(1)}
            </span>
            {more ? (
              <button type="button" className={x.stepBtn} aria-label="More block work" onClick={more}>
                <Plus aria-hidden strokeWidth={2.4} />
              </button>
            ) : (
              <span className={cx(x.stepBtn, x.stepBtnOff)} aria-hidden>
                <Plus strokeWidth={2.4} />
              </span>
            )}
          </span>
        );
      },
    },
    {
      key: "to",
      label: "To date",
      w: 92,
      align: "right",
      cell: (r) => (r.kind === "gross" ? <b>{inr(RA05.gross.prev + bill.gross)}</b> : `${fmtQ(round1(RA05.lines[r.i].prev + qtyNow(r.i)), RA05.lines[r.i].unit)} ${RA05.lines[r.i].unit}`),
    },
    { key: "amt", label: "Amount", w: 100, align: "right", cell: (r) => <b>{inr(r.kind === "gross" ? countUp(bill.gross, p) : amount(r.i))}</b> },
    {
      key: "qs",
      label: "QS",
      w: 44,
      align: "center",
      cell: (r) => (r.kind === "gross" ? null : <Check on label={`Checked by ${SREEJA.name}`} />),
    },
  ];
  const rows: MRow[] = [{ kind: "line", i: 0 }, { kind: "line", i: 1 }, { kind: "gross" }];
  return (
    <Card
      className={x.billCard}
      title={`${RA05.id} · ${RASHEED.name} · ${RA05.workOrder}`}
      sub={`${RA05.project} · ${RA05.period} · block work and plaster, labour only · not GST registered`}
      action={<Chip tone={s.sent ? "green" : "blue"}>{s.sent ? "Approved and sent" : `Checked by ${SREEJA.name}`}</Chip>}
      id="bill"
      style={{ ...rise(p, 0.04), ...ringFor(cue, "bill") }}
    >
      <Table cols={cols} rows={rows} rowKey={(r) => (r.kind === "gross" ? "gross" : RA05.lines[r.i].id)} label={`${RA05.id} measurements`} active={edited ? RA05.lines[0].id : undefined} />
    </Card>
  );
}

function DeductionsCard({ s, on, bill, p, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const stack = cueK(cue, "stack", 1);
  const show = DED_IDS.map((_, i) => easeOutCubic(span(stack, 0.08 + i * 0.2, 0.26 + i * 0.2)));
  const shownDed = sum(DED_IDS.map((id, i) => bill.amounts[id] * show[i]));
  const net = Math.round(bill.gross - shownDed);
  const whatIf = !!(s.off.retention || s.off.advance || s.off.tds);
  const full = rasheedBill(s.block, PLASTER);
  const live = !!on && !s.sent;
  return (
    <Card
      className={x.ded}
      title="Deductions and net"
      sub="Worked out from the gross. Switch one off to see its effect."
      action={whatIf ? <Chip tone="orange">What-if</Chip> : undefined}
      id="deductions"
      style={{ ...rise(p, 0.08), ...ringFor(cue, "deductions") }}
    >
      <div className={x.grossLine}>
        <span>Gross, this bill</span>
        <b>{inr(bill.gross)}</b>
      </div>
      <div className={x.dedList}>
        {DED_IDS.map((id, i) => {
          const d = DED[id];
          const isOff = !!s.off[id];
          return (
            <div key={id} className={cx(x.dedRow, isOff && x.dedOff)} data-box={`d-${id}`} style={{ opacity: show[i] < 1 ? Math.max(0.08, show[i]) : undefined, ...ringFor(cue, `d-${id}`) }}>
              <Switch on={!isOff} label={`${d.label}: ${isOff ? "off" : "on"}`} onToggle={live ? () => on?.({ type: "deduction", id }) : undefined} />
              <span className={x.dedText}>
                <b>{d.label}</b>
                <span>{DED_SUB[id]}</span>
              </span>
              <span className={x.dedAmt}>−{inr(full.amounts[id])}</span>
            </div>
          );
        })}
      </div>
      {s.off.backCharge &&
        (s.reason ? (
          <Panel className={x.ask} tone="green" icon={StickyNote} title="Back-charge removed">
            Reason: {RAJU.name}&apos;s gang cleared the debris the next day.
          </Panel>
        ) : (
          <Panel
            className={x.ask}
            tone="amber"
            icon={PenLine}
            title="Say why you remove the back-charge"
            action={
              <Btn kind="dark" small onClick={live ? () => on?.({ type: "reason" }) : undefined}>
                Gang cleared it
              </Btn>
            }
          />
        ))}
      <div className={x.netRow} data-box="net" style={ringFor(cue, "net")}>
        <div className={x.netLeft}>
          <span className={x.netLabel}>Net to pay {RASHEED.name}</span>
          <span className={x.netFig}>{inr(countUp(net, p))}</span>
          <span className={x.hint}>
            {inr(bill.gross)} less {inr(Math.round(shownDed))} in deductions
          </span>
        </div>
        <div className={x.netBarWrap}>
          <span className={x.netBar} role="img" aria-label={`Of the gross: net ${inr(net)}, deductions ${inr(Math.round(shownDed))}`}>
            <i style={{ flex: net, background: TONES.blue.solid }} />
            {DED_IDS.map((id, i) => (bill.amounts[id] * show[i] > 0 ? <i key={id} style={{ flex: bill.amounts[id] * show[i], background: DED_COLOR[id] }} /> : null))}
          </span>
          <span className={x.netBarKey}>
            <span>
              <i style={{ background: TONES.blue.solid }} />
              Net
            </span>
            <span>
              <i style={{ background: DED_COLOR.advance }} />
              Deductions
            </span>
          </span>
        </div>
      </div>
    </Card>
  );
}

function SideCards({ s, on, bill, p, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const recovered = RA05.advance.recoveredBefore + bill.amounts.advance;
  const left = RA05.advance.given - recovered;
  const held = RETENTION_BEFORE + bill.amounts.retention;
  const blocked = blockedBy(s);
  return (
    <div className={x.sideCol}>
      <Card className={x.mini} id="advance" style={{ ...rise(p, 0.1), ...ringFor(cue, "advance") }}>
        <div className={x.miniHead}>
          <b>Advance</b>
          <span>{inr(RA05.advance.given)} given</span>
        </div>
        <span className={x.miniFig}>
          {inr(countUp(recovered, p))}
          <small>back</small>
        </span>
        <Progress value={recovered / RA05.advance.given} h={7} mark={RA05.advance.recoveredBefore / RA05.advance.given} color="#6B4FBB" />
        <span className={x.miniFoot}>
          <b>{inr(left)}</b> left after this bill
        </span>
      </Card>
      <Card className={x.mini} id="retention" style={{ ...rise(p, 0.12), ...ringFor(cue, "retention") }}>
        <div className={x.miniHead}>
          <b>Retention held</b>
          <span>{RASHEED.retentionPct}% of each bill</span>
        </div>
        <span className={x.miniFig}>{inr(countUp(held, p))}</span>
        <span className={x.miniFoot}>
          {inr(RETENTION_BEFORE)} before + <b>{inr(bill.amounts.retention)}</b> now
        </span>
        <span className={x.miniFoot}>Paid back after the defect period</span>
      </Card>
      <Card className={cx(x.mini, x.approve)} id="approve" style={{ ...rise(p, 0.14), ...ringFor(cue, "approve") }}>
        <span className={x.hint}>
          {s.sent ? (
            <>
              <CircleCheck aria-hidden strokeWidth={2.2} style={{ color: TONES.green.dot }} />
              Sent {TODAY.time}. {ANIL.name} approves the payment next.
            </>
          ) : blocked ? (
            <>
              <TriangleAlert aria-hidden strokeWidth={2.2} style={{ color: TONES.amber.dot }} />
              Give a reason for the back-charge first.
            </>
          ) : (
            <>You approve the bill. {ANIL.name} approves the payment.</>
          )}
        </span>
        {s.sent ? (
          <Btn kind="soft" icon={Receipt} onClick={on ? () => on({ type: "sheet", open: true }) : undefined} id="approveBtn" style={ringFor(cue, "approveBtn")}>
            See the payment advice
          </Btn>
        ) : (
          <Btn kind="primary" icon={Send} onClick={on && !blocked ? () => on({ type: "approve" }) : undefined} id="approveBtn" style={{ ...(blocked ? { opacity: 0.45 } : null), ...ringFor(cue, "approveBtn") }}>
            Approve and send advice
          </Btn>
        )}
      </Card>
    </div>
  );
}

function AdviceSheet({ s, on, bill, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; cue?: ScreenProps["cue"] }) {
  const close = on ? () => on({ type: "sheet", open: false }) : undefined;
  const ar38 = ruleOf("AR-38");
  const ded = DED_IDS.filter((id) => !s.off[id]);
  return (
    <>
      <div className={x.scrim} onClick={close} aria-hidden />
      <aside className={x.sheet} data-box="sheet" role={on ? "dialog" : undefined} aria-label={on ? `Payment advice for ${RA05.id}` : undefined} style={ringFor(cue, "sheet")}>
        <div className={x.sheetHead}>
          <div style={{ minWidth: 0 }}>
            <p className={x.sheetKicker}>
              <Chip tone="green">Sent</Chip>
              Rule {ar38?.id}: {ar38?.name.toLowerCase()}
            </p>
            <h3 className={x.sheetTitle}>Payment advice to {RASHEED.name}</h3>
          </div>
          <IconBtn icon={X} label="Close" kind="ghost" onClick={close} />
        </div>
        <div className={x.sheetBody}>
          <WhatsAppThread name={RASHEED.name} sub={`${RASHEED.phone} · WhatsApp preview`} day="Today">
            <WhatsAppBubble dir="out" time={TODAY.time} status="delivered" attach={{ name: `${RA05.id} payment advice`, meta: "PDF, 1 page" }}>
              <span className={x.waLines}>
                <span>
                  {RA05.id} for {RA05.workOrder}, {RA05.period}, is approved.
                </span>
                <span className={x.waRule} />
                <span className={x.waLine}>
                  <span>Block work {s.block.toFixed(1)} m³</span>
                  <span>{inr(bill.block)}</span>
                </span>
                <span className={x.waLine}>
                  <span>Plaster {indian(PLASTER)} m²</span>
                  <span>{inr(bill.plaster)}</span>
                </span>
                <span className={x.waLine}>
                  <b>Gross</b>
                  <b>{inr(bill.gross)}</b>
                </span>
                {ded.map((id) => (
                  <span key={id} className={x.waLine}>
                    <span>{DED[id].label.replace(": ", ", ")}</span>
                    <span>−{inr(bill.amounts[id])}</span>
                  </span>
                ))}
                <span className={x.waRule} />
                <span className={x.waLine}>
                  <b>Net</b>
                  <b>{inr(bill.net)}</b>
                </span>
                <span style={{ marginTop: "calc(var(--cku) * 4)" }}>
                  Paid after {ANIL.name} approves. Your insurance ends {RA05.insuranceEnds}: please renew it, or payments hold that day. Sample Builders
                </span>
              </span>
            </WhatsAppBubble>
          </WhatsAppThread>
        </div>
        <div className={x.sheetFoot}>
          <span className={x.hint}>Each deduction is listed, as the bill shows it.</span>
          <Btn kind="ghost" onClick={close}>
            Close
          </Btn>
        </div>
      </aside>
    </>
  );
}

/* ———————————————— subcontractors: the other tabs ———————————————— */

type WoRow = (typeof WORK_ORDERS)[number] | (typeof CLOSED_WORK_ORDERS)[number];
const subOf = (id: string) => SUBCONTRACTORS.find((x) => x.id === id) as Sub;

function OrdersTab({ p }: { p: number }) {
  const rows: WoRow[] = [...WORK_ORDERS, ...CLOSED_WORK_ORDERS];
  const closed = new Set<string>(CLOSED_WORK_ORDERS.map((w) => w.id));
  const cols: Column<WoRow>[] = [
    { key: "id", label: "Order", w: 92, cell: (r) => <Cell main={r.id} sub={r.project} /> },
    { key: "sub", label: "Subcontractor and scope", cell: (r) => <Cell main={subOf(r.sub).name} sub={r.scope} /> },
    { key: "value", label: "Value", w: 108, align: "right", cell: (r) => <Money n={r.value} cur={r.currency} /> },
    { key: "billed", label: "Billed", w: 108, align: "right", cell: (r) => <b>{moneyText(r.billed, r.currency)}</b> },
    {
      key: "pct",
      label: "Billed so far",
      w: 150,
      cell: (r) =>
        closed.has(r.id) ? (
          <Chip tone="green">Closed</Chip>
        ) : (
          <span className={x.pctCell}>
            <Progress value={r.billed / r.value} h={6} tone={r.id === RA05.workOrder ? "amber" : "blue"} />
            <span>{Math.round((100 * r.billed) / r.value)}%</span>
          </span>
        ),
    },
  ];
  const inrOpen = WORK_ORDERS.filter((w) => w.currency === "INR");
  const aedOpen = WORK_ORDERS.filter((w) => w.currency === "AED");
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <div className={x.woSum}>
        <Card className={x.mini} style={rise(p, 0.02)}>
          <div className={x.miniHead}>
            <b>Open orders, India</b>
            <span>{inrOpen.length} orders</span>
          </div>
          <span className={x.miniFig}>
            {inr(sum(inrOpen.map((w) => w.billed)))}
            <small>billed of {inr(sum(inrOpen.map((w) => w.value)))}</small>
          </span>
        </Card>
        <Card className={x.mini} style={rise(p, 0.04)}>
          <div className={x.miniHead}>
            <b>Open orders, Dubai</b>
            <span>{aedOpen.length} orders</span>
          </div>
          <span className={x.miniFig}>
            <span className={x.cur}>AED</span>
            {western(sum(aedOpen.map((w) => w.billed)))}
            <small>billed of AED {western(sum(aedOpen.map((w) => w.value)))}</small>
          </span>
        </Card>
      </div>
      <Card className={x.grow} title="Work orders" sub={`${WORK_ORDERS.length} open, ${CLOSED_WORK_ORDERS.length} closed · rupees and dirhams kept apart`} style={rise(p, 0.06)}>
        <Table cols={cols} rows={rows} rowKey={(r) => r.id} dense active={RA05.workOrder} label="Work orders" />
      </Card>
    </div>
  );
}

function RetentionTab({ p, bill }: { p: number; bill: Bill }) {
  const india = SUBCONTRACTORS.filter((x) => x.currency === "INR");
  const dubai = SUBCONTRACTORS.filter((x) => x.currency === "AED");
  const max = Math.max(...india.map((x) => x.retention));
  return (
    <div className={x.retGrid}>
      <Card title="Retention held, India" sub={`${india[0].retentionPct}% of billed to date · ${inr(sum(india.map((x) => x.retention)))} in all`} style={rise(p, 0.02)}>
        <div className={x.dedList}>
          {india.map((sub) => (
            <div key={sub.id} className={x.dedRow} style={{ gridTemplateColumns: "calc(var(--cku) * 30) minmax(0, 1fr) calc(var(--cku) * 180)" }}>
              <Avatar name={sub.name} size={28} />
              <span className={x.dedText}>
                <b>{sub.name}</b>
                <span>{sub.trade.replace(" (labour only)", "")}</span>
              </span>
              <span className={x.pctCell}>
                <Progress value={(sub.retention / max) * easeOutCubic(span(p, 0.1, 0.8))} h={6} color={sub.id === RA05.sub ? TONES.amber.solid : "#2457D6"} />
                <b style={{ width: "calc(var(--cku) * 72)", textAlign: "right", fontSize: "calc(var(--cku) * 12)" }}>{inr(sub.retention)}</b>
              </span>
            </div>
          ))}
        </div>
        <p className={x.hint} style={{ marginTop: "auto", paddingTop: "calc(var(--cku) * 10)" }}>
          Dubai: {dubai.map((d) => `${d.trade.toLowerCase()} AED ${western(d.retention)}`).join(" · ")} ({dubai[0].retentionPct}%). Kept apart from rupees.
        </p>
      </Card>
      <div className={x.fill}>
        <Card title={`${RASHEED.name}, ${RA05.workOrder}`} sub="Retention ledger" style={rise(p, 0.05)}>
          <div className={x.ledger}>
            <div>
              <span>Held before {RA05.id}</span>
              <b>{inr(RETENTION_BEFORE)}</b>
            </div>
            <div>
              <span>{RA05.id}, this bill</span>
              <b>{inr(bill.amounts.retention)}</b>
            </div>
            <div>
              <span>Held now</span>
              <b>{inr(RETENTION_BEFORE + bill.amounts.retention)}</b>
            </div>
          </div>
        </Card>
        <Panel tone="blue" icon={Clock} title="When it is paid back">
          After the defect period. {ruleOf("AR-38")?.id} tells the subcontractor on WhatsApp.
        </Panel>
      </div>
    </div>
  );
}

function PapersTab({ p }: { p: number }) {
  const ar39 = ruleOf("AR-39");
  const cols: Column<Sub>[] = [
    { key: "name", label: "Subcontractor", w: 190, cell: (r) => <Cell main={r.name} sub={r.trade.replace(" (labour only)", "")} /> },
    { key: "phone", label: "Phone", w: 150, cell: (r) => r.phone },
    { key: "papers", label: "Papers", cell: (r) => <Chip tone={r.papersTone}>{r.papers.split(". ")[0].replace(/\.$/, "")}</Chip> },
  ];
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card className={x.grow} title="Papers" sub="Insurance, labour licence and registration, for each subcontractor" style={rise(p, 0.02)}>
        <Table cols={cols} rows={SUBCONTRACTORS} rowKey={(r) => r.id} dense active={RA05.sub} label="Subcontractor papers" />
      </Card>
      <Panel tone="amber" icon={TriangleAlert} title={`${RASHEED.name}: insurance ends ${RA05.insuranceEnds}`}>
        Payments hold that day. {ar39?.id} sent the reminder {ar39?.when}, last on {ar39?.lastRun}.
      </Panel>
    </div>
  );
}

/* ———————————————— subcontractors: the page ———————————————— */

export function SubcontractorsPage({ p = 1, s = SUBCONTRACTORS_DEFAULT, on, cue }: ScreenProps<SubcontractorsState, SubcontractorsAction>) {
  const bill = rasheedBill(s.block, PLASTER, s.off);
  const papers = SUBCONTRACTORS.filter((x) => x.papersTone === "amber").length;
  const tabs: { id: SubsTab; label: string; count?: number }[] = [
    { id: "orders", label: "Work orders", count: WORK_ORDERS.length },
    { id: "bills", label: "RA bills", count: s.sent ? 0 : 1 },
    { id: "retention", label: "Retention" },
    { id: "papers", label: "Papers", count: papers },
  ];
  return (
    <>
      <TopBar kicker={kicker(`${SREEJA.name}, QS`)} title="Subcontractors" user={SREEJA.name} search="Search subcontractors, bills" newLabel="New work order" />
      <Page className={x.subs}>
        <Tabs label="Subcontractor sections" id="tabs" items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} style={{ gridColumn: "1 / -1", ...ringFor(cue, "tabs") }} />
        <SubList p={p} cue={cue} />
        {s.tab === "bills" && (
          <div className={x.ra}>
            <BillCard s={s} on={on} bill={bill} p={p} cue={cue} />
            <DeductionsCard s={s} on={on} bill={bill} p={p} cue={cue} />
            <SideCards s={s} on={on} bill={bill} p={p} cue={cue} />
          </div>
        )}
        {s.tab === "orders" && <OrdersTab p={p} />}
        {s.tab === "retention" && <RetentionTab p={p} bill={bill} />}
        {s.tab === "papers" && <PapersTab p={p} />}
        {s.sheet && s.tab === "bills" && <AdviceSheet s={s} on={on} bill={bill} cue={cue} />}
        <Toast show={!!s.toast && !s.sheet}>
          <PackageCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

