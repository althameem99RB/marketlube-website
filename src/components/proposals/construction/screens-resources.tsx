/**
 * Lintora's resource screens (docs/research/construction-2026-10-11/screens.md §3.10 and §3.11): Equipment and fleet
 * (screen 10, the fleet manager's laptop) and Workforce, attendance and payroll (screen 11, HR's laptop with a
 * worker's phone drawn inside the page). Each exports its page, its state, its actions, its default, its reducer and
 * the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the page body is the kit's BODY, x 224 to
 * 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. Add-ons are tagged where they show: the Dubai company, the
 * Gulf payroll pack (the WPS file) and the wage slip in Bengali, Assamese, Odia or Tamil.
 */
import type { KeyboardEvent, ReactNode } from "react";
import {
  ArrowRight,
  ArrowRightLeft,
  BadgeCheck,
  CalendarClock,
  Camera,
  CircleCheck,
  Clock,
  FileCheck2,
  FileText,
  Fuel,
  Hammer,
  IdCard,
  Info,
  Lock,
  MapPin,
  MoveVertical,
  Receipt,
  Sparkles,
  Sun,
  Undo2,
  UserPlus,
  Vibrate,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  ATTENDANCE,
  BACKHOE,
  DUBAI,
  DUBAI_WORKFORCE,
  EQUIPMENT,
  FUEL_LOG,
  GENERATOR_SERVICE,
  GUEST_WORKERS,
  HIRE_BILLS,
  LANGUAGES_INDIA,
  MOVE_TO_SITE,
  PROJECTS,
  PUMP_BOOKING,
  RAKESH_SLIP,
  ROSTER,
  RULES,
  SLIPS_SENT,
  SLIP_LABELS,
  SLIP_LANGS,
  STAFF,
  STAFF_PAYROLL,
  STARTING_SOON,
  TODAY,
  VEHICLE_PAPERS,
  WAGE_SHEET,
  WORKERS,
  sum,
  type Lang,
  type Machine,
  type MachineStatus,
  type ProjectId,
  type SiteAttendance,
} from "./data";
import { Avatar, EquipmentGlyph } from "./art";
import { countUp, easeOutCubic, indian, inr, span, western } from "./format";
import { Btn, Card, Chip, IconBtn, Page, Progress, Segmented, TONES, Toast, TopBar, cueK, cx, kitStyles, ringFor, ringOf, rise, toneClass, u, type Box, type ScreenProps, type Tone } from "./kit";
import { SampleQr } from "./qr";
import r from "./resources.module.css";

/* ———————————————— shared ———————————————— */

const YEAR = TODAY.iso.slice(0, 4);
const isProject = (id: string): id is ProjectId => Object.prototype.hasOwnProperty.call(PROJECTS, id);
const P105 = STARTING_SOON[0];
const rule = (id: string) => RULES.find((x) => x.id === id);
/** Enter or Space presses an element that acts as a button */
const press = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};
/** The small amber "Add-on" tag */
function AddOn({ children = "Add-on" }: { children?: ReactNode }) {
  return (
    <span className={r.addOn}>
      <Sparkles aria-hidden strokeWidth={2} />
      {children}
    </span>
  );
}
const hrs = (n: number) => `${n.toFixed(1)} h`;

/* ═══════════════════════════════ 10. Equipment and fleet ═══════════════════════════════ */

export type EquipmentFilter = "all" | "owned" | "hired";
export type EquipmentState = {
  /** the Owned, Hired, All chips */
  filter: EquipmentFilter;
  /** the machine open on the right */
  open: string;
  /** the fuel chart's day under the pointer (an index into FUEL_LOG) */
  day: number;
  /** the plate compactor has been sent from P-101 to P-105 */
  moved: boolean;
  toast: string | null;
};
export type EquipmentAction =
  | { type: "filter"; filter: EquipmentFilter }
  | { type: "open"; id: string }
  | { type: "day"; i: number }
  | { type: "move" }
  | { type: "undoMove" };

/** The day the fuel alert fired (Mon 26 Oct, 9.6 litres an hour) */
const ALERT_DAY = Math.max(
  0,
  FUEL_LOG.findIndex((d) => d.perHour === BACKHOE.alert.perHour),
);

export const EQUIPMENT_DEFAULT: EquipmentState = { filter: "all", open: BACKHOE.id, day: ALERT_DAY, moved: false, toast: null };

const inFilter = (m: Machine, f: EquipmentFilter) => f === "all" || (f === "owned") === m.owned;
const machineOf = (id: string) => EQUIPMENT.find((m) => m.id === id) ?? EQUIPMENT[0];
const siteOf = (m: Machine, moved: boolean) => (moved && m.id === MOVE_TO_SITE.id ? MOVE_TO_SITE.to : m.site);

/** The list's groups, in this order (P-105 appears once the plate compactor moves there) */
const SITE_ORDER = ["P-102", "P-101", MOVE_TO_SITE.to, "P-104", "Yard"];
function groups(filter: EquipmentFilter, moved: boolean) {
  return SITE_ORDER.map((site) => ({ site, machines: EQUIPMENT.filter((m) => inFilter(m, filter) && siteOf(m, moved) === site) })).filter((g) => g.machines.length > 0);
}

const moveToast = () => `${machineOf(MOVE_TO_SITE.id).name} on its way to ${MOVE_TO_SITE.to}. Gate pass ${MOVE_TO_SITE.gatePass} made`;

export function equipmentReduce(s: EquipmentState, a: EquipmentAction): EquipmentState {
  switch (a.type) {
    case "filter": {
      if (a.filter === s.filter) return s;
      const first = groups(a.filter, s.moved)[0]?.machines[0]?.id ?? s.open;
      return { ...s, filter: a.filter, open: inFilter(machineOf(s.open), a.filter) ? s.open : first, toast: null };
    }
    case "open": {
      if (a.id === s.open) return s;
      // a card can open a machine the chips hide: then show all
      return { ...s, open: a.id, filter: inFilter(machineOf(a.id), s.filter) ? s.filter : "all", toast: null };
    }
    case "day":
      return a.i === s.day || a.i < 0 || a.i >= FUEL_LOG.length ? s : { ...s, day: a.i };
    case "move":
      return s.moved ? s : { ...s, moved: true, open: MOVE_TO_SITE.id, toast: moveToast() };
    case "undoMove":
      return s.moved ? { ...s, moved: false, toast: null } : s;
  }
}

/** Camera targets on the 1280 x 760 canvas (the default state; checked against the DOM on /dev/cx-resources) */
export const EQUIPMENT_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  filter: { x: 541, y: 27, w: 245, h: 34 },
  list: { x: 224, y: 84, w: 404, h: 664 },
  "m-EQ-01": { x: 234, y: 162, w: 384, h: 36 },
  "m-EQ-10": { x: 234, y: 516, w: 384, h: 36 },
  detail: { x: 640, y: 84, w: 624, h: 404 },
  kpis: { x: 658, y: 162, w: 588, h: 84 },
  hours: { x: 658, y: 162, w: 188, h: 84 },
  service: { x: 858, y: 162, w: 188, h: 84 },
  charge: { x: 1058, y: 162, w: 188, h: 84 },
  fuel: { x: 658, y: 262, w: 588, h: 208 },
  fuelAlert: { x: 989, y: 316, w: 24, h: 118 },
  readout: { x: 1074, y: 296, w: 172, h: 158 },
  cards: { x: 640, y: 500, w: 624, h: 248 },
  "c-service": { x: 640, y: 500, w: 306, h: 118 },
  "c-papers": { x: 958, y: 500, w: 306, h: 118 },
  "c-hire": { x: 640, y: 630, w: 306, h: 118 },
  "c-booking": { x: 958, y: 630, w: 306, h: 118 },
  /** with EQ-10 open */
  moveBtn: { x: 1094, y: 434, w: 152, h: 36 },
};

/* ———————————————— equipment: pieces ———————————————— */

const STATUS: Record<MachineStatus | "moving", { word: string; tone: Tone }> = {
  working: { word: "Working", tone: "green" },
  idle: { word: "Idle", tone: "slate" },
  breakdown: { word: "Breakdown", tone: "red" },
  blocked: { word: "Blocked", tone: "red" },
  booked: { word: "Booked", tone: "blue" },
  returned: { word: "Returned", tone: "slate" },
  moving: { word: "Moving", tone: "blue" },
};
const statusOf = (m: Machine, moved: boolean) => STATUS[moved && m.id === MOVE_TO_SITE.id ? "moving" : m.status];
const nameOf = (m: Machine) => m.name.replace(/ \(hired\)$/, "");
const nextOf = (m: Machine, moved: boolean) => (moved && m.id === MOVE_TO_SITE.id ? `Gate pass ${MOVE_TO_SITE.gatePass}, from ${MOVE_TO_SITE.from}` : m.next);
/** Machines with no glyph in the art get a plain icon */
const ICON: Record<string, LucideIcon> = { "EQ-10": Hammer, "EQ-11": Vibrate, "EQ-14": MoveVertical };

function siteName(site: string): string {
  if (isProject(site)) return PROJECTS[site].name;
  if (site === P105.id) return `${P105.name}, starts ${P105.start}`;
  return "Company yard";
}

function MachineIcon({ m, size }: { m: Machine; size: number }) {
  if (m.glyph) return <EquipmentGlyph kind={m.glyph} size={size} tile />;
  const I = ICON[m.id] ?? Wrench;
  return (
    <span className={r.mIconBox} style={{ width: u(size), height: u(size) }} aria-hidden>
      <I strokeWidth={1.9} />
    </span>
  );
}

function MachineRow({ m, s, on, cue }: { m: Machine; s: EquipmentState; on?: (a: EquipmentAction) => void; cue?: ScreenProps["cue"] }) {
  const st = statusOf(m, s.moved);
  const nextTone = s.moved && m.id === MOVE_TO_SITE.id ? "blue" : m.tone;
  const open = s.open === m.id;
  const inner = (
    <>
      <MachineIcon m={m} size={28} />
      <span className={r.mText}>
        <span className={r.mName}>
          <span className={r.ellipsis}>{nameOf(m)}</span>
          {!m.owned && <span className={r.hired}>Hired</span>}
        </span>
        <span className={r.mSub}>
          {m.id} ·{" "}
          <span style={nextTone === "red" || nextTone === "amber" ? { color: TONES[nextTone].ink, fontWeight: 500 } : undefined}>{nextOf(m, s.moved)}</span>
        </span>
      </span>
      <span className={r.mHours}>{m.hoursToday > 0 ? hrs(m.hoursToday) : <i className={kitStyles.dash} aria-label="No hours" role="img" />}</span>
      <span className={r.mStatus}>
        <Chip tone={st.tone} small>
          {st.word}
        </Chip>
      </span>
    </>
  );
  return (
    <li data-box={`m-${m.id}`} style={ringFor(cue, `m-${m.id}`)}>
      {on ? (
        <button type="button" className={cx(r.mRow, open && r.mRowOn)} aria-current={open ? "true" : undefined} onClick={() => on({ type: "open", id: m.id })}>
          {inner}
        </button>
      ) : (
        <div className={cx(r.mRow, open && r.mRowOn)}>{inner}</div>
      )}
    </li>
  );
}

function MachineList({ s, on, p, cue }: { s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const gs = groups(s.filter, s.moved);
  const shown = sum(gs.map((g) => g.machines.length));
  const working = EQUIPMENT.filter((m) => inFilter(m, s.filter) && m.status === "working").length;
  return (
    <Card
      pad={false}
      className={r.list}
      title="Machines by site"
      action={
        <Chip tone="slate" line dot={false}>
          {shown} machines · {working} working
        </Chip>
      }
      id="list"
      style={{ ...rise(p, 0), ...ringFor(cue, "list") }}
    >
      <div className={r.groups}>
        <p className={r.colHead} aria-hidden>
          <span>Machine and what is next</span>
          <span>Today</span>
          <span>Status</span>
        </p>
        {gs.map((g) => (
          <section key={g.site} className={r.group} aria-label={`${g.site}, ${siteName(g.site)}`}>
            <p className={r.gHead}>
              <MapPin aria-hidden strokeWidth={2} />
              <b>{g.site === "Yard" ? "Yard" : g.site}</b>
              <span className={r.ellipsis}>{siteName(g.site)}</span>
              {g.site === "P-104" && <AddOn>Dubai company, add-on</AddOn>}
              <span className={r.gCount}>{g.machines.length}</span>
            </p>
            <ul className={r.mList}>
              {g.machines.map((m) => (
                <MachineRow key={m.id} m={m} s={s} on={on} cue={cue} />
              ))}
            </ul>
          </section>
        ))}
        {s.filter === "hired" && (
          <p className={r.listNote}>
            <Receipt aria-hidden strokeWidth={1.9} />
            Every hire bill is checked against the hours logged on site.
          </p>
        )}
      </div>
    </Card>
  );
}

/** The fuel chart: litres an hour for the last 8 working days, the normal line, the alert day in amber */
const FUEL_W = 396;
const FUEL_H = 160;
const FUEL_TOP = 11;
const FUEL_TICKS = [0, 2.5, 5, 7.5, 10];

function FuelChart({ uid, s, on, p, cue }: { uid: string; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const padL = 30;
  const padR = 2;
  const padT = 18;
  const padB = 22;
  const ih = FUEL_H - padT - padB;
  const iw = FUEL_W - padL - padR;
  const slot = iw / FUEL_LOG.length;
  const bw = 24;
  const Y = (v: number) => padT + ih - (v / FUEL_TOP) * ih;
  const grow = easeOutCubic(span(p, 0.15, 0.85));
  const ring = ringOf(cue, "fuelAlert");
  return (
    <svg viewBox={`0 0 ${FUEL_W} ${FUEL_H}`} style={{ width: u(FUEL_W), height: u(FUEL_H), display: "block", overflow: "visible" }} role="img" aria-labelledby={`${uid}-fuel-t`}>
      <title id={`${uid}-fuel-t`}>{`Backhoe loader fuel use, litres an hour, ${FUEL_LOG[0].day} to ${FUEL_LOG[FUEL_LOG.length - 1].day} Oct; normal ${BACKHOE.normal}; ${BACKHOE.alert.day} ${BACKHOE.alert.perHour} (sample)`}</title>
      {FUEL_TICKS.map((v) => (
        <g key={v}>
          <line x1={padL} x2={FUEL_W - padR} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "#D5D1C8" : "#ECE9E3"} strokeWidth="1" />
          <text x={padL - 8} y={Y(v) + 3.5} textAnchor="end" fontSize="10.5" fill={v === BACKHOE.normal ? "#15181E" : "#5B6270"} fontWeight={v === BACKHOE.normal ? 600 : 400}>
            {v}
          </text>
        </g>
      ))}
      {FUEL_LOG.map((d, i) => {
        const alert = i === ALERT_DAY;
        const on_ = i === s.day;
        const bh = (d.perHour / FUEL_TOP) * ih * grow;
        const x = padL + slot * i + (slot - bw) / 2;
        const y = padT + ih - bh;
        const fill = alert ? "#FFB81C" : "#2457D6";
        return (
          <g key={d.day}>
            <rect x={x} y={y} width={bw} height={Math.max(0, bh)} rx="5" fill={fill} opacity={alert || on_ ? 1 : 0.42} data-box={alert ? "fuelAlert" : undefined} />
            {alert && ring > 0 && <rect x={x - 5} y={y - 5} width={bw + 10} height={bh + 10} rx="9" fill="none" stroke={`rgb(36 87 214 / ${ring})`} strokeWidth="3" />}
            <text x={x + bw / 2} y={y - 6} textAnchor="middle" fontSize="10.5" fontWeight={alert || on_ ? 600 : 400} fill={alert ? TONES.amber.ink : on_ ? "#15181E" : "#5B6270"} opacity={grow}>
              {d.perHour.toFixed(1)}
            </text>
            <text x={padL + slot * i + slot / 2} y={FUEL_H - 5} textAnchor="middle" fontSize="10.5" fontWeight={on_ ? 600 : 400} fill={on_ ? "#15181E" : "#5B6270"}>
              {d.day}
            </text>
            {on_ && <rect x={padL + slot * i + slot / 2 - 9} y={FUEL_H - 2} width="18" height="2" rx="1" fill="#15181E" />}
          </g>
        );
      })}
      <line x1={padL} x2={FUEL_W - padR} y1={Y(BACKHOE.normal)} y2={Y(BACKHOE.normal)} stroke="#15181E" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.7" />
      {on &&
        FUEL_LOG.map((d, i) => (
          <rect
            key={`hit-${d.day}`}
            x={padL + slot * i}
            y={0}
            width={slot}
            height={FUEL_H}
            fill="transparent"
            style={{ cursor: "pointer" }}
            role="button"
            tabIndex={0}
            aria-label={`${d.day} Oct: ${d.litres} litres in ${d.hours} hours`}
            aria-pressed={i === s.day}
            onMouseEnter={() => on({ type: "day", i })}
            onFocus={() => on({ type: "day", i })}
            onClick={() => on({ type: "day", i })}
          />
        ))}
    </svg>
  );
}

function FuelReadout({ s, cue }: { s: EquipmentState; cue?: ScreenProps["cue"] }) {
  const d = FUEL_LOG[s.day] ?? FUEL_LOG[ALERT_DAY];
  const above = Math.round((d.perHour / BACKHOE.normal - 1) * 100);
  const high = above > 20;
  return (
    <div className={cx(r.readout, high && r.readoutHigh)} data-box="readout" style={ringFor(cue, "readout")} aria-live="polite">
      <span className={r.roDay}>{d.day} Oct</span>
      <span className={r.roBig}>
        {d.perHour.toFixed(1)}
        <small>litres an hour</small>
      </span>
      <dl className={r.roDl}>
        <div>
          <dt>Hours worked</dt>
          <dd>{hrs(d.hours)}</dd>
        </div>
        <div>
          <dt>Fuel used</dt>
          <dd>{d.litres.toFixed(1)} litres</dd>
        </div>
      </dl>
      <Chip tone={high ? "amber" : "green"}>{high ? `${above}% above normal` : "Normal"}</Chip>
    </div>
  );
}

function Kpi({ id, label, value, unit, children, cue }: { id: string; label: string; value: ReactNode; unit?: string; children: ReactNode; cue?: ScreenProps["cue"] }) {
  return (
    <div className={r.kpi} data-box={id} style={ringFor(cue, id)}>
      <span className={r.kpiLabel}>{label}</span>
      <span className={r.kpiValue}>
        {value}
        {unit && <small>{unit}</small>}
      </span>
      {children}
    </div>
  );
}

function BackhoeBody({ uid, s, on, p, cue }: { uid: string; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const o = BACKHOE.october;
  const total = o.working + o.idle + o.breakdown;
  const charged = sum(BACKHOE.chargeOut.map((c) => c.amount));
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const ar44 = rule("AR-44");
  return (
    <>
      <div className={r.kpis} data-box="kpis" style={ringFor(cue, "kpis")}>
        <Kpi id="hours" label="October hours" value={countUp(o.working, p)} unit="h working" cue={cue}>
          <span className={r.stack} role="img" aria-label={`Working ${o.working} hours, idle ${o.idle}, breakdown ${o.breakdown}`}>
            <i style={{ flex: (o.working / total) * grow, background: TONES.green.solid }} />
            <i style={{ flex: (o.idle / total) * grow, background: "#AEB8C8" }} />
            <i style={{ flex: (o.breakdown / total) * grow, background: TONES.red.solid }} />
            <i style={{ flex: 1 - grow }} />
          </span>
          <span className={r.kpiSub} title={o.breakdownNote}>
            Idle {o.idle} h · <b style={{ color: TONES.red.ink }}>Breakdown {o.breakdown} h</b>
          </span>
        </Kpi>
        <Kpi id="service" label="Next service" value={countUp(BACKHOE.service.left, p)} unit="h to go" cue={cue}>
          <Progress value={(BACKHOE.service.now / BACKHOE.service.at) * grow} h={6} color={TONES.amber.solid} />
          <span className={r.kpiSub}>
            {western(BACKHOE.service.now)} of {western(BACKHOE.service.at)} h
          </span>
        </Kpi>
        <Kpi id="charge" label="Charged to projects" value={inr(countUp(charged, p))} cue={cue}>
          <span className={r.kpiSub}>
            {BACKHOE.chargeOut.map((c) => `${c.project} ${c.hours} h`).join(" · ")}
          </span>
          <span className={r.kpiSub}>At {inr(BACKHOE.rate)} an hour</span>
        </Kpi>
      </div>
      <div className={r.fuel} data-box="fuel" style={ringFor(cue, "fuel")}>
        <div className={r.fuelHead}>
          <span className={r.fuelTitle}>
            <Fuel aria-hidden strokeWidth={1.9} />
            Fuel use, litres an hour
          </span>
          <span className={r.fuelLegend}>
            <span>
              <i className={r.lgDash} aria-hidden />
              Normal {BACKHOE.normal}
            </span>
            <span>
              <i className={r.lgSwatch} style={{ background: TONES.amber.solid }} aria-hidden />
              Over the limit
            </span>
          </span>
          {ar44 && (
            <Chip tone="amber" line dot={false} style={{ marginLeft: "auto" }}>
              {ar44.id}: alert when {ar44.when.toLowerCase()}
            </Chip>
          )}
        </div>
        <div className={r.fuelBody}>
          <FuelChart uid={uid} s={s} on={on} p={p} cue={cue} />
          <FuelReadout s={s} cue={cue} />
        </div>
      </div>
    </>
  );
}

/** A row of plain facts for any other machine */
function Facts({ m, s }: { m: Machine; s: EquipmentState }) {
  const site = siteOf(m, s.moved);
  return (
    <div className={r.facts}>
      <div className={r.fact}>
        <span>Hours today</span>
        <b>{m.hoursToday > 0 ? hrs(m.hoursToday) : "None yet"}</b>
      </div>
      <div className={r.fact}>
        <span>Site</span>
        <b className={r.ellipsis}>
          {site === "Yard" ? "Company yard" : `${site}, ${isProject(site) ? PROJECTS[site].place.split(",")[0] : site === P105.id ? P105.name.split(", ")[1] : ""}`}
        </b>
      </div>
      <div className={r.fact}>
        <span>Owner</span>
        <b>{m.owned ? "Sample Builders" : "Hired"}</b>
      </div>
    </div>
  );
}

function NextNote({ m, s }: { m: Machine; s: EquipmentState }) {
  const tone: Tone = s.moved && m.id === MOVE_TO_SITE.id ? "blue" : m.tone;
  const I = tone === "red" || tone === "amber" ? CalendarClock : CircleCheck;
  return (
    <p className={cx(r.next, toneClass(tone === "slate" ? "slate" : tone))}>
      <I aria-hidden strokeWidth={2} />
      <span>
        <b>Next</b> {nextOf(m, s.moved)}
      </span>
    </p>
  );
}

function OtherBody({ m, s, on, cue }: { m: Machine; s: EquipmentState; on?: (a: EquipmentAction) => void; cue?: ScreenProps["cue"] }) {
  const papers = VEHICLE_PAPERS.filter((x) => x.id === m.id);
  const hire = HIRE_BILLS.find((x) => x.id === m.id);
  const ar41 = rule("AR-41");
  const ar42 = rule("AR-42");
  return (
    <div className={r.other}>
      <Facts m={m} s={s} />
      <NextNote m={m} s={s} />
      {m.id === GENERATOR_SERVICE.id && (
        <div className={r.panel}>
          <p className={r.panelTitle}>Service</p>
          <Progress value={1} h={8} color={TONES.red.solid} />
          <p className={r.panelLine}>
            <span>
              Now <b>{western(GENERATOR_SERVICE.now)} h</b> · service was due at {western(GENERATOR_SERVICE.at)} h
            </span>
            <Chip tone="red">{GENERATOR_SERVICE.overdue} h overdue</Chip>
          </p>
          {ar41 && <p className={r.panelNote}>Rule {ar41.id} warns at {ar41.when.toLowerCase()}.</p>}
        </div>
      )}
      {papers.length > 0 && (
        <div className={r.panel}>
          <p className={r.panelTitle}>Papers</p>
          {papers.map((x) => (
            <p key={x.what} className={r.panelLine}>
              <span>{x.what}</span>
              <Chip tone={x.tone}>{x.when}</Chip>
            </p>
          ))}
          {ar42 && <p className={r.panelNote}>Rule {ar42.id} reminds the fleet manager {ar42.when.toLowerCase()}.</p>}
        </div>
      )}
      {hire && (
        <div className={r.panel}>
          <p className={r.panelTitle}>Hire bill, October</p>
          <HireBars />
          <p className={r.panelLine}>
            <span>
              {hire.gap} h × {inr(hire.rate)}
            </span>
            <Chip tone="amber">{inr(hire.inQuestion)} in question</Chip>
          </p>
        </div>
      )}
      {m.id === PUMP_BOOKING.id && (
        <p className={cx(r.next, toneClass("blue"))}>
          <CalendarClock aria-hidden strokeWidth={2} />
          <span>
            <b>Booked</b> {PUMP_BOOKING.when} at {PUMP_BOOKING.site}, {inr(PUMP_BOOKING.rate)} an hour, {PUMP_BOOKING.minHours} h minimum
          </span>
        </p>
      )}
      {m.id === "EQ-14" && (
        <div className={r.panel}>
          <p className={r.panelTitle}>Hire so far</p>
          <p className={r.panelLine}>
            <span>
              AED {western(DUBAI.scissorLift.rate)} a day since {DUBAI.scissorLift.since} · {DUBAI.scissorLift.daysToDate} days
            </span>
            <b>AED {western(DUBAI.scissorLift.toDate)}</b>
          </p>
        </div>
      )}
      {m.id === MOVE_TO_SITE.id && <MovePanel s={s} on={on} cue={cue} />}
    </div>
  );
}

function HireBars() {
  const h = HIRE_BILLS[0];
  return (
    <div className={r.hireBars}>
      {[
        { label: "Billed", v: h.billed, color: TONES.amber.solid },
        { label: "Logged on site", v: h.logged, color: TONES.blue.solid },
      ].map((x) => (
        <span key={x.label} className={r.hireRow}>
          <span>{x.label}</span>
          <span className={r.hireTrack}>
            <i style={{ width: `${(x.v / h.billed) * 100}%`, background: x.color }} />
          </span>
          <b>{x.v} h</b>
        </span>
      ))}
    </div>
  );
}

function MovePanel({ s, on, cue }: { s: EquipmentState; on?: (a: EquipmentAction) => void; cue?: ScreenProps["cue"] }) {
  const m = machineOf(MOVE_TO_SITE.id);
  if (s.moved)
    return (
      <div className={r.pass}>
        <SampleQr size={64} seed={MOVE_TO_SITE.gatePass} label="Sample gate pass code" />
        <div className={r.passText}>
          <span className={r.panelTitle}>Gate pass {MOVE_TO_SITE.gatePass}</span>
          <b>
            {m.id} {nameOf(m)}
          </b>
          <span>
            {MOVE_TO_SITE.from} to {MOVE_TO_SITE.to} · out {TODAY.short}
          </span>
        </div>
        <Btn kind="ghost" small icon={Undo2} onClick={on ? () => on({ type: "undoMove" }) : undefined}>
          Undo
        </Btn>
      </div>
    );
  return (
    <div className={r.movePanel}>
      <p className={r.panelTitle}>Move to site</p>
      <div className={r.route}>
        <span className={r.stop}>
          <small>From</small>
          <b>{MOVE_TO_SITE.from}</b>
          <span>{siteName(MOVE_TO_SITE.from)}</span>
        </span>
        <ArrowRight aria-hidden strokeWidth={2} className={r.routeArrow} />
        <span className={r.stop}>
          <small>To</small>
          <b>{MOVE_TO_SITE.to}</b>
          <span>
            {P105.name}, starts {P105.start}
          </span>
        </span>
      </div>
      <div className={r.moveFoot}>
        <span className={r.panelNote}>A gate pass is made for the site gate.</span>
        <Btn kind="primary" icon={ArrowRightLeft} id="moveBtn" onClick={on ? () => on({ type: "move" }) : undefined} style={ringFor(cue, "moveBtn")}>
          Move to {MOVE_TO_SITE.to}
        </Btn>
      </div>
    </div>
  );
}

function Detail({ uid, s, on, p, cue }: { uid: string; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const m = machineOf(s.open);
  const st = statusOf(m, s.moved);
  const site = siteOf(m, s.moved);
  return (
    <Card className={r.detail} id="detail" style={{ ...rise(p, 0.06), ...ringFor(cue, "detail") }}>
      <div className={r.dHead}>
        <MachineIcon m={m} size={48} />
        <div className={r.dTitleBox}>
          <p className={r.dKicker}>
            {m.id}
            {m.reg && ` · ${m.reg}`} · {m.owned ? "Owned" : "Hired"}
          </p>
          <h3 className={r.dTitle}>{nameOf(m)}</h3>
          <p className={r.dSub}>
            <MapPin aria-hidden strokeWidth={2} />
            At {site === "Yard" ? "the company yard" : `${site}, ${siteName(site)}`}
          </p>
        </div>
        <Chip tone={st.tone}>
          {st.word}
          {m.hoursToday > 0 && ` · ${hrs(m.hoursToday)} today`}
        </Chip>
      </div>
      {m.id === BACKHOE.id ? <BackhoeBody uid={uid} s={s} on={on} p={p} cue={cue} /> : <OtherBody m={m} s={s} on={on} cue={cue} />}
    </Card>
  );
}

function Mini({ id, open, title, sub, icon: I, tone, chip, children, s, on, p, at, cue }: { id: string; open: string; title: string; sub: string; icon: LucideIcon; tone: Tone; chip: ReactNode; children: ReactNode; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; at: number; cue?: ScreenProps["cue"] }) {
  const go = on ? () => on({ type: "open", id: open }) : undefined;
  return (
    <section
      className={cx(kitStyles.card, r.mini, go && r.miniLive, s.open === open && r.miniOn)}
      data-box={id}
      role={go ? "button" : undefined}
      tabIndex={go ? 0 : undefined}
      aria-label={go ? `${title}: open ${open}` : undefined}
      onClick={go}
      onKeyDown={go ? press(go) : undefined}
      style={{ ...rise(p, at), ...ringFor(cue, id) }}
    >
      <div className={r.miniHead}>
        <span className={cx(r.miniIcon, toneClass(tone))} aria-hidden>
          <I strokeWidth={1.9} />
        </span>
        <span className={r.miniTitles}>
          <b>{title}</b>
          <span>{sub}</span>
        </span>
        {chip}
      </div>
      {children}
    </section>
  );
}

function Cards({ s, on, p, cue }: { s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const gen = machineOf(GENERATOR_SERVICE.id);
  const hire = HIRE_BILLS[0];
  const pump = machineOf(PUMP_BOOKING.id);
  return (
    <div className={r.minis} data-box="cards" style={ringFor(cue, "cards")}>
      <Mini id="c-service" open={gen.id} title="Service due" sub={`${nameOf(gen)} · ${gen.site}`} icon={Wrench} tone="red" chip={<Chip tone="red">{GENERATOR_SERVICE.overdue} h overdue</Chip>} s={s} on={on} p={p} at={0.12} cue={cue}>
        <Progress value={1} h={6} color={TONES.red.solid} />
        <p className={r.miniLine}>
          <span>
            {western(GENERATOR_SERVICE.now)} h now · due at {western(GENERATOR_SERVICE.at)} h
          </span>
        </p>
        <p className={r.miniLine}>
          <span>{nameOf(machineOf(BACKHOE.id))}</span>
          <b style={{ color: TONES.amber.ink }}>{BACKHOE.service.left} h to go</b>
        </p>
      </Mini>
      <Mini id="c-papers" open="EQ-08" title="Papers" sub="Insurance, fitness and permits" icon={FileText} tone="amber" chip={<Chip tone="red">1 blocked</Chip>} s={s} on={on} p={p} at={0.15} cue={cue}>
        <ul className={r.papers}>
          {VEHICLE_PAPERS.map((x) => (
            <li key={x.what}>
              <i style={{ background: TONES[x.tone].dot }} aria-hidden />
              <span className={r.ellipsis}>{x.what}</span>
              <b style={x.tone === "green" ? undefined : { color: TONES[x.tone].ink }}>{x.days > 0 ? `${x.days} days` : x.days < 0 ? "Ended" : "Filed"}</b>
            </li>
          ))}
        </ul>
      </Mini>
      <Mini id="c-hire" open={hire.id} title="Hire bills" sub={hire.what} icon={Receipt} tone="amber" chip={<Chip tone="amber">{inr(hire.inQuestion)} in question</Chip>} s={s} on={on} p={p} at={0.18} cue={cue}>
        <HireBars />
        <p className={r.miniLine}>
          <span>
            {hire.gap} h more billed than logged, at {inr(hire.rate)} an hour
          </span>
        </p>
      </Mini>
      <Mini id="c-booking" open={pump.id} title="Tomorrow" sub={`${nameOf(pump)} booked at ${PUMP_BOOKING.site}`} icon={CalendarClock} tone="blue" chip={<Chip tone="blue">Booked</Chip>} s={s} on={on} p={p} at={0.21} cue={cue}>
        <p className={r.bookWhen}>{PUMP_BOOKING.when}</p>
        <p className={r.miniLine}>
          <span>
            {inr(PUMP_BOOKING.rate)} an hour, {PUMP_BOOKING.minHours} h minimum
          </span>
          <b>{inr(PUMP_BOOKING.minCharge)}</b>
        </p>
      </Mini>
    </div>
  );
}

/* ———————————————— equipment: the page ———————————————— */

export function EquipmentPage({ uid, p = 1, s = EQUIPMENT_DEFAULT, on, cue }: ScreenProps<EquipmentState, EquipmentAction>) {
  const owned = EQUIPMENT.filter((m) => m.owned).length;
  const hired = EQUIPMENT.length - owned;
  const hoursToday = sum(EQUIPMENT.map((m) => m.hoursToday));
  const filter = (
    <Segmented
      label="Owned or hired"
      id="filter"
      value={s.filter}
      items={[
        { id: "all" as const, label: "All", count: EQUIPMENT.length },
        { id: "owned" as const, label: "Owned", count: owned },
        { id: "hired" as const, label: "Hired", count: hired },
      ]}
      onChange={on ? (f) => on({ type: "filter", filter: f }) : undefined}
      style={ringFor(cue, "filter")}
    />
  );
  return (
    <>
      <TopBar
        kicker={`${TODAY.short} ${YEAR} · ${TODAY.time} · ${western(hoursToday, 1)} machine hours logged today`}
        title="Equipment and fleet"
        actions={filter}
        user={STAFF.rafeeq.name}
        search="Search machines, numbers"
        newLabel={null}
      />
      <Page className={r.eq}>
        <MachineList s={s} on={on} p={p} cue={cue} />
        <div className={r.eqRight}>
          <Detail uid={uid} s={s} on={on} p={p} cue={cue} />
          <Cards s={s} on={on} p={p} cue={cue} />
        </div>
        <Toast show={!!s.toast}>
          <CircleCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}

/* ═══════════════════════════════ 11. Workforce, attendance and payroll ═══════════════════════════════ */

export type WorkforceSite = "india" | "P-101" | "P-102" | "P-103" | "dubai";
export type WorkforceState = {
  /** the site chips: all of India, one site, or Dubai */
  site: WorkforceSite;
  /** the wage slip's language on the phone */
  lang: Lang;
  /** guest workers whose "Help register" task was sent */
  helped: readonly string[];
  /** the "Approve wage sheet" preview is open */
  sheet: boolean;
  /** the Dubai salary file (WPS) has been made */
  wps: boolean;
  toast: string | null;
};
export type WorkforceAction =
  | { type: "site"; site: WorkforceSite }
  | { type: "lang"; lang: Lang }
  | { type: "help"; name: string }
  | { type: "approve" }
  | { type: "close" }
  | { type: "wps" };

export const WORKFORCE_DEFAULT: WorkforceState = { site: "P-102", lang: RAKESH_SLIP.lang, helped: [], sheet: false, wps: false, toast: null };

/** The site engineer who took a site's attendance helps a new guest worker register */
const helperFor = (project: string) => ATTENDANCE.find((a) => a.project === project)?.takenBy ?? STAFF.sanjay.name;
const WPS = DUBAI_WORKFORCE.wps;

export function workforceReduce(s: WorkforceState, a: WorkforceAction): WorkforceState {
  switch (a.type) {
    case "site":
      return a.site === s.site ? s : { ...s, site: a.site, toast: null };
    case "lang":
      return a.lang === s.lang ? s : { ...s, lang: a.lang, toast: null };
    case "help": {
      if (s.helped.includes(a.name)) return s;
      const g = GUEST_WORKERS.list.find((x) => x.name === a.name);
      return g ? { ...s, helped: [...s.helped, a.name], toast: `Task sent to ${helperFor(g.project)}: help ${g.name} register` } : s;
    }
    case "approve":
      return { ...s, sheet: true, toast: null };
    case "close":
      return s.sheet ? { ...s, sheet: false } : s;
    case "wps":
      return s.wps ? s : { ...s, wps: true, toast: `${WPS.file} made: ${WPS.of} workers, AED ${western(WPS.amount)}` };
  }
}

/** Camera targets on the 1280 x 760 canvas (the default state; checked against the DOM on /dev/cx-resources) */
export const WORKFORCE_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  sites: { x: 224, y: 84, w: 520, h: 28 },
  attendance: { x: 224, y: 124, w: 324, h: 390 },
  proof: { x: 242, y: 190, w: 288, h: 56 },
  gangs: { x: 242, y: 256, w: 288, h: 210 },
  guest: { x: 224, y: 526, w: 324, h: 222 },
  wages: { x: 560, y: 124, w: 316, h: 330 },
  approveBtn: { x: 702, y: 400, w: 156, h: 36 },
  wps: { x: 560, y: 466, w: 316, h: 282 },
  wpsBtn: { x: 728, y: 694, w: 130, h: 36 },
  slip: { x: 888, y: 124, w: 376, h: 624 },
  langs: { x: 906, y: 186, w: 150, h: 300 },
  phone: { x: 1062, y: 186, w: 184, h: 400 },
  /** with `sheet` open */
  sheet: { x: 844, y: 84, w: 420, h: 664 },
};

/* ———————————————— workforce: pieces ———————————————— */

const SITE_CHIPS: readonly { id: WorkforceSite; label: string; n: string; addOn?: true }[] = [
  { id: "india", label: "All India", n: `${ROSTER.present} of ${ROSTER.total}` },
  ...ATTENDANCE.map((a) => ({ id: a.project as WorkforceSite, label: a.project, n: `${a.present}` })),
  { id: "dubai", label: "Dubai", n: `${DUBAI_WORKFORCE.onSite} of ${DUBAI_WORKFORCE.roster}`, addOn: true },
];

function SiteChips({ s, on, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; cue?: ScreenProps["cue"] }) {
  return (
    <div className={r.sites} data-box="sites" role={on ? "group" : undefined} aria-label={on ? "Sites" : undefined} style={ringFor(cue, "sites")}>
      {SITE_CHIPS.map((c) => {
        const chosen = s.site === c.id;
        const body = (
          <>
            {c.label} <b>{c.n}</b>
            {c.addOn && <span className={r.chipAddOn}>Add-on</span>}
          </>
        );
        return on ? (
          <button key={c.id} type="button" className={cx(r.filter, chosen && r.filterOn)} aria-pressed={chosen} onClick={() => on({ type: "site", site: c.id })}>
            {body}
          </button>
        ) : (
          <span key={c.id} className={cx(r.filter, chosen && r.filterOn)}>
            {body}
          </span>
        );
      })}
      <span className={r.sitesNote}>
        <CircleCheck aria-hidden strokeWidth={2} />
        Own workers {ROSTER.presentOwn} of {ROSTER.own} · subcontractors&apos; {ROSTER.presentSub} of {ROSTER.sub}
      </span>
    </div>
  );
}

/** The site's group photo, drawn: hard hats against a slab edge (staff only; never a real photo) */
function GroupPhoto({ uid }: { uid: string }) {
  const heads = [10, 22, 34, 46, 58];
  return (
    <svg viewBox="0 0 68 46" style={{ width: u(68), height: u(46), display: "block", borderRadius: u(9) }} role="img" aria-label="Group photo (drawn sample)">
      <defs>
        <clipPath id={`${uid}-gp`}>
          <rect width="68" height="46" rx="9" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-gp)`}>
        <rect width="68" height="46" fill="#DCE6F8" />
        <rect y="10" width="68" height="5" fill="#AEB8C8" />
        <rect x="6" y="15" width="4" height="31" fill="#C4CCD8" />
        <rect x="56" y="15" width="4" height="31" fill="#C4CCD8" />
        <rect y="36" width="68" height="10" fill="#C8B79A" />
        {heads.map((x, i) => (
          <g key={x} transform={`translate(${x} ${i % 2 ? 22 : 20})`}>
            <path d="M-7 26c0-7 3-11 7-11s7 4 7 11Z" fill={["#2457D6", "#5B6270", "#1A7A43", "#2457D6", "#8C6200"][i]} />
            <circle cx="0" cy="8" r="4.2" fill="#8C6F55" />
            <path d="M-4.6 6.6a4.6 4.4 0 0 1 9.2 0Z" fill="#FFB81C" />
            <rect x="-5.8" y="5.9" width="11.6" height="1.6" rx="0.8" fill="#E0A100" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** One attendance row: a tick, the gang (or site), its lead, present of roster and a bar */
function GangRow({ label, sub, present, roster, fill, i }: { label: string; sub: string; present: number; roster: number; fill: number; i: number }) {
  const full = present === roster;
  const ticked = fill >= 1;
  return (
    <li className={r.gang} data-box={`g-${i}`}>
      <span className={cx(r.tick, ticked && r.tickOn)} aria-hidden>
        {ticked && (
          <svg viewBox="0 0 16 16">
            <path d="M3.5 8.4 6.6 11.3 12.5 4.9" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </span>
      <span className={r.gText}>
        <span className={r.gLine}>
          <b className={r.ellipsis}>{label}</b>
          <span className={r.gNum}>
            {Math.round(present * fill)}
            <small> of {roster}</small>
          </span>
        </span>
        <span className={r.gLine}>
          <span className={cx(r.gSub, r.ellipsis)}>{sub}</span>
          <span className={r.gBar}>
            <i style={{ width: `${((present / roster) * 100 * fill).toFixed(1)}%`, background: full ? TONES.green.solid : TONES.blue.solid }} />
          </span>
        </span>
      </span>
    </li>
  );
}

function AttendanceCard({ uid, s, p, cue }: { uid: string; s: WorkforceState; p: number; cue?: ScreenProps["cue"] }) {
  const t = cueK(cue, "ticks", 1);
  const fillOf = (i: number, n: number) => easeOutCubic(span(t, (i / n) * 0.75, (i / n) * 0.75 + 0.25));
  let head: { title: ReactNode; sub: string; present: number; of: number };
  let proof: ReactNode = null;
  let rows: ReactNode;
  let foot: { label: string; n: number; tone?: Tone }[];
  const att: SiteAttendance | undefined = ATTENDANCE.find((a) => a.project === s.site);
  if (att) {
    head = { title: `${att.project} · ${PROJECTS[att.project as ProjectId].name}`, sub: `${att.gangs.length} gangs on the roster`, present: att.present, of: att.roster };
    proof = (
      <div className={r.proof} data-box="proof" style={ringFor(cue, "proof")}>
        <GroupPhoto uid={uid} />
        <div className={r.proofText}>
          <span>
            <Camera aria-hidden strokeWidth={1.9} />
            Taken by <b>{att.takenBy}</b> at <b>{att.at}</b>
          </span>
          <span className={r.proofMuted}>Group photo for staff only, never shown to the client</span>
        </div>
        <Chip tone="green" icon={MapPin}>
          {att.gps}
        </Chip>
      </div>
    );
    rows = att.gangs.map((g, i) => <GangRow key={g.label} i={i} label={g.label} sub={g.lead ?? "Own workers"} present={g.present} roster={g.roster} fill={fillOf(i, att.gangs.length)} />);
    foot = [
      { label: "Present", n: att.present, tone: "green" },
      { label: "Absent", n: att.absent, tone: "red" },
      { label: "On leave", n: att.leave, tone: "amber" },
    ];
  } else if (s.site === "india") {
    head = { title: "All India", sub: `${ATTENDANCE.length} sites, own workers and subcontractors'`, present: ROSTER.present, of: ROSTER.total };
    proof = (
      <div className={r.proof} data-box="proof" style={ringFor(cue, "proof")}>
        <GroupPhoto uid={uid} />
        <div className={r.proofText}>
          <span>
            <Camera aria-hidden strokeWidth={1.9} />
            <b>{ATTENDANCE.length} group photos</b> with GPS
          </span>
          <span className={r.proofMuted}>{ATTENDANCE.map((a) => `${a.project} ${a.at}`).join(" · ")}</span>
        </div>
        <Chip tone="green" icon={MapPin}>
          All inside
        </Chip>
      </div>
    );
    const list = [
      ...ATTENDANCE.map((a) => ({ label: `${a.project} · ${PROJECTS[a.project as ProjectId].name.split(", ")[0]}`, sub: `Taken by ${a.takenBy} at ${a.at}`, present: a.present, roster: a.roster })),
      { label: "Own workers", sub: "On the company's roll", present: ROSTER.presentOwn, roster: ROSTER.own },
      { label: "Subcontractors' workers", sub: "In their gangs on each site", present: ROSTER.presentSub, roster: ROSTER.sub },
    ];
    rows = list.map((x, i) => <GangRow key={x.label} i={i} {...x} fill={fillOf(i, list.length)} />);
    foot = [
      { label: "Present", n: ROSTER.present, tone: "green" },
      { label: "Absent", n: ROSTER.absent, tone: "red" },
      { label: "On leave", n: ROSTER.leave, tone: "amber" },
    ];
  } else {
    const p104 = PROJECTS["P-104"];
    head = {
      title: (
        <>
          Dubai · {p104.id} <AddOn />
        </>
      ),
      sub: `${p104.name}, Sample Builders LLC`,
      present: DUBAI_WORKFORCE.onSite,
      of: DUBAI_WORKFORCE.roster,
    };
    const maxL = Math.max(...DUBAI_WORKFORCE.languages.map((l) => l.n));
    rows = (
      <>
        <li className={r.subHead}>Languages on the Dubai roster</li>
        {DUBAI_WORKFORCE.languages.map((l) => (
          <li key={l.lang} className={r.langRow}>
            <span>{l.lang}</span>
            <span className={r.gBar}>
              <i style={{ width: `${(l.n / maxL) * 100}%`, background: TONES.blue.solid }} />
            </span>
            <b>{l.n}</b>
          </li>
        ))}
        <li className={r.subHead}>Visas ending in the next 60 days</li>
        {DUBAI_WORKFORCE.visas.map((v) => (
          <li key={v.who} className={r.visaRow}>
            <Avatar name={v.who} size={22} />
            <span>{v.who}</span>
            <b>{v.ends}</b>
          </li>
        ))}
      </>
    );
    foot = [
      { label: "On site", n: DUBAI_WORKFORCE.onSite, tone: "green" },
      { label: "Not on site", n: DUBAI_WORKFORCE.roster - DUBAI_WORKFORCE.onSite, tone: "slate" },
    ];
  }
  return (
    <Card
      className={r.att}
      title={head.title}
      sub={head.sub}
      action={
        <span className={r.attBig}>
          {countUp(head.present, p)}
          <small> of {head.of}</small>
        </span>
      }
      id="attendance"
      style={{ ...rise(p, 0), ...ringFor(cue, "attendance") }}
    >
      {proof}
      <ul className={r.gangs} data-box="gangs" style={ringFor(cue, "gangs")}>
        {rows}
      </ul>
      <div className={r.attFoot}>
        {foot.map((f) => (
          <span key={f.label}>
            <i style={{ background: TONES[f.tone ?? "slate"].dot }} aria-hidden />
            {f.label} <b>{f.n}</b>
          </span>
        ))}
      </div>
    </Card>
  );
}

function GuestCard({ s, on, p, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const g = GUEST_WORKERS;
  return (
    <Card
      className={r.guest}
      title="Guest workers"
      sub={`From other states · ${g.arrivedThisWeek} arrived this week`}
      action={
        <span className={r.attBig}>
          {countUp(g.total, p)}
        </span>
      }
      id="guest"
      style={{ ...rise(p, 0.05), ...ringFor(cue, "guest") }}
    >
      <Progress value={g.onFile / g.total} h={6} color={TONES.green.solid} label={`Athidhi ID on file ${g.onFile}`} right={`${g.toRegister} to register`} />
      <ul className={r.guestList}>
        {g.list.map((w) => {
          const done = s.helped.includes(w.name);
          return (
            <li key={w.name}>
              <Avatar name={w.name} size={24} />
              <span className={r.guestText}>
                <b>{w.name}</b>
                <span className={r.ellipsis}>
                  {w.project} · {w.note}
                </span>
              </span>
              {done ? (
                <Chip tone="blue" small>
                  Task for {helperFor(w.project)}
                </Chip>
              ) : (
                <Btn kind="soft" small icon={UserPlus} onClick={on ? () => on({ type: "help", name: w.name }) : undefined}>
                  Help register
                </Btn>
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function WageCard({ on, p, cue }: { on?: (a: WorkforceAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const w = WAGE_SHEET;
  const workers = sum(w.lines.map((l) => l.workers ?? 0));
  return (
    <Card className={r.wages} title="This week's wages" sub={`${w.week} · ${workers} own workers · estimate`} action={<Chip tone="amber">Pay {w.payDay}</Chip>} id="wages" style={{ ...rise(p, 0.08), ...ringFor(cue, "wages") }}>
      <ul className={r.wLines}>
        {w.lines.map((l) => (
          <li key={l.label}>
            <span className={r.wText}>
              <b>{l.label}</b>
              <span>
                {l.workers !== undefined ? `${l.workers} workers · ${l.days} days × ${inr(l.rate)}` : `${l.hours} h × ₹${indian(l.rate, 2)} (double rate)`}
              </span>
            </span>
            <b className={r.wAmt}>{inr(l.amount)}</b>
          </li>
        ))}
      </ul>
      <div className={r.wTotal}>
        <span>Total so far</span>
        <b>{inr(countUp(w.total, p))}</b>
      </div>
      <p className={r.wStaff}>
        Staff payroll: {STAFF_PAYROLL.staff} staff, {STAFF_PAYROLL.month} {inr(STAFF_PAYROLL.gross)}, paid {STAFF_PAYROLL.payDay}
      </p>
      <div className={r.wFoot}>
        <span className={r.wHint}>
          <Clock aria-hidden strokeWidth={1.9} />
          Opens on pay day
        </span>
        <Btn kind="primary" icon={BadgeCheck} id="approveBtn" onClick={on ? () => on({ type: "approve" }) : undefined} style={ringFor(cue, "approveBtn")}>
          Approve wage sheet
        </Btn>
      </div>
    </Card>
  );
}

function WpsCard({ s, on, p, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const k = cueK(cue, "wps", 1);
  const made = s.wps;
  const checks = [
    `${WPS.checked} of ${WPS.of} have a labour card number`,
    `${WPS.checked} of ${WPS.of} have an IBAN or salary card`,
    `Total AED ${western(WPS.amount)} for ${WPS.of} workers`,
    `Made before the bank cut-off, ${WPS.cutOff}`,
  ];
  return (
    <Card
      className={r.wps}
      title="Dubai salary file (WPS)"
      sub={`Gulf payroll pack · Sample Builders LLC · ${WPS.month}`}
      action={<AddOn />}
      id="wps"
      style={{ ...rise(p, 0.11), ...ringFor(cue, "wps") }}
    >
      <div className={r.wpsTop}>
        <span className={r.wpsFig}>
          <small>AED</small>
          {western(countUp(WPS.amount, p))}
        </span>
        <Chip tone={made ? "green" : "amber"}>{made ? "File made" : `Due ${WPS.due}`}</Chip>
      </div>
      {made ? (
        <>
          <ul className={r.checks}>
            {checks.map((c, i) => {
              const ok = k >= (i + 1) / checks.length - 0.001;
              return (
                <li key={c} className={ok ? r.checkOk : undefined}>
                  {ok ? <CircleCheck aria-hidden strokeWidth={2} /> : <i className={r.checkWait} aria-hidden />}
                  {c}
                </li>
              );
            })}
          </ul>
          <p className={r.file} style={{ opacity: k >= 1 ? 1 : 0.4 }}>
            <FileCheck2 aria-hidden strokeWidth={1.9} />
            <span>
              <b>{WPS.file}</b>
              <span>Ready to send to the bank</span>
            </span>
          </p>
        </>
      ) : (
        <ul className={r.wpsLines}>
          <li>
            <CircleCheck aria-hidden strokeWidth={2} style={{ color: TONES.green.dot }} />
            <span>
              <b>
                {WPS.checked} of {WPS.of}
              </b>{" "}
              workers have a labour card number and an IBAN or salary card
            </span>
          </li>
          <li>
            <CalendarClock aria-hidden strokeWidth={2} style={{ color: TONES.amber.dot }} />
            <span>
              Bank cut-off <b>{WPS.cutOff}</b>
            </span>
          </li>
          <li>
            <IdCard aria-hidden strokeWidth={2} />
            <span>
              <b>{DUBAI_WORKFORCE.visas.length} visas</b> end in the next 60 days
            </span>
          </li>
          <li>
            <Sun aria-hidden strokeWidth={2} />
            <span>
              Midday break: <b>{DUBAI_WORKFORCE.middayBreak}</b>
            </span>
          </li>
        </ul>
      )}
      <div className={r.wpsFoot}>
        {made ? (
          <span className={r.wHint}>
            <CircleCheck aria-hidden strokeWidth={2} style={{ color: TONES.green.dot }} />
            All {checks.length} checks passed
          </span>
        ) : (
          <span className={r.wHint}>{DUBAI_WORKFORCE.rule.replace(/ \(.*\)$/, "")}</span>
        )}
        {!made && (
          <Btn kind="dark" icon={FileText} id="wpsBtn" onClick={on ? () => on({ type: "wps" }) : undefined} style={ringFor(cue, "wpsBtn")}>
            Create WPS file
          </Btn>
        )}
      </div>
    </Card>
  );
}

/** English names for the language chips */
const LANG_NAME: Record<Lang, string> = { en: "English", hi: "Hindi", ml: "Malayalam", bn: "Bengali", as: "Assamese", or: "Odia", ta: "Tamil" };
const CORE_LANGS: readonly Lang[] = ["en", "hi", "ml"];
const rosterCount = (l: Lang) => LANGUAGES_INDIA.find((x) => x.lang === LANG_NAME[l])?.n;

function LangList({ s, on, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; cue?: ScreenProps["cue"] }) {
  const max = Math.max(...LANGUAGES_INDIA.map((l) => l.n));
  const row = (l: (typeof SLIP_LANGS)[number]) => {
    const chosen = s.lang === l.id;
    const n = rosterCount(l.id);
    const body = (
      <>
        <span className={r.lTop}>
          <b lang={l.id}>{l.label}</b>
          {n !== undefined && <span className={r.lN}>{n}</span>}
        </span>
        <span className={r.lBottom}>
          <span>{LANG_NAME[l.id]}</span>
          {n !== undefined ? (
            <span className={r.lBar}>
              <i style={{ width: `${(n / max) * 100}%` }} />
            </span>
          ) : (
            <span className={r.lNone}>Office</span>
          )}
        </span>
      </>
    );
    return (
      <li key={l.id}>
        {on ? (
          <button type="button" className={cx(r.lRow, chosen && r.lRowOn)} aria-pressed={chosen} aria-label={`Wage slip in ${LANG_NAME[l.id]}`} onClick={() => on({ type: "lang", lang: l.id })}>
            {body}
          </button>
        ) : (
          <div className={cx(r.lRow, chosen && r.lRowOn)}>{body}</div>
        )}
      </li>
    );
  };
  return (
    <div className={r.langs} data-box="langs" style={ringFor(cue, "langs")}>
      <p className={r.lGroup}>In the core</p>
      <ul>{SLIP_LANGS.filter((l) => CORE_LANGS.includes(l.id)).map(row)}</ul>
      <p className={r.lGroup}>
        <AddOn />
      </p>
      <ul>{SLIP_LANGS.filter((l) => !CORE_LANGS.includes(l.id)).map(row)}</ul>
      <p className={r.lFoot}>Workers on the India roster, {ROSTER.total}</p>
    </div>
  );
}

/** The worker's phone, drawn inside the page: Rakesh M.'s wage slip in the chosen language */
function SlipPhone({ s, cue }: { s: WorkforceState; cue?: ScreenProps["cue"] }) {
  const L = SLIP_LABELS[s.lang];
  const k = RAKESH_SLIP;
  return (
    <div className={r.phone} data-box="phone" style={ringFor(cue, "phone")} role="img" aria-label={`${k.worker}'s wage slip in ${LANG_NAME[s.lang]} on his phone (sample)`}>
      <div className={r.phoneScreen}>
        <span className={r.notch} aria-hidden />
        <div className={r.pStatus} aria-hidden>
          <span>{TODAY.time.replace(/\s*[ap]m$/i, "")}</span>
          <span className={r.pIcons}>
            <i />
            <i />
          </span>
        </div>
        <div className={r.pHead}>
          <span className={r.pMark} aria-hidden>
            SB
          </span>
          <span>
            <b>Sample Builders</b>
            <small>Wage slips</small>
          </span>
        </div>
        <div className={r.pBody}>
          <span className={r.pDay}>{k.sent}</span>
          <div className={r.slip} lang={s.lang}>
            <p className={r.sTitle}>{L.title}</p>
            <p className={r.sWho}>
              {k.worker} · <span>{L.period}</span>
            </p>
            <div className={r.sRows}>
              <p>
                <span>
                  {L.days}
                  <small>
                    {k.days} × {inr(k.rate)}
                  </small>
                </span>
                <b>{inr(k.wages)}</b>
              </p>
              <p>
                <span>
                  {L.overtime}
                  <small>
                    {k.otHours} h × ₹{indian(k.otRate, 2)}
                  </small>
                </span>
                <b>{inr(k.ot)}</b>
              </p>
              <p>
                <span>{L.advance}</span>
                <b>−{inr(k.advance)}</b>
              </p>
            </div>
            <p className={r.sTotal}>
              <span>{L.total}</span>
              <b>{inr(k.net)}</b>
            </p>
            <p className={r.sBank}>
              <CircleCheck aria-hidden strokeWidth={2} />
              {L.bank}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlipCard({ s, on, p, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; p: number; cue?: ScreenProps["cue"] }) {
  const lang = SLIP_LANGS.find((l) => l.id === s.lang) ?? SLIP_LANGS[0];
  const addOn = !CORE_LANGS.includes(s.lang);
  const rakesh = WORKERS.rakesh;
  return (
    <Card
      className={r.slipCard}
      title="Wage slip, on the worker's phone"
      sub={`${rakesh.name} · ${rakesh.role.toLowerCase()}, ${rakesh.project} · sent ${RAKESH_SLIP.sent}`}
      id="slip"
      style={{ ...rise(p, 0.1), ...ringFor(cue, "slip") }}
    >
      <div className={r.slipBody}>
        <LangList s={s} on={on} cue={cue} />
        <SlipPhone s={s} cue={cue} />
      </div>
      <div className={r.slipNotes}>
        {lang.toCheck ? (
          <p className={cx(r.slipNote, toneClass("amber"))}>
            <Info aria-hidden strokeWidth={2} />
            <span>
              {LANG_NAME[s.lang]}: translation to be checked by a native speaker{addOn ? ". Quoted per language." : "."}
            </span>
          </p>
        ) : (
          <p className={cx(r.slipNote, toneClass("green"))}>
            <CircleCheck aria-hidden strokeWidth={2} />
            <span>English, as the office writes it</span>
          </p>
        )}
        <p className={r.slipSent}>
          Last pay day, {SLIPS_SENT.date}: <b>{SLIPS_SENT.sent} of {SLIPS_SENT.of}</b> slips sent on WhatsApp, {SLIPS_SENT.printed} printed
        </p>
      </div>
    </Card>
  );
}

function ApproveSheet({ on, cue }: { on?: (a: WorkforceAction) => void; cue?: ScreenProps["cue"] }) {
  const w = WAGE_SHEET;
  const workers = sum(w.lines.map((l) => l.workers ?? 0));
  const close = on ? () => on({ type: "close" }) : undefined;
  const ar45 = rule("AR-45");
  return (
    <>
      <div className={r.scrim} onClick={close} aria-hidden />
      <aside className={r.sheet} data-box="sheet" role={on ? "dialog" : undefined} aria-label={on ? "Approve wage sheet" : undefined} style={ringFor(cue, "sheet")}>
        <div className={r.sheetHead}>
          <div style={{ minWidth: 0 }}>
            <p className={r.sheetKicker}>
              <Chip tone="amber">Opens {w.payDay}</Chip>
              Wage sheet · {w.week}
            </p>
            <h3 className={r.sheetTitle}>What happens when you approve</h3>
            <p className={r.sheetSub}>Shown now so you can see it. The button opens on pay day.</p>
          </div>
          <IconBtn icon={X} label="Close" kind="ghost" onClick={close} />
        </div>
        <div className={r.sheetBody}>
          <div className={r.bigPair}>
            <div className={r.big}>
              <span>Wages, estimate</span>
              <b>{inr(w.total)}</b>
            </div>
            <div className={r.big}>
              <span>Own workers</span>
              <b>{workers}</b>
            </div>
          </div>
          <ol className={r.steps}>
            <li>
              <i>1</i>
              <span>
                <b>You check the sheet and approve</b>
                Days and overtime come from each day&apos;s attendance, with advances taken back
              </span>
            </li>
            <li>
              <i>2</i>
              <span>
                <b>Wages go to each worker&apos;s bank account</b>
                {STAFF.lakshmi.name} in accounts sends the payments
              </span>
            </li>
            <li>
              <i>3</i>
              <span>
                <b>Each worker gets a slip in their language</b>
                {ar45 ? `Rule ${ar45.id} sends it on WhatsApp. ` : ""}Workers without WhatsApp get a printed slip
              </span>
            </li>
          </ol>
          <p className={r.sheetNote}>
            <Info aria-hidden strokeWidth={2} />
            <span>Subcontractors pay their own gangs. Their workers are on the roster for attendance and safety.</span>
          </p>
        </div>
        <div className={r.sheetFoot}>
          <Btn kind="ghost" onClick={close}>
            Close
          </Btn>
          <Btn kind="soft" icon={Lock}>
            Approve on {w.payDay}
          </Btn>
        </div>
      </aside>
    </>
  );
}

/* ———————————————— workforce: the page ———————————————— */

export function WorkforcePage({ uid, p = 1, s = WORKFORCE_DEFAULT, on, cue }: ScreenProps<WorkforceState, WorkforceAction>) {
  return (
    <>
      <TopBar kicker={`${TODAY.short} ${YEAR} · ${TODAY.time} · wages week ${WAGE_SHEET.week}`} title="Workforce and payroll" user={STAFF.sanjay.name} search="Search workers, gangs, IDs" newLabel={null} />
      <Page className={r.wf}>
        <SiteChips s={s} on={on} cue={cue} />
        <div className={r.wfGrid}>
          <div className={r.wfCol}>
            <AttendanceCard uid={uid} s={s} p={p} cue={cue} />
            <GuestCard s={s} on={on} p={p} cue={cue} />
          </div>
          <div className={r.wfCol}>
            <WageCard on={on} p={p} cue={cue} />
            <WpsCard s={s} on={on} p={p} cue={cue} />
          </div>
          <SlipCard s={s} on={on} p={p} cue={cue} />
        </div>
        {s.sheet && <ApproveSheet on={on} cue={cue} />}
        <Toast show={!!s.toast && !s.sheet}>
          <CircleCheck aria-hidden strokeWidth={2} />
          {s.toast}
        </Toast>
      </Page>
    </>
  );
}
