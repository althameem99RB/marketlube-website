/**
 * Office screens, part 2: fees, payroll and reports. Same contract as
 * office-a: the content of the desktop app, `p` for the intro, and
 * optional tour states (a Due fee turning Paid, payroll approved).
 */
import type { CSSProperties } from "react";
import { BadgeCheck, CalendarDays, CircleCheck, Download, FileSpreadsheet, Printer, Wallet } from "lucide-react";
import { Bars } from "./charts";
import { FEES_OCT, FEE_ROLL, FLEET, OUTSTANDING, PAYROLL, REPORT_SEP, STUDENTS_TOTAL, sum, type Tint } from "./data";
import { countUp, easeOutCubic, kwd, span } from "./format";
import { Btn, Card, FeePill, IconTile, Money, PageHead, Pill, cx, dataClass, ringStyle, tintClass } from "./kit";
import s from "./sd.module.css";

type PageProps = { uid: string; p?: number; style?: CSSProperties };

function Tile({ tint, label, value, note, ring }: { tint: Tint | "white"; label: string; value: React.ReactNode; note: string; ring?: number }) {
  return (
    <div className={cx(s.tile, tint === "white" ? s.tileWhite : tintClass(tint))} style={ringStyle(ring)}>
      <span className={s.tileLabel}>{label}</span>
      <span className={s.tileValue}>{value}</span>
      <span className={s.tileNote}>{note}</span>
    </div>
  );
}

/* ———————————————— Fees ———————————————— */

export function FeesPage({
  uid: _uid,
  p = 1,
  style,
  paid = 0,
  rowRing,
  toast = 0,
}: PageProps & {
  /** STU-24017's October fee being recorded: 0 Due, 1 Paid */
  paid?: number;
  rowRing?: number;
  toast?: number;
}) {
  const c = span(p, 0, 0.75);
  const done = paid >= 0.5;
  const fee = FEE_ROLL[0].fee;
  const collected = FEES_OCT.collected + fee * easeOutCubic(span(paid, 0.5, 1));
  const due = FEES_OCT.due - fee * easeOutCubic(span(paid, 0.5, 1));
  return (
    <div className={s.page} style={style}>
      <PageHead
        title="Fees"
        sub={`October 2026, ${STUDENTS_TOTAL} students`}
        actions={
          <>
            <Btn icon={Printer}>Print reminders</Btn>
            <Btn primary icon={Wallet}>
              Record payment
            </Btn>
          </>
        }
      />
      <div className={s.tiles4}>
        <Tile tint="white" label="Billed for October" value={<Money size="m" value={kwd(countUp(FEES_OCT.billed, c))} />} note={`${STUDENTS_TOTAL} students`} />
        <Tile
          tint="mint"
          label="Collected"
          value={<Money size="m" value={kwd(countUp(collected, c))} />}
          note={`${FEES_OCT.studentsPaid + (done ? 1 : 0)} students paid`}
        />
        <Tile tint="peach" label="Due this month" value={<Money size="m" value={kwd(countUp(due, c))} />} note={`${FEES_OCT.studentsDue - (done ? 1 : 0)} students`} />
        <Tile tint="rose" label="Older dues" value={<Money size="m" value={kwd(countUp(FEES_OCT.olderDues, c))} />} note="September and before" />
      </div>
      <div className={s.splitR}>
        <Card title="Monthly fee roll" sub="Route R-04 and R-05, Salmiya" className={s.grow}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Student ID</th>
                <th>Route</th>
                <th className={s.right}>Monthly fee</th>
                <th>Sep</th>
                <th>Oct</th>
                <th>Paid on</th>
                <th>Method</th>
              </tr>
            </thead>
            <tbody>
              {FEE_ROLL.map((r, i) => {
                const first = i === 0;
                const oct = first ? (done ? "paid" : "due") : r.oct;
                return (
                  <tr key={r.id} style={first && rowRing ? { background: `rgb(52 72 232 / ${0.07 * rowRing})` } : undefined}>
                    <td className={s.strong}>{r.id}</td>
                    <td>{r.route}</td>
                    <td className={cx(s.num, s.right)}>{kwd(r.fee)}</td>
                    <td>
                      <FeePill state={r.sep} />
                    </td>
                    <td>
                      <span
                        className={s.pillSwap}
                        style={first && rowRing ? { ...ringStyle(rowRing), borderRadius: "999px" } : undefined}
                      >
                        {first ? (
                          <>
                            <span style={{ opacity: 1 - span(paid, 0.35, 0.65) }}>
                              <FeePill state="due" />
                            </span>
                            <span className={s.pillOver} style={{ opacity: span(paid, 0.35, 0.65) }}>
                              <FeePill state="paid" />
                            </span>
                          </>
                        ) : (
                          <FeePill state={oct} />
                        )}
                      </span>
                    </td>
                    <td className={s.num}>{first ? (done ? "8 Oct" : "") : r.paidOn}</td>
                    <td>{first ? (done ? "Cash" : <span className={s.muted}>Not paid</span>) : r.method || <span className={s.muted}>Not paid</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className={s.tableFoot}>Showing 7 of 92 students on these routes</p>
        </Card>
        <Card title="Fees due" sub="Who has months unpaid" className={s.grow}>
          <ul className={s.dueList}>
            {OUTSTANDING.map((o) => {
              const gone = o.id === "STU-24017" ? easeOutCubic(span(paid, 0.55, 1)) : 0;
              return (
                <li key={o.id} className={s.dueRow} style={gone ? { opacity: 1 - gone * 0.65 } : undefined}>
                  <span className={s.dueText}>
                    <span className={s.strong}>{o.id}</span>
                    <span className={s.muted}>{o.months}</span>
                  </span>
                  <Pill tint={o.count >= 3 ? "rose" : o.count === 2 ? "peach" : "butter"}>
                    {o.count} {o.count === 1 ? "month" : "months"}
                  </Pill>
                  <span className={s.dueAmt}>{kwd(o.amount)}</span>
                </li>
              );
            })}
          </ul>
          <div className={s.dueFoot}>
            <Btn icon={Printer}>Print the reminder list</Btn>
            <span className={s.muted}>One reminder per family, ready to hand out</span>
          </div>
        </Card>
      </div>
      {toast > 0 && (
        <div className={s.toast} style={{ opacity: toast, transform: `translate(-50%, calc(var(--sdpx) * ${(1 - toast) * -10}))` }}>
          <span className={s.toastIcon} aria-hidden>
            <CircleCheck strokeWidth={2.2} />
          </span>
          <span>
            <span className={s.toastTitle}>Payment recorded</span>
            <span className={s.toastNote}>STU-24017, October, KWD 30.000, cash</span>
          </span>
        </div>
      )}
    </div>
  );
}

/* ———————————————— Payroll ———————————————— */

export function PayrollPage({
  uid: _uid,
  p = 1,
  style,
  approved = 0,
  ring,
  roles,
}: PageProps & { approved?: number; ring?: number; /** Tour: each role's bar (drivers, attendants, office), 0 to 1 */ roles?: readonly [number, number, number] }) {
  const c = span(p, 0, 0.75);
  const rp = roles ?? [p, p, p];
  const gross = PAYROLL.basic + PAYROLL.allowances;
  const isOn = approved >= 0.5;
  const maxRole = Math.max(...PAYROLL.byRole.map((r) => r.net));
  return (
    <div className={s.page} style={style}>
      <PageHead
        title="Payroll"
        sub={`October 2026, pay day ${PAYROLL.payDay}`}
        actions={
          <>
            <span className={s.months}>
              {PAYROLL.months.map((m) => (
                <span key={m.month} className={s.monthChip}>
                  {m.month}
                  {m.state === "paid" ? (
                    <Pill tint="mint">Paid</Pill>
                  ) : isOn ? (
                    <Pill tint="sky">Approved</Pill>
                  ) : (
                    <Pill tint="lavender">Draft</Pill>
                  )}
                </span>
              ))}
            </span>
            <Btn icon={Download}>Payslips</Btn>
            <span style={ringStyle(ring)} className={s.btnWrap}>
              <Btn primary icon={isOn ? BadgeCheck : CircleCheck}>
                {isOn ? "Approved" : "Approve payroll"}
              </Btn>
            </span>
          </>
        }
      />
      <div className={s.tiles4}>
        <Tile tint="sky" label="Staff" value={<span className={s.tileBig}>{Math.round(countUp(PAYROLL.staff, c))}</span>} note={PAYROLL.byRole.map((r) => `${r.count} ${r.role === "Bus attendants" ? "attendants" : r.role.toLowerCase()}`).join(", ")} />
        <Tile tint="white" label="Basic and allowances" value={<Money size="m" value={kwd(countUp(gross, c))} />} note={`Basic ${kwd(PAYROLL.basic)}, allowances ${kwd(PAYROLL.allowances)}`} />
        <Tile tint="rose" label="Deductions" value={<Money size="m" value={kwd(countUp(PAYROLL.deductions, c))} />} note="Advances and unpaid leave" />
        <Tile tint="mint" label="Net pay" value={<Money size="m" value={kwd(countUp(PAYROLL.net, c))} />} note={isOn ? "Approved, ready to pay" : "Draft, check and approve"} />
      </div>
      <div className={s.splitR}>
        <Card title="Staff pay" sub="By role and staff ID" className={s.grow}>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Staff ID</th>
                <th>Role</th>
                <th className={s.right}>Basic</th>
                <th className={s.right}>Allowances</th>
                <th className={s.right}>Deductions</th>
                <th className={s.right}>Net</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {PAYROLL.rows.map((r) => {
                const net = r.basic + r.allow - r.ded;
                const tint: Tint = r.role === "Driver" ? "sky" : r.role === "Bus attendant" ? "mint" : "lavender";
                const check = r.id === "DRV-025" && !isOn;
                return (
                  <tr key={r.id}>
                    <td className={s.strong}>{r.id}</td>
                    <td>
                      <Pill tint={tint}>{r.role}</Pill>
                    </td>
                    <td className={cx(s.num, s.right)}>{kwd(r.basic)}</td>
                    <td className={cx(s.num, s.right)}>{kwd(r.allow)}</td>
                    <td className={cx(s.num, s.right)}>{r.ded ? kwd(-r.ded) : kwd(0)}</td>
                    <td className={cx(s.num, s.right, s.strong)}>{kwd(net)}</td>
                    <td>{check ? <Pill tint="butter">Check</Pill> : <Pill tint="mint">Ready</Pill>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className={s.tableFoot}>Showing 7 of 60 staff</p>
        </Card>
        <div className={s.col}>
          <Card title="Net pay by role" sub="October, all 60 staff" className={s.grow}>
            <Money value={kwd(countUp(PAYROLL.net, c))} className={s.bigMoney} />
            <ul className={s.roleBars}>
              {PAYROLL.byRole.map((r, i) => (
                <li key={r.role}>
                  <div className={s.roleRow}>
                    <span>
                      <span className={s.strong}>{r.role}</span> <span className={s.muted}>{r.count}</span>
                    </span>
                    <span className={s.num}>{kwd(r.net)}</span>
                  </div>
                  <div className={s.track}>
                    <i className={cx(s.trackFill, dataClass(r.tint))} style={{ width: `${(r.net / maxRole) * 100 * easeOutCubic(span(rp[i], 0.15, 0.9))}%` }} />
                  </div>
                  <p className={s.roleAvg}>Average {kwd(r.net / r.count)} each</p>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <div className={s.payDay}>
              <IconTile icon={CalendarDays} tint="lavender" size={40} />
              <span>
                <span className={s.payDayTitle}>Pay day: Thursday {PAYROLL.payDay}</span>
                <span className={s.muted}>Payslips go to every staff ID</span>
              </span>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ———————————————— Reports ———————————————— */

export function ReportsPage({
  uid: _uid,
  p = 1,
  style,
  ring,
  bars,
  recorded = 0,
}: PageProps & {
  ring?: number;
  /** Tour: the profit-by-route bars on their own progress, 0 to 1 */
  bars?: number;
  /** Tour: KWD paid since the morning (the fee recorded on the fees screen), taken off this month's unpaid fees */
  recorded?: number;
}) {
  const c = span(p, 0, 0.75);
  const pb = bars ?? p;
  const income = sum(REPORT_SEP.income);
  const costs = sum(REPORT_SEP.costs);
  const profit = income - costs;
  const ageing = REPORT_SEP.ageing.map((a, i) => (i === 0 ? { ...a, value: a.value - recorded } : a));
  const ageTotal = sum(ageing);
  const maxCost = Math.max(...REPORT_SEP.costs.map((x) => x.value));
  return (
    <div className={s.page} style={style}>
      <PageHead
        title="Reports"
        sub={`${REPORT_SEP.month}, month closed on 30 Sep`}
        actions={
          <>
            <Btn icon={FileSpreadsheet}>Export to Excel</Btn>
            <Btn primary icon={Download}>
              Download PDF
            </Btn>
          </>
        }
      />
      <div className={s.tiles3}>
        <Tile tint="mint" label="Income" value={<Money size="m" value={kwd(countUp(income, c))} />} note="Student fees and school trips" />
        <Tile tint="peach" label="Costs" value={<Money size="m" value={kwd(countUp(costs, c))} />} note="Salaries, fuel, maintenance and more" />
        <Tile tint="lavender" label="Profit" value={<Money size="m" value={kwd(countUp(profit, c))} />} note="After every cost this month" ring={ring} />
      </div>
      <div className={s.splitR}>
        <Card title="Profit by route" sub={`8 of ${FLEET.onRoute} routes, highest first, KWD`} className={s.grow}>
          <Bars
            data={REPORT_SEP.profitByRoute}
            w={604}
            h={232}
            max={130}
            barW={30}
            p={span(pb, 0.1, 1)}
            color="#B7C6FB"
            highlight={[0]}
            valueLabel={(v) => kwd(v)}
            label={`Profit by route in September, KWD: ${REPORT_SEP.profitByRoute.map((d) => `${d.label} ${kwd(d.value)}`).join(", ")}`}
          />
        </Card>
        <Card title="Where the money went" sub="Costs in September, KWD" className={s.grow}>
          <ul className={s.costList}>
            {REPORT_SEP.costs.map((x) => (
              <li key={x.label}>
                <div className={s.roleRow}>
                  <span>{x.label}</span>
                  <span className={s.num}>{kwd(x.value)}</span>
                </div>
                <div className={s.track}>
                  <i className={cx(s.trackFill, dataClass(x.tint))} style={{ width: `${(x.value / maxCost) * 100 * easeOutCubic(span(p, 0.15, 0.9))}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
      <Card title="Fees not yet paid, by age" sub={`Today, all months: KWD ${kwd(ageTotal)}`}>
        <div className={s.ageBar} aria-hidden>
          {ageing.map((a) => (
            <i key={a.label} className={dataClass(a.tint)} style={{ width: `${(a.value / ageTotal) * 100 * easeOutCubic(span(p, 0.25, 1))}%` }} />
          ))}
        </div>
        <ul className={s.ageLegend}>
          {ageing.map((a) => (
            <li key={a.label}>
              <i className={cx(s.sq, dataClass(a.tint))} />
              <span>{a.label}</span>
              <span className={cx(s.num, s.strong)}>{kwd(a.value)}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
