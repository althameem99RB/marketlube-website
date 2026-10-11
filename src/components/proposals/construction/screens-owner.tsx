/**
 * Lintora's owner screens (docs/research/construction-2026-10-11/screens.md §3.1 and §3.15): Today (screen 1, the
 * owner's laptop) and Ask Lintora (screen 15, the AI assistant add-on). Each exports its page, its state, its
 * actions, its default, its reducer and the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the
 * page body is the kit's BODY, x 224 to 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. `go` in a state is a request to the viewer to open another
 * screen (a project card opens the schedule; a "What I looked up" link opens its report); the screen only shows a
 * toast for it, so it reads the same without a viewer.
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
  Sparkles,
  Truck,
  UserRound,
  X,
} from "lucide-react";
import {
  AGEING,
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
  DUBAI,
  DUBAI_WORKFORCE,
  FOLLOW,
  FOLLOW_LABEL,
  FOLLOW_UPS,
  FRAME_OVERRUN,
  LABOUR_TODAY,
  OWED,
  PAYABLES_WEEK,
  PORTAL,
  PREVIEWS,
  PRODUCT,
  PROJECTS,
  PROJECT_ORDER,
  RECEIVABLES,
  RULES,
  RECEIVED_OCT,
  SITE_REPORT,
  STAFF,
  STARTING_SOON,
  TODAY,
  TODAY_TILES,
  VILLA,
  VILLA_PACKAGES,
  type Approval,
  type AskChip,
  type FollowTab,
  type FollowUp,
  type Health,
  type ProjectId,
  type ScreenId,
} from "./data";
import { Avatar, CameraFeed, ProjectThumb } from "./art";
import { countUp, easeOutCubic, inr, inrShort, span, western } from "./format";
import {
  Btn,
  Card,
  Chip,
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
/** Enter or Space presses an element that acts as a button */
const press = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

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

/** What approving says: a change order goes on to the client (it feeds the client portal, screen 16) */
const approvedText = (id: string) => (id === "CO-03" ? `Sent to ${FAISAL.name} for approval` : `${id} approved`);

export function todayReduce(s: TodayState, a: TodayAction): TodayState {
  switch (a.type) {
    case "company":
      return a.company === s.company ? s : { ...s, company: a.company, toast: null, go: null };
    case "filter":
      return { ...s, filter: s.filter === a.tab ? null : a.tab };
    case "done":
      return { ...s, done: s.done.includes(a.id) ? s.done.filter((x) => x !== a.id) : [...s.done, a.id], toast: null };
    case "act":
      return s.acted.includes(a.id) ? s : { ...s, acted: [...s.acted, a.id] };
    case "sheet":
      // opening a sheet clears the toast; closing it shows the approval's toast, if any
      return { ...s, sheet: a.id, toast: a.id ? null : s.toast, go: null };
    case "approve":
      return s.approved.includes(a.id) ? s : { ...s, approved: [...s.approved, a.id], toast: approvedText(a.id) };
    case "open":
      return { ...s, sheet: null, go: { screen: "schedule", ref: a.project }, toast: `Opening the schedule for ${a.project}` };
    case "go":
      return { ...s, sheet: null, go: { screen: a.screen, ref: a.ref }, toast: `Opening ${SCREEN_NAME[a.screen]}` };
    case "settle":
      return s.go ? { ...s, go: null, toast: null } : s;
  }
}

/** Camera targets on the 1280 x 760 canvas (checked against the DOM on /dev/cx-owner) */
export const TODAY_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  switch: { x: 573, y: 27, w: 245, h: 34 },
  head: { x: 224, y: 84, w: 1040, h: 22 },
  projects: { x: 224, y: 116, w: 1040, h: 172 },
  "p-P-101": { x: 224, y: 116, w: 251, h: 172 },
  "p-P-102": { x: 487, y: 116, w: 251, h: 172 },
  "p-P-103": { x: 750, y: 116, w: 251, h: 172 },
  "p-P-104": { x: 1013, y: 116, w: 251, h: 172 },
  /** company India: the 4th card; company Dubai: P-104 is the 1st card, then these */
  soon: { x: 1013, y: 116, w: 251, h: 172 },
  wps: { x: 487, y: 116, w: 514, h: 172 },
  crew: { x: 1013, y: 116, w: 251, h: 172 },
  money: { x: 224, y: 300, w: 1040, h: 82 },
  received: { x: 224, y: 300, w: 214, h: 82 },
  receive: { x: 450, y: 300, w: 240, h: 82 },
  pay: { x: 702, y: 300, w: 206, h: 82 },
  cash: { x: 920, y: 300, w: 344, h: 82 },
  followUps: { x: 224, y: 394, w: 376, h: 354 },
  "f-f1": { x: 242, y: 486, w: 340, h: 40 },
  "f-f2": { x: 242, y: 526, w: 340, h: 40 },
  approvals: { x: 612, y: 394, w: 316, h: 354 },
  "ap-CO-03": { x: 630, y: 532, w: 280, h: 38 },
  alerts: { x: 940, y: 394, w: 324, h: 354 },
  "al-pour": { x: 958, y: 456, w: 288, h: 44 },
  /** with `sheet` set */
  sheet: { x: 844, y: 84, w: 420, h: 664 },
  approveBtn: { x: 1006, y: 694, w: 236, h: 36 },
};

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
  const live = !!on;
  const open = on ? () => on({ type: "open", project: id }) : undefined;
  return (
    <article
      className={cx(kitStyles.card, o.proj, live && o.projLive, s.go?.ref === id && o.projOn)}
      data-box={`p-${id}`}
      role={live ? "button" : undefined}
      tabIndex={live ? 0 : undefined}
      aria-label={live ? `${id} ${pr.name}: open the schedule` : undefined}
      onClick={open}
      onKeyDown={open ? press(open) : undefined}
      style={{ ...rise(p, 0.03 * i), ...ringFor(cue, `p-${id}`) }}
    >
      <div className={o.projTop}>
        <ProjectThumb kind={pr.kind} w={36} h={36} radius={9} />
        <div className={o.projName}>
          <span className={o.projCode}>
            {id} · {pr.place}
          </span>
          <b className={o.projTitle}>{pr.name.split(", ")[0]}</b>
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
            {pr.collect.label.slice(0, pr.collect.label.indexOf(" "))}
          </span>
          <span className={o.factValue}>{pr.collect.label.slice(pr.collect.label.indexOf(" ") + 1)}</span>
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
              Advance {inr(x.advance)} {x.advanceNote.startsWith("Received") ? "received" : x.advanceNote.toLowerCase()}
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
        <span className={o.miniTitle} style={{ display: "inline-flex", alignItems: "center", gap: "calc(var(--cku) * 10)" }}>
          {w.month} salary file (WPS)
          <Chip tone="amber">Due {w.due}</Chip>
          <span className={o.addTag} title="The UAE payroll pack is an add-on">
            Add-on
          </span>
        </span>
        <Btn kind="primary" small icon={FileText} onClick={on ? () => on({ type: "go", screen: "workforce", ref: "wps" }) : undefined}>
          Open the file
        </Btn>
      </div>
      <div>
        <div>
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
        </div>
      </div>
      <p className={o.rule}>
        <Info aria-hidden strokeWidth={2} />
        {DUBAI_WORKFORCE.rule}
      </p>
    </Card>
  );
}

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
      <p className={o.factLabel} style={{ marginBottom: "calc(var(--cku) * 4)" }}>
        Visas ending in the next 60 days
      </p>
      <ul className={o.visaList}>
        {DUBAI_WORKFORCE.visas.map((v) => (
          <li key={v.who}>
            <span>
              <Avatar name={v.who} size={20} />
              {v.who}
            </span>
            <b>{v.ends}</b>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** The 8-week cash line: today, then each week's closing balance; the lowest week is marked */
function CashLine({ p, w = 150, h = 66 }: { p: number; w?: number; h?: number }) {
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
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: `calc(var(--cku) * ${w})`, height: `calc(var(--cku) * ${h})`, display: "block" }} role="img" aria-label={`Cash and bank for the next 8 weeks, lowest ${inr(CASH_LOW.closing)} in week ${CASH_LOW.week} (sample)`}>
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
      <text x={X(0)} y={h - 4} fontSize="11" fill="#5B6270">
        Now
      </text>
      <text x={low[0]} y={h - 4} fontSize="11" fill={TONES.amber.ink} fontWeight="600" textAnchor="middle">
        Wk {CASH_LOW.week}
      </text>
      <text x={w - padX} y={h - 4} fontSize="11" fill="#5B6270" textAnchor="end">
        Wk {CASH_WEEKS.length}
      </text>
    </svg>
  );
}

function Tile({ id, label, tag, children, className, p, at, cue }: { id: string; label: string; tag: string; children: ReactNode; className?: string; p: number; at: number; cue?: ScreenProps["cue"] }) {
  return (
    <section className={cx(kitStyles.card, o.tile, className)} data-box={id} style={{ ...rise(p, at), ...ringFor(cue, id) }}>
      <div className={o.tileTop}>
        <span className={o.tileLabel}>{label}</span>
        <span className={o.tag}>{tag}</span>
      </div>
      {children}
    </section>
  );
}

const AGE_COLOR = [TONES.blue.solid, TONES.amber.solid, TONES.orange.solid, TONES.red.solid];

function MoneyRow({ company, p, cue }: { company: Company; p: number; cue?: ScreenProps["cue"] }) {
  if (company === "dubai") {
    const tag = "Dubai";
    return (
      <div className={o.moneyRow} data-box="money" style={ringFor(cue, "money")}>
        <Tile id="received" label="Contract" tag={tag} p={p} at={0.12} cue={cue}>
          <Fig n={DUBAI.contract} cur="AED" p={p} />
          <span className={o.tileSub}>Plus VAT {Math.round(DUBAI.vatRate * 100)}%, lump sum</span>
        </Tile>
        <Tile id="receive" label="Value of work done" tag={tag} p={p} at={0.15} cue={cue}>
          <Fig n={DUBAI.valueDone} cur="AED" p={p} />
          <span className={o.tileSub}>
            <Progress value={DUBAI.done / 100} h={6} color={TONES.green.solid} style={{ width: "calc(var(--cku) * 64)" }} />
            <b>{DUBAI.done}% done</b> · {PROJECTS["P-104"].schedule.label}
          </span>
        </Tile>
        <Tile id="pay" label="To collect" tag={tag} p={p} at={0.18} cue={cue}>
          <Fig n={DUBAI.ipc01.total} cur="AED" p={p} />
          <span className={o.tileSub}>
            {DUBAI.ipc01.id}, due {DUBAI.ipc01.due}
          </span>
        </Tile>
        <Tile id="cash" label="Cost to date" tag={tag} p={p} at={0.21} cue={cue} className={o.cashTile}>
          <div className={o.cashLeft} style={{ gridRow: "2" }}>
            <Fig n={DUBAI.cost} cur="AED" p={p} />
            <span className={o.tileSub}>
              {DUBAI.usedPct}% of AED {aed(DUBAI.budget)}
            </span>
          </div>
          <div className={o.vs} style={{ gridRow: "1 / span 2", gridColumn: "2" }}>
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
  const tag = "India";
  const ageTotal = AGEING.reduce((a, b) => a + b.amount, 0);
  return (
    <div className={o.moneyRow} data-box="money" style={ringFor(cue, "money")}>
      <Tile id="received" label="Received in October" tag={tag} p={p} at={0.12} cue={cue}>
        <Fig n={TODAY_TILES.receivedOct} cur="INR" p={p} />
        <span className={o.tileSub}>{RECEIVED_OCT.rows.length} payments so far</span>
      </Tile>
      <Tile id="receive" label={`Still to receive, ${TODAY_TILES.toReceiveBills} bills`} tag={tag} p={p} at={0.15} cue={cue}>
        <Fig n={TODAY_TILES.toReceive} cur="INR" p={p} />
        <span className={o.tileSub}>
          <span className={o.ageBar} role="img" aria-label="Money owed by age, from new to over 90 days">
            {AGEING.map((a, i) => (
              <i key={a.band} style={{ flex: a.amount / ageTotal, background: AGE_COLOR[i] }} />
            ))}
          </span>
          <span>
            <b className={o.bad}>{inr(TODAY_TILES.pastThirty)}</b> past 30 days
          </span>
        </span>
      </Tile>
      <Tile id="pay" label="To pay this week" tag={tag} p={p} at={0.18} cue={cue}>
        <Fig n={TODAY_TILES.payThisWeek} cur="INR" p={p} />
        <span className={o.tileSub}>
          {PAYABLES_WEEK.rows.length} payments by {PAYABLES_WEEK.to}
        </span>
      </Tile>
      <Tile id="cash" label="Cash and bank today" tag={tag} p={p} at={0.21} cue={cue} className={o.cashTile}>
        <div className={o.cashLeft} style={{ gridRow: "2" }}>
          <Fig n={TODAY_TILES.cash} cur="INR" p={p} />
          <span className={o.tileSub}>
            Low in week {CASH_LOW.week}: <b style={{ color: TONES.amber.ink }}>{inrShort(TODAY_TILES.cashLow, 2)}</b>
          </span>
        </div>
        <div style={{ gridRow: "1 / span 2", gridColumn: "2", alignSelf: "end" }}>
          <CashLine p={p} w={132} h={60} />
        </div>
      </Tile>
    </div>
  );
}

const PERSON = /^[A-Z][a-z]+ [A-Z]\.$/;
const FOLLOW_ICON: Record<FollowTab, typeof Truck> = { leads: UserRound, clients: FileText, suppliers: Truck, site: ClipboardList };
const ACTED_TEXT: Record<FollowUp["action"], string> = { Call: `Called ${TODAY.time}`, WhatsApp: "Chat opened", Done: "Done" };

function FollowRow({ f, s, on }: { f: FollowUp; s: TodayState; on?: (a: TodayAction) => void }) {
  const isDone = s.done.includes(f.id);
  const acted = s.acted.includes(f.id);
  const I = FOLLOW_ICON[f.tab];
  const A = f.action === "WhatsApp" ? MessageCircle : Phone;
  const actLabel = `${f.action === "WhatsApp" ? "WhatsApp" : "Call"} ${f.who}`;
  return (
    <li className={cx(o.fRow, isDone && o.fDone)} data-box={`f-${f.id}`}>
      {PERSON.test(f.who) ? (
        <Avatar name={f.who} size={30} />
      ) : (
        <span className={cx(o.alIcon, toneClass("slate"))} aria-hidden>
          <I strokeWidth={1.9} />
        </span>
      )}
      <span className={o.fText}>
        <span className={o.fLine}>
          <span className={o.fWho}>{f.who}</span>
          <Chip tone={isDone ? "green" : acted ? "blue" : f.tone}>{isDone ? "Done" : acted ? ACTED_TEXT[f.action] : f.status}</Chip>
        </span>
        <span className={o.fWhat}>{f.what}</span>
      </span>
      <span className={o.fActs}>
        {on && !isDone ? (
          <button type="button" className={cx(o.act, acted && o.actOn)} aria-label={actLabel} title={actLabel} onClick={() => on({ type: "act", id: f.id })}>
            <A aria-hidden strokeWidth={1.9} />
          </button>
        ) : (
          <span className={cx(o.act, acted && o.actOn)} aria-hidden>
            <A strokeWidth={1.9} />
          </span>
        )}
        {on ? (
          <button type="button" className={cx(o.tick, isDone && o.tickOn)} aria-pressed={isDone} aria-label={`Mark ${f.who} done`} title="Done" onClick={() => on({ type: "done", id: f.id })}>
            <ShieldCheckTick />
          </button>
        ) : (
          <span className={cx(o.tick, isDone && o.tickOn)} aria-hidden>
            <ShieldCheckTick />
          </span>
        )}
      </span>
    </li>
  );
}

/** The Done tick's check mark */
function ShieldCheckTick() {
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
      title="Today's follow-ups"
      sub={`${FOLLOW.total} today · ${done} done · ${left} left`}
      action={more > 0 ? <Chip tone="slate" line dot={false}>{`${more} more in the full list`}</Chip> : undefined}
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
        <p className={o.more}>
          And {FOLLOW.doneBy[s.filter]} done earlier today
        </p>
      )}
    </Card>
  );
}

function approvalAmount(a: Approval): string {
  if (a.amount === undefined) return a.note;
  if (a.days) return `+${inr(a.amount)}, +${a.days} days`;
  return `${inr(a.amount)}${a.plusGst ? " + GST" : ""}`;
}

function ApprovalsCard({ s, on, p, cue }: { s: TodayState; on?: (a: TodayAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const waiting = APPROVALS.length - s.approved.length;
  return (
    <Card
      className={o.list}
      title="Approvals"
      sub={waiting ? `${waiting} waiting for you` : "Nothing waiting for you"}
      action={<Chip tone={waiting ? "amber" : "green"}>{waiting ? `${waiting} to do` : "All done"}</Chip>}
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
                  <span>
                    {a.id} · {a.by}
                  </span>
                  {ok ? (
                    <Chip tone="green" style={{ height: "calc(var(--cku) * 18)" }}>
                      {a.id === "CO-03" ? `Sent to ${FAISAL.name}` : "Approved"}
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

function AlertsCard({ on, p, cue }: { on?: (a: TodayAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const red = ALERTS.filter((a) => a.tone === "red").length;
  return (
    <Card className={o.list} title="Alerts" sub="Both companies, as of now" action={<Chip tone="red">{red} urgent</Chip>} id="alerts" style={{ ...rise(p, 0.3), ...ringFor(cue, "alerts") }}>
      <ul className={o.rows}>
        {ALERTS.map((a) => {
          const I = navOf(SCREEN_NAV[a.screen]).icon;
          const inner = (
            <>
              <span className={cx(o.alIcon, toneClass(a.tone))} aria-hidden>
                <I strokeWidth={1.9} />
              </span>
              <span className={o.aBody}>
                <span className={o.aTitle}>{a.title}</span>
                <span className={o.aMeta}>
                  <span>
                    {a.where} · {SCREEN_NAME[a.screen]}
                  </span>
                </span>
              </span>
              <ChevronRight className={o.chev} aria-hidden strokeWidth={2} />
            </>
          );
          return (
            <li key={a.id} data-box={`al-${a.id}`} title={a.text} style={ringFor(cue, `al-${a.id}`)}>
              {on ? (
                <button type="button" className={cx(o.aRow, o.alRow)} onClick={() => on({ type: "go", screen: a.screen, ref: a.id })} aria-label={`${a.title}. ${a.text}`}>
                  {inner}
                </button>
              ) : (
                <div className={cx(o.aRow, o.alRow)}>{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function ApprovalSheet({ a, s, on, cue }: { a: Approval; s: TodayState; on?: (x: TodayAction) => void; cue?: ScreenProps["cue"] }) {
  const ok = s.approved.includes(a.id);
  const co = CHANGE_ORDERS.find((c) => c.id === a.id);
  const close = on ? () => on({ type: "sheet", id: null }) : undefined;
  return (
    <>
      <div className={o.scrim} onClick={close} aria-hidden />
      <aside className={o.sheet} data-box="sheet" role={on ? "dialog" : undefined} aria-label={on ? `${a.kind} ${a.id}` : undefined} style={ringFor(cue, "sheet")}>
        <div className={o.sheetHead}>
          <div style={{ minWidth: 0 }}>
            <p className={o.sheetKicker}>
              <Chip tone={ok ? "green" : "amber"}>{ok ? (co ? "Sent to the client" : "Approved") : "Waiting for you"}</Chip>
              {a.kind} · {a.id}
            </p>
            <h3 className={o.sheetTitle}>{a.title}</h3>
            <p className={o.sheetSub}>Asked by {a.by}</p>
          </div>
          <IconBtn icon={X} label="Close" kind="ghost" onClick={close} />
        </div>
        {ok ? (
          <div className={o.okPanel}>
            <span className={o.okIcon}>
              <CircleCheck aria-hidden strokeWidth={2} />
            </span>
            <b>{approvedText(a.id)}</b>
            <span>{co ? `It waits in his portal under Approvals. He approves it with a one-time code, and you see his answer here.` : `${a.by} is told. It shows in ${SCREEN_NAME[a.screen]} now.`}</span>
          </div>
        ) : co ? (
          <div className={o.sheetBody}>
            <div className={o.bigPair}>
              <div className={o.big}>
                <span>Price to the client</span>
                <b>+{inr(co.amount)}</b>
              </div>
              <div className={o.big}>
                <span>Time</span>
                <b>+{co.days} days</b>
              </div>
            </div>
            <dl className={o.dl}>
              <div>
                <dt>Project</dt>
                <dd>
                  {PROJECTS["P-101"].id} · {PROJECTS["P-101"].name}
                </dd>
              </div>
              <div>
                <dt>Contract now</dt>
                <dd>{inr(VILLA.contract)}</dd>
              </div>
              <div>
                <dt>After {co.id}</dt>
                <dd>
                  <ArrowRight aria-hidden strokeWidth={2} />
                  {inr(VILLA.contractIfCo03)}
                </dd>
              </div>
              <div>
                <dt>Billed with</dt>
                <dd>{co.billedWith} stage</dd>
              </div>
              <div>
                <dt>Earlier changes</dt>
                <dd>
                  {CHANGE_ORDERS.filter((c) => c.status === "Approved")
                    .map((c) => c.id)
                    .join(" and ")}{" "}
                  <span className={kitStyles.muted} style={{ fontWeight: 400 }}>
                    approved
                  </span>
                </dd>
              </div>
            </dl>
            <div>
              <p className={o.stepsTitle}>What happens next</p>
              <ol className={o.steps}>
                <li>
                  <i>1</i>
                  <span>
                    <b>You approve</b>
                    It goes to {FAISAL.name} in his portal, with the drawing and a photo
                  </span>
                </li>
                <li>
                  <i>2</i>
                  <span>
                    <b>{FAISAL.name} approves with a one-time code</b>
                    Nothing is billed until he does
                  </span>
                </li>
                <li>
                  <i>3</i>
                  <span>
                    <b>The contract becomes {inr(VILLA.contractIfCo03)}</b>
                    The schedule gets {co.days} more days
                  </span>
                </li>
              </ol>
            </div>
          </div>
        ) : (
          <div className={o.sheetBody}>
            <div className={o.bigPair}>
              <div className={o.big}>
                <span>{a.amount === undefined ? a.kind : "Amount"}</span>
                <b>{a.amount === undefined ? a.note : inr(a.amount)}</b>
              </div>
              <div className={o.big}>
                <span>Asked by</span>
                <b style={{ fontSize: "calc(var(--cku) * 17)" }}>{a.by}</b>
              </div>
            </div>
            <dl className={o.dl}>
              <div>
                <dt>Type</dt>
                <dd>{a.kind}</dd>
              </div>
              <div>
                <dt>Note</dt>
                <dd>{a.note}</dd>
              </div>
              {a.plusGst && (
                <div>
                  <dt>Tax</dt>
                  <dd>Plus GST</dd>
                </div>
              )}
              <div>
                <dt>Opens in</dt>
                <dd>{SCREEN_NAME[a.screen]}</dd>
              </div>
            </dl>
            <p className={o.note}>
              <Info aria-hidden strokeWidth={2} />
              <span>
                After you approve, {a.by} is told and it moves on in {SCREEN_NAME[a.screen]}.
              </span>
            </p>
          </div>
        )}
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

export function TodayPage({ p = 1, s = TODAY_DEFAULT, on, cue }: ScreenProps<TodayState, TodayAction>) {
  const c = s.company;
  const sheet = s.sheet ? APPROVALS.find((a) => a.id === s.sheet) : undefined;
  const india = PROJECT_ORDER.filter((id) => PROJECTS[id].company === "india");
  const dubai = PROJECT_ORDER.filter((id) => PROJECTS[id].company === "dubai");
  const shown = c === "group" ? PROJECT_ORDER : c === "india" ? india : dubai;
  const kicker = `${TODAY.short} ${YEAR} · ${TODAY.time} Kozhikode · ${TODAY.dubaiTime} Dubai`;
  const sw = (
    <Segmented
      label="Company"
      id="switch"
      value={c}
      items={COMPANIES.map((x) => ({
        id: x.id as Company,
        // the second company (the Dubai LLC) is an add-on: its chip says so
        label:
          x.id === "dubai" ? (
            <>
              {x.label}
              <span className={cx(o.addTag, o.addTagSeg)}>Add-on</span>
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
        <div className={o.secHead} data-box="head" style={ringFor(cue, "head")}>
          <div className={o.secLeft}>
            <span className={o.secTitle}>Projects</span>
            <span className={o.num}>{shown.length}</span>
            <span className={o.secNote}>
              <HardHat aria-hidden strokeWidth={1.9} />
              {c === "group" && (
                <>
                  <b>{LABOUR_TODAY.group}</b> on site now: {LABOUR_TODAY.indiaTotal} in India, {LABOUR_TODAY.dubai} in Dubai
                </>
              )}
              {c === "india" && (
                <>
                  <b>{LABOUR_TODAY.indiaTotal}</b> on site now: {LABOUR_TODAY.india.map((x) => `${x.project} ${x.n}`).join(" · ")}
                </>
              )}
              {c === "dubai" && (
                <>
                  <b>{DUBAI_WORKFORCE.onSite}</b> of {DUBAI_WORKFORCE.roster} workers on site now
                </>
              )}
            </span>
          </div>
          <div className={o.secRight}>
            {c === "group" ? (
              <>
                <span>Starting soon</span>
                {STARTING_SOON.map((x) => (
                  <span key={x.id} className={o.soon}>
                    <b>{x.id}</b> {x.name} · {x.start}
                  </span>
                ))}
              </>
            ) : (
              <>
                {c === "dubai" && <span>Second company</span>}
                <span className={o.soon}>
                  <MapPin aria-hidden strokeWidth={1.9} style={{ width: "calc(var(--cku) * 13)", height: "calc(var(--cku) * 13)" }} />
                  {c === "india" ? COMPANY.label : COMPANY_UAE.label}
                  {c === "dubai" && <span className={o.addTag}>Add-on</span>}
                </span>
              </>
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

        <MoneyRow company={c} p={p} cue={cue} />

        <div className={o.listRow}>
          <FollowCard s={s} on={on} p={p} cue={cue} />
          <ApprovalsCard s={s} on={on} p={p} cue={cue} />
          <AlertsCard on={on} p={p} cue={cue} />
        </div>

        {sheet && <ApprovalSheet a={sheet} s={s} on={on} cue={cue} />}
        <Toast show={!!s.toast && !sheet}>
          <CircleCheck aria-hidden strokeWidth={2} />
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
      return { ...s, confirmed: s.confirmed.filter((c) => c !== s.chip), log: s.log.filter((e) => !(e.kind === "ok" && e.chip === s.chip)) };
    case "go":
      return { ...s, go: { screen: a.screen, ref: a.ref } };
    case "settle":
      return s.go ? { ...s, go: null } : s;
  }
}

/** Camera targets on the 1280 x 760 canvas (the default answer, the draft; checked against the DOM on /dev/cx-owner) */
export const ASK_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  chat: { x: 224, y: 84, w: 680, h: 664 },
  question: { x: 578, y: 104, w: 262, h: 38 },
  answer: { x: 248, y: 156, w: 632, h: 425 },
  looked: { x: 288, y: 235, w: 592, h: 24 },
  confirm: { x: 288, y: 269, w: 592, h: 312 },
  confirmBtn: { x: 779, y: 543, w: 87, h: 28 },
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
      <div className={cx(o.ansRow, o.ansHead)}>
        <span>Project</span>
        <span>Schedule</span>
        <span>Why</span>
      </div>
      {ASK_ANSWERS.behind.rows!.map((r) => {
        const [state, why] = r.value.split(": ");
        return (
          <div key={r.label} className={o.ansRow}>
            <span className={o.ansMain}>{r.label}</span>
            <span>
              <Chip tone={r.tone ?? "slate"}>{state}</Chip>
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
          <div key={r.id} className={cx(o.ansRow, o.ansRow2)}>
            <span>
              <span className={o.ansMain} style={{ display: "inline-flex", alignItems: "center", gap: "calc(var(--cku) * 8)" }}>
                <i className={o.light} style={{ background: SPLIT[i], borderRadius: "calc(var(--cku) * 2)" }} aria-hidden />
                {r.label}
              </span>
              <span className={o.ansSub} style={{ paddingLeft: "calc(var(--cku) * 15)" }}>
                {r.detail}
              </span>
            </span>
            <span className={o.ansAmt}>{inr(r.amount)}</span>
          </div>
        ))}
        <div className={cx(o.ansRow, o.ansRow2, o.ansTotal)}>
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
        <div key={r.project} className={cx(o.ansRow, o.ansRow2)}>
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

function Photo({ seed, n }: { seed: number; n: number }) {
  // the camera art zoomed in past its own overlays, then our stamp: who, when, GPS (rule 8)
  return (
    <div className={o.photo} style={{ height: "calc(var(--cku) * 64)" }}>
      <div style={{ position: "absolute", left: "-30%", top: "-38%", width: "160%" }}>
        <CameraFeed name="" seed={seed} progress={0.78} live={false} sample={false} label={`Sample photo ${n} of 3, an illustration of the plastered ground floor`} />
      </div>
      <span
        style={{
          position: "absolute",
          left: "calc(var(--cku) * 6)",
          bottom: "calc(var(--cku) * 6)",
          display: "inline-flex",
          alignItems: "center",
          gap: "calc(var(--cku) * 4)",
          height: "calc(var(--cku) * 18)",
          padding: "0 calc(var(--cku) * 6)",
          borderRadius: "calc(var(--cku) * 5)",
          background: "rgb(14 23 38 / 0.82)",
          color: "#FFFFFF",
          fontSize: "calc(var(--cku) * 11)",
          fontWeight: 500,
          whiteSpace: "nowrap",
        }}
      >
        <MapPin aria-hidden strokeWidth={2} style={{ width: "calc(var(--cku) * 11)", height: "calc(var(--cku) * 11)" }} />
        {SITE_REPORT.photos.stamp} · {PORTAL.timeline[0].date}
      </span>
    </div>
  );
}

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
              WhatsApp to {ar06.to}, rule {ar06.rule}, with {ar06.photos} photos
            </span>
            <DraftText text={ar06.texts.en ?? ""} />
            <div className={o.photos}>
              {[0, 1, 2].map((i) => (
                <Photo key={i} seed={i} n={i + 1} />
              ))}
            </div>
          </>
        ) : (
          <span className={o.draftTo}>
            <MessageCircle aria-hidden strokeWidth={2} />
            {late.length} WhatsApp reminders, one for each bill above, from your {AR13.name.toLowerCase()} template ({AR13.id})
          </span>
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
              {draft ? `${FAISAL.name} gets it only after ${STAFF.deepa.name} approves` : "Nothing goes until you confirm"}
            </span>
            <span className={o.btns}>
              {draft && (
                <Btn small kind="ghost">
                  Edit
                </Btn>
              )}
              <Btn small kind="primary" icon={draft ? Send : CircleCheck} onClick={on ? () => on({ type: "confirm" }) : undefined} id="confirmBtn" style={ringFor(cue, "confirmBtn")}>
                Confirm
              </Btn>
            </span>
          </>
        )}
      </div>
    </div>
  );
}

const AR13 = RULES.find((r) => r.id === "AR-13")!;

const ACTION_GO: Record<string, ScreenId> = {
  "Open the delay log": "schedule",
  "Plan Saturday overtime at Kochi": "workforce",
  "Open frame and slabs": "accounts",
};

export function AskPage({ p = 1, s = ASK_DEFAULT, on, cue }: ScreenProps<AskState, AskAction>) {
  const q = ASK_CHIPS.find((c) => c.id === s.chip)!;
  const ans = ASK_ANSWERS[s.chip];
  const typed = cue?.k?.typed;
  const qText = typed === undefined ? q.q : q.q.slice(0, Math.round(q.q.length * typed));
  const show = cue?.k?.answer ?? 1;
  const done = s.confirmed.includes(s.chip) || (cue?.k?.confirmed ?? 0) >= 1;
  const actions = (ans.actions ?? []).filter((x) => x !== ans.confirm?.title);
  const asks = s.log.filter((e) => e.kind === "ask").length;
  return (
    <>
      <TopBar
        kicker="Answers from your own records · it acts only after you confirm"
        title={
          <>
            Ask {PRODUCT}
            <span className={o.addOn}>
              <Sparkles aria-hidden strokeWidth={2} />
              Add-on
            </span>
          </>
        }
        user={ANIL.name}
        newLabel={null}
      />
      <Page className={o.ask}>
        <Card className={o.chat} pad={false} id="chat" style={{ ...rise(p, 0), ...ringFor(cue, "chat") }}>
          <div className={o.thread}>
            <div className={o.you}>
              <span className={o.youText} data-box="question" style={ringFor(cue, "question")}>
                {qText}
                {typed !== undefined && typed < 1 && <i className={o.caret} aria-hidden />}
              </span>
              <Avatar name={ANIL.name} size={30} />
            </div>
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
            <Toast show={!!s.go}>
              <ArrowRight aria-hidden strokeWidth={2} />
              {s.go ? `Opening ${SCREEN_NAME[s.go.screen]}${s.go.ref ? `: ${s.go.ref.toLowerCase()}` : ""}` : ""}
            </Toast>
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
          <Card tone="amberTint" title="How it answers" sub={`${ANIL.name} · ${ANIL.role} · both companies`} style={rise(p, 0.1)}>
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
          <Card
            title="This session"
            sub={`${asks} ${asks === 1 ? "question" : "questions"}, ${s.confirmed.length} confirmed · all in the AI log`}
            style={{ flex: 1, ...rise(p, 0.14) }}
          >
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
      </Page>
    </>
  );
}
