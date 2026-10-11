/**
 * Lintora's owner screens (docs/research/construction-2026-10-11/screens.md §3.1 and §3.15): Today (screen 1, the
 * owner's laptop) and Ask Lintora (screen 15, the AI assistant add-on). Each exports its page, its state, its
 * actions, its default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the
 * page body is the kit's BODY, x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. `go` in a state is a request to the viewer to open another
 * screen (a project card opens the schedule; a money tile opens Accounts; a "What I looked up" link opens its
 * report); the screen only shows an "Opening ..." toast for it, and the viewer clears it ("settle") once it has
 * moved, so it reads the same without a viewer.
 *
 * Add-ons on these screens carry the kit's AddOn tag: the second company (the Dubai LLC: the switch's Dubai item,
 * P-104, the Dubai money, Dubai's labour), the Gulf payroll pack (the WPS salary file), Ask Lintora itself, and the
 * pay link in the AR-13 reminder (online payments).
 */
import type { KeyboardEvent, ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  ChevronRight,
  CircleCheck,
  ClipboardList,
  Eye,
  FileText,
  HardHat,
  Info,
  ListChecks,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import {
  ALERTS,
  APPROVALS,
  ASK_ANSWERS,
  ASK_CHIPS,
  ASK_FOOTER,
  CASH_LOW,
  CASH_TODAY,
  CASH_WEEKS,
  CHANGE_ORDERS,
  CLIENTS,
  COMPANIES,
  COMPANY,
  COMPANY_UAE,
  DRAFT_PHOTOS,
  DUBAI,
  DUBAI_STAFF,
  DUBAI_WORKERS,
  DUBAI_WORKFORCE,
  FOLLOW,
  FOLLOW_LABEL,
  FOLLOW_UPS,
  FRAME_OVERRUN,
  HIRE_BILLS,
  LABOUR_TODAY,
  OWED,
  PAYABLES_WEEK,
  PO_1187,
  PREVIEWS,
  PRODUCT,
  PROJECTS,
  PROJECT_ORDER,
  QUOTE_PICK,
  RA05,
  RECEIVABLES,
  RECEIVED_OCT,
  RULES,
  STAFF,
  STARTING_SOON,
  TODAY,
  TODAY_TILES,
  VILLA,
  VILLA_PACKAGES,
  VISA_WINDOW_DAYS,
  type Alert,
  type Approval,
  type AskChip,
  type CompanyId,
  type FollowTab,
  type FollowUp,
  type Health,
  type ProjectId,
  type ScreenId,
} from "./data";
import { Avatar, ProjectThumb, type ProjectKind } from "./art";
import { countUp, easeOutCubic, inr, money, span, western } from "./format";
import {
  AddOn,
  Btn,
  Card,
  Chip,
  Count,
  IconBtn,
  Page,
  Progress,
  ProductMark,
  Segmented,
  TONES,
  Toast,
  TopBar,
  cx,
  kitStyles,
  navOf,
  ringFor,
  rise,
  toneClass,
  type Box,
  type NavKey,
  type ScreenProps,
  type Tone,
} from "./kit";
import { escapeTo, sheetRef } from "./screens-sales";
import o from "./owner.module.css";

/* ———————————————— shared ———————————————— */

/** A request to the viewer to open another screen (`ref` names the row or the project to show) */
export type Go = { screen: ScreenId; ref?: string };

/** The screens' names as the toasts and the links print them */
const SCREEN_NAME: Record<ScreenId, string> = {
  today: "Today",
  leads: "Leads",
  estimate: "Estimates",
  schedule: "Schedule",
  boards: "Boards",
  "site-report": "Site reports",
  cameras: "Cameras",
  procurement: "Procurement",
  subcontractors: "Subcontractors",
  equipment: "Equipment",
  workforce: "Workforce",
  accounts: "Accounts",
  automations: "Automations",
  quality: "Quality",
  ask: "Ask",
  "client-portal": "Client portal",
};
/** The rail module each screen sits under (for its icon) */
const SCREEN_NAV: Record<ScreenId, NavKey> = {
  today: "today",
  leads: "leads",
  estimate: "estimates",
  schedule: "projects",
  boards: "boards",
  "site-report": "siteReports",
  cameras: "cameras",
  procurement: "procurement",
  subcontractors: "subcontractors",
  equipment: "equipment",
  workforce: "workforce",
  accounts: "accounts",
  automations: "automations",
  quality: "quality",
  ask: "ask",
  "client-portal": "projects",
};

const ANIL = STAFF.anil;
const FAISAL = CLIENTS[PROJECTS["P-101"].client];
const YEAR = TODAY.iso.slice(0, 4);
const HEALTH_WORD: Record<Health, string> = { green: "on track", amber: "watch", red: "act now" };
const HEALTH_TONE: Record<Health, Tone> = { green: "green", amber: "amber", red: "red" };
const aed = (n: number) => western(n);
/** AED in a table: two decimals, the sign in front ("−33,600.00") */
const aed2 = (n: number) => `${n < 0 ? "−" : ""}${western(Math.abs(n), 2)}`;
/** A deduction in rupees: "−₹11,824" */
const minusInr = (n: number) => `−${inr(n)}`;
/** Enter or Space presses an element that acts as a button */
const press = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};
/** The props that make a drawn element a button in the viewer (and leave it inert without `on`) */
const pressable = (fn: (() => void) | undefined, label: string) =>
  fn ? { role: "button" as const, tabIndex: 0, "aria-label": label, onClick: fn, onKeyDown: press(fn) } : {};

/** A figure with its currency: ₹ in the number, AED as a small prefix */
function Fig({ n, cur, p = 1, className }: { n: number; cur: "INR" | "AED"; p?: number; className?: string }) {
  const v = countUp(n, p);
  return (
    <span className={className ?? o.fig}>
      {cur === "AED" ? (
        <>
          <span className={o.cur}>AED</span>
          {aed(v)}
        </>
      ) : (
        inr(v)
      )}
    </span>
  );
}

/** The page's own box (the tour's "page" target), drawn as nothing */
function PageBox() {
  return <i className={o.pageBox} data-box="page" aria-hidden />;
}

/* ═══════════════════════════════ 1. Today ═══════════════════════════════ */

export type Company = "india" | "dubai" | "group";
export type TodayState = {
  /** the company switch: India in rupees, Dubai in dirhams, Group both side by side (never added) */
  company: Company;
  /** a follow-up filter chip, or null for all six rows */
  filter: FollowTab | null;
  /** follow-ups ticked Done in this visit */
  done: readonly string[];
  /** follow-ups called or messaged in this visit */
  acted: readonly string[];
  /** the approval whose sheet is open */
  sheet: string | null;
  approved: readonly string[];
  /** the "Opening ..." line while the viewer moves to another screen */
  toast: string | null;
  go: Go | null;
};
export type TodayAction =
  | { type: "company"; company: Company }
  | { type: "filter"; tab: FollowTab }
  | { type: "done"; id: string }
  | { type: "act"; id: string }
  | { type: "sheet"; id: string | null }
  | { type: "approve"; id: string }
  | { type: "open"; project: ProjectId }
  | { type: "go"; screen: ScreenId; ref?: string }
  /** the viewer has opened the screen asked for: drop the request and its "Opening ..." toast */
  | { type: "settle" };

export const TODAY_DEFAULT: TodayState = { company: "group", filter: null, done: [], acted: [], sheet: null, approved: [], toast: null, go: null };

/** Screen 4 draws P-101's schedule; the other cards say so as they open it */
const SCHEDULE_PROJECT: ProjectId = "P-101";

export function todayReduce(s: TodayState, a: TodayAction): TodayState {
  switch (a.type) {
    case "company":
      return a.company === s.company ? s : { ...s, company: a.company, sheet: null, toast: null, go: null };
    case "filter":
      return { ...s, filter: s.filter === a.tab ? null : a.tab, toast: null, go: null };
    case "done":
      return { ...s, done: s.done.includes(a.id) ? s.done.filter((x) => x !== a.id) : [...s.done, a.id], toast: null, go: null };
    case "act":
      return s.acted.includes(a.id) ? s : { ...s, acted: [...s.acted, a.id] };
    case "sheet":
      return { ...s, sheet: a.id, toast: null, go: null };
    case "approve":
      // the sheet itself says what happened (a green line on top); the row then carries the result
      return s.approved.includes(a.id) ? s : { ...s, approved: [...s.approved, a.id] };
    case "open":
      return {
        ...s,
        sheet: null,
        go: { screen: "schedule", ref: a.project },
        toast: a.project === SCHEDULE_PROJECT ? `Opening the schedule for ${a.project}` : `Opening Schedule (the sample shows ${SCHEDULE_PROJECT})`,
      };
    case "go":
      return { ...s, sheet: null, go: { screen: a.screen, ref: a.ref }, toast: `Opening ${SCREEN_NAME[a.screen]}` };
    case "settle":
      return s.go || s.toast ? { ...s, go: null, toast: null } : s;
  }
}

/**
 * Camera targets on the 1280 x 760 canvas, for the default (Group) view unless noted (each is a data-box in the DOM;
 * measured again in the viewer on 11 Oct 2026). India view: P-101 to P-103, then `soon`. Dubai view: P-104 is the
 * first card (x 224), then `wps` and `crew`; its own bottom row is `ipc`, `advance` and `dubaiToday`.
 */
export const TODAY_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  switch: { x: 553, y: 27, w: 265, h: 34 },
  head: { x: 224, y: 84, w: 1040, h: 22 },
  projects: { x: 224, y: 116, w: 1040, h: 172 },
  "p-P-101": { x: 224, y: 116, w: 251, h: 172 },
  "p-P-102": { x: 487, y: 116, w: 251, h: 172 },
  "p-P-103": { x: 750, y: 116, w: 251, h: 172 },
  "p-P-104": { x: 1013, y: 116, w: 251, h: 172 },
  soon: { x: 1013, y: 116, w: 251, h: 172 },
  wps: { x: 487, y: 116, w: 514, h: 172 },
  crew: { x: 1013, y: 116, w: 251, h: 172 },
  money: { x: 224, y: 300, w: 1040, h: 82 },
  received: { x: 224, y: 300, w: 166, h: 82 },
  receive: { x: 402, y: 300, w: 210, h: 82 },
  pay: { x: 624, y: 300, w: 180, h: 82 },
  cash: { x: 816, y: 300, w: 272, h: 82 },
  dubai: { x: 1100, y: 300, w: 164, h: 82 },
  followUps: { x: 224, y: 394, w: 376, h: 354 },
  "f-f1": { x: 242, y: 486, w: 340, h: 40 },
  "f-f2": { x: 242, y: 526, w: 340, h: 40 },
  approvals: { x: 612, y: 394, w: 316, h: 354 },
  "ap-CO-03": { x: 630, y: 532, w: 280, h: 38 },
  alerts: { x: 940, y: 394, w: 324, h: 354 },
  "al-pour": { x: 958, y: 456, w: 288, h: 46 },
  ipc: { x: 224, y: 394, w: 376, h: 354 },
  advance: { x: 612, y: 394, w: 316, h: 354 },
  dubaiToday: { x: 940, y: 394, w: 324, h: 354 },
  /** with `sheet` set */
  sheet: { x: 844, y: 84, w: 420, h: 664 },
  approveBtn: { x: 1006, y: 694, w: 236, h: 36 },
};

/* ———————————————— Today: which company a row belongs to ———————————————— */

const DUBAI_LABEL = COMPANIES.find((x) => x.id === "dubai")!.label;
/** An alert is the Dubai company's when it is filed under Dubai; the rest are the India company's */
const alertCompany = (a: Alert): CompanyId => (a.where === DUBAI_LABEL ? "dubai" : "india");
const inView = (company: Company, of: CompanyId) => company === "group" || company === of;
/** A local thumbnail where two projects would share one (P-104's office is in a tower, P-103's is an apartment) */
const THUMB: Partial<Record<ProjectId, ProjectKind>> = { "P-104": "tower" };

/* ———————————————— Today: pieces ———————————————— */

function Fact({ label, health, children }: { label: string; health: Health; children: ReactNode }) {
  return (
    <div className={o.fact}>
      <span className={o.factLabel}>
        <i className={o.light} style={{ background: TONES[HEALTH_TONE[health]].dot }} aria-hidden />
        {label}
        <span className={kitStyles.srOnly}>, {HEALTH_WORD[health]}</span>
      </span>
      <span className={o.factValue} style={health === "green" ? undefined : { color: TONES[HEALTH_TONE[health]].ink }}>
        {children}
      </span>
    </div>
  );
}

function ProjectCard({ id, i, p, s, on, cue }: { id: ProjectId; i: number; p: number; s: TodayState; on?: (a: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  const pr = PROJECTS[id];
  const open = on ? () => on({ type: "open", project: id }) : undefined;
  const [dueWord, ...dueRest] = pr.collect.label.split(" ");
  return (
    <article
      className={cx(kitStyles.card, o.proj, open && o.live, s.go?.ref === id && o.projOn)}
      data-box={`p-${id}`}
      {...pressable(open, `${id} ${pr.name}: open the schedule`)}
      style={{ ...rise(p, 0.03 * i), ...ringFor(cue, `p-${id}`) }}
    >
      <div className={o.projTop}>
        <ProjectThumb kind={THUMB[id] ?? pr.kind} w={36} h={36} radius={9} />
        <div className={o.projName}>
          <span className={o.projCode}>
            {id} · {pr.place}
          </span>
          <span className={o.projTitleRow}>
            <b className={o.projTitle}>{pr.name.split(", ")[0]}</b>
            {pr.company === "dubai" && <AddOn />}
          </span>
        </div>
      </div>
      <div className={o.projBar}>
        <Progress value={(pr.done / 100) * easeOutCubic(span(p, 0.1, 0.9))} h={6} color={pr.schedule.state === "behind" ? TONES.amber.solid : TONES.green.solid} style={{ flex: 1, minWidth: 0 }} />
        <span className={o.barPct}>
          {countUp(Math.round(pr.done), p)}%<small> done</small>
        </span>
      </div>
      <div className={o.facts}>
        <Fact label="Schedule" health={pr.health.schedule}>
          {pr.schedule.label}
        </Fact>
        <Fact label="Budget used" health={pr.health.cost}>
          {pr.budgetUsed.toFixed(1)}%
        </Fact>
        <Fact label="To collect" health={pr.health.cash}>
          {pr.currency === "AED" ? `AED ${aed(pr.collect.amount)}` : inr(pr.collect.amount)}
        </Fact>
        <div className={o.fact}>
          <span className={o.factLabel}>
            <CalendarClock aria-hidden strokeWidth={2} />
            {dueWord}
          </span>
          <span className={o.factValue}>{dueRest.join(" ")}</span>
        </div>
      </div>
    </article>
  );
}

function SoonCard({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  return (
    <Card className={o.proj} id="soon" style={{ ...rise(p, 0.09), ...ringFor(cue, "soon") }}>
      <div className={o.miniHead}>
        <span className={o.miniTitle}>Starting soon</span>
        <Chip tone="green">Won in October</Chip>
      </div>
      <ul className={o.soonList}>
        {STARTING_SOON.map((x) => (
          <li key={x.id} className={o.soonText}>
            <b>
              {x.id} · {x.name}
            </b>
            <span>
              Starts {x.start} · {inr(x.value)}
            </span>
            <span>
              Advance {inr(x.advance)}, {x.advanceNote[0].toLowerCase() + x.advanceNote.slice(1)}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function WpsCard({ p, on, cue }: { p: number; on?: (a: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  const w = DUBAI_WORKFORCE.wps;
  return (
    <Card className={cx(o.proj, o.span2)} id="wps" style={{ ...rise(p, 0.03), ...ringFor(cue, "wps") }}>
      <div className={o.miniHead}>
        <span className={o.miniTitleRow}>
          <span className={o.miniTitle}>{w.month} salary file (WPS)</span>
          <Chip tone="amber">Due {w.due}</Chip>
          <AddOn />
        </span>
        <Btn kind="primary" small icon={FileText} onClick={on ? () => on({ type: "go", screen: "workforce", ref: "wps" }) : undefined}>
          Open the file
        </Btn>
      </div>
      <Fig n={w.amount} cur="AED" p={p} className={o.wpsFig} />
      <div className={o.wpsLines}>
        <span className={o.tickLine}>
          <CircleCheck aria-hidden strokeWidth={2} />
          <b>
            {w.checked} of {w.of}
          </b>
          workers have a labour card number and an IBAN or salary card
        </span>
        <span className={o.tickLine}>
          <CalendarClock aria-hidden strokeWidth={2} style={{ color: TONES.amber.dot }} />
          Bank cut-off <b>{w.cutOff}</b>
        </span>
      </div>
      <p className={o.rule}>
        <Info aria-hidden strokeWidth={2} />
        {DUBAI_WORKFORCE.rule}
      </p>
    </Card>
  );
}

const WORKER_ROLE: Record<string, string> = Object.fromEntries(Object.values(DUBAI_WORKERS).map((w) => [w.name, w.role]));

function CrewCard({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  return (
    <Card className={o.proj} id="crew" style={{ ...rise(p, 0.06), ...ringFor(cue, "crew") }}>
      <div className={o.miniHead}>
        <span className={o.miniTitle}>Workers on site</span>
        <span className={o.projPct}>
          {DUBAI_WORKFORCE.onSite}
          <small> of {DUBAI_WORKFORCE.roster}</small>
        </span>
      </div>
      <p className={o.miniLabel}>Visas ending in the next {VISA_WINDOW_DAYS} days</p>
      <ul className={o.visaList}>
        {DUBAI_WORKFORCE.visas.map((v) => (
          <li key={v.who}>
            <span>
              <b>{v.who}</b>
              {WORKER_ROLE[v.who]}
            </span>
            <span className={o.visaDate}>{v.ends}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** The 8-week cash line: today, then each week's closing balance; the lowest week is marked */
function CashLine({ p, w = 132, h = 60 }: { p: number; w?: number; h?: number }) {
  const vals = [CASH_TODAY, ...CASH_WEEKS.map((x) => x.closing)];
  const max = Math.max(...vals) * 1.06;
  const min = Math.min(...vals) * 0.8;
  const padX = 6;
  const top = 6;
  const bottom = h - 18;
  const X = (i: number) => padX + (i / (vals.length - 1)) * (w - padX * 2);
  const Y = (v: number) => top + (1 - (v - min) / (max - min)) * (bottom - top);
  const pts = vals.map((v, i) => [X(i), Y(v)] as const);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const draw = easeOutCubic(span(p, 0.15, 0.9));
  const low = pts[CASH_LOW.week];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: `calc(var(--cku) * ${w})`, height: `calc(var(--cku) * ${h})`, display: "block" }} role="img" aria-label={`Cash and bank for the next ${CASH_WEEKS.length} weeks, lowest ${inr(CASH_LOW.closing)} in week ${CASH_LOW.week} (sample)`}>
      <line x1={padX} x2={w - padX} y1={bottom} y2={bottom} stroke="#E7E4DE" strokeWidth="1" />
      <path d={`${d} L${X(vals.length - 1)} ${bottom} L${X(0)} ${bottom}Z`} fill="#2457D6" opacity={0.08 * draw} />
      <path d={d} fill="none" stroke="#2457D6" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      {draw > 0.6 && (
        <>
          <line x1={low[0]} x2={low[0]} y1={low[1] + 5} y2={bottom} stroke={TONES.amber.dot} strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx={low[0]} cy={low[1]} r="4" fill="#FFFFFF" stroke={TONES.amber.dot} strokeWidth="2.2" />
        </>
      )}
      <circle cx={pts[0][0]} cy={pts[0][1]} r="3" fill="#2457D6" />
      {w >= 120 && (
        <text x={0} y={h - 3} fontSize="11" fill="#5B6270">
          Now
        </text>
      )}
      <text x={low[0]} y={h - 3} fontSize="11" fill={TONES.amber.ink} fontWeight="600" textAnchor="middle">
        Wk {CASH_LOW.week}
      </text>
      <text x={w} y={h - 3} fontSize="11" fill="#5B6270" textAnchor="end">
        Wk {CASH_WEEKS.length}
      </text>
    </svg>
  );
}

/** A money tile: the company first, the label, then the figure and its line; in the viewer it opens what made it */
function Tile({
  id,
  label,
  tag,
  addOn,
  go,
  on,
  children,
  className,
  p,
  at,
  cue,
}: {
  id: string;
  /** none for Dubai's own tile in Group, whose line says what it is */
  label?: string;
  tag: string;
  addOn?: boolean;
  go: ScreenId;
  on?: (a: TodayAction) => void;
  children: ReactNode;
  className?: string;
  p: number;
  at: number;
  cue?: ScreenProps["cue"];
}) {
  const open = on ? () => on({ type: "go", screen: go, ref: id }) : undefined;
  return (
    <section className={cx(kitStyles.card, o.tile, open && o.live, className)} data-box={id} {...pressable(open, `${tag}${label ? `, ${label}` : ""}: open in ${SCREEN_NAME[go]}`)} style={{ ...rise(p, at), ...ringFor(cue, id) }}>
      <div className={o.tileTop}>
        <span className={o.tag}>{tag}</span>
        {label && <span className={o.tileLabel}>{label}</span>}
        {addOn && (
          <span className={o.push}>
            <AddOn />
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function MoneyRow({ company, p, on, cue }: { company: Company; p: number; on?: (a: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  if (company === "dubai") {
    const tag = DUBAI_LABEL;
    return (
      <div className={o.moneyRow} data-box="money" style={ringFor(cue, "money")}>
        <Tile id="received" label="Contract" tag={tag} go="accounts" on={on} p={p} at={0.12} cue={cue}>
          <Fig n={DUBAI.contract} cur="AED" p={p} />
          <span className={o.tileSub}>Plus VAT {Math.round(DUBAI.vatRate * 100)}%, lump sum</span>
        </Tile>
        <Tile id="receive" label="Value of work done" tag={tag} go="accounts" on={on} p={p} at={0.15} cue={cue}>
          <Fig n={DUBAI.valueDone} cur="AED" p={p} />
          <span className={o.tileSub}>
            <b>{DUBAI.done}% done</b> · {PROJECTS["P-104"].schedule.label}
          </span>
        </Tile>
        <Tile id="pay" label="To collect" tag={tag} go="accounts" on={on} p={p} at={0.18} cue={cue}>
          <Fig n={DUBAI.ipc01.total} cur="AED" p={p} />
          <span className={o.tileSub}>
            {DUBAI.ipc01.id}, due {DUBAI.ipc01.due}
          </span>
        </Tile>
        <Tile id="cash" label="Cost to date" tag={tag} go="accounts" on={on} p={p} at={0.21} cue={cue} className={o.cashTile}>
          <div className={o.cashLeft}>
            <Fig n={DUBAI.cost} cur="AED" p={p} />
            <span className={o.tileSub}>
              {DUBAI.usedPct}% of AED {aed(DUBAI.budget)}
            </span>
          </div>
          <div className={o.vs}>
            {[
              { label: "Work done", v: DUBAI.done, color: TONES.green.solid },
              { label: "Budget used", v: DUBAI.usedPct, color: TONES.blue.solid },
            ].map((r) => (
              <span key={r.label} className={o.vsRow}>
                <span>{r.label}</span>
                <span className={o.vsBar}>
                  <i style={{ width: `${r.v * easeOutCubic(span(p, 0.1, 0.9))}%`, background: r.color }} />
                </span>
                <b>{r.v}%</b>
              </span>
            ))}
          </div>
        </Tile>
      </div>
    );
  }
  const group = company === "group";
  const tag = COMPANIES.find((x) => x.id === "india")!.label;
  const late = TODAY_TILES.pastThirty;
  return (
    <div className={cx(o.moneyRow, group && o.moneyRow5)} data-box="money" style={ringFor(cue, "money")}>
      <Tile id="received" label={group ? "Received in Oct" : "Received in October"} tag={tag} go="accounts" on={on} p={p} at={0.12} cue={cue}>
        <Fig n={TODAY_TILES.receivedOct} cur="INR" p={p} />
        <span className={o.tileSub}>
          {RECEIVED_OCT.rows.length} payments, {RECEIVED_OCT.period}
        </span>
      </Tile>
      <Tile id="receive" label={`To receive, ${TODAY_TILES.toReceiveBills} bills`} tag={tag} go="accounts" on={on} p={p} at={0.15} cue={cue}>
        <Fig n={TODAY_TILES.toReceive} cur="INR" p={p} />
        <span className={o.tileSub}>
          <span className={o.ageBar} role="img" aria-label={`${inr(TODAY_TILES.toReceive - late)} up to 30 days old, ${inr(late)} past 30 days`}>
            <i style={{ flex: TODAY_TILES.toReceive - late, background: TONES.blue.solid }} />
            <i style={{ flex: late, background: TONES.red.dot }} />
          </span>
          <span className={o.late}>
            <b>{inr(late)}</b> past 30 days
          </span>
        </span>
      </Tile>
      <Tile id="pay" label="To pay this week" tag={tag} go="accounts" on={on} p={p} at={0.18} cue={cue}>
        <Fig n={TODAY_TILES.payThisWeek} cur="INR" p={p} />
        <span className={o.tileSub}>
          {PAYABLES_WEEK.rows.length} payments by {PAYABLES_WEEK.to}
        </span>
      </Tile>
      <Tile id="cash" label="Cash and bank" tag={tag} go="accounts" on={on} p={p} at={0.21} cue={cue} className={o.cashTile}>
        <div className={o.cashLeft}>
          <Fig n={TODAY_TILES.cash} cur="INR" p={p} />
          <span className={o.tileSub}>
            Lowest <b style={{ color: TONES.amber.ink }}>{inr(TODAY_TILES.cashLow)}</b>
          </span>
        </div>
        <div className={o.cashLine}>
          <CashLine p={p} w={group ? 96 : 132} />
        </div>
      </Tile>
      {group && (
        <Tile id="dubai" tag={DUBAI_LABEL} addOn go="accounts" on={on} p={p} at={0.24} cue={cue}>
          <Fig n={DUBAI.ipc01.total} cur="AED" p={p} />
          <span className={o.tileSub}>To collect by {DUBAI.ipc01.due}</span>
        </Tile>
      )}
    </div>
  );
}

const PERSON = /^[A-Z][a-z]+ [A-Z]\.$/;
const FOLLOW_ICON: Record<FollowTab, typeof Truck> = { leads: UserRound, clients: FileText, suppliers: Truck, site: ClipboardList };
const ACTED_TEXT: Record<FollowUp["action"], string> = { Call: `Called ${TODAY.time}`, WhatsApp: "Chat opened", Done: "Done" };
/** A row's second line without the words its chip already says ("Estimate v2 sent Tue. Call today." → "Estimate v2 sent Tue.") */
const whatLine = (f: FollowUp) => {
  const tail = ` ${f.status}.`;
  return f.what.toLowerCase().endsWith(tail.toLowerCase()) ? f.what.slice(0, -tail.length) : f.what;
};

function FollowRow({ f, s, on }: { f: FollowUp; s: TodayState; on?: (a: TodayAction) => void }) {
  const isDone = s.done.includes(f.id);
  const acted = s.acted.includes(f.id);
  const I = FOLLOW_ICON[f.tab];
  const A = f.action === "WhatsApp" ? MessageCircle : Phone;
  const actLabel = `${f.action === "WhatsApp" ? "WhatsApp" : "Call"} ${f.who}`;
  return (
    <li className={cx(o.fRow, isDone && o.fDone)} data-box={`f-${f.id}`}>
      {PERSON.test(f.who) ? (
        <Avatar name={f.who} size={32} />
      ) : (
        <span className={cx(o.alIcon, toneClass("slate"))} aria-hidden>
          <I strokeWidth={1.9} />
        </span>
      )}
      <span className={o.fText}>
        <span className={o.fLine}>
          <span className={o.fWho}>{f.who}</span>
          <Chip small tone={isDone ? "green" : acted ? "blue" : f.tone}>
            {isDone ? "Done" : acted ? ACTED_TEXT[f.action] : f.status}
          </Chip>
        </span>
        <span className={o.fWhat}>{whatLine(f)}</span>
      </span>
      <span className={o.fActs}>
        {on && !isDone ? (
          <button type="button" className={cx(o.act, acted && o.actOn)} aria-label={actLabel} title={actLabel} onClick={() => on({ type: "act", id: f.id })}>
            <A aria-hidden strokeWidth={1.9} />
          </button>
        ) : (
          <span className={cx(o.act, acted && o.actOn, isDone && o.actOff)} aria-hidden>
            <A strokeWidth={1.9} />
          </span>
        )}
        {on ? (
          <button type="button" className={cx(o.tick, isDone && o.tickOn)} aria-pressed={isDone} aria-label={`Mark ${f.who} done`} title="Done" onClick={() => on({ type: "done", id: f.id })}>
            <TickMark />
          </button>
        ) : (
          <span className={cx(o.tick, isDone && o.tickOn)} aria-hidden>
            <TickMark />
          </span>
        )}
      </span>
    </li>
  );
}

/** The Done tick's check mark */
function TickMark() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden focusable={false}>
      <path d="M3.5 8.4 6.6 11.3 12.5 4.9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FollowCard({ s, on, p, cue }: { s: TodayState; on?: (a: TodayAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const rows = FOLLOW_UPS.filter((f) => !s.filter || f.tab === s.filter);
  const openLeft = s.filter ? FOLLOW.counts[s.filter] - FOLLOW.doneBy[s.filter] : FOLLOW.left;
  const more = openLeft - rows.length;
  const done = FOLLOW.done + s.done.length;
  const left = FOLLOW.left - s.done.length;
  const tabs = Object.keys(FOLLOW.counts) as FollowTab[];
  return (
    <Card
      className={o.list}
      title={
        <span className={o.titleRow}>
          Today&apos;s follow-ups <Count n={FOLLOW.total} />
        </span>
      }
      sub={`${done} done · ${left} left`}
      action={more > 0 && !s.filter ? <span className={o.moreNote}>{`${more} more in the full list`}</span> : undefined}
      id="followUps"
      style={{ ...rise(p, 0.24), ...ringFor(cue, "followUps") }}
    >
      <div className={o.filters} role={on ? "group" : undefined} aria-label={on ? "Filter follow-ups" : undefined}>
        {tabs.map((t) => {
          const chosen = s.filter === t;
          const body = (
            <>
              {FOLLOW_LABEL[t]} <b>{FOLLOW.counts[t]}</b>
            </>
          );
          return on ? (
            <button key={t} type="button" className={cx(o.filter, chosen && o.filterOn)} aria-pressed={chosen} onClick={() => on({ type: "filter", tab: t })}>
              {body}
            </button>
          ) : (
            <span key={t} className={cx(o.filter, chosen && o.filterOn)}>
              {body}
            </span>
          );
        })}
      </div>
      <ul className={o.rows}>
        {rows.map((f) => (
          <FollowRow key={f.id} f={f} s={s} on={on} />
        ))}
      </ul>
      {s.filter && (
        <div className={o.tabSum}>
          <p className={o.tabSumTitle}>
            {FOLLOW_LABEL[s.filter]} today: {FOLLOW.counts[s.filter]}
          </p>
          <ul>
            {FOLLOW.parts[s.filter].map((x) => (
              <li key={x.label}>
                <span>{x.label}</span>
                <b>{x.n}</b>
              </li>
            ))}
          </ul>
          <p className={o.tabSumDone}>
            <CircleCheck aria-hidden strokeWidth={2} />
            {FOLLOW.doneBy[s.filter]} done earlier today
            {more > 0 && <span> · {more} more in the full list</span>}
          </p>
        </div>
      )}
    </Card>
  );
}

/** Bills, orders, changes and RA bills show their own number; the rest show what they are */
const DOC_ID = /^(PO|RA|CO)-/;
const approvalAmount = (a: Approval): string => {
  if (a.amount === undefined) return a.note;
  if (a.days) return `+${inr(a.amount)}, +${a.days} days`;
  return `${inr(a.amount)}${a.plusGst ? " + GST" : ""}`;
};
const approvedWord = (a: Approval) => (a.screen === "client-portal" ? `Sent to ${FAISAL.name}` : "Approved");

function ApprovalsCard({ s, on, p, cue }: { s: TodayState; on?: (a: TodayAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const waiting = APPROVALS.length - s.approved.length;
  return (
    <Card
      className={o.list}
      title={
        <span className={o.titleRow}>
          Approvals <Count n={waiting} />
        </span>
      }
      sub={waiting ? "Waiting for you" : "Nothing waiting for you"}
      action={waiting ? undefined : <Chip tone="green">All done</Chip>}
      id="approvals"
      style={{ ...rise(p, 0.27), ...ringFor(cue, "approvals") }}
    >
      <ul className={o.rows}>
        {APPROVALS.map((a) => {
          const ok = s.approved.includes(a.id);
          const inner = (
            <>
              <span className={o.aBody}>
                <span className={o.aTitle}>{a.title}</span>
                <span className={o.aMeta}>
                  <span className={o.aWho}>
                    {DOC_ID.test(a.id) ? a.id : a.kind} · {a.by}
                  </span>
                  {ok ? (
                    <Chip small tone="green">
                      {approvedWord(a)}
                    </Chip>
                  ) : (
                    <b>{approvalAmount(a)}</b>
                  )}
                </span>
              </span>
              <ChevronRight className={o.chev} aria-hidden strokeWidth={2} />
            </>
          );
          return (
            <li key={a.id} data-box={`ap-${a.id}`} style={ringFor(cue, `ap-${a.id}`)}>
              {on ? (
                <button type="button" className={cx(o.aRow, ok && o.aDone)} onClick={() => on({ type: "sheet", id: a.id })} aria-label={`${a.kind} ${a.id}: ${a.title}`}>
                  {inner}
                </button>
              ) : (
                <div className={cx(o.aRow, ok && o.aDone)}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function AlertRow({ a, on, cue }: { a: Alert; on?: (x: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  const I = navOf(SCREEN_NAV[a.screen]).icon;
  const inner = (
    <>
      <span className={cx(o.alIcon, toneClass(a.tone))} aria-hidden>
        <I strokeWidth={1.9} />
      </span>
      <span className={o.aBody}>
        <span className={o.aTitle}>{a.title}</span>
        <span className={o.aMeta}>
          <span className={o.aWho}>
            {a.where} · {SCREEN_NAME[a.screen]}
          </span>
          {/* the WPS salary file is the Gulf payroll pack, an add-on */}
          {a.id === "wps" && <AddOn />}
        </span>
      </span>
      <ChevronRight className={o.chev} aria-hidden strokeWidth={2} />
    </>
  );
  return (
    <li data-box={`al-${a.id}`} title={a.text} style={ringFor(cue, `al-${a.id}`)}>
      {on ? (
        <button type="button" className={cx(o.aRow, o.alRow)} onClick={() => on({ type: "go", screen: a.screen, ref: a.id })} aria-label={`${a.title}. ${a.text}`}>
          {inner}
        </button>
      ) : (
        <div className={cx(o.aRow, o.alRow)}>{inner}</div>
      )}
    </li>
  );
}

function AlertsCard({ company, on, p, cue }: { company: Company; on?: (a: TodayAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const rows = ALERTS.filter((a) => inView(company, alertCompany(a)));
  const red = rows.filter((a) => a.tone === "red").length;
  return (
    <Card
      className={o.list}
      title={
        <span className={o.titleRow}>
          Alerts <Count n={rows.length} />
        </span>
      }
      sub={company === "group" ? "Both companies, as of now" : `${COMPANY.name}, as of now`}
      action={red ? <Chip tone="red">{red} urgent</Chip> : undefined}
      id="alerts"
      style={{ ...rise(p, 0.3), ...ringFor(cue, "alerts") }}
    >
      <ul className={o.rows}>
        {rows.map((a) => (
          <AlertRow key={a.id} a={a} on={on} cue={cue} />
        ))}
      </ul>
    </Card>
  );
}

/* ———————————————— Today, Dubai view: the bottom row ———————————————— */

function IpcCard({ p, on, cue }: { p: number; on?: (a: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  const x = DUBAI.ipc01;
  const of = (n: number) => Math.round((n / x.work) * 100);
  const rows = [
    { label: `Work done in ${x.month}`, v: x.work },
    { label: `Advance taken back, ${of(x.advanceRecovery)}%`, v: -x.advanceRecovery },
    { label: `Retention, ${of(x.retention)}%`, v: -x.retention },
    { label: "Net", v: x.net, strong: true },
    { label: `VAT ${Math.round(DUBAI.vatRate * 100)}%`, v: x.vat },
  ];
  return (
    <Card
      className={o.list}
      title={`Payment certificate ${x.id}`}
      sub={`For ${x.month}, certified ${x.certified}`}
      action={<Chip tone="amber">Due {x.due}</Chip>}
      id="ipc"
      style={{ ...rise(p, 0.24), ...ringFor(cue, "ipc") }}
    >
      <div className={o.calc}>
        <p className={o.calcHead}>
          <span>{PROJECTS["P-104"].id} · {CLIENTS.rashid.name}</span>
          <span>AED</span>
        </p>
        {rows.map((r) => (
          <p key={r.label} className={cx(o.calcRow, r.strong && o.calcSub)}>
            <span>{r.label}</span>
            <b>{aed2(r.v)}</b>
          </p>
        ))}
        <p className={cx(o.calcRow, o.calcTotal)}>
          <span>To collect</span>
          <b>{money(x.total, "AED")}</b>
        </p>
      </div>
      <div className={o.cardFoot}>
        <span>
          {DUBAI.ipc02.id}, {DUBAI.ipc02.month}: AED {aed(DUBAI.ipc02.workSoFar)} of work so far, raised {DUBAI.ipc02.note.toLowerCase()}
        </span>
        <Btn small kind="ghost" iconRight={ArrowRight} onClick={on ? () => on({ type: "go", screen: "accounts", ref: x.id }) : undefined}>
          Accounts
        </Btn>
      </div>
    </Card>
  );
}

function AdvanceCard({ p, cue }: { p: number; cue?: ScreenProps["cue"] }) {
  const adv = DUBAI.advance;
  const back = DUBAI.ipc01.advanceRecovery;
  const left = adv.amount - back;
  return (
    <Card className={o.list} title="Advance and retention" sub={`${PROJECTS["P-104"].id}, held as the contract says`} id="advance" style={{ ...rise(p, 0.27), ...ringFor(cue, "advance") }}>
      <div className={o.held}>
        <span className={o.heldLabel}>Advance, {adv.pct}%, received {adv.received}</span>
        <Fig n={adv.amount} cur="AED" p={p} className={o.heldFig} />
        <span className={o.heldSub}>Plus VAT AED {aed(adv.vat)}, AED {aed(adv.total)} in all</span>
        <Progress value={(back / adv.amount) * easeOutCubic(span(p, 0.2, 0.9))} h={6} color={TONES.green.solid} style={{ marginTop: "calc(var(--cku) * 10)" }} />
        <span className={o.heldSplit}>
          <span>
            <b>AED {aed(back)}</b> taken back
          </span>
          <span>
            <b>AED {aed(left)}</b> left
          </span>
        </span>
      </div>
      <div className={o.held}>
        <span className={o.heldLabel}>Retention held by the client</span>
        <Fig n={DUBAI.ipc01.retention} cur="AED" p={p} className={o.heldFig} />
        <span className={o.heldSub}>From {DUBAI.ipc01.id}, not yet due</span>
      </div>
      <p className={o.footNote}>
        <Info aria-hidden strokeWidth={2} />
        {DUBAI.vatNote}
      </p>
    </Card>
  );
}

function DubaiTodayCard({ p, on, cue }: { p: number; on?: (a: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  const rows = ALERTS.filter((a) => alertCompany(a) === "dubai");
  const lift = DUBAI.scissorLift;
  const Lift = navOf("equipment").icon;
  const toLift = on ? () => on({ type: "go", screen: "equipment", ref: "scissor-lift" }) : undefined;
  return (
    <Card
      className={o.list}
      title={
        <span className={o.titleRow}>
          Alerts <Count n={rows.length} />
        </span>
      }
      sub={`${COMPANY_UAE.name}, ${TODAY.dubaiTime} in Dubai`}
      id="dubaiToday"
      style={{ ...rise(p, 0.3), ...ringFor(cue, "dubaiToday") }}
    >
      <ul className={o.rows}>
        {rows.map((a) => (
          <AlertRow key={a.id} a={a} on={on} cue={cue} />
        ))}
      </ul>
      <p className={o.secLabel}>On hire</p>
      <div className={cx(o.aRow, o.alRow, toLift && o.rowLive)} {...pressable(toLift, "Scissor lift on hire: open in Equipment")}>
        <span className={cx(o.alIcon, toneClass("slate"))} aria-hidden>
          <Lift strokeWidth={1.9} />
        </span>
        <span className={o.aBody}>
          <span className={o.aTitle}>Scissor lift, since {lift.since}</span>
          <span className={o.aMeta}>
            <span className={o.aWho}>
              Day {lift.daysToDate} · AED {aed(lift.rate)} a day
            </span>
            <b>AED {aed(lift.toDate)}</b>
          </span>
        </span>
        <ChevronRight className={o.chev} aria-hidden strokeWidth={2} />
      </div>
      <p className={o.secLabel}>Team</p>
      <ul className={o.people}>
        {Object.values(DUBAI_STAFF).map((x) => (
          <li key={x.name}>
            <Avatar name={x.name} size={32} />
            <span>
              <b>{x.name}</b>
              {x.role}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/* ———————————————— Today: the approval sheet ———————————————— */

type SheetFacts = {
  big: readonly { label: string; value: string }[];
  /** what made the figure (rule 4) */
  rows: readonly { label: string; value: string; tone?: Tone }[];
  total?: { label: string; value: string };
  note?: string;
  steps: readonly { b: string; t: string }[];
};

const PETTY = APPROVALS.filter((x) => x.kind === "Petty cash");
const PETTY_WEEK = PAYABLES_WEEK.rows.find((r) => /petty cash/i.test(r.what));
const RA05_PAY = PAYABLES_WEEK.rows.find((r) => r.what.startsWith(RA05.id));
const PUMP = HIRE_BILLS[0];

function sheetFacts(a: Approval): SheetFacts {
  const told = { b: `${a.by} is told`, t: `It moves on in ${SCREEN_NAME[a.screen]}` };
  const co = CHANGE_ORDERS.find((c) => c.id === a.id);
  if (co) {
    return {
      big: [
        { label: "Price to the client", value: `+${inr(co.amount)}` },
        { label: "Time", value: `+${co.days} days` },
      ],
      rows: [
        { label: "Project", value: `${PROJECTS["P-101"].id} · ${PROJECTS["P-101"].name}` },
        { label: "Contract now", value: inr(VILLA.contract) },
        { label: "Billed with", value: `${co.billedWith} stage` },
        { label: "Earlier changes", value: `${CHANGE_ORDERS.filter((c) => c.status === "Approved").map((c) => c.id).join(" and ")} approved` },
      ],
      total: { label: `Contract after ${co.id}`, value: inr(VILLA.contractIfCo03) },
      steps: [
        { b: "You approve", t: `It goes to ${FAISAL.name}'s portal with the drawing and a photo` },
        { b: `${FAISAL.name} approves with a one-time code`, t: "Nothing is billed until he does" },
        { b: `The contract becomes ${inr(VILLA.contractIfCo03)}`, t: `The schedule gets ${co.days} more days` },
      ],
    };
  }
  if (a.id === RA05.id) {
    return {
      big: [
        { label: "Net to pay", value: inr(RA05.net) },
        { label: "Pay on", value: RA05_PAY?.due ?? "" },
      ],
      rows: [{ label: `Work this bill, ${RA05.period}`, value: inr(RA05.gross.now) }, ...RA05.deductions.map((d) => ({ label: d.label, value: minusInr(d.amount), tone: "red" as Tone }))],
      total: { label: "Net to pay", value: inr(RA05.net) },
      steps: [
        { b: `${a.by} is told`, t: `${RA05.project} · work order ${RA05.workOrder}` },
        { b: `Paid ${RA05_PAY?.due ?? ""} with this week's payments`, t: `His insurance ends ${RA05.insuranceEnds}; his payments hold that day` },
      ],
    };
  }
  if (a.id === PO_1187.id) {
    return {
      big: [
        { label: "Order value", value: `${inr(PO_1187.amount)} + GST` },
        { label: "Needs the MD", value: a.note.split(" needs")[0] },
      ],
      rows: [
        { label: `Steel, ${PO_1187.qty} t at ${inr(PO_1187.rate)} a tonne`, value: inr(PO_1187.amount) },
        { label: "Supplier", value: PO_1187.supplier },
        { label: "Project", value: `${PO_1187.project} · ${PROJECTS["P-102"].name}` },
      ],
      note: QUOTE_PICK.reason,
      steps: [told, { b: `The PO goes to ${PO_1187.supplier.split(",")[0]}`, t: "Delivery is booked from it" }],
    };
  }
  if (a.kind === "Hire bill") {
    return {
      big: [
        { label: "In question", value: inr(PUMP.inQuestion) },
        { label: "Hours more than logged", value: `${PUMP.gap} hours` },
      ],
      rows: [
        { label: "Billed by the hire firm", value: `${PUMP.billed} hours` },
        { label: "Logged on site", value: `${PUMP.logged} hours` },
        { label: "Gap", value: `${PUMP.gap} hours`, tone: "red" },
      ],
      total: { label: `${PUMP.gap} hours at ${inr(PUMP.rate)} an hour`, value: inr(PUMP.inQuestion) },
      steps: [told, { b: `${PUMP.id} stays on the bill`, t: "The hours log keeps the note" }],
    };
  }
  if (a.kind === "Petty cash") {
    return {
      big: [
        { label: "Top-up", value: inr(a.amount ?? 0) },
        { label: "For", value: `${a.title.split(", ").at(-1)} site` },
      ],
      rows: PETTY.map((x) => ({ label: `${x.title} · ${x.by}`, value: inr(x.amount ?? 0) })),
      total: PETTY_WEEK ? { label: "In this week's payments", value: inr(PETTY_WEEK.amount) } : undefined,
      steps: [told, { b: "It goes out with this week's payments", t: `Due ${PETTY_WEEK?.due ?? ""}` }],
    };
  }
  // leave
  const when = a.title.split(", ").slice(1).join(", ");
  return {
    big: [
      { label: a.kind, value: a.note },
      { label: "Back on", value: TODAY.days.wed },
    ],
    rows: [
      { label: "Who", value: `${a.by}, ${STAFF.ajmal.role}` },
      { label: "Days", value: when },
    ],
    steps: [told, { b: "It shows on the team boards", t: "His cards plan around those days" }],
  };
}

function ApprovalSheet({ a, s, on, cue }: { a: Approval; s: TodayState; on?: (x: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  const ok = s.approved.includes(a.id);
  const co = a.screen === "client-portal";
  const f = sheetFacts(a);
  const close = on ? () => on({ type: "sheet", id: null }) : undefined;
  return (
    <>
      <div className={o.scrim} onClick={close} aria-hidden />
      {/* in the viewer the sheet takes the keyboard, Escape closes it, and on a phone it slides into view (sheetRef) */}
      <aside
        className={o.sheet}
        data-box="sheet"
        role={on ? "dialog" : undefined}
        aria-modal={on ? true : undefined}
        aria-label={on ? `${a.kind}${DOC_ID.test(a.id) ? ` ${a.id}` : ""}: ${a.title}` : undefined}
        tabIndex={on ? -1 : undefined}
        ref={on ? sheetRef : undefined}
        onKeyDown={escapeTo(close)}
        style={ringFor(cue, "sheet")}
      >
        <div className={o.sheetHead}>
          <div style={{ minWidth: 0 }}>
            <p className={o.sheetKicker}>
              <Chip tone={ok ? "green" : "amber"}>{ok ? approvedWord(a) : "Waiting for you"}</Chip>
              {a.kind}
              {DOC_ID.test(a.id) ? ` · ${a.id}` : ""}
            </p>
            <h3 className={o.sheetTitle}>{a.title}</h3>
            <p className={o.sheetSub}>
              Asked by {a.by} · opens in {SCREEN_NAME[a.screen]}
            </p>
          </div>
          <IconBtn icon={X} label="Close" kind="ghost" onClick={close} />
        </div>
        <div className={o.sheetBody}>
          {ok && (
            <p className={o.okLine}>
              <CircleCheck aria-hidden strokeWidth={2} />
              <span>
                <b>{co ? `Sent to ${FAISAL.name} for approval` : `Approved. ${a.by} is told.`}</b>
                {co ? "He approves it with a one-time code in his portal. You see his answer here." : `It moves on in ${SCREEN_NAME[a.screen]} now.`}
              </span>
            </p>
          )}
          <div className={o.bigPair}>
            {f.big.map((b) => (
              <div key={b.label} className={o.big}>
                <span>{b.label}</span>
                <b className={b.value.length > 14 ? o.bigSmall : undefined}>{b.value}</b>
              </div>
            ))}
          </div>
          <div className={o.calc}>
            {f.rows.map((r) => (
              <p key={r.label} className={o.calcRow}>
                <span>{r.label}</span>
                <b style={r.tone ? { color: TONES[r.tone].ink } : undefined}>{r.value}</b>
              </p>
            ))}
            {f.total && (
              <p className={cx(o.calcRow, o.calcTotal)}>
                <span>{f.total.label}</span>
                <b>{f.total.value}</b>
              </p>
            )}
          </div>
          {f.note && (
            <p className={o.note}>
              <Info aria-hidden strokeWidth={2} />
              <span>{f.note}</span>
            </p>
          )}
          {!ok && (
            <div>
              <p className={o.stepsTitle}>After you approve</p>
              <ol className={o.steps}>
                {f.steps.map((x, i) => (
                  <li key={x.b}>
                    <i>{i + 1}</i>
                    <span>
                      <b>{x.b}</b>
                      {x.t}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
        <div className={o.sheetFoot}>
          {ok ? (
            <Btn kind="ghost" onClick={close}>
              Close
            </Btn>
          ) : (
            <>
              {co ? (
                <Btn kind="ghost" onClick={close}>
                  Not now
                </Btn>
              ) : (
                <Btn kind="ghost" iconRight={ArrowRight} onClick={on ? () => on({ type: "go", screen: a.screen, ref: a.id }) : undefined}>
                  Open in {SCREEN_NAME[a.screen]}
                </Btn>
              )}
              <Btn kind="primary" icon={co ? Send : BadgeCheck} onClick={on ? () => on({ type: "approve", id: a.id }) : undefined} id="approveBtn" style={ringFor(cue, "approveBtn")}>
                {co ? `Approve and send to ${FAISAL.name}` : "Approve"}
              </Btn>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

/* ———————————————— Today: the page ———————————————— */

function Labour({ c }: { c: Company }) {
  const split = LABOUR_TODAY.india.map((x) => `${x.project} ${x.n}`).join(", ");
  if (c === "dubai")
    return (
      <>
        <b>{DUBAI_WORKFORCE.onSite}</b> of {DUBAI_WORKFORCE.roster} workers on site now
      </>
    );
  if (c === "india")
    return (
      <>
        <b>{LABOUR_TODAY.indiaTotal}</b> on site now:
        {LABOUR_TODAY.india.map((x) => (
          <span key={x.project} className={o.labPart}>
            {x.project} <b>{x.n}</b>
          </span>
        ))}
      </>
    );
  return (
    <>
      <b>{LABOUR_TODAY.group}</b> on site now:
      <span className={o.labPart} title={split}>
        India <b>{LABOUR_TODAY.indiaTotal}</b>
        <span className={o.labSplit}>
          ({LABOUR_TODAY.india.map((x) => x.n).join(" · ")})
        </span>
      </span>
      <span className={o.labPart}>
        {DUBAI_LABEL} <b>{LABOUR_TODAY.dubai}</b>
      </span>
      <AddOn />
    </>
  );
}

export function TodayPage({ p = 1, s = TODAY_DEFAULT, on, cue }: ScreenProps<TodayState, TodayAction>) {
  const c = s.company;
  const sheet = s.sheet ? APPROVALS.find((a) => a.id === s.sheet) : undefined;
  const shown = PROJECT_ORDER.filter((id) => inView(c, PROJECTS[id].company));
  const kicker = `${TODAY.short} ${YEAR} · ${TODAY.time} · ${TODAY.dubaiTime} in Dubai`;
  const sw = (
    <Segmented
      label="Company"
      id="switch"
      value={c}
      items={COMPANIES.map((x) => ({
        id: x.id as Company,
        // the second company (the Dubai LLC) is an add-on: its item says so
        label:
          x.id === "dubai" ? (
            <>
              {x.label}
              <AddOn />
            </>
          ) : (
            x.label
          ),
      }))}
      onChange={on ? (company) => on({ type: "company", company }) : undefined}
      style={ringFor(cue, "switch")}
    />
  );
  return (
    <>
      <TopBar kicker={kicker} title={TODAY.greeting} user={ANIL.name} actions={sw} newLabel={null} />
      <Page className={o.today}>
        <PageBox />
        <div className={o.secHead} data-box="head" style={ringFor(cue, "head")}>
          <div className={o.secLeft}>
            <span className={o.secTitle}>Projects</span>
            <Count n={shown.length} />
            <span className={o.secNote}>
              <HardHat aria-hidden strokeWidth={1.9} />
              <Labour c={c} />
            </span>
          </div>
          <div className={o.secRight}>
            {c === "group" ? (
              <>
                <span>Starting soon</span>
                {STARTING_SOON.map((x) => (
                  <span key={x.id} className={o.soon} title={`${x.id} ${x.name}, starts ${x.start}`}>
                    <b>{x.id}</b> {x.name.split(", ").at(-1)} · {x.start}
                  </span>
                ))}
              </>
            ) : (
              <span className={o.soon}>
                <MapPin aria-hidden strokeWidth={1.9} />
                {c === "india" ? COMPANY.label : COMPANY_UAE.label}
                {c === "dubai" && <AddOn />}
              </span>
            )}
          </div>
        </div>

        <div className={o.projRow} data-box="projects" style={ringFor(cue, "projects")}>
          {shown.map((id, i) => (
            <ProjectCard key={id} id={id} i={i} p={p} s={s} on={on} cue={cue} />
          ))}
          {c === "india" && <SoonCard p={p} cue={cue} />}
          {c === "dubai" && (
            <>
              <WpsCard p={p} on={on} cue={cue} />
              <CrewCard p={p} cue={cue} />
            </>
          )}
        </div>

        <MoneyRow company={c} p={p} on={on} cue={cue} />

        <div className={o.listRow}>
          {c === "dubai" ? (
            <>
              <IpcCard p={p} on={on} cue={cue} />
              <AdvanceCard p={p} cue={cue} />
              <DubaiTodayCard p={p} on={on} cue={cue} />
            </>
          ) : (
            <>
              <FollowCard s={s} on={on} p={p} cue={cue} />
              <ApprovalsCard s={s} on={on} p={p} cue={cue} />
              <AlertsCard company={c} on={on} p={p} cue={cue} />
            </>
          )}
        </div>

        {sheet && <ApprovalSheet a={sheet} s={s} on={on} cue={cue} />}
        <Toast show={!!s.toast && !sheet}>
          <ArrowRight aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 15. Ask Lintora (add-on) ═══════════════════════════════ */

/** One line of the session log: a question asked, or a Confirm pressed */
export type AskEvent = { kind: "ask" | "ok"; chip: AskChip };
export type AskState = {
  chip: AskChip;
  /** this visit's questions and confirmations, in order */
  log: readonly AskEvent[];
  /** answers whose Confirm card was confirmed */
  confirmed: readonly AskChip[];
  go: Go | null;
};
export type AskAction =
  | { type: "chip"; chip: AskChip }
  | { type: "confirm" }
  | { type: "undo" }
  | { type: "go"; screen: ScreenId; ref?: string }
  /** the viewer has opened the screen asked for */
  | { type: "settle" };

export const ASK_DEFAULT: AskState = {
  chip: "draft",
  log: [
    { kind: "ask", chip: "behind" },
    { kind: "ask", chip: "draft" },
  ],
  confirmed: [],
  go: null,
};

export function askReduce(s: AskState, a: AskAction): AskState {
  switch (a.type) {
    case "chip": {
      const last = s.log[s.log.length - 1];
      const same = last?.kind === "ask" && last.chip === a.chip;
      return { ...s, chip: a.chip, log: same ? s.log : [...s.log, { kind: "ask" as const, chip: a.chip }].slice(-12), go: null };
    }
    case "confirm":
      return !ASK_ANSWERS[s.chip].confirm || s.confirmed.includes(s.chip) ? s : { ...s, confirmed: [...s.confirmed, s.chip], log: [...s.log, { kind: "ok", chip: s.chip }], go: null };
    case "undo":
      return { ...s, confirmed: s.confirmed.filter((c) => c !== s.chip), log: s.log.filter((e) => !(e.kind === "ok" && e.chip === s.chip)), go: null };
    case "go":
      return { ...s, go: { screen: a.screen, ref: a.ref } };
    case "settle":
      return s.go ? { ...s, go: null } : s;
  }
}

/** Camera targets on the 1280 x 760 canvas (the default answer, the draft; measured again in the viewer on 11 Oct 2026) */
export const ASK_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  chat: { x: 224, y: 84, w: 680, h: 664 },
  question: { x: 576, y: 104, w: 262, h: 38 },
  answer: { x: 248, y: 156, w: 632, h: 440 },
  looked: { x: 288, y: 235, w: 592, h: 46 },
  confirm: { x: 288, y: 291, w: 592, h: 304 },
  confirmBtn: { x: 779, y: 559, w: 87, h: 28 },
  input: { x: 244, y: 652, w: 640, h: 42 },
  side: { x: 916, y: 84, w: 348, h: 664 },
  chips: { x: 916, y: 84, w: 348, h: 268 },
  "q-behind": { x: 934, y: 148, w: 312, h: 38 },
  "q-frame": { x: 934, y: 194, w: 312, h: 50 },
  "q-collect": { x: 934, y: 252, w: 312, h: 38 },
  "q-draft": { x: 934, y: 298, w: 312, h: 38 },
};

/** The behind-schedule answer's table: project, status, reasons */
function BehindTable() {
  return (
    <div className={o.ansTable}>
      <div className={cx(o.ansRow, o.ansRow3, o.ansHead)}>
        <span>Project</span>
        <span>Schedule</span>
        <span>Why</span>
      </div>
      {ASK_ANSWERS.behind.rows!.map((r) => {
        const [state, why] = r.value.split(": ");
        return (
          <div key={r.label} className={cx(o.ansRow, o.ansRow3)}>
            <span className={o.ansMain}>{r.label}</span>
            <span>
              <Chip small tone={r.tone ?? "slate"}>
                {state}
              </Chip>
            </span>
            <span className={o.ansWhy}>{why ? why[0].toUpperCase() + why.slice(1) : "No delay"}</span>
          </div>
        );
      })}
    </div>
  );
}

const SPLIT = ["#2457D6", "#8C6200", "#6B4FBB"];

/** Why frame and slabs went over: the three causes, as a split bar and rows */
function FrameTable() {
  const pkg = VILLA_PACKAGES.find((x) => x.id === "frame")!;
  return (
    <>
      <div className={o.split} role="img" aria-label="The overrun by cause">
        {FRAME_OVERRUN.rows.map((r, i) => (
          <i key={r.id} style={{ flex: r.amount, background: SPLIT[i] }} />
        ))}
      </div>
      <div className={o.ansTable}>
        {FRAME_OVERRUN.rows.map((r, i) => (
          <div key={r.id} className={o.ansRow}>
            <span>
              <span className={o.ansMain} style={{ display: "inline-flex", alignItems: "center", gap: "calc(var(--cku) * 8)" }}>
                <i className={o.swatch} style={{ background: SPLIT[i] }} aria-hidden />
                {r.label}
              </span>
              <span className={o.ansSub} style={{ paddingLeft: "calc(var(--cku) * 16)" }}>
                {r.detail}
              </span>
            </span>
            <span className={o.ansAmt}>{inr(r.amount)}</span>
          </div>
        ))}
        <div className={cx(o.ansRow, o.ansTotal)}>
          <span className={o.ansMain}>
            Over budget <span className={o.ansSub} style={{ display: "inline" }}>· budget {inr(pkg.budget)}, spent {inr(pkg.actual)}</span>
          </span>
          <span className={o.ansAmt} style={{ color: TONES.red.ink }}>
            {inr(FRAME_OVERRUN.total)} ({FRAME_OVERRUN.pct.toFixed(1)}%)
          </span>
        </div>
      </div>
    </>
  );
}

/** The money still to collect: the three bills past 30 days */
function CollectTable() {
  const late = RECEIVABLES.filter((r) => r.age > 30);
  return (
    <div className={o.ansTable}>
      {late.map((r) => (
        <div key={r.project} className={o.ansRow}>
          <span>
            <span className={o.ansMain}>
              {r.project} {r.bill.toLowerCase()}
            </span>
            <span className={o.ansSub}>
              Raised {r.raisedLabel} · {r.age} days · {r.due}
            </span>
          </span>
          <span className={o.ansAmt}>{inr(r.amount)}</span>
        </div>
      ))}
      <div className={cx(o.ansRow, o.ansTotal)}>
        <span className={o.ansMain}>Past 30 days, {OWED.pastThirty.count} bills</span>
        <span className={o.ansAmt} style={{ color: TONES.red.ink }}>
          {inr(OWED.pastThirty.amount)}
        </span>
      </div>
    </div>
  );
}

/** The draft's text: the [portal link] placeholder drawn as a link-coloured word (not a link) */
function DraftText({ text }: { text: string }) {
  const parts = text.split("[portal link]");
  return (
    <p className={o.draft}>
      {parts.map((t, i) => (
        <span key={i}>
          {t}
          {i < parts.length - 1 && <span className={o.pseudoLink}>portal link</span>}
        </span>
      ))}
    </p>
  );
}

/** A plastered room, drawn (flat shapes, so it reads as a sample): a window wall, the stair wall, the kitchen */
function PlasterArt({ v }: { v: number }) {
  const trowel = "M6 10h40M10 22h52M4 34h46M12 46h38";
  return (
    <svg viewBox="0 0 120 64" preserveAspectRatio="xMidYMid slice" className={o.photoSvg} aria-hidden focusable={false}>
      <rect width="120" height="64" fill="#E9E4DA" />
      <path d={trowel} stroke="#DDD6C9" strokeWidth="1.4" />
      <path d={trowel} stroke="#DDD6C9" strokeWidth="1.4" transform="translate(58 4)" />
      {v === 0 && (
        <>
          <rect x="62" y="12" width="36" height="26" fill="#C9D6E4" />
          <path d="M80 12v26M62 25h36" stroke="#AFC0D2" strokeWidth="1.2" />
          <rect x="59" y="38" width="42" height="3" fill="#CFC7B8" />
          <rect x="16" y="20" width="4" height="34" rx="1" fill="#8D99AE" transform="rotate(-10 18 37)" />
        </>
      )}
      {v === 1 && (
        <>
          <path d="M0 64V52h16v-8h16v-8h16v-8h16v-8h16v-8h16v52Z" fill="#BDB5A8" />
          <path d="M0 52h16v-8h16v-8h16v-8h16v-8h16v-8h16" fill="none" stroke="#A39A8C" strokeWidth="1.2" />
          <rect x="96" y="8" width="16" height="22" fill="#D6CEC0" />
        </>
      )}
      {v === 2 && (
        <>
          <rect x="14" y="10" width="26" height="44" fill="#5B5246" />
          <rect x="14" y="10" width="26" height="44" fill="none" stroke="#CFC7B8" strokeWidth="2" />
          <rect x="62" y="34" width="50" height="20" fill="#D6CEC0" />
          <rect x="70" y="18" width="8" height="8" rx="1" fill="#FFFFFF" stroke="#B9BEC8" />
        </>
      )}
      <rect y="54" width="120" height="10" fill="#9A9184" />
    </svg>
  );
}

function Photo({ v, at, what }: { v: number; at: string; what: string }) {
  // rule 8: the stamp carries the time, the GPS pin and who took it
  return (
    <figure className={o.photo} role="img" aria-label={`Sample photo, a drawing: ${what}, ${DRAFT_PHOTOS.date}, ${at}, ${DRAFT_PHOTOS.gps}, ${DRAFT_PHOTOS.stamp}`}>
      <PlasterArt v={v} />
      <span className={o.stamp} aria-hidden>
        <span>
          {DRAFT_PHOTOS.date.split(" ").slice(1).join(" ")}, {at}
        </span>
        <MapPin strokeWidth={2.2} />
        <b>{DRAFT_PHOTOS.stamp}</b>
      </span>
    </figure>
  );
}

const AR13 = RULES.find((r) => r.id === "AR-13")!;

function ConfirmCard({ chip, done, on, cue }: { chip: AskChip; done: boolean; on?: (a: AskAction) => void; cue?: ScreenProps["cue"] }) {
  const c = ASK_ANSWERS[chip].confirm!;
  const draft = chip === "draft";
  const ar06 = PREVIEWS["AR-06"];
  const late = RECEIVABLES.filter((r) => r.age > 30);
  return (
    <div className={cx(o.confirm, done && o.confirmDone)} data-box="confirm" style={ringFor(cue, "confirm")}>
      <div className={o.confirmHead}>
        <b>{draft ? `Send this draft to ${STAFF.deepa.name} to approve?` : `${c.title}?`}</b>
        <Chip tone={done ? "green" : "amber"}>{done ? "Done" : "Waits for you"}</Chip>
      </div>
      <div className={o.confirmBody}>
        {draft ? (
          <>
            <span className={o.draftTo}>
              <MessageCircle aria-hidden strokeWidth={2} />
              WhatsApp to {ar06.to}, rule {ar06.rule}, with {ar06.photos} photos from {DRAFT_PHOTOS.date}
            </span>
            <DraftText text={ar06.texts.en ?? ""} />
            <div className={o.photos}>
              {DRAFT_PHOTOS.photos.slice(0, ar06.photos).map((ph, i) => (
                <Photo key={ph.at} v={i} at={ph.at} what={ph.what} />
              ))}
            </div>
          </>
        ) : (
          <>
            <span className={o.draftTo}>
              <MessageCircle aria-hidden strokeWidth={2} />
              {late.length} WhatsApp reminders, one for each bill above, from your {AR13.name.toLowerCase()} template ({AR13.id})
            </span>
            <span className={o.draftTo}>
              <Info aria-hidden strokeWidth={2} />
              The pay link in that template is online payments
              <AddOn />
            </span>
          </>
        )}
      </div>
      <div className={o.confirmFoot}>
        {done ? (
          <>
            <span className={o.confirmNote} style={{ color: TONES.green.ink, fontWeight: 600 }}>
              <CircleCheck aria-hidden strokeWidth={2} />
              {c.done}
            </span>
            <Btn small kind="ghost" onClick={on ? () => on({ type: "undo" }) : undefined}>
              Undo
            </Btn>
          </>
        ) : (
          <>
            <span className={o.confirmNote}>
              <ShieldCheck aria-hidden strokeWidth={2} />
              {draft ? `${FAISAL.name} gets it only after ${STAFF.deepa.name} approves` : "Nothing goes until you confirm. Your Confirm is the approval."}
            </span>
            <Btn small kind="primary" icon={draft ? Send : CircleCheck} onClick={on ? () => on({ type: "confirm" }) : undefined} id="confirmBtn" style={ringFor(cue, "confirmBtn")}>
              Confirm
            </Btn>
          </>
        )}
      </div>
    </div>
  );
}

const ACTION_GO: Record<string, ScreenId> = {
  "Open the delay log": "schedule",
  "Plan Saturday overtime at Kochi": "workforce",
  "Open frame and slabs": "accounts",
};

/**
 * The toast while the viewer opens a link: the screen, then the link's own words as they are written ("Opening
 * Accounts: Frame and slabs"). A button that starts with "Open" drops that word ("Opening Schedule: the delay log"),
 * and a link named like its screen says the screen once.
 */
function openingLine(go: Go): string {
  const name = SCREEN_NAME[go.screen];
  const what = go.ref?.replace(/^Open /, "") ?? "";
  return what && what.toLowerCase() !== name.toLowerCase() ? `Opening ${name}: ${what}` : `Opening ${name}`;
}

export function AskPage({ p = 1, s = ASK_DEFAULT, on, cue }: ScreenProps<AskState, AskAction>) {
  const q = ASK_CHIPS.find((c) => c.id === s.chip)!;
  const ans = ASK_ANSWERS[s.chip];
  const typed = cue?.k?.typed;
  const qText = typed === undefined ? q.q : q.q.slice(0, Math.round(q.q.length * typed));
  const show = cue?.k?.answer ?? 1;
  const done = s.confirmed.includes(s.chip) || (cue?.k?.confirmed ?? 0) >= 1;
  const actions = (ans.actions ?? []).filter((x) => x !== ans.confirm?.title);
  const asks = s.log.filter((e) => e.kind === "ask").length;
  // the question asked before this one stays above it, short, when the answer leaves room (not under the tall draft)
  const prev = [...s.log].reverse().find((e) => e.kind === "ask" && e.chip !== s.chip)?.chip;
  const earlier = prev && s.chip !== "draft" && s.chip !== "collect" ? prev : undefined;
  return (
    <>
      <TopBar
        kicker="Answers from your own records · it acts only after you confirm"
        title={
          <span className={o.askTitle}>
            Ask {PRODUCT}
            <AddOn />
          </span>
        }
        user={ANIL.name}
        newLabel={null}
      />
      <Page className={o.ask}>
        <PageBox />
        <Card className={o.chat} pad={false} id="chat" style={{ ...rise(p, 0), ...ringFor(cue, "chat") }}>
          <div className={o.thread}>
            {earlier && (
              <div className={o.earlier}>
                <span className={o.earlierQ}>{ASK_CHIPS.find((c) => c.id === earlier)!.q}</span>
                <p className={o.earlierA}>
                  <ProductMark size={20} />
                  <span>{ASK_ANSWERS[earlier].lead}</span>
                </p>
              </div>
            )}
            <div className={o.you}>
              <span className={o.youText} data-box="question" style={ringFor(cue, "question")}>
                {qText}
                {typed !== undefined && typed < 1 && <i className={o.caret} aria-hidden />}
              </span>
              <Avatar name={ANIL.name} size={32} />
            </div>
            {show <= 0 && (typed === undefined || typed >= 1) && (
              <div className={o.ai}>
                <ProductMark size={28} />
                <span className={o.thinking} role="img" aria-label={`${PRODUCT} is looking it up`}>
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            )}
            {show > 0 && (
              <div className={o.ai} data-box="answer" style={{ opacity: Math.min(1, show * 1.4), transform: show < 1 ? `translateY(calc(var(--cku) * ${(6 * (1 - show)).toFixed(2)}))` : undefined, ...ringFor(cue, "answer") }}>
                <ProductMark size={28} />
                <div className={o.aiBody}>
                  <p className={o.aiName}>
                    {PRODUCT} <span>· {TODAY.time} · from records your role can see</span>
                  </p>
                  <p className={o.lead}>{ans.lead}</p>
                  {s.chip === "behind" && <BehindTable />}
                  {s.chip === "frame" && <FrameTable />}
                  {s.chip === "collect" && <CollectTable />}
                  {ans.note && <p className={o.ansNote}>{ans.note}</p>}
                  <div className={o.looked} data-box="looked" style={ringFor(cue, "looked")}>
                    <span className={o.lookedLabel}>
                      <Search aria-hidden strokeWidth={2} />
                      What I looked up
                    </span>
                    <span className={o.lookedLinks}>
                      {ans.lookedUp.map((l) =>
                        on ? (
                          <button key={l.label} type="button" className={o.link} onClick={() => on({ type: "go", screen: l.screen, ref: l.label })} title={`Open in ${SCREEN_NAME[l.screen]}`}>
                            {l.label}
                            <ArrowRight aria-hidden strokeWidth={2} />
                          </button>
                        ) : (
                          <span key={l.label} className={o.link}>
                            {l.label}
                            <ArrowRight aria-hidden strokeWidth={2} />
                          </span>
                        ),
                      )}
                    </span>
                  </div>
                  {actions.length > 0 && (
                    <div className={o.acts}>
                      {actions.map((x) => (
                        <Btn key={x} small kind="soft" iconRight={ArrowRight} onClick={on && ACTION_GO[x] ? () => on({ type: "go", screen: ACTION_GO[x], ref: x }) : undefined}>
                          {x}
                        </Btn>
                      ))}
                    </div>
                  )}
                  {ans.confirm && <ConfirmCard chip={s.chip} done={done} on={on} cue={cue} />}
                </div>
              </div>
            )}
          </div>
          <div className={o.chatFoot}>
            <div className={o.input} data-box="input" aria-hidden>
              <span>Ask about projects, money, sites or people, in English or Malayalam</span>
              <i className={o.send}>
                <Send strokeWidth={2} />
              </i>
            </div>
            <p className={o.promise}>
              <ShieldCheck aria-hidden strokeWidth={2} />
              {ASK_FOOTER}
            </p>
          </div>
        </Card>

        <div className={o.side} data-box="side" style={ringFor(cue, "side")}>
          <Card title="Questions to try" sub="Tap one to ask it" id="chips" style={{ ...rise(p, 0.06), ...ringFor(cue, "chips") }}>
            <div className={o.qList} role={on ? "group" : undefined} aria-label={on ? "Questions to try" : undefined}>
              {ASK_CHIPS.map((c) => {
                const chosen = c.id === s.chip;
                const body = (
                  <>
                    <MessagesSquare aria-hidden strokeWidth={1.9} />
                    <span>{c.q}</span>
                  </>
                );
                return on ? (
                  <button key={c.id} type="button" className={cx(o.q, chosen && o.qOn)} aria-pressed={chosen} onClick={() => on({ type: "chip", chip: c.id })} data-box={`q-${c.id}`}>
                    {body}
                  </button>
                ) : (
                  <span key={c.id} className={cx(o.q, chosen && o.qOn)} data-box={`q-${c.id}`}>
                    {body}
                  </span>
                );
              })}
            </div>
          </Card>
          <Card tone="amberTint" title="How it answers" sub={`${ANIL.name} · ${ANIL.role}`} style={rise(p, 0.1)}>
            <ul className={o.ruleList}>
              <li>
                <span className={o.ruleIcon}>
                  <Eye aria-hidden strokeWidth={2} />
                </span>
                Reads only the records your role can see
              </li>
              <li>
                <span className={o.ruleIcon}>
                  <ListChecks aria-hidden strokeWidth={2} />
                </span>
                Shows what it looked up, every time
              </li>
              <li>
                <span className={o.ruleIcon}>
                  <CircleCheck aria-hidden strokeWidth={2} />
                </span>
                Acts only after you press Confirm
              </li>
            </ul>
          </Card>
          <Card title="This session" sub={`${asks} ${asks === 1 ? "question" : "questions"}, ${s.confirmed.length} confirmed · all in the AI log`} style={{ flex: 1, ...rise(p, 0.14) }}>
            <ul className={o.logList}>
              {s.log.slice(-2).map((x, i) => (
                <li key={`${x.kind}-${x.chip}-${i}`}>
                  <span className={cx(o.logDot, x.kind === "ok" && o.logOk)} aria-hidden>
                    {x.kind === "ok" ? <CircleCheck strokeWidth={2} /> : <MessagesSquare strokeWidth={2} />}
                  </span>
                  <span className={o.logText}>
                    <b>{x.kind === "ok" ? ASK_ANSWERS[x.chip].confirm!.done : ASK_CHIPS.find((c) => c.id === x.chip)!.q}</b>
                    <span>
                      {x.kind === "ok" ? "You confirmed" : "You asked"} · {TODAY.time}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <Toast show={!!s.go}>
          <ArrowRight aria-hidden strokeWidth={2} />
          {s.go ? openingLine(s.go) : ""}
        </Toast>
      </Page>
    </>
  );
}
