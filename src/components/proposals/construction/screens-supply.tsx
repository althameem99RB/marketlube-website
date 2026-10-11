/**
 * Lintora's supply screens (docs/research/construction-2026-10-11/screens.md §3.8 and §3.9): Procurement and stock
 * (screen 8, the purchase officer's laptop) and Subcontractors (screen 9, the QS's laptop). Each exports its page,
 * its state, its actions, its default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760
 * canvas; the page body is the kit's BODY, x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. Tour moves: procurement's `amber` (0 to 1) reveals the cement
 * row of the material check (slate before, amber after); subcontractors' `stack` (0 to 1) brings RA-05's deductions
 * in one by one while the net counts down to its figure.
 *
 * In the viewer the payment advice sheet takes the keyboard when it opens and Escape closes it. A table column that
 * holds a control (RA-05's stepper, the QS tick) is marked `ctl`, so its cells never clip.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Camera,
  CircleCheck,
  CircleDashed,
  Clock,
  MapPin,
  Minus,
  PackageCheck,
  PenLine,
  Plus,
  Receipt,
  Send,
  ShieldCheck,
  Star,
  StickyNote,
  TrendingUp,
  TriangleAlert,
  X,
} from "lucide-react";
import {
  CEMENT_TREND,
  CLOSED_WORK_ORDERS,
  COMPANY,
  COMPANY_UAE,
  GRN0609_PHOTOS,
  GRNS,
  HOURS,
  MATERIAL_CHECK,
  MR_0418,
  P101_STORE,
  PO_1187,
  PO_REDRAFT,
  POS,
  PREVIEWS,
  PROJECTS,
  QUOTES,
  QUOTE_PICK,
  RA05,
  RA05_EDIT,
  RA05_PHOTOS,
  RETURNABLES,
  RULES,
  SHORT_DELIVERY_PHOTOS,
  SITE_PHOTOS,
  SITE_REPORT,
  STAFF,
  SUBCONTRACTORS,
  SUPPLY_REQUESTS,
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
import { countUp, easeOutCubic, indian, inr, money, span, western } from "./format";
import {
  AddOn,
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
  u,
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
/** When the sites start the day ("8:00 am"), the store's morning count */
const SITE_START = HOURS.sites.split(", ")[1].split(" to ")[0];

/** A quantity in its unit: bags and metres whole with Indian grouping, tonnes and cubic metres to one decimal */
const qty = (n: number, unit: string) => (unit === "bags" || unit === "m" || unit === "boxes" || unit === "m²" ? `${indian(n)} ${unit}` : `${n.toFixed(1)} ${unit}`);
/** Rupees, or dirhams with two decimals (rule 3: tables) */
const amt = (n: number, cur: "INR" | "AED") => money(n, cur);
/** The same in a list or on a card, where dirhams go whole (as Today's cards print them) */
const amtShort = (n: number, cur: "INR" | "AED") => (cur === "AED" ? `AED ${western(n)}` : inr(n));

/** A sheet takes the keyboard when it opens (the viewer only), and Escape closes it */
const sheetFocus = (el: HTMLElement | null) => {
  if (el && !el.contains(document.activeElement)) el.focus({ preventScroll: true });
};
const escapeTo = (fn?: () => void) => (fn ? (e: KeyboardEvent) => e.key === "Escape" && (e.preventDefault(), fn()) : undefined);

/** The page body as a box the tour can zoom to (Page takes no data attribute, so a quiet layer marks it) */
function PageBox() {
  return <span className={x.pageBox} data-box="page" aria-hidden />;
}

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
const STEP_WORD: Record<StepState, string> = { done: "Done", wait: "Waiting", todo: "Next" };
function Step({ state, title, sub, across }: { state: StepState; title: ReactNode; sub?: ReactNode; across?: boolean }) {
  const I = state === "done" ? CircleCheck : state === "wait" ? Clock : CircleDashed;
  return (
    <li className={cx(across ? x.stepX : x.step, toneClass(STEP_TONE[state]))}>
      <span className={x.stepDot}>
        <I aria-hidden strokeWidth={2.2} />
        <span className={kitStyles.srOnly}>{STEP_WORD[state]}</span>
      </span>
      <span className={x.stepText}>
        <b>{title}</b>
        {sub && <span>{sub}</span>}
      </span>
    </li>
  );
}

/** Filter chips (rule 5): the chosen chip solid, the rest outline; buttons with a handler, inert without */
type FilterItem<T extends string> = { id: T; label: string; n?: number; addOn?: boolean };
function Filters<T extends string>({ items, value, onChange, label, id, style }: { items: readonly FilterItem<T>[]; value: T; onChange?: (id: T) => void; label: string; id?: string; style?: CSSProperties }) {
  return (
    <div className={x.filters} role={onChange ? "group" : undefined} aria-label={onChange ? label : undefined} data-box={id} style={style}>
      {items.map((it) => {
        const on = it.id === value;
        const body = (
          <>
            {it.label}
            {it.n !== undefined && <b>{it.n}</b>}
            {it.addOn && <AddOn />}
          </>
        );
        return onChange ? (
          <button key={it.id} type="button" className={cx(x.filter, on && x.filterOn)} aria-pressed={on} onClick={() => onChange(it.id)}>
            {body}
          </button>
        ) : (
          <span key={it.id} className={cx(x.filter, on && x.filterOn)}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

/** A column that holds a control (a stepper, a tick) and not text: its cells never clip and never draw an ellipsis */
type BoxColumn<R> = Column<R> & { ctl?: boolean };

/**
 * The kit's table, drawn with the kit's own classes, plus a box and a class per row (the kit Table takes neither):
 * the tour zooms to a row, and a status row carries its tint (the cement row in amber)
 */
function BoxTable<R>({
  cols,
  rows,
  rowKey,
  active,
  onRow,
  dense,
  label,
  rowBox,
  rowClass,
  className,
  id,
}: {
  cols: readonly BoxColumn<R>[];
  rows: readonly R[];
  rowKey: (row: R, i: number) => string;
  active?: string;
  onRow?: (key: string) => void;
  dense?: boolean;
  label: string;
  rowBox?: (row: R) => string | undefined;
  rowClass?: (row: R) => string | undefined;
  className?: string;
  id?: string;
}) {
  const al = (c: BoxColumn<R>) => cx(c.align === "right" ? kitStyles.right : c.align === "center" ? kitStyles.center : undefined, c.ctl && x.ctl);
  return (
    <table className={cx(kitStyles.table, dense && kitStyles.tableDense, className)} aria-label={label} data-box={id}>
      <colgroup>
        {cols.map((c) => (
          <col key={c.key} style={{ width: typeof c.w === "number" ? u(c.w) : c.w }} />
        ))}
      </colgroup>
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c.key} scope="col" className={al(c)}>
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => {
          const key = rowKey(r, i);
          return (
            <tr
              key={key}
              className={cx(key === active && kitStyles.rowOn, onRow && kitStyles.rowLive, rowClass?.(r))}
              data-box={rowBox?.(r)}
              onClick={onRow ? () => onRow(key) : undefined}
              onKeyDown={onRow ? (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onRow(key)) : undefined}
              tabIndex={onRow ? 0 : undefined}
              aria-current={key === active ? "true" : undefined}
            >
              {cols.map((c) => (
                <td key={c.key} className={al(c)}>
                  {c.cell(r, i)}
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

const ruleOf = (id: string) => RULES.find((r) => r.id === id);
/** A toast in the tab row, top right, where it covers nothing */
const TOAST_AT: CSSProperties = { top: u(8), bottom: "auto", left: "auto", right: 0, transform: "none" };

/* ═══════════════════════════════ 8. Procurement and stock ═══════════════════════════════ */

export type ProcTab = "requests" | "compare" | "pos" | "grn" | "stock" | "check";
export type QuoteId = Quote["id"];
export type ReqFilter = "all" | "open" | "ordered" | "received";
export type PoFilter = "all" | "waiting" | "sent" | "received";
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
  /** the requests list's filter chip */
  reqs: ReqFilter;
  /** the POs list's filter chip */
  pos: PoFilter;
  toast: string | null;
};
export type ProcurementAction =
  | { type: "tab"; tab: ProcTab }
  | { type: "pick"; id: QuoteId }
  | { type: "note" }
  | { type: "send" }
  | { type: "trend"; open?: boolean }
  | { type: "reqs"; f: ReqFilter }
  | { type: "pos"; f: PoFilter };

export const PROCUREMENT_DEFAULT: ProcurementState = { tab: "compare", pick: QUOTE_PICK.id, note: false, sent: false, trend: false, reqs: "all", pos: "all", toast: null };

const quoteOf = (id: QuoteId) => QUOTES.find((q) => q.id === id) ?? QUOTES[QUOTES.length - 1];
/** The PO's value for a supplier: the request's tonnes at its landed rate (PO-2026-1187's own figure for the pick) */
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

/** The PO for MR-0418 as the state has it: PO-2026-1187 for the pick, or its redraft for another supplier */
function currentPo(s: ProcurementState) {
  const q = quoteOf(s.pick);
  const changed = s.pick !== QUOTE_PICK.id;
  const status = s.sent ? "Sent" : needsNote(s) ? "Draft, needs a note" : "Waiting for approval";
  const tone: Tone = s.sent ? "blue" : needsNote(s) ? "slate" : "amber";
  return { id: changed ? PO_REDRAFT.id : PO_1187.id, q, amount: poAmount(q), changed, status, tone };
}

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
      const po = currentPo(s);
      return { ...s, sent: true, toast: `${po.id} sent to ${nameOf(po.q)} on WhatsApp (AR-32)` };
    }
    case "trend": {
      const open = a.open ?? !s.trend;
      return open === s.trend && s.tab === "check" ? s : { ...s, tab: "check", trend: open, toast: null };
    }
    case "reqs":
      return a.f === s.reqs ? s : { ...s, reqs: a.f };
    case "pos":
      return a.f === s.pos ? s : { ...s, pos: a.f };
  }
}

/**
 * Camera targets on the 1280 x 760 canvas. Each is its element's data-box rectangle, measured on the screens stage
 * (/dev/proposal-tour?kit=construction&view=screens) on 11 Oct 2026, after the review's layout fixes. Measure again after any
 * layout change: the tour aims its camera with these.
 */
export const PROCUREMENT_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 84, w: 1040, h: 34 },
  request: { x: 224, y: 130, w: 688, h: 124 },
  compare: { x: 224, y: 266, w: 688, h: 482 },
  "q-A": { x: 372, y: 330, w: 167, h: 328 },
  "q-B": { x: 549, y: 330, w: 167, h: 328 },
  "q-C": { x: 727, y: 330, w: 167, h: 328 },
  reason: { x: 242, y: 658, w: 652, h: 77 },
  check: { x: 928, y: 130, w: 336, h: 238 },
  "chk-cement": { x: 938, y: 194, w: 316, h: 65 },
  po: { x: 928, y: 380, w: 336, h: 368 },
  sendBtn: { x: 1055, y: 697, w: 191, h: 36 },
};

/* ———————————————— procurement: the comparison ———————————————— */

const minLanded = Math.min(...QUOTES.map((q) => q.landed));
const maxCredit = Math.max(...QUOTES.map((q) => q.credit));
const minDays = Math.min(...QUOTES.map((q) => q.days));
const maxRating = Math.max(...QUOTES.map((q) => q.rating));

type CmpRow = { key: string; label: string; h: number; cell: (q: Quote) => ReactNode; best?: (q: Quote) => boolean };
const CMP_ROWS: readonly CmpRow[] = [
  { key: "landed", label: "Landed rate, a tonne", h: 52, cell: (q) => <span className={x.qBig}>{inr(q.landed)}</span>, best: (q) => q.landed === minLanded },
  { key: "rate", label: "Rate and freight", h: 34, cell: (q) => (q.freight ? `${inr(q.rate)} + ${inr(q.freight)}` : `${inr(q.rate)}, freight in`) },
  { key: "total", label: `For ${MR_0418.total} t`, h: 34, cell: (q) => inr(poAmount(q)) },
  { key: "credit", label: "Credit", h: 34, cell: (q) => `${q.credit} days`, best: (q) => q.credit === maxCredit },
  { key: "days", label: "Delivers in", h: 34, cell: (q) => `${q.days} days`, best: (q) => q.days === minDays },
  {
    key: "rating",
    label: "Rating",
    h: 34,
    cell: (q) => (
      <>
        <Star className={x.star} aria-hidden strokeWidth={1.6} />
        {q.rating.toFixed(1)} of 5
      </>
    ),
    best: (q) => q.rating === maxRating,
  },
];
const HEAD_H = 56;
const PICK_H = 50;

function RequestStrip({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const used = MR_0418.total / MR_0418.boqLeft;
  return (
    <section className={cx(kitStyles.card, x.req)} data-box="request" style={{ ...rise(p, 0.02), ...ringFor(cue, "request") }}>
      <div className={x.reqLeft}>
        <span className={x.reqKicker}>
          <b>{MR_0418.id}</b>
          {MR_0418.project}, {PROJECTS["P-102"].place} · {FASIL.name}, {MR_0418.date}
        </span>
        <div className={x.reqTitleRow}>
          <p className={x.reqTitle}>
            {MR_0418.lines[0].item.split(", ")[0]}, {MR_0418.total} t
          </p>
          <Chip tone="amber">Needed by {MR_0418.needBy}</Chip>
        </div>
        <p className={x.reqFor}>For the {MR_0418.forWhat}</p>
        <div className={x.sizes}>
          {MR_0418.lines.map((l) => (
            <span key={l.item} className={x.size}>
              {l.item.split(", ")[1]} <b>{l.t.toFixed(1)} t</b>
            </span>
          ))}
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
          <span className={cx(x.qCell, x.qHead)} style={{ height: u(HEAD_H) }} />
          {CMP_ROWS.map((r) => (
            <span key={r.key} className={x.qCell} style={{ height: u(r.h) }}>
              {r.label}
            </span>
          ))}
        </div>
        {QUOTES.map((q) => {
          const picked = q.id === s.pick;
          return (
            <div key={q.id} className={cx(x.qCol, picked && x.qOn)} data-box={`q-${q.id}`} style={ringFor(cue, `q-${q.id}`)} aria-label={`${q.supplier}${picked ? ", picked" : ""}`} role="group">
              <span className={cx(x.qCell, x.qHead)} style={{ height: u(HEAD_H) }}>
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
                  <span key={r.key} className={cx(x.qCell, best && x.qBest)} style={{ height: u(r.h) }}>
                    {r.cell(q)}
                    {best && <CircleCheck aria-label="Best in the row" strokeWidth={2.2} />}
                  </span>
                );
              })}
              <span className={cx(x.qCell, x.qPick)} style={{ height: u(PICK_H) }}>
                {picked ? (
                  <Btn kind="primary" small icon={CircleCheck}>
                    Picked
                  </Btn>
                ) : s.sent ? (
                  <span className={x.pickOff}>Not picked</span>
                ) : (
                  <Btn kind="ghost" small onClick={on ? () => on({ type: "pick", id: q.id }) : undefined} label={`Pick ${q.supplier}`}>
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

/* ———————————————— procurement: the side (the material check, then the PO with the one main action) ———————————————— */

const LIMIT_NOTE = PO_1187.note.replace(/^Plus GST\.\s*/, "").replace(/\.$/, "");

function PoCard({ s, on, p, cue }: { s: ProcurementState; on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const po = currentPo(s);
  const blocked = needsNote(s);
  const send = on && !blocked && !s.sent ? () => on({ type: "send" }) : undefined;
  return (
    <Card
      className={x.po}
      title={po.id}
      sub={po.changed ? `${nameOf(po.q)} · replaces ${PO_REDRAFT.replaces}` : `${nameOf(po.q)} · from ${MR_0418.id}, ${MR_0418.project}`}
      action={<Chip tone={s.sent ? "green" : blocked ? "slate" : "amber"}>{s.sent ? "Sent" : blocked ? "Draft" : "Waiting"}</Chip>}
      id="po"
      style={{ ...rise(p, 0.1), ...ringFor(cue, "po") }}
    >
      <div className={x.poFig}>
        {inr(countUp(po.amount, p))}
        <span>plus GST</span>
      </div>
      <p className={x.poLine}>
        {MR_0418.total} t × {inr(po.q.landed)} a tonne, landed
      </p>
      <ol className={x.steps}>
        <Step state="done" title={`Raised by ${MUNEER.name}`} sub={`From ${FASIL.name}'s request, ${MR_0418.date}`} />
        <Step state={s.sent ? "done" : blocked ? "todo" : "wait"} title={s.sent ? `Approved by ${ANIL.name}` : blocked ? `Your note, then ${ANIL.name}` : PO_1187.status} sub={`${LIMIT_NOTE}${s.sent ? " (sample: at once)" : ""}`} />
        <Step state={s.sent ? "done" : "todo"} title={s.sent ? `Sent to ${nameOf(po.q)} on WhatsApp` : "Send to the supplier on WhatsApp"} sub={s.sent ? `${TODAY.time} · rule AR-32 · PDF attached` : "Rule AR-32 sends it once approved"} />
        <Step state="todo" title="Delivery and GRN" sub={`Due by ${MR_0418.needBy} · AR-33 reminds the day before`} />
      </ol>
      <div className={x.poFoot}>
        <span className={x.hint}>{blocked ? "Add a note on the comparison first." : s.sent ? "Approved and on its way." : `${ANIL.name} approves on his phone.`}</span>
        <Btn kind={s.sent ? "soft" : "primary"} icon={s.sent ? CircleCheck : Send} onClick={send} id="sendBtn" style={{ ...(blocked ? { opacity: 0.45 } : null), ...ringFor(cue, "sendBtn") }}>
          {s.sent ? "PO sent" : "Send PO on WhatsApp"}
        </Btn>
      </div>
    </Card>
  );
}

const CHECK_MAX = Math.max(...MATERIAL_CHECK.flatMap((m) => [m.pct, m.allowedPct])) * 1.15;
const CHECK_TO = CEMENT_TREND[CEMENT_TREND.length - 1].week;
const checkKey = (item: string) => `chk-${item.split(" ")[0].toLowerCase()}`;
const METER_COLOR: Partial<Record<Tone, string>> = { amber: TONES.amber.solid, green: TONES.green.solid, slate: TONES.slate.solid };
const TONE_INK: Partial<Record<Tone, string>> = { amber: x.warnInk, green: x.good, slate: x.muted };

function Meter({ pct, limit, tone, k = 1 }: { pct: number; limit: number; tone: Tone; k?: number }) {
  return (
    <span className={x.meter} role="img" aria-label={`${pct}% over need, limit ${limit}%`}>
      <i style={{ width: `${((pct / CHECK_MAX) * 100 * k).toFixed(1)}%`, background: METER_COLOR[tone] }} />
      <em style={{ left: `calc(${((limit / CHECK_MAX) * 100).toFixed(1)}% - var(--cku))` }} aria-hidden />
    </span>
  );
}

function CheckMini({ on, p, cue }: { on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const reveal = cueK(cue, "amber", 1);
  const grow = easeOutCubic(span(p, 0.15, 0.85));
  return (
    <Card
      className={x.mc}
      title="Material check, P-101"
      sub={`Whole project ${CHECK_TO} · AR-36`}
      action={
        <Btn kind="ghost" small iconRight={ArrowRight} onClick={on ? () => on({ type: "trend", open: true }) : undefined}>
          Open
        </Btn>
      }
      id="check"
      style={{ ...rise(p, 0.1), ...ringFor(cue, "check") }}
    >
      <ul className={x.mcList}>
        {MATERIAL_CHECK.map((m) => {
          const over = "overLimit" in m;
          /* before the tour's reveal the over-limit row is neutral, never green */
          const tone: Tone = over ? (reveal > 0.5 ? "amber" : "slate") : "green";
          return (
            <li key={m.item} className={x.mcRow} data-box={checkKey(m.item)} style={{ ...(over ? { background: `rgb(255 243 214 / ${reveal})` } : null), ...ringFor(cue, checkKey(m.item)) }}>
              <div className={x.mcTop}>
                <b>{m.item}</b>
                <span className={TONE_INK[tone]}>
                  {m.pct}% over need <em>· limit {m.allowedPct}%</em>
                </span>
              </div>
              <Meter pct={m.pct} limit={m.allowedPct} tone={tone} k={grow} />
              {over && (
                <div className={x.mcFoot}>
                  <b className={tone === "amber" ? x.warnInk : undefined}>{m.overLimit} bags over the limit</b>
                  <span>about {inr(m.value)}</span>
                </div>
              )}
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
      style={rise(p, 0.1)}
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
            <span className={x.meter} role="img" aria-label={`${g.received} of ${g.ordered} ${g.unit} received`}>
              <i style={{ width: `${((g.received / g.ordered) * 100 * easeOutCubic(span(p, 0.15, 0.85))).toFixed(1)}%`, background: g.short ? TONES.amber.solid : TONES.green.solid }} />
            </span>
            <div className={x.mcFoot}>
              <span>{g.when}</span>
              <span>{g.short ? "Supplier told (AR-34)" : "Three-way match"}</span>
            </div>
          </li>
        ))}
      </ul>
      <p className={cx(x.hint, x.pushDown)}>Each delivery note updates the store&apos;s stock.</p>
    </Card>
  );
}

/* ———————————————— procurement: requests ———————————————— */

type Req = (typeof SUPPLY_REQUESTS)[number];
const REQ_STATES = ["open", "ordered", "received"] as const;
const REQ_LABEL: Record<ReqFilter, string> = { all: "All", open: "Open", ordered: "Ordered", received: "Received" };
/** A request as the state has it: MR-0418 is ordered once its PO is sent */
function reqNow(r: Req, s: ProcurementState) {
  if (r.id !== MR_0418.id) return { state: r.state as (typeof REQ_STATES)[number], status: r.status as string, tone: r.tone, po: "po" in r ? r.po : undefined };
  const po = currentPo(s);
  return { state: s.sent ? ("ordered" as const) : ("open" as const), status: s.sent ? "PO sent" : po.status === "Draft, needs a note" ? "PO draft" : r.status, tone: s.sent ? ("blue" as Tone) : po.tone, po: po.id };
}
const openRequests = (s: ProcurementState) => SUPPLY_REQUESTS.filter((r) => reqNow(r, s).state === "open").length;

function RequestsTab({ s, on, p, cue }: { s: ProcurementState; on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const po = currentPo(s);
  const rows = SUPPLY_REQUESTS.filter((r) => s.reqs === "all" || reqNow(r, s).state === s.reqs);
  const chips: FilterItem<ReqFilter>[] = (["all", ...REQ_STATES] as const).map((f) => ({ id: f, label: REQ_LABEL[f], n: f === "all" ? SUPPLY_REQUESTS.length : SUPPLY_REQUESTS.filter((r) => reqNow(r, s).state === f).length }));
  const supplierOf = (poId?: string) => (poId === po.id ? po.q.supplier : POS.find((o) => o.id === poId)?.supplier);
  const cols: Column<Req>[] = [
    { key: "id", label: "Request", w: 104, cell: (r) => <Cell main={r.id} sub={r.date} /> },
    { key: "what", label: "Item", cell: (r) => <Cell main={r.what} sub={`${r.project} · ${r.by}`} /> },
    {
      key: "po",
      label: "PO",
      w: 170,
      cell: (r) => {
        const n = reqNow(r, s);
        return n.po ? <Cell main={n.po} sub={supplierOf(n.po)} /> : <span className={x.muted}>No PO yet</span>;
      },
    },
    {
      key: "status",
      label: "Status",
      w: 158,
      cell: (r) => {
        const n = reqNow(r, s);
        return <Chip tone={n.tone}>{n.status}</Chip>;
      },
    },
  ];
  const q = po.q;
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card className={x.grow} title="Material requests" sub="From the sites · each one checks the BOQ before any quote" id="requests" style={{ ...rise(p, 0.02), ...ringFor(cue, "requests") }}>
        <Filters items={chips} value={s.reqs} onChange={on ? (f) => on({ type: "reqs", f }) : undefined} label="Show requests" />
        {rows.length ? (
          <BoxTable cols={cols} rows={rows} rowKey={(r) => r.id} active={MR_0418.id} rowClass={() => x.tallRow} label="Material requests" />
        ) : (
          <p className={x.empty}>No requests here. Pick another chip to see the rest.</p>
        )}
      </Card>
      <Card title={`${MR_0418.id}, step by step`} sub={`${MR_0418.lines[0].item.split(", ")[0]}, ${MR_0418.total} t for ${MR_0418.project}`} style={rise(p, 0.05)}>
        <ol className={x.stepsX}>
          <Step across state="done" title={`Raised by ${FASIL.name}`} sub={`${MR_0418.date}, BOQ ok`} />
          <Step across state="done" title={`${QUOTES.length} quotes in`} sub={QUOTES.map((o) => o.id).join(", ")} />
          <Step across state="done" title={`${nameOf(q)} picked`} sub={`${inr(q.landed)} a tonne`} />
          <Step across state={s.sent ? "done" : "wait"} title={po.id} sub={s.sent ? "Approved and sent" : po.status} />
          <Step across state="todo" title="Delivery and GRN" sub={`Due by ${MR_0418.needBy}`} />
        </ol>
      </Card>
    </div>
  );
}

/* ———————————————— procurement: POs ———————————————— */

type PoRow = { id: string; what: string; project: string; supplier: string; amount: number; status: string; tone: Tone; group: Exclude<PoFilter, "all"> };
const PO_GROUP: Record<string, PoRow["group"]> = { Sent: "sent", Received: "received" };
const PO_LABEL: Record<PoFilter, string> = { all: "All", waiting: "Waiting", sent: "Sent", received: "Received" };

function poRows(s: ProcurementState): PoRow[] {
  const po = currentPo(s);
  return POS.map((r) =>
    r.id === PO_1187.id
      ? { id: po.id, what: r.what, project: r.project, supplier: po.q.supplier, amount: po.amount, status: po.status, tone: po.tone, group: s.sent ? "sent" : "waiting" }
      : { id: r.id, what: r.what, project: r.project, supplier: r.supplier, amount: r.amount, status: r.status, tone: r.tone, group: PO_GROUP[r.status] ?? "waiting" },
  );
}

function PosTab({ s, on, p }: { s: ProcurementState; on?: (a: ProcurementAction) => void; p: number }) {
  const all = poRows(s);
  const rows = all.filter((r) => s.pos === "all" || r.group === s.pos);
  const chips: FilterItem<PoFilter>[] = (["all", "waiting", "sent", "received"] as const).map((f) => ({ id: f, label: PO_LABEL[f], n: f === "all" ? all.length : all.filter((r) => r.group === f).length }));
  const cols: Column<PoRow>[] = [
    { key: "id", label: "PO", w: 132, cell: (r) => <Cell main={r.id} sub={r.project} /> },
    { key: "what", label: "Item", cell: (r) => <Cell main={r.what} sub={r.supplier} /> },
    { key: "amount", label: "Amount", w: 108, align: "right", cell: (r) => <b>{inr(r.amount)}</b> },
    { key: "status", label: "Status", w: 176, cell: (r) => <Chip tone={r.tone}>{r.status}</Chip> },
  ];
  const rules = RULES.filter((r) => r.group === "Procurement");
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card title="Purchase orders" sub={`The last ${all.length}, newest first · amounts before GST`} style={rise(p, 0.02)}>
        <Filters items={chips} value={s.pos} onChange={on ? (f) => on({ type: "pos", f }) : undefined} label="Show purchase orders" />
        {rows.length ? <BoxTable cols={cols} rows={rows} rowKey={(r) => r.id} active={currentPo(s).id} label="Purchase orders" /> : <p className={x.empty}>No orders here. Pick another chip to see the rest.</p>}
      </Card>
      <Card className={x.grow} title="What runs on its own" sub={`${rules.length} purchase rules, from Automations`} style={rise(p, 0.06)}>
        <div className={x.rules}>
          {rules.map((r) => {
            const runs = (r.runsToday ?? 0) + (r.id === "AR-32" && s.sent ? 1 : 0);
            const last = r.id === "AR-32" && s.sent ? TODAY.time : r.lastRun;
            return (
              <div key={r.id} className={x.ruleRow}>
                <span className={x.ruleId}>{r.id}</span>
                <span className={x.ruleText}>
                  <b>{r.name}</b>
                  <span>{r.when}</span>
                </span>
                <span className={x.ruleRun}>
                  {runs ? <b>{runs} today</b> : <span>Last run</span>}
                  <span>{last ?? "Not yet"}</span>
                </span>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

/* ———————————————— procurement: deliveries ———————————————— */

/** The delivery slip's photo, drawn (a sample picture, not a real slip) */
function SlipArt() {
  return (
    <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="150" fill="#E9E5DC" />
      <rect x="0" y="108" width="320" height="42" fill="#D9D3C6" />
      <g transform="rotate(-4 160 72)">
        <rect x="92" y="16" width="140" height="112" rx="3" fill="#FFFFFF" stroke="#D6D0C4" />
        <rect x="104" y="28" width="58" height="7" rx="2" fill="#8D99AE" />
        <rect x="190" y="27" width="30" height="9" rx="2" fill="#C9372C" opacity="0.7" />
        {[46, 56, 66, 76, 86, 96].map((y, i) => (
          <g key={y}>
            <rect x="104" y={y} width={i % 2 ? 70 : 84} height="4" rx="2" fill="#C9CDD5" />
            <rect x="196" y={y} width="24" height="4" rx="2" fill="#AEB8C8" />
          </g>
        ))}
        <path d="M168 112c6-8 12 6 18-2s10 4 16-3" fill="none" stroke="#2457D6" strokeWidth="2" strokeLinecap="round" />
      </g>
      <g opacity="0.85">
        <rect x="246" y="78" width="54" height="42" rx="3" fill="#B8AE9C" />
        <rect x="250" y="70" width="46" height="12" rx="3" fill="#C7BDAA" />
        <rect x="18" y="84" width="50" height="36" rx="3" fill="#C2B8A6" />
        <rect x="22" y="76" width="42" height="12" rx="3" fill="#CFC6B4" />
      </g>
    </svg>
  );
}

const GPS = RA05_PHOTOS.gps;
/**
 * GRN-0609's two photos of the short load. Their times and initials are the ones AR-34 sent the supplier
 * (SHORT_DELIVERY_PHOTOS, which the Automations preview prints too), so the two screens say the same.
 */
const SHORT_PHOTOS = GRN0609_PHOTOS.photos.map((ph, i) => ({ what: ph.what, at: SHORT_DELIVERY_PHOTOS.photos[i]?.at ?? ph.at, by: SHORT_DELIVERY_PHOTOS.stamp }));

/** A photo of the M-sand load or its heap, drawn (a sample picture) */
function SandArt({ heap }: { heap?: boolean }) {
  return (
    <svg viewBox="0 0 160 96" preserveAspectRatio="xMidYMid slice" aria-hidden className={x.shotArt}>
      <rect width="160" height="96" fill="#DCD6CA" />
      <rect y="66" width="160" height="30" fill="#CFC7B8" />
      {heap ? (
        <>
          <path d="M18 78C40 40 70 30 92 34c24 4 40 26 52 44z" fill="#B49B78" />
          <path d="M40 60c14-10 30-14 44-12" stroke="#C9B391" strokeWidth="3" fill="none" strokeLinecap="round" />
          <rect x="112" y="40" width="4" height="38" fill="#5B6270" />
          <rect x="100" y="38" width="28" height="6" rx="2" fill="#FFB81C" />
        </>
      ) : (
        <>
          <rect x="22" y="34" width="96" height="34" rx="3" fill="#8D99AE" />
          <path d="M26 36c16-14 52-18 88-2v4H26z" fill="#B49B78" />
          <rect x="118" y="42" width="24" height="26" rx="3" fill="#6B7487" />
          <circle cx="44" cy="72" r="8" fill="#2B3240" />
          <circle cx="100" cy="72" r="8" fill="#2B3240" />
          <circle cx="132" cy="72" r="8" fill="#2B3240" />
        </>
      )}
    </svg>
  );
}

function GrnTab({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const [ok, short] = GRNS;
  const ar34 = PREVIEWS["AR-34"];
  /** when the slip was photographed: the site report's own photo of it, else the delivery's time ("Today, 10:05 am") */
  const slipAt = SITE_PHOTOS.find((ph) => ph.what.includes(ok.id))?.at ?? ok.when.split(", ").pop() ?? ok.when;
  const store = P101_STORE.find((r) => r.item === ok.item);
  return (
    <div className={x.grnGrid}>
      <Card title={ok.id} sub={`${ok.project} · ${ok.when}`} action={<Chip tone="green">{`${ok.received} of ${ok.ordered} ${ok.unit}`}</Chip>} id="grn-ok" style={{ ...rise(p, 0.02), ...ringFor(cue, "grn-ok") }}>
        <div className={cx(x.fill, x.grow)}>
          <div className={x.slip}>
            <SlipArt />
            <span className={x.stamp}>
              <MapPin aria-hidden strokeWidth={2} />
              {slipAt} · {GPS} · {SITE_REPORT.initials}
            </span>
            <span className={x.slipTag}>Delivery slip, photo</span>
          </div>
          <dl className={x.dl}>
            <div>
              <dt>{ok.item}</dt>
              <dd>
                {ok.received} {ok.unit} · {inr(ok.value)}
              </dd>
            </div>
            <div>
              <dt>Received by</dt>
              <dd>
                {SITE_REPORT.by}, {slipAt} · synced {ok.synced}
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
          <div className={x.matchBlock}>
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
          {store && (
            <p className={x.hint}>
              In the P-101 store now: <b>{qty(store.qty, store.unit)}</b>, with today&apos;s use taken off.
            </p>
          )}
        </div>
      </Card>
      <Card title={short.id} sub={`${short.project} · ${short.when} · ${short.po}`} action={<Chip tone="amber">{`${qty(short.short, short.unit)} short`}</Chip>} id="grn-short" style={{ ...rise(p, 0.05), ...ringFor(cue, "grn-short") }}>
        <div className={cx(x.fill, x.grow)}>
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
          <div className={x.shots}>
            {SHORT_PHOTOS.map((ph, i) => (
              <span key={ph.what} className={x.shot} role="img" aria-label={`Sample photo, a drawing: ${ph.what.toLowerCase()}, ${ph.at}, GPS, ${ph.by}`}>
                <SandArt heap={i === 1} />
                <span className={x.shotTag} aria-hidden>
                  {ph.what}
                </span>
                <span className={x.stampBar} aria-hidden>
                  <span>{ph.at}</span>
                  <span>
                    <MapPin strokeWidth={2.2} />
                    GPS
                  </span>
                  <b>{ph.by}</b>
                </span>
              </span>
            ))}
          </div>
          <WhatsAppThread name={ar34.to} sub={`Rule ${ar34.rule} · WhatsApp preview`} day={short.when}>
            <WhatsAppBubble dir="out" time={short.synced.split(", ")[1]} status="read" attach={{ name: `${ar34.photos} photos`, meta: "The load and the heap", kind: "IMG" }}>
              {ar34.texts.en}
            </WhatsAppBubble>
          </WhatsAppThread>
          <Panel tone="amber" icon={Clock} title="No reply yet" className={x.pushDown}>
            It stays in today&apos;s follow-ups until the balance comes or the bill is fixed.
          </Panel>
        </div>
      </Card>
    </div>
  );
}

/* ———————————————— procurement: stock ———————————————— */

function StockTab({ p }: { p: number }) {
  type R = (typeof P101_STORE)[number];
  const cement = P101_STORE[0];
  const cols: Column<R>[] = [
    { key: "item", label: "Item", cell: (r) => <b style={{ fontWeight: 500 }}>{r.item}</b> },
    { key: "qty", label: "In store", w: 128, align: "right", cell: (r) => (r.qty ? <b>{qty(r.qty, r.unit)}</b> : <Chip tone="orange">None</Chip>) },
    {
      key: "note",
      label: "Note",
      w: 316,
      cell: (r) =>
        r === cement ? `${cement.start} at ${SITE_START} + ${cement.in} in (${GRNS[0].id}), less ${cement.used} used` : "note" in r ? r.note : <span className={x.muted}>Counted at {SITE_START}</span>,
    },
  ];
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card title="P-101 store now" sub={`${PROJECTS["P-101"].name} · stock moves with each GRN and issue slip`} style={rise(p, 0.02)}>
        <BoxTable cols={cols} rows={P101_STORE} rowKey={(r) => r.item} active={cement.item} label="P-101 store" />
      </Card>
      <div className={cx(x.row, x.grow)}>
        <Card className={x.grow} title="Cement today" sub={`How the ${indian(cement.qty)} ${cement.unit} add up`} style={rise(p, 0.05)}>
          <div className={x.flow}>
            <span className={x.flowBox}>
              <span>At {SITE_START}</span>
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
              <span>In store</span>
              <b>{cement.qty}</b>
            </span>
          </div>
          <p className={x.hint} style={{ marginTop: u(10) }}>
            In {cement.unit}. Used today comes from {SITE_REPORT.by}&apos;s site report; every issue feeds the material check.
          </p>
        </Card>
        <Card title="Returnables" sub="Shuttering out on sites" style={{ width: u(236), flex: "none", ...rise(p, 0.08) }}>
          <div className={x.retList}>
            {RETURNABLES.map((r) => (
              <span key={r.item} className={x.retItem}>
                <span>
                  {r.item}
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

/* ———————————————— procurement: the material check ———————————————— */

/** How many weeks in a row the cement figure has gone up, to the last Monday run */
const RISES = (() => {
  let n = 0;
  for (let i = CEMENT_TREND.length - 1; i > 0 && CEMENT_TREND[i].pct > CEMENT_TREND[i - 1].pct; i--) n++;
  return n;
})();

/** The cement row's weekly trend: % over need each Monday, the limit as a dashed line */
function CementTrend({ p, w = 620, h = 270 }: { p: number; w?: number; h?: number }) {
  const limit = MATERIAL_CHECK[0].allowedPct;
  const max = Math.ceil(Math.max(...CEMENT_TREND.map((t) => t.pct), limit) + 1);
  const padL = 34;
  const padB = 26;
  const padT = 26;
  const ih = h - padB - padT;
  const gw = (w - padL) / CEMENT_TREND.length;
  const bw = Math.min(48, gw * 0.46);
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const Y = (v: number) => padT + ih - (v / max) * ih;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: u(w), height: u(h), display: "block" }} role="img" aria-label={`Cement, % over need each week: ${CEMENT_TREND.map((t) => `${t.week} ${t.pct}%`).join(", ")}; limit ${limit}% (sample)`}>
      {Array.from({ length: max + 1 }, (_, i) => i).map((v) => (
        <g key={v}>
          <line x1={padL} x2={w} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "#DAD6CE" : "#EFEDE8"} strokeWidth="1" />
          <text x={padL - 8} y={Y(v) + 4} textAnchor="end" fontSize="11" fill="#5B6270">
            {v}%
          </text>
        </g>
      ))}
      <line x1={padL} x2={w} y1={Y(limit)} y2={Y(limit)} stroke="#15181E" strokeWidth="1.4" strokeDasharray="5 4" />
      <rect x={padL + 4} y={Y(limit) - 21} width="74" height="17" rx="4" fill="#15181E" />
      <text x={padL + 41} y={Y(limit) - 9} textAnchor="middle" fontSize="11" fontWeight="600" fill="#FFFFFF">
        Limit {limit}%
      </text>
      {CEMENT_TREND.map((t, i) => {
        const bh = (t.pct / max) * ih * grow;
        const cx0 = padL + gw * i + gw / 2;
        const over = t.pct > limit;
        const last = i === CEMENT_TREND.length - 1;
        return (
          <g key={t.week}>
            <rect x={cx0 - bw / 2} y={padT + ih - bh} width={bw} height={bh} rx="5" fill={over ? TONES.amber.solid : "#2457D6"} />
            <text x={cx0} y={padT + ih - bh - 7} textAnchor="middle" fontSize="12" fontWeight="600" fill={over ? TONES.amber.ink : "#15181E"} stroke="#FFFFFF" strokeWidth="4" strokeLinejoin="round" paintOrder="stroke">
              {t.pct}%
            </text>
            <text x={cx0} y={h - 7} textAnchor="middle" fontSize="11" fill={last ? "#15181E" : "#5B6270"} fontWeight={last ? 600 : 400}>
              {t.week}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CheckTab({ s, on, p, cue }: { s: ProcurementState; on?: (a: ProcurementAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  type R = (typeof MATERIAL_CHECK)[number];
  const c = MATERIAL_CHECK[0];
  const cols: Column<R>[] = [
    {
      key: "item",
      label: "Material",
      cell: (r) => (
        <Cell
          main={r.item}
          sub={
            "overLimit" in r ? (
              <span className={x.trendCue}>
                <TrendingUp aria-hidden strokeWidth={2} />
                {s.trend ? "Trend open below" : "See the weekly trend"}
              </span>
            ) : undefined
          }
        />
      ),
    },
    { key: "need", label: "Need (BOQ)", w: 104, align: "right", cell: (r) => qty(r.need, r.unit) },
    { key: "issued", label: "Issued", w: 100, align: "right", cell: (r) => qty(r.issued, r.unit) },
    { key: "over", label: "Over", w: 72, align: "right", cell: (r) => <b>{`${r.pct}%`}</b> },
    { key: "limit", label: "Limit", w: 64, align: "right", cell: (r) => `${r.allowedPct}%` },
    { key: "status", label: "Status", w: 148, cell: (r) => ("overLimit" in r ? <Chip tone="amber">{`${r.overLimit} bags over`}</Chip> : <Chip tone="green">Within the limit</Chip>) },
  ];
  const allowedTo = c.need + c.allowed;
  const lo = Math.floor((c.need * 0.97) / 10) * 10;
  const hi = Math.ceil((c.issued * 1.01) / 10) * 10;
  const at = (v: number) => `${(((v - lo) / (hi - lo)) * 100).toFixed(2)}%`;
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card title="Material check, P-101" sub={`Issued from the store against what the BOQ needs for the work done · whole project ${CHECK_TO}`} id="checkTable" style={{ ...rise(p, 0.02), ...ringFor(cue, "checkTable") }}>
        <BoxTable
          cols={cols}
          rows={MATERIAL_CHECK}
          rowKey={(r) => r.item}
          active={s.trend ? c.item : undefined}
          onRow={on ? (k) => (k === c.item ? on({ type: "trend" }) : undefined) : undefined}
          rowClass={(r) => ("overLimit" in r ? x.amberRow : undefined)}
          rowBox={(r) => `row-${checkKey(r.item)}`}
          label="Material check"
        />
      </Card>
      <Card className={x.grow} id="trend" style={{ ...rise(p, 0.06), ...ringFor(cue, "trend") }}>
        {s.trend ? (
          <div className={cx(x.fill, x.grow)}>
            <div className={x.trendHead}>
              <div>
                <p className={x.trendTitle}>Cement, % over need each week</p>
                <p className={x.trendSub}>
                  From the Monday run (AR-36). Up {RISES} weeks in a row, over the {c.allowedPct}% limit since {CEMENT_TREND.find((t) => t.pct > c.allowedPct)?.week.replace("to ", "the week to ")}.
                </p>
              </div>
              <IconBtn icon={X} label="Close the trend" kind="ghost" onClick={on ? () => on({ type: "trend", open: false }) : undefined} />
            </div>
            <CementTrend p={p} />
          </div>
        ) : (
          <div className={cx(x.fill, x.grow)}>
            <div>
              <p className={x.trendTitle}>How the cement check works</p>
              <p className={x.trendSub}>Need comes from the work done and the BOQ; issued from the store&apos;s issue slips.</p>
            </div>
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
            <div className={x.scale} role="img" aria-label={`Need ${c.need} bags, allowed up to ${allowedTo}, issued ${c.issued}: ${c.overLimit} over the limit`}>
              <span className={x.scaleTrack}>
                <i className={x.scaleOk} style={{ left: 0, width: at(c.need) }} />
                <i className={x.scaleAllow} style={{ left: at(c.need), width: `calc(${at(allowedTo)} - ${at(c.need)})` }} />
                <i className={x.scaleOver} style={{ left: at(allowedTo), width: `calc(${at(c.issued)} - ${at(allowedTo)})` }} />
              </span>
              <span className={x.scaleMark} style={{ left: at(c.need) }}>
                <b>{indian(c.need)}</b>need
              </span>
              <span className={x.scaleMark} style={{ left: at(allowedTo) }}>
                <b>{indian(allowedTo)}</b>limit
              </span>
              <span className={cx(x.scaleMark, x.scaleMarkOver)} style={{ left: at(c.issued) }}>
                <b>{indian(c.issued)}</b>issued
              </span>
            </div>
            <div className={x.checkFoot}>
              <span className={x.teaser} role="img" aria-label={`Cement each week: ${CEMENT_TREND.map((t) => `${t.pct}%`).join(", ")}`}>
                {CEMENT_TREND.map((t) => (
                  <i key={t.week} style={{ height: `${((t.pct / CEMENT_TREND[CEMENT_TREND.length - 1].pct) * 100).toFixed(0)}%`, background: t.pct > c.allowedPct ? TONES.amber.solid : "#2457D6" }} />
                ))}
              </span>
              <span className={x.teaserText}>
                <b>Up {RISES} weeks in a row</b>
                <span>Open the cement row, or the trend, to see each week.</span>
              </span>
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
    { id: "requests", label: "Requests", count: openRequests(s) },
    { id: "compare", label: "Comparison", count: QUOTES.length },
    { id: "pos", label: "POs", count: POS.length },
    { id: "grn", label: "Deliveries", count: GRNS.length },
    { id: "stock", label: "Stock" },
    { id: "check", label: "Material check" },
  ];
  return (
    <>
      <TopBar kicker={kicker(`${MUNEER.name}, purchase`)} title="Procurement and stock" user={MUNEER.name} search="Search orders, suppliers" newLabel={null} />
      <Page className={x.proc}>
        <PageBox />
        <Tabs label="Procurement sections" id="tabs" items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} style={{ gridColumn: "1 / -1", ...ringFor(cue, "tabs") }} />
        <div className={x.fill}>
          {s.tab === "compare" && (
            <>
              <RequestStrip p={p} cue={cue} />
              <CompareCard s={s} on={on} p={p} cue={cue} />
            </>
          )}
          {s.tab === "requests" && <RequestsTab s={s} on={on} p={p} cue={cue} />}
          {s.tab === "pos" && <PosTab s={s} on={on} p={p} />}
          {s.tab === "grn" && <GrnTab p={p} cue={cue} />}
          {s.tab === "stock" && <StockTab p={p} />}
          {s.tab === "check" && <CheckTab s={s} on={on} p={p} cue={cue} />}
        </div>
        <div className={x.side}>
          {s.tab === "check" ? <DeliveriesMini on={on} p={p} /> : <CheckMini on={on} p={p} cue={cue} />}
          <PoCard s={s} on={on} p={p} cue={cue} />
        </div>
        <Toast show={!!s.toast} style={TOAST_AT}>
          <Send aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 9. Subcontractors ═══════════════════════════════ */

export type SubsTab = "orders" | "bills" | "retention" | "papers";
export type SubsWho = "india" | "dubai";
export type WoShow = "all" | "open" | "closed";
export type PapersShow = "all" | "due" | "valid";
export type SubcontractorsState = {
  tab: SubsTab;
  /** RA-05's "This bill" block work, m³ (the claim is the most it can be; the engineer's re-check the least) */
  block: number;
  /** deductions switched off */
  off: Partial<Record<DeductionId, boolean>>;
  /** a reason was given for taking the back-charge off */
  reason: boolean;
  /** RA-05 approved and the payment advice sent (AR-38) */
  sent: boolean;
  /** the WhatsApp preview sheet is open */
  sheet: boolean;
  /** the list's company chip (India, or the Dubai company, an add-on); the other tabs' lists follow it */
  who: SubsWho;
  /** the work orders' chip */
  wo: WoShow;
  /** the papers' chip */
  papers: PapersShow;
  toast: string | null;
};
export type SubcontractorsAction =
  | { type: "tab"; tab: SubsTab }
  | { type: "block"; m3: number }
  | { type: "step"; dir: 1 | -1 }
  | { type: "deduction"; id: DeductionId }
  | { type: "reason" }
  | { type: "approve" }
  | { type: "sheet"; open: boolean }
  | { type: "who"; who: SubsWho }
  | { type: "wo"; f: WoShow }
  | { type: "papers"; f: PapersShow };

const CLAIM = RA05.lines[0].now;
const PLASTER = RA05.lines[1].now;
const RASHEED = SUBCONTRACTORS.find((sub) => sub.id === RA05.sub) as Sub;

export const SUBCONTRACTORS_DEFAULT: SubcontractorsState = { tab: "bills", block: CLAIM, off: {}, reason: false, sent: false, sheet: false, who: "india", wo: "all", papers: "all", toast: null };

const round1 = (n: number) => Math.round(n * 10) / 10;
const blockedBy = (s: SubcontractorsState) => !!s.off.backCharge && !s.reason;
/** Retention, advance or TDS switched off: a what-if only, never approved */
const whatIf = (s: SubcontractorsState) => !!(s.off.retention || s.off.advance || s.off.tds);

export function subcontractorsReduce(s: SubcontractorsState, a: SubcontractorsAction): SubcontractorsState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab, sheet: false, toast: null };
    case "block":
    case "step": {
      if (s.sent) return s;
      const v = round1(Math.min(CLAIM, Math.max(RA05_EDIT.blockTo, a.type === "block" ? a.m3 : s.block + a.dir * RA05_EDIT.step)));
      return v === s.block ? s : { ...s, block: v, toast: null };
    }
    case "deduction": {
      if (s.sent) return s;
      const nowOff = !s.off[a.id];
      return { ...s, off: { ...s.off, [a.id]: nowOff }, reason: a.id === "backCharge" ? false : s.reason, toast: null };
    }
    case "reason":
      return s.off.backCharge && !s.reason && !s.sent ? { ...s, reason: true } : s;
    case "approve":
      if (s.sent || blockedBy(s) || whatIf(s)) return s;
      return { ...s, sent: true, sheet: true, toast: `Payment advice sent to ${RASHEED.name} on WhatsApp (AR-38)` };
    case "sheet":
      return s.sheet === a.open || (a.open && !s.sent) ? s : { ...s, sheet: a.open };
    case "who":
      return a.who === s.who ? s : { ...s, who: a.who };
    case "wo":
      return a.f === s.wo ? s : { ...s, wo: a.f };
    case "papers":
      return a.f === s.papers ? s : { ...s, papers: a.f };
  }
}

/** Camera targets on the 1280 x 760 canvas: every data-box rectangle, measured on the screens stage on 11 Oct 2026 */
export const SUBCONTRACTORS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 84, w: 1040, h: 34 },
  list: { x: 224, y: 130, w: 296, h: 618 },
  "sub-rasheed": { x: 232, y: 216, w: 280, h: 106 },
  bill: { x: 536, y: 130, w: 728, h: 248 },
  "m-block": { x: 554, y: 228, w: 692, h: 48 },
  deductions: { x: 536, y: 390, w: 480, h: 260 },
  "d-retention": { x: 554, y: 455, w: 444, h: 37 },
  "d-advance": { x: 554, y: 491, w: 444, h: 37 },
  "d-tds": { x: 554, y: 528, w: 444, h: 37 },
  "d-backCharge": { x: 554, y: 565, w: 444, h: 37 },
  advance: { x: 1028, y: 390, w: 236, h: 124 },
  retention: { x: 1028, y: 526, w: 236, h: 124 },
  approve: { x: 536, y: 663, w: 728, h: 85 },
  net: { x: 554, y: 680, w: 130, h: 50 },
  approveBtn: { x: 973, y: 698, w: 273, h: 36 },
  /** with `sheet` open */
  sheet: { x: 864, y: 76, w: 400, h: 672 },
};

/* ———————————————— subcontractors: the list ———————————————— */

const PROJ_ORDERS = (sub: Sub) => `${sub.projects.join(", ")} · ${sub.workOrders ? `${sub.workOrders} order${sub.workOrders > 1 ? "s" : ""}` : "no open order"}`;
/** The papers line as the list says it: "Papers valid", or the warning in one sentence */
const papersText = (sub: Sub) => (sub.papersTone === "green" ? "Papers valid" : sub.papers.replace(/\.\s+(\w)/g, (_, c: string) => `; ${c.toLowerCase()}`).replace(/\.$/, ""));
const shortName = (sub: Sub) => sub.name.replace(/, Dubai$/, "");
const WHO_OF = (sub: Sub): SubsWho => (sub.currency === "AED" ? "dubai" : "india");
const tradeOf = (sub: Sub) => sub.trade.replace(" (labour only)", "");

/** Rasheed M.'s billed to date and retention held as the edited bill makes them (the others' are data.ts's) */
function liveSub(sub: Sub, base: Bill) {
  if (sub.id !== RA05.sub) return { billed: sub.billed, retention: sub.retention };
  return { billed: RA05.gross.prev + base.gross, retention: RETENTION_BEFORE + base.amounts.retention };
}

function SubList({ s, on, base, p, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; base: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const rows = SUBCONTRACTORS.filter((sub) => WHO_OF(sub) === s.who);
  const chips: FilterItem<SubsWho>[] = [
    { id: "india", label: "India", n: SUBCONTRACTORS.filter((sub) => WHO_OF(sub) === "india").length },
    { id: "dubai", label: "Dubai", n: SUBCONTRACTORS.filter((sub) => WHO_OF(sub) === "dubai").length, addOn: true },
  ];
  return (
    <Card className={x.list} title={`${SUBCONTRACTORS.length} subcontractors`} action={<span className={x.listCount}>Billed · held</span>} id="list" style={{ ...rise(p, 0.02), ...ringFor(cue, "list") }}>
      <Filters items={chips} value={s.who} onChange={on ? (who) => on({ type: "who", who }) : undefined} label="Company" id="who" style={ringFor(cue, "who")} />
      {s.who === "dubai" && (
        <p className={x.listGroup}>
          <Building2 aria-hidden strokeWidth={2} />
          {COMPANY_UAE.name}, dirhams
        </p>
      )}
      <ul className={x.subList}>
        {rows.map((sub) => {
          const tone = sub.papersTone;
          const sel = sub.id === RA05.sub;
          const live = liveSub(sub, base);
          const long = tone !== "green";
          return (
            <li key={sub.id} className={cx(x.subRow, sel && x.subOn)} data-box={`sub-${sub.id}`} style={ringFor(cue, `sub-${sub.id}`)} aria-current={sel ? "true" : undefined}>
              {sub.currency === "AED" ? (
                <span className={x.firm} aria-hidden>
                  {sub.initials}
                </span>
              ) : (
                <Avatar name={sub.name} size={32} />
              )}
              <span className={x.subBody}>
                <span className={x.subLine}>
                  <span className={x.subName}>
                    <span>{shortName(sub)}</span>
                    <span className={x.rating}>
                      <Star className={x.star} aria-hidden strokeWidth={1.6} />
                      {sub.rating.toFixed(1)}
                    </span>
                  </span>
                  <b className={x.subBilled}>{amtShort(live.billed, sub.currency)}</b>
                </span>
                <span className={x.subLine}>
                  <span className={x.subTrade}>{tradeOf(sub)}</span>
                  <span className={x.subHeld} title="Retention held">
                    {amtShort(live.retention, sub.currency)}
                  </span>
                </span>
                <span className={cx(x.subLine, long && x.subLineWrap)}>
                  <span className={x.subMeta}>{PROJ_ORDERS(sub)}</span>
                  {long ? (
                    <span className={cx(x.papersPill, toneClass(tone))}>
                      <TriangleAlert aria-hidden strokeWidth={2.2} />
                      {papersText(sub)}
                    </span>
                  ) : (
                    <span className={cx(x.papersOk, toneClass(tone))}>
                      <i aria-hidden />
                      {papersText(sub)}
                    </span>
                  )}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
      {s.who === "dubai" && (
        <p className={x.listNote}>
          The Dubai company keeps its own subcontractors, work orders and retention in dirhams, apart from the rupee books.
        </p>
      )}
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
/** "Tue 27 Oct, 4:40 pm" as "27 Oct, 4:40 pm" */
const stampAt = (at: string) => at.replace(/^\w{3} /, "");
const DED_SUB: Record<DeductionId, ReactNode> = {
  retention: "Held until the defect period ends",
  advance: `From the ${inr(RA05.advance.given)} advance, ${inr(ADVANCE_LEFT_BEFORE)} was left`,
  tds: `${RASHEED.name} is an individual`,
  backCharge: (
    <>
      <Camera aria-hidden strokeWidth={2} />
      {DED.backCharge.note}, {RA05_PHOTOS.by} · {stampAt(RA05_PHOTOS.backCharge.at)} · GPS
    </>
  ),
};

type MRow = { kind: "line"; i: 0 | 1 } | { kind: "gross" };

/** A measurement photo, drawn (a sample picture): block work or plaster */
function WorkPhoto({ kind }: { kind: "block" | "plaster" }) {
  return (
    <svg viewBox="0 0 40 32" preserveAspectRatio="xMidYMid slice" aria-hidden className={x.workPhoto}>
      <rect width="40" height="32" fill={kind === "block" ? "#B9B2A4" : "#D8D3C8"} />
      {kind === "block" ? (
        [0, 1, 2, 3, 4].map((r) => (
          <g key={r}>
            {[0, 1, 2, 3].map((c) => (
              <rect key={c} x={c * 11 - (r % 2 ? 5 : 0) + 1} y={r * 6 + 2} width="9.6" height="4.6" rx="0.6" fill="#E3DED4" />
            ))}
          </g>
        ))
      ) : (
        <>
          <rect x="0" y="0" width="22" height="32" fill="#ECE8E0" />
          <path d="M22 0v32" stroke="#C8C1B3" strokeWidth="1.2" />
          <path d="M4 9c4-2 9-2 14 0M3 18c5-2 10-2 15 0M5 26c4-1.5 8-1.5 12 0" stroke="#D9D3C7" strokeWidth="1.4" fill="none" />
        </>
      )}
    </svg>
  );
}

function BillCard({ s, on, bill, p, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const edited = s.block !== CLAIM;
  const qtyNow = (i: 0 | 1) => (i === 0 ? s.block : PLASTER);
  const amount = (i: 0 | 1) => (i === 0 ? bill.block : bill.plaster);
  const fmtQ = (n: number, unit: string) => (unit === "m³" ? n.toFixed(1) : indian(n));
  const live = !!on && !s.sent;
  const photo = (i: 0 | 1) => (i === 0 ? RA05_PHOTOS.block : RA05_PHOTOS.plaster);
  const cols: BoxColumn<MRow>[] = [
    {
      key: "item",
      label: "Item and photo",
      cell: (r) => {
        if (r.kind === "gross") return <b>Gross</b>;
        const l = RA05.lines[r.i];
        const ph = photo(r.i);
        return (
          <span className={x.itemCell}>
            <WorkPhoto kind={r.i === 0 ? "block" : "plaster"} />
            <span className={x.itemText}>
              <b>{l.item.replace(" (labour)", "")}</b>
              <span title={`${ph.what}, ${ph.at}, ${RA05_PHOTOS.gps}, ${FASIL.name}`}>
                <MapPin aria-hidden strokeWidth={2} />
                {RA05_PHOTOS.by} · {stampAt(ph.at)} · GPS
              </span>
            </span>
          </span>
        );
      },
    },
    { key: "rate", label: "Rate", w: 72, align: "right", cell: (r) => (r.kind === "gross" ? null : <Cell main={inr(RA05.lines[r.i].rate)} sub={`a ${RA05.lines[r.i].unit}`} />) },
    {
      key: "prev",
      label: "Previous",
      w: 80,
      align: "right",
      cell: (r) => (r.kind === "gross" ? <b>{inr(RA05.gross.prev)}</b> : `${fmtQ(RA05.lines[r.i].prev, RA05.lines[r.i].unit)} ${RA05.lines[r.i].unit}`),
    },
    {
      key: "now",
      label: "This bill",
      w: 120,
      align: "right",
      ctl: true,
      cell: (r) => {
        if (r.kind === "gross") return null;
        const l = RA05.lines[r.i];
        if (r.i === 1) return `${fmtQ(l.now, l.unit)} ${l.unit}`;
        const less = live && s.block > RA05_EDIT.blockTo ? () => on?.({ type: "step", dir: -1 }) : undefined;
        const more = live && s.block < CLAIM ? () => on?.({ type: "step", dir: 1 }) : undefined;
        return (
          <span className={cx(x.stepper, edited && x.stepOn)} data-box="stepper" style={ringFor(cue, "stepper")}>
            {less ? (
              <button type="button" className={x.stepBtn} aria-label={`Less block work, ${RA05_EDIT.step} m³`} onClick={less}>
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
              <button type="button" className={x.stepBtn} aria-label={`More block work, ${RA05_EDIT.step} m³`} onClick={more}>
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
      w: 80,
      align: "right",
      cell: (r) => (r.kind === "gross" ? <b>{inr(RA05.gross.prev + bill.gross)}</b> : `${fmtQ(round1(RA05.lines[r.i].prev + qtyNow(r.i)), RA05.lines[r.i].unit)} ${RA05.lines[r.i].unit}`),
    },
    { key: "amt", label: "Amount", w: 86, align: "right", cell: (r) => <b>{inr(r.kind === "gross" ? bill.gross : amount(r.i))}</b> },
    {
      key: "qs",
      label: "QS",
      w: 36,
      align: "center",
      ctl: true,
      cell: (r) => (r.kind === "gross" ? null : <Check on label={`Checked by ${SREEJA.name}`} />),
    },
  ];
  const rows: MRow[] = [{ kind: "line", i: 0 }, { kind: "line", i: 1 }, { kind: "gross" }];
  return (
    <Card
      className={x.billCard}
      title={`${RA05.id} · ${RASHEED.name} · ${RA05.workOrder}`}
      sub={`${RA05.project} · ${RA05.period} · block work and plaster, labour only · not GST registered`}
      action={
        s.sent ? (
          <Chip tone="green">Approved and sent</Chip>
        ) : edited ? (
          <Chip tone="blue">{`Block work changed from ${CLAIM.toFixed(1)} m³`}</Chip>
        ) : (
          <Chip tone="blue">{`Checked by ${SREEJA.name}`}</Chip>
        )
      }
      id="bill"
      style={{ ...rise(p, 0.04), ...ringFor(cue, "bill") }}
    >
      <BoxTable
        cols={cols}
        rows={rows}
        rowKey={(r) => (r.kind === "gross" ? "gross" : RA05.lines[r.i].id)}
        rowBox={(r) => (r.kind === "gross" ? "m-gross" : `m-${RA05.lines[r.i].id}`)}
        rowClass={(r) => (r.kind === "gross" ? x.grossRow : x.mRow)}
        label={`${RA05.id} measurements`}
        active={edited ? RA05.lines[0].id : undefined}
      />
    </Card>
  );
}

function DeductionsCard({ s, on, bill, p, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const stack = cueK(cue, "stack", 1);
  const show = DED_IDS.map((_, i) => easeOutCubic(span(stack, 0.08 + i * 0.2, 0.26 + i * 0.2)));
  const full = rasheedBill(s.block, PLASTER);
  const live = !!on && !s.sent;
  return (
    <Card
      className={x.ded}
      title="Deductions"
      sub={`From the gross ${inr(bill.gross)}. Switch one off to see its effect.`}
      action={whatIf(s) ? <Chip tone="orange">What-if</Chip> : undefined}
      id="deductions"
      style={{ ...rise(p, 0.08), ...ringFor(cue, "deductions") }}
    >
      <div className={x.dedList}>
        {DED_IDS.map((id, i) => {
          const d = DED[id];
          const isOff = !!s.off[id];
          const ask = id === "backCharge" && isOff && !s.reason;
          const said = id === "backCharge" && isOff && s.reason;
          return (
            <div key={id} className={cx(x.dedRow, isOff && x.dedOff)} data-box={`d-${id}`} style={{ opacity: show[i] < 1 ? Math.max(0.08, show[i]) : undefined, ...ringFor(cue, `d-${id}`) }}>
              <Switch on={!isOff} label={`${d.label}: ${isOff ? "off" : "on"}`} onToggle={live ? () => on?.({ type: "deduction", id }) : undefined} />
              <span className={x.dedText}>
                <b>{d.label}</b>
                {ask ? (
                  <span className={x.warnInk}>
                    <PenLine aria-hidden strokeWidth={2} />
                    Say why you remove it
                  </span>
                ) : said ? (
                  <span className={x.good}>
                    <StickyNote aria-hidden strokeWidth={2} />
                    Removed: {RAJU.name}&apos;s gang cleared it the next day
                  </span>
                ) : (
                  <span>{DED_SUB[id]}</span>
                )}
              </span>
              <span className={x.dedRight}>
                {ask && (
                  <Btn kind="dark" small onClick={live ? () => on?.({ type: "reason" }) : undefined}>
                    Gang cleared it
                  </Btn>
                )}
                <span className={x.dedAmt}>−{inr(full.amounts[id])}</span>
              </span>
            </div>
          );
        })}
      </div>
      <div className={x.dedTotal}>
        <span>Deductions in all</span>
        <b>−{inr(Math.round(sum(DED_IDS.map((id, i) => bill.amounts[id] * show[i]))))}</b>
      </div>
    </Card>
  );
}

function SideCards({ bill, p, cue }: { bill: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const recovered = RA05.advance.recoveredBefore + bill.amounts.advance;
  const left = RA05.advance.given - recovered;
  const held = RETENTION_BEFORE + bill.amounts.retention;
  return (
    <div className={x.sideCol}>
      <Card className={x.mini} id="advance" style={{ ...rise(p, 0.1), ...ringFor(cue, "advance") }}>
        <div className={x.miniHead}>
          <b>Advance</b>
          <span>{inr(RA05.advance.given)} given</span>
        </div>
        <span className={x.miniFig}>
          {inr(countUp(recovered, p))}
          <small>recovered</small>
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
    </div>
  );
}

/** The bill's foot: the net, how much of the gross it is, and the one main action (bottom right) */
function PayBar({ s, on, bill, p, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; p: number; cue?: ScreenProps["cue"] }) {
  const stack = cueK(cue, "stack", 1);
  const show = DED_IDS.map((_, i) => easeOutCubic(span(stack, 0.08 + i * 0.2, 0.26 + i * 0.2)));
  const shownDed = Math.round(sum(DED_IDS.map((id, i) => bill.amounts[id] * show[i])));
  const net = bill.gross - shownDed;
  const blocked = blockedBy(s);
  const what = whatIf(s);
  const stop = blocked || what;
  const netPct = Math.round((100 * net) / bill.gross);
  return (
    <section className={cx(kitStyles.card, x.payBar)} data-box="approve" style={{ ...rise(p, 0.14), ...ringFor(cue, "approve") }}>
      <div className={x.netLeft} data-box="net" style={ringFor(cue, "net")}>
        <span className={x.netLabel}>Net to pay {RASHEED.name}</span>
        <span className={x.netFig}>{inr(countUp(net, p))}</span>
      </div>
      <div className={x.netMid}>
        <span className={x.netBar} role="img" aria-label={`Of the gross ${inr(bill.gross)}: net ${inr(net)}, deductions ${inr(shownDed)}`}>
          <i style={{ flex: net, background: TONES.blue.solid }} />
          <i style={{ flex: Math.max(shownDed, 1), background: "#8C6200" }} />
        </span>
        <span className={x.netKey}>
          <span>
            <i style={{ background: TONES.blue.solid }} />
            Net {netPct}%
          </span>
          <span>
            <i style={{ background: "#8C6200" }} />
            Deductions {inr(shownDed)}
          </span>
        </span>
      </div>
      <div className={x.payRight}>
        <span className={x.payHint}>
          {s.sent ? (
            <>
              <CircleCheck aria-hidden strokeWidth={2.2} className={x.good} />
              Sent {TODAY.time}. {ANIL.name} approves the payment next.
            </>
          ) : blocked ? (
            <>
              <TriangleAlert aria-hidden strokeWidth={2.2} className={x.warnInk} />
              Give a reason for the back-charge first.
            </>
          ) : what ? (
            <>
              <TriangleAlert aria-hidden strokeWidth={2.2} className={x.warnInk} />
              What-if only: switch the deductions back on.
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
          <Btn kind="primary" icon={Send} onClick={on && !stop ? () => on({ type: "approve" }) : undefined} id="approveBtn" style={{ ...(stop ? { opacity: 0.45 } : null), ...ringFor(cue, "approveBtn") }}>
            Approve and send payment advice
          </Btn>
        )}
      </div>
    </section>
  );
}

function AdviceSheet({ s, on, bill, cue }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; bill: Bill; cue?: ScreenProps["cue"] }) {
  const close = on ? () => on({ type: "sheet", open: false }) : undefined;
  const ar38 = ruleOf("AR-38");
  const ded = DED_IDS.filter((id) => !s.off[id]);
  return (
    <>
      <div className={x.scrim} onClick={close} aria-hidden />
      <aside
        className={x.sheet}
        data-box="sheet"
        role={on ? "dialog" : undefined}
        aria-modal={on ? true : undefined}
        aria-label={on ? `Payment advice for ${RA05.id}` : undefined}
        tabIndex={on ? -1 : undefined}
        ref={on ? sheetFocus : undefined}
        onKeyDown={escapeTo(close)}
        style={ringFor(cue, "sheet")}
      >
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
                <span style={{ marginTop: u(4) }}>
                  Paid after {ANIL.name} approves. Your insurance ends {RA05.insuranceEnds}: please renew it, or payments hold that day. {COMPANY.name}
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
const subOf = (id: string) => SUBCONTRACTORS.find((sub) => sub.id === id) as Sub;
const CLOSED = new Set<string>(CLOSED_WORK_ORDERS.map((w) => w.id));
const WO_LABEL: Record<WoShow, string> = { all: "All", open: "Open", closed: "Closed" };

function OrdersTab({ s, on, base, p }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; base: Bill; p: number }) {
  const billedOf = (r: WoRow) => (r.id === RA05.workOrder ? RA05.gross.prev + base.gross : r.billed);
  const mine = [...WORK_ORDERS, ...CLOSED_WORK_ORDERS].filter((r) => (r.currency === "AED" ? "dubai" : "india") === s.who) as WoRow[];
  const rows = mine.filter((r) => s.wo === "all" || (s.wo === "closed") === CLOSED.has(r.id));
  const chips: FilterItem<WoShow>[] = (["all", "open", "closed"] as const).map((f) => ({ id: f, label: WO_LABEL[f], n: mine.filter((r) => f === "all" || (f === "closed") === CLOSED.has(r.id)).length }));
  const cols: Column<WoRow>[] = [
    { key: "id", label: "Order", w: 96, cell: (r) => <Cell main={r.id} sub={r.project} /> },
    { key: "sub", label: "Subcontractor and scope", cell: (r) => <Cell main={subOf(r.sub).name} sub={r.scope} /> },
    { key: "value", label: "Value", w: s.who === "dubai" ? 116 : 100, align: "right", cell: (r) => amt(r.value, r.currency) },
    { key: "billed", label: "Billed", w: s.who === "dubai" ? 116 : 100, align: "right", cell: (r) => <b>{amt(billedOf(r), r.currency)}</b> },
    {
      key: "pct",
      label: "Billed so far",
      w: 124,
      cell: (r) =>
        CLOSED.has(r.id) ? (
          <Chip tone="green">Closed</Chip>
        ) : (
          <span className={x.pctCell}>
            <Progress value={billedOf(r) / r.value} h={6} tone={r.id === RA05.workOrder ? "amber" : "blue"} />
            <span>{Math.round((100 * billedOf(r)) / r.value)}%</span>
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
            {inr(sum(inrOpen.map(billedOf)))}
            <small>billed of {inr(sum(inrOpen.map((w) => w.value)))}</small>
          </span>
        </Card>
        <Card className={x.mini} style={rise(p, 0.04)}>
          <div className={x.miniHead}>
            <b className={x.headAddOn}>
              Open orders, Dubai <AddOn />
            </b>
            <span>{aedOpen.length} orders</span>
          </div>
          <span className={x.miniFig}>
            AED {western(sum(aedOpen.map((w) => w.billed)))}
            <small>billed of AED {western(sum(aedOpen.map((w) => w.value)))}</small>
          </span>
        </Card>
      </div>
      <Card
        className={x.grow}
        title={s.who === "dubai" ? <span className={x.headAddOn}>Work orders, Dubai <AddOn /></span> : "Work orders, India"}
        sub={`${mine.filter((r) => !CLOSED.has(r.id)).length} open, ${mine.filter((r) => CLOSED.has(r.id)).length} closed · ${s.who === "dubai" ? "in dirhams" : "in rupees"}; the list's chips switch the company`}
        style={rise(p, 0.06)}
      >
        <Filters items={chips} value={s.wo} onChange={on ? (f) => on({ type: "wo", f }) : undefined} label="Show work orders" />
        {rows.length ? <BoxTable cols={cols} rows={rows} rowKey={(r) => r.id} active={RA05.workOrder} label="Work orders" /> : <p className={x.empty}>No orders here. Pick another chip to see the rest.</p>}
      </Card>
    </div>
  );
}

function RetentionTab({ s, p, base }: { s: SubcontractorsState; p: number; base: Bill }) {
  const subs = SUBCONTRACTORS.filter((sub) => WHO_OF(sub) === s.who);
  const cur = s.who === "dubai" ? "AED" : "INR";
  const held = (sub: Sub) => liveSub(sub, base).retention;
  const billed = (sub: Sub) => liveSub(sub, base).billed;
  const max = Math.max(...subs.map(held));
  const total = sum(subs.map(held));
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const heldNow = RETENTION_BEFORE + base.amounts.retention;
  const ar40 = ruleOf("AR-40");
  return (
    <div className={x.retGrid}>
      <Card
        title={s.who === "dubai" ? <span className={x.headAddOn}>Retention held, Dubai <AddOn /></span> : "Retention held, India"}
        sub={`${subs[0].retentionPct}% of billed to date, kept apart from the other company`}
        action={<span className={x.retTotal}>{amt(total, cur)}</span>}
        style={rise(p, 0.02)}
      >
        <div className={x.retRows}>
          {subs.map((sub) => (
            <div key={sub.id} className={cx(x.retRow, sub.id === RA05.sub && x.retRowOn)}>
              {sub.currency === "AED" ? (
                <span className={x.firm} aria-hidden>
                  {sub.initials}
                </span>
              ) : (
                <Avatar name={sub.name} size={32} />
              )}
              <span className={x.dedText}>
                <b>{shortName(sub)}</b>
                <span>{tradeOf(sub)}</span>
              </span>
              <span className={x.retBar}>
                <Progress value={(held(sub) / max) * grow} h={6} color={sub.id === RA05.sub ? TONES.amber.solid : "#2457D6"} />
              </span>
              <span className={x.retAmt}>
                <b>{amt(held(sub), sub.currency)}</b>
                <span>of {amt(billed(sub), sub.currency)}</span>
              </span>
            </div>
          ))}
        </div>
        <p className={cx(x.hint, x.pushDown)}>Each amount comes back to the subcontractor after the defect period of the work.</p>
      </Card>
      <Card className={x.ledgerCard} title={`${RASHEED.name}, ${RA05.workOrder}`} sub="Retention ledger" style={rise(p, 0.05)}>
        <span className={x.ledgerFig}>
          {inr(countUp(heldNow, p))}
          <small>held now</small>
        </span>
        <div className={x.ledger}>
          <div>
            <span>Held before {RA05.id}</span>
            <b>{inr(RETENTION_BEFORE)}</b>
          </div>
          <div>
            <span>{RA05.id}, this bill</span>
            <b>{inr(base.amounts.retention)}</b>
          </div>
          <div>
            <span>Held now</span>
            <b>{inr(heldNow)}</b>
          </div>
        </div>
        <div className={x.ledgerFoot}>
          <Panel tone="blue" icon={Clock} title="When it is paid back">
            After the defect period. Rule {ruleOf("AR-38")?.id} tells {RASHEED.name} on WhatsApp.
          </Panel>
          <div className={x.ruleLine}>
            <ShieldCheck aria-hidden strokeWidth={2} />
            <span>
              <b>
                {ar40?.id}: {ar40?.name.toLowerCase()}
              </b>
              <span>Reminds you when {ar40?.when.toLowerCase()}</span>
            </span>
            <Switch on={!!ar40?.on} label={`${ar40?.id} is ${ar40?.on ? "on" : "off"}`} />
          </div>
        </div>
      </Card>
    </div>
  );
}

const PAPERS_LABEL: Record<PapersShow, string> = { all: "All", due: "Ending soon", valid: "Valid" };

function PapersTab({ s, on, p }: { s: SubcontractorsState; on?: (a: SubcontractorsAction) => void; p: number }) {
  const ar39 = ruleOf("AR-39");
  const mine = SUBCONTRACTORS.filter((sub) => WHO_OF(sub) === s.who);
  const isDue = (sub: Sub) => sub.papersTone !== "green";
  const rows = mine.filter((sub) => s.papers === "all" || (s.papers === "due") === isDue(sub));
  const chips: FilterItem<PapersShow>[] = (["all", "due", "valid"] as const).map((f) => ({ id: f, label: PAPERS_LABEL[f], n: mine.filter((sub) => f === "all" || (f === "due") === isDue(sub)).length }));
  const cols: Column<Sub>[] = [
    { key: "name", label: "Subcontractor", w: 200, cell: (r) => <Cell main={shortName(r)} sub={tradeOf(r)} /> },
    { key: "phone", label: "Phone", w: 150, cell: (r) => r.phone },
    { key: "papers", label: "Papers", cell: (r) => <Chip tone={r.papersTone}>{papersText(r)}</Chip> },
  ];
  return (
    <div className={x.fill} style={{ height: "100%" }}>
      <Card
        className={x.grow}
        title={s.who === "dubai" ? <span className={x.headAddOn}>Papers, Dubai <AddOn /></span> : "Papers, India"}
        sub="Insurance, labour licence and registration, for each subcontractor"
        style={rise(p, 0.02)}
      >
        <Filters items={chips} value={s.papers} onChange={on ? (f) => on({ type: "papers", f }) : undefined} label="Show papers" />
        {rows.length ? <BoxTable cols={cols} rows={rows} rowKey={(r) => r.id} active={RA05.sub} label="Subcontractor papers" /> : <p className={x.empty}>No papers here. Pick another chip to see the rest.</p>}
      </Card>
      {s.who === "india" ? (
        <Panel tone="amber" icon={TriangleAlert} title={`${RASHEED.name}: insurance ends ${RA05.insuranceEnds}`}>
          Payments hold that day. Rule {ar39?.id} reminds {ar39?.when}; it last ran {ar39?.lastRun}.
        </Panel>
      ) : (
        <Panel tone="green" icon={ShieldCheck} title="Both Dubai subcontractors' papers are valid">
          Rule {ar39?.id} reminds {ar39?.when} a paper ends.
        </Panel>
      )}
    </div>
  );
}

/* ———————————————— subcontractors: the page ———————————————— */

export function SubcontractorsPage({ p = 1, s = SUBCONTRACTORS_DEFAULT, on, cue }: ScreenProps<SubcontractorsState, SubcontractorsAction>) {
  const bill = rasheedBill(s.block, PLASTER, s.off);
  /** the bill with every deduction on: what the list and the other tabs show (a what-if never reaches them) */
  const base = rasheedBill(s.block, PLASTER);
  const papers = SUBCONTRACTORS.filter((sub) => sub.papersTone !== "green").length;
  const tabs: { id: SubsTab; label: string; count?: number }[] = [
    { id: "orders", label: "Work orders", count: WORK_ORDERS.length },
    { id: "bills", label: "RA bills", count: s.sent ? 0 : 1 },
    { id: "retention", label: "Retention" },
    { id: "papers", label: "Papers", count: papers },
  ];
  return (
    <>
      <TopBar kicker={kicker(`${SREEJA.name}, QS`)} title="Subcontractors" user={SREEJA.name} search="Search subcontractors, bills" newLabel={null} />
      <Page className={x.subs}>
        <PageBox />
        <Tabs label="Subcontractor sections" id="tabs" items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} style={{ gridColumn: "1 / -1", ...ringFor(cue, "tabs") }} />
        <SubList s={s} on={on} base={base} p={p} cue={cue} />
        {s.tab === "bills" && (
          <div className={x.ra}>
            <BillCard s={s} on={on} bill={bill} p={p} cue={cue} />
            <div className={x.raLow} data-box="settle" style={ringFor(cue, "settle")}>
              <DeductionsCard s={s} on={on} bill={bill} p={p} cue={cue} />
              <SideCards bill={bill} p={p} cue={cue} />
              <PayBar s={s} on={on} bill={bill} p={p} cue={cue} />
            </div>
          </div>
        )}
        {s.tab === "orders" && <OrdersTab s={s} on={on} base={base} p={p} />}
        {s.tab === "retention" && <RetentionTab s={s} p={p} base={base} />}
        {s.tab === "papers" && <PapersTab s={s} on={on} p={p} />}
        {s.sheet && s.tab === "bills" && <AdviceSheet s={s} on={on} bill={bill} cue={cue} />}
        <Toast show={!!s.toast && !s.sheet} style={TOAST_AT}>
          <PackageCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}
