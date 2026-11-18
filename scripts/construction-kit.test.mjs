/**
 * Lintora's sample data adds up (docs/research/construction-2026-10-11/screens.md §2): every total the sixteen
 * screens print is proved from its parts, so a screen, a print sheet or a tour frame can never show a sum that does not
 * hold. Money (bills, receipts, money owed by age, cost by package against cost by type, budget against actual, the
 * 8-week cash line), the RA bills' deductions, payroll, stock in and out, attendance, the 50 rules, the Today tiles
 * against their detail rows, and the honesty rules (made-up people with masked phones, no banned name, no real brand
 * of material, machine, camera or bank, no web address, no em dash).
 *
 * Beyond data.ts (the review of 11 Oct 2026, CODE-9: these tests read only data.ts and format.ts, so a fault in a
 * screen file passed them): the same honesty rules over every word the screen files, the kit, the viewer and the tour
 * print (read from the source with the TypeScript parser, never run); every SVG definition's id comes from the
 * screen's uid or useSvgId, never a fixed word or a hash (a shared id made the print sheets point at hidden
 * definitions); the tour's clock (16 scenes, 162 beats, 77,760 ms, the "78-second" the page says; re-timed to the voice-over 18 Nov 2026); the page's sample
 * day against the data; and figures written inside strings tied to the numbers they repeat.
 *   node --experimental-strip-types --no-warnings --test scripts/construction-kit.test.mjs
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.features?.typescript) {
  const run = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)], {
    stdio: "inherit",
  });
  process.exit(run.status ?? 1);
}

const { SRC } = await import("./lib/ts-hooks.mjs");
const load = (rel) => import(pathToFileURL(SRC + rel).href);
const D = await load("components/proposals/construction/data.ts");
const F = await load("components/proposals/construction/format.ts");

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
/** to one decimal */
const r1 = (x) => Math.round(x * 10) / 10;
/** a share as a percent, to one decimal */
const pct1 = (part, whole) => r1((100 * part) / whole);
const by = (xs, key) => Object.fromEntries(xs.map((x) => [x[key], x]));
const T = D.TODAY.iso;

/** Every string in the data, however deep */
function strings(x, out = []) {
  if (typeof x === "string") out.push(x);
  else if (Array.isArray(x)) for (const v of x) strings(v, out);
  else if (x && typeof x === "object") for (const v of Object.values(x)) strings(v, out);
  return out;
}
const ALL = strings(Object.fromEntries(Object.entries(D).filter(([, v]) => typeof v !== "function")));

/** Real brands of materials, machines, cameras, banks and rival software: none may show on a sample screen */
const BRANDS = [
  "ultratech", "ambuja", "acc cement", "dalmia", "ramco", "birla", "shree cement", "jk cement", "chettinad", "malabar cements",
  "tata", "tiscon", "jsw", "sail", "vizag", "kamdhenu", "jindal", "kairali", "kajaria", "somany", "johnson", "nitco", "orientbell",
  "asian paints", "berger", "nerolac", "dulux", "nippon", "finolex", "astral", "ashirvad", "supreme", "havells", "polycab",
  "legrand", "schneider", "v-guard", "jaquar", "hindware", "kohler", "parryware", "jcb", "caterpillar", "komatsu", "volvo",
  "hitachi", "hyundai", "l&t", "schwing", "stetter", "ajax", "mahindra", "ashok leyland", "bharatbenz", "escorts", "kirloskar",
  "cummins", "eicher", "sany", "liugong", "hikvision", "cp plus", "dahua", "axis", "bosch", "honeywell", "uniview", "godrej",
  "hanwha", "tp-link", "ezviz", "imou", "verkada", "evercam", "oxblue", "earthcam", "hdfc", "icici", "sbi", "state bank",
  "federal bank", "south indian bank", "canara", "kotak", "yes bank", "indusind", "emirates nbd", "adcb", "first abu dhabi",
  "mashreq", "rakbank", "dubai islamic", "procore", "buildertrend", "fieldwire", "powerplay", "kyro", "odoo", "zoho", "tally",
];

test("formats: Indian grouping for rupees, two decimals for dirhams, the two clocks", () => {
  assert.equal(F.inr(10710000), "₹1,07,10,000");
  assert.equal(F.inr(153742440), "₹15,37,42,440");
  assert.equal(F.inr(170495), "₹1,70,495");
  assert.equal(F.money(123480, "AED"), "AED 123,480.00");
  assert.equal(F.clock(D.TODAY.now), D.TODAY.time);
  assert.equal(F.clock(D.TODAY.dubaiNow), D.TODAY.dubaiTime);
  assert.equal(D.TODAY.now - D.TODAY.dubaiNow, 90, "Dubai is 1.5 hours behind Kozhikode");
  assert.equal(F.dayShort(T), D.TODAY.short);
  assert.equal(D.TODAY.long, `${{ Thu: "Thursday" }[F.weekday(T)]} ${F.dateLong(T).replace("Oct", "October")}`);
  assert.equal(D.PRODUCT, "Lintora");
  // Lintora's own day, not Tailora's (Wed 28 Oct 2026, 11:40 am) or Odanta's (Mon 26 Oct 2026, 11:40 am): plan.md §9 fix 1
  assert.deepEqual([T, D.TODAY.time, D.TODAY.dubaiTime], ["2026-10-29", "10:25 am", "8:55 am"]);
  // the days the screens name are the next six, from tomorrow
  assert.deepEqual(Object.values(D.TODAY.days), [1, 2, 3, 4, 5, 6].map((n) => F.dayShort(F.addDays(T, n))));
});

test("time and team: 22 staff, and every weekday named in the data is right", () => {
  assert.equal(Object.keys(D.STAFF).length + sum(D.STAFF_BY_ROLE.map((r) => r.n)), D.STAFF_COUNT);
  assert.equal(D.STAFF_COUNT, 22);
  assert.equal(D.STAFF_PAYROLL.staff, D.STAFF_COUNT);
  // "Thu 29 Oct", "Mon 2 Feb 2026", "Fri 15 Jan 2027": the weekday matches the date (2026 unless a year is given)
  const RX = /\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: (\d{4}))?/g;
  const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  let n = 0;
  for (const s of ALL) {
    for (const m of s.matchAll(RX)) {
      const iso = `${m[4] ?? "2026"}-${String(M.indexOf(m[3]) + 1).padStart(2, "0")}-${m[2].padStart(2, "0")}`;
      assert.equal(F.weekday(iso), m[1], `"${m[0]}" in "${s.slice(0, 80)}"`);
      n++;
    }
  }
  assert.ok(n > 150, `checked ${n} dates`);
});

test("projects: values, % done and budget used come from their own numbers", () => {
  const P = D.PROJECTS;
  assert.deepEqual(Object.keys(P), [...D.PROJECT_ORDER]);
  // the villa's contract
  const V = D.VILLA;
  assert.equal(V.sqft * V.rate, V.base);
  const approved = D.CHANGE_ORDERS.filter((c) => c.status === "Approved");
  assert.equal(sum(approved.map((c) => c.amount)), V.approvedChanges);
  assert.equal(V.base + V.approvedChanges, V.contract);
  assert.equal(V.contract + D.CHANGE_ORDERS.find((c) => c.id === "CO-03").amount, V.contractIfCo03);
  assert.equal(P["P-101"].value, V.contract);
  // % done
  assert.equal(pct1(D.VILLA_BILLING.workDone, V.contract), P["P-101"].done);
  assert.equal(pct1(D.KOCHI.valueDone, D.KOCHI.value), P["P-102"].done);
  assert.equal(P["P-102"].value, D.KOCHI.value);
  assert.equal(pct1(D.DUBAI.valueDone, D.DUBAI.contract), P["P-104"].done);
  assert.equal(P["P-104"].value, D.DUBAI.contract);
  assert.equal(P["P-103"].done, D.INTERIORS.done);
  assert.equal(P["P-103"].value, D.INTERIORS.budget);
  // budget used
  assert.equal(pct1(D.VILLA_COST.actual, D.VILLA_COST.budget), P["P-101"].budgetUsed);
  assert.equal(pct1(D.KOCHI.cost.actual, D.KOCHI.cost.budget), P["P-102"].budgetUsed);
  assert.equal(pct1(D.INTERIORS.costToDate, D.INTERIORS.budget), P["P-103"].budgetUsed);
  assert.equal(pct1(D.DUBAI.cost, D.DUBAI.budget), P["P-104"].budgetUsed);
  // to collect
  const ra = by(D.RA_BILLS, "id");
  assert.equal(P["P-101"].collect.amount, D.VILLA_BILLING.due.total);
  assert.equal(P["P-102"].collect.amount, ra["RA-07"].net);
  assert.equal(P["P-103"].collect.amount, D.COST_PLUS.bills[2].balance);
  assert.equal(P["P-104"].collect.amount, D.DUBAI.ipc01.total);
  // schedule
  assert.equal(P["P-101"].schedule.days, sum(D.VILLA_SCHEDULE.delays.map((d) => d.days)));
  assert.equal(P["P-101"].schedule.days, D.VILLA_SCHEDULE.behind);
  assert.equal(P["P-102"].schedule.days, sum(D.KOCHI.delays.map((d) => d.days)));
  assert.equal(P["P-102"].schedule.days, D.KOCHI.behind);
  assert.equal(P["P-104"].schedule.days, D.DUBAI.ahead);
  for (const p of Object.values(P)) {
    assert.equal(`${F.weekday(p.start)} ${F.dateLong(p.start)}`, p.startLabel, p.id);
    assert.equal(`${F.weekday(p.end)} ${F.dateLong(p.end)}`, p.endLabel, p.id);
    assert.ok(p.start < T && T < p.end, `${p.id} is running today`);
    assert.match(p.schedule.label, p.schedule.days ? new RegExp(`^${p.schedule.days} days ${p.schedule.state}$`) : /^On time$/);
  }
  assert.equal(P["P-101"].end, D.VILLA_GANTT.at(-1).to, "handover ends the contract");
  for (const s of D.STARTING_SOON) assert.equal(Math.round((s.value * s.advancePct) / 100), s.advance, s.id);
});

test("Today's tiles equal the detail rows", () => {
  const t = D.TODAY_TILES;
  const L = D.LABOUR_TODAY;
  assert.equal(sum(L.india.map((x) => x.n)), L.indiaTotal);
  assert.equal(L.indiaTotal, t.labourIndia);
  assert.equal(L.indiaTotal, D.ROSTER.present);
  for (const x of L.india) assert.equal(D.ATTENDANCE.find((a) => a.project === x.project).present, x.n, x.project);
  assert.equal(L.dubai, t.labourDubai);
  assert.equal(L.dubai, D.DUBAI_WORKFORCE.onSite);
  assert.equal(L.indiaTotal + L.dubai, L.group);
  assert.equal(D.ALERTS.length, t.alerts);
  assert.equal(D.APPROVALS.length, t.approvals);
  // follow-ups: 18 in four tabs, 5 done, 13 left
  const f = D.FOLLOW;
  assert.equal(sum(Object.values(f.counts)), f.total);
  assert.equal(f.total, t.followUps);
  assert.equal(sum(Object.values(f.doneBy)), f.done);
  assert.equal(f.done, t.followDone);
  assert.equal(f.total - f.done, f.left);
  for (const k of Object.keys(f.counts)) {
    assert.equal(sum(f.parts[k].map((p) => p.n)), f.counts[k], k);
    assert.ok(D.FOLLOW_UPS.filter((r) => r.tab === k).length <= f.counts[k], k);
  }
  // money tiles
  assert.equal(t.receivedOct, D.RECEIVED_OCT.total);
  assert.equal(t.toReceive, D.OWED.total);
  assert.equal(t.toReceiveBills, D.RECEIVABLES.length);
  assert.equal(t.pastThirty, D.OWED.pastThirty.amount);
  assert.equal(t.payThisWeek, D.PAYABLES_WEEK.total);
  assert.equal(t.cash, D.CASH_TODAY);
  assert.equal(t.cashLow, Math.min(...D.CASH_WEEKS.map((w) => w.closing)));
  // approvals point at their records
  const a = by(D.APPROVALS, "id");
  assert.equal(a["PO-2026-1187"].amount, D.PO_1187.amount);
  assert.equal(a["RA-05"].amount, D.RA05.net);
  const co3 = D.CHANGE_ORDERS.find((c) => c.id === "CO-03");
  assert.deepEqual([a["CO-03"].amount, a["CO-03"].days], [co3.amount, co3.days]);
  assert.equal(a["PC-P102"].amount + a["PC-P101"].amount, D.PAYABLES_WEEK.rows.find((r) => r.what.startsWith("Petty cash")).amount);
  assert.equal(a["HB-PUMP"].amount, D.HIRE_BILLS[0].inQuestion);
  // the alerts' figures are the detail screens' own
  const al = by(D.ALERTS, "id");
  const cement = D.MATERIAL_CHECK[0];
  assert.match(al.cement.text, new RegExp(`${cement.pct}% above need, limit ${cement.allowedPct}%\\. ${cement.overLimit} bags over`));
  assert.match(al.fuel.text, new RegExp(`${D.BACKHOE.alert.perHour} litres an hour on Mon, ${D.BACKHOE.alert.abovePct}% above its normal ${D.BACKHOE.normal}`));
  assert.match(al.pour.text, new RegExp(`${D.INSPECTION.counts.open} open items`));
  assert.match(al.camera.text, new RegExp(`${D.CAMERA_OFFLINE.since}.*${D.CAMERA_OFFLINE.told}`));
  assert.equal(F.daysBetween(T, "2026-11-03"), 5, "Rasheed M.'s insurance: 5 days left");
  assert.match(al.insurance.text, new RegExp(`^${F.daysBetween(T, "2026-11-03")} days left`));
  assert.match(D.FOLLOW_UPS.find((f) => f.id === "f6").status, new RegExp(`Due in ${F.daysBetween(T, "2026-11-03")} days`));
  assert.match(D.FOLLOW_UPS.find((f) => f.id === "f3").what, new RegExp(`${D.RECEIVABLES.find((r) => r.project === "P-097").age} days`));
  // the pour and the pump are tomorrow; the Dubai bank cut-off is today
  const tomorrow = F.dayShort(F.addDays(T, 1));
  assert.match(al.pour.text, new RegExp(`pour ${tomorrow}, 7:00 am`));
  assert.ok(D.INSPECTION.pour.when.startsWith(tomorrow) && D.PUMP_BOOKING.when.startsWith(tomorrow));
  assert.ok(D.EQUIPMENT.find((m) => m.id === D.PUMP_BOOKING.id).next.includes(D.PUMP_BOOKING.when));
  assert.match(D.INSPECTION.hold, new RegExp(`the pour ${F.weekday(F.addDays(T, 1))} 7:00 am`));
  assert.match(al.wps.text, /cut-off today/);
  assert.match(D.DUBAI_WORKFORCE.wps.cutOff, /^today/);
});

test("money: receipts, money owed by age, this week's payments and the 8-week cash line", () => {
  assert.equal(sum(D.RECEIVED_OCT.rows.map((r) => r.amount)), D.RECEIVED_OCT.total);
  assert.equal(D.RECEIVED_OCT.total, 6787920);
  assert.equal(D.RECEIVED_OCT.period, `1 to ${F.dayMonth(T)}`, "received in October, to today");
  const rec = by(D.RECEIVED_OCT.rows, "what");
  assert.equal(rec["RA-06, net"].amount, D.RA_BILLS.find((b) => b.id === "RA-06").net);
  assert.equal(rec["CB-02"].amount, D.COST_PLUS.bills[1].total);
  assert.equal(rec["CB-03, part"].amount, D.COST_PLUS.bills[2].paid);
  assert.equal(rec["Advance"].amount, D.STARTING_SOON[0].advance);
  // still to receive
  assert.equal(sum(D.RECEIVABLES.map((r) => r.amount)), D.OWED.total);
  assert.equal(D.OWED.total, 6340180);
  assert.equal(D.RECEIVABLES.length, D.OWED.count);
  const band = (age) => (age <= 30 ? "0 to 30 days" : age <= 60 ? "31 to 60" : age <= 90 ? "61 to 90" : "Over 90");
  for (const r of D.RECEIVABLES) {
    assert.equal(F.daysBetween(r.raised, T), r.age, `${r.project} ${r.bill}`);
    assert.equal(r.band, band(r.age), `${r.project} ${r.bill}`);
    assert.equal(`${F.weekday(r.raised)} ${F.dayMonth(r.raised)}`, r.raisedLabel);
  }
  for (const b of D.AGEING) {
    const rows = D.RECEIVABLES.filter((r) => r.band === b.band);
    assert.equal(sum(rows.map((r) => r.amount)), b.amount, b.band);
    assert.equal(rows.length, b.count, b.band);
  }
  assert.equal(sum(D.AGEING.map((b) => b.amount)), D.OWED.total);
  const past = D.RECEIVABLES.filter((r) => r.age > 30);
  assert.deepEqual([past.length, sum(past.map((r) => r.amount))], [D.OWED.pastThirty.count, D.OWED.pastThirty.amount]);
  assert.equal(D.OWED.retentionHeld, D.KOCHI.toDate.retentionHeld);
  // this week's payments
  assert.equal(sum(D.PAYABLES_WEEK.rows.map((r) => r.amount)), D.PAYABLES_WEEK.total);
  assert.equal(D.PAYABLES_WEEK.total, 1504075);
  assert.equal(D.PAYABLES_WEEK.rows.find((r) => r.who === "Rasheed M.").amount, D.RA05.net);
  assert.equal(D.PAYABLES_WEEK.rows[0].amount, D.WAGE_SHEET.total);
  // this week runs from today for 7 days, and every payment in it falls inside
  assert.deepEqual([D.PAYABLES_WEEK.from, D.PAYABLES_WEEK.to], [D.TODAY.short, F.dayShort(F.addDays(T, 6))]);
  const isoOfShort = (x) => {
    const [, d, mo] = x.split(" ");
    return `2026-${String(["Oct", "Nov", "Dec"].indexOf(mo) + 10).padStart(2, "0")}-${d.padStart(2, "0")}`;
  };
  for (const r of D.PAYABLES_WEEK.rows) {
    const k = F.daysBetween(T, isoOfShort(r.due));
    assert.ok(k >= 0 && k <= 6, `${r.what}: ${r.due} is this week`);
  }
  assert.equal(D.PAYABLES_WEEK.rows[0].due, D.WAGE_SHEET.payDay);
  // the 8 cash weeks run on from today, 7 days each
  D.CASH_WEEKS.forEach((w, i) => {
    const a = F.addDays(T, 7 * i);
    const b = F.addDays(a, 6);
    const am = F.dayMonth(a).split(" ");
    const bm = F.dayMonth(b).split(" ");
    assert.equal(w.label, am[1] === bm[1] ? `${am[0]} to ${bm[0]} ${bm[1]}` : `${F.dayMonth(a)} to ${F.dayMonth(b)}`, `week ${w.week}`);
  });
  // the cash line: each week's closing = last closing + in − out
  let bal = D.CASH_TODAY;
  for (const w of D.CASH_WEEKS) {
    assert.equal(sum(w.ins.map((x) => x.amount)), w.inflow, `week ${w.week} in`);
    assert.equal(sum(w.outs.map((x) => x.amount)), w.outflow, `week ${w.week} out`);
    bal = bal + w.inflow - w.outflow;
    assert.equal(bal, w.closing, `week ${w.week} closing`);
    assert.equal(w.outs[0].label, "Wages");
    assert.equal(w.outs[0].amount, D.WAGE_SHEET.total, `week ${w.week} wages`);
  }
  const low = D.CASH_WEEKS.reduce((m, w) => (w.closing < m.closing ? w : m));
  assert.deepEqual([low.week, low.closing], [D.CASH_LOW.week, D.CASH_LOW.closing]);
  const W = D.CASH_WEEKS;
  assert.deepEqual(
    W[0].outs.map((x) => x.amount),
    D.PAYABLES_WEEK.rows.map((r) => r.amount),
  );
  assert.equal(W[0].outflow, D.PAYABLES_WEEK.total);
  assert.equal(W[0].inflow, D.VILLA_BILLING.due.total + D.COST_PLUS.bills[2].balance);
  assert.equal(W[1].inflow, D.RECEIVABLES.find((r) => r.project === "P-097").amount);
  for (const i of [1, 5]) assert.equal(W[i].outs.find((x) => x.label === "Staff salaries").amount, D.STAFF_PAYROLL.gross);
  assert.equal(W[2].outs.find((x) => x.label === "P-101 tiles PO").amount, D.VILLA_COST.committedRows.find((c) => c.label === "Vitrified tiles PO").amount);
  assert.equal(W[3].inflow, D.RA_BILLS.find((b) => b.id === "RA-07").net);
  // P-106's advance is due at its start, Wed 2 Dec: week 5 (26 Nov to 2 Dec) since the day moved (change 5)
  assert.equal(W[4].inflow, D.VILLA_BILLING.next.total + D.COST_PLUS.final.total + D.STARTING_SOON[1].advance);
  assert.equal(F.daysBetween(T, "2026-12-02"), 34, "Wed 2 Dec is day 34 from today, in week 5 (days 28 to 34)");
  assert.equal(W[5].inflow, 0);
  assert.equal(W[6].inflow, Math.round(D.STAGES[6].amount * 1.18));
  assert.equal(W[7].inflow, D.RA_BILLS.find((b) => b.id === "RA-08").net);
});

test("the villa: stages, billing, value of work done, cost by package and by type, the overrun and the Gantt", () => {
  const V = D.VILLA;
  const S = D.STAGES;
  const B = D.VILLA_BILLING;
  assert.equal(S.length, 11);
  assert.equal(sum(S.map((s) => s.pct)), 100);
  for (const s of S) assert.equal((V.base * s.pct) / 100, s.amount, s.name);
  assert.equal(sum(S.map((s) => s.amount)), V.base);
  assert.equal(sum(S.map((s) => s.changes)), V.approvedChanges);
  for (const c of D.CHANGE_ORDERS.filter((c) => c.status === "Approved")) assert.ok(S.find((s) => s.name === c.billedWith).changes === c.amount, c.id);
  // billed (stages 1 to 5), paid (1 to 4), due (5), to bill
  assert.equal(sum(S.slice(0, 5).map((s) => s.amount)), B.billed);
  const paid = S.filter((s) => s.status === "paid");
  assert.equal(sum(paid.map((s) => s.amount)), B.paid);
  assert.equal(paid.length, B.receipts);
  assert.equal(S.find((s) => s.status === "due").amount, B.due.amount);
  assert.equal(Math.round(B.due.amount * V.gstRate), B.due.gst);
  assert.equal(B.due.amount + B.due.gst, B.due.total);
  assert.equal(B.due.total, 1227200);
  assert.equal(S.find((s) => s.status === "next").amount, B.next.amount);
  assert.equal(B.next.amount + Math.round(B.next.amount * V.gstRate), B.next.total);
  assert.equal(B.next.amount * V.gstRate, B.next.gst);
  assert.equal(V.base - B.billed, B.toBill);
  // value of work done, by package (contract × % done)
  const pk = D.VILLA_PACKAGES;
  // the client's rows: 14 packages of the base contract and one row for the approved changes (change 7), so the table,
  // the 54.3% and "Where your money went" share one base, ₹1,07,10,000
  const approved = D.CHANGE_ORDERS.filter((c) => c.status === "Approved");
  const client = pk.filter((p) => !p.internal);
  assert.equal(client.length, 15);
  const base = client.filter((p) => !p.changeOrders);
  assert.equal(base.length, 14);
  assert.equal(sum(base.map((p) => p.contract)), V.base);
  const chg = client.filter((p) => p.changeOrders);
  assert.equal(chg.length, 1);
  assert.deepEqual([...chg[0].changeOrders], approved.map((c) => c.id), "the approved change orders");
  assert.equal(chg[0].contract, sum(approved.map((c) => c.amount)));
  assert.equal(chg[0].contract, V.approvedChanges);
  assert.equal(sum(client.map((p) => p.contract)), V.contract, "the client's table adds to the contract with its approved changes");
  assert.equal(sum(client.map((p) => p.contract)), D.PORTAL.money.total);
  assert.deepEqual([chg[0].budget, chg[0].actual, chg[0].committed, chg[0].forecast], [0, 0, 0, 0], "their cost budgets sit in roofing and flooring");
  for (const p of client) assert.equal((p.contract * p.done) / 100, p.value, p.label);
  assert.equal(sum(client.map((p) => p.value)), B.workDone);
  assert.equal(pct1(sum(client.map((p) => p.value)), sum(client.map((p) => p.contract))), D.PROJECTS["P-101"].done, "54.3% of the same base");
  assert.equal(B.workDone - B.paid, B.workAheadOfPaid);
  assert.equal(B.billed - B.workDone, B.billedAheadOfWork);
  assert.match(B.advanceNote, new RegExp(F.inr(B.billedAheadOfWork).replace("₹", "₹")));
  // budget, actual, committed, forecast
  const C = D.VILLA_COST;
  assert.equal(pk.length, 17);
  assert.equal(C.estimateCost + C.changesCost, C.budget);
  assert.equal(sum(pk.map((p) => p.budget)), C.budget);
  assert.equal(sum(pk.map((p) => p.actual)), C.actual);
  assert.equal(sum(pk.map((p) => p.committed)), C.committed);
  assert.equal(sum(C.committedRows.map((r) => r.amount)), C.committed);
  assert.equal(sum(pk.map((p) => p.forecast)), C.forecast);
  for (const p of pk) {
    assert.equal(p.budget + p.over, p.forecast, p.label);
    assert.ok(p.actual + p.committed <= p.forecast, `${p.label}: spent and committed fit the forecast`);
  }
  assert.equal(sum(pk.map((p) => p.over)), C.overBudget);
  assert.equal(C.budget + C.overBudget, C.forecast);
  assert.equal(sum(C.overRows.map((r) => r.amount)), C.overBudget);
  for (const r of C.overRows) assert.equal(pk.find((p) => p.label === r.label).over, r.amount, r.label);
  const frame = pk.find((p) => p.id === "frame");
  assert.equal(frame.actual - frame.budget, D.FRAME_OVERRUN.total);
  assert.equal(pct1(D.FRAME_OVERRUN.total, frame.budget), D.FRAME_OVERRUN.pct);
  // margins
  assert.equal(pct1(V.contract - C.budget, V.contract), C.plannedMargin);
  assert.equal(pct1(C.actual, C.budget), C.usedPct);
  assert.equal(pct1(B.workDone - C.actual, B.workDone), C.marginOnWorkDone, "15.4% (change 2)");
  assert.equal(pct1(V.contract - C.forecast, V.contract), C.forecastMargin);
  assert.equal(pk.find((p) => p.id === "contingency").actual, C.contingencyUsed);
  // cost by type equals cost by package
  const T2 = D.VILLA_COST_BY_TYPE;
  assert.equal(sum(T2.map((t) => t.amount)), C.actual);
  assert.equal(sum(T2.map((t) => t.amount)), sum(pk.map((p) => p.actual)));
  const t = by(T2, "id");
  assert.equal(t.running.amount, pk.find((p) => p.id === "running").actual);
  assert.equal(t.design.amount + t.permits.amount, pk.find((p) => p.id === "design").actual);
  assert.equal(t.contingency.amount, C.contingencyUsed);
  // the overrun's three causes
  const O = D.FRAME_OVERRUN;
  for (const r of O.rows) assert.equal(Math.round(r.qty * r.rate), r.amount, r.label);
  assert.equal(sum(O.rows.map((r) => r.amount)), O.total);
  assert.equal(O.steel.bought - O.steel.budgeted, O.rows[0].rate);
  assert.equal(O.steel.tonnes, O.rows[0].qty);
  // the cost plus preview
  const cp = D.VILLA_COST_PLUS_PREVIEW;
  assert.equal(cp.cost, C.actual);
  assert.equal(Math.round((cp.cost * cp.feePct) / 100), cp.fee);
  assert.equal(cp.cost + cp.fee, cp.total);
  // the Gantt: day numbers from Mon 2 Feb 2026, end exclusive
  const G = D.GANTT;
  for (const r of D.VILLA_GANTT) {
    assert.equal(F.daysBetween(G.start, r.from), r.start, `${r.id} start`);
    assert.equal(F.daysBetween(G.start, r.to) + 1, r.end, `${r.id} end`);
    assert.ok(r.progress >= 0 && r.progress <= 1);
    if (r.end <= G.today) assert.equal(r.progress, 1, `${r.id} is done`);
    if (r.start > G.today) assert.equal(r.progress, 0, `${r.id} has not started`);
  }
  assert.equal(F.daysBetween(G.start, T), G.today);
  assert.equal(D.VILLA_GANTT.at(-1).end, G.days);
  const brick = D.VILLA_GANTT.find((r) => r.id === "brick");
  assert.equal(brick.baseEnd, F.daysBetween(G.start, "2026-10-15") + 1);
  assert.equal(brick.end - brick.baseEnd, D.VILLA_SCHEDULE.behind, "brickwork done 4 days late");
  assert.equal(G.float - D.CHANGE_ORDERS.find((c) => c.id === "CO-03").days, G.floatAfterDrag, "dragging 4 days leaves 6 of float");
  // the stage diamonds sit on their milestones
  const row = by(D.VILLA_GANTT, "id");
  const end = (id) => row[id].end - 1;
  assert.deepEqual(
    S.map((s) => s.day),
    [0, end("plinth"), F.daysBetween(G.start, "2026-05-28"), F.daysBetween(G.start, "2026-08-01"), end("brick"), end("plaster"), end("wires"), end("flooring"), end("doors"), end("painting"), end("handover")],
  );
  assert.equal(S.find((s) => s.status === "next").date, D.PORTAL.next.date);
});

test("Kochi: each RA bill's deductions, the to-date ledger and the inside cost", () => {
  const K = D.KOCHI;
  for (const b of D.RA_BILLS) {
    assert.equal(Math.round(b.gross * K.terms.gst), b.gst, `${b.id} GST 18%`);
    assert.equal(Math.round(b.gross * K.terms.retention), b.retention, `${b.id} retention 5%`);
    assert.equal(Math.round(b.gross * K.terms.advanceRecovery), b.advance, `${b.id} advance recovery 10%`);
    assert.equal(Math.round(b.gross * K.terms.tds), b.tds, `${b.id} TDS 2%`);
    assert.equal(b.gross + b.gst - b.retention - b.advance - b.tds, b.net, b.id);
  }
  assert.equal(D.RA_BILLS.find((b) => b.id === "RA-07").net, 3898600);
  assert.equal(K.billedToSep + K.octoberSoFar, K.valueDone);
  const td = K.toDate;
  assert.equal(Math.round(K.value * K.terms.mobilisation), td.advance);
  assert.equal(Math.round(K.billedToSep * K.terms.advanceRecovery), td.recovered);
  assert.equal(td.advance - td.recovered, td.balance);
  assert.equal(Math.round(K.billedToSep * K.terms.retention), td.retentionHeld);
  assert.equal(Math.round(K.billedToSep * K.terms.tds), td.tds);
  assert.ok(td.tdsMatched < td.tdsBills);
  assert.equal(pct1(K.value - K.cost.budget, K.value), K.cost.plannedMargin);
  assert.equal(pct1(K.cost.actual, K.cost.budget), K.cost.usedPct);
  assert.equal(pct1(K.value - K.cost.forecast, K.value), K.cost.forecastMargin);
});

test("RA-05, Rasheed M.: measurements, every deduction, the net, and the screen's edit", () => {
  const R = D.RA05;
  for (const l of R.lines) {
    assert.equal(r1(l.prev + l.now), l.toDate, l.item);
    assert.equal(Math.round(l.now * l.rate), l.amount, l.item);
  }
  assert.equal(sum(R.lines.map((l) => l.amount)), R.gross.now);
  assert.equal(sum(R.lines.map((l) => Math.round(l.prev * l.rate))), R.gross.prev);
  assert.equal(sum(R.lines.map((l) => Math.round(l.toDate * l.rate))), R.gross.toDate);
  assert.equal(R.gross.prev + R.gross.now, R.gross.toDate);
  const d = by(R.deductions, "id");
  for (const id of ["retention", "advance", "tds"]) assert.equal(Math.round(R.gross.now * d[id].rate), d[id].amount, id);
  assert.equal(R.gross.now - sum(R.deductions.map((x) => x.amount)), R.net);
  assert.equal(R.net, 170495);
  // the advance and retention ledgers
  assert.equal(Math.round(R.gross.prev * 0.2), R.advance.recoveredBefore);
  assert.equal(R.advance.recoveredBefore + d.advance.amount, R.advance.recovered);
  assert.equal(Math.round(R.gross.toDate * 0.2), R.advance.recovered);
  assert.equal(R.advance.given - R.advance.recovered, R.advance.left);
  assert.equal(Math.round(R.gross.toDate * 0.05), R.retentionHeld);
  const rasheed = D.SUBCONTRACTORS.find((s) => s.id === "rasheed");
  assert.deepEqual([rasheed.billed, rasheed.retention], [R.gross.toDate, R.retentionHeld]);
  // the pure helper reproduces the bill, and works out the screen's edit
  const now = D.rasheedBill(R.lines[0].now, R.lines[1].now);
  assert.deepEqual([now.gross, now.amounts.retention, now.amounts.advance, now.amounts.tds, now.amounts.backCharge, now.net], [R.gross.now, d.retention.amount, d.advance.amount, d.tds.amount, d.backCharge.amount, R.net]);
  const edit = D.rasheedBill(60.0, R.lines[1].now);
  assert.deepEqual([edit.block, edit.gross, edit.amounts.retention, edit.amounts.advance, edit.amounts.tds, edit.net], [66000, 231200, 11560, 46240, 2312, 166588]);
  assert.equal(D.rasheedBill(R.lines[0].now, R.lines[1].now, { backCharge: true }).net, R.net + 4500);
});

test("subcontractors: 9 active, retention on billed, billed from the work orders", () => {
  const S = D.SUBCONTRACTORS;
  assert.equal(S.length, 9);
  const orders = [...D.WORK_ORDERS, ...D.CLOSED_WORK_ORDERS];
  for (const s of S) {
    assert.equal(Math.round((s.billed * s.retentionPct) / 100), s.retention, s.name);
    assert.equal(s.retentionPct, s.currency === "AED" ? 10 : 5, s.name);
    assert.equal(sum(orders.filter((w) => w.sub === s.id).map((w) => w.billed)), s.billed, `${s.name} billed`);
    assert.equal(D.WORK_ORDERS.filter((w) => w.sub === s.id).length, s.workOrders, `${s.name} work orders`);
    for (const w of orders.filter((w) => w.sub === s.id)) assert.equal(w.currency, s.currency);
  }
  for (const w of orders) assert.ok(w.billed <= w.value, w.id);
  // P-101's committed work order balances are these orders' balances
  const bal = (id) => orders.find((w) => w.id === id).value - orders.find((w) => w.id === id).billed;
  const c = by(D.VILLA_COST.committedRows, "label");
  assert.equal(bal("WO-0212"), c["Electrical work order balance"].amount);
  assert.equal(bal("WO-0214"), c["Plumbing work order balance"].amount);
  assert.equal(D.WORK_ORDERS.find((w) => w.id === D.RA05.workOrder).billed, D.RA05.gross.toDate);
});

test("interiors, cost plus: fee 15%, GST 18% on cost plus fee, balances, the final bill", () => {
  const C = D.COST_PLUS;
  const I = D.INTERIORS;
  for (const b of [...C.bills, C.final]) {
    assert.equal(Math.round((b.cost * C.feePct) / 100), b.fee, b.id);
    assert.equal(Math.round((b.cost + b.fee) * C.gstRate), b.gst, b.id);
    assert.equal(b.cost + b.fee + b.gst, b.total, b.id);
  }
  for (const b of C.bills) assert.equal(b.total - b.paid, b.balance, b.id);
  assert.equal(sum(C.bills.map((b) => b.cost)), I.billed);
  assert.equal(I.billed + I.notYetBilled, I.costToDate);
  assert.equal(pct1(I.costToDate, I.budget), I.usedPct);
  assert.equal(I.billed + C.final.cost, I.forecast);
  assert.ok(I.forecast <= I.budget);
  assert.equal(D.SNAGS.length, 14);
  assert.equal(D.SNAGS.filter((s) => !s.open).length, 9);
  assert.equal(D.SNAGS.filter((s) => s.open).length, 5);
  for (const s of D.SNAGS) assert.ok(s.x >= 0 && s.x <= 1 && s.y >= 0 && s.y <= 1, s.id);
});

test("Dubai, P-104: advance, IPC-01, VAT 5%, value done, WPS and the roster's languages", () => {
  const U = D.DUBAI;
  assert.equal(Math.round((U.contract * U.advance.pct) / 100), U.advance.amount);
  assert.equal(Math.round(U.advance.amount * U.vatRate), U.advance.vat);
  assert.equal(U.advance.amount + U.advance.vat, U.advance.total);
  const i = U.ipc01;
  assert.equal(Math.round(i.work * 0.2), i.advanceRecovery);
  assert.equal(Math.round(i.work * 0.1), i.retention);
  assert.equal(i.work - i.advanceRecovery - i.retention, i.net);
  assert.equal(Math.round(i.net * U.vatRate), i.vat);
  assert.equal(i.net + i.vat, i.total);
  assert.equal(i.work + U.ipc02.workSoFar, U.valueDone);
  assert.equal(pct1(U.contract - U.budget, U.contract), U.plannedMargin);
  assert.equal(U.scissorLift.rate * U.scissorLift.daysToDate, U.scissorLift.toDate);
  assert.equal(F.daysBetween("2026-10-01", T) + 1, U.scissorLift.daysToDate, "1 to 29 Oct, both days counted");
  const W = D.DUBAI_WORKFORCE;
  assert.equal(W.wps.checked, W.wps.of);
  assert.equal(W.wps.of, W.roster);
  assert.equal(sum(W.languages.map((l) => l.n)), W.roster);
  assert.ok(W.onSite <= W.roster);
  for (const v of W.visas) assert.ok(v.ends.match(/Dec$/), "visas ending within 60 days");
  // the portal's dirhams at the sample rate, ₹26.00 for AED 1 (change 6), and every AED figure it prints adds up
  assert.equal(D.FX.inrPerAed, 26);
  assert.equal(D.PORTAL.money.paid / D.FX.inrPerAed, D.PORTAL.money.paidAed);
  assert.equal(D.PORTAL.money.paidAed, 192000);
  const M = D.PORTAL.money;
  const co3 = D.CHANGE_ORDERS.find((c) => c.id === D.PORTAL.approval.id).amount;
  const a = D.toAed;
  assert.equal(a(M.contract) + a(M.changes), a(M.total), "contract and changes make the total, in AED");
  assert.equal(a(M.contract) + a(M.changes + co3), a(D.PORTAL.approval.totalAfter), "and after CO-03");
  assert.equal(a(M.total) - a(M.billed), a(M.total - M.billed), "still to bill, in AED");
  assert.equal(a(D.PORTAL.approval.totalAfter) - a(M.billed), a(D.PORTAL.approval.totalAfter - M.billed), "and after CO-03");
  assert.equal(a(M.due), (M.due / D.FX.inrPerAed), "the bill due is a whole number of dirhams");
  const client = D.VILLA_PACKAGES.filter((p) => !p.internal);
  const parts = D.toAedParts(client.map((p) => p.value));
  assert.equal(sum(parts), a(M.workDone), "the package values in AED add up to the work done in AED");
  parts.forEach((x, i) => assert.ok(Math.abs(x - client[i].value / D.FX.inrPerAed) < 1, client[i].label));
});

test("leads and the estimate: sources, the pipeline from its cards, quick rates, EST-2026-031 v1 and v2, the rate analysis, the payment plan", () => {
  assert.equal(sum(D.LEAD_SOURCES.map((s) => s.n)), D.LEADS_MONTH.total);
  assert.equal(D.LEADS_MONTH.total, 47);
  assert.equal(sum(D.LEADS_MONTH.lostReasons.map((r) => r.n)), D.LEADS_MONTH.lost);
  assert.equal(D.LEADS_MONTH.wonProjects.length, D.LEADS_MONTH.won);
  assert.deepEqual([...D.LEADS_MONTH.wonProjects], D.STARTING_SOON.map((s) => s.id));
  // the pipeline: counts and values from the 24 cards
  assert.equal(sum(D.PIPELINE.map((s) => s.n)), D.PIPELINE_TOTAL.n);
  assert.equal(sum(D.PIPELINE.map((s) => s.value)), D.PIPELINE_TOTAL.value);
  assert.equal(D.PIPELINE_TOTAL.value, 153742440);
  assert.equal(D.LEAD_CARDS.length, D.PIPELINE_TOTAL.n);
  for (const s of D.PIPELINE) {
    const cards = D.LEAD_CARDS.filter((c) => c.stage === s.id);
    assert.equal(cards.length, s.n, s.label);
    assert.equal(sum(cards.map((c) => c.value)), s.value, s.label);
  }
  const rate = Object.fromEntries(D.QUICK_RATES.map((q) => [q.id, q.rate]));
  for (const c of D.LEAD_CARDS) if (c.finish) assert.equal(c.sqft * rate[c.finish], c.value, c.name);
  for (const s of D.LEAD_SOURCES) assert.ok(D.LEAD_CARDS.filter((c) => c.source === s.id).length <= s.n, s.label);
  assert.equal(new Set(D.LEAD_CARDS.map((c) => c.id)).size, D.LEAD_CARDS.length);
  const sameer = D.LEAD_CARDS.find((c) => c.name === "Sameer T.");
  assert.deepEqual([sameer.value, sameer.sqft, sameer.stage], [D.ESTIMATE.price, D.ESTIMATE.sqft, "negotiation"]);
  const nihal = D.LEAD_CARDS.find((c) => c.name === D.NEWEST_LEAD.name);
  assert.deepEqual([nihal.stage, nihal.time, nihal.place], ["new", D.NEWEST_LEAD.time, D.NEWEST_LEAD.place]);
  // quick estimate for 2,850 sq ft
  assert.deepEqual(
    D.QUICK_RATES.map((q) => q.rate * D.SAMEER.sqft),
    [6412500, 7410000, 8835000, 10830000],
  );
  assert.equal(D.SAMEER.quick.rate * D.SAMEER.sqft, D.SAMEER.quick.value);
  assert.equal(rate[D.SAMEER.quick.finish], D.SAMEER.quick.rate);
  // EST-2026-031 v2
  const E = D.ESTIMATE;
  assert.equal(Math.round((E.direct * E.overheadPct) / 100), E.overhead);
  assert.equal(Math.round(((E.direct + E.overhead) * E.profitPct) / 100), E.profit);
  assert.equal(E.direct + E.overhead + E.profit, E.price);
  assert.equal(E.price, 7392440);
  assert.equal(Math.round(E.price / E.sqft), E.perSqft);
  assert.equal(pct1(E.overhead + E.profit, E.price), E.margin);
  assert.ok(E.margin >= E.floor);
  assert.equal(r1((1 + E.overheadPct / 100) * (1 + E.profitPct / 100) * 1000) / 1000, E.factor);
  assert.equal(E.packages.length, 14);
  assert.equal(sum(E.packages.map((p) => p.direct)), E.direct);
  for (const p of E.packages) assert.equal(Math.round(p.direct * E.factor), p.price, p.label);
  assert.equal(sum(E.packages.map((p) => p.price)), E.price);
  const a7 = E.at7;
  assert.equal(Math.round(((E.direct + E.overhead) * a7.profitPct) / 100), a7.profit);
  assert.equal(E.direct + E.overhead + a7.profit, a7.price);
  assert.equal(pct1(E.overhead + a7.profit, a7.price), a7.margin);
  assert.ok(a7.margin < E.floor);
  // v1 against v2
  const V1 = D.ESTIMATE_V1;
  assert.equal(Math.round(V1.direct * E.factor), V1.price);
  assert.equal(Math.round(V1.price / E.sqft), V1.perSqft);
  assert.equal(sum(V1.removed.map((r) => r.direct)), V1.direct - E.direct);
  for (const r of V1.removed) assert.equal(Math.round(r.direct * E.factor), r.price, r.label);
  assert.equal(sum(V1.removed.map((r) => r.price)), V1.difference);
  assert.equal(V1.price - E.price, V1.difference);
  // the rate analysis and the frame and slabs items
  const M = D.RATE_M25;
  for (const l of M.lines) if (l.qty !== undefined) assert.equal(Math.round(l.qty * l.rate), l.amount, l.label);
  assert.equal(sum(M.lines.map((l) => l.amount)), M.direct);
  assert.equal(Math.round((M.direct * E.overheadPct) / 100), M.overhead);
  assert.equal(Math.round(((M.direct + M.overhead) * E.profitPct) / 100), M.profit);
  assert.equal(M.direct + M.overhead + M.profit, M.rate);
  assert.equal(Math.round(M.qty * M.rate), M.amount);
  assert.equal(M.lines[0].rate * D.GRNS[0].received, D.GRNS[0].value, "the cement rate is the GRN's");
  for (const it of D.FRAME_ITEMS) assert.equal(Math.round(it.qty * it.rate), it.amount, it.item);
  assert.equal(D.FRAME_ITEMS[0].amount, M.amount);
  assert.equal(sum(D.FRAME_ITEMS.map((i) => i.amount)), E.packages.find((p) => p.id === "frame").price);
  // the payment plan: the villa's 11 stages; the last takes the rounding
  const plan = D.ESTIMATE_PLAN;
  assert.deepEqual(plan.map((p) => p.pct), D.STAGES.map((s) => s.pct));
  for (const p of plan.slice(0, -1)) assert.equal(Math.round((E.price * p.pct) / 100), p.amount, p.name);
  assert.equal(sum(plan.map((p) => p.amount)), E.price);
  assert.equal(plan[0].amount, 739244);
});

test("the lead's follow-up today is AR-04's day 7 after the first quote", () => {
  // review A11: the WhatsApp panel says "3 and 7 days after a quote" over a message sent today
  const rule = D.RULES.find((r) => r.id === "AR-04");
  assert.equal(rule.when, "3 and 7 days after a quote");
  assert.equal(F.dayShort(F.addDays(T, -7)), D.ESTIMATE_V1.date);
  const row = (what) => D.SAMEER.timeline.find((t) => t.what.startsWith(what));
  assert.equal(row("Estimate v1").when, D.ESTIMATE_V1.date);
  assert.equal(row("Estimate v2").when, D.ESTIMATE.date);
  assert.match(row("Estimate v1").what, new RegExp(F.inr(D.ESTIMATE_V1.price)));
  assert.match(row("Estimate v2").what, new RegExp(F.inr(D.ESTIMATE.price)));
  // the timeline is in date order: the change request sits between the two versions
  const day = (w) => Number(/ (\d{1,2}) Oct/.exec(w)?.[1] ?? T.slice(8));
  const days = D.SAMEER.timeline.map((t) => day(t.when));
  assert.deepEqual(days, [...days].sort((a, b) => a - b));
  assert.ok(rule.runsToday >= 1 && rule.on);
});

test("procurement and stores: the request, the comparison, the PO, both GRNs, P-101's store, the material check", () => {
  const R = D.MR_0418;
  assert.equal(r1(sum(R.lines.map((l) => l.t))), R.total);
  assert.ok(R.boqLeft >= R.total, "within the BOQ");
  const q = by(D.QUOTES, "id");
  for (const x of D.QUOTES) assert.equal(x.rate + x.freight, x.landed, x.supplier);
  assert.equal(Math.round((q.C.landed - q.B.landed) * R.total), D.QUOTE_PICK.bSaves);
  assert.match(D.QUOTE_PICK.reason, new RegExp(`${F.inr(q.C.landed - q.B.landed)} a tonne \\(${F.inr(D.QUOTE_PICK.bSaves)} on ${R.total} t\\)`));
  assert.match(D.QUOTE_PICK.reason, new RegExp(`${q.C.credit} days' credit`));
  const po = D.PO_1187;
  assert.equal(po.qty, R.total);
  assert.equal(po.rate, q[D.QUOTE_PICK.id].landed);
  assert.equal(Math.round(po.qty * po.rate), po.amount);
  assert.ok(po.amount > 500000, "over ₹5 lakh needs the MD");
  // GRNs: the e-way bill limit is goods over ₹50,000
  const [g612, g609] = D.GRNS;
  assert.equal(g612.ordered - g612.received, g612.short);
  assert.equal(r1(g609.ordered - g609.received), g609.short);
  assert.equal(g609.received * D.RATE_M25.lines[1].rate, g609.value);
  for (const g of D.GRNS) assert.equal(g.value > D.TAX.ewayLimit, g.ewayBill, g.id);
  // GRN-0609's two photos: one set of times on procurement and on the Automations preview (review B-15), taken on the
  // delivery's day before it synced, and as many as AR-34's message says it attached
  const S = D.SHORT_DELIVERY_PHOTOS;
  assert.deepEqual(D.GRN0609_PHOTOS.photos.map((ph) => ph.at), S.photos.map((ph) => ph.at));
  assert.equal(D.GRN0609_PHOTOS.by, S.stamp);
  assert.equal(S.date, g609.when);
  assert.equal(S.photos.length, D.PREVIEWS["AR-34"].photos);
  const pm = (t) => {
    const m = /(\d{1,2}):(\d{2}) pm$/.exec(t);
    return (Number(m[1]) % 12) * 60 + Number(m[2]) + 720;
  };
  assert.ok(g609.synced.startsWith(`${S.date}, `));
  for (const ph of S.photos) assert.ok(pm(ph.at) < pm(g609.synced), `${ph.at} is before the sync`);
  assert.equal(D.POS.find((p) => p.id === g612.po).amount, g612.value);
  // the store: cement 100 at 8 am + 150 in − 38 used
  const cem = D.P101_STORE[0];
  assert.equal(cem.start + cem.in - cem.used, cem.qty);
  assert.equal(cem.in, g612.received);
  assert.equal(cem.in, D.SITE_REPORT.materialsIn[0].qty);
  assert.equal(cem.used, D.SITE_REPORT.materialsUsed[0].qty);
  // the material check (AR-36): need, issued, over, allowed
  for (const m of D.MATERIAL_CHECK) {
    assert.equal(r1(m.issued - m.need), m.over, m.item);
    assert.equal(pct1(m.over, m.need), m.pct, m.item);
    assert.equal(m.tone, m.pct > m.allowedPct ? "amber" : "green", m.item);
  }
  const c = D.MATERIAL_CHECK[0];
  assert.equal(Math.round((c.need * c.allowedPct) / 100), c.allowed);
  assert.equal(c.over - c.allowed, c.overLimit);
  assert.equal(c.overLimit * c.rate, c.value);
  assert.equal(c.rate, D.RATE_M25.lines[0].rate);
  assert.equal(D.CEMENT_TREND.at(-1).pct, c.pct);
  // the POs the villa has committed
  const committed = by(D.VILLA_COST.committedRows, "label");
  assert.equal(D.POS.find((p) => p.id === "PO-2026-1179").amount, committed["Vitrified tiles PO"].amount);
  assert.equal(D.POS.find((p) => p.id === "PO-2026-1172").amount, committed["uPVC windows PO"].amount);
});

test("equipment: 14 machines, the backhoe's hours, charge-out and fuel, service, papers, the pump bill", () => {
  const E = D.EQUIPMENT;
  assert.equal(E.length, 14);
  assert.equal(E.filter((m) => m.owned).length, 11);
  assert.equal(E.filter((m) => !m.owned).length, 3);
  assert.equal(new Set(E.map((m) => m.id)).size, 14);
  const B = D.BACKHOE;
  assert.equal(sum(B.chargeOut.map((c) => c.hours)), B.october.working);
  for (const c of B.chargeOut) assert.equal(c.hours * B.rate, c.amount, c.project);
  assert.equal(r1(B.alert.litres / B.alert.hours), B.alert.perHour);
  assert.equal(Math.round((B.alert.perHour / B.normal - 1) * 100), B.alert.abovePct);
  assert.equal(B.service.at - B.service.now, B.service.left);
  for (const f of D.FUEL_LOG) {
    assert.equal(r1(f.litres / f.hours), f.perHour, f.day);
    const alert = f.perHour > B.normal * 1.2;
    assert.equal(alert, f.day === "Mon 26", `${f.day}: AR-44 fires only on Mon 26`);
  }
  const mon = D.FUEL_LOG.find((f) => f.day === "Mon 26");
  assert.deepEqual([mon.hours, mon.litres, mon.perHour], [B.alert.hours, B.alert.litres, B.alert.perHour]);
  assert.ok(sum(D.FUEL_LOG.map((f) => f.hours)) <= B.october.working);
  assert.equal(D.GENERATOR_SERVICE.now - D.GENERATOR_SERVICE.at, D.GENERATOR_SERVICE.overdue);
  const h = D.HIRE_BILLS[0];
  assert.equal(h.billed - h.logged, h.gap);
  assert.equal(h.gap * h.rate, h.inQuestion);
  assert.equal(D.PUMP_BOOKING.rate * D.PUMP_BOOKING.minHours, D.PUMP_BOOKING.minCharge);
  assert.equal(D.PUMP_BOOKING.minCharge, D.FRAME_OVERRUN.rows[2].amount, "an 8-hour pump day is the villa's unbudgeted pump");
  assert.equal(F.daysBetween(T, "2026-11-09"), D.VEHICLE_PAPERS[0].days, "tipper insurance in 11 days");
  assert.equal(F.daysBetween(T, "2026-10-25"), D.VEHICLE_PAPERS[1].days);
  const mixer = E.find((m) => m.site === "P-101" && m.glyph === "mixer");
  assert.equal(mixer.hoursToday, D.SITE_REPORT.machines[0].hours, "the report's mixer hours");
  assert.equal(E.find((m) => m.id === D.MOVE_TO_SITE.id).site, D.MOVE_TO_SITE.from);
});

test("workforce: roster, attendance by gang, languages, guest workers, the wage sheet, Rakesh M.'s slip, staff payroll", () => {
  const R = D.ROSTER;
  assert.equal(R.own + R.sub, R.total);
  assert.equal(R.presentOwn + R.presentSub, R.present);
  assert.equal(R.present + R.absent + R.leave, R.total);
  const A = D.ATTENDANCE;
  for (const s of A) {
    assert.equal(sum(s.gangs.map((g) => g.present)), s.present, s.project);
    assert.equal(sum(s.gangs.map((g) => g.roster)), s.roster, s.project);
    assert.equal(s.present + s.absent + s.leave, s.roster, s.project);
    for (const g of s.gangs) assert.ok(g.present <= g.roster, `${s.project} ${g.label}`);
  }
  assert.equal(sum(A.map((s) => s.present)), R.present);
  assert.equal(sum(A.map((s) => s.roster)), R.total);
  assert.equal(sum(A.map((s) => s.absent)), R.absent);
  assert.equal(sum(A.map((s) => s.leave)), R.leave);
  const gangs = A.flatMap((s) => s.gangs);
  assert.equal(sum(gangs.filter((g) => g.own).map((g) => g.present)), R.presentOwn);
  assert.equal(sum(gangs.filter((g) => !g.own).map((g) => g.present)), R.presentSub);
  assert.equal(sum(gangs.filter((g) => g.own).map((g) => g.roster)), R.own);
  assert.equal(sum(gangs.filter((g) => !g.own).map((g) => g.roster)), R.sub);
  // P-101's gangs are the daily report's labour; P-102's 46 got the toolbox talk and helmets
  const p101 = A.find((s) => s.project === "P-101");
  assert.deepEqual(
    p101.gangs.map((g) => g.present),
    D.SITE_REPORT.labour.rows.map((r) => r.n),
  );
  assert.equal(D.SITE_REPORT.labour.total, p101.present);
  const p102 = A.find((s) => s.project === "P-102");
  assert.equal(D.SAFETY.toolbox.of, p102.present);
  assert.equal(D.SAFETY.helmets.of, p102.present);
  // languages and guest workers (everyone not speaking Malayalam came from another state)
  const L = D.LANGUAGES_INDIA;
  assert.equal(sum(L.map((l) => l.n)), R.total);
  const G = D.GUEST_WORKERS;
  assert.equal(sum(L.filter((l) => l.lang !== "Malayalam").map((l) => l.n)), G.total);
  assert.equal(G.onFile + G.toRegister, G.total);
  assert.equal(G.list.length, G.toRegister);
  assert.ok(G.arrivedThisWeek <= G.toRegister);
  // the wage sheet: own workers only (subcontractors pay their own gangs)
  const W = D.WAGE_SHEET;
  for (const l of W.lines) assert.equal(l.workers !== undefined ? l.days * l.rate : l.hours * l.rate, l.amount, l.label);
  assert.equal(sum(W.lines.map((l) => l.amount)), W.total);
  assert.equal(W.total, 278400);
  assert.equal(sum(W.lines.map((l) => l.workers ?? 0)), R.own);
  for (const l of W.lines) if (l.workers) assert.ok(l.days <= l.workers * 6, l.label);
  const masonsAndCarpenters = gangs.filter((g) => g.own && /Masons|Carpenters|carpenters/.test(g.label));
  assert.equal(sum(masonsAndCarpenters.map((g) => g.roster)), W.lines[0].workers);
  assert.equal(sum(gangs.filter((g) => g.own && g.label === "Helpers").map((g) => g.roster)), W.lines[1].workers);
  const WR = D.WAGE_RATES;
  assert.equal((WR.mason / WR.hoursPerDay) * WR.otFactor, WR.otRateMason);
  // Rakesh M.'s slip
  const S = D.RAKESH_SLIP;
  assert.equal(S.days * S.rate, S.wages);
  assert.equal(S.otHours * S.otRate, S.ot);
  assert.equal(S.otRate, WR.otRateMason);
  assert.equal(S.wages + S.ot - S.advance, S.net);
  assert.equal(S.net, 7050);
  // slips sent: 47 on WhatsApp + 3 printed = the 50 own workers
  const SL = D.SLIPS_SENT;
  assert.equal(sum(SL.byLang.map((l) => l.n)), SL.sent);
  assert.equal(SL.sent + SL.printed, SL.of);
  assert.equal(SL.of, R.own);
  for (const l of SL.byLang) assert.ok(l.n <= L.find((x) => x.lang === l.lang).n, l.lang);
  for (const k of Object.keys(D.SLIP_LABELS)) assert.ok(D.SLIP_LANGS.find((x) => x.id === k), k);
  assert.equal(D.SLIP_LANGS.length, 7);
  assert.equal(D.STAFF_PAYROLL.gross, 986500);
});

test("quality and safety: IN-0331's 18 checks, the pour, cubes, the toolbox talk, drawings", () => {
  const I = D.INSPECTION;
  assert.equal(I.checks.length, I.counts.total);
  for (const st of ["pass", "open", "na"]) assert.equal(I.checks.filter((c) => c.state === st).length, I.counts[st], st);
  assert.equal(I.counts.pass + I.counts.open + I.counts.na, I.counts.total);
  assert.deepEqual([I.counts.total, I.counts.pass, I.counts.open, I.counts.na], [18, 15, 2, 1]);
  for (const c of I.checks.filter((c) => c.state === "open")) assert.ok(c.grid && c.note, c.label);
  assert.equal(I.pour.trucks * I.pour.perTruck, I.pour.m3);
  assert.equal(I.cubes.d7 + I.cubes.d28, I.cubes.total);
  assert.equal(F.daysBetween("2026-10-01", "2026-10-08"), 7, "7-day cubes");
  // the last pour (Thu 1 Oct): 7-day cubes Thu 8 Oct, 28-day cubes today
  const R = D.POUR_REGISTER;
  assert.equal(`${F.weekday("2026-10-01")} ${F.dayMonth("2026-10-01")}`, R.last.date);
  assert.equal(R.cubes7.date, F.dayShort(F.addDays("2026-10-01", 7)));
  assert.equal(R.cubes28.date, F.dayShort(F.addDays("2026-10-01", 28)));
  assert.equal(F.daysBetween("2026-10-01", T), 28, "28-day cubes due today");
  assert.match(R.cubes28.note, /today/i);
  const S = D.SAFETY;
  assert.ok(S.toolbox.attended + S.toolbox.late === S.toolbox.of);
  assert.equal(sum(D.DRAWINGS.byKind.map((k) => k.n)), D.DRAWINGS.total);
  assert.equal(D.RFIS.filter((r) => r.status === "Open").length, 1);
});

test("cameras and the time-lapse: 7 cameras, 6 online, 270 days in 11.3 seconds", () => {
  const C = D.CAMERAS;
  assert.equal(C.length, 7);
  assert.equal(C.filter((c) => c.online).length, 6);
  assert.equal(C.filter((c) => c.project === "P-103").length, 0, "none inside a family's home");
  const off = C.find((c) => !c.online);
  assert.equal(off.id, D.CAMERA_OFFLINE.camera);
  assert.equal(off.offlineSince, D.CAMERA_OFFLINE.since);
  const m = (s) => F.mins(s.replace(/ (am|pm)$/, "")) + (s.endsWith("pm") && !s.startsWith("12") ? 720 : 0);
  assert.equal(m(D.CAMERA_OFFLINE.told) - m(D.CAMERA_OFFLINE.since), 15, "AR-28 tells the site after 15 minutes");
  for (const c of C) if (c.clientSees !== "Live") assert.ok(c.reason, `${c.project} ${c.name} says why`);
  const L = D.TIMELAPSE;
  assert.equal(F.daysBetween(D.GANTT.start, T) + 1, L.days);
  assert.equal((18 - 8) * 4, L.perDay, "every 15 minutes, 8 am to 6 pm");
  assert.equal(L.days * L.perDay, L.snapshots);
  assert.equal(L.frames, L.days);
  assert.equal(r1(L.frames / L.fps), L.seconds);
  assert.equal(`0:${String(Math.floor(L.seconds)).padStart(2, "0")}`, L.label);
  assert.equal(r1((L.snapshots * L.kbEach) / 1e6), L.gb);
  for (const k of L.marks) {
    const [d, mo] = k.date.split(" ");
    const iso = `2026-${String(["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(mo) + 1).padStart(2, "0")}-${d.padStart(2, "0")}`;
    assert.equal(F.daysBetween(D.GANTT.start, iso) + 1, k.day, k.label);
  }
  assert.equal((D.CAMERA_PRIVACY.mbps * 3600) / 8 / 1000, D.CAMERA_PRIVACY.gbPerHour);
  assert.equal(D.VIEW_LOG.find((v) => v.who === "Faisal K.").mins, 7);
  for (const id of D.PORTAL.live.cameras) assert.equal(C.find((c) => c.id === id).clientSees, "Live", id);
});

test("automations: 50 rules, 45 in the core, 5 with add-ons, 43 on, 42 runs today", () => {
  const R = D.RULES;
  const K = D.RULE_COUNTS;
  assert.equal(R.length, K.total);
  assert.equal(K.total, 50);
  assert.deepEqual(
    R.map((r) => r.id),
    Array.from({ length: 50 }, (_, i) => `AR-${String(i + 1).padStart(2, "0")}`),
  );
  const core = R.filter((r) => !r.addOn);
  assert.equal(core.length, K.core);
  assert.equal(K.core, 45);
  assert.equal(R.length - core.length, K.addOn);
  assert.deepEqual(
    R.filter((r) => r.addOn === "Gulf payroll pack").map((r) => r.id),
    ["AR-27", "AR-47"],
  );
  assert.deepEqual(
    R.filter((r) => r.addOn === "Developer sales").map((r) => r.id),
    ["AR-48", "AR-49", "AR-50"],
  );
  assert.equal(R.filter((r) => r.on).length, K.on);
  assert.equal(K.on, 43);
  assert.equal(core.filter((r) => r.on).length, K.coreOn);
  assert.equal(K.coreOn, 41);
  assert.equal(R.length - K.on, K.off);
  assert.deepEqual(
    R.filter((r) => !r.on).map((r) => r.id),
    ["AR-05", "AR-11", "AR-40", "AR-43", "AR-48", "AR-49", "AR-50"],
  );
  for (const r of R) assert.ok(D.RULE_GROUPS.includes(r.group), r.id);
  // runs today
  const RT = D.RUNS_TODAY;
  assert.equal(sum(RT.rows.map((r) => r.n)), RT.total);
  assert.equal(RT.total, 42);
  // AR-23 reminds the consultant about RFI-014 the day before its answer is due (tomorrow), so it ran today
  const rfi = D.RFIS.find((r) => r.status === "Open");
  assert.equal(rfi.due, F.dayShort(F.addDays(T, 1)));
  assert.equal(R.find((r) => r.id === "AR-23").runsToday, 1);
  // the evening rules run at 8:30 pm, outside the 9:00 pm to 8:00 am quiet hours (plan.md §3 item 4)
  for (const id of ["AR-20", "AR-29"]) assert.match(R.find((r) => r.id === id).when, /8:30 pm/, id);
  assert.equal(R.find((r) => r.id === "AR-29").lastRun, F.dayShort(F.addDays(T, -1)), "the evening summary last ran yesterday");
  // every rule that ran today ran before now
  const toMin = (t) => {
    const m = /^(\d{1,2}):(\d{2}) (am|pm)$/.exec(t);
    return m ? (Number(m[1]) % 12) * 60 + Number(m[2]) + (m[3] === "pm" ? 720 : 0) : null;
  };
  for (const r of R.filter((x) => x.runsToday)) assert.ok(toMin(r.lastRun) <= D.TODAY.now, `${r.id} last ran ${r.lastRun}`);
  assert.equal(sum(R.map((r) => r.runsToday ?? 0)), RT.total);
  for (const row of RT.rows) {
    const rule = R.find((r) => r.id === row.rule);
    assert.equal(rule.runsToday, row.n, row.rule);
    assert.ok(rule.on, `${row.rule} ran, so it is on`);
  }
  // the week, AR-06's log
  const W = D.WHATSAPP_WEEK;
  assert.equal(W.delivered + W.failed, W.sent);
  assert.ok(W.read <= W.delivered && W.replies <= W.read);
  assert.ok(W.paidAfter <= W.payReminders);
  assert.equal(W.paidAmount, D.COST_PLUS.bills[2].paid);
  const log = D.AR06.log;
  assert.deepEqual([log.filter((l) => l.sent).length, log.filter((l) => l.read).length, log.filter((l) => l.reply).length], [4, 4, 1]);
  // the previews carry the screens' own figures
  const P = D.PREVIEWS;
  assert.match(P["AR-06"].texts.en, new RegExp(`Done: ${D.PORTAL.done}%`));
  assert.equal(D.PORTAL.done, Math.round(D.PROJECTS["P-101"].done));
  assert.match(P["AR-06"].texts.en, /by Mon 2 Nov/);
  assert.match(P["AR-13"].texts.en, new RegExp(`${F.inr(D.VILLA_BILLING.due.total)} with GST is due ${D.VILLA_BILLING.due.dueOn}`));
  const s = D.RAKESH_SLIP;
  for (const v of [s.rate, s.wages, s.ot, s.advance, s.net]) {
    assert.ok(P["AR-45"].texts.hi.includes(F.inr(v)), `Hindi slip has ${F.inr(v)}`);
    assert.ok(P["AR-45"].texts.en.includes(F.inr(v)), `English slip has ${F.inr(v)}`);
    assert.ok(P["AR-45"].texts.ml.includes(F.inr(v)), `Malayalam slip has ${F.inr(v)}`);
  }
  // the wage slip's template exists in the core's three worker languages (plan.md PL2), the worker's own first
  // (review C-15: Malayalam was missing, though 15 of that Saturday's slips went in it)
  assert.deepEqual(Object.keys(P["AR-45"].texts), [s.lang, "en", "ml"]);
  assert.ok(D.SLIPS_SENT.byLang.find((l) => l.lang === "Malayalam").n > 0, "slips went in Malayalam");
  assert.ok(P["AR-45"].texts.ml.includes(D.SLIP_LABELS.ml.bank));
  const g = D.GRNS[1];
  assert.match(P["AR-34"].texts.en, new RegExp(`ordered ${g.ordered.toFixed(1)} m³, received ${g.received.toFixed(1)} m³, short ${g.short.toFixed(1)} m³`));
});

test("Ask Lintora's answers are the other screens' own figures", () => {
  const A = D.ASK_ANSWERS;
  assert.deepEqual(D.ASK_CHIPS.map((c) => c.id), Object.keys(A));
  // money
  assert.match(A.collect.lead, new RegExp(`${F.inr(D.OWED.total)} is still to collect on ${D.OWED.count} bills\\. ${D.OWED.pastThirty.count} are past 30 days, ${F.inr(D.OWED.pastThirty.amount)}`));
  const past = D.RECEIVABLES.filter((r) => r.age > 30);
  assert.equal(A.collect.rows.length, past.length);
  past.forEach((r, i) => assert.equal(A.collect.rows[i].value, `${F.inr(r.amount)} · ${r.age} days`, r.project));
  const ra7 = D.RA_BILLS.find((b) => b.id === "RA-07");
  assert.match(A.collect.note, new RegExp(`${F.inr(ra7.net)}, is due Sat 21 Nov`));
  assert.match(A.collect.note, new RegExp(F.inr(D.OWED.retentionHeld)));
  // the overrun
  assert.match(A.frame.lead, new RegExp(`${F.inr(D.FRAME_OVERRUN.total)} over budget \\(${D.FRAME_OVERRUN.pct.toFixed(1)}%\\)`));
  assert.deepEqual(A.frame.rows.map((r) => r.value), D.FRAME_OVERRUN.rows.map((r) => F.inr(r.amount)));
  // behind schedule
  const behind = Object.values(D.PROJECTS).filter((p) => p.schedule.state === "behind");
  assert.match(A.behind.lead, new RegExp(`^${behind.length} of ${D.PROJECT_ORDER.length} projects`));
  assert.match(A.behind.rows[0].value, new RegExp(`^${D.KOCHI.behind} days behind: ${D.KOCHI.delays.map((d) => `${d.reason.toLowerCase()} ${d.days} days?`).join(", ")}$`));
  assert.match(A.behind.rows[1].value, new RegExp(`^${D.VILLA_SCHEDULE.behind} days behind`));
  assert.match(A.behind.rows[3].value, new RegExp(`^${D.DUBAI.ahead} days ahead`));
  // the draft goes to the PM, never to the client
  assert.match(A.draft.confirm.title, /Deepa R\./);
  assert.doesNotMatch(D.ASK_FOOTER + A.draft.confirm.done, /sent to Faisal/i);
});

test("boards, the site report and the client portal agree with the rest", () => {
  assert.equal(sum(D.BOARDS.map((b) => b.n)), D.BOARD_TOTAL);
  assert.equal(D.BOARD_TOTAL, 39);
  const n = (cols) => sum(cols.map((c) => c.cards.length));
  const b = by(D.BOARDS, "id");
  assert.equal(n(D.CIVIL_COLUMNS), b.civil.n, "civil's 14 include the 3 done this week (change 3)");
  assert.deepEqual(D.CIVIL_COLUMNS.map((c) => c.cards.length), [5, 4, 1, 1, 3]);
  assert.equal(n(D.MEP_COLUMNS), b.mep.n);
  assert.deepEqual(D.MEP_COLUMNS.map((c) => c.cards.length), [4, 3, 2, 2, 0]);
  for (const k of ["finishing", "procurement", "design"]) assert.equal(D.OTHER_BOARDS[k].length, b[k].n, k);
  assert.deepEqual([D.HANDOFF.after.civil, D.HANDOFF.after.mep], [b.civil.n - 1, b.mep.n + 1]);
  const all = [...D.CIVIL_COLUMNS, ...D.MEP_COLUMNS].flatMap((c) => c.cards).concat(Object.values(D.OTHER_BOARDS).flat());
  assert.equal(new Set(all.map((c) => c.id)).size, all.length);
  for (const c of all) if (c.linkedTo) assert.ok(all.find((x) => x.id === c.linkedTo), `${c.id} waits for ${c.linkedTo}`);
  assert.ok(D.CIVIL_COLUMNS.find((c) => c.id === "ready").cards.find((c) => c.id === D.HANDOFF.card));
  // the Calendar and Gantt views show three weeks from the Monday of today's week: every board has cards due inside them
  // (review A3: Finishing, Procurement and Design had no due day at all, so six views were empty)
  const week0 = F.addDays(T, -((new Date(`${T}T00:00:00Z`).getUTCDay() + 6) % 7));
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dueDay = (card) => {
    const m = /^[A-Z][a-z]{2} (\d{1,2}) ([A-Z][a-z]{2})$/.exec(card.due ?? "");
    return m ? F.daysBetween(week0, `2026-${String(MON.indexOf(m[2]) + 1).padStart(2, "0")}-${m[1].padStart(2, "0")}`) : null;
  };
  assert.equal(F.weekday(week0), "Mon");
  for (const [k, cards] of Object.entries(D.OTHER_BOARDS)) {
    const inside = cards.filter((c) => dueDay(c) !== null && dueDay(c) >= 0 && dueDay(c) < 21);
    assert.ok(inside.length >= 2, `${k}: ${inside.length} cards due in the three weeks shown`);
    for (const c of cards) if (c.due) assert.ok(dueDay(c) >= F.daysBetween(week0, T), `${c.id} is not due before today`);
  }
  // a card that names a day in its title is due that day (P-22's delivery, the one day outside the three weeks)
  for (const c of all) {
    const named = /delivery ([A-Z][a-z]{2} \d{1,2} [A-Z][a-z]{2})/.exec(c.title);
    if (named) assert.equal(c.due, named[1], c.id);
  }
  // D-07 is due on the day the schedule's risk line and the weekly update name
  assert.ok(D.VILLA_SCHEDULE.risk.includes(`Decide by ${D.OTHER_BOARDS.design.find((c) => c.id === "D-07").due}`));
  // the site report
  const R = D.SITE_REPORT;
  assert.equal(sum(R.labour.rows.map((r) => r.n)), R.labour.total);
  assert.ok(R.photos.waiting <= R.photos.total);
  for (const k of Object.keys(D.REPORT_LABELS)) assert.ok(D.REPORT_LABELS[k].offline.includes(String(R.photos.waiting)), k);
  assert.equal(R.initials, D.STAFF.jithin.initials);
  // the portal's money is the villa's
  const M = D.PORTAL.money;
  assert.deepEqual([M.contract, M.changes, M.total], [D.VILLA.base, D.VILLA.approvedChanges, D.VILLA.contract]);
  assert.equal(M.contract + M.changes, M.total);
  assert.deepEqual([M.billed, M.paid, M.due, M.workDone], [D.VILLA_BILLING.billed, D.VILLA_BILLING.paid, D.VILLA_BILLING.due.total, D.VILLA_BILLING.workDone]);
  assert.equal(M.dueBy, D.VILLA_BILLING.due.dueOn);
  assert.equal(D.PORTAL.approval.totalAfter, D.VILLA.contractIfCo03);
  assert.equal(D.PORTAL.documents.filter((d) => d.name.startsWith("Receipt")).length, D.VILLA_BILLING.receipts);
  assert.equal(D.PORTAL.late.days, D.VILLA_SCHEDULE.behind);
  assert.equal(D.PORTAL.approval.otpSentTo, D.CLIENTS.faisal.phone);
});

test("the day: everything done today happened before 10:25 am, and the clocks agree", () => {
  const toMin = (t) => {
    const m = /^(\d{1,2}):(\d{2})(?: (am|pm))?$/.exec(t);
    assert.ok(m, t);
    return (Number(m[1]) % 12) * 60 + Number(m[2]) + (m[3] === "pm" ? 720 : 0);
  };
  const now = D.TODAY.now;
  const before = (t, what) => assert.ok(toMin(t) <= now, `${what} at ${t} is before ${D.TODAY.time}`);
  for (const ph of D.SITE_PHOTOS) before(ph.at, ph.id);
  for (const ph of D.HANDOFF_PHOTOS.photos) before(ph.at, ph.id);
  for (const a of D.ATTENDANCE) before(a.at, `${a.project} attendance`);
  for (const v of D.SITE_REPORT.visitors) before(v.at, v.who);
  before(D.SAFETY.toolbox.at, "toolbox talk");
  before(D.SAFETY.permit.from, "PTW-0088 from");
  assert.ok(toMin(D.SAFETY.permit.to) > now, "PTW-0088 is still open");
  before(D.NEWEST_LEAD.time, "the newest lead");
  before(D.GRNS[0].when.replace("Today, ", ""), "GRN-0612");
  before(D.GRNS[0].synced, "GRN-0612 synced");
  before(D.CAMERA_OFFLINE.since, "camera offline");
  before(D.CAMERA_OFFLINE.told, "site told");
  before(D.SITE_NETWORK.lostAt, "network lost");
  for (const v of D.VIEW_LOG) if (v.at !== "Now") before(v.at.split(" to ").at(-1).replace(/^(\d+:\d+)$/, "$1 am"), v.who);
  // the photos waiting are the ones taken after the network dropped
  for (const ph of D.SITE_PHOTOS) assert.equal(ph.sent, toMin(ph.at) < toMin(D.SITE_NETWORK.lostAt), ph.id);
  // the photos are in the order taken, one time each
  const taken = D.SITE_PHOTOS.map((ph) => toMin(ph.at));
  assert.deepEqual(taken, [...new Set(taken)].sort((a, b) => a - b));
  // GRN-0612 synced before the network dropped, and its slip photo is one of the sent ones: the site report and
  // procurement tell one story (review B-14: the report had the slip waiting while procurement showed it synced)
  assert.ok(toMin(D.GRNS[0].synced) < toMin(D.SITE_NETWORK.lostAt), "GRN-0612 synced while the tablet was online");
  const slip = D.SITE_PHOTOS.filter((ph) => ph.what.includes(D.GRNS[0].id));
  assert.equal(slip.length, 1);
  assert.equal(slip[0].sent, true);
  assert.equal(`Today, ${slip[0].at}`, D.GRNS[0].when);
  assert.ok(toMin(slip[0].at) <= toMin(D.GRNS[0].synced));
  assert.ok(D.SITE_REPORT.materialsIn[0].ref.endsWith(slip[0].at));
  assert.equal(D.SITE_PHOTOS.filter((x) => !x.sent).length, D.SITE_REPORT.photos.waiting);
  assert.equal(D.SITE_PHOTOS.length, D.SITE_REPORT.photos.total);
  // "All sent" a minute after now; the clocks the screens print
  assert.equal(toMin(D.SITE_REPORT.syncedAt), now + 1);
  assert.equal(D.SITE_REPORT.date, D.TODAY.short);
  assert.equal(D.CAMERA_PRIVACY.viewer, `Viewed by ${D.STAFF.anil.name} · ${D.TODAY.time.replace(/ (am|pm)$/, "")}`);
  assert.deepEqual(D.PORTAL.times, { local: `${D.TODAY.dubaiTime} your time`, site: `${D.TODAY.time} at the site` });
  // machine hours so far fit the hours since the Kerala sites opened at 8:00 am
  for (const m of D.EQUIPMENT) assert.ok(m.hoursToday * 60 <= now - 8 * 60, `${m.id} ${m.hoursToday} h`);
  // the fuel log is the last 8 working days (Sundays off), ending yesterday
  const last = F.addDays(T, -1);
  assert.equal(D.FUEL_LOG.at(-1).day, `${F.weekday(last)} ${Number(last.slice(8))}`);
  assert.equal(D.FUEL_LOG.length, 8);
  // the tile colour has waited since Wed 21 Oct
  assert.match(D.OTHER_BOARDS.design.find((c) => c.id === "D-07").title, new RegExp(`since Wed 21 Oct \\(${F.daysBetween("2026-10-21", T)} days\\)`));
});

test("honesty: made-up people with masked phones, no banned name, no brand, no web address, no em dash", () => {
  const all = ALL.join("\n");
  // names the founder asked never to show, and agencies we do not name
  assert.doesNotMatch(all, /reshma|odoo partner|zoho partner|zajel|panashi|healthy sugar/i);
  // no real brands of materials, machines, cameras, banks or rival software
  for (const b of BRANDS) assert.doesNotMatch(all, new RegExp(`\\b${b.replace(/[.*+?^${}()|[\]\\&]/g, "\\$&")}\\b`, "i"), b);
  // no web address for the product or anyone else
  assert.doesNotMatch(all, /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|in|ae|io|app|net|org)\b/i);
  // house style: no em dash, no spaced en dash, never "studio"
  assert.doesNotMatch(all, /—/);
  assert.doesNotMatch(all, /\s–\s/);
  assert.doesNotMatch(all, /studio/i);
  assert.doesNotMatch(all, /\bguarantee|\bcomplian/i, "no promises or legal claims");
  // phones are masked: +91 94••• ••118 and +971 50 ••• ••427
  const phones = [];
  const walk = (x) => {
    if (Array.isArray(x)) x.forEach(walk);
    else if (x && typeof x === "object") for (const [k, v] of Object.entries(x)) (k === "phone" || k === "otpSentTo" ? phones.push(v) : walk(v));
  };
  walk(Object.fromEntries(Object.entries(D).filter(([, v]) => typeof v !== "function")));
  assert.ok(phones.length >= 15, `${phones.length} phones`);
  for (const p of phones) assert.match(p, /^(\+91 \d\d••• ••\d{3}|\+971 5\d ••• ••\d{3})$/, p);
  assert.doesNotMatch(all, /\+\d{2,3} ?\d{4,}/, "no unmasked phone number");
  assert.doesNotMatch(all, /\b\d{10}\b/);
  // vehicle numbers are masked
  for (const m of all.matchAll(/KL-\d\d-\S+/g)) assert.match(m[0], /^KL-\d\d-••-\d{4}/, m[0]);
  // people: a first name and an initial
  const people = [
    ...Object.values(D.STAFF),
    ...Object.values(D.DUBAI_STAFF),
    ...Object.values(D.CLIENTS).filter((c) => !c.name.includes(" and ")),
    ...Object.values(D.WORKERS),
    ...Object.values(D.DUBAI_WORKERS),
    ...D.SUBCONTRACTORS.filter((s) => !/sub, Dubai$/.test(s.name)),
    ...D.LEAD_CARDS,
  ];
  for (const p of people) assert.match(p.name, /^[A-Z][a-z]+ [A-Z]\.$/, p.name);
  // dates are plain strings: no Date objects anywhere
  const dates = [];
  const find = (x) => (x instanceof Date ? dates.push(x) : x && typeof x === "object" ? Object.values(x).forEach(find) : null);
  find(Object.fromEntries(Object.entries(D).filter(([, v]) => typeof v !== "function")));
  assert.equal(dates.length, 0);
});

test("resources: each machine's October hours", () => {
  const H = D.MACHINE_OCTOBER_HOURS;
  const others = D.EQUIPMENT.filter((m) => m.id !== D.BACKHOE.id);
  assert.deepEqual(Object.keys(H).sort(), others.map((m) => m.id).sort(), "every machine but the backhoe (its hours are BACKHOE.october)");
  for (const m of others) assert.ok(H[m.id] >= m.hoursToday, `${m.id}: October holds today`);
  for (const m of others) assert.ok(H[m.id] <= 29 * 10, `${m.id}: at most 10 h a day`);
  assert.equal(H[D.HIRE_BILLS[0].id], D.HIRE_BILLS[0].logged, "the pump's hours are its bill's logged hours");
});

/* ———————————————— beyond data.ts: the screens' own words, their SVG ids, the tour's clock, the page's day (review, CODE-9) ———————————————— */

const ts = createRequire(import.meta.url)("typescript");
const KIT_DIR = SRC + "components/proposals/construction/";
const SCREEN_FILES = fs.readdirSync(KIT_DIR).filter((f) => /^screens-.*\.tsx$/.test(f)).sort();
/** Every file whose words reach a screen, a sheet or a tour frame */
const COPY_FILES = [...SCREEN_FILES, "kit.tsx", "art.tsx", "charts.tsx", "frames.tsx", "registry.tsx", "ConstructionScreens.tsx", "ConstructionScreensPrint.tsx", "ConstructionTour.tsx", "ConstructionTourStage.tsx", "Hero.tsx", "logo.tsx"];
const parse = (file) => ts.createSourceFile(file, fs.readFileSync(KIT_DIR + file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

/** JSX attributes whose value is code, never copy */
const CODE_ATTRS = /^(className|class|id|key|type|role|kind|tone|variant|size|d|points|viewBox|transform|fill|stroke|href|src|style|lang|dir|xmlns|preserveAspectRatio|textAnchor|fontWeight|strokeLinecap|strokeLinejoin|clipPath|mask|filter|canvas|frame|align|icon|mode|view|tab|name)$|^data-|^aria-(hidden|live|current|haspopup|controls|labelledby|describedby|orientation)$/;

/**
 * The words a file prints: JSX text and every string and template part that is not an import path, a type, a
 * property key, a `case` label, a comparison's operand or a code attribute's value. Read from the source, never run.
 */
function copyOf(file) {
  const out = [];
  const sf = parse(file);
  const push = (node, text) => {
    const t = text.replace(/\s+/g, " ").trim();
    if (t) out.push({ text: t, line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1 });
  };
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node) || ts.isTypeNode(node) || ts.isTypeAliasDeclaration(node) || ts.isInterfaceDeclaration(node)) return;
    if (ts.isJsxText(node)) push(node, node.text);
    else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node) || ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) {
      const par = node.parent;
      const code =
        (ts.isJsxAttribute(par) && CODE_ATTRS.test(par.name.getText(sf))) ||
        (ts.isPropertyAssignment(par) && par.name === node) ||
        ts.isCaseClause(par) ||
        (ts.isBinaryExpression(par) && /^(===|!==|==|!=)$/.test(par.operatorToken.getText(sf))) ||
        ts.isElementAccessExpression(par);
      if (!code) push(node, node.text);
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

test("the screens' own words keep the honesty rules: no banned name, no brand, no web address, no dash, no unmasked phone", () => {
  let read = 0;
  for (const file of COPY_FILES) {
    const words = copyOf(file);
    read += words.length;
    for (const { text, line } of words) {
      const at = `${file}:${line} "${text.slice(0, 90)}"`;
      assert.doesNotMatch(text, /reshma|odoo partner|zoho partner|zajel|panashi|healthy sugar|accounts\.marketlube|\.vercel\.app/i, at);
      // a brand is a word of copy: a string with a space, or JSX text (a lone lower-case token is a code value, such as a chart's "axis")
      if (/\s/.test(text) || /^[A-Z]/.test(text))
        for (const b of BRANDS) assert.doesNotMatch(text, new RegExp(`(?<![\\w-])${b.replace(/[.*+?^${}()|[\]\\&]/g, "\\$&")}(?![\\w-])`, "i"), `${at}: ${b}`);
      assert.doesNotMatch(text, /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|ae|io|app|net|org)\b/i, at);
      assert.doesNotMatch(text, /—/, at);
      assert.doesNotMatch(text, /\s–\s/, at);
      assert.doesNotMatch(text, /\bstudio\b/i, at);
      // a promise or a legal claim; "bank guarantee" and "performance guarantee" are things a contractor tracks, never a promise of ours
      assert.doesNotMatch(text, /(?<!\b(?:bank|performance|advance) )\bguarantee|\bcomplian/i, at);
      assert.doesNotMatch(text, /\+\d{2,3} ?\d{4,}|\b\d{10}\b/, `${at}: an unmasked phone number`);
    }
  }
  assert.ok(read > 3000, `${read} pieces of copy read`);
  // the reader bites: a planted line is caught
  assert.ok(copyOf("screens-owner.tsx").some((w) => /Opening/.test(w.text)), "reads template strings");
  assert.ok(copyOf("kit.tsx").some((w) => w.text === "Sample data"), "reads JSX text");
});

test("every SVG definition's id is the drawn copy's own (uid or useSvgId), never a fixed word or a hash", () => {
  // The page draws a screen up to three times (the hero, the viewer, a print sheet) and hides the first two on
  // paper. With an id shared between copies, a sheet's url(#id) pointed at a hidden definition and the browser
  // dropped the clip or the fill: avatars printed as squares, camera pictures lost their sky (review, CODE-2).
  const DEFS = new Set(["clipPath", "linearGradient", "radialGradient", "pattern", "mask", "filter", "marker", "symbol"]);
  // files drawn on the page (the tour's title card has one fixed clip: it is drawn once, on the stage alone)
  const files = [...SCREEN_FILES, "kit.tsx", "art.tsx", "charts.tsx", "frames.tsx", "logo.tsx", "qr.tsx"];
  let defs = 0;
  for (const file of files) {
    const sf = parse(file);
    const src = sf.getFullText();
    const visit = (node) => {
      if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && DEFS.has(node.tagName.getText(sf))) {
        const id = node.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === "id");
        const at = `${file}:${sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1} <${node.tagName.getText(sf)}>`;
        assert.ok(id, `${at} has an id`);
        const init = id.initializer;
        assert.ok(init && ts.isJsxExpression(init), `${at}: its id is a fixed word (${init?.getText(sf)})`);
        const expr = init.expression.getText(sf);
        assert.doesNotMatch(expr, /hash/i, `${at}: its id is a hash of what it draws (${expr}), the same on every copy`);
        // the expression's root name is the screen's uid, or a name this file made from the uid or from useSvgId
        const root = /[A-Za-z_$][\w$]*/.exec(expr.replace(/^`\$\{/, ""))?.[0];
        const own = new RegExp(`\\bconst ${root} = (?:useSvgId\\(|[^;\\n]*\\buid\\b)`).test(src);
        assert.ok(root === "uid" || own, `${at}: its id (${expr}) comes from neither uid nor useSvgId`);
        // and a `uid` is the screen's prop, never a local name for a hash (CameraFeed's was `cf${hashSeed(...)}`)
        for (const m of src.matchAll(/\b(?:const|let) uid = ([^;\n]*)/g)) assert.match(m[1], /^useSvgId\(|\buid\b/, `${file}: a local uid made from ${m[1].slice(0, 60)}`);
        defs++;
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
    // and nothing points at a fixed id
    for (const { text, line } of copyOf(file)) assert.doesNotMatch(text, /^url\(#[\w-]+\)$/, `${file}:${line} points at a fixed id`);
  }
  assert.ok(defs >= 8, `${defs} definitions checked`);
  // the two kit files that draw definitions take their ids from useId, through one helper
  assert.match(fs.readFileSync(KIT_DIR + "art.tsx", "utf8"), /export const useSvgId = \(prefix: string\) => `\$\{prefix\}\$\{useId\(\)/);
});

test("no heading tag inside a sample screen's kit: a screen is a picture in the page, not part of its outline", () => {
  // TopBar's <h2> made "Good morning, Anil" the page's first H2, before "At a glance" (review, PAGE-3 and W10)
  const files = fs.readdirSync(KIT_DIR).filter((f) => /^screens-.*\.tsx$/.test(f));
  assert.equal(files.length, 8, "the eight screen files");
  let inDialogs = 0;
  for (const file of ["kit.tsx", "art.tsx", "charts.tsx", "frames.tsx", "registry.tsx", "ConstructionScreens.tsx", "ConstructionScreensPrint.tsx", "Hero.tsx", ...files]) {
    const sf = parse(file);
    const visit = (node) => {
      if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
        const tag = node.tagName.getText(sf);
        const at = `${file}:${sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1}`;
        // everything the kit draws and every screen: no h1 or h2 anywhere
        if (/^h[12]$/.test(tag)) assert.fail(`${at} draws <${tag}>`);
        if (/^h[3-6]$/.test(tag)) {
          if (!/^screens-/.test(file)) assert.fail(`${at} draws <${tag}>`);
          // in a screen, an h3 or h4 only as the title of a sheet or pop-up that opens on a click (role "dialog"):
          // never in a screen's resting state, which the page's HTML, the print sheets and the PDF's outline carry.
          // The first PDF of the review listed "Labour", "Work done", "Photos", "Backhoe loader" and two more as
          // bookmarks under "Sample screens" (the final check, 11 Oct 2026)
          let dialog = false;
          for (let up = node.parent; up && !dialog; up = up.parent)
            if (ts.isJsxElement(up) && /\brole=(?:"dialog"|\{[^}]*"dialog"[^}]*\})/.test(up.openingElement.getText(sf))) dialog = true;
          assert.ok(dialog, `${at} draws <${tag}> outside a dialog`);
          inDialogs++;
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
  }
  assert.equal(inDialogs, 6, "the six sheets and pop-ups that keep a heading for their title");
});

test("the tour's clock: 16 scenes, 162 beats, 77,760 ms, and the page's \"78-second\"", async () => {
  const TL = await load("components/proposals/construction/tour-timeline.ts");
  assert.equal(TL.SCENE_ORDER.length, 16);
  assert.deepEqual(Object.values(TL.SCENE_BEATS), [10, 11, 11, 9, 11, 11, 11, 10, 10, 8, 10, 10, 10, 11, 11, 8], "screens.md §4, re-timed to the voice-over");
  assert.equal(sum(Object.values(TL.SCENE_BEATS)), 162);
  assert.equal(TL.BEAT, 480, "125 BPM");
  assert.equal(TL.TOTAL, 77760);
  // the music's downbeats (beats 2, 6, 10 ...): scene 2, the procurement scene and the end card each start on one
  for (const id of ["today", "procurement", "end"]) assert.equal((TL.sceneSpan(id)[0] / TL.BEAT - 2) % 4, 0, `${id} on a downbeat`);
  // each scene's voice line starts inside its scene
  for (const id of TL.SCENE_ORDER) { const [a, b] = TL.sceneSpan(id); assert.ok(TL.LINE_AT[id] >= a && TL.LINE_AT[id] < b, `${id}'s line`); }
  // the scenes tile the film: each starts where the one before ends
  let at = 0;
  for (const id of TL.SCENE_ORDER) {
    const [a, b] = TL.sceneSpan(id);
    assert.equal(a, at, id);
    assert.equal(b - a, TL.SCENE_BEATS[id] * TL.BEAT, id);
    assert.equal(TL.sceneAt(a), id);
    assert.equal(TL.sceneAt(b - 1), id);
    at = b;
  }
  assert.equal(at, TL.TOTAL);
  // every key lies inside the film, and inside the scene its name begins with
  const PREFIX = { tile: "title", posts: "title", beam: "title", word: "title", desc: "title", title: "title", today: "today", leads: "leads", estimate: "leads", sched: "schedule", boards: "boards", site: "site", cam: "cameras", proc: "procurement", subs: "subcontractors", equip: "equipment", work: "workforce", acc: "accounts", auto: "automations", ask: "ask", portal: "portal", end: "end" };
  for (const [name, t] of Object.entries(TL.KEYS)) {
    const prefix = Object.keys(PREFIX).filter((p) => name.startsWith(p)).sort((x, y) => y.length - x.length)[0];
    assert.ok(prefix, `${name} names its scene`);
    const [a, b] = TL.sceneSpan(PREFIX[prefix]);
    assert.ok(t >= a && t <= b, `${name} (${t} ms) is inside ${PREFIX[prefix]} (${a} to ${b})`);
  }
  // a camera move, a fade and a slide all end before the shortest scene does
  for (const d of [TL.FADE, TL.MOVE, TL.SLIDE, TL.CAPTION_IN, TL.INTRO, TL.PAN, TL.FOLLOW]) assert.ok(d > 0 && d < 8 * TL.BEAT);
  // the page: one line a scene, and the length it prints
  const C = await load("content/proposals/construction-erp-software.ts");
  assert.equal(C.TOUR_LINES.length, TL.SCENE_ORDER.length, "one caption a scene");
  const secs = Math.round(TL.TOTAL / 1000);
  assert.equal(secs, 78);
  assert.match(C.proposal.tour.description, new RegExp(`^A ${secs}-second tour of ${D.PRODUCT} on sample data`));
});

test("the page's sample day is the screens' day: each row's time and figures are data.ts's own", async () => {
  const C = await load("content/proposals/construction-erp-software.ts");
  const day = Object.fromEntries(C.proposal.day.map((d) => [d.time, d.what]));
  const rule = (id) => D.RULES.find((r) => r.id === id);
  const words = { 1: "One", 2: "Two", 3: "Three", 4: "Four" };
  // 7:30 am, the morning plan (AR-19; its time is the founder's open decision 3, so the page follows the data whichever way it goes)
  assert.ok(day[rule("AR-19").lastRun].includes(`reaches ${rule("AR-19").runsToday} people on WhatsApp`));
  // attendance at the Kochi building
  const kochi = D.ATTENDANCE.find((a) => a.project === "P-102");
  assert.ok(day[kochi.at].includes(`${kochi.present} people`));
  // the toolbox talk
  const tb = D.SAFETY.toolbox;
  assert.ok(day[tb.at].includes(`${tb.attended} of ${tb.of} sign in`));
  assert.ok(day[tb.at].toLowerCase().includes(tb.topic.toLowerCase()));
  // the client's view from Dubai
  const faisal = D.VIEW_LOG.find((v) => v.who === D.CLIENTS.faisal.name);
  assert.ok(day[`${faisal.at.split(" to ")[0]} am`].includes(`for ${faisal.mins} minutes`));
  // the cement delivery, photographed by the site engineer whose stamp the screens print
  const grn = D.GRNS[0];
  const cement = day[grn.when.replace("Today, ", "")];
  assert.ok(cement.includes(`${grn.received} bags of cement`));
  assert.match(cement, /The site engineer photographs the delivery slip/);
  assert.equal(D.SITE_REPORT.initials, D.STAFF.jithin.initials);
  assert.match(D.STAFF.jithin.role, /^Site engineer/);
  // the gate camera
  assert.ok(day[D.CAMERA_OFFLINE.told].includes(`offline since ${D.CAMERA_OFFLINE.since.replace(" am", "")}`));
  // the steel check: called by AR-24, with the open checks it still has
  assert.ok(day[rule("AR-24").lastRun].startsWith("The steel check"));
  assert.ok(day[rule("AR-24").lastRun].includes(`${words[D.INSPECTION.counts.open]} items are still open`));
  // now: Today's tiles
  const now = day[D.TODAY.time];
  const TT = D.TODAY_TILES;
  assert.ok(now.includes(`${TT.labourIndia} workers on the Kerala sites and ${TT.labourDubai} in Dubai, ${TT.alerts} alerts and ${TT.approvals} approvals`));
  // the evening: the daily reports go after the screen's "Send for approval" time
  assert.ok(day[D.SITE_REPORT.sendAfter].startsWith("Site engineers send their daily reports"));
  // every row is one of these nine, in the order of the clock
  assert.equal(C.proposal.day.length, 9);
  const mins = (t) => {
    const m = /^(\d{1,2}):(\d{2}) (am|pm)$/.exec(t);
    return (Number(m[1]) % 12) * 60 + Number(m[2]) + (m[3] === "pm" ? 720 : 0);
  };
  const times = C.proposal.day.map((d) => mins(d.time));
  assert.deepEqual(times, [...times].sort((a, b) => a - b));
});

test("figures written inside strings repeat the numbers beside them", () => {
  const rule = (id) => D.RULES.find((r) => r.id === id);
  const toMin = (t) => {
    const m = /^(\d{1,2}):(\d{2}) (am|pm)$/.exec(t);
    return (Number(m[1]) % 12) * 60 + Number(m[2]) + (m[3] === "pm" ? 720 : 0);
  };
  // AR-28 tells the site after 15 minutes offline: the gate camera's own two times
  assert.equal(rule("AR-28").when, `${toMin(D.CAMERA_OFFLINE.told) - toMin(D.CAMERA_OFFLINE.since)} minutes offline in site hours`);
  // AR-46's first reminder is the visa window the workforce screen counts
  assert.ok(rule("AR-46").when.startsWith(`${D.VISA_WINDOW_DAYS}, `));
  // AR-33 ran at the hour its rule names; AR-06 at the hour its opened card names
  assert.ok(rule("AR-33").when.startsWith(rule("AR-33").lastRun));
  assert.ok(rule("AR-06").when.endsWith(D.AR06.at.split(" Kozhikode")[0]));
  // the weekly update's two clocks are 90 minutes apart, as the two companies' are
  const [, koz, dxb] = /^(\d{1,2}:\d{2} [ap]m) Kozhikode time \((\d{1,2}:\d{2} [ap]m) in Dubai\)/.exec(D.AR06.at);
  assert.equal(toMin(koz) - toMin(dxb), D.TODAY.now - D.TODAY.dubaiNow);
  assert.ok(D.AR06.at.includes(`Never ${D.QUIET_HOURS.from} to ${D.QUIET_HOURS.to}`));
  // the draft Ask writes has the photos the rule and its preview send
  assert.ok(D.ASK_ANSWERS.draft.lead.endsWith(`with ${D.AR06.photos} photos.`));
  assert.equal(D.PREVIEWS["AR-06"].photos, D.AR06.photos);
  assert.ok(D.PREVIEWS["AR-06"].texts.en.includes(`${D.AR06.photos} photos below`));
  // the client's camera hours are the cameras' own
  const short = (t) => t.replace(/:00/g, "");
  assert.equal(D.CAMERA_PRIVACY.clientHours, short(D.HOURS.cameras));
  // RA-05's period ends before its photos were taken and before today
  const last = Number(/^1 to (\d+) Oct$/.exec(D.RA05.period)[1]);
  assert.ok(last < Number(T.slice(8)));
  assert.ok(D.RA05_PHOTOS.block.at.startsWith(F.dayShort(`2026-10-${last}`)), "the block work photo is the period's last day");
  // TDS on an individual is the rate RA-05 deducts
  assert.equal(D.TAX.tdsIndividual, D.RA05.deductions.find((d) => d.id === "tds").rate);
  // the door frames on the site report are the board's card
  const frames = D.SITE_REPORT.work.find((w) => w.label === "FF door frames");
  assert.equal(D.CIVIL_COLUMNS.flatMap((c) => c.cards).find((c) => c.title === "FF door frames").note, `${frames.done} of ${frames.of}`);
});
