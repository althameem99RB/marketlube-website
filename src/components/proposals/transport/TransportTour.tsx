/**
 * TransportTour: a 36 second product tour of SafarDesk on a 1280 x 720 stage.
 *
 * Deterministic: it draws the state at time `t` (ms) and keeps no clock of
 * its own, so a recorder can step it frame by frame (src/app/dev/proposal-
 * tour, window.__tourSeek). Nothing in it animates by itself: every
 * movement, count and fade below is a function of `t`.
 *
 * Story: title card; the dashboard (counters count up, the fee chart draws);
 * the menu to Students; a search for "Salmiya" typed in, results come in;
 * one student's record opens; the driver's phone ticks off the stops; fees
 * (that student's October fee turns from Due to Paid); vehicles and fuel;
 * payroll approved; reports; the end card. A soft cursor and rings guide
 * the eye, a short caption says what is happening, "Sample data" sits in a
 * corner throughout.
 */
import type { CSSProperties } from "react";
import { DRIVER_DAY, FEES_OCT, FEE_ROLL, type StopState } from "./data";
import { clamp01, easeInOutCubic, easeOutCubic, span } from "./format";
import { DesktopFrame, PhoneFrame } from "./frames";
import { AppShell, Mark, type NavKey } from "./kit";
import { DashboardPage, SearchPage, VehiclesPage } from "./office-a";
import { FeesPage, PayrollPage, ReportsPage } from "./office-b";
import { DriverDayScreen } from "./phone";
import tr from "./tour.module.css";

export const TOUR_DURATION = 36000;
export const TOUR_SIZE = { w: 1280, h: 720 };

/* ———————————————— Time helpers ———————————————— */

/** 0 → 1 → 0: in over `fade` ms from a, out over `fade` ms before b */
const env = (t: number, a: number, b: number, fade = 220) => Math.min(span(t, a, a + fade), 1 - span(t, b - fade, b));
const lerp = (a: number, b: number, x: number) => a + (b - a) * x;

type Key = { t: number; x: number; y: number };

/** A point moving between keyframes, eased, holding still between moves */
function path(keys: Key[], t: number): { x: number; y: number } {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (t <= b.t) {
      const x = easeInOutCubic((t - a.t) / (b.t - a.t || 1));
      return { x: lerp(a.x, b.x, x), y: lerp(a.y, b.y, x) };
    }
  }
  return keys[keys.length - 1];
}

type Cam = { t: number; s: number; x: number; y: number };

/** Camera: scale `s` around the app point (x, y), eased between keys */
function camera(keys: Cam[], t: number): { s: number; x: number; y: number } {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (t <= b.t) {
      const x = easeInOutCubic((t - a.t) / (b.t - a.t || 1));
      return { s: lerp(a.s, b.s, x), x: lerp(a.x, b.x, x), y: lerp(a.y, b.y, x) };
    }
  }
  return keys[keys.length - 1];
}

/* ———————————————— The timeline ———————————————— */

// Scenes never cross-dissolve: one leaves, then the next comes in
const T = {
  title: [0, 2800],
  desk1: [2750, 14650],
  phone: [14600, 19450],
  desk2: [19400, 32900],
  end: [32850, 36000],
} as const;

/** In-app page switches (a menu click): the old page fades out fast, then the new one fades in, rising a little */
const PAGE_OUT = 120;
const PAGE_IN = [140, 380] as const;
const pageOut = (t: number, at: number) => 1 - span(t, at, at + PAGE_OUT);
const pageIn = (t: number, at: number) => easeOutCubic(span(t, at + PAGE_IN[0], at + PAGE_IN[1]));
const pageStyle = (o: number): CSSProperties => ({ opacity: o, transform: o < 1 ? `translateY(calc(var(--sdpx) * ${(1 - o) * 10}))` : undefined });

/** Where things are, in the app's own pixels (desktop 1280 x 760, phone 390 x 844) */
// Measured from the rendered screens (element centres), see the stage page
const AT = {
  navStudents: { x: 115, y: 176 },
  navVehicles: { x: 115, y: 268 },
  navPayroll: { x: 115, y: 360 },
  navReports: { x: 115, y: 452 },
  feeStat: { x: 704, y: 357 }, // just under the collected figure, so the pointer hides no digit
  chartEnd: { x: 879, y: 421 },
  searchBox: { x: 440, y: 183 },
  firstRow: { x: 345, y: 418 },
  feePill: { x: 660, y: 389 },
  fuelBar: { x: 1074, y: 292 },
  approve: { x: 1173, y: 100 },
  profit: { x: 1092, y: 188 },
  drawer: { x: 1080, y: 400 },
};

/** The driver's list scrolls up by two stops once the first three are done */
const SCROLL = { a: 17350, b: 17800, by: 220 };

/** The driver's taps: stop, student, new state, time, and where the chip is then */
const TAPS: { stop: number; idx: number; to: StopState; t: number; x: number; y: number }[] = [
  { stop: 0, idx: 0, to: "in", t: 15900, x: 158, y: 273 },
  { stop: 1, idx: 0, to: "in", t: 16450, x: 160, y: 365 },
  { stop: 1, idx: 1, to: "in", t: 16750, x: 160, y: 401 },
  { stop: 2, idx: 0, to: "in", t: 17200, x: 161, y: 493 },
  { stop: 3, idx: 0, to: "absent", t: 18050, x: 159, y: 586 - SCROLL.by },
  { stop: 4, idx: 0, to: "in", t: 18550, x: 161, y: 678 - SCROLL.by },
  { stop: 4, idx: 1, to: "in", t: 18850, x: 160, y: 714 - SCROLL.by },
];

const CLICKS_DESK1 = [7500, 8450, 11250];
const CLICKS_DESK2 = [21950, 23400, 26600, 28550, 29500];

/** Captions: fully shown from a to b, fading 300 ms either side; windows never overlap */
const CAPTIONS: { a: number; b: number; text: string }[] = [
  { a: 3500, b: 7300, text: "See the whole day on one screen: buses, attendance, fees and fuel." },
  { a: 7900, b: 11300, text: "Find any student by ID, area or route." },
  { a: 11900, b: 14000, text: "Open a student's record: bus, times, attendance and fees." },
  { a: 20300, b: 23150, text: "Record a payment. The fee turns Paid and the totals update." },
  { a: 23750, b: 26350, text: "Fuel, service dates and costs for every bus." },
  { a: 26950, b: 29250, text: "Payroll by role: basic pay, allowances, deductions and net." },
  { a: 29850, b: 32250, text: "Month-end reports: income, costs and profit by route." },
];

/* ———————————————— Pieces ———————————————— */

function Cursor({ x, y, press, o, touch }: { x: number; y: number; press: number; o: number; touch?: boolean }) {
  const style: CSSProperties = {
    left: `calc(var(--sdpx) * ${x})`,
    top: `calc(var(--sdpx) * ${y})`,
    opacity: o,
  };
  if (touch) {
    return (
      <span className={tr.touch} style={{ ...style, transform: `translate(-50%, -50%) scale(${1 - 0.18 * press})` }} aria-hidden />
    );
  }
  return (
    <span className={tr.cursor} style={{ ...style, transform: `scale(${1 - 0.12 * press})` }} aria-hidden>
      <svg viewBox="0 0 24 24">
        <path d="M5 3.2 19.4 11c.8.4.7 1.6-.2 1.8l-5.9 1.4-2.6 5.5c-.4.8-1.6.8-1.8-.1L4 4.3c-.2-.8.4-1.4 1-1.1Z" fill="#101828" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Ripples({ t, clicks, at }: { t: number; clicks: number[]; at: (c: number) => { x: number; y: number } }) {
  return (
    <>
      {clicks.map((c) => {
        const k = span(t, c, c + 520);
        if (k <= 0 || k >= 1) return null;
        const pos = at(c);
        return (
          <span
            key={c}
            className={tr.ripple}
            style={{
              left: `calc(var(--sdpx) * ${pos.x})`,
              top: `calc(var(--sdpx) * ${pos.y})`,
              transform: `translate(-50%, -50%) scale(${0.3 + 0.9 * easeOutCubic(k)})`,
              opacity: 0.5 * (1 - k),
            }}
            aria-hidden
          />
        );
      })}
    </>
  );
}

const pressAt = (t: number, clicks: number[]) => Math.max(0, ...clicks.map((c) => 1 - Math.abs(t - c - 60) / 140).map(clamp01));

/* ———————————————— Scenes ———————————————— */

function Desk1({ t }: { t: number }) {
  const [a, b] = T.desk1;
  const enter = easeOutCubic(span(t, a, a + 650));
  const exit = easeInOutCubic(span(t, b - 400, b));
  const NAV1 = 7560;
  const nav: NavKey = t < NAV1 ? "dashboard" : "students";

  const dashO = pageOut(t, NAV1);
  const searchO = pageIn(t, NAV1);
  const showDash = dashO > 0;
  const showSearch = searchO > 0;

  const query = "Salmiya".slice(0, Math.max(0, Math.floor((t - 8600) / 95) + 1));
  const typing = t >= 8600;
  const caret = t >= 8460 && t < 10400 && Math.floor((t - 8460) / 420) % 2 === 0;
  const rows = typing ? Math.max(0, (t - 9450) / 110) : 0;

  const cur = path(
    [
      { t: 4300, x: 980, y: 640 },
      { t: 5000, ...AT.feeStat },
      { t: 6000, ...AT.feeStat },
      { t: 6500, ...AT.chartEnd },
      { t: 6900, ...AT.chartEnd },
      { t: 7450, ...AT.navStudents },
      { t: 7900, ...AT.navStudents },
      { t: 8400, ...AT.searchBox },
      { t: 9800, ...AT.searchBox },
      { t: 10800, ...AT.firstRow },
      { t: 11600, ...AT.firstRow },
      { t: 12500, ...AT.drawer },
    ],
    t,
  );
  // Zooms keep the overlays clear: the browser bar leaves the stage whole (never
  // half cut), the profile chip stays left of "Sample data", and the record's
  // fee rows stay above the caption (that zoom grows from the frame's bottom
  // edge, which holds still). The record zoom's origin sits 210 px in from the
  // right edge, so the menu stays whole at the stage's left edge (from the
  // right edge, a sliver of the grey "Menu" label showed there for 1.8 s).
  const cam = camera(
    [
      { t: 5000, s: 1, x: 1000, y: 480 },
      { t: 5900, s: 1.15, x: 1000, y: 480 },
      { t: 6700, s: 1.15, x: 1000, y: 480 },
      { t: 7400, s: 1, x: 1000, y: 480 },
      { t: 11700, s: 1, x: 1070, y: 760 },
      { t: 12600, s: 1.19, x: 1070, y: 760 },
    ],
    t,
  );
  const press = pressAt(t, CLICKS_DESK1);
  const clickAt = (c: number) => (c === CLICKS_DESK1[0] ? AT.navStudents : c === CLICKS_DESK1[1] ? AT.searchBox : AT.firstRow);

  return (
    <Frame
      opacity={enter * (1 - exit)}
      shift={{ x: -50 * exit, y: 36 * (1 - enter) }}
      cam={cam}
      title={nav === "dashboard" ? "Dashboard" : "Students"}
    >
      <AppShell
        role="admin"
        active={nav}
        navRing={{ key: "students", o: env(t, 7150, 7900) }}
        overlay={
          <>
            <Ripples t={t} clicks={CLICKS_DESK1} at={clickAt} />
            <Cursor x={cur.x} y={cur.y} press={press} o={span(t, 4300, 4600) * (1 - span(t, 13600, 14000))} />
          </>
        }
      >
        {showDash && (
          <DashboardPage
            uid="sdt-dash"
            p={span(t, 3200, 5000)}
            style={pageStyle(dashO)}
            rings={{ fees: env(t, 5000, 6100), chart: env(t, 6300, 7100) }}
          />
        )}
        {showSearch && (
          <SearchPage
            uid="sdt-search"
            style={pageStyle(searchO)}
            query={typing ? query : ""}
            caret={caret}
            rows={rows}
            searchRing={env(t, 8300, 9500)}
            rowRing={{ index: 0, o: env(t, 10700, 11700) }}
            drawer={span(t, 11300, 11900)}
            drawerP={span(t, 11700, 13200)}
          />
        )}
      </AppShell>
    </Frame>
  );
}

function Desk2({ t }: { t: number }) {
  const [a, b] = T.desk2;
  const enter = easeOutCubic(span(t, a + 50, a + 650));
  const exit = easeInOutCubic(span(t, b - 450, b));
  const [S1, S2, S3] = [23450, 26650, 29550];
  const nav: NavKey = t < S1 ? "fees" : t < S2 ? "vehicles" : t < S3 ? "payroll" : "reports";

  const feesO = pageOut(t, S1);
  const vehO = pageIn(t, S1) * pageOut(t, S2);
  const payO = pageIn(t, S2) * pageOut(t, S3);
  const repO = pageIn(t, S3);
  // STU-24017's October fee: Due to Paid over this window; counted as recorded from its midpoint (the fees screen's
  // own switch), and from then the menu's Fees badge and Reports' unpaid fees follow it
  const paid = span(t, 21950, 22450);
  const recorded = paid >= 0.5;
  const badges = { fees: String(FEES_OCT.studentsDue - (recorded ? 1 : 0)) };

  const cur = path(
    [
      { t: 20800, x: 980, y: 660 },
      { t: 21800, ...AT.feePill },
      { t: 22500, ...AT.feePill },
      { t: 23350, ...AT.navVehicles },
      { t: 23700, ...AT.navVehicles },
      { t: 24700, ...AT.fuelBar },
      { t: 26000, ...AT.fuelBar },
      { t: 26550, ...AT.navPayroll },
      { t: 26900, ...AT.navPayroll },
      { t: 28450, ...AT.approve },
      { t: 28900, ...AT.approve },
      { t: 29450, ...AT.navReports },
      { t: 29900, ...AT.navReports },
      { t: 31000, ...AT.profit },
    ],
    t,
  );
  // Same framing as the dashboard zoom: no half-cut browser bar, the legend above the caption
  const cam = camera(
    [
      { t: 30600, s: 1, x: 1000, y: 480 },
      { t: 31500, s: 1.15, x: 1000, y: 480 },
    ],
    t,
  );
  const press = pressAt(t, CLICKS_DESK2);
  const clickAt = (c: number) =>
    c === CLICKS_DESK2[0] ? AT.feePill : c === CLICKS_DESK2[1] ? AT.navVehicles : c === CLICKS_DESK2[2] ? AT.navPayroll : c === CLICKS_DESK2[3] ? AT.approve : AT.navReports;
  const ringKey: NavKey | null = t >= 23000 && t < 23800 ? "vehicles" : t >= 26200 && t < 27000 ? "payroll" : t >= 29100 && t < 29900 ? "reports" : null;
  const ringO = ringKey === "vehicles" ? env(t, 23000, 23800) : ringKey === "payroll" ? env(t, 26200, 27000) : ringKey === "reports" ? env(t, 29100, 29900) : 0;

  return (
    <Frame opacity={enter * (1 - exit)} shift={{ x: 50 * (1 - enter), y: 0 }} cam={cam} title={nav[0].toUpperCase() + nav.slice(1)}>
      <AppShell
        role="admin"
        active={nav}
        navRing={ringKey ? { key: ringKey, o: ringO } : undefined}
        badges={badges}
        overlay={
          <>
            <Ripples t={t} clicks={CLICKS_DESK2} at={clickAt} />
            <Cursor x={cur.x} y={cur.y} press={press} o={span(t, 20800, 21100) * (1 - span(t, 32000, 32400))} />
          </>
        }
      >
        {feesO > 0 && (
          <FeesPage
            uid="sdt-fees"
            p={span(t, 19800, 21300)}
            style={pageStyle(feesO)}
            paid={paid}
            rowRing={env(t, 21700, 22700)}
            toast={env(t, 22250, 23450, 260)}
          />
        )}
        {vehO > 0 && (
          <VehiclesPage
            uid="sdt-veh"
            p={span(t, 23650, 25000)}
            style={pageStyle(vehO)}
            hover={{ index: 3, o: env(t, 24700, 26100) }}
            rowRing={{ index: 4, o: env(t, 25000, 26200) }}
          />
        )}
        {payO > 0 && <PayrollPage uid="sdt-pay" p={span(t, 26850, 28100)} style={pageStyle(payO)} approved={span(t, 28550, 28700)} ring={env(t, 28200, 29000)} />}
        {repO > 0 && (
          <ReportsPage uid="sdt-rep" p={span(t, 29750, 31300)} style={pageStyle(repO)} ring={env(t, 31200, 32400)} recorded={recorded ? FEE_ROLL[0].fee : 0} />
        )}
      </AppShell>
    </Frame>
  );
}

/** The desktop frame on the stage, with its camera */
function Frame({
  children,
  opacity,
  shift,
  cam,
  title,
}: {
  children: React.ReactNode;
  opacity: number;
  shift: { x: number; y: number };
  cam: { s: number; x: number; y: number };
  title: string;
}) {
  // Frame: 1000 px wide on the stage (scale 0.78125), so the app's (x, y) is at (140 + x k, 24 + (40 + y) k)
  const k = 1000 / 1280;
  const ox = cam.x * k;
  const oy = (40 + cam.y) * k;
  return (
    <div
      className={tr.desk}
      style={{
        opacity,
        transformOrigin: `${ox}px ${oy}px`,
        transform: `translate(${shift.x}px, ${shift.y}px) scale(${cam.s})`,
      }}
    >
      <DesktopFrame title={title}>{children}</DesktopFrame>
    </div>
  );
}

function PhoneScene({ t }: { t: number }) {
  const [a, b] = T.phone;
  const enter = easeOutCubic(span(t, a + 50, a + 650));
  const exit = easeInOutCubic(span(t, b - 400, b));
  const states: StopState[][] = DRIVER_DAY.stops.map((s) => s.students.map(() => "wait" as StopState));
  for (const tap of TAPS) if (t >= tap.t + 60) states[tap.stop][tap.idx] = tap.to;
  const keys: Key[] = [{ t: 15300, x: 300, y: 820 }];
  for (const tap of TAPS) {
    keys.push({ t: tap.t - 60, x: tap.x, y: tap.y });
    keys.push({ t: tap.t + 160, x: tap.x, y: tap.y });
  }
  keys.push({ t: 19300, x: 220, y: 700 });
  const cur = path(keys, t);
  const scroll = SCROLL.by * easeInOutCubic(span(t, SCROLL.a, SCROLL.b));
  const clicks = TAPS.map((x) => x.t);
  const press = pressAt(t, clicks);
  const pressed = TAPS.find((x) => Math.abs(t - x.t - 60) < 140);
  const textIn = easeOutCubic(span(t, a + 250, a + 950));

  return (
    <div className={tr.phoneScene} style={{ opacity: enter * (1 - exit) }}>
      <div className={tr.phoneText} style={{ opacity: textIn, transform: `translateY(${(1 - textIn) * 18}px)` }}>
        <p className={tr.kicker}>On the driver&apos;s phone</p>
        <p className={tr.big}>Each stop, in order.</p>
        <p className={tr.body}>One tap marks a student picked up or absent. The office sees it at once.</p>
      </div>
      <div className={tr.phone} style={{ transform: `translateY(${(1 - enter) * 60 - exit * 30}px)` }}>
        <PhoneFrame>
          <DriverDayScreen
            states={states}
            visible={DRIVER_DAY.stops.length}
            scroll={scroll}
            press={pressed ? { stop: pressed.stop, o: press } : undefined}
            overlay={
              <>
                <Ripples t={t} clicks={clicks} at={(c) => TAPS.find((x) => x.t === c) ?? { x: 0, y: 0 }} />
                <Cursor touch x={cur.x} y={cur.y} press={press} o={span(t, 15300, 15600) * (1 - span(t, 19050, 19350))} />
              </>
            }
          />
        </PhoneFrame>
      </div>
    </div>
  );
}

function TitleCard({ t }: { t: number }) {
  const [, b] = T.title;
  const m = easeOutCubic(span(t, 150, 850));
  const w = easeOutCubic(span(t, 450, 1150));
  const l = easeOutCubic(span(t, 800, 1500));
  const out = easeInOutCubic(span(t, b - 450, b - 50));
  return (
    <div className={tr.card} style={{ opacity: 1 - out, transform: `translateY(${-10 * out}px)` }}>
      <div className={tr.titleMark} style={{ opacity: m, transform: `scale(${0.85 + 0.15 * m})` }}>
        <Mark size={72} />
      </div>
      <p className={tr.titleName} style={{ opacity: w, transform: `translateY(${(1 - w) * 16}px)` }}>
        SafarDesk
      </p>
      <p className={tr.titleLine} style={{ opacity: l, transform: `translateY(${(1 - l) * 14}px)` }}>
        Student and Driver Management Platform
      </p>
    </div>
  );
}

function EndCard({ t }: { t: number }) {
  const [a] = T.end;
  const x = easeOutCubic(span(t, a + 200, a + 900));
  const y = easeOutCubic(span(t, a + 600, a + 1300));
  const z = easeOutCubic(span(t, a + 1000, a + 1700));
  return (
    <div className={tr.card} style={{ opacity: span(t, a + 50, a + 400) }}>
      <p className={tr.endBig} style={{ opacity: x, transform: `translateY(${(1 - x) * 16}px)` }}>
        Everything can be customised.
      </p>
      <p className={tr.endBy} style={{ opacity: y, transform: `translateY(${(1 - y) * 14}px)` }}>
        Built by Marketlube.
      </p>
      <p className={tr.endUrl} style={{ opacity: z }}>
        marketlube.in
      </p>
    </div>
  );
}

/* ———————————————— The stage ———————————————— */

export function TransportTour({ t, className }: { t: number; className?: string }) {
  const time = Math.max(0, Math.min(TOUR_DURATION, t));
  const cap = CAPTIONS.find((c) => time >= c.a - 300 && time < c.b + 300);
  const capO = cap ? env(time, cap.a - 300, cap.b + 300, 300) : 0;
  const on = (r: readonly [number, number]) => time >= r[0] && time <= r[1];

  return (
    <div
      className={[tr.stage, className].filter(Boolean).join(" ")}
      role="img"
      aria-label="SafarDesk product tour with sample data: the dashboard, student search, a student's record, the driver's phone, fees, vehicles, payroll and reports."
    >
      {on(T.title) && <TitleCard t={time} />}
      {on(T.desk1) && <Desk1 t={time} />}
      {on(T.phone) && <PhoneScene t={time} />}
      {on(T.desk2) && <Desk2 t={time} />}
      {on(T.end) && <EndCard t={time} />}
      {cap && (
        <p className={tr.caption} style={{ opacity: capO, transform: `translate(-50%, ${(1 - capO) * 8}px)` }}>
          {cap.text}
        </p>
      )}
      <span className={tr.sample}>Sample data</span>
    </div>
  );
}
