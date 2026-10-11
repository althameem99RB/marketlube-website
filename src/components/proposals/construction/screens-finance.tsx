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
  CalendarClock,
  CheckCheck,
  CircleCheck,
  CircleSlash,
  Clock,
  EyeOff,
  Filter,
  Info,
  Languages,
  MapPin,
  MessageCircle,
  ReceiptText,
  Send,
  ShieldCheck,
  UserRound,
  Zap,
} from "lucide-react";
import {
  AGEING,
  AR06,
  BILL_BANK,
  CASH_LOW,
  CASH_NOTE,
  CASH_TODAY,
  CASH_WEEKS,
  CLIENTS,
  COMPANY,
  DRAFT_PHOTOS,
  FRAME_OVERRUN,
  KOCHI,
  OWED,
  PAYABLES_WEEK,
  PREVIEWS,
  PROJECTS,
  QUIET_HOURS,
  RECEIVABLES,
  RECEIVED_OCT,
  RULES,
  RULE_COUNTS,
  RULE_GROUPS,
  RUNS_TODAY,
  SHORT_DELIVERY_PHOTOS,
  SLIP_LABELS,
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
  WHATSAPP_WEEK_FROM,
  type AgeBand,
  type CashWeek,
  type Lang,
  type Rule,
  type RuleGroup,
} from "./data";
import { CostBreakdown, ticks } from "./charts";
import { countUp, easeOutCubic, inr, inrAxis, inrShort, percent, span } from "./format";
import { SampleQr } from "./qr";
import { StagePhotoArt } from "./screens-client";
import { AddOn, Btn, CHART, Card, Chip, Legend, Page, Segmented, Switch, TONES, Tabs, Toast, TopBar, cueK, cx, kitStyles, ringFor, rise, u, type Box, type ScreenProps, type Tone, type TourCue } from "./kit";
import f from "./finance.module.css";

/* ———————————————— shared ———————————————— */

const LAKSHMI = STAFF.lakshmi;
const ANIL = STAFF.anil;
const P101 = PROJECTS["P-101"];
const FAISAL = CLIENTS[P101.client];
const YEAR = TODAY.iso.slice(0, 4);
const BLUE = TONES.blue.solid;
const GREEN = TONES.green.solid;
const RED = TONES.red.solid;
const AMBER = TONES.amber.dot;
const COMMITTED = "#BFD0F2";

const ruleOf = (id: string) => RULES.find((r) => r.id === id);
const AR13 = ruleOf("AR-13")!;
/** Every clock time in a line of text ("7:00 pm and 8:30 pm") */
const clocksIn = (t?: string): string[] => (t ? [...(t.match(/\d{1,2}:\d\d [ap]m/g) ?? [])] : []);
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/**
 * A list that scrolls inside the screen (its ref, in the viewer only). The site's smooth scroll takes the mouse wheel
 * for the page, so a list that really runs past its box is marked data-lenis-prevent and the wheel moves the list; a
 * list that fits is left alone and the page keeps its own scroll.
 */
const nestedScroll = (el: HTMLElement | null) => {
  if (el) el.toggleAttribute("data-lenis-prevent", el.scrollHeight > el.clientHeight + 1);
};

/** A live control (a button) with a handler, the same look inert without one */
function Hit({ on, className, label, pressed, id, title, style, children }: { on?: () => void; className?: string; label?: string; pressed?: boolean; id?: string; title?: string; style?: CSSProperties; children: ReactNode }) {
  if (on)
    return (
      <button type="button" className={className} aria-label={label} aria-pressed={pressed} onClick={on} data-box={id} title={title} style={style}>
        {children}
      </button>
    );
  return (
    <span className={className} data-box={id} title={title} style={style}>
      {children}
    </span>
  );
}

/* ═══════════════════════════════ 12. Accounts and billing ═══════════════════════════════ */

export type AccountsTab = "bills" | "receipts" | "payables" | "cost" | "cash" | "tax";
export type CostView = "package" | "type";
export type ContractView = "lump" | "costPlus";
export type AccountsState = {
  /** the section tab: it picks the panel at the top left (the due bill, receipts, payables, the overrun, a cash week, tax) */
  tab: AccountsTab;
  /** project cost by package or by cost type */
  view: CostView;
  /** the client view preview: this lump sum contract, or the same villa as if it were cost plus */
  contract: ContractView;
  /** the age band whose bills are listed (null: the bills past 30 days) */
  band: AgeBand | null;
  /** the cash flow week whose ins and outs show (hover or click a week) */
  week: number;
  /** the main action: a payment reminder for the due bill, sent from this screen */
  reminded: boolean;
};
export type AccountsAction =
  | { type: "tab"; tab: AccountsTab }
  | { type: "view"; view: CostView }
  | { type: "contract"; contract: ContractView }
  | { type: "band"; band: AgeBand }
  | { type: "week"; week: number }
  | { type: "remind" };

export const ACCOUNTS_DEFAULT: AccountsState = { tab: "bills", view: "package", contract: "lump", band: null, week: CASH_LOW.week, reminded: false };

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
    case "remind":
      return s.reminded ? s : { ...s, reminded: true };
  }
}

/** Camera targets on the 1280 x 760 canvas (default state; measured from the DOM in the viewer, 11 Oct 2026) */
export const ACCOUNTS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  tabs: { x: 224, y: 84, w: 466, h: 34 },
  tax: { x: 777, y: 86, w: 487, h: 26 },
  bill: { x: 224, y: 128, w: 284, h: 300 },
  remindBtn: { x: 406, y: 379, w: 84, h: 28 },
  ageing: { x: 224, y: 440, w: 284, h: 308 },
  "band-0 to 30 days": { x: 236, y: 504, w: 260, h: 21 },
  cost: { x: 520, y: 128, w: 444, h: 620 },
  "pkg-frame": { x: 538, y: 358, w: 408, h: 23 },
  costTotal: { x: 538, y: 682, w: 408, h: 27 },
  cash: { x: 976, y: 128, w: 288, h: 307 },
  "week-3": { x: 1087, y: 192, w: 26, h: 98 },
  clientView: { x: 976, y: 447, w: 288, h: 301 },
};

const BAND_LABEL = (b: AgeBand) => (b.endsWith("days") ? b : `${b} days`);
const AGE_TONE: Tone[] = ["blue", "amber", "orange", "red"];

/** The tax line beside the tabs: TDS that clients deducted (P-102's RA bills), matched against the tax credit statement */
function TaxStrip({ cue }: { cue?: TourCue }) {
  const t = KOCHI.toDate;
  return (
    <span className={f.taxStrip} data-box="tax" style={ringFor(cue, "tax")} title={`${t.tdsNote}. GST TDS: ${TAX.gstTds}`}>
      <ReceiptText aria-hidden strokeWidth={1.9} />
      TDS deducted by clients <b>{inr(t.tds)}</b>
      <span className={f.miniBar} role="img" aria-label={`${t.tdsMatched} of ${t.tdsBills} matched`}>
        <i style={{ width: `${(100 * t.tdsMatched) / t.tdsBills}%`, background: GREEN }} />
      </span>
      {t.tdsMatched} of {t.tdsBills} matched
      <i className={f.sep} aria-hidden />
      GST TDS <b>none</b>
    </span>
  );
}

/* ———————————————— the tab panel at the top left ———————————————— */

function BillCard({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const due = VILLA_BILLING.due;
  const stage = STAGES.find((x) => x.status === "due")!;
  return (
    <Card className={f.topCard} title={`${due.stage} stage bill`} sub={`${P101.id} · ${FAISAL.name} · raised ${due.raised}`} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <div className={f.lines}>
        <div className={f.line}>
          <span>
            {stage.pct}% of {inr(VILLA.base)}
          </span>
          <b>{inr(due.amount)}</b>
        </div>
        <div className={f.line}>
          <span>GST, sample setting {percent(VILLA.gstRate)}</span>
          <b>{inr(due.gst)}</b>
        </div>
        <div className={cx(f.line, f.lineTotal)}>
          <span className={f.totalLabel}>
            <b>Total due</b>
            <Chip tone="amber">Due {due.dueOn}</Chip>
          </span>
          <b className={f.totalFig}>{inr(countUp(due.total, p))}</b>
        </div>
      </div>
      <div className={f.pay}>
        <SampleQr size={58} seed="P-101 brickwork stage" label="Sample UPI code (not payable)" />
        <div className={f.payText}>
          <b>Pay by UPI or bank transfer</b>
          <span>{BILL_BANK.bank}</span>
          <span>A/c {BILL_BANK.account}</span>
          <span>IFSC {BILL_BANK.ifsc}</span>
        </div>
      </div>
      <div className={f.billFoot}>
        <span className={f.remind}>
          <b>{s.reminded ? `Reminder sent ${TODAY.time}` : `Reminded ${AR13.lastRun}`}</b>
          <span>
            {s.reminded ? `To ${FAISAL.name}` : `By ${AR13.id}`}
            <AddOn label="Pay link" />
          </span>
        </span>
        <Btn kind={s.reminded ? "soft" : "primary"} small icon={s.reminded ? CircleCheck : Send} onClick={on && !s.reminded ? () => on({ type: "remind" }) : undefined} id="remindBtn" style={ringFor(cue, "remindBtn")}>
          {s.reminded ? "Sent" : "Remind"}
        </Btn>
      </div>
    </Card>
  );
}

function ReceiptsCard({ p, cue }: { p: number; cue?: TourCue }) {
  return (
    <Card className={f.topCard} title="Received in October" sub={`${RECEIVED_OCT.period} · ${plural(RECEIVED_OCT.rows.length, "payment")}`} action={<span className={f.headFig}>{inr(RECEIVED_OCT.total)}</span>} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <ul className={f.list}>
        {RECEIVED_OCT.rows.map((r) => (
          <li key={`${r.project}${r.what}`} className={f.li}>
            <span className={f.liText}>
              <span className={f.liMain}>
                <b className={f.proj}>{r.project}</b> {r.what}
              </span>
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
    <Card className={f.topCard} title="To pay this week" sub={`${PAYABLES_WEEK.from} to ${PAYABLES_WEEK.to}`} action={<span className={f.headFig}>{inr(PAYABLES_WEEK.total)}</span>} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <ul className={f.list}>
        {PAYABLES_WEEK.rows.map((r) => (
          <li key={r.what} className={f.li2}>
            <span className={f.liMain}>{r.what}</span>
            <span className={f.liSub}>
              {r.who} · {r.due}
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
    <Card className={f.topCard} title={`Why ${pkg.label.toLowerCase()} went over`} sub={`Budget ${inr(pkg.budget)} · spent ${inr(pkg.actual)}`} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <div className={f.overHead}>
        <span className={f.overFig}>{inr(countUp(FRAME_OVERRUN.total, p))}</span>
        <Chip tone="red">{FRAME_OVERRUN.pct.toFixed(1)}% over budget</Chip>
      </div>
      <div className={f.split} role="img" aria-label="The overrun by cause">
        {FRAME_OVERRUN.rows.map((r, i) => (
          <i key={r.id} style={{ flex: r.amount, background: OVER_COLORS[i] }} />
        ))}
      </div>
      <ul className={f.causes}>
        {FRAME_OVERRUN.rows.map((r, i) => (
          <li key={r.id}>
            <i className={f.swatch} style={{ background: OVER_COLORS[i] }} aria-hidden />
            <span className={f.cMain}>{r.label}</span>
            <b>{inr(r.amount)}</b>
            <span className={f.cSub}>{r.detail}</span>
          </li>
        ))}
      </ul>
      <p className={cx(f.note, f.foot)}>
        <Info aria-hidden strokeWidth={2} />
        <span>
          Contingency <b>{inr(VILLA_COST.contingency)}</b> not used yet.
        </span>
      </p>
    </Card>
  );
}

const weekOf = (s: AccountsState): CashWeek => CASH_WEEKS.find((x) => x.week === s.week) ?? CASH_WEEKS.find((x) => x.week === CASH_LOW.week)!;

function FlowList({ head, total, items, tone, empty }: { head: string; total: number; items: readonly { label: string; amount: number }[]; tone: "in" | "out"; empty: string }) {
  return (
    <div className={f.flowList}>
      <div className={f.flowHead}>
        <span>
          <i style={{ background: tone === "in" ? GREEN : RED }} aria-hidden />
          {head}
        </span>
        <b className={tone === "in" ? f.in : f.out}>{inr(total)}</b>
      </div>
      {items.length ? (
        [...items]
          .sort((a, b) => b.amount - a.amount)
          .map((x) => (
            <div key={x.label} className={f.flowRow}>
              <span>{x.label}</span>
              <span>{inr(x.amount)}</span>
            </div>
          ))
      ) : (
        <p className={f.flowEmpty}>{empty}</p>
      )}
    </div>
  );
}

function CashWeekCard({ s, p, cue }: { s: AccountsState; p: number; cue?: TourCue }) {
  const w = weekOf(s);
  const low = w.week === CASH_LOW.week;
  return (
    <Card className={f.topCard} title={`Week ${w.week} · ${w.label}`} sub={`Closes ${inr(w.closing)}${low ? ", the lowest" : ""}`} id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <FlowList head="In" total={w.inflow} items={w.ins} tone="in" empty="Nothing comes in this week." />
      <FlowList head="Out" total={w.outflow} items={w.outs} tone="out" empty="Nothing goes out this week." />
      <p className={cx(f.note, f.foot)}>
        <Info aria-hidden strokeWidth={2} />
        <span>{CASH_NOTE}.</span>
      </p>
    </Card>
  );
}

function TaxCard({ p, cue }: { p: number; cue?: TourCue }) {
  const t = KOCHI.toDate;
  const deposits = CASH_WEEKS.flatMap((w) => w.outs.filter((o) => o.label.startsWith("GST and TDS")).map((o) => ({ week: w.week, amount: o.amount })))[0];
  const rows = [
    { label: "GST on bills", value: `${percent(TAX.gstRate)}, sample setting` },
    { label: "TDS clients took", value: `${inr(t.tds)} at ${percent(TAX.tdsCompany)}; ${t.tdsMatched} of ${t.tdsBills} matched` },
    { label: "TDS you take", value: `${percent(TAX.tdsIndividual)} from a person, ${percent(TAX.tdsCompany)} from a firm` },
    { label: "GST TDS", value: TAX.gstTds },
    { label: "E-way bill", value: `Goods above ${inr(TAX.ewayLimit)}` },
    ...(deposits ? [{ label: "Next deposit", value: `GST and TDS ${inr(deposits.amount)}, week ${deposits.week}` }] : []),
  ];
  return (
    <Card className={f.topCard} title="Tax" sub="Rates as set by your accountant" id="bill" style={{ ...rise(p, 0.06), ...ringFor(cue, "bill") }}>
      <dl className={f.taxRows}>
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

/* ———————————————— money owed by age ———————————————— */

const LIST_ROWS = 3;

function AgeingCard({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const max = Math.max(...AGEING.map((a) => a.amount));
  const grow = easeOutCubic(span(p, 0.15, 0.8));
  const bills = s.band ? RECEIVABLES.filter((r) => r.band === s.band) : RECEIVABLES.filter((r) => r.age > 30);
  const total = bills.reduce((a, r) => a + r.amount, 0);
  const late = !s.band || bills.every((r) => r.age > 30);
  return (
    <Card className={f.fill} title="Money owed by age" sub={`${inr(OWED.total)} on ${plural(OWED.count, "bill")}`} id="ageing" style={{ ...rise(p, 0.12), ...ringFor(cue, "ageing") }}>
      <div className={f.bands} role={on ? "group" : undefined} aria-label={on ? "Age bands: pick one to list its bills" : undefined}>
        {AGEING.map((a, i) => (
          <Hit key={a.band} on={on ? () => on({ type: "band", band: a.band }) : undefined} className={cx(f.band, s.band === a.band && f.bandOn)} pressed={s.band === a.band} label={`${BAND_LABEL(a.band)}: ${inr(a.amount)}, ${plural(a.count, "bill")}`} id={`band-${a.band}`} style={ringFor(cue, `band-${a.band}`)}>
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
        <span>{s.band ? BAND_LABEL(s.band) : "Past 30 days"}</span>
        <span>
          {plural(bills.length, "bill")} · <b style={late ? { color: TONES.red.ink } : undefined}>{inr(total)}</b>
        </span>
      </div>
      <ul className={f.billList}>
        {bills.map((r) => (
          <li key={r.project + r.bill} className={f.bill}>
            <span className={f.liText}>
              <span className={f.liMain}>
                <b className={f.proj}>{r.project}</b> {r.bill}
              </span>
              <span className={f.liSub}>
                {r.age} days · {r.due}
              </span>
            </span>
            <span className={f.liAmt} style={r.age > 30 ? { color: TONES.red.ink } : undefined}>
              {inr(r.amount)}
            </span>
          </li>
        ))}
        {bills.length < LIST_ROWS && <li className={f.billHint}>{s.band ? "Pick the band again to see every bill past 30 days." : ""}</li>}
      </ul>
      <p className={cx(f.note, f.ageFoot)} title="Retention held by clients, not yet due">
        <Info aria-hidden strokeWidth={2} />
        <span>
          Retention held <b>{inr(OWED.retentionHeld)}</b>, not yet due
        </span>
      </p>
    </Card>
  );
}

/* ———————————————— project cost ———————————————— */

function PackageTable({ s, p, cue }: { s: AccountsState; p: number; cue?: TourCue }) {
  const grow = easeOutCubic(span(p, 0.15, 0.85));
  const tot = VILLA_COST;
  const bar = (actual: number, committed: number, budget: number, over: boolean) => (
    <span className={f.pbar} aria-hidden>
      {committed > 0 && <i style={{ width: `${(100 * Math.min(1, (actual + committed) / budget) * grow).toFixed(1)}%`, background: COMMITTED }} />}
      <i style={{ width: `${(100 * Math.min(1, actual / budget) * grow).toFixed(1)}%`, background: over ? RED : BLUE }} />
    </span>
  );
  return (
    <div className={f.ptable} role="table" aria-label="P-101 cost by package: budget and spent">
      <div className={cx(f.prow, f.phead)} role="row">
        <span role="columnheader">Package · spent of budget</span>
        <span role="columnheader">Budget</span>
        <span role="columnheader">Spent</span>
      </div>
      {VILLA_PACKAGES.filter((x) => !x.changeOrders).map((x) => {
        const over = x.actual > x.budget;
        const sel = s.tab === "cost" && x.id === "frame";
        return (
          <div key={x.id} className={cx(f.prow, over && f.pOver, sel && f.pSel)} role="row" data-box={`pkg-${x.id}`} style={ringFor(cue, `pkg-${x.id}`)} title={x.note}>
            <span className={cx(f.pname, x.internal && f.pInternal)} role="cell" aria-label={`${x.label}: ${percent(x.actual / x.budget)} of budget spent`}>
              <span className={f.pLabel}>
                <span>{x.label}</span>
                {over && <b className={f.overTag}>+{percent((x.actual - x.budget) / x.budget, 1)}</b>}
              </span>
              {bar(x.actual, x.committed, x.budget, over)}
            </span>
            <span role="cell">{inr(x.budget)}</span>
            <span role="cell">{inr(x.actual)}</span>
          </div>
        );
      })}
      <div className={cx(f.prow, f.ptotal)} role="row" data-box="costTotal" style={ringFor(cue, "costTotal")}>
        <span className={f.pname} role="cell" aria-label={`Total: ${tot.usedPct.toFixed(1)}% of budget spent`}>
          <span className={f.pLabel}>
            <span>Total</span>
          </span>
          {bar(tot.actual, tot.committed, tot.budget, false)}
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
      <CostBreakdown parts={parts.map((x, i) => ({ label: x.label, value: x.amount, color: TYPE_COLORS[i] }))} w={408} h={176} fmt={(n) => inrShort(n, 2)} p={p} title={`P-101 spent ${inr(total)} by cost type (sample)`} />
      <div className={f.types}>
        {VILLA_COST_BY_TYPE.map((x) => {
          const i = parts.findIndex((q) => q.id === x.id);
          return (
            <div key={x.id} className={f.trow}>
              <i className={f.swatch} style={{ background: i >= 0 ? TYPE_COLORS[i] : "var(--line-2)" }} aria-hidden />
              <span>{x.label}</span>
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
    { label: "Spent so far", value: c.actual, sub: `${c.usedPct.toFixed(1)}% of budget` },
    { label: "Ordered, not billed", value: c.committed, sub: plural(c.committedRows.length, "open order") },
    { label: "Forecast final", value: c.forecast, sub: `${inr(c.overBudget)} over`, warn: true },
  ];
  return (
    <Card
      className={f.costCard}
      title={`Project cost · ${P101.id}`}
      sub="Inside the company only"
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
            style={{ marginBottom: u(5) }}
            items={[
              { label: "Spent", color: BLUE },
              { label: "Ordered, not billed", color: COMMITTED },
              { label: "Over budget", color: RED },
            ]}
          />
          <PackageTable s={s} p={p} cue={cue} />
        </>
      ) : (
        <TypeView p={p} />
      )}
      <p className={cx(f.note, f.costFoot)}>
        <Info aria-hidden strokeWidth={2} />
        <span>
          Margin <b>{c.plannedMargin.toFixed(1)}%</b> planned, <b>{c.forecastMargin.toFixed(1)}%</b> forecast. {s.view === "package" ? `Budget ${inr(c.budget)}.` : `The same ${inr(c.actual)}, by what it paid for.`}
        </span>
      </p>
    </Card>
  );
}

/* ———————————————— cash flow ———————————————— */

const CW = 252;
const CH = 98;
const CPAD_L = 40;
const GW = (CW - CPAD_L) / CASH_WEEKS.length;

function CashChart({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const padT = 20;
  const padB = 2;
  const tk = ticks(Math.max(...CASH_WEEKS.flatMap((w) => [w.inflow, w.outflow, w.closing])), 3);
  const top = tk[tk.length - 1];
  const ih = CH - padT - padB;
  const X = (i: number) => CPAD_L + GW * i + GW / 2;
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
  const lowShown = draw >= (lowI + 0.5) / pts.length;
  return (
    <svg viewBox={`0 0 ${CW} ${CH}`} style={{ width: u(CW), height: u(CH), display: "block", overflow: "visible" }} role="img" aria-label={`Cash for the next 8 weeks: money in, money out and the closing balance; lowest ${inr(CASH_LOW.closing)} in week ${CASH_LOW.week} (sample)`}>
      {sel >= 0 && <rect x={CPAD_L + GW * sel + 1} y={0} width={GW - 2} height={CH} rx={6} fill={TONES.blue.bg} />}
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
      {lowShown && (
        <g>
          <line x1={pts[lowI][0]} x2={pts[lowI][0]} y1={13} y2={pts[lowI][1] - 5} stroke={AMBER} strokeWidth="1.2" strokeDasharray="2 2" />
          <text x={pts[lowI][0]} y={9} textAnchor="middle" fontSize="11" fontWeight="600" fill={TONES.amber.ink}>
            Lowest {inrShort(CASH_LOW.closing, 2)}
          </text>
        </g>
      )}
      <path d={d} fill="none" stroke={BLUE} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={(1 - draw).toFixed(3)} />
      {pts.map(([x, y], i) =>
        draw >= (i + 0.5) / pts.length ? <circle key={i} cx={x} cy={y} r={i === lowI ? 4.2 : 2.8} fill={i === lowI ? "#FFFFFF" : BLUE} stroke={i === lowI ? AMBER : BLUE} strokeWidth={i === lowI ? 2.4 : 1} /> : null,
      )}
      {on &&
        CASH_WEEKS.map((w, i) => (
          <rect key={`hit${w.week}`} x={CPAD_L + GW * i} y={0} width={GW} height={CH} fill="transparent" style={{ cursor: "pointer" }} onMouseEnter={() => on({ type: "week", week: w.week })} onClick={() => on({ type: "week", week: w.week })} />
        ))}
    </svg>
  );
}

function CashCard({ s, on, p, cue }: { s: AccountsState; on?: (a: AccountsAction) => void; p: number; cue?: TourCue }) {
  const w = weekOf(s);
  const low = w.week === CASH_LOW.week;
  const rows = [
    { key: "in", label: "In", what: w.ins.length ? plural(w.ins.length, "receipt") : "nothing due", amount: w.inflow, cls: f.in },
    { key: "out", label: "Out", what: plural(w.outs.length, "payment"), amount: w.outflow, cls: f.out },
    { key: "close", label: "Closes", what: low ? "the lowest" : "", amount: w.closing, cls: low ? f.lowFig : undefined },
  ];
  return (
    <Card title="Cash flow" sub={`Next ${CASH_WEEKS.length} weeks · today ${inr(CASH_TODAY)}`} id="cash" style={{ ...rise(p, 0.15), ...ringFor(cue, "cash") }}>
      <div style={{ position: "relative" }}>
        <CashChart s={s} on={on} p={p} cue={cue} />
        <span data-box={`week-${CASH_LOW.week}`} aria-hidden className={f.weekRing} style={{ left: u(CPAD_L + GW * (CASH_LOW.week - 1)), width: u(GW), height: u(CH), ...ringFor(cue, `week-${CASH_LOW.week}`) }} />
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
        </div>
        {rows.map((r) => (
          <div key={r.key} className={f.weekRow}>
            <span className={f.weekKey}>
              {r.key === "close" ? <i className={f.keyLine} style={{ background: BLUE }} aria-hidden /> : <i style={{ background: r.key === "in" ? GREEN : RED }} aria-hidden />}
              {r.label}
              {r.what && <em>{r.what}</em>}
            </span>
            <b className={r.cls}>{inr(r.amount)}</b>
          </div>
        ))}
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
  const rows = lump ? doing.map((x) => ({ id: x.id, label: x.label, amount: x.value, fill: x.done / 100, color: GREEN, title: `${x.done}% done` })) : types.map((x, i) => ({ id: x.id, label: x.label, amount: x.amount, fill: x.amount / types[0].amount, color: TYPE_COLORS[i], title: percent(x.amount / cp.cost) }));
  return (
    <Card className={f.fill} title={`What ${FAISAL.name} sees`} id="clientView" style={{ ...rise(p, 0.18), ...ringFor(cue, "clientView") }}>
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
        style={{ alignSelf: "stretch", ...ringFor(cue, "contract") }}
      />
      <div className={f.cv}>
        <div className={f.cvTop}>
          <span className={f.cvLabel}>{lump ? "Value of work done" : "Real spend so far"}</span>
          <span className={f.cvFig}>{inr(lump ? VILLA_BILLING.workDone : cp.cost)}</span>
        </div>
        <span className={f.cvLabel}>{lump ? `${P101.done}% of ${inr(VILLA.contract)}, by package` : "By cost type, every bill open"}</span>
        {rows.map((x) => (
          <div key={x.id} className={f.cvRow} title={x.title}>
            <span>{x.label}</span>
            <b>{inr(x.amount)}</b>
            <i className={f.cvBar}>
              <i style={{ width: `${(100 * x.fill).toFixed(1)}%`, background: x.color }} />
            </i>
          </div>
        ))}
        <div className={f.cvSum}>
          {lump ? (
            <>
              <span>
                Billed <b>{inr(VILLA_BILLING.billed)}</b>
              </span>
              <span>
                Paid <b>{inr(VILLA_BILLING.paid)}</b>
              </span>
            </>
          ) : (
            <>
              <span>
                Fee {cp.feePct}% <b>{inr(cp.fee)}</b>
              </span>
              <span>
                Total <b>{inr(cp.total)}</b>
              </span>
            </>
          )}
        </div>
        <p className={f.cvNote}>
          <EyeOff aria-hidden strokeWidth={2} />
          <span>{lump ? "Never shows cost, budget or margin" : "Shows real spend, bills and the fee"}</span>
        </p>
      </div>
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
      <CashWeekCard s={s} p={p} cue={cue} />
    ) : s.tab === "tax" ? (
      <TaxCard p={p} cue={cue} />
    ) : (
      <BillCard s={s} on={on} p={p} cue={cue} />
    );
  return (
    <>
      <TopBar kicker={`${COMPANY.label} · ${TODAY.short} ${YEAR} · ${TODAY.time}`} title="Accounts and billing" user={LAKSHMI.name} newLabel="New bill" />
      <Page>
        <div className={f.acc} data-box="page">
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
  | { type: "lang"; lang: PreviewLang }
  | { type: "test" };

const TEMPLATES = Object.keys(PREVIEWS) as TemplateId[];
const isTemplate = (id: string): id is TemplateId => TEMPLATES.includes(id as TemplateId);
/** A template opens in its first language (the wage slip in Hindi, the rest in English) */
const firstLang = (t: TemplateId) => (Object.keys(PREVIEWS[t].texts)[0] ?? "en") as PreviewLang;
const isOn = (s: AutomationsState, r: Rule) => r.on !== s.flipped.includes(r.id);
const textOf = (t: TemplateId, l: PreviewLang) => (l === "ar" ? undefined : PREVIEWS[t].texts[l as Lang]);
const LANG_NAME: Record<PreviewLang, string> = { en: "English", ml: "Malayalam", hi: "Hindi", ar: "Arabic" };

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
      if (r.addOn === "Developer sales" && !r.on) return { ...s, toast: `${r.id} comes with the developer sales add-on` };
      const flipped = s.flipped.includes(r.id) ? s.flipped.filter((x) => x !== r.id) : [...s.flipped, r.id];
      const now = r.on !== flipped.includes(r.id);
      const toast = now ? (r.note && !r.on ? `${r.id} is on. ${r.note}` : `${r.id} is on`) : `${r.id} is off. It sends nothing now`;
      return { ...s, flipped, toast };
    }
    case "tpl": {
      const r = ruleOf(a.tpl)!;
      return { ...s, tpl: a.tpl, lang: firstLang(a.tpl), open: r.id, group: r.group, toast: null };
    }
    case "lang":
      return a.lang === s.lang ? s : { ...s, lang: a.lang, toast: null };
    case "test":
      return textOf(s.tpl, s.lang) ? { ...s, toast: `${s.tpl} test sent to your WhatsApp` } : s;
  }
}

/** Camera targets on the 1280 x 760 canvas (default state; measured from the DOM in the viewer, 11 Oct 2026) */
export const AUTOMATIONS_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  rules: { x: 224, y: 84, w: 344, h: 664 },
  groups: { x: 242, y: 148, w: 308, h: 111 },
  "r-AR-06": { x: 234, y: 269, w: 324, h: 47 },
  strip: { x: 580, y: 84, w: 684, h: 64 },
  detail: { x: 580, y: 160, w: 380, h: 588 },
  when: { x: 598, y: 224, w: 344, h: 38 },
  if: { x: 598, y: 267, w: 344, h: 54 },
  send: { x: 598, y: 326, w: 344, h: 51 },
  at: { x: 598, y: 381, w: 344, h: 67 },
  guards: { x: 598, y: 477, w: 344, h: 78 },
  log: { x: 598, y: 583, w: 344, h: 96 },
  preview: { x: 972, y: 160, w: 292, h: 588 },
  templates: { x: 972, y: 160, w: 292, h: 30 },
  langs: { x: 972, y: 198, w: 292, h: 32 },
  phone: { x: 972, y: 238, w: 292, h: 462 },
  testBtn: { x: 1124, y: 714, w: 140, h: 28 },
};

/* ———————————————— a rule in four parts (features.md §6.1) ———————————————— */

type Audience = "client" | "lead" | "supplier" | "sub" | "buyer" | "consultant" | "worker" | "staff";
type AtKind = "now" | "approval" | "sched" | "any";
/** Who each starter rule tells, its extra conditions, what it sends and when (features.md §6.1, in plain words) */
type Spec = { to: string; aud: Audience; ifs: readonly string[]; send: string; at: AtKind; cat: "Utility" | "Marketing" | "Internal"; approver?: string };

const SPEC: Record<string, Spec> = {
  "AR-01": { to: "the lead", aud: "lead", ifs: ["The phone number is new"], send: "WhatsApp to the lead: thanks, who will call, the company profile; an alert to the sales person", at: "now", cat: "Utility" },
  "AR-02": { to: "the sales lead", aud: "staff", ifs: ["No call or note is logged"], send: "An alert to the sales lead", at: "now", cat: "Internal" },
  "AR-03": { to: "the lead", aud: "lead", ifs: ["The visit is confirmed"], send: "WhatsApp to the lead: the time, a map pin, the staff name; a push to the staff member", at: "sched", cat: "Utility" },
  "AR-04": { to: "the lead", aud: "lead", ifs: ["The quote is not accepted", "No reply yet"], send: "WhatsApp in the sales person's name, and a follow-up task", at: "sched", cat: "Utility" },
  "AR-05": { to: "the lead", aud: "lead", ifs: ["The lead agreed to offers", "Not lost to another builder"], send: "One WhatsApp message", at: "sched", cat: "Marketing" },
  "AR-07": { to: "the client", aud: "client", ifs: ["The client can see this milestone"], send: "WhatsApp with photos and the next milestone", at: "approval", cat: "Utility", approver: "the PM" },
  "AR-08": { to: "the client", aud: "client", ifs: ["The PM approves the text"], send: "WhatsApp: the reason and the new date", at: "approval", cat: "Utility", approver: "the PM" },
  "AR-09": { to: "the client", aud: "client", ifs: ["Not approved yet"], send: "WhatsApp with the approval link; an alert to the PM", at: "sched", cat: "Utility" },
  "AR-10": { to: "the client", aud: "client", ifs: ["Not chosen yet"], send: "WhatsApp with the link to the options", at: "sched", cat: "Utility" },
  "AR-11": { to: "the client", aud: "client", ifs: ["The client booked on the portal"], send: "WhatsApp: the time, the site contact, the safety rules", at: "now", cat: "Utility" },
  "AR-12": { to: "the client", aud: "client", ifs: ["The bill is approved"], send: "WhatsApp with the bill, the amount, the due date and a pay link", at: "now", cat: "Utility" },
  "AR-13": { to: "the client", aud: "client", ifs: ["The balance is above zero"], send: "WhatsApp to the client with a pay link; then a task for accounts", at: "sched", cat: "Utility" },
  "AR-14": { to: "the client", aud: "client", ifs: ["The payment is recorded"], send: "WhatsApp with the receipt", at: "now", cat: "Utility" },
  "AR-15": { to: "the client", aud: "client", ifs: ["The project is active"], send: "WhatsApp statement: billed, paid, balance, changes", at: "sched", cat: "Utility" },
  "AR-16": { to: "the client", aud: "client", ifs: ["Every client snag is closed"], send: "WhatsApp asking the client to check and sign off on the portal", at: "now", cat: "Utility" },
  "AR-17": { to: "the client", aud: "client", ifs: ["Every client, not only happy ones"], send: "WhatsApp with a feedback form", at: "sched", cat: "Utility" },
  "AR-18": { to: "the client", aud: "client", ifs: ["The defect period is ending"], send: "WhatsApp asking for any defects; a task for the PM", at: "sched", cat: "Utility" },
  "AR-19": { to: "each team lead", aud: "staff", ifs: ["The team lead has cards due today"], send: "Push or WhatsApp to each team lead: today's cards", at: "sched", cat: "Utility" },
  "AR-20": { to: "the engineer, then the PM", aud: "staff", ifs: ["Today's report is not sent"], send: "Push and WhatsApp to the engineer; then to the PM", at: "sched", cat: "Utility" },
  "AR-21": { to: "the assignee and the team lead", aud: "staff", ifs: ["The card is not done"], send: "An alert to the assignee and the team lead", at: "sched", cat: "Utility" },
  "AR-22": { to: "the next team's lead", aud: "staff", ifs: ["The project is active"], send: "The card, with its photos, to the next team's lead", at: "now", cat: "Internal" },
  "AR-23": { to: "the consultant", aud: "consultant", ifs: ["Not answered yet"], send: "Email or WhatsApp to the consultant; an alert to the PM", at: "sched", cat: "Utility" },
  "AR-24": { to: "the QA/QC engineer and the consultant", aud: "consultant", ifs: ["The hold point card is marked ready"], send: "An alert to the QA/QC engineer and the consultant", at: "now", cat: "Utility" },
  "AR-25": { to: "the safety officer, the PM and the owner", aud: "staff", ifs: ["High severity, or anyone hurt"], send: "An alert to the safety officer, the PM and the owner", at: "any", cat: "Internal" },
  "AR-26": { to: "admin and the PM", aud: "staff", ifs: ["A permit, policy or licence is near its end"], send: "An alert to admin and the PM", at: "sched", cat: "Internal" },
  "AR-27": { to: "site supervisors", aud: "staff", ifs: ["A Gulf site, in season"], send: "A push to site supervisors to stop outdoor work; it logs who confirmed", at: "sched", cat: "Internal" },
  "AR-28": { to: "the site in-charge", aud: "staff", ifs: ["In site hours"], send: "An alert to the site in-charge", at: "now", cat: "Internal" },
  "AR-29": { to: "the owner", aud: "staff", ifs: ["A working day"], send: "WhatsApp to the owner: reports in, labour on site, cash in and out, incidents, approvals waiting", at: "sched", cat: "Utility" },
  "AR-30": { to: "the purchase officer", aud: "staff", ifs: ["The project is active"], send: "An alert to the purchase officer", at: "now", cat: "Internal" },
  "AR-31": { to: "each supplier", aud: "supplier", ifs: ["The supplier is on the list for this item"], send: "WhatsApp or email to each supplier with a quote link; again the next day if no quote", at: "now", cat: "Utility" },
  "AR-32": { to: "the supplier", aud: "supplier", ifs: ["The PO is approved"], send: "WhatsApp with the PO to the supplier", at: "now", cat: "Utility" },
  "AR-33": { to: "the supplier and the store keeper", aud: "supplier", ifs: ["Not received yet"], send: "WhatsApp to the supplier and the store keeper", at: "sched", cat: "Utility" },
  "AR-34": { to: "the supplier and the purchase officer", aud: "supplier", ifs: ["The GRN is saved with photos"], send: "WhatsApp to the supplier and the purchase officer, with the photos", at: "now", cat: "Utility" },
  "AR-35": { to: "the store keeper", aud: "staff", ifs: ["Cards for the next days need it"], send: "An alert to the store keeper, with a draft material request", at: "now", cat: "Internal" },
  "AR-36": { to: "the PM and the QS", aud: "staff", ifs: ["Issued is above what the work needed, past the company's limit"], send: "An alert to the PM and the QS", at: "sched", cat: "Internal" },
  "AR-37": { to: "the subcontractor", aud: "sub", ifs: ["The work order is approved"], send: "WhatsApp with the work order", at: "now", cat: "Utility" },
  "AR-38": { to: "the subcontractor", aud: "sub", ifs: ["The bill is certified or paid"], send: "WhatsApp with the amounts and each deduction", at: "now", cat: "Utility" },
  "AR-39": { to: "the subcontractor and the PM", aud: "sub", ifs: ["Insurance or labour licence near its end"], send: "WhatsApp to the subcontractor and the PM; payments hold on the last day", at: "sched", cat: "Utility" },
  "AR-40": { to: "accounts and the subcontractor", aud: "sub", ifs: ["No open snags"], send: "An alert to accounts and the subcontractor", at: "sched", cat: "Utility" },
  "AR-41": { to: "the fleet manager and the operator", aud: "staff", ifs: ["The machine is in use"], send: "An alert to the fleet manager and the operator", at: "now", cat: "Internal" },
  "AR-42": { to: "the fleet manager", aud: "staff", ifs: ["The vehicle is in use"], send: "An alert to the fleet manager", at: "sched", cat: "Internal" },
  "AR-43": { to: "the PM", aud: "staff", ifs: ["The machine is hired"], send: "An alert to the PM", at: "sched", cat: "Internal" },
  "AR-44": { to: "the fleet manager", aud: "staff", ifs: ["A fuel entry is saved"], send: "An alert to the fleet manager", at: "now", cat: "Internal" },
  "AR-45": { to: "the worker", aud: "worker", ifs: ["The worker has WhatsApp"], send: "WhatsApp wage slip in the worker's own language: English, Malayalam or Hindi", at: "now", cat: "Utility" },
  "AR-46": { to: "HR and the supervisor", aud: "staff", ifs: ["The worker is on the roster"], send: "An alert to HR and the worker's supervisor", at: "sched", cat: "Internal" },
  "AR-47": { to: "HR", aud: "staff", ifs: ["A Gulf company"], send: "A task for HR: build and check the salary file", at: "sched", cat: "Internal" },
  "AR-48": { to: "the buyer", aud: "buyer", ifs: ["The buyer pays by stage", "Accounts approves"], send: "WhatsApp and email with the demand letter and its due date", at: "approval", cat: "Utility", approver: "accounts" },
  "AR-49": { to: "the buyer", aud: "buyer", ifs: ["The balance is above zero"], send: "WhatsApp reminder, with interest as the agreement says; a task for the sales team", at: "sched", cat: "Utility" },
  "AR-50": { to: "the person who files RERA reports", aud: "staff", ifs: ["The project is registered with RERA"], send: "A draft quarterly report: units booked, stage progress", at: "sched", cat: "Internal" },
};

const OUTSIDE: Record<Exclude<Audience, "staff">, string> = { client: "Client", lead: "Lead", supplier: "Supplier", sub: "Subcontractor", buyer: "Buyer", consultant: "Consultant", worker: "Worker" };
const QUIET = `${QUIET_HOURS.from} to ${QUIET_HOURS.to}`;

/** A rule in four parts: AR-06 from its own record, the rest from features.md §6.1 and the rule's own When */
function partsOf(r: Rule) {
  if (r.id === AR06.id) return { to: "the client", when: AR06.when, ifs: AR06.ifs as readonly string[], send: AR06.send, at: AR06.at, guards: AR06.guards.slice(0, 4) as readonly string[], approval: true, cat: AR06.category as string, outside: true };
  const sp = SPEC[r.id];
  const outside = sp.aud !== "staff";
  const clocks = clocksIn(r.when).concat(r.when.includes(":") ? [] : clocksIn(r.note));
  const quiet = outside ? ` Never ${QUIET} in their time zone.` : "";
  const at =
    sp.at === "any"
      ? "At once, any hour"
      : sp.at === "approval"
        ? `At once, after ${sp.approver} approves.${quiet}`
        : sp.at === "now"
          ? outside
            ? `At once.${quiet}`
            : "At once"
          : clocks.length
            ? `${clocks.join(" and ")}, Kozhikode time.${quiet}`
            : `On the days in When.${quiet}`;
  const pack = r.addOn ? [r.addOn === "Developer sales" ? "The developer sales add-on is on" : `The ${r.addOn} is on`] : [];
  const consent = outside ? [`${OUTSIDE[sp.aud as Exclude<Audience, "staff">]} agreed to WhatsApp`] : [];
  const guards = sp.at === "any" ? [] : outside ? [...consent, "Quiet hours", "A weekly limit", r.id === "AR-13" || r.id === "AR-49" ? "Stops once paid" : "Stops on a reply"] : ["Quiet hours"];
  return { to: sp.to, when: r.when, ifs: [...pack, ...sp.ifs], send: sp.send, at, guards: guards as readonly string[], approval: sp.at === "approval", cat: sp.cat as string, outside };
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
      title={`${RULE_COUNTS.total} rules · ${onCount} on`}
      sub={`${RULE_COUNTS.core} in the core, ${RULE_COUNTS.addOn} with add-ons`}
      action={<Chip tone="blue">{`${RUNS_TODAY.total} runs today`}</Chip>}
      id="rules"
      style={{ ...rise(p, 0), ...ringFor(cue, "rules") }}
    >
      <div className={f.groups} role={on ? "group" : undefined} aria-label={on ? "Rule groups" : undefined} data-box="groups" style={ringFor(cue, "groups")}>
        {RULE_GROUPS.map((g) => {
          const all = RULES.filter((r) => r.group === g);
          const addOnOnly = all.every((r) => r.addOn);
          return (
            <Hit key={g} on={on ? () => on({ type: "group", group: g }) : undefined} className={cx(f.grp, s.group === g && f.grpOn)} pressed={s.group === g} label={`${g}, ${plural(all.length, "rule")}${addOnOnly ? ", add-on" : ""}`}>
              {g} <b>{all.length}</b>
              {addOnOnly && <AddOn />}
            </Hit>
          );
        })}
      </div>
      <ul key={s.group} className={f.ruleList} ref={on ? nestedScroll : undefined}>
        {rows.map((r) => {
          const lit = isOn(s, r);
          const opened = r.id === s.open;
          const changed = s.flipped.includes(r.id);
          const meta = r.runsToday ? (
            <>
              <span>
                <b>{r.runsToday}</b> today
              </span>
              <span>{r.lastRun}</span>
            </>
          ) : changed && lit && r.note ? (
            <span>Starts tomorrow</span>
          ) : r.lastRun ? (
            <span>{r.lastRun}</span>
          ) : (
            <span>{lit ? (r.note ? "Waiting" : "Not run yet") : "Off"}</span>
          );
          return (
            <li key={r.id} className={cx(f.rule, opened && f.ruleOn, !lit && f.ruleOff)} data-box={`r-${r.id}`} style={ringFor(cue, `r-${r.id}`)}>
              <Hit on={on ? () => on({ type: "open", id: r.id }) : undefined} className={f.ruleMain} label={`Open ${r.id} ${r.name}`}>
                <span className={f.ruleId}>{r.id}</span>
                <span className={f.ruleText}>
                  <span className={f.ruleName}>{r.name}</span>
                  {r.addOn ? <AddOn label={r.addOn} /> : <span className={f.ruleWhen}>{r.when}</span>}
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
        {WHATSAPP_WEEK_FROM} to {TODAY.short}
      </span>
      {cells.map((c) => (
        <span key={c.label} className={f.st}>
          <span className={f.stValue} style={c.label === "Failed" ? { color: TONES.red.ink } : undefined}>
            {countUp(c.n, p)}
            {c.of ? <small>{percent(c.n / c.of)}</small> : null}
          </span>
          <span className={f.stLabel}>
            <i style={{ background: c.dot }} aria-hidden />
            {c.label}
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
  const notBought = r.addOn === "Developer sales" && !lit;
  const send = parts.send.split(/(a pay link)/);
  return (
    <Card
      className={f.detail}
      title={
        <span className={f.dTitle}>
          {r.id} · {r.name}
        </span>
      }
      sub={`${r.group} · to ${parts.to} · ${parts.cat.toLowerCase()}`}
      action={
        <span className={f.dAction}>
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
          <span>
            {send.map((t, i) =>
              t === "a pay link" ? (
                <span key={i}>
                  {t} <AddOn label="Online payments" />
                </span>
              ) : (
                <span key={i}>{t}</span>
              ),
            )}
          </span>
        </Part>
        <Part k="at" label="At" cue={cue}>
          <span>{parts.at}</span>
        </Part>
      </div>
      <p className={f.sub}>
        Checks before it sends<span>{parts.guards.length + (parts.approval ? 1 : 0) ? plural(parts.guards.length + (parts.approval ? 1 : 0), "check") : "None: it must go at once"}</span>
      </p>
      <div className={f.guards} data-box="guards" style={ringFor(cue, "guards")}>
        {parts.guards.map((g) => (
          <Chip key={g} tone="slate" line icon={ShieldCheck}>
            {g}
          </Chip>
        ))}
        {parts.approval && (
          <Chip tone="amber" icon={ShieldCheck}>
            {featured ? AR06.guards[4] : `Waits for ${SPEC[r.id].approver}`}
          </Chip>
        )}
        {!parts.guards.length && !parts.approval && <p className={f.empty}>A safety alert goes at any hour, so nothing holds it back.</p>}
      </div>
      <p className={f.sub}>
        Run log
        <span>{featured ? `Last ${AR06.log.length} Saturdays: ${sent} sent, ${read} read, ${plural(replies, "reply", "replies")}` : r.runsToday ? `${plural(r.runsToday, "run")} today` : r.lastRun ? "Last run" : ""}</span>
      </p>
      <div className={f.log} data-box="log" style={ringFor(cue, "log")}>
        {featured ? (
          AR06.log.map((x) => (
            <div key={x.date} className={f.logRow}>
              <span>
                {x.date} · {FAISAL.name}
              </span>
              <Chip tone="green">Sent</Chip>
              <Chip tone={x.read ? "blue" : "slate"}>{x.read ? "Read" : "Not read"}</Chip>
              <Chip tone={x.reply ? "green" : "slate"}>{x.reply ? "Replied" : "No reply"}</Chip>
            </div>
          ))
        ) : r.runsToday || r.lastRun ? (
          <div className={f.logRow}>
            <span>{r.runsToday ? `Today, last at ${r.lastRun}` : r.lastRun}</span>
            <Chip tone="green">{r.runsToday ? `${r.runsToday} sent` : "Sent"}</Chip>
          </div>
        ) : (
          <p className={f.empty}>
            {lit ? <Clock aria-hidden strokeWidth={2} /> : <CircleSlash aria-hidden strokeWidth={2} />}
            {notBought ? "Add developer sales to switch this rule on." : lit ? (r.note ? `${r.note}.` : "It runs the next time its trigger happens.") : "Switch it on to start sending."}
          </p>
        )}
      </div>
      <div className={cx(f.callout, featured || parts.approval ? f.calloutAmber : undefined)}>
        {featured ? (
          <>
            <ShieldCheck aria-hidden strokeWidth={2} />
            <span>
              <b>{AR06.status}.</b> Nothing goes to a client before the PM approves.
            </span>
          </>
        ) : parts.approval ? (
          <>
            <ShieldCheck aria-hidden strokeWidth={2} />
            <span>
              <b>Waits for {SPEC[r.id].approver}.</b> Nothing goes out before {SPEC[r.id].approver} approves.
            </span>
          </>
        ) : parts.outside ? (
          <>
            <UserRound aria-hidden strokeWidth={2} />
            <span>
              Goes to <b>{parts.to}</b> on WhatsApp, only if they agreed to it.
            </span>
          </>
        ) : (
          <>
            <UserRound aria-hidden strokeWidth={2} />
            <span>
              Goes to <b>{parts.to}</b> only. No client sees it.
            </span>
          </>
        )}
      </div>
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
const toCheck = (l: PreviewLang) => l !== "ar" && (SLIP_LANGS.find((x) => x.id === l)?.toCheck ?? false);
const AR06_AT = clocksIn(ruleOf(AR06.id)!.when)[0];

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

/**
 * A photo of the M-sand load or its heap, drawn: the same two pictures as on GRN-0609 in Procurement, which prints
 * these photos with SHORT_DELIVERY_PHOTOS' times too, so the two screens say the same.
 */
function SandArt({ heap }: { heap?: boolean }) {
  return (
    <svg viewBox="0 0 160 96" preserveAspectRatio="xMidYMid slice" aria-hidden focusable={false} className={f.shotSvg}>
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

/** Photo tiles in a message, each stamped with its time, GPS and the taker's initials (rule 8) */
function Shots({ shots, art, date, stamp, after }: { shots: readonly { at: string; what?: string }[]; art: (i: number) => ReactNode; date: string; stamp: string; after?: boolean }) {
  return (
    <div className={cx(f.shots, after && f.shotsAfter)} style={{ gridTemplateColumns: `repeat(${shots.length}, minmax(0, 1fr))` }}>
      {shots.map((x, i) => (
        <div key={x.at} className={f.shot} role="img" aria-label={`Sample photo ${i + 1} of ${shots.length}, an illustration: ${x.what ? `${x.what}, ` : ""}${date}, ${x.at}, GPS inside site, ${stamp}`}>
          {art(i)}
          <span className={f.stampWho}>
            <MapPin aria-hidden strokeWidth={2.2} />
            {stamp}
          </span>
          <span className={f.stampAt}>{x.at}</span>
        </div>
      ))}
    </div>
  );
}

function PreviewCol({ s, on, p, cue, uid }: { s: AutomationsState; on?: (a: AutomationsAction) => void; p: number; cue?: TourCue; uid: string }) {
  const pv = PREVIEWS[s.tpl];
  const rule = ruleOf(pv.rule)!;
  const text = textOf(s.tpl, s.lang);
  const slide = cueK(cue, "preview", 1) * easeOutCubic(span(p, 0.2, 0.7));
  const langs = (Object.keys(pv.texts) as PreviewLang[]).map((l) => LANG_NAME[l]);
  const info =
    s.lang === "ar" ? (
      <span className={f.footLine}>
        Arabic screens and templates <AddOn />
      </span>
    ) : text && toCheck(s.lang) ? (
      <span className={cx(f.footLine, f.footIcon)}>
        <Languages aria-hidden strokeWidth={2} />
        <span>{LANG_NAME[s.lang]} translation to be checked</span>
      </span>
    ) : s.tpl === "AR-13" ? (
      <span className={f.footLine}>
        {WHATSAPP_WEEK.payReminders} sent this week, {WHATSAPP_WEEK.paidAfter} paid <AddOn label="Pay link" />
      </span>
    ) : (
      <span className={f.footLine}>Template in {langs.length > 2 ? `${langs.slice(0, -1).join(", ")} and ${langs[langs.length - 1]}` : langs.join(" and ")}</span>
    );
  return (
    <div className={f.pv} data-box="preview" style={ringFor(cue, "preview")}>
      <div className={f.tpls} role={on ? "group" : undefined} aria-label={on ? "Templates" : undefined} data-box="templates" style={ringFor(cue, "templates")}>
        {TEMPLATES.map((t) => (
          <Hit key={t} on={on ? () => on({ type: "tpl", tpl: t }) : undefined} className={cx(f.tpl, s.tpl === t && f.tplOn)} pressed={s.tpl === t} label={`Preview ${t} ${ruleOf(t)!.name}`} title={ruleOf(t)!.name}>
            {t}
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
              {l.addOn && <AddOn />}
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
        <WhatsAppPhone s={s} text={text} uid={uid} />
      </div>
      <div className={f.pvFoot}>
        {info}
        <Btn kind="primary" small icon={Send} onClick={on && text ? () => on({ type: "test" }) : undefined} id="testBtn" style={{ ...(text ? null : { opacity: 0.45 }), ...ringFor(cue, "testBtn") }}>
          Send a test to me
        </Btn>
      </div>
    </div>
  );
}

function WhatsAppPhone({ s, text, uid }: { s: AutomationsState; text?: string; uid: string }) {
  const pv = PREVIEWS[s.tpl];
  const rule = ruleOf(pv.rule)!;
  const k = kitStyles;
  const draft = s.tpl === "AR-06";
  const due = VILLA_BILLING.due;
  const slip = s.lang === "hi" || s.lang === "en" || s.lang === "ml" ? SLIP_LABELS[s.lang] : SLIP_LABELS.en;
  return (
    <section className={cx(k.wa, f.wa)}>
      <div className={cx(k.waHead, f.waHead)}>
        <span className={k.waAvatar} aria-hidden>
          <MessageCircle strokeWidth={2} />
        </span>
        <div style={{ minWidth: 0 }}>
          <p className={k.waName}>{pv.to}</p>
          <p className={f.waSub}>
            <span>{COMPANY.name} ·</span> <span>{rule.name}</span>
          </p>
        </div>
      </div>
      <div className={cx(k.waBody, f.waBody)}>
        {s.tpl === "AR-13" && text && (
          <>
            <span className={f.waDay}>{due.raised}</span>
            <div className={cx(k.bubble, k.bubbleOut, f.bubble)}>
              <div className={k.attach}>
                <span className={k.attachIcon}>PDF</span>
                <div style={{ minWidth: 0 }}>
                  <p className={k.attachName}>
                    {due.stage} stage bill, {P101.id}
                  </p>
                  <p className={f.attachMeta}>
                    {inr(due.total)} with GST · due {due.dueOn}
                  </p>
                </div>
              </div>
              <span className={f.meta}>
                Sent by AR-12
                <CheckCheck className={k.ticksRead} aria-label="Read" strokeWidth={2.2} />
              </span>
            </div>
          </>
        )}
        <div className={f.waTop}>
          <span className={f.waDay}>{draft ? TODAY.days.sat : (rule.lastRun ?? TODAY.short)}</span>
          {draft ? (
            <span className={f.sys}>
              <Clock aria-hidden strokeWidth={2.2} />
              Draft · {pv.status}
            </span>
          ) : (
            <span className={cx(f.sys, f.sysGreen)}>
              <CircleCheck aria-hidden strokeWidth={2.2} />
              Sent by {rule.id}
            </span>
          )}
        </div>
        {text ? (
          <div className={cx(k.bubble, k.bubbleOut, f.bubble, !!pv.photos && f.bubbleWide)} lang={s.lang}>
            {s.tpl === "AR-34" && <Shots shots={SHORT_DELIVERY_PHOTOS.photos} art={(i) => <SandArt heap={i === 1} />} date={SHORT_DELIVERY_PHOTOS.date} stamp={SHORT_DELIVERY_PHOTOS.stamp} />}
            {s.tpl === "AR-45" && (
              <div className={k.attach}>
                <span className={k.attachIcon}>PDF</span>
                <div style={{ minWidth: 0 }}>
                  <p className={k.attachName} lang={s.lang}>
                    {slip.title}
                  </p>
                  <p className={f.attachMeta} lang={s.lang}>
                    {slip.period}
                  </p>
                </div>
              </div>
            )}
            <Msg text={text} />
            {/* the weekly update's own words are "3 photos below", so its photos follow the text */}
            {draft && <Shots after shots={DRAFT_PHOTOS.photos} art={(i) => <StagePhotoArt n={i} date={DRAFT_PHOTOS.date} uid={`${uid}-wa${i}`} />} date={DRAFT_PHOTOS.date} stamp={DRAFT_PHOTOS.stamp} />}
            <span className={f.meta}>
              {draft ? `${AR06_AT}, draft` : null}
              {!draft && <CheckCheck aria-label="Delivered" strokeWidth={2.2} />}
            </span>
          </div>
        ) : (
          <p className={f.waEmpty}>
            <Languages aria-hidden strokeWidth={2} />
            {s.lang === "ar" ? "Add Lintora in Arabic to send this message in Arabic." : `Add a ${LANG_NAME[s.lang]} version of this template to send it in ${LANG_NAME[s.lang]}.`}
          </p>
        )}
      </div>
    </section>
  );
}

/* ———————————————— Automations: the page ———————————————— */

export function AutomationsPage({ uid, p = 1, s = AUTOMATIONS_DEFAULT, on, cue }: ScreenProps<AutomationsState, AutomationsAction>) {
  return (
    <>
      <TopBar kicker={`WhatsApp to clients, staff and suppliers · ${TODAY.short} ${YEAR}`} title="Automations" user={ANIL.name} newLabel="New rule" />
      <Page>
        <div className={f.auto} data-box="page">
          <RulesCard s={s} on={on} p={p} cue={cue} />
          <WeekStrip p={p} cue={cue} />
          <DetailCard s={s} on={on} p={p} cue={cue} />
          <PreviewCol s={s} on={on} p={p} cue={cue} uid={uid} />
        </div>
        <Toast show={!!s.toast} style={{ left: u(172) }}>
          <Zap aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}
