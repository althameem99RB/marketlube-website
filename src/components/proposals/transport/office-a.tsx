/**
 * Office screens, part 1: the admin dashboard, student search (with a
 * student's record in a side sheet, used by the tour) and vehicles.
 * Each is the content of the desktop app (kit AppShell) and takes `p`, its
 * intro progress (counters and charts), plus optional tour states.
 */
import type { CSSProperties } from "react";
import {
  ArrowUpRight,
  Bus,
  Download,
  Fuel,
  GraduationCap,
  IdCard,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sunrise,
  Sunset,
  Wallet,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { AreaChart, Bars, Donut, Spark } from "./charts";
import {
  ALERTS,
  ATTENDANCE_TODAY,
  BUSES,
  EXPENSES_OCT,
  FEES_BY_WEEK,
  FEES_OCT,
  FLEET,
  FUEL_BY_BUS,
  FUEL_OCT,
  ROUTE_NAMES,
  SALMIYA,
  SALMIYA_TOTAL,
  SPARK,
  STUDENTS_TOTAL,
  TODAY,
  TRIPS_TODAY,
  sum,
  type BusState,
} from "./data";
import { countUp, easeOutCubic, kwd, num, span } from "./format";
import { Btn, Card, FeePill, IconTile, Money, PageHead, Pill, Skel, cx, dataClass, ringStyle, tintClass } from "./kit";
import { RecordBody } from "./phone";
import s from "./sd.module.css";

type PageProps = { uid: string; p?: number; style?: CSSProperties };

/* ———————————————— Admin dashboard ———————————————— */

function Kpi({
  uid,
  tint,
  icon,
  label,
  value,
  note,
  spark,
  color,
  p,
  ring,
}: {
  uid: string;
  tint: "sky" | "mint" | "lavender" | "butter" | "peach";
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
  note: string;
  spark: number[];
  color: string;
  p: number;
  ring?: number;
}) {
  return (
    <div className={cx(s.kpi, tintClass(tint))} style={ringStyle(ring)}>
      <div className={s.kpiTop}>
        <IconTile icon={icon} tint="white" size={34} />
        <span className={s.kpiLabel}>{label}</span>
      </div>
      <div className={s.kpiBottom}>
        <div>
          <div className={s.kpiValue}>{value}</div>
          <div className={s.kpiNote}>{note}</div>
        </div>
        <Spark uid={uid} values={spark} w={74} h={34} color={color} p={span(p, 0.15, 0.9)} />
      </div>
    </div>
  );
}

/** The tour's per-part intro progress (each 0 to 1; any left out follows `p`) */
export type DashboardParts = { kpi?: readonly [number, number, number, number]; fees?: number; chart?: number; donut?: number; trips?: number };

export function DashboardPage({
  uid,
  p = 1,
  style,
  rings,
  parts,
}: PageProps & { rings?: { fees?: number; chart?: number; alerts?: number; attendance?: number }; parts?: DashboardParts }) {
  const k = parts?.kpi ?? [p, p, p, p];
  const pf = parts?.fees ?? p;
  const pc = parts?.chart ?? p;
  const pd = parts?.donut ?? p;
  const pt = parts?.trips ?? p;
  const cnt = (x: number) => span(x, 0, 0.75);
  /** In the tour, a figure whose moment hasn't come yet is a soft bar, never a zero */
  const sk = (x: number) => parts !== undefined && x <= 0;
  const pct = (ATTENDANCE_TODAY.present / STUDENTS_TOTAL) * 100;
  return (
    <div className={s.page} style={style}>
      <PageHead
        title="Dashboard"
        sub={`${TODAY.long}. Here is your fleet today.`}
        actions={
          <>
            <Btn icon={Download}>Export</Btn>
            <Btn primary icon={Plus}>
              Add student
            </Btn>
          </>
        }
      />
      <div className={s.kpis}>
        <Kpi
          uid={`${uid}-k1`}
          tint="sky"
          icon={GraduationCap}
          label="Students"
          value={sk(k[0]) ? <Skel w={72} h={30} /> : num(Math.round(countUp(STUDENTS_TOTAL, cnt(k[0]))))}
          note="12 joined this month"
          spark={SPARK.students}
          color="#2F6FE4"
          p={k[0]}
        />
        <Kpi
          uid={`${uid}-k2`}
          tint="mint"
          icon={Bus}
          label="Vehicles on route"
          value={
            sk(k[1]) ? (
              <Skel w={88} h={30} />
            ) : (
              <>
                {Math.round(countUp(FLEET.onRoute, cnt(k[1])))}
                <span className={s.kpiOf}> of {FLEET.total}</span>
              </>
            )
          }
          note={`${FLEET.standby} on standby`}
          spark={SPARK.onRoute}
          color="#14A38B"
          p={k[1]}
        />
        <Kpi
          uid={`${uid}-k3`}
          tint="lavender"
          icon={Wrench}
          label="In the workshop"
          value={sk(k[2]) ? <Skel w={40} h={30} /> : Math.round(countUp(FLEET.workshop, cnt(k[2])))}
          note="Bus 16 back on Sunday"
          spark={SPARK.workshop}
          color="#7A5AF8"
          p={k[2]}
        />
        <Kpi
          uid={`${uid}-k4`}
          tint="butter"
          icon={Fuel}
          label="Fuel this month"
          value={sk(k[3]) ? <Skel w={120} h={30} /> : <Money size="m" value={kwd(countUp(FUEL_OCT.kwd, cnt(k[3])))} />}
          note={`${num(FUEL_OCT.litres)} litres`}
          spark={SPARK.fuel}
          color="#D98A0B"
          p={k[3]}
        />
      </div>
      <div className={s.dashGrid}>
        <div className={s.col}>
          <Card
            className={s.grow}
            title="Fees collected by week"
            sub="Last 8 weeks, in KWD"
            action={
              <div className={s.feeStats}>
                <div className={s.feeStat} style={ringStyle(rings?.fees)}>
                  <span className={s.feeStatLabel}>
                    <i className={s.dot} style={{ background: "#14A38B" }} />
                    Collected in October
                  </span>
                  {sk(pf) ? <Skel w={120} h={24} /> : <Money size="m" value={kwd(countUp(FEES_OCT.collected, cnt(pf)))} />}
                </div>
                <div className={s.feeStat}>
                  <span className={s.feeStatLabel}>
                    <i className={s.dot} style={{ background: "#F2714A" }} />
                    Due in October
                  </span>
                  {sk(pf) ? <Skel w={110} h={24} /> : <Money size="m" value={kwd(countUp(FEES_OCT.due, cnt(pf)))} />}
                </div>
              </div>
            }
          >
            <div className={s.chartWrap} style={ringStyle(rings?.chart)}>
              <AreaChart
                uid={`${uid}-area`}
                data={FEES_BY_WEEK}
                w={612}
                h={196}
                max={12000}
                ticks={[0, 4000, 8000, 12000]}
                tickLabel={(v) => (v === 0 ? "0" : `${v / 1000}k`)}
                tag={`This week: KWD ${kwd(FEES_BY_WEEK[FEES_BY_WEEK.length - 1].value)}`}
                p={span(pc, 0.12, 1)}
                label={`Fees collected by week, in KWD: ${FEES_BY_WEEK.map((d) => `${d.label} ${kwd(d.value)}`).join(", ")}`}
              />
            </div>
          </Card>
          <Card title="Today's trips">
            <div className={s.trips}>
              <div className={cx(s.trip, tintClass("butter"))}>
                <IconTile icon={Sunrise} tint="white" size={34} />
                <div className={s.tripBody}>
                  <div className={s.tripRow}>
                    <span className={s.tripName}>Morning pickup</span>
                    <span className={s.tripCount}>
                      {sk(pt) ? <Skel w={76} h={14} /> : `${Math.round(countUp(TRIPS_TODAY.morning.done, cnt(pt)))} of ${TRIPS_TODAY.morning.total} done`}
                    </span>
                  </div>
                  <div className={s.track}>
                    <i className={s.trackFill} style={{ width: `${100 * easeOutCubic(span(pt, 0.1, 0.8))}%`, background: "#14A38B" }} />
                  </div>
                  <span className={s.tripNote}>{TRIPS_TODAY.morning.onTime} on time, 2 a few minutes late</span>
                </div>
              </div>
              <div className={cx(s.trip, tintClass("lavender"))}>
                <IconTile icon={Sunset} tint="white" size={34} />
                <div className={s.tripBody}>
                  <div className={s.tripRow}>
                    <span className={s.tripName}>Afternoon drop</span>
                    <span className={s.tripCount}>Starts {TRIPS_TODAY.afternoon.starts}</span>
                  </div>
                  <div className={s.track}>
                    <i className={s.trackFill} style={{ width: "0%" }} />
                  </div>
                  <span className={s.tripNote}>{TRIPS_TODAY.afternoon.total} trips planned</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
        <div className={s.col}>
          <Card title="Attendance today" sub={`${TODAY.short}, ${STUDENTS_TOTAL} students`} className={s.donutCard}>
            <div className={s.donutRow} style={ringStyle(rings?.attendance)}>
              <Donut
                size={118}
                thickness={15}
                p={span(pd, 0.2, 1)}
                label={`Attendance today: ${ATTENDANCE_TODAY.present} present, ${ATTENDANCE_TODAY.absent} absent, ${ATTENDANCE_TODAY.leave} on leave`}
                segments={[
                  { value: ATTENDANCE_TODAY.present, color: "#14A38B" },
                  { value: ATTENDANCE_TODAY.absent, color: "#F2714A" },
                  { value: ATTENDANCE_TODAY.leave, color: "#F5A524" },
                ]}
              >
                <span>
                  <span className={s.donutValue}>{sk(pd) ? <Skel w={58} h={22} /> : `${countUp(pct, cnt(pd)).toFixed(1)}%`}</span>
                  <span className={s.donutLabel}>present</span>
                </span>
              </Donut>
              <ul className={s.legend}>
                {[
                  { label: "Present", value: ATTENDANCE_TODAY.present, color: "#14A38B" },
                  { label: "Absent", value: ATTENDANCE_TODAY.absent, color: "#F2714A" },
                  { label: "On leave", value: ATTENDANCE_TODAY.leave, color: "#F5A524" },
                ].map((l) => (
                  <li key={l.label} className={s.legendRow}>
                    <i className={s.dot} style={{ background: l.color }} />
                    <span className={s.legendLabel}>{l.label}</span>
                    <span className={s.legendValue}>{sk(pd) ? <Skel w={26} h={14} /> : Math.round(countUp(l.value, cnt(pd)))}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
          <Card title="Alerts" action={<Pill tint="rose">4 new</Pill>} className={s.grow}>
            <ul className={s.alerts} style={ringStyle(rings?.alerts)}>
              {ALERTS.slice(0, 3).map((a) => (
                <li key={a.title} className={s.alert}>
                  <IconTile icon={a.icon === "wrench" ? Wrench : a.icon === "id" ? IdCard : a.icon === "shield" ? ShieldCheck : Wallet} tint={a.tint} size={34} />
                  <span className={s.alertText}>
                    <span className={s.alertTitle}>{a.title}</span>
                    <span className={s.alertNote}>{a.note}</span>
                  </span>
                  <ArrowUpRight aria-hidden className={s.alertGo} strokeWidth={2} />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ———————————————— Student search ———————————————— */

export function SearchPage({
  uid,
  p = 1,
  style,
  query = "Salmiya",
  caret = false,
  rows = SALMIYA.length,
  searchRing,
  rowRing,
  drawer = 0,
  drawerP = 1,
  recScroll = 0,
  recFees = 1,
}: PageProps & {
  query?: string;
  caret?: boolean;
  /** How many result rows show (fractional: the next one is fading in) */
  rows?: number;
  searchRing?: number;
  rowRing?: { index: number; o: number };
  /** The student's record sliding in from the right, 0 to 1 */
  drawer?: number;
  drawerP?: number;
  /** Tour: the record scrolled up by this many design pixels, and its fee months landing (0 to 1) */
  recScroll?: number;
  recFees?: number;
}) {
  const typing = query.length > 0;
  // the area filter and its results come in once the whole area name is in the box (the tour types it a letter at a time)
  const found = query.trim().toLowerCase() === "salmiya";
  const shown = found ? rows : 0;
  return (
    <div className={s.page} style={style}>
      <PageHead
        title="Students"
        sub={`${STUDENTS_TOTAL} students on ${FLEET.onRoute} routes`}
        actions={
          <>
            <Btn icon={Download}>Export</Btn>
            <Btn primary icon={Plus}>
              Add student
            </Btn>
          </>
        }
      />
      <Card>
        <div className={cx(s.bigSearch, (caret || !!searchRing) && s.bigSearchOn)} style={ringStyle(searchRing)}>
          <Search aria-hidden className={s.bigSearchIcon} strokeWidth={2} />
          <span className={cx(s.bigSearchText, !typing && s.placeholder)}>
            {/* an empty box: the caret waits at its start, before the placeholder */}
            {caret && !typing && <i className={s.caret} style={{ marginLeft: 0, marginRight: "calc(var(--sdpx) * 3)" }} />}
            {typing ? query : "Search by student ID, area or route"}
            {caret && typing && <i className={s.caret} />}
          </span>
          <span className={s.bigSearchHint}>ID, area or route</span>
        </div>
        <div className={s.filters}>
          <span className={cx(s.filter, found && s.filterOn)}>
            Area: {found ? "Salmiya" : "All"}
            {found && <X aria-hidden className={s.filterX} strokeWidth={2.4} />}
          </span>
          <span className={s.filter}>Route: All</span>
          <span className={s.filter}>Bus: All</span>
          <span className={s.filter}>Fees: All</span>
          <span className={s.filterMore}>
            <SlidersHorizontal aria-hidden className={s.filterIcon} strokeWidth={2} />
            More filters
          </span>
        </div>
      </Card>
      <Card
        className={s.grow}
        title={found ? `${SALMIYA.length} of ${SALMIYA_TOTAL} students in Salmiya` : "All students"}
        sub="Sorted by student ID"
        pad
      >
        {!found ? (
          <div className={s.empty}>
            <span className={s.emptyIcon} aria-hidden>
              <Search strokeWidth={2} />
            </span>
            <span className={s.emptyTitle}>Type a student ID, an area or a route</span>
            <span className={s.muted}>For example STU-24017, Salmiya or R-04</span>
          </div>
        ) : (
        <table className={cx(s.table, s.dense)}>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Address</th>
              <th>Route</th>
              <th>Bus</th>
              <th>Pickup</th>
              <th>Drop</th>
              <th>This month</th>
              <th>Fees</th>
            </tr>
          </thead>
          <tbody>
            {SALMIYA.map((r, i) => {
              const o = easeOutCubic(Math.max(0, Math.min(1, shown - i)));
              return (
                <tr
                  key={r.id}
                  style={{
                    opacity: o,
                    transform: o < 1 ? `translateY(calc(var(--sdpx) * ${(1 - o) * 8}))` : undefined,
                    ...(rowRing && rowRing.index === i ? { background: `rgb(52 72 232 / ${0.07 * rowRing.o})` } : {}),
                  }}
                >
                  <td>
                    <span className={s.idCell}>
                      <span className={cx(s.idDot, tintClass(i % 3 === 0 ? "sky" : i % 3 === 1 ? "lavender" : "mint"))} aria-hidden>
                        <GraduationCap strokeWidth={2} />
                      </span>
                      <span className={s.strong}>{r.id}</span>
                    </span>
                  </td>
                  <td>
                    Block {r.block}, Street {r.street}, {r.area}
                  </td>
                  <td>
                    {r.route} <span className={s.muted}>{ROUTE_NAMES[r.route]}</span>
                  </td>
                  <td>{r.bus}</td>
                  <td className={s.num}>{r.pickup}</td>
                  <td className={s.num}>{r.drop}</td>
                  <td>
                    <span className={s.attCell}>
                      <span className={s.miniTrack}>
                        <i style={{ width: `${(r.present / 6) * 100}%`, background: r.present === 6 ? "#14A38B" : r.present >= 5 ? "#5B8DEF" : "#F5A524" }} />
                      </span>
                      {r.present} of 6 days
                    </span>
                  </td>
                  <td>
                    <FeePill state={r.fee} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        )}
      </Card>
      {drawer > 0 && (
        <>
          <div className={s.scrim} style={{ opacity: drawer }} />
          <div className={s.drawer} style={{ transform: `translateX(${(1 - easeOutCubic(drawer)) * 104}%)` }}>
            <div className={s.drawerHead}>
              <span>
                <span className={s.drawerTitle}>Student record</span>
                <span className={s.drawerSub}>Opened from search</span>
              </span>
              <span className={s.drawerClose} aria-hidden>
                <X strokeWidth={2} />
              </span>
            </div>
            <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}>
              <div style={recScroll ? { transform: `translateY(calc(var(--sdpx) * ${-recScroll}))` } : undefined}>
                <RecordBody uid={`${uid}-rec`} p={drawerP} feesP={recFees} variant="sheet" />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/* ———————————————— Vehicles ———————————————— */

const BUS_STATE: Record<BusState, { label: string; tint: "sky" | "lavender" | "butter" | "rose" }> = {
  route: { label: "On route", tint: "sky" },
  workshop: { label: "In the workshop", tint: "lavender" },
  due: { label: "Service due", tint: "butter" },
  overdue: { label: "Service overdue", tint: "rose" },
};

export function VehiclesPage({
  uid,
  p = 1,
  style,
  hover,
  rowRing,
  parts,
}: PageProps & { hover?: { index: number; o: number }; rowRing?: { index: number; o: number }; parts?: { fuel?: number; costs?: number } }) {
  const pf = parts?.fuel ?? p;
  const pe = parts?.costs ?? p;
  const c = span(pe, 0, 0.75);
  const total = sum(EXPENSES_OCT);
  const max = Math.max(...FUEL_BY_BUS.map((d) => d.value));
  const hi = FUEL_BY_BUS.findIndex((d) => d.value === max);
  return (
    <div className={s.page} style={style}>
      <PageHead
        title="Vehicles"
        sub={`${FLEET.total} buses: ${FLEET.onRoute} on route, ${FLEET.workshop} in the workshop, ${FLEET.standby} on standby`}
        actions={
          <>
            <Btn icon={Plus}>Add expense</Btn>
            <Btn primary icon={Plus}>
              Add vehicle
            </Btn>
          </>
        }
      />
      <div className={s.splitR}>
        <Card
          title="Fleet"
          sub="Service dates and who drives each bus"
          action={
            <div className={s.seg}>
              <span className={cx(s.segItem, s.segOn)}>All {FLEET.total}</span>
              <span className={s.segItem}>On route {FLEET.onRoute}</span>
              <span className={s.segItem}>Service due 2</span>
            </div>
          }
          className={s.grow}
        >
          <table className={s.table}>
            <thead>
              <tr>
                <th>Bus</th>
                <th>Seats</th>
                <th>Driver</th>
                <th>Route</th>
                <th>Last service</th>
                <th>Next service</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {BUSES.map((b, i) => (
                <tr key={b.bus} style={rowRing && rowRing.index === i ? { background: `rgb(52 72 232 / ${0.07 * rowRing.o})` } : undefined}>
                  <td>
                    <span className={s.idCell}>
                      <span className={cx(s.idDot, tintClass(BUS_STATE[b.state].tint))} aria-hidden>
                        <Bus strokeWidth={2} />
                      </span>
                      <span className={s.strong}>{b.bus}</span>
                    </span>
                  </td>
                  <td className={s.num}>{b.seats}</td>
                  <td>{b.driver}</td>
                  <td>{b.route}</td>
                  <td className={s.num}>{b.last}</td>
                  <td className={s.num}>{b.next}</td>
                  <td>
                    <span style={rowRing && rowRing.index === i ? { ...ringStyle(rowRing.o), borderRadius: "999px", display: "inline-flex" } : undefined}>
                      <Pill tint={BUS_STATE[b.state].tint}>{BUS_STATE[b.state].label}</Pill>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={s.tableFoot}>Showing {BUSES.length} of 60 buses</p>
        </Card>
        <div className={s.col}>
          <Card title="Fuel by bus" sub="Litres by bus number, 1 to 8 October">
            <Bars
              data={FUEL_BY_BUS.map((d) => ({ ...d, label: d.label.replace("Bus ", "") }))}
              w={262}
              h={196}
              max={260}
              barW={16}
              p={span(pf, 0.1, 1)}
              highlight={[hi]}
              valueLabel={(v) => String(v)}
              label={`Fuel by bus this month, litres: ${FUEL_BY_BUS.map((d) => `${d.label} ${d.value}`).join(", ")}`}
              hover={hover ? { index: hover.index, o: hover.o, text: `${FUEL_BY_BUS[hover.index].label}: ${FUEL_BY_BUS[hover.index].value} L` } : undefined}
            />
          </Card>
          <Card title="Expenses this month" className={s.grow}>
            {parts?.costs === 0 ? <Skel w={150} h={34} /> : <Money value={kwd(countUp(total, c))} className={s.bigMoney} />}
            <div className={s.stack} aria-hidden>
              {EXPENSES_OCT.map((e) => (
                <i key={e.label} className={dataClass(e.tint)} style={{ width: `${(e.value / total) * 100 * easeOutCubic(span(pe, 0.2, 0.9))}%` }} />
              ))}
            </div>
            <ul className={s.expList}>
              {EXPENSES_OCT.map((e) => (
                <li key={e.label}>
                  <i className={cx(s.sq, dataClass(e.tint))} />
                  <span className={s.expLabel}>{e.label}</span>
                  <span className={s.expValue}>{kwd(e.value)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
