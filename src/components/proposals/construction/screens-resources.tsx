/**
 * Lintora's resource screens (docs/research/construction-2026-10-11/screens.md §3.10 and §3.11): Equipment and fleet
 * (screen 10, the fleet manager's laptop) and Workforce, attendance and payroll (screen 11, HR's laptop with a
 * worker's phone drawn inside the page). Each exports its page, its state, its actions, its default, its reducer and
 * the boxes the tour zooms to (design pixels on the 1280 x 760 canvas; the page body is the kit's BODY, x 224 to
 * 1264, y 84 to 748). Every figure comes from data.ts.
 *
 * Pure and server-safe: no hooks, no clock, no randomness. The viewer passes `s` and `on`; print, the hero and the
 * tour pass neither, and every control is then inert. Add-ons carry the kit's AddOn tag where they show: the Dubai
 * company (P-104, its scissor lift, the Dubai site chip and view), the Gulf payroll pack (the WPS file) and the wage
 * slip in Bengali, Assamese, Odia or Tamil.
 *
 * In the viewer the fuel chart shows the day under the pointer and keeps the one clicked, tapped or picked with
 * Enter; the wage sheet takes the keyboard when it opens and Escape closes it.
 */
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import {
  ArrowRight,
  ArrowRightLeft,
  BadgeCheck,
  Building2,
  CalendarClock,
  Camera,
  CircleCheck,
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
  COMPANY,
  COMPANY_UAE,
  DUBAI,
  DUBAI_WORKERS,
  DUBAI_WORKFORCE,
  EQUIPMENT,
  FUEL_LOG,
  GENERATOR_SERVICE,
  GUEST_WORKERS,
  HIRE_BILLS,
  LANGUAGES_INDIA,
  MACHINE_OCTOBER_HOURS,
  MOVE_TO_SITE,
  PROJECTS,
  PROJECT_ORDER,
  PUMP_BOOKING,
  RAKESH_SLIP,
  ROSTER,
  RULES,
  SLIPS_SENT,
  SLIP_LABELS,
  SLIP_LANGS,
  STAFF,
  STARTING_SOON,
  TODAY,
  VEHICLE_PAPERS,
  VISA_WINDOW_DAYS,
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
import { countUp, easeOutCubic, indian, inr, money, span, western } from "./format";
import { AddOn, Btn, CHART, Card, Chip, IconBtn, Page, Progress, TONES, TopBar, cueK, cx, kitStyles, ringFor, ringOf, rise, toneClass, u, type Box, type ScreenProps, type Tone } from "./kit";
import { SampleQr } from "./qr";
import r from "./resources.module.css";

/* ———————————————— shared ———————————————— */

type Cue = ScreenProps["cue"];
const YEAR = TODAY.iso.slice(0, 4);
const isProject = (id: string): id is ProjectId => Object.prototype.hasOwnProperty.call(PROJECTS, id);
/** A project's short name: "Commercial building", "Villa" */
const shortName = (id: ProjectId) => PROJECTS[id].name.split(", ")[0];
const P105 = STARTING_SOON.find((x) => x.id === MOVE_TO_SITE.to) ?? STARTING_SOON[0];
const rule = (id: string) => RULES.find((x) => x.id === id);
/** Enter or Space presses an element that acts as a button */
const press = (fn: () => void) => (e: KeyboardEvent) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};
/** A sheet takes the keyboard when it opens (the viewer only), and Escape closes it */
const sheetFocus = (el: HTMLElement | null) => {
  if (el && !el.contains(document.activeElement)) el.focus({ preventScroll: true });
};
const escapeTo = (fn?: () => void) => (fn ? (e: KeyboardEvent) => e.key === "Escape" && (e.preventDefault(), fn()) : undefined);
const hrs = (n: number) => `${n.toFixed(1)} h`;
/** Dirhams outside a table, as Today prints them (tables use money(), two decimals) */
const aed = (n: number) => `AED ${western(n)}`;
/** "7:58 am" as minutes after midnight */
function minsOf(clock: string): number {
  const m = /^(\d{1,2}):(\d{2})\s*([ap]m)$/i.exec(clock.trim());
  if (!m) return 0;
  return ((Number(m[1]) % 12) + (m[3].toLowerCase() === "pm" ? 12 : 0)) * 60 + Number(m[2]);
}

type ChipItem<T extends string> = { id: T; label: ReactNode; n?: ReactNode; addOn?: boolean };

/** Filter chips (rule 5): the chosen one solid, the rest outline; buttons with a handler, inert spans without */
function FilterChips<T extends string>({ items, value, onPick, label, id, style }: { items: readonly ChipItem<T>[]; value: T; onPick?: (id: T) => void; label: string; id?: string; style?: CSSProperties }) {
  return (
    <div className={r.chips} role={onPick ? "group" : undefined} aria-label={onPick ? label : undefined} data-box={id} style={style}>
      {items.map((c) => {
        const on = c.id === value;
        const body = (
          <>
            {c.label}
            {c.n !== undefined && <b>{c.n}</b>}
            {c.addOn && <AddOn />}
          </>
        );
        return onPick ? (
          <button key={c.id} type="button" className={cx(r.filter, on && r.filterOn)} aria-pressed={on} onClick={() => onPick(c.id)}>
            {body}
          </button>
        ) : (
          <span key={c.id} className={cx(r.filter, on && r.filterOn)}>
            {body}
          </span>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════ 10. Equipment and fleet ═══════════════════════════════ */

export type EquipmentFilter = "all" | "owned" | "hired";
export type EquipmentState = {
  /** the All, Owned, Hired chips */
  filter: EquipmentFilter;
  /** the machine open on the right */
  open: string;
  /** the small card that opened it (only that card is marked) */
  from: string | null;
  /** the fuel chart's day the readout shows: the one under the pointer or the focus, else `pin` (an index into FUEL_LOG) */
  day: number;
  /** the day picked with a click, a tap or Enter: the readout rests on it when the pointer leaves the chart */
  pin: number;
  /** the plate compactor has been sent from P-101 to P-105 */
  moved: boolean;
};
export type EquipmentAction =
  | { type: "filter"; filter: EquipmentFilter }
  | { type: "open"; id: string; from?: string }
  | { type: "day"; i: number }
  | { type: "pin"; i: number }
  | { type: "rest" }
  | { type: "move" }
  | { type: "undoMove" };

/** The day the fuel alert fired (Mon 26 Oct, 9.6 litres an hour) */
const ALERT_DAY = Math.max(
  0,
  FUEL_LOG.findIndex((d) => d.perHour === BACKHOE.alert.perHour),
);

export const EQUIPMENT_DEFAULT: EquipmentState = { filter: "all", open: BACKHOE.id, from: null, day: ALERT_DAY, pin: ALERT_DAY, moved: false };

const inFilter = (m: Machine, f: EquipmentFilter) => f === "all" || (f === "owned") === m.owned;
const machineOf = (id: string) => EQUIPMENT.find((m) => m.id === id) ?? EQUIPMENT[0];
const isMoved = (m: Machine, moved: boolean) => moved && m.id === MOVE_TO_SITE.id;
const siteOf = (m: Machine, moved: boolean) => (isMoved(m, moved) ? MOVE_TO_SITE.to : m.site);
/** The Dubai company's machines (an add-on) */
const isDubai = (m: Machine) => m.site === DUBAI.project;
/** The yard and machines sent back to their hire firm sit together, off site */
const OFF = "off";
const groupOf = (m: Machine, moved: boolean) => (m.status === "returned" || m.site === "Yard" ? OFF : siteOf(m, moved));
/** India's projects in order, then the new site, then the Dubai company, then off site */
const GROUP_ORDER: readonly string[] = [
  ...PROJECT_ORDER.filter((id) => PROJECTS[id].company === "india"),
  MOVE_TO_SITE.to,
  ...PROJECT_ORDER.filter((id) => PROJECTS[id].company !== "india"),
  OFF,
];
function groups(filter: EquipmentFilter, moved: boolean) {
  return GROUP_ORDER.map((key) => ({ key, machines: EQUIPMENT.filter((m) => inFilter(m, filter) && groupOf(m, moved) === key) })).filter((g) => g.machines.length > 0);
}

export function equipmentReduce(s: EquipmentState, a: EquipmentAction): EquipmentState {
  switch (a.type) {
    case "filter": {
      if (a.filter === s.filter) return s;
      const first = groups(a.filter, s.moved)[0]?.machines[0]?.id ?? s.open;
      const keep = inFilter(machineOf(s.open), a.filter);
      return { ...s, filter: a.filter, open: keep ? s.open : first, from: keep ? s.from : null };
    }
    case "open": {
      const from = a.from ?? null;
      if (a.id === s.open && from === s.from) return s;
      // a card can open a machine the chips hide: then show all
      return { ...s, open: a.id, from, filter: inFilter(machineOf(a.id), s.filter) ? s.filter : "all" };
    }
    case "day":
      return a.i === s.day || a.i < 0 || a.i >= FUEL_LOG.length ? s : { ...s, day: a.i };
    case "pin":
      return (a.i === s.day && a.i === s.pin) || a.i < 0 || a.i >= FUEL_LOG.length ? s : { ...s, day: a.i, pin: a.i };
    case "rest":
      return s.day === s.pin ? s : { ...s, day: s.pin };
    case "move":
      return s.moved ? s : { ...s, moved: true, open: MOVE_TO_SITE.id, from: null };
    case "undoMove":
      return s.moved ? { ...s, moved: false } : s;
  }
}

/**
 * Camera targets on the 1280 x 760 canvas (the default state). Each is its element's data-box rectangle, measured on
 * the screens stage (/dev/proposal-tour?kit=construction&view=screens) on 11 Oct 2026, after the review's layout fixes.
 * Measure again after any layout change: the tour aims its camera with these.
 */
export const EQUIPMENT_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  list: { x: 224, y: 84, w: 404, h: 664 },
  filter: { x: 403, y: 104, w: 207, h: 28 },
  "m-EQ-01": { x: 234, y: 320, w: 384, h: 33 },
  "m-EQ-10": { x: 234, y: 265, w: 384, h: 33 },
  detail: { x: 640, y: 84, w: 624, h: 404 },
  kpis: { x: 658, y: 170, w: 588, h: 100 },
  hours: { x: 658, y: 170, w: 188, h: 100 },
  service: { x: 858, y: 170, w: 188, h: 100 },
  charge: { x: 1058, y: 170, w: 188, h: 100 },
  fuel: { x: 658, y: 284, w: 588, h: 188 },
  fuelAlert: { x: 925, y: 332, w: 26, h: 113 },
  readout: { x: 1072, y: 284, w: 174, h: 188 },
  cards: { x: 640, y: 500, w: 624, h: 248 },
  "c-service": { x: 640, y: 500, w: 306, h: 118 },
  "c-papers": { x: 958, y: 500, w: 306, h: 118 },
  "c-hire": { x: 640, y: 630, w: 306, h: 118 },
  "c-booking": { x: 958, y: 630, w: 306, h: 118 },
  /** with EQ-10 open */
  moveBtn: { x: 1094, y: 333, w: 138, h: 36 },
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
const statusOf = (m: Machine, moved: boolean) => STATUS[isMoved(m, moved) ? "moving" : m.status];
const nameOf = (m: Machine) => m.name.replace(/ \(hired\)$/, "");
const nextOf = (m: Machine, moved: boolean) => (isMoved(m, moved) ? `Gate pass ${MOVE_TO_SITE.gatePass}, from ${MOVE_TO_SITE.from}` : m.next);
const toneOfNext = (m: Machine, moved: boolean): Tone => (isMoved(m, moved) ? "blue" : m.tone);
/** Who a hired machine comes from: firms are not named in the sample, only where they are */
const hiredFrom = (m: Machine) => `A hire firm, ${isProject(m.site) ? (PROJECTS[m.site].place.split(", ").at(-1) ?? "") : "Kerala"}`;

function siteName(key: string): string {
  if (isProject(key)) return PROJECTS[key].name;
  if (key === P105.id) return `${P105.name}, starts ${P105.start}`;
  return "Yard, and hired machines sent back";
}

/** Machines with no glyph in the art get a plain icon, by what they are */
function iconOf(m: Machine): LucideIcon {
  if (/compactor/i.test(m.name)) return Hammer;
  if (/vibrator/i.test(m.name)) return Vibrate;
  if (/lift/i.test(m.name)) return MoveVertical;
  return Wrench;
}
function MachineIcon({ m, size }: { m: Machine; size: number }) {
  if (m.glyph) return <EquipmentGlyph kind={m.glyph} size={size} tile />;
  const I = iconOf(m);
  return (
    <span className={r.mIconBox} style={{ width: u(size), height: u(size) }} aria-hidden>
      <I strokeWidth={1.9} />
    </span>
  );
}

function MachineRow({ m, s, on, cue }: { m: Machine; s: EquipmentState; on?: (a: EquipmentAction) => void; cue?: Cue }) {
  const st = statusOf(m, s.moved);
  const tone = toneOfNext(m, s.moved);
  const open = s.open === m.id;
  const inner = (
    <>
      <span className={r.mIcon}>
        <MachineIcon m={m} size={28} />
      </span>
      <span className={r.mName}>
        <span className={r.ellipsis}>{nameOf(m)}</span>
        {!m.owned && <span className={r.hired}>Hired</span>}
      </span>
      <span className={r.mHours}>{m.hoursToday > 0 ? hrs(m.hoursToday) : <i className={kitStyles.dash} aria-label="No hours today" role="img" />}</span>
      <span className={r.mStatus}>
        <Chip tone={st.tone} small>
          {st.word}
        </Chip>
      </span>
      <span className={r.mSub}>
        {m.id} · <span style={tone === "red" || tone === "amber" ? { color: TONES[tone].ink, fontWeight: 500 } : undefined}>{nextOf(m, s.moved)}</span>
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

/** Under a filtered list: the hired machines' terms, or the owned fleet's day */
function ListFoot({ s }: { s: EquipmentState }) {
  if (s.filter === "hired") {
    const hired = EQUIPMENT.filter((m) => !m.owned);
    const pump = HIRE_BILLS.find((h) => h.id === PUMP_BOOKING.id);
    const line = (m: Machine): { what: string; fig: ReactNode } => {
      if (m.id === PUMP_BOOKING.id) return { what: `${inr(PUMP_BOOKING.rate)} an hour, ${PUMP_BOOKING.minHours} h minimum`, fig: `${pump?.billed ?? MACHINE_OCTOBER_HOURS[m.id]} h billed` };
      if (isDubai(m)) return { what: `${aed(DUBAI.scissorLift.rate)} a day since ${DUBAI.scissorLift.since}`, fig: aed(DUBAI.scissorLift.toDate) };
      return { what: m.next, fig: `${MACHINE_OCTOBER_HOURS[m.id]} h` };
    };
    return (
      <div className={r.listFoot}>
        <p className={r.panelTitle}>Hire in October</p>
        <ul className={r.hireList}>
          {hired.map((m) => {
            const x = line(m);
            return (
              <li key={m.id}>
                <MachineIcon m={m} size={26} />
                <span className={r.hlText}>
                  <b>
                    {nameOf(m)}
                    {isDubai(m) && <AddOn />}
                  </b>
                  <span>{x.what}</span>
                </span>
                <b className={r.hlFig}>{x.fig}</b>
              </li>
            );
          })}
        </ul>
        <p className={r.listNote}>
          <Receipt aria-hidden strokeWidth={1.9} />
          Every hire bill is checked against the hours logged on site.
        </p>
      </div>
    );
  }
  if (s.filter === "owned") {
    const owned = EQUIPMENT.filter((m) => m.owned);
    const mix = (["working", "idle", "moving", "blocked"] as const)
      .map((k) => ({ k, n: owned.filter((m) => (isMoved(m, s.moved) ? "moving" : m.status) === k).length }))
      .filter((x) => x.n > 0);
    const blocked = VEHICLE_PAPERS.filter((x) => x.days < 0).length;
    return (
      <div className={r.listFoot}>
        <p className={r.panelTitle}>The owned fleet today</p>
        <span className={r.mixBar} role="img" aria-label={mix.map((x) => `${STATUS[x.k].word} ${x.n}`).join(", ")}>
          {mix.map((x) => (
            <i key={x.k} style={{ flex: x.n, background: TONES[STATUS[x.k].tone].dot }} />
          ))}
        </span>
        <p className={r.mixKey}>
          {mix.map((x) => (
            <span key={x.k}>
              <i style={{ background: TONES[STATUS[x.k].tone].dot }} aria-hidden />
              {STATUS[x.k].word} <b>{x.n}</b>
            </span>
          ))}
        </p>
        <p className={r.listNote}>
          <Wrench aria-hidden strokeWidth={1.9} />
          {machineOf(GENERATOR_SERVICE.id).id} is {GENERATOR_SERVICE.overdue} h past its service. {blocked} vehicle is off the road for its papers.
        </p>
      </div>
    );
  }
  return null;
}

function MachineList({ s, on, p, cue }: { s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: Cue }) {
  const gs = groups(s.filter, s.moved);
  const shown = sum(gs.map((g) => g.machines.length));
  const working = EQUIPMENT.filter((m) => inFilter(m, s.filter) && m.status === "working").length;
  const owned = EQUIPMENT.filter((m) => m.owned).length;
  return (
    <Card
      pad={false}
      className={r.list}
      title="Machines by site"
      sub={`${working} of ${shown} working now`}
      action={
        <FilterChips
          label="Owned or hired"
          id="filter"
          value={s.filter}
          items={[
            { id: "all", label: "All", n: EQUIPMENT.length },
            { id: "owned", label: "Owned", n: owned },
            { id: "hired", label: "Hired", n: EQUIPMENT.length - owned },
          ]}
          onPick={on ? (f) => on({ type: "filter", filter: f }) : undefined}
          style={ringFor(cue, "filter")}
        />
      }
      id="list"
      style={{ ...rise(p, 0), ...ringFor(cue, "list") }}
    >
      <div className={r.groups}>
        {gs.map((g) => (
          <section key={g.key} className={r.group} aria-label={`${g.key === OFF ? "Off site" : g.key}, ${siteName(g.key)}`}>
            <p className={r.gHead}>
              <MapPin aria-hidden strokeWidth={2} />
              <b>{g.key === OFF ? "Off site" : g.key}</b>
              <span className={r.ellipsis}>{siteName(g.key)}</span>
              {g.key === DUBAI.project && <AddOn />}
              <span className={r.gCount}>{g.machines.length}</span>
            </p>
            <ul className={r.mList}>
              {g.machines.map((m) => (
                <MachineRow key={m.id} m={m} s={s} on={on} cue={cue} />
              ))}
            </ul>
          </section>
        ))}
        {s.filter !== "all" && (
          <div className={r.footWrap}>
            <ListFoot s={s} />
          </div>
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

function FuelChart({ uid, s, on, p, cue }: { uid: string; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: Cue }) {
  const padL = 28;
  const padR = 2;
  const padT = 6;
  const padB = 24;
  const ih = FUEL_H - padT - padB;
  const iw = FUEL_W - padL - padR;
  const slot = iw / FUEL_LOG.length;
  const bw = 26;
  const Y = (v: number) => padT + ih - (v / FUEL_TOP) * ih;
  const grow = easeOutCubic(span(p, 0.15, 0.85));
  const ring = ringOf(cue, "fuelAlert");
  const title = `Backhoe loader fuel use, litres an hour, ${FUEL_LOG[0].day} to ${FUEL_LOG[FUEL_LOG.length - 1].day} Oct; normal ${BACKHOE.normal}; ${BACKHOE.alert.day} ${BACKHOE.alert.perHour} (sample)`;
  return (
    <svg
      viewBox={`0 0 ${FUEL_W} ${FUEL_H}`}
      style={{ width: u(FUEL_W), height: u(FUEL_H), display: "block", overflow: "visible" }}
      role={on ? "group" : "img"}
      aria-labelledby={`${uid}-fuel-t`}
      onMouseLeave={on ? () => on({ type: "rest" }) : undefined}
    >
      <title id={`${uid}-fuel-t`}>{title}</title>
      {FUEL_TICKS.map((v) => (
        <g key={v}>
          <line x1={padL} x2={FUEL_W - padR} y1={Y(v)} y2={Y(v)} stroke={v === 0 ? "#D5D1C8" : "#ECE9E3"} strokeWidth="1" />
          <text x={padL - 7} y={Y(v) + 4} textAnchor="end" fontSize="11" fill={v === BACKHOE.normal ? "#15181E" : "#5B6270"} fontWeight={v === BACKHOE.normal ? 600 : 400}>
            {v}
          </text>
        </g>
      ))}
      {FUEL_LOG.map((d, i) => {
        const alert = i === ALERT_DAY;
        const on_ = i === s.day;
        const bh = Math.max(0, (d.perHour / FUEL_TOP) * ih * grow);
        const x = padL + slot * i + (slot - bw) / 2;
        const y = padT + ih - bh;
        const fill = alert ? "#FFB81C" : on_ ? "#2457D6" : "#C3D3F6";
        const ink = alert ? "#15181E" : on_ ? "#FFFFFF" : "#1B3F8F";
        return (
          <g key={d.day}>
            <rect x={x} y={y} width={bw} height={bh} rx="5" fill={fill} data-box={alert ? "fuelAlert" : undefined} />
            {alert && ring > 0 && <rect x={x - 5} y={y - 5} width={bw + 10} height={bh + 10} rx="9" fill="none" stroke={`rgb(36 87 214 / ${ring})`} strokeWidth="3" />}
            <text x={x + bw / 2} y={y + 20} textAnchor="middle" fontSize="11" fontWeight={600} fill={ink} opacity={grow}>
              {d.perHour.toFixed(1)}
            </text>
            <text x={padL + slot * i + slot / 2} y={FUEL_H - 7} textAnchor="middle" fontSize="11" fontWeight={on_ ? 600 : 400} fill={on_ ? "#15181E" : "#5B6270"}>
              {d.day}
            </text>
            {on_ && <rect x={padL + slot * i + slot / 2 - 10} y={FUEL_H - 2} width="20" height="2" rx="1" fill="#15181E" />}
          </g>
        );
      })}
      <line x1={padL} x2={FUEL_W - padR} y1={Y(BACKHOE.normal)} y2={Y(BACKHOE.normal)} stroke="#15181E" strokeWidth="1.3" strokeDasharray="4 3" opacity="0.75" />
      {on &&
        FUEL_LOG.map((d, i) => {
          const bh = Math.max(0, (d.perHour / FUEL_TOP) * ih * grow);
          const pick = () => on({ type: "pin", i });
          return (
            <g key={`hit-${d.day}`}>
              <rect
                className={r.fuelHit}
                x={padL + slot * i}
                y={0}
                width={slot}
                height={FUEL_H}
                fill="transparent"
                role="button"
                tabIndex={0}
                aria-label={`${d.day} Oct: ${d.perHour} litres an hour, ${d.litres} litres in ${d.hours} hours`}
                aria-pressed={i === s.pin}
                onMouseEnter={() => on({ type: "day", i })}
                onFocus={() => on({ type: "day", i })}
                onClick={pick}
                onKeyDown={press(pick)}
              />
              {/* the keyboard's focus ring, round the bar only (the hit area is the whole column) */}
              <rect className={r.fuelRing} x={padL + slot * i + (slot - bw) / 2 - 4} y={padT + ih - bh - 4} width={bw + 8} height={bh + 8} rx="8" fill="none" stroke="#2457D6" strokeWidth="2.5" />
            </g>
          );
        })}
    </svg>
  );
}

/** The fuel alert's limit in %, read from rule AR-44's own words in data.ts ("Over 20% above normal") */
const FUEL_LIMIT_PCT = Number(rule("AR-44")?.when.match(/(\d+)\s*%/)?.[1] ?? Number.NaN);

function FuelReadout({ s, cue }: { s: EquipmentState; cue?: Cue }) {
  const d = FUEL_LOG[s.day] ?? FUEL_LOG[ALERT_DAY];
  const above = Math.round((d.perHour / BACKHOE.normal - 1) * 100);
  const ar44 = rule("AR-44");
  // without the rule's figure, only the day the alert fired counts as high
  const high = Number.isFinite(FUEL_LIMIT_PCT) ? above > FUEL_LIMIT_PCT : d.perHour >= BACKHOE.alert.perHour;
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
      <Chip tone={high ? "amber" : "green"}>{high ? `${above}% above normal` : above > 0 ? `${above}% above normal` : "Normal"}</Chip>
      {ar44 && (
        <span className={r.roRule}>
          Rule {ar44.id} alerts when {ar44.when.toLowerCase()}
        </span>
      )}
    </div>
  );
}

function Kpi({ id, label, value, unit, children, cue }: { id: string; label: string; value: ReactNode; unit?: string; children: ReactNode; cue?: Cue }) {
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

function BackhoeBody({ uid, s, on, p, cue }: { uid: string; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: Cue }) {
  const o = BACKHOE.october;
  const total = o.working + o.idle + o.breakdown;
  const charged = sum(BACKHOE.chargeOut.map((c) => c.amount));
  const grow = easeOutCubic(span(p, 0.1, 0.8));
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
        <Kpi id="charge" label={`Charged at ${inr(BACKHOE.rate)} an hour`} value={inr(countUp(charged, p))} cue={cue}>
          <span className={r.split}>
            {BACKHOE.chargeOut.map((c) => (
              <span key={c.project}>
                <span>
                  {c.project} · {c.hours} h
                </span>
                <b>{inr(c.amount)}</b>
              </span>
            ))}
          </span>
        </Kpi>
      </div>
      <div className={r.fuel} data-box="fuel" style={ringFor(cue, "fuel")}>
        <div className={r.fuelMain}>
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
          </div>
          <FuelChart uid={uid} s={s} on={on} p={p} cue={cue} />
        </div>
        <FuelReadout s={s} cue={cue} />
      </div>
    </>
  );
}

/** Three tiles for any other machine: today, October so far, who owns it */
function Facts({ m, s }: { m: Machine; s: EquipmentState }) {
  const today = m.hoursToday > 0 ? hrs(m.hoursToday) : m.status === "returned" ? "Not on site" : m.status === "blocked" ? "Off the road" : isMoved(m, s.moved) ? "On the way" : "None yet";
  return (
    <div className={r.facts}>
      <div className={r.fact}>
        <span>Hours today</span>
        <b>{today}</b>
      </div>
      <div className={r.fact}>
        <span>October so far</span>
        <b>{hrs(MACHINE_OCTOBER_HOURS[m.id] ?? 0)}</b>
      </div>
      <div className={r.fact}>
        <span>{m.owned ? "Owner" : "Hired from"}</span>
        <b className={r.ellipsis}>{m.owned ? COMPANY.name : hiredFrom(m)}</b>
      </div>
    </div>
  );
}

/** A one-line note: what is next for the machine (or why it is where it is) */
function Note({ m, s }: { m: Machine; s: EquipmentState }) {
  const tone = toneOfNext(m, s.moved);
  const I = tone === "green" ? CircleCheck : tone === "slate" ? Info : CalendarClock;
  const label = m.status === "returned" ? "Hire" : m.owned ? "Next" : "Hire";
  return (
    <p className={cx(r.next, toneClass(tone))}>
      <I aria-hidden strokeWidth={2} />
      <span>
        <b>{label}</b> {nextOf(m, s.moved)}
      </span>
    </p>
  );
}

/** The automations that watch this machine (features.md, AR-41 to AR-44) */
function Rules({ m }: { m: Machine }) {
  const ids = [m.owned && "AR-41", m.reg && "AR-42", !m.owned && "AR-43"].filter((x): x is string => !!x);
  const list = ids.map(rule).filter((x) => !!x);
  if (!list.length) return null;
  return (
    <div className={r.rules}>
      <span className={r.rulesLabel}>Rules on this machine</span>
      {list.map((x) => (
        <Chip key={x.id} tone={x.on ? "green" : "slate"} line={!x.on}>
          {x.id} {x.name}
          {!x.on && ", off"}
        </Chip>
      ))}
    </div>
  );
}

/** The fleet chart's height: under a one-line note, or under a service, papers or hire panel */
const FLEET_H_TALL = 112;
const FLEET_H = 62;

/** October's hours for every machine on the register (the backhoe's are its working hours), in the register's order */
const FLEET_HOURS = EQUIPMENT.map((m) => ({ id: m.id, name: nameOf(m), hours: m.id === BACKHOE.id ? BACKHOE.october.working : (MACHINE_OCTOBER_HOURS[m.id] ?? 0) }));
const FLEET_W = 588;

/** October so far, machine by machine: where the open machine stands in the fleet (its bar is lit) */
function FleetHours({ m, h, p }: { m: Machine; h: number; p: number }) {
  const padT = 15;
  const padB = 17;
  const ih = h - padT - padB;
  const max = Math.max(...FLEET_HOURS.map((x) => x.hours));
  const slot = FLEET_W / FLEET_HOURS.length;
  const bw = 26;
  const grow = easeOutCubic(span(p, 0.1, 0.8));
  const mine = FLEET_HOURS.find((x) => x.id === m.id);
  const more = FLEET_HOURS.filter((x) => x.hours > (mine?.hours ?? 0)).length;
  return (
    <div className={r.fleet}>
      <p className={r.panelHead}>
        <span className={r.panelTitle}>October hours across the fleet</span>
        <span className={r.fleetKey}>
          <i aria-hidden />
          {m.id} · {more === 0 ? "the most hours" : `${more} of ${FLEET_HOURS.length} machines worked more`}
        </span>
      </p>
      <svg
        viewBox={`0 0 ${FLEET_W} ${h}`}
        style={{ width: u(FLEET_W), height: u(h), display: "block" }}
        role="img"
        aria-label={`October hours by machine: ${FLEET_HOURS.map((x) => `${x.id} ${x.name} ${x.hours} h`).join(", ")} (sample)`}
      >
        <line x1={0} x2={FLEET_W} y1={padT + ih + 0.5} y2={padT + ih + 0.5} stroke="#D5D1C8" strokeWidth="1" />
        {FLEET_HOURS.map((x, i) => {
          const on_ = x.id === m.id;
          const bh = Math.max(3, (x.hours / max) * ih) * grow;
          const cx0 = slot * i + slot / 2;
          return (
            <g key={x.id}>
              <rect x={cx0 - bw / 2} y={padT + ih - bh} width={bw} height={bh} rx="4" fill={on_ ? "#2457D6" : "#C3D3F6"} />
              <text x={cx0} y={padT + ih - bh - 4} textAnchor="middle" fontSize="11" fontWeight={on_ ? 700 : 500} fill={on_ ? "#15181E" : "#5B6270"} opacity={grow}>
                {x.hours}
              </text>
              <text x={cx0} y={h - 4} textAnchor="middle" fontSize="11" fontWeight={on_ ? 700 : 400} fill={on_ ? "#15181E" : "#5B6270"}>
                {x.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function OtherBody({ m, s, on, p, cue }: { m: Machine; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: Cue }) {
  const papers = VEHICLE_PAPERS.filter((x) => x.id === m.id && m.status !== "returned");
  const hire = HIRE_BILLS.find((x) => x.id === m.id);
  const service = m.id === GENERATOR_SERVICE.id;
  const lift = isDubai(m) && !m.owned;
  const move = m.id === MOVE_TO_SITE.id;
  const note = !service && !papers.length && !hire && !lift && !move;
  return (
    <div className={r.other}>
      <Facts m={m} s={s} />
      {note && <Note m={m} s={s} />}
      {service && (
        <div className={r.panel}>
          <p className={r.panelHead}>
            <span className={r.panelTitle}>Service</span>
            <Chip tone="red">{GENERATOR_SERVICE.overdue} h overdue</Chip>
          </p>
          <Progress value={1} h={8} color={TONES.red.solid} />
          <p className={r.panelLine}>
            <span>
              Now <b>{western(GENERATOR_SERVICE.now)} h</b> on the meter
            </span>
            <span>Service was due at {western(GENERATOR_SERVICE.at)} h</span>
          </p>
        </div>
      )}
      {papers.length > 0 && (
        <div className={r.panel}>
          <p className={r.panelTitle}>Papers</p>
          {papers.map((x) => {
            const [when, ...rest] = x.when.split(". ");
            return (
              <div key={x.what} className={r.paperRow}>
                <p className={r.panelLine}>
                  <span>{x.what}</span>
                  <Chip tone={x.tone}>{when.replace(/\.$/, "")}</Chip>
                </p>
                {rest.length > 0 && (
                  <p className={r.panelWarn} style={{ color: TONES[x.tone].ink }}>
                    {rest.join(". ")}
                  </p>
                )}
                {x.days > 0 && <p className={r.panelNote}>{x.days} days left</p>}
              </div>
            );
          })}
        </div>
      )}
      {hire && (
        <>
          <p className={cx(r.next, toneClass("blue"))}>
            <CalendarClock aria-hidden strokeWidth={2} />
            <span>
              <b>Booked</b> {PUMP_BOOKING.when} at {PUMP_BOOKING.site}, {inr(PUMP_BOOKING.rate)} an hour, {PUMP_BOOKING.minHours} h minimum
            </span>
          </p>
          <div className={r.panel}>
            <p className={r.panelHead}>
              <span className={r.panelTitle}>Hire bill, October</span>
              <Chip tone="amber">{inr(hire.inQuestion)} in question</Chip>
            </p>
            <HireBars />
            <p className={r.panelNote}>
              {hire.gap} h more billed than logged, at {inr(hire.rate)} an hour
            </p>
          </div>
        </>
      )}
      {lift && (
        <div className={r.panel}>
          <p className={r.panelTitle}>Hire so far</p>
          <p className={r.panelLine}>
            <span>
              {aed(DUBAI.scissorLift.rate)} a day since {DUBAI.scissorLift.since} · {DUBAI.scissorLift.daysToDate} days
            </span>
            <b className={r.panelFig}>{aed(DUBAI.scissorLift.toDate)}</b>
          </p>
          <p className={r.panelNote}>Billed in dirhams to {COMPANY_UAE.name}</p>
        </div>
      )}
      {move && <MovePanel s={s} on={on} cue={cue} />}
      {/* the hire bill and the move's route fill the card by themselves; every other machine (and the compactor once
          it is on its way, under its gate pass) has room for the fleet's hours */}
      {!hire && (!move || s.moved) && <FleetHours m={m} h={note ? FLEET_H_TALL : FLEET_H} p={p} />}
      <Rules m={m} />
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

function MovePanel({ s, on, cue }: { s: EquipmentState; on?: (a: EquipmentAction) => void; cue?: Cue }) {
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
            {MOVE_TO_SITE.from} to {MOVE_TO_SITE.to} · out {TODAY.short}, {TODAY.time}
          </span>
          <span>Shown at the gate. {P105.id} starts {P105.start}.</span>
        </div>
        <Btn kind="ghost" small icon={Undo2} onClick={on ? () => on({ type: "undoMove" }) : undefined}>
          Undo
        </Btn>
      </div>
    );
  return (
    <div className={r.movePanel}>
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
          <span>{siteName(MOVE_TO_SITE.to)}</span>
        </span>
      </div>
      <div className={r.moveFoot}>
        <span className={r.panelNote}>Makes a gate pass for the site gate</span>
        <Btn kind="primary" icon={ArrowRightLeft} id="moveBtn" onClick={on ? () => on({ type: "move" }) : undefined} style={ringFor(cue, "moveBtn")}>
          Move to {MOVE_TO_SITE.to}
        </Btn>
      </div>
    </div>
  );
}

function Detail({ uid, s, on, p, cue }: { uid: string; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: Cue }) {
  const m = machineOf(s.open);
  const st = statusOf(m, s.moved);
  const site = siteOf(m, s.moved);
  const where = m.status === "returned" ? `Back with the hire firm · was at ${m.site}, ${shortName(m.site as ProjectId)}` : site === "Yard" ? "At the company yard" : `At ${site}, ${siteName(site)}`;
  return (
    <Card className={r.detail} id="detail" style={{ ...rise(p, 0.06), ...ringFor(cue, "detail") }}>
      <div className={r.dHead}>
        <MachineIcon m={m} size={48} />
        <div className={r.dTitleBox}>
          <p className={r.dKicker}>
            {m.id}
            {m.reg && ` · ${m.reg}`} · {m.owned ? "Owned" : "Hired"}
          </p>
          <p className={r.dTitle}>{nameOf(m)}</p>
          <p className={r.dSub}>
            <MapPin aria-hidden strokeWidth={2} />
            <span className={r.ellipsis}>{where}</span>
          </p>
        </div>
        <span className={r.dChips}>
          {isDubai(m) && <AddOn />}
          <Chip tone={st.tone}>
            {st.word}
            {m.hoursToday > 0 && ` · ${hrs(m.hoursToday)} today`}
          </Chip>
        </span>
      </div>
      {m.id === BACKHOE.id ? <BackhoeBody uid={uid} s={s} on={on} p={p} cue={cue} /> : <OtherBody m={m} s={s} on={on} p={p} cue={cue} />}
    </Card>
  );
}

function Mini({ id, open, title, sub, icon: I, tone, chip, children, s, on, p, at, cue }: { id: string; open: string; title: string; sub: string; icon: LucideIcon; tone: Tone; chip?: ReactNode; children: ReactNode; s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; at: number; cue?: Cue }) {
  const go = on ? () => on({ type: "open", id: open, from: id }) : undefined;
  return (
    <section
      className={cx(kitStyles.card, r.mini, go && r.miniLive, s.open === open && s.from === id && r.miniOn)}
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

function Cards({ s, on, p, cue }: { s: EquipmentState; on?: (a: EquipmentAction) => void; p: number; cue?: Cue }) {
  const gen = machineOf(GENERATOR_SERVICE.id);
  const hire = HIRE_BILLS[0];
  const pump = machineOf(PUMP_BOOKING.id);
  const blocked = VEHICLE_PAPERS.filter((x) => x.days < 0);
  return (
    <div className={r.minis} data-box="cards" style={ringFor(cue, "cards")}>
      <Mini id="c-service" open={gen.id} title="Service due" sub={`${nameOf(gen)} · ${gen.site}`} icon={Wrench} tone="red" s={s} on={on} p={p} at={0.12} cue={cue}>
        <Progress value={1} h={6} color={TONES.red.solid} />
        <p className={r.miniLine}>
          <span>
            {western(GENERATOR_SERVICE.now)} h now · due at {western(GENERATOR_SERVICE.at)} h
          </span>
          <b style={{ color: TONES.red.ink }}>{GENERATOR_SERVICE.overdue} h overdue</b>
        </p>
        <p className={r.miniLine}>
          <span>
            {nameOf(machineOf(BACKHOE.id))} · {BACKHOE.id}
          </span>
          <b style={{ color: TONES.amber.ink }}>{BACKHOE.service.left} h to go</b>
        </p>
      </Mini>
      <Mini
        id="c-papers"
        open={blocked[0]?.id ?? VEHICLE_PAPERS[0].id}
        title="Papers"
        sub="Insurance and permits"
        icon={FileText}
        tone="amber"
        chip={blocked.length > 0 ? <Chip tone="red">{blocked.length} blocked</Chip> : undefined}
        s={s}
        on={on}
        p={p}
        at={0.15}
        cue={cue}
      >
        <ul className={r.papers}>
          {VEHICLE_PAPERS.map((x) => (
            <li key={x.what}>
              <i style={{ background: TONES[x.tone].dot }} aria-hidden />
              <span className={r.ellipsis}>{x.what}</span>
              <b style={x.tone === "green" ? undefined : { color: TONES[x.tone].ink }}>{x.when.split(". ")[0].replace(/^Ends /, "").replace(/\.$/, "")}</b>
            </li>
          ))}
        </ul>
      </Mini>
      <Mini id="c-hire" open={hire.id} title="Hire bills" sub={hire.what} icon={Receipt} tone="amber" s={s} on={on} p={p} at={0.18} cue={cue}>
        <HireBars />
        <p className={r.miniLine}>
          <span>
            {hire.gap} h × {inr(hire.rate)}
          </span>
          <b style={{ color: TONES.amber.ink }}>{inr(hire.inQuestion)} in question</b>
        </p>
      </Mini>
      <Mini id="c-booking" open={pump.id} title="Tomorrow" sub={`${nameOf(pump)} at ${PUMP_BOOKING.site}`} icon={CalendarClock} tone="blue" chip={<Chip tone="blue">Booked</Chip>} s={s} on={on} p={p} at={0.21} cue={cue}>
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
  // the India company's machines; the Dubai lift is the second company's (an add-on)
  const indiaHours = sum(EQUIPMENT.filter((m) => !isDubai(m)).map((m) => m.hoursToday));
  return (
    <>
      <TopBar
        kicker={`${TODAY.short} ${YEAR} · ${TODAY.time} · ${western(indiaHours, 1)} machine hours today in India`}
        title="Equipment and fleet"
        user={STAFF.rafeeq.name}
        search="Search machines"
        newLabel="Move a machine"
        onNew={on ? () => on({ type: "open", id: MOVE_TO_SITE.id }) : undefined}
      />
      <Page>
        <div className={r.eq} data-box="page">
          <MachineList s={s} on={on} p={p} cue={cue} />
          <div className={r.eqRight}>
            <Detail uid={uid} s={s} on={on} p={p} cue={cue} />
            <Cards s={s} on={on} p={p} cue={cue} />
          </div>
        </div>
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
};
export type WorkforceAction =
  | { type: "site"; site: WorkforceSite }
  | { type: "lang"; lang: Lang }
  | { type: "help"; name: string }
  | { type: "approve" }
  | { type: "close" }
  | { type: "wps" };

export const WORKFORCE_DEFAULT: WorkforceState = { site: "P-102", lang: RAKESH_SLIP.lang, helped: [], sheet: false, wps: false };

/** The site engineer who took a site's attendance helps a new guest worker register */
const helperFor = (project: string) => ATTENDANCE.find((a) => a.project === project)?.takenBy ?? STAFF.sanjay.name;
const WPS = DUBAI_WORKFORCE.wps;

export function workforceReduce(s: WorkforceState, a: WorkforceAction): WorkforceState {
  switch (a.type) {
    case "site":
      return a.site === s.site ? s : { ...s, site: a.site };
    case "lang":
      return a.lang === s.lang ? s : { ...s, lang: a.lang };
    case "help":
      return s.helped.includes(a.name) || !GUEST_WORKERS.list.some((x) => x.name === a.name) ? s : { ...s, helped: [...s.helped, a.name] };
    case "approve":
      return s.sheet ? s : { ...s, sheet: true };
    case "close":
      return s.sheet ? { ...s, sheet: false } : s;
    case "wps":
      return s.wps ? s : { ...s, wps: true };
  }
}

/** Camera targets on the 1280 x 760 canvas (the default state): every data-box rectangle, measured on the screens stage on 11 Oct 2026 */
export const WORKFORCE_BOXES: Record<string, Box> = {
  page: { x: 224, y: 84, w: 1040, h: 664 },
  sites: { x: 224, y: 84, w: 539, h: 28 },
  attendance: { x: 224, y: 124, w: 324, h: 372 },
  proof: { x: 242, y: 188, w: 288, h: 64 },
  gangs: { x: 242, y: 258, w: 288, h: 194 },
  guest: { x: 224, y: 508, w: 324, h: 240 },
  slip: { x: 560, y: 124, w: 376, h: 624 },
  roster: { x: 578, y: 188, w: 340, h: 91 },
  langs: { x: 578, y: 291, w: 150, h: 292 },
  phone: { x: 742, y: 291, w: 176, h: 392 },
  wps: { x: 948, y: 124, w: 316, h: 322 },
  wpsBtn: { x: 1101, y: 394, w: 145, h: 36 },
  wages: { x: 948, y: 458, w: 316, h: 290 },
  approveBtn: { x: 1066, y: 696, w: 180, h: 36 },
  /** with `sheet` open */
  sheet: { x: 844, y: 84, w: 420, h: 664 },
};

/* ———————————————— workforce: pieces ———————————————— */

const SITE_CHIPS: readonly ChipItem<WorkforceSite>[] = [
  { id: "india", label: "All India", n: `${ROSTER.present} of ${ROSTER.total}` },
  ...ATTENDANCE.map((a) => ({ id: a.project as WorkforceSite, label: a.project, n: `${a.present}` })),
  { id: "dubai", label: "Dubai", n: `${DUBAI_WORKFORCE.onSite} of ${DUBAI_WORKFORCE.roster}`, addOn: true },
];
const LAST_TAKEN = ATTENDANCE.reduce((a, b) => (minsOf(b.at) > minsOf(a.at) ? b : a)).at;
const FIRST_TAKEN = ATTENDANCE.reduce((a, b) => (minsOf(b.at) < minsOf(a.at) ? b : a)).at;

function SiteChips({ s, on, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; cue?: Cue }) {
  return (
    <div className={r.sitesRow}>
      <FilterChips label="Sites" id="sites" value={s.site} items={SITE_CHIPS} onPick={on ? (site) => on({ type: "site", site }) : undefined} style={ringFor(cue, "sites")} />
      <span className={r.sitesNote}>
        <CircleCheck aria-hidden strokeWidth={2} />
        From this morning&apos;s attendance, last taken at {LAST_TAKEN}
      </span>
    </div>
  );
}

/** The site's group photo, drawn: hard hats against a slab edge (staff only; never a real photo) */
function GroupPhoto({ uid }: { uid: string }) {
  const heads = [10, 22, 34, 46, 58];
  return (
    <svg viewBox="0 0 68 46" style={{ width: u(64), height: u(44), display: "block", flex: "none", borderRadius: u(9) }} role="img" aria-label="Group photo (drawn sample)">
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

function Proof({ uid, cue, lines }: { uid: string; cue?: Cue; lines: readonly ReactNode[] }) {
  return (
    <div className={r.proof} data-box="proof" style={ringFor(cue, "proof")}>
      <GroupPhoto uid={uid} />
      <div className={r.proofText}>{lines}</div>
    </div>
  );
}

function AttendanceCard({ uid, s, p, cue }: { uid: string; s: WorkforceState; p: number; cue?: Cue }) {
  const t = cueK(cue, "ticks", 1);
  const fillOf = (i: number, n: number) => easeOutCubic(span(t, (i / n) * 0.75, (i / n) * 0.75 + 0.25));
  let head: { title: ReactNode; sub: string; present: number; of: number };
  let proof: ReactNode = null;
  let rows: ReactNode;
  let foot: { label: string; n: number; tone: Tone }[];
  const att: SiteAttendance | undefined = ATTENDANCE.find((a) => a.project === s.site);
  if (att && isProject(att.project)) {
    head = { title: `${att.project} · ${shortName(att.project)}`, sub: `${PROJECTS[att.project].place} · ${att.gangs.length} gangs`, present: att.present, of: att.roster };
    proof = (
      <Proof
        uid={uid}
        cue={cue}
        lines={[
          <span key="by" className={r.proofMain}>
            <Camera aria-hidden strokeWidth={1.9} />
            <b>{att.takenBy}</b> at <b>{att.at}</b>
          </span>,
          <span key="gps" className={r.proofGps}>
            <MapPin aria-hidden strokeWidth={2} />
            GPS {att.gps.toLowerCase()}
          </span>,
          <span key="who" className={r.proofMuted}>
            Staff only, never shown to the client
          </span>,
        ]}
      />
    );
    rows = att.gangs.map((g, i) => <GangRow key={g.label} i={i} label={g.label} sub={g.lead ?? "Own workers"} present={g.present} roster={g.roster} fill={fillOf(i, att.gangs.length)} />);
    foot = [
      { label: "Present", n: att.present, tone: "green" },
      { label: "Absent", n: att.absent, tone: "red" },
      { label: "On leave", n: att.leave, tone: "amber" },
    ];
  } else if (s.site !== "dubai") {
    head = { title: "All India", sub: `${ATTENDANCE.length} sites · all workers`, present: ROSTER.present, of: ROSTER.total };
    proof = (
      <Proof
        uid={uid}
        cue={cue}
        lines={[
          <span key="by" className={r.proofMain}>
            <Camera aria-hidden strokeWidth={1.9} />
            <b>{ATTENDANCE.length} group photos</b>
          </span>,
          <span key="gps" className={r.proofGps}>
            <MapPin aria-hidden strokeWidth={2} />
            All with GPS inside the site
          </span>,
          <span key="who" className={r.proofMuted}>
            Taken {FIRST_TAKEN} to {LAST_TAKEN}
          </span>,
        ]}
      />
    );
    const list = [
      ...ATTENDANCE.map((a) => ({ label: `${a.project} · ${isProject(a.project) ? shortName(a.project) : a.project}`, sub: `Taken by ${a.takenBy} at ${a.at}`, present: a.present, roster: a.roster })),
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
    const id = DUBAI.project as ProjectId;
    head = {
      title: (
        <span className={r.titleTag}>
          Dubai · {id} <AddOn />
        </span>
      ),
      sub: `${shortName(id)} · ${COMPANY_UAE.name}`,
      present: DUBAI_WORKFORCE.onSite,
      of: DUBAI_WORKFORCE.roster,
    };
    const maxL = Math.max(...DUBAI_WORKFORCE.languages.map((l) => l.n));
    rows = (
      <>
        <li className={r.subHead}>
          <span>Roster languages</span>
          <span>Dubai time {TODAY.dubaiTime}</span>
        </li>
        {DUBAI_WORKFORCE.languages.map((l) => (
          <li key={l.lang} className={r.langRow}>
            <span>{l.lang}</span>
            <span className={r.gBar}>
              <i style={{ width: `${(l.n / maxL) * 100}%`, background: TONES.blue.solid }} />
            </span>
            <b>{l.n}</b>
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
            <i style={{ background: TONES[f.tone].dot }} aria-hidden />
            {f.label} <b>{f.n}</b>
          </span>
        ))}
      </div>
    </Card>
  );
}

function GuestCard({ s, on, p, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; p: number; cue?: Cue }) {
  if (s.site === "dubai") {
    const ar46 = rule("AR-46");
    const who = Object.values(DUBAI_WORKERS);
    return (
      <Card
        className={r.guest}
        title={
          <span className={r.titleTag}>
            Visas ending soon <AddOn />
          </span>
        }
        sub={`In the next ${VISA_WINDOW_DAYS} days${ar46 ? ` · rule ${ar46.id} reminds ${ar46.when.toLowerCase()}` : ""}`}
        action={<span className={r.attBig}>{countUp(DUBAI_WORKFORCE.visas.length, p)}</span>}
        id="guest"
        style={{ ...rise(p, 0.05), ...ringFor(cue, "guest") }}
      >
        <ul className={r.visaList}>
          {DUBAI_WORKFORCE.visas.map((v) => {
            const w = who.find((x) => x.name === v.who);
            return (
              <li key={v.who}>
                <Avatar name={v.who} size={30} figure />
                <span className={r.guestText}>
                  <b>{v.who}</b>
                  <span>{w?.role ?? "Worker"}</span>
                </span>
                <Chip tone="amber">Ends {v.ends}</Chip>
              </li>
            );
          })}
        </ul>
      </Card>
    );
  }
  const g = GUEST_WORKERS;
  const site = isProject(s.site) ? s.site : null;
  const list = g.list.filter((w) => !site || w.project === site);
  return (
    <Card
      className={r.guest}
      title="Guest workers"
      sub={`All India · ${g.onFile} of ${g.total} have an Athidhi ID`}
      action={<span className={r.attBig}>{countUp(g.total, p)}</span>}
      id="guest"
      style={{ ...rise(p, 0.05), ...ringFor(cue, "guest") }}
    >
      <Progress value={g.onFile / g.total} h={6} color={TONES.green.solid} />
      <p className={r.guestHead}>
        <span>To register{site ? ` at ${site}` : ""}</span>
        <b>
          {list.length}
          {site ? ` of ${g.toRegister}` : ""}
        </b>
      </p>
      {list.length ? (
        <ul className={r.guestList}>
          {list.map((w) => {
            const done = s.helped.includes(w.name);
            return (
              <li key={w.name}>
                <span className={r.guestText}>
                  <b>
                    {w.name}
                    {!site && <small>{w.project}</small>}
                  </b>
                  <span>{w.note}</span>
                </span>
                {done ? (
                  <Chip tone="blue" icon={CircleCheck}>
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
      ) : (
        <p className={r.empty}>Everyone at {site} has an Athidhi ID on file. New arrivals show here to register.</p>
      )}
    </Card>
  );
}

function WageCard({ on, p, cue }: { on?: (a: WorkforceAction) => void; p: number; cue?: Cue }) {
  const w = WAGE_SHEET;
  const workers = sum(w.lines.map((l) => l.workers ?? 0));
  return (
    <Card
      className={r.wages}
      title="This week's wages"
      sub={`All India · ${w.week}`}
      action={
        <Chip tone="amber" icon={Lock}>
          Opens {w.payDay}
        </Chip>
      }
      id="wages"
      style={{ ...rise(p, 0.08), ...ringFor(cue, "wages") }}
    >
      <ul className={r.wLines}>
        {w.lines.map((l) => (
          <li key={l.label}>
            <span className={r.wText}>
              <b>{l.label}</b>
              <span>{l.workers !== undefined ? `${l.workers} workers · ${l.days} days × ${inr(l.rate)}` : `${l.hours} h × ₹${indian(l.rate, 2)}, double rate`}</span>
            </span>
            <b className={r.wAmt}>{inr(l.amount)}</b>
          </li>
        ))}
      </ul>
      <div className={r.wTotal}>
        <span>
          Estimate for the week
          <small>Paid {w.payDay}</small>
        </span>
        <b>{inr(countUp(w.total, p))}</b>
      </div>
      <div className={r.wFoot}>
        <span className={r.wHint}>{workers} own workers</span>
        <Btn kind="primary" icon={BadgeCheck} id="approveBtn" onClick={on ? () => on({ type: "approve" }) : undefined} style={ringFor(cue, "approveBtn")}>
          Approve wage sheet
        </Btn>
      </div>
    </Card>
  );
}

function WpsCard({ s, on, p, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; p: number; cue?: Cue }) {
  const k = cueK(cue, "wps", 1);
  const made = s.wps;
  const checks = [
    `${WPS.checked} of ${WPS.of} have a labour card number`,
    `${WPS.checked} of ${WPS.of} have an IBAN or salary card`,
    `Total ${money(WPS.amount, "AED")} for ${WPS.of} workers`,
    `Made before the bank cut-off, ${WPS.cutOff}`,
  ];
  return (
    <Card className={r.wps} title="Dubai salary file (WPS)" sub={`${COMPANY_UAE.name} · ${WPS.month}`} action={<AddOn />} id="wps" style={{ ...rise(p, 0.11), ...ringFor(cue, "wps") }}>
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
              <span>All {checks.length} checks passed. Ready for the bank.</span>
            </span>
          </p>
        </>
      ) : (
        <>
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
              <Info aria-hidden strokeWidth={2} />
              <span>{DUBAI_WORKFORCE.rule.replace(/ \(.*\)$/, "")}</span>
            </li>
            <li>
              <IdCard aria-hidden strokeWidth={2} />
              <span>
                <b>{DUBAI_WORKFORCE.visas.length} visas</b> end in the next {VISA_WINDOW_DAYS} days
              </span>
            </li>
            <li>
              <Sun aria-hidden strokeWidth={2} />
              <span>
                Midday break: <b>{DUBAI_WORKFORCE.middayBreak}</b>
              </span>
            </li>
          </ul>
          <div className={r.wpsFoot}>
            <span className={r.wHint}>Gulf payroll pack</span>
            <Btn kind="soft" icon={FileText} id="wpsBtn" onClick={on ? () => on({ type: "wps" }) : undefined} style={ringFor(cue, "wpsBtn")}>
              Create WPS file
            </Btn>
          </div>
        </>
      )}
    </Card>
  );
}

/** English names for the language chips */
const LANG_NAME: Record<Lang, string> = { en: "English", hi: "Hindi", ml: "Malayalam", bn: "Bengali", as: "Assamese", or: "Odia", ta: "Tamil" };
/** English, Malayalam and Hindi are in the core; the other worker languages are an add-on, quoted per language */
const CORE_LANGS: readonly Lang[] = ["en", "hi", "ml"];

/** One bar of the India roster's languages (screens.md §3.11) */
function RosterLangs({ cue }: { cue?: Cue }) {
  const total = sum(LANGUAGES_INDIA.map((l) => l.n));
  return (
    <div className={r.roster} data-box="roster" style={ringFor(cue, "roster")}>
      <p className={r.rosterHead}>
        <span>Languages on the India roster</span>
        <b>{total} workers</b>
      </p>
      <span className={r.rosterBar} role="img" aria-label={LANGUAGES_INDIA.map((l) => `${l.lang} ${l.n}`).join(", ")}>
        {LANGUAGES_INDIA.map((l, i) => (
          <i key={l.lang} style={{ flex: l.n, background: CHART[i % CHART.length] }} />
        ))}
      </span>
      <ul className={r.rosterKey}>
        {LANGUAGES_INDIA.map((l, i) => (
          <li key={l.lang}>
            <i style={{ background: CHART[i % CHART.length] }} aria-hidden />
            <span>{l.lang}</span>
            <b>{l.n}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LangList({ s, on, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; cue?: Cue }) {
  const row = (l: (typeof SLIP_LANGS)[number]) => {
    const chosen = s.lang === l.id;
    const body = (
      <>
        <b lang={l.id}>{l.label}</b>
        {l.id !== "en" && <span>{LANG_NAME[l.id]}</span>}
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
      <p className={r.lGroup}>Slip language</p>
      <ul>{SLIP_LANGS.filter((l) => CORE_LANGS.includes(l.id)).map(row)}</ul>
      <p className={r.lGroup}>
        <AddOn />
        <span>per language</span>
      </p>
      <ul>{SLIP_LANGS.filter((l) => !CORE_LANGS.includes(l.id)).map(row)}</ul>
    </div>
  );
}

/** The worker's phone, drawn inside the page: Rakesh M.'s wage slip in the chosen language */
function SlipPhone({ s, cue }: { s: WorkforceState; cue?: Cue }) {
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
            <Building2 strokeWidth={2} />
          </span>
          <span>
            <b>{COMPANY.name}</b>
            <small>Sent {k.sent}</small>
          </span>
        </div>
        <div className={r.pBody}>
          <div className={r.slip} lang={s.lang}>
            <p className={r.sTitle}>{L.title}</p>
            <p className={r.sWho}>
              <b>{k.worker}</b>
              <span>{L.period}</span>
            </p>
            <div className={r.sRows}>
              <p>
                <span className={r.sWide}>{L.days}</span>
                <small>
                  {k.days} × {inr(k.rate)}
                </small>
                <b>{inr(k.wages)}</b>
              </p>
              <p>
                <span className={r.sWide}>{L.overtime}</span>
                <small>
                  {k.otHours} h × ₹{indian(k.otRate, 2)}
                </small>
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

function SlipCard({ s, on, p, cue }: { s: WorkforceState; on?: (a: WorkforceAction) => void; p: number; cue?: Cue }) {
  const lang = SLIP_LANGS.find((l) => l.id === s.lang) ?? SLIP_LANGS[0];
  const addOn = !CORE_LANGS.includes(s.lang);
  const rakesh = WORKERS.rakesh;
  return (
    <Card
      className={r.slipCard}
      title="Wage slip, on the worker's phone"
      sub={`${rakesh.name} · ${rakesh.role.toLowerCase()}, ${rakesh.project} · sent ${RAKESH_SLIP.sent}`}
      action={addOn ? <AddOn /> : undefined}
      id="slip"
      style={{ ...rise(p, 0.1), ...ringFor(cue, "slip") }}
    >
      <RosterLangs cue={cue} />
      <div className={r.slipBody}>
        <div className={r.slipSide}>
          <LangList s={s} on={on} cue={cue} />
          <p className={r.slipSent}>
            Last pay day, {SLIPS_SENT.date}: <b>{SLIPS_SENT.sent} of {SLIPS_SENT.of}</b> slips on WhatsApp, {SLIPS_SENT.printed} printed
          </p>
        </div>
        <SlipPhone s={s} cue={cue} />
      </div>
      {lang.toCheck ? (
        <p className={cx(r.slipNote, toneClass("amber"))}>
          <Info aria-hidden strokeWidth={2} />
          <span>{LANG_NAME[s.lang]}: to be checked by a native speaker</span>
        </p>
      ) : (
        <p className={cx(r.slipNote, toneClass("green"))}>
          <CircleCheck aria-hidden strokeWidth={2} />
          <span>English, as the office writes it</span>
        </p>
      )}
    </Card>
  );
}

function ApproveSheet({ on, cue }: { on?: (a: WorkforceAction) => void; cue?: Cue }) {
  const w = WAGE_SHEET;
  const workers = sum(w.lines.map((l) => l.workers ?? 0));
  const close = on ? () => on({ type: "close" }) : undefined;
  const ar45 = rule("AR-45");
  return (
    <>
      <div className={r.scrim} onClick={close} aria-hidden />
      <aside
        className={r.sheet}
        data-box="sheet"
        role={on ? "dialog" : undefined}
        aria-modal={on ? true : undefined}
        aria-label={on ? "Approve wage sheet" : undefined}
        tabIndex={on ? -1 : undefined}
        ref={on ? sheetFocus : undefined}
        onKeyDown={escapeTo(close)}
        style={ringFor(cue, "sheet")}
      >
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
          <div className={r.sheetTable}>
            <p className={r.panelTitle}>On this sheet · {workers} own workers</p>
            {w.lines.map((l) => (
              <p key={l.label}>
                <span>
                  {l.label}
                  <small>{l.workers !== undefined ? `${l.workers} workers, ${l.days} days` : `${l.hours} h at double rate`}</small>
                </span>
                <b>{inr(l.amount)}</b>
              </p>
            ))}
            <p className={r.sheetTotal}>
              <span>Estimate for the week</span>
              <b>{inr(w.total)}</b>
            </p>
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
      <Page>
        <div className={r.wf} data-box="page">
          <SiteChips s={s} on={on} cue={cue} />
          <div className={r.wfGrid}>
            <div className={r.wfCol}>
              <AttendanceCard uid={uid} s={s} p={p} cue={cue} />
              <GuestCard s={s} on={on} p={p} cue={cue} />
            </div>
            <SlipCard s={s} on={on} p={p} cue={cue} />
            <div className={r.wfCol}>
              <WpsCard s={s} on={on} p={p} cue={cue} />
              <WageCard on={on} p={p} cue={cue} />
            </div>
          </div>
          {s.sheet && <ApproveSheet on={on} cue={cue} />}
        </div>
      </Page>
    </>
  );
}
