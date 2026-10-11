/**
 * Lintora's finance screens (docs/research/construction-2026-10-11/screens.md §3.12 and §3.13): Accounts and billing
 * (screen 12, the accounts desk and the owner, on a laptop) and Automations and WhatsApp (screen 13, the owner and the
 * PMs, on a laptop with a phone-shaped WhatsApp preview inside the page). Each exports its page, its state, its
 * actions, its default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the
 * page body is the kit's BODY, x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. Tour moves: Accounts reads cue.k.line (0 to 1, the closing
 * cash line drawing to week 8); Automations reads cue.k.preview (0 to 1, the WhatsApp preview sliding up).
 */
import type { CSSProperties, ReactNode } from "react";
import {
  Bell,
  CalendarClock,
  CircleCheck,
  CircleSlash,
  Clock,
  Filter,
  Info,
  Languages,
  MapPin,
  MessageCircle,
  ReceiptText,
  Send,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  AGEING,
  AR06,
  CASH_LOW,
  CASH_NOTE,
  CASH_TODAY,
  CASH_WEEKS,
  CLIENTS,
  COMPANY,
  FRAME_OVERRUN,
  KOCHI,
  OWED,
  PAYABLES_WEEK,
  PREVIEWS,
  PROJECTS,
  RECEIVABLES,
  RECEIVED_OCT,
  RULES,
  RULE_COUNTS,
  RULE_GROUPS,
  RUNS_TODAY,
  SITE_REPORT,
  SLIP_LANGS,
  STAFF,
  STAGES,
  TAX,
  TODAY,
  VILLA,
  VILLA_BILLING,
  VILLA_COST,
  VILLA_COST_BY_TYPE,
  VILLA_COST_PLUS_PREVIEW,
  VILLA_PACKAGES,
  WHATSAPP_WEEK,
  type AgeBand,
  type Lang,
  type Rule,
  type RuleGroup,
} from "./data";
import { CameraFeed } from "./art";
import { CostBreakdown, ticks } from "./charts";
import { countUp, easeOutCubic, inr, inrAxis, inrShort, percent, span } from "./format";
import { SampleQr } from "./qr";
import { CHART, Card, Chip, Legend, Page, Progress, Segmented, Switch, TONES, Tabs, Toast, TopBar, cueK, cx, kitStyles, ringFor, rise, u, type Box, type ScreenProps, type Tone, type TourCue } from "./kit";
import f from "./finance.module.css";

/* ———————————————— shared ———————————————— */

const LAKSHMI = STAFF.lakshmi;
const ANIL = STAFF.anil;
const FAISAL = CLIENTS[PROJECTS["P-101"].client];
const VILLA_NAME = PROJECTS["P-101"].name;
const YEAR = TODAY.iso.slice(0, 4);
const BLUE = TONES.blue.solid;
const GREEN = TONES.green.solid;
const RED = TONES.red.solid;
const AMBER = TONES.amber.dot;
const COMMITTED = "#BFD0F2";

/** A live control (a button) with a handler, the same look inert without one */
function Hit({ on, className, label, pressed, id, style, children }: { on?: () => void; className?: string; label?: string; pressed?: boolean; id?: string; style?: CSSProperties; children: ReactNode }) {
  if (on)
    return (
      <button type="button" className={className} aria-label={label} aria-pressed={pressed} onClick={on} data-box={id} style={style}>
        {children}
      </button>
    );
  return (
    <span className={className} data-box={id} style={style}>
      {children}
    </span>
  );
}

/** The amber "Add-on" chip every add-on carries where a screen shows it */
function AddOn({ children = "Add-on" }: { children?: ReactNode }) {
  return (
    <span className={f.addOn}>
      <Sparkles aria-hidden strokeWidth={2} />
      {children}
    </span>
  );
}

/* ═══════════════════════════════ 12. Accounts and billing ═══════════════════════════════ */

export type AccountsTab = "bills" | "receipts" | "payables" | "cost" | "cash" | "tax";
export type CostView = "package" | "type";
export type ContractView = "lump" | "costPlus";
export type AccountsState = {
  /** the section tab: it picks the card at the top left (the bill, receipts, payables, the overrun, cash, tax) */
  tab: AccountsTab;
  /** project cost by package or by cost type */
  view: CostView;
  /** the client view preview: this lump sum contract, or the same villa as if it were cost plus */
  contract: ContractView;
  /** the age band whose bills are listed (null: the bills past 30 days) */
  band: AgeBand | null;
  /** the cash flow week whose ins and outs show (hover or click a week) */
  week: number;
};
export type AccountsAction =
  | { type: "tab"; tab: AccountsTab }
  | { type: "view"; view: CostView }
  | { type: "contract"; contract: ContractView }
  | { type: "band"; band: AgeBand }
  | { type: "week"; week: number };

export const ACCOUNTS_DEFAULT: AccountsState = { tab: "bills", view: "package", contract: "lump", band: null, week: CASH_LOW.week };

export function accountsReduce(s: AccountsState, a: AccountsAction): AccountsState {
  switch (a.type) {
    case "tab":
      return a.tab === s.tab ? s : { ...s, tab: a.tab };
    case "view":
      return a.view === s.view ? s : { ...s, view: a.view };
    case "contract":
      return a.contract === s.contract ? s : { ...s, contract: a.contract };
    case "band":
      return { ...s, band: s.band === a.band ? null : a.band };
    case "week":
      return a.week === s.week || !CASH_WEEKS.some((w) => w.week === a.week) ? s : { ...s, week: a.week };
  }
}

/** Camera targets on the 1280 x 760 canvas (default state; checked against the DOM on /dev/cx-finance) */
export const ACCOUNTS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 84, w: 527, h: 36 },
  tax: { x: 902, y: 89, w: 362, h: 26 },
  bill: { x: 224, y: 132, w: 300, h: 292 },
  ageing: { x: 224, y: 436, w: 300, h: 312 },
  "band-0 to 30 days": { x: 236, y: 488, w: 276, h: 26 },
  cost: { x: 536, y: 132, w: 412, h: 616 },
  "pkg-frame": { x: 554, y: 299, w: 376, h: 22 },
  costTotal: { x: 554, y: 653, w: 376, h: 26 },
  cash: { x: 960, y: 132, w: 304, h: 304 },
  "week-3": { x: 1047, y: 196, w: 27, h: 118 },
  clientView: { x: 960, y: 448, w: 304, h: 300 },
};

const BAND_LABEL = (b: AgeBand) => (b.endsWith("days") ? b : `${b} days`);
const AGE_TONE: Tone[] = ["blue", "amber", "orange", "red"];

/** The tax line beside the tabs: TDS that clients deducted (P-102's RA bills), matched against the tax credit statement */
function TaxStrip({ cue }: { cue?: TourCue }) {
  const t = KOCHI.toDate;
  return (
    <span className={f.taxStrip} data-box="tax" style={ringFor(cue, "tax")} title={t.tdsNote}>
      <ReceiptText aria-hidden strokeWidth={1.9} />
      TDS deducted by clients <b>{inr(t.tds)}</b>
      <span className={f.miniBar} role="img" aria-label={`${t.tdsMatched} of ${t.tdsBills} matched`}>
        <i style={{ width: `${(100 * t.tdsMatched) / t.tdsBills}%`, background: GREEN }} />
      </span>
      {t.tdsMatched} of {t.tdsBills} matched
      <i className={f.sep} aria-hidden />
      GST TDS: <b>{TAX.gstTds.split(" (")[0]}</b>
    </span>
  );
}

/* ———————————————— the top-left card, by tab ———————————————— */

function BillCard({ p, cue }: { p: number; cue?: TourCue }) {
  const due = VILLA_BILLING.due;
  const stage = STAGES.find((x) => x.status === "due")!;
  return (
    <Card
      className={f.topCard}
      title={`${due.stage} stage bill`}
      sub={`P-101 · ${FAISAL.name} · raised ${due.raised}`}
      action={<Chip tone="amber">Due {due.dueOn}</Chip>}
      id="bill"
      style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}
    >
      <dl className={f.lines}>
        <div>
          <dt>
            Stage {stage.n} of {STAGES.length} · {stage.pct}% of {inr(VILLA.base)}
          </dt>
          <dd>{inr(due.amount)}</dd>
        </div>
        <div>
          <dt>GST, sample setting {percent(VILLA.gstRate)}</dt>
          <dd>{inr(due.gst)}</dd>
        </div>
        <div className={f.lineTotal}>
          <dt>Total due</dt>
          <dd>{inr(countUp(due.total, p))}</dd>
        </div>
      </dl>
      <div className={f.pay}>
        <SampleQr size={58} seed="P-101 brickwork stage" label="Sample UPI code (not payable)" />
        <div className={f.payText}>
          <b>Pay by UPI or bank transfer</b>
          <span>Scan the code, or use the bank details printed on the bill</span>
          <span style={{ color: "var(--ink-3)" }}>Sample code, not payable</span>
        </div>
      </div>
      <p className={cx(f.note, f.foot)}>
        <MessageCircle aria-hidden strokeWidth={2} />
        <span>
          <b>{due.reminder}</b>. The next one goes on the due date.
        </span>
      </p>
    </Card>
  );
}

function ReceiptsCard({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card className={f.topCard} title="Received in October" sub={`${RECEIVED_OCT.period} · ${RECEIVED_OCT.rows.length} payments`} action={<span className={cx(f.fig, f.liAmt)}>{inr(RECEIVED_OCT.total)}</span>} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <ul className={f.list}>
        {RECEIVED_OCT.rows.map((r) => (
          <li key={`${r.project}${r.what}`} className={f.li}>
            <span className={f.code}>{r.project}</span>
            <span className={f.liText}>
              <span className={f.liMain}>{r.what}</span>
              <span className={f.liSub}>
                {r.date} · {r.how}
              </span>
            </span>
            <span className={f.liAmt}>{inr(r.amount)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function PayablesCard({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card className={f.topCard} title="To pay this week" sub={`${PAYABLES_WEEK.from} to ${PAYABLES_WEEK.to}`} action={<span className={cx(f.fig, f.liAmt)}>{inr(PAYABLES_WEEK.total)}</span>} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <ul className={f.list}>
        {PAYABLES_WEEK.rows.map((r) => (
          <li key={r.what} className={f.li} style={{ minHeight: u(31) }}>
            <span className={f.liText}>
              <span className={f.liMain}>{r.what}</span>
              <span className={f.liSub}>
                {r.who} · {r.due}
              </span>
            </span>
            <span className={f.liAmt}>{inr(r.amount)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

const OVER_COLORS = [CHART[0], CHART[1], CHART[4]];

function OverrunCard({ p, cue }: { p: number; cue?: TourCue }) {
  const pkg = VILLA_PACKAGES.find((x) => x.id === "frame")!;
  return (
    <Card
      className={f.topCard}
      title="Why frame and slabs went over"
      sub={`Budget ${inr(pkg.budget)} · spent ${inr(pkg.actual)}`}
      action={<Chip tone="red">{`${inr(FRAME_OVERRUN.total)} over`}</Chip>}
      id="bill"
      style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}
    >
      <div className={f.split} role="img" aria-label="The overrun by cause">
        {FRAME_OVERRUN.rows.map((r, i) => (
          <i key={r.id} style={{ flex: r.amount, background: OVER_COLORS[i] }} />
        ))}
      </div>
      <ul className={f.list}>
        {FRAME_OVERRUN.rows.map((r, i) => (
          <li key={r.id} className={f.li} style={{ minHeight: u(40) }}>
            <i className={f.swatch} style={{ background: OVER_COLORS[i] }} aria-hidden />
            <span className={f.liText}>
              <span className={f.liMain}>{r.label}</span>
              <span className={f.liSub}>{r.detail}</span>
            </span>
            <span className={f.liAmt}>{inr(r.amount)}</span>
          </li>
        ))}
      </ul>
      <p className={cx(f.note, f.foot)}>
        <Info aria-hidden strokeWidth={2} />
        <span>
          Whole project: forecast <b>{inr(VILLA_COST.overBudget)}</b> over budget ({VILLA_COST.overRows.map((r) => r.label.toLowerCase()).join(", ")}). Contingency {inr(VILLA_COST.contingency)} not used yet.
        </span>
      </p>
    </Card>
  );
}

function CashTodayCard({ p, cue }: { p: number; cue?: TourCue }) {
  const low = CASH_WEEKS.find((w) => w.week === CASH_LOW.week)!;
  const rows = [
    { label: "Still to receive", sub: `${OWED.count} bills`, amount: OWED.total },
    { label: "To pay this week", sub: `By ${PAYABLES_WEEK.to}`, amount: PAYABLES_WEEK.total },
    { label: `Lowest, week ${CASH_LOW.week}`, sub: low.label, amount: CASH_LOW.closing },
  ];
  return (
    <Card className={f.topCard} title="Cash and bank today" sub={`${COMPANY.label} · ${TODAY.time}`} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <span className={cx(f.big, f.fig)}>{inr(countUp(CASH_TODAY, p))}</span>
      <ul className={f.list} style={{ marginTop: u(8) }}>
        {rows.map((r, i) => (
          <li key={r.label} className={f.li}>
            <span className={f.liText}>
              <span className={f.liMain}>{r.label}</span>
              <span className={f.liSub}>{r.sub}</span>
            </span>
            <span className={f.liAmt} style={i === 2 ? { color: TONES.amber.ink } : undefined}>
              {inr(r.amount)}
            </span>
          </li>
        ))}
      </ul>
      <p className={cx(f.note, f.foot)}>
        <Info aria-hidden strokeWidth={2} />
        {CASH_NOTE}.
      </p>
    </Card>
  );
}

function TaxCard({ p, cue }: { p: number; cue?: TourCue }) {
  const deposits = CASH_WEEKS.flatMap((w) => w.outs.filter((o) => o.label.startsWith("GST and TDS")).map((o) => ({ week: w.week, amount: o.amount })))[0];
  const rows = [
    { label: "GST on bills", value: `${percent(TAX.gstRate)}, sample setting` },
    { label: "TDS clients deduct", value: `${percent(TAX.tdsCompany)} · ${inr(KOCHI.toDate.tds)} so far` },
    { label: "TDS you deduct", value: `${percent(TAX.tdsIndividual)} for a person, ${percent(TAX.tdsCompany)} for a firm` },
    { label: "GST TDS", value: TAX.gstTds },
    { label: "E-way bill", value: `Goods above ${inr(TAX.ewayLimit)}` },
    ...(deposits ? [{ label: "Next deposits", value: `GST and TDS ${inr(deposits.amount)}, week ${deposits.week}` }] : []),
  ];
  return (
    <Card className={f.topCard} title="Tax" sub={TAX.gstNote} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <dl className={f.lines}>
        {rows.map((r) => (
          <div key={r.label}>
            <dt style={{ flex: "none" }}>{r.label}</dt>
            <dd style={{ whiteSpace: "normal", textAlign: "right", fontWeight: 500 }}>{r.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

/* ———————————————— money owed by age ———————————————— */

function AgeingCard({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const max = Math.max(...AGEING.map((a) => a.amount));
  const grow = easeOutCubic(span(p, 0.15, 0.8));
  const bills = s.band ? RECEIVABLES.filter((r) => r.band === s.band) : RECEIVABLES.filter((r) => r.age > 30);
  const head = s.band ? BAND_LABEL(s.band) : "Past 30 days";
  return (
    <Card
      className={f.fill}
      title="Money owed by age"
      sub={`${inr(OWED.total)} on ${OWED.count} bills`}
      action={<Chip tone="red">{`${inr(OWED.pastThirty.amount)} past 30 days`}</Chip>}
      id="ageing"
      style={{ ...rise(p, 0.12), ...ringFor(cue, "ageing") }}
    >
      <div className={f.bands} role={on ? "group" : undefined} aria-label={on ? "Age bands: pick one to list its bills" : undefined}>
        {AGEING.map((a, i) => (
          <Hit key={a.band} on={on ? () => on({ type: "band", band: a.band }) : undefined} className={cx(f.band, s.band === a.band && f.bandOn)} pressed={s.band === a.band} label={`${BAND_LABEL(a.band)}: ${inr(a.amount)}, ${a.count} ${a.count === 1 ? "bill" : "bills"}`} id={`band-${a.band}`} style={ringFor(cue, `band-${a.band}`)}>
            <span>{BAND_LABEL(a.band)}</span>
            <span className={f.bandBar}>
              <i style={{ width: `${(100 * a.amount * grow) / max}%`, background: TONES[AGE_TONE[i]].solid }} />
            </span>
            <span className={f.bandAmt}>{inr(a.amount)}</span>
            <span className={f.bandN}>{a.count}</span>
          </Hit>
        ))}
      </div>
      <div className={f.billsHead}>
        {head}
        <span>
          {bills.length} {bills.length === 1 ? "bill" : "bills"}
        </span>
      </div>
      <ul>
        {bills.map((r) => (
          <li key={r.project + r.bill} className={f.bill}>
            <span className={f.code}>{r.project}</span>
            <span className={f.liText}>
              <span className={f.liMain}>{r.bill}</span>
              <span className={f.liSub}>
                {r.age} days · {r.due}
              </span>
            </span>
            <span className={f.liAmt} style={r.age > 30 ? { color: TONES.red.ink } : undefined}>
              {inr(r.amount)}
            </span>
          </li>
        ))}
      </ul>
      <p className={cx(f.note, f.ageFoot)}>
        <Info aria-hidden strokeWidth={2} />
        <span>
          Retention held by clients <b>{inr(OWED.retentionHeld)}</b>, not yet due
        </span>
      </p>
    </Card>
  );
}

/* ———————————————— project cost ———————————————— */

function PackageTable({ p, cue }: { p: number; cue?: TourCue }) {
  const grow = easeOutCubic(span(p, 0.15, 0.85));
  const tot = VILLA_COST;
  return (
    <div className={f.ptable} role="table" aria-label="P-101 cost by package: budget and spent">
      <div className={cx(f.prow, f.phead)} role="row">
        <span role="columnheader">Package</span>
        <span role="columnheader">Spent</span>
        <span role="columnheader">Budget</span>
        <span role="columnheader">Spent</span>
      </div>
      {VILLA_PACKAGES.filter((x) => !x.changeOrders).map((x) => {
        const over = x.actual > x.budget;
        const used = Math.min(1, x.actual / x.budget) * grow;
        const ordered = Math.min(1, (x.actual + x.committed) / x.budget) * grow;
        return (
          <div key={x.id} className={cx(f.prow, over && f.pOver)} role="row" data-box={`pkg-${x.id}`} style={ringFor(cue, `pkg-${x.id}`)} title={x.note}>
            <span className={cx(f.pname, x.internal && f.pInternal)} role="cell">
              <span>{x.label}</span>
              {over && <b className={f.overTag}>+{percent((x.actual - x.budget) / x.budget, 1)}</b>}
            </span>
            <span className={f.pbar} role="cell" aria-label={`${percent(x.actual / x.budget)} of budget`}>
              {x.committed > 0 && <i style={{ width: `${(100 * ordered).toFixed(1)}%`, background: COMMITTED }} />}
              <i style={{ width: `${(100 * used).toFixed(1)}%`, background: over ? RED : BLUE }} />
            </span>
            <span role="cell">{inr(x.budget)}</span>
            <span role="cell">{inr(x.actual)}</span>
          </div>
        );
      })}
      <div className={cx(f.prow, f.ptotal)} role="row" data-box="costTotal" style={ringFor(cue, "costTotal")}>
        <span role="cell">Total</span>
        <span className={f.pbar} role="cell" aria-label={`${tot.usedPct}% of budget`}>
          <i style={{ width: `${(100 * ((tot.actual + tot.committed) / tot.budget) * grow).toFixed(1)}%`, background: COMMITTED }} />
          <i style={{ width: `${(100 * (tot.actual / tot.budget) * grow).toFixed(1)}%`, background: BLUE }} />
        </span>
        <span role="cell">{inr(tot.budget)}</span>
        <span role="cell">{inr(tot.actual)}</span>
      </div>
    </div>
  );
}

const TYPE_COLORS = [...CHART, TONES.slate.solid];

function TypeView({ p }: { p: number }) {
  const parts = VILLA_COST_BY_TYPE.filter((x) => x.amount > 0);
  const total = VILLA_COST.actual;
  return (
    <>
      <CostBreakdown parts={parts.map((x, i) => ({ label: x.label, value: x.amount, color: TYPE_COLORS[i] }))} w={376} h={196} fmt={(n) => inrShort(n, 2)} p={p} title={`P-101 spent ${inr(total)} by cost type (sample)`} />
      <div className={f.types}>
        {VILLA_COST_BY_TYPE.map((x) => {
          const i = parts.findIndex((q) => q.id === x.id);
          return (
            <div key={x.id} className={f.trow}>
              <i className={f.swatch} style={{ background: i >= 0 ? TYPE_COLORS[i] : "var(--line-2)" }} aria-hidden />
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{x.label}</span>
              <span className={f.pbar}>
                <i style={{ width: `${(100 * x.amount) / parts[0].amount}%`, background: i >= 0 ? TYPE_COLORS[i] : "transparent" }} />
              </span>
              <span>{inr(x.amount)}</span>
              <span>{percent(x.amount / total)}</span>
            </div>
          );
        })}
      </div>
    </>
  );
}

function CostCard({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const c = VILLA_COST;
  const stats = [
    { label: "Budget", value: c.budget, sub: `Margin ${c.plannedMargin.toFixed(1)}% planned` },
    { label: "Spent so far", value: c.actual, sub: `${c.usedPct.toFixed(1)}% of budget` },
    { label: "Ordered, not billed", value: c.committed, sub: `${c.committedRows.length} orders` },
    { label: "Forecast final", value: c.forecast, sub: `Margin ${c.forecastMargin.toFixed(1)}%`, warn: true },
  ];
  return (
    <Card
      title={`Project cost · P-101 ${VILLA_NAME.split(",")[0]}`}
      sub="Inside the company only. The client never sees this."
      action={
        <Segmented
          small
          label="Show cost"
          id="costView"
          value={s.view}
          items={[
            { id: "package" as const, label: "By package" },
            { id: "type" as const, label: "By cost type" },
          ]}
          onChange={on ? (view) => on({ type: "view", view }) : undefined}
          style={ringFor(cue, "costView")}
        />
      }
      id="cost"
      style={{ ...rise(p, 0.09), ...ringFor(cue, "cost") }}
    >
      <div className={f.costStats}>
        {stats.map((x) => (
          <div key={x.label} className={f.cs}>
            <span className={f.csLabel}>{x.label}</span>
            <span className={f.csValue}>{inr(countUp(x.value, p))}</span>
            <span className={f.csSub} style={x.warn ? { color: TONES.amber.ink, fontWeight: 600 } : undefined}>
              {x.sub}
            </span>
          </div>
        ))}
      </div>
      {s.view === "package" ? (
        <>
          <Legend
            style={{ marginBottom: u(8) }}
            items={[
              { label: "Spent", color: BLUE },
              { label: "Ordered, not billed", color: COMMITTED },
              { label: "Over budget", color: RED },
            ]}
          />
          <PackageTable p={p} cue={cue} />
          <p className={cx(f.note, f.costFoot)}>
            <Info aria-hidden strokeWidth={2} />
            <span>
              Forecast final <b>{inr(c.forecast)}</b>: <b>{inr(c.overBudget)}</b> over budget from {c.overRows.map((r) => `${r.label.toLowerCase()} ${inr(r.amount)}`).join(", ")}.
            </span>
          </p>
        </>
      ) : (
        <>
          <TypeView p={p} />
          <p className={cx(f.note, f.costFoot)}>
            <Info aria-hidden strokeWidth={2} />
            <span>The same {inr(c.actual)}, split by what it paid for. Every figure opens its bills, GRNs and wage sheets.</span>
          </p>
        </>
      )}
    </Card>
  );
}

/* ———————————————— cash flow ———————————————— */

const CW = 268;
const CH = 118;
const CPAD_L = 42;

function CashChart({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const padT = 14;
  const padB = 2;
  const tk = ticks(Math.max(...CASH_WEEKS.flatMap((w) => [w.inflow, w.outflow, w.closing])), 3);
  const top = tk[tk.length - 1];
  const ih = CH - padT - padB;
  const gw = (CW - CPAD_L) / CASH_WEEKS.length;
  const X = (i: number) => CPAD_L + gw * i + gw / 2;
  const Y = (v: number) => padT + ih - (v / top) * ih;
  const grow = easeOutCubic(span(p, 0.1, 0.75));
  const draw = cueK(cue, "line", easeOutCubic(span(p, 0.25, 0.95)));
  const pts = CASH_WEEKS.map((w, i) => [X(i), Y(w.closing)] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const lowI = CASH_WEEKS.findIndex((w) => w.week === CASH_LOW.week);
  const sel = CASH_WEEKS.findIndex((w) => w.week === s.week);
  const bw = 7;
  const bar = (x: number, v: number, color: string, key: string) => {
    const h = (v / top) * ih * grow;
    return h > 0 ? <rect key={key} x={x} y={Y(0) - h} width={bw} height={h} rx={2} fill={color} /> : null;
  };
  return (
    <svg viewBox={`0 0 ${CW} ${CH}`} style={{ width: u(CW), height: u(CH), display: "block", overflow: "visible" }} role="img" aria-label={`Cash for the next 8 weeks: money in, money out and the closing balance; lowest ${inr(CASH_LOW.closing)} in week ${CASH_LOW.week} (sample)`}>
      {sel >= 0 && <rect x={CPAD_L + gw * sel + 1.5} y={0} width={gw - 3} height={CH} rx={6} fill={TONES.blue.bg} />}
      {tk.map((v) => (
        <g key={v}>
          <line x1={CPAD_L} x2={CW} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "#D5D1C8" : "#ECE9E3"} strokeWidth="1" />
          <text x={CPAD_L - 6} y={Y(v) + 3.5} textAnchor="end" fontSize="11" fill="#5B6270">
            {inrAxis(v)}
          </text>
        </g>
      ))}
      {CASH_WEEKS.map((w, i) => (
        <g key={w.week}>
          {bar(X(i) - bw - 0.5, w.inflow, GREEN, "in")}
          {bar(X(i) + 0.5, w.outflow, RED, "out")}
        </g>
      ))}
      <path d={d} fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={(1 - draw).toFixed(3)} />
      {pts.map(([x, y], i) =>
        draw >= (i + 0.5) / pts.length ? <circle key={i} cx={x} cy={y} r={i === lowI ? 4.2 : 2.8} fill={i === lowI ? "#FFFFFF" : BLUE} stroke={i === lowI ? AMBER : BLUE} strokeWidth={i === lowI ? 2.4 : 1} /> : null,
      )}
      {draw >= (lowI + 0.5) / pts.length && (
        <text x={pts[lowI][0]} y={pts[lowI][1] + 16} textAnchor="middle" fontSize="11" fontWeight="600" fill={TONES.amber.ink}>
          {inrShort(CASH_LOW.closing, 2)}
        </text>
      )}
      {on &&
        CASH_WEEKS.map((w, i) => (
          <rect key={`hit${w.week}`} x={CPAD_L + gw * i} y={0} width={gw} height={CH} fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => on({ type: "week", week: w.week })} onClick={() => on({ type: "week", week: w.week })} />
        ))}
    </svg>
  );
}

/** "Wages ₹2,78,400, Suppliers ₹6,40,800 and 2 more": the biggest items first */
function itemsLine(items: readonly { label: string; amount: number }[], n = 2): string {
  if (!items.length) return "Nothing due in";
  const top = [...items].sort((a, b) => b.amount - a.amount);
  const head = top
    .slice(0, n)
    .map((x) => `${x.label} ${inrShort(x.amount, 2)}`)
    .join(", ");
  return top.length > n ? `${head} and ${top.length - n} more` : head;
}

function CashCard({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const w = CASH_WEEKS.find((x) => x.week === s.week) ?? CASH_WEEKS[CASH_LOW.week - 1];
  const low = w.week === CASH_LOW.week;
  return (
    <Card
      title="Cash flow"
      sub={`Next ${CASH_WEEKS.length} weeks · today ${inrShort(CASH_TODAY, 2)}`}
      action={
        <span className={f.legendMini}>
          <span>
            <i style={{ background: GREEN }} />
            In
          </span>
          <span>
            <i style={{ background: RED }} />
            Out
          </span>
          <span>
            <i className={f.legLine} style={{ background: BLUE }} />
            Closing
          </span>
        </span>
      }
      id="cash"
      style={{ ...rise(p, 0.15), ...ringFor(cue, "cash") }}
    >
      <div data-box="chart" style={{ position: "relative" }}>
        <CashChart s={s} on={on} p={p} cue={cue} />
        <span
          data-box={`week-${CASH_LOW.week}`}
          aria-hidden
          style={{ position: "absolute", left: u(CPAD_L + ((CW - CPAD_L) / CASH_WEEKS.length) * (CASH_LOW.week - 1)), top: 0, width: u((CW - CPAD_L) / CASH_WEEKS.length), height: u(CH), pointerEvents: "none", borderRadius: u(6), ...ringFor(cue, `week-${CASH_LOW.week}`) }}
        />
      </div>
      <div className={f.weeks} style={{ gridTemplateColumns: `${u(CPAD_L)} repeat(${CASH_WEEKS.length}, minmax(0, 1fr))` }} role={on ? "group" : undefined} aria-label={on ? "Pick a week" : undefined}>
        <span className={f.wk} style={{ justifyItems: "start" }}>
          Week
        </span>
        {CASH_WEEKS.map((x) => (
          <Hit key={x.week} on={on ? () => on({ type: "week", week: x.week }) : undefined} className={cx(f.wk, x.week === CASH_LOW.week && f.wkLow, x.week === w.week && f.wkOn)} pressed={x.week === w.week} label={`Week ${x.week}, ${x.label}`}>
            {x.week}
          </Hit>
        ))}
      </div>
      <div className={f.weekBox} data-box="weekBox" style={ringFor(cue, "weekBox")}>
        <div className={f.weekHead}>
          <b>
            Week {w.week} · {w.label}
          </b>
          {low && <Chip tone="amber" small>Lowest</Chip>}
          <span>
            Closes <b style={low ? { color: TONES.amber.ink } : undefined}>{inr(w.closing)}</b>
          </span>
        </div>
        <span className={f.flow}>
          <b className={f.in}>In {inr(w.inflow)}</b>
          <span>{itemsLine(w.ins)}</span>
        </span>
        <span className={f.flow}>
          <b className={f.out}>Out {inr(w.outflow)}</b>
          <span>{itemsLine(w.outs)}</span>
        </span>
      </div>
    </Card>
  );
}

/* ———————————————— what the client sees ———————————————— */

function ClientViewCard({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const lump = s.contract === "lump";
  const doing = VILLA_PACKAGES.filter((x) => !x.internal && x.done > 0 && x.done < 100)
    .sort((a, b) => b.value - a.value)
    .slice(0, 3);
  const types = [...VILLA_COST_BY_TYPE].sort((a, b) => b.amount - a.amount).slice(0, 3);
  const cp = VILLA_COST_PLUS_PREVIEW;
  return (
    <Card className={f.fill} title="What the client sees" sub={`${FAISAL.name}'s portal, by contract type`} id="clientView" style={{ ...rise(p, 0.18), ...ringFor(cue, "clientView") }}>
      <Segmented
        small
        label="Contract type"
        id="contract"
        value={s.contract}
        items={[
          { id: "lump" as const, label: "Lump sum (this contract)" },
          { id: "costPlus" as const, label: "Cost plus" },
        ]}
        onChange={on ? (contract) => on({ type: "contract", contract }) : undefined}
        style={{ alignSelf: "flex-start", ...ringFor(cue, "contract") }}
      />
      {lump ? (
        <div className={f.cv}>
          <div className={f.cvTop}>
            <span className={f.cvLabel}>Value of work done</span>
            <span className={f.cvFig}>{inr(VILLA_BILLING.workDone)}</span>
          </div>
          <span className={f.cvLabel} style={{ marginTop: u(-4) }}>
            {PROJECTS["P-101"].done}% of {inr(VILLA.contract)} · by package, in progress:
          </span>
          {doing.map((x) => (
            <div key={x.id} className={f.cvRow}>
              <span>{x.label}</span>
              <Progress value={x.done / 100} h={6} color={GREEN} />
              <span>{inr(x.value)}</span>
            </div>
          ))}
          <div className={f.cvSum}>
            <span>
              Paid <b>{inr(VILLA_BILLING.paid)}</b>
            </span>
            <span>No cost, budget or margin</span>
          </div>
        </div>
      ) : (
        <div className={f.cv}>
          <div className={f.cvTop}>
            <span className={f.cvLabel}>Real spend so far</span>
            <span className={f.cvFig}>{inr(cp.cost)}</span>
          </div>
          <span className={f.cvLabel} style={{ marginTop: u(-4) }}>
            By cost type, every bill open:
          </span>
          {types.map((x, i) => (
            <div key={x.id} className={f.cvRow}>
              <span>{x.label}</span>
              <Progress value={x.amount / types[0].amount} h={6} color={TYPE_COLORS[i]} />
              <span>{inr(x.amount)}</span>
            </div>
          ))}
          <div className={f.cvSum}>
            <span>
              Fee {cp.feePct}% <b>{inr(cp.fee)}</b>
            </span>
            <span>
              Total <b>{inr(cp.total)}</b>
            </span>
          </div>
        </div>
      )}
    </Card>
  );
}

/* ———————————————— Accounts: the page ———————————————— */

export function AccountsPage({ p = 1, s = ACCOUNTS_DEFAULT, on, cue }: ScreenProps<AccountsState, AccountsAction>) {
  const tabs: { id: AccountsTab; label: string; count?: number }[] = [
    { id: "bills", label: "Bills", count: RECEIVABLES.length },
    { id: "receipts", label: "Receipts", count: RECEIVED_OCT.rows.length },
    { id: "payables", label: "Payables", count: PAYABLES_WEEK.rows.length },
    { id: "cost", label: "Project cost" },
    { id: "cash", label: "Cash flow" },
    { id: "tax", label: "Tax" },
  ];
  const top =
    s.tab === "receipts" ? (
      <ReceiptsCard p={p} cue={cue} />
    ) : s.tab === "payables" ? (
      <PayablesCard p={p} cue={cue} />
    ) : s.tab === "cost" ? (
      <OverrunCard p={p} cue={cue} />
    ) : s.tab === "cash" ? (
      <CashTodayCard p={p} cue={cue} />
    ) : s.tab === "tax" ? (
      <TaxCard p={p} cue={cue} />
    ) : (
      <BillCard p={p} cue={cue} />
    );
  return (
    <>
      <TopBar kicker={`${COMPANY.label} · ${TODAY.short} ${YEAR} · ${TODAY.time}`} title="Accounts and billing" user={LAKSHMI.name} newLabel="New bill" />
      <Page className={f.acc}>
        <div className={f.accHead}>
          <Tabs items={tabs} value={s.tab} onChange={on ? (tab) => on({ type: "tab", tab }) : undefined} label="Accounts sections" id="tabs" style={{ boxShadow: "none", ...ringFor(cue, "tabs") }} />
          <TaxStrip cue={cue} />
        </div>
        <div className={f.accGrid}>
          <div className={f.col}>
            {top}
            <AgeingCard s={s} on={on} p={p} cue={cue} />
          </div>
          <CostCard s={s} on={on} p={p} cue={cue} />
          <div className={f.col}>
            <CashCard s={s} on={on} p={p} cue={cue} />
            <ClientViewCard s={s} on={on} p={p} cue={cue} />
          </div>
        </div>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 13. Automations and WhatsApp ═══════════════════════════════ */

export type TemplateId = keyof typeof PREVIEWS;
/** The preview's language chips: Arabic comes with Lintora in Arabic (an add-on) */
export type PreviewLang = "en" | "ml" | "hi" | "ar";
export type AutomationsState = {
  /** the group chip that filters the rules list */
  group: RuleGroup;
  /** the rule opened in four parts */
  open: string;
  /** the template shown in the WhatsApp preview */
  tpl: TemplateId;
  lang: PreviewLang;
  /** rules switched away from their sample state in this visit */
  flipped: readonly string[];
  toast: string | null;
};
export type AutomationsAction =
  | { type: "group"; group: RuleGroup }
  | { type: "open"; id: string }
  | { type: "toggle"; id: string }
  | { type: "tpl"; tpl: TemplateId }
  | { type: "lang"; lang: PreviewLang };

const TEMPLATES = Object.keys(PREVIEWS) as TemplateId[];
const ruleOf = (id: string) => RULES.find((r) => r.id === id);
const isTemplate = (id: string): id is TemplateId => TEMPLATES.includes(id as TemplateId);
/** A template opens in its first language (the wage slip in Hindi, the rest in English) */
const firstLang = (t: TemplateId) => (Object.keys(PREVIEWS[t].texts)[0] ?? "en") as PreviewLang;
const isOn = (s: AutomationsState, r: Rule) => r.on !== s.flipped.includes(r.id);

export const AUTOMATIONS_DEFAULT: AutomationsState = { group: "Clients", open: AR06.id, tpl: "AR-06", lang: "en", flipped: [], toast: null };

export function automationsReduce(s: AutomationsState, a: AutomationsAction): AutomationsState {
  switch (a.type) {
    case "group":
      return a.group === s.group ? s : { ...s, group: a.group, toast: null };
    case "open": {
      const r = ruleOf(a.id);
      if (!r) return s;
      const tpl = isTemplate(r.id) ? r.id : s.tpl;
      return { ...s, open: r.id, group: r.group, tpl, lang: tpl === s.tpl ? s.lang : firstLang(tpl), toast: null };
    }
    case "toggle": {
      const r = ruleOf(a.id);
      if (!r) return s;
      if (r.addOn === "Developer sales" && !r.on) return { ...s, toast: `${r.id} needs the developer sales add-on` };
      const flipped = s.flipped.includes(r.id) ? s.flipped.filter((x) => x !== r.id) : [...s.flipped, r.id];
      const now = r.on !== flipped.includes(r.id);
      const toast = now ? (r.note && !r.on ? `${r.id} is on. ${r.note}` : `${r.id} is on`) : `${r.id} is off. Nothing sends until you switch it on`;
      return { ...s, flipped, toast };
    }
    case "tpl": {
      const r = ruleOf(a.tpl)!;
      return { ...s, tpl: a.tpl, lang: firstLang(a.tpl), open: r.id, group: r.group, toast: null };
    }
    case "lang":
      return a.lang === s.lang ? s : { ...s, lang: a.lang };
  }
}

/** Camera targets on the 1280 x 760 canvas (default state; checked against the DOM on /dev/cx-finance) */
export const AUTOMATIONS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  rules: { x: 224, y: 84, w: 336, h: 664 },
  groups: { x: 242, y: 145, w: 300, h: 78 },
  "r-AR-06": { x: 234, y: 233, w: 316, h: 44 },
  strip: { x: 572, y: 84, w: 692, h: 64 },
  detail: { x: 572, y: 160, w: 388, h: 588 },
  when: { x: 590, y: 222, w: 352, h: 40 },
  if: { x: 590, y: 270, w: 352, h: 62 },
  send: { x: 590, y: 340, w: 352, h: 62 },
  at: { x: 590, y: 410, w: 352, h: 62 },
  guards: { x: 590, y: 502, w: 352, h: 52 },
  log: { x: 590, y: 584, w: 352, h: 112 },
  preview: { x: 972, y: 160, w: 292, h: 588 },
  templates: { x: 972, y: 160, w: 292, h: 62 },
  langs: { x: 972, y: 230, w: 292, h: 32 },
  phone: { x: 972, y: 270, w: 292, h: 478 },
};

/** Who each group's messages go to */
const WHO: Record<RuleGroup, string> = {
  Sales: "the lead",
  Clients: "the client",
  Money: "the client",
  "Staff and site": "the team",
  Procurement: "the supplier",
  Subcontractors: "the subcontractor",
  Equipment: "the fleet manager",
  Workforce: "the worker",
  Developers: "the buyer",
};
const OUTSIDE: readonly RuleGroup[] = ["Sales", "Clients", "Money", "Procurement", "Subcontractors", "Developers"];
/** Rules whose message goes to someone other than their group's usual person (features.md §6.1) */
const WHO_RULE: Partial<Record<string, string>> = { "AR-23": "the consultant", "AR-29": "the owner" };
const whoOf = (r: Rule) => WHO_RULE[r.id] ?? WHO[r.group];

/** A rule in four parts: AR-06 from its own record, the rest from their trigger and group */
function partsOf(r: Rule) {
  if (r.id === AR06.id) return { when: AR06.when, ifs: AR06.ifs as readonly string[], send: AR06.send, at: AR06.at, guards: AR06.guards as readonly string[] };
  const outside = OUTSIDE.includes(r.group);
  const who = whoOf(r);
  const anyHour = /any hour/.test(r.when);
  const timed = /\d:\d\d/.test(r.when);
  const ifs = [r.addOn ? (r.addOn === "Developer sales" ? "The developer sales add-on is on" : `The ${r.addOn} is on`) : r.group === "Workforce" || r.group === "Staff and site" ? "The person works on the project" : "The project is active", ...(outside ? [`${who[0].toUpperCase()}${who.slice(1)} agreed to WhatsApp`] : [])];
  return {
    when: r.when,
    ifs,
    send: `WhatsApp to ${who}: the "${r.name}" message`,
    at: anyHour ? "Right away, any hour" : timed ? "At the time in When" : outside ? "Right away. Never 9:00 pm to 8:00 am in their time zone." : "Right away, in working hours",
    guards: outside ? [AR06.guards[0], AR06.guards[1], AR06.guards[3]] : anyHour ? [] : [AR06.guards[1]],
  };
}

const PART_ICON = { when: CalendarClock, if: Filter, send: Send, at: Clock } as const;

function Part({ k, label, cue, children }: { k: keyof typeof PART_ICON; label: string; cue?: TourCue; children: ReactNode }) {
  const I = PART_ICON[k];
  return (
    <div className={f.part} data-box={k} style={ringFor(cue, k)}>
      <span className={f.partTag}>
        <I aria-hidden strokeWidth={2.2} />
        {label}
      </span>
      <div className={f.partBody}>{children}</div>
    </div>
  );
}

/* ———————————————— the rules list ———————————————— */

function RulesCard({ s, on, p, cue }: { s: AutomationsState; on?: (a: AutomationsAction) => void; p: number; cue?: TourCue }) {
  const onCount = RULES.filter((r) => isOn(s, r)).length;
  const rows = RULES.filter((r) => r.group === s.group);
  return (
    <Card
      className={f.rules}
      title="Rules"
      sub={`${onCount} of ${RULE_COUNTS.total} on · ${RULE_COUNTS.core} core, ${RULE_COUNTS.addOn} with add-ons`}
      action={<Chip tone="blue">{`${RUNS_TODAY.total} runs today`}</Chip>}
      id="rules"
      style={{ ...rise(p, 0), ...ringFor(cue, "rules") }}
    >
      <div className={f.groups} role={on ? "group" : undefined} aria-label={on ? "Rule groups" : undefined} data-box="groups" style={ringFor(cue, "groups")}>
        {RULE_GROUPS.map((g) => (
          <Hit key={g} on={on ? () => on({ type: "group", group: g }) : undefined} className={cx(f.grp, s.group === g && f.grpOn)} pressed={s.group === g}>
            {g} <b>{RULES.filter((r) => r.group === g).length}</b>
          </Hit>
        ))}
      </div>
      <ul className={f.ruleList}>
        {rows.map((r) => {
          const lit = isOn(s, r);
          const opened = r.id === s.open;
          const changed = s.flipped.includes(r.id);
          const meta = r.runsToday ? (
            <>
              <b>{r.runsToday}</b> today
            </>
          ) : changed && lit && r.note ? (
            "Starts tomorrow"
          ) : (
            r.lastRun ?? (lit ? "Not run yet" : "Off")
          );
          return (
            <li key={r.id} className={cx(f.rule, opened && f.ruleOn, !lit && f.ruleOff)} data-box={`r-${r.id}`} style={ringFor(cue, `r-${r.id}`)}>
              <Hit on={on ? () => on({ type: "open", id: r.id }) : undefined} className={f.ruleMain} label={`Open ${r.id} ${r.name}`}>
                <span className={f.ruleId}>{r.id}</span>
                <span className={f.ruleText}>
                  <span className={f.ruleName}>
                    <span>{r.name}</span>
                    {r.addOn && <AddOn />}
                  </span>
                  <span className={f.ruleWhen}>{r.note && lit && !r.runsToday && !r.lastRun ? r.note : r.when}</span>
                </span>
              </Hit>
              <span className={f.ruleSide}>
                <Switch on={lit} label={`${r.id} ${r.name}: ${lit ? "on" : "off"}`} onToggle={on ? () => on({ type: "toggle", id: r.id }) : undefined} />
                <small>{meta}</small>
              </span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/* ———————————————— the week strip ———————————————— */

function WeekStrip({ p, cue }: { p: number; cue?: TourCue }) {
  const w = WHATSAPP_WEEK;
  const cells = [
    { label: "Sent", n: w.sent, dot: TONES.slate.dot },
    { label: "Delivered", n: w.delivered, dot: BLUE, of: w.sent },
    { label: "Read", n: w.read, dot: GREEN, of: w.sent },
    { label: "Replies", n: w.replies, dot: CHART[4] },
    { label: "Failed", n: w.failed, dot: RED },
  ];
  return (
    <Card className={f.strip} id="strip" style={{ ...rise(p, 0.04), ...ringFor(cue, "strip") }}>
      <span className={f.stripLabel}>
        <b>WhatsApp this week</b>
        Mon 26 to {TODAY.short}
      </span>
      {cells.map((c) => (
        <span key={c.label} className={f.st}>
          <span className={f.stValue} style={c.label === "Failed" ? { color: TONES.red.ink } : undefined}>
            {countUp(c.n, p)}
          </span>
          <span className={f.stLabel}>
            <i style={{ background: c.dot }} aria-hidden />
            {c.label}
            {c.of ? ` · ${percent(c.n / c.of)}` : ""}
          </span>
        </span>
      ))}
    </Card>
  );
}

/* ———————————————— the open rule ———————————————— */

function DetailCard({ s, on, p, cue }: { s: AutomationsState; on?: (a: AutomationsAction) => void; p: number; cue?: TourCue }) {
  const r = ruleOf(s.open) ?? ruleOf(AR06.id)!;
  const parts = partsOf(r);
  const lit = isOn(s, r);
  const featured = r.id === AR06.id;
  const sent = AR06.log.filter((x) => x.sent).length;
  const read = AR06.log.filter((x) => x.read).length;
  const replies = AR06.log.filter((x) => x.reply).length;
  return (
    <Card
      className={f.detail}
      title={
        <span className={f.dTitle}>
          {r.id} · {r.name}
          {r.addOn && <AddOn />}
        </span>
      }
      sub={`${r.group} · ${featured ? `template tagged ${AR06.category.toLowerCase()}` : `sends to ${whoOf(r)}`}`}
      action={
        <span style={{ display: "inline-flex", alignItems: "center", gap: u(8) }}>
          <Chip tone={lit ? "green" : "slate"}>{lit ? "On" : "Off"}</Chip>
          <Switch on={lit} label={`${r.id}: ${lit ? "on" : "off"}`} onToggle={on ? () => on({ type: "toggle", id: r.id }) : undefined} />
        </span>
      }
      id="detail"
      style={{ ...rise(p, 0.08), ...ringFor(cue, "detail") }}
    >
      <div className={f.parts}>
        <Part k="when" label="When" cue={cue}>
          <b>{parts.when}</b>
        </Part>
        <Part k="if" label="If" cue={cue}>
          {parts.ifs.map((x, i) => (
            <span key={x} className={f.partLine}>
              {i > 0 && <span className={f.and}>and</span>}
              {x}
            </span>
          ))}
        </Part>
        <Part k="send" label="Send" cue={cue}>
          <span>{parts.send}</span>
          {featured && (
            <span className={f.partLine}>
              <Chip tone="blue" small>
                {AR06.category}
              </Chip>
              <span className={kitStyles.muted} style={{ fontSize: u(11) }}>
                Template in English and Malayalam
              </span>
            </span>
          )}
        </Part>
        <Part k="at" label="At" cue={cue}>
          <span>{parts.at}</span>
        </Part>
      </div>
      <p className={f.sub}>
        Checks before it sends<span>{parts.guards.length ? `${parts.guards.length} ${parts.guards.length === 1 ? "check" : "checks"}` : "None: it must go at once"}</span>
      </p>
      <div className={f.guards} data-box="guards" style={ringFor(cue, "guards")}>
        {parts.guards.map((g) => (
          <Chip key={g} tone="slate" line icon={ShieldCheck} small>
            {g}
          </Chip>
        ))}
      </div>
      <p className={f.sub}>
        Run log
        <span>{featured ? `Last ${AR06.log.length} Saturdays: ${sent} sent, ${read} read, ${replies} ${replies === 1 ? "reply" : "replies"}` : r.runsToday ? `${r.runsToday} ${r.runsToday === 1 ? "run" : "runs"} today` : ""}</span>
      </p>
      <div className={f.log} data-box="log" style={ringFor(cue, "log")}>
        {featured ? (
          AR06.log.map((x) => (
            <div key={x.date} className={f.logRow}>
              <span>
                {x.date} · {FAISAL.name}
              </span>
              <Chip tone="green" small>
                Sent
              </Chip>
              <Chip tone={x.read ? "blue" : "slate"} small>
                {x.read ? "Read" : "Not read"}
              </Chip>
              <Chip tone={x.reply ? "green" : "slate"} small dot={false}>
                {x.reply ? "Replied" : "No reply"}
              </Chip>
            </div>
          ))
        ) : r.runsToday || r.lastRun ? (
          <div className={f.logRow}>
            <span>{r.runsToday ? `Today, last at ${r.lastRun}` : `Last run ${r.lastRun}`}</span>
            <Chip tone="green" small>
              {r.runsToday ? `${r.runsToday} sent` : "Sent"}
            </Chip>
          </div>
        ) : (
          <p className={f.empty}>
            {lit ? <Clock aria-hidden strokeWidth={2} /> : <CircleSlash aria-hidden strokeWidth={2} />}
            {lit ? (r.note && s.flipped.includes(r.id) ? r.note : "Not run yet. It runs the next time its trigger happens.") : "Off. Switch it on to start; nothing has been sent."}
          </p>
        )}
      </div>
      {featured && (
        <p className={cx(f.note)} style={{ marginTop: "auto", paddingTop: u(10) }}>
          <Bell aria-hidden strokeWidth={2} />
          <span>
            This Saturday&apos;s draft is <b>{AR06.status.toLowerCase()}</b>. Nothing goes to a client before the PM approves.
          </span>
        </p>
      )}
    </Card>
  );
}

/* ———————————————— the WhatsApp preview ———————————————— */

const LANGS: { id: PreviewLang; label: string; addOn?: boolean }[] = [
  { id: "en", label: "English" },
  { id: "ml", label: SLIP_LANGS.find((l) => l.id === "ml")!.label },
  { id: "hi", label: SLIP_LANGS.find((l) => l.id === "hi")!.label },
  { id: "ar", label: "العربية", addOn: true },
];
const LANG_NAME: Record<PreviewLang, string> = { en: "English", ml: "Malayalam", hi: "Hindi", ar: "Arabic" };
const toCheck = (l: PreviewLang) => l !== "ar" && (SLIP_LANGS.find((x) => x.id === l)?.toCheck ?? false);

/** The message text with its [portal link] and [pay link] placeholders drawn as link-coloured words (not links) */
function Msg({ text }: { text: string }) {
  const parts = text.split(/(\[portal link\]|\[pay link\])/);
  return (
    <span className={f.msg}>
      {parts.map((t, i) =>
        t === "[portal link]" || t === "[pay link]" ? (
          <span key={i} className={f.link}>
            {t.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{t}</span>
        ),
      )}
    </span>
  );
}

function Shots({ n, seeds, date }: { n: number; seeds: readonly number[]; date: string }) {
  return (
    <div className={f.shots} style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
      {seeds.slice(0, n).map((seed, i) => (
        <div key={seed} className={f.shot}>
          <div style={{ position: "absolute", left: "-40%", top: "-30%", width: "180%" }}>
            <CameraFeed name="" seed={seed} progress={0.78} live={false} sample={false} small label={`Sample photo ${i + 1} of ${n}, an illustration`} />
          </div>
          <span className={f.stamp}>
            <MapPin aria-hidden strokeWidth={2} />
            {SITE_REPORT.photos.stamp} · {date}
          </span>
        </div>
      ))}
    </div>
  );
}

function PreviewCol({ s, on, p, cue }: { s: AutomationsState; on?: (a: AutomationsAction) => void; p: number; cue?: TourCue }) {
  const pv = PREVIEWS[s.tpl];
  const rule = ruleOf(pv.rule)!;
  const text = s.lang === "ar" ? undefined : pv.texts[s.lang as Lang];
  const draft = s.tpl === "AR-06";
  const day = draft ? TODAY.days.sat : (rule.lastRun ?? TODAY.short);
  const slide = cueK(cue, "preview", 1) * easeOutCubic(span(p, 0.2, 0.7));
  const shotDate = draft ? SITE_REPORT.date : (rule.lastRun ?? TODAY.short).replace(/^\w+ /, "");
  return (
    <div className={f.pv} data-box="preview" style={ringFor(cue, "preview")}>
      <div className={f.tpls} role={on ? "group" : undefined} aria-label={on ? "Templates" : undefined} data-box="templates" style={ringFor(cue, "templates")}>
        {TEMPLATES.map((t) => (
          <Hit key={t} on={on ? () => on({ type: "tpl", tpl: t }) : undefined} className={cx(f.tpl, s.tpl === t && f.tplOn)} pressed={s.tpl === t} label={`Preview ${t} ${ruleOf(t)!.name}`}>
            <b>{t}</b>
            <span>{ruleOf(t)!.name}</span>
          </Hit>
        ))}
      </div>
      <div className={f.langs} role={on ? "radiogroup" : undefined} aria-label={on ? "Language" : undefined} data-box="langs" style={ringFor(cue, "langs")}>
        {LANGS.map((l) => {
          const has = l.id !== "ar" && !!pv.texts[l.id as Lang];
          const cls = cx(f.lang, s.lang === l.id && f.langOn, !has && s.lang !== l.id && f.langOff, l.addOn && f.langAr);
          const body = (
            <>
              <span lang={l.id}>{l.label}</span>
              {l.addOn && <Sparkles aria-label="Add-on" strokeWidth={2} style={{ width: u(11), height: u(11), color: TONES.amber.ink }} />}
            </>
          );
          return on ? (
            <button key={l.id} type="button" role="radio" aria-checked={s.lang === l.id} aria-label={`${LANG_NAME[l.id]}${l.addOn ? ", add-on" : ""}`} className={cls} onClick={() => on({ type: "lang", lang: l.id })}>
              {body}
            </button>
          ) : (
            <span key={l.id} className={cls}>
              {body}
            </span>
          );
        })}
      </div>
      <div className={f.phone} data-box="phone" style={{ opacity: Math.min(1, 0.2 + slide), transform: slide < 1 ? `translateY(${u(Number((40 * (1 - slide)).toFixed(2)))})` : undefined, ...ringFor(cue, "phone") }}>
        <WhatsAppPhone s={s} text={text} day={day} draft={draft} shotDate={shotDate} />
      </div>
      <div className={f.pvFoot}>
        {s.tpl === "AR-13" ? (
          <>
            <span>
              This week: {WHATSAPP_WEEK.payReminders} sent, {WHATSAPP_WEEK.paidAfter} paid
            </span>
            <AddOn>Pay link: add-on</AddOn>
          </>
        ) : s.lang === "ar" ? (
          <>
            <span>Screens and templates</span>
            <AddOn>Arabic (add-on)</AddOn>
          </>
        ) : text && toCheck(s.lang) ? (
          <>
            <span>
              <Languages aria-hidden strokeWidth={2} style={{ width: u(12), height: u(12), verticalAlign: u(-2), marginRight: u(4) }} />
              {LANG_NAME[s.lang]} translation to be checked
            </span>
          </>
        ) : (
          <span>
            {rule.id} · {rule.when}
          </span>
        )}
      </div>
    </div>
  );
}

function WhatsAppPhone({ s, text, day, draft, shotDate }: { s: AutomationsState; text?: string; day: string; draft: boolean; shotDate: string }) {
  const pv = PREVIEWS[s.tpl];
  const rule = ruleOf(pv.rule)!;
  const k = kitStyles;
  return (
    <section className={k.wa}>
      <div className={k.waHead}>
        <span className={k.waAvatar} aria-hidden>
          <MessageCircle strokeWidth={2} />
        </span>
        <div style={{ minWidth: 0 }}>
          <p className={k.waName}>{pv.to}</p>
          <p className={k.waSub}>
            {COMPANY.name} · {rule.name} ({rule.id})
          </p>
        </div>
      </div>
      <div className={k.waBody}>
        <span className={k.waDay}>{day}</span>
        {draft ? (
          <span className={f.sys}>
            <Clock aria-hidden strokeWidth={2.2} />
            Draft · {pv.status}
          </span>
        ) : (
          <span className={cx(f.sys, f.sysGreen)}>
            <CircleCheck aria-hidden strokeWidth={2.2} />
            Sent by rule {rule.id}
          </span>
        )}
        {text ? (
          <div className={cx(k.bubble, k.bubbleOut)} lang={s.lang}>
            {pv.photos ? <Shots n={pv.photos} seeds={s.tpl === "AR-34" ? [3, 7] : [0, 1, 2]} date={shotDate} /> : null}
            <Msg text={text} />
            <span className={k.bubbleMeta}>
              {draft ? "5:00 pm" : null}
              {!draft && <CircleCheck aria-label="Delivered" strokeWidth={2.2} style={{ color: "#1B4FB8" }} />}
            </span>
          </div>
        ) : (
          <p className={f.empty} style={{ background: "#FFFFFF" }}>
            <Languages aria-hidden strokeWidth={2} />
            {s.lang === "ar" ? "Arabic templates come with the Arabic add-on. Add it to send this message in Arabic." : `No ${LANG_NAME[s.lang]} version yet. Add one to send this message in ${LANG_NAME[s.lang]}.`}
          </p>
        )}
      </div>
    </section>
  );
}

/* ———————————————— Automations: the page ———————————————— */

export function AutomationsPage({ p = 1, s = AUTOMATIONS_DEFAULT, on, cue }: ScreenProps<AutomationsState, AutomationsAction>) {
  return (
    <>
      <TopBar kicker={`WhatsApp to clients, staff and suppliers · ${TODAY.short} ${YEAR}`} title="Automations" user={ANIL.name} newLabel="New rule" />
      <Page className={f.auto}>
        <RulesCard s={s} on={on} p={p} cue={cue} />
        <WeekStrip p={p} cue={cue} />
        <DetailCard s={s} on={on} p={p} cue={cue} />
        <PreviewCol s={s} on={on} p={p} cue={cue} />
        <Toast show={!!s.toast}>
          <Zap aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}
