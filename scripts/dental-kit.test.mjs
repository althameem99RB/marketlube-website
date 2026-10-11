/**
 * Odanta's UI kit (src/components/proposals/dental; build manifest §6.C and §8, plan §9.5 item 1):
 *   · the formats (rupees with Indian grouping, dinars with three decimals, dates, times, the camera ease);
 *   · every sum the sample screens print (data.ts), recounted from the rows;
 *   · every canned Ask Odanta answer against the rows it cites;
 *   · decision C22's call rules (CALL_RULES and every call time in the data);
 *   · the words in every .ts and .tsx file of the UI folder, files later lanes add included: no "[Product]"
 *     placeholder, no tel:, mailto: or wa.me, none of plan §12.1's patterns, no exclamation mark (the one
 *     exception: the voice-over's "Meet Odanta!" in tour-timeline.ts), no call window but 9 am to 6 pm
 *     (answering: 8 am to 8 pm), no Malayalam but "മലയാളം" and no Arabic.
 *   node scripts/dental-kit.test.mjs
 *   node --experimental-strip-types --test scripts/dental-kit.test.mjs
 * (On a Node that doesn't strip types by default, the first form runs itself again with the flag.)
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.features?.typescript) {
  const run = spawnSync(
    process.execPath,
    ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)],
    { stdio: "inherit" },
  );
  process.exit(run.status ?? 1);
}

const { SRC } = await import("./lib/ts-hooks.mjs");
const UI = path.join(SRC, "components/proposals/dental");
const load = (rel) => import(pathToFileURL(path.join(UI, rel)).href);
const D = await load("data.ts");
const F = await load("format.ts");
const ts = createRequire(import.meta.url)("typescript");

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
/** "₹4,58,800" → 458800 */
const rupees = (s) => Number(String(s).replace(/[₹,\s]/g, ""));
/** every rupee figure in a sentence, in order */
const figures = (s) => [...s.matchAll(/₹[\d,]+(?:\.\d+)?/g)].map((m) => rupees(m[0]));
const inWindow = (text12) => {
  const m = F.mins(F.from12(text12));
  return m >= F.mins(F.from12(D.CALL_RULES.window[0])) && m <= F.mins(F.from12(D.CALL_RULES.window[1]));
};

/* ———————————————— formats ———————————————— */

test("formats: Indian grouping by hand, three-decimal dinars, the screens' dates and times", () => {
  assert.equal(F.inr(48350), "₹48,350");
  assert.equal(F.inr(1248600), "₹12,48,600");
  assert.equal(F.inr(100000), "₹1,00,000");
  assert.equal(F.inr(950), "₹950");
  assert.equal(F.inr(0), "₹0");
  assert.equal(F.inr(16.33, 2), "₹16.33");
  assert.equal(F.indian(12345678), "1,23,45,678");
  assert.equal(F.num(3486), "3,486");
  assert.equal(F.kwd3(12.5), "12.500");
  assert.equal(F.kwd3(1234.5), "1,234.500");
  assert.equal(F.pct(0.635), "64%");
  assert.equal(F.pctOf(49, 812, 1), "6.0%");
  assert.equal(F.lakh(1500000), "15 lakh");
  assert.equal(F.lakh(1248600), "12.5 lakh");
  assert.equal(F.masked("214"), "+91 98••• ••214");
  assert.equal(F.dayShort("2026-10-26"), "Mon 26 Oct");
  assert.equal(F.dayShort("2026-10-27"), "Tue 27 Oct");
  assert.equal(F.dayMonth("2026-11-03"), "3 Nov");
  assert.equal(F.dayLong("2026-10-26"), "Monday, 26 October 2026");
  assert.equal(F.dayMonthYear("2026-11-25"), "25 Nov 2026");
  assert.equal(F.addDays("2026-10-26", 30), "2026-11-25");
  assert.equal(F.daysIn(2026, 10), 31);
  assert.equal(F.weekday("2026-10-01"), 4, "1 Oct 2026 is a Thursday");
  assert.equal(F.t12("16:30"), "4:30 pm");
  assert.equal(F.t12("09:00"), "9:00 am");
  assert.equal(F.t12("12:00"), "12:00 pm");
  assert.equal(F.hm12("15:00"), "3:00");
  assert.equal(F.from12("4:30 pm"), "16:30");
  assert.equal(F.from12("12:00 pm"), "12:00");
  assert.equal(F.fromMins(990), "16:30");
  // the camera ease is cubic-bezier(0.16, 1, 0.3, 1): 0 to 1, never backwards, most of the move early
  assert.equal(F.camEase(0), 0);
  assert.equal(F.camEase(1), 1);
  let prev = 0;
  for (let i = 1; i <= 200; i++) {
    const v = F.camEase(i / 200);
    assert.ok(v >= prev - 1e-9, `camEase falls at ${i / 200}`);
    prev = v;
  }
  assert.ok(Math.abs(F.camEase(0.5) - 0.9718) < 0.001, `camEase(0.5) = ${F.camEase(0.5)}`);
  assert.equal(F.easeOutCubic(1), 1);
  assert.equal(F.countUp(48350, 1), 48350);
  assert.equal(F.countUp(48350, 0), 0);
  assert.equal(F.countInt(34, 0.5) % 1, 0);
  const src = fs.readFileSync(path.join(UI, "format.ts"), "utf8");
  assert.ok(!/Intl\.|toLocale/.test(src), "format.ts writes numbers by hand (no Intl)");
});

/* ———————————————— today ———————————————— */

test("today: 34 visits = 9 done + 3 in chair + 2 waiting + 18 to come + 1 missed + 1 cancelled, and the chair list agrees", () => {
  const V = D.VISITS;
  const T = D.VISITS_TODAY;
  const n = (s) => V.filter((v) => v.status === s).length;
  assert.equal(V.length, 34);
  assert.equal(T.total, 34);
  assert.equal(n("done"), 9);
  assert.equal(n("inChair"), 3);
  assert.equal(n("waiting"), 2);
  assert.equal(n("confirmed") + n("notConfirmed"), 18);
  assert.equal(n("missed"), 1);
  assert.equal(n("cancelled"), 1);
  assert.deepEqual([T.done, T.inChair, T.waiting, T.toCome, T.missed, T.cancelled], [9, 3, 2, 18, 1, 1]);
  assert.equal(T.done + T.inChair + T.waiting + T.toCome + T.missed + T.cancelled, T.total);
  assert.equal(T.missedOrCancelled, T.missed + T.cancelled);
  assert.deepEqual([1, 2, 3, 4].map((c) => V.filter((v) => v.chair === c).length), [9, 7, 12, 6], "visits by chair");
  assert.deepEqual(V.filter((v) => v.newPatient).map((v) => v.patient).sort(), ["Aadhi", "Anoop K", "Haris", "Krish"]);
  assert.equal(T.newPatients, 4);
  assert.equal(T.newPatients + T.returning, T.total);
  assert.equal(V.filter((v) => v.walkIn).length, T.walkIns);
  const byTime = (a, b) => F.mins(a.start) - F.mins(b.start);
  assert.deepEqual(V.filter((v) => v.status === "notConfirmed").sort(byTime).map((v) => v.patient), [...T.notConfirmed]);
  assert.deepEqual(D.NOT_CONFIRMED.map((x) => x.patient), [...T.notConfirmed]);
  for (const x of D.NOT_CONFIRMED) {
    const v = V.find((y) => y.patient === x.patient);
    assert.equal(F.hm12(v.start), x.time, x.patient);
  }
  const now = F.mins(D.TODAY.now);
  for (const v of V) {
    assert.equal(v.id, `c${v.chair}-${v.start.replace(":", "")}`, "id = chair + start");
    assert.equal(v.dentist, D.CHAIRS.find((c) => c.chair === v.chair).dentist, `${v.id} dentist`);
    assert.ok(F.mins(v.end) > F.mins(v.start), `${v.id} ends after it starts`);
    assert.ok(F.mins(v.start) >= F.mins("09:00") && F.mins(v.end) <= F.mins("19:00"), `${v.id} inside 9:00 am to 7:00 pm`);
    assert.ok(F.mins(v.end) <= F.mins(D.LUNCH.start) || F.mins(v.start) >= F.mins(D.LUNCH.end), `${v.id} not over lunch`);
    if (v.status === "done") assert.ok(F.mins(v.end) <= now, `${v.id} done before 11:40`);
    if (v.status === "inChair") assert.ok(F.mins(v.start) <= now && now < F.mins(v.end), `${v.id} in the chair at 11:40`);
    if (v.status === "missed") assert.ok(F.mins(v.start) < now, `${v.id} missed`);
    if (v.status === "waiting") assert.ok(F.mins(v.checkedIn) <= now && F.mins(v.start) >= now, `${v.id} waiting`);
    if (v.status === "confirmed" || v.status === "notConfirmed") assert.ok(F.mins(v.start) > now, `${v.id} still to come`);
    assert.ok(v.work.length > 0, `${v.id} prints its treatment in words`);
  }
  for (const c of [1, 2, 3, 4]) {
    const list = V.filter((v) => v.chair === c);
    for (let i = 1; i < list.length; i++) assert.ok(F.mins(list[i].start) >= F.mins(list[i - 1].end), `chair ${c}: ${list[i].id} overlaps`);
  }
  assert.equal(V.filter((v) => v.bookedBy === "Odanta Voice").map((v) => v.patient).join(), "Haris");
  assert.deepEqual(V.filter((v) => v.alert).map((v) => v.patient).sort(), ["Athira Varghese", "Johny Kurian"]);
});

test("today: chairs now, who is waiting, the free times and the calendar's move all follow from the chair list", () => {
  const V = D.VISITS;
  const now = F.mins(D.TODAY.now);
  for (const c of D.CHAIRS_NOW) {
    const list = V.filter((v) => v.chair === c.chair && v.status !== "cancelled");
    const cur = list.find((v) => F.mins(v.start) <= now && now < F.mins(v.end));
    const next = list.find((v) => F.mins(v.start) >= (cur ? F.mins(cur.end) : now));
    if (c.patient) {
      assert.equal(cur.patient, c.patient);
      assert.equal(cur.work, c.work);
      assert.equal(c.minutes, now - F.mins(cur.start), `chair ${c.chair} minutes`);
      assert.equal(c.of, F.mins(cur.end) - F.mins(cur.start), `chair ${c.chair} length`);
    } else {
      assert.equal(cur, undefined, `chair ${c.chair} is free`);
      assert.equal(c.free, `Free until ${F.hm12(next.start)}`);
    }
    assert.ok(c.next.startsWith(next.patient), `chair ${c.chair} next ${next.patient}`);
    if (next.status === "waiting") assert.equal(c.nextNote, `waiting since ${next.checkedIn}`);
  }
  for (const w of D.WAITING_NOW) {
    const v = V.find((x) => x.patient === w.patient);
    assert.equal(v.status, "waiting");
    assert.equal(v.checkedIn, w.since);
    assert.equal(v.chair, w.chair);
  }
  const free = (chair, hm) =>
    !V.some((v) => v.chair === chair && v.status !== "cancelled" && F.mins(v.start) < F.mins(hm) + 30 && F.mins(hm) < F.mins(v.end));
  for (const t of D.FREE_TODAY.chair3) assert.ok(free(3, t), `chair 3 free at ${t}`);
  for (const t of D.FREE_TODAY.chair1) assert.ok(free(1, t), `chair 1 free at ${t}`);
  for (const t of D.FREE_TODAY.drawerChips) assert.ok(free(3, F.from12(`${t} pm`)), `drawer chip ${t}`);
  // Odanta Voice offered 4:30 and 5:00 before Haris took 4:30
  assert.ok(!free(3, "16:30") && free(3, "17:00"));
  const m = D.CALENDAR_MOVE;
  const moved = D.visitById(m.visit);
  assert.equal(moved.patient, m.patient);
  assert.equal(moved.start, m.from);
  assert.ok(free(m.chair, m.to), "the move's target slot is free");
  const busy = V.find((v) => v.chair === m.chair && v.start === "18:00");
  assert.equal(m.clash, `Chair ${m.chair} is busy ${F.hm12(busy.start)} to ${F.hm12(busy.end)}`);
  assert.equal(m.toast, `Moved to ${F.t12(m.to)}. Send ${m.patient.split(" ")[0]} a WhatsApp?`);
});

test("tomorrow: 28 visits, 19 confirmed = 15 by WhatsApp + 4 by AI call at 10:00 am, 9 not yet", () => {
  const T = D.TOMORROW;
  assert.equal(T.label, F.dayShort(T.iso));
  assert.equal(T.iso, D.TODAY.tomorrowIso);
  assert.equal(T.confirmed, T.byWhatsApp + T.byAiCall);
  assert.equal(T.notYet, T.visits - T.confirmed);
  assert.equal(T.whatsAppSent, T.byWhatsApp + T.notYet);
  assert.equal(T.visits, T.whatsAppSent + T.byAiCall);
  assert.deepEqual([T.visits, T.confirmed, T.byWhatsApp, T.byAiCall, T.notYet], [28, 19, 15, 4, 9]);
  assert.ok(inWindow(T.aiCallAt) && inWindow(T.voiceCallsAt));
  assert.equal(D.WEEK[0].visits, D.VISITS_TODAY.total);
  assert.equal(D.WEEK[1].visits, T.visits);
  assert.ok(D.isClosed("2026-10-25") && D.isClosed("2026-10-20") && D.isClosed("2026-10-02") && !D.isClosed("2026-10-26"));
  for (const d of Object.keys(D.OCTOBER_VISITS)) assert.ok(!D.isClosed(`2026-10-${String(d).padStart(2, "0")}`), `${d} Oct is open`);
  assert.equal(D.OCTOBER_VISITS[26], D.VISITS_TODAY.total);
});

/* ———————————————— follow-ups and calls ———————————————— */

test("follow-ups: 43 = 12 + 18 + 7 + 6, 2 done; each tab's rows agree with the data", () => {
  const U = D.FOLLOW_UPS;
  const c = Object.fromEntries(U.tabs.map((t) => [t.key, t.count]));
  assert.deepEqual([c.all, c.confirm, c.recalls, c.payments, c.calls], [43, 12, 18, 7, 6]);
  assert.equal(c.confirm + c.recalls + c.payments + c.calls, c.all);
  assert.equal(U.total, c.all);
  assert.equal(U.confirmToday + U.confirmTomorrow, c.confirm);
  assert.equal(U.confirmToday, D.VISITS_TODAY.notConfirmed.length);
  assert.equal(U.confirmTomorrow, D.TOMORROW.notYet);
  assert.equal(U.rows.length, 5);
  const B = D.FOLLOW_UPS_BY_TAB;
  assert.equal(B.calls.length, c.calls);
  assert.equal(B.calls.filter((r) => r.done).length, U.done);
  assert.equal(B.payments.length, c.payments);
  assert.deepEqual(B.payments.map((r) => r.who), D.BILLS_OPEN.map((b) => b.patient));
  B.payments.forEach((r, i) => assert.equal(figures(r.reason)[0], D.BILLS_OPEN[i].balance, r.who));
  assert.equal(B.recalls.length + D.RECALLS.more, c.recalls);
  assert.deepEqual(B.recalls.map((r) => r.who), D.RECALLS.rows.map((r) => r.name));
  assert.equal(B.confirm.length, U.confirmToday + 1, "three of today's, then tomorrow's as one row");
  assert.ok(B.confirm.at(-1).who.startsWith(String(U.confirmTomorrow)));
  assert.equal(U.footer.text, `Tomorrow's ${D.TOMORROW.notYet} unconfirmed visits: Odanta Voice calls at ${D.TOMORROW.voiceCallsAt}`);
  assert.equal(U.footer.all, `See all ${U.total}`);
  const kiran = U.rows.find((r) => r.who === "Kiran Davis");
  assert.match(kiran.detail, /AI called 11:05, no answer/);
  assert.match(kiran.detail, /next call tomorrow 10:00 am/);
  const navas = U.rows.find((r) => r.who === "Navas K");
  assert.equal(figures(navas.reason)[0], D.BILLS_OPEN.find((b) => b.patient === "Navas K").balance);
});

test("calls: 23 = 14 in + 9 out; outcomes 8 + 4 + 4 + 3 + 2 + 2; English 17 + Malayalam 6", () => {
  const C = D.CALLS;
  assert.equal(C.in + C.out, C.total);
  assert.equal(C.total, 23);
  assert.equal(sum(Object.values(C.inbound)), C.in);
  const o = C.outbound;
  assert.equal(o.confirmations + o.checkIn + o.returnedMissed + o.nextVisit + o.missedVisit, C.out);
  assert.equal(o.nextVisitBooked + o.nextVisitNoAnswer, o.nextVisit);
  const out = Object.fromEntries(C.outcomes.map((x) => [x.key, x.value]));
  assert.deepEqual(C.outcomes.map((x) => x.value), [8, 4, 4, 3, 2, 2]);
  assert.equal(sum(C.outcomes.map((x) => x.value)), C.total);
  assert.equal(out.booked, C.inbound.booked + C.inbound.moved + o.returnedMissed + o.nextVisitBooked);
  assert.equal(out.confirmed, o.confirmations);
  assert.equal(out.questions, C.inbound.questions);
  assert.equal(out.handed, C.inbound.handedOver);
  assert.equal(out.noAnswer, o.nextVisitNoAnswer + o.missedVisit);
  assert.equal(out.other, C.inbound.hungUp + o.checkIn);
  assert.equal(C.languages.english + C.languages.malayalam, C.total);
  assert.deepEqual([C.languages.english, C.languages.malayalam], [17, 6]);
  assert.equal(C.card.calls, `${C.total} calls today`);
  assert.equal(C.card.booked, `${out.booked} visits booked or moved`);
  assert.equal(C.card.handed, `${out.handed} handed to your team`);
  assert.equal(D.CALL_LOG.length, 8);
  const L = D.LIVE_CALL;
  const opening = L.lines[0];
  assert.equal(opening.who, "ai");
  assert.ok(opening.text.startsWith(`Hello, this is ${D.CLINIC.name}`), "calls open with the clinic's name");
  assert.ok(!/odanta/i.test(opening.text), "never 'Odanta' in a call");
  assert.match(opening.text, /I'm the clinic's AI assistant/);
  assert.match(opening.text, /this call is recorded/);
  assert.match(opening.text, /Say 'staff' or press 0/);
  assert.equal(L.doing.length, 5);
  const haris = D.visitById("c3-1630");
  assert.equal(haris.patient, "Haris");
  assert.match(L.doing[2].text, new RegExp(`^${F.t12(haris.start)}, Chair ${haris.chair}, Dr\\. Joel`));
});

test("C22: the call rules, Kiran's single try today and every outgoing call inside 9 am to 6 pm", () => {
  assert.deepEqual(D.CALL_RULES, { window: ["9:00 am", "6:00 pm"], perDay: 1, perWeek: 2, answersFrom: "8:00 am", answersTo: "8:00 pm" });
  const outToday = D.CALL_LOG.filter((c) => c.way === "Out");
  for (const c of outToday) assert.ok(inWindow(F.t12(c.time)), `outgoing call at ${c.time}`);
  const kiran = outToday.filter((c) => c.who === "Kiran Davis");
  assert.equal(kiran.length, D.CALL_RULES.perDay, "Kiran Davis: once today");
  assert.equal(kiran[0].time, "11:05");
  const second = D.LINED_UP.find((x) => x.who === "Kiran Davis");
  assert.deepEqual([second.day, second.time], ["Tomorrow", "10:00 am"]);
  for (const x of D.LINED_UP) assert.ok(inWindow(x.time), `lined up at ${x.time}`);
  assert.equal(D.LINED_UP.filter((x) => x.day === "Today" && /^\d+ patients$/.test(x.who))[0].who, `${D.TOMORROW.notYet} patients`);
  assert.match(D.VOICE_SETTINGS.callWindow, /9:00 am to 6:00 pm/);
  assert.match(D.VOICE_SETTINGS.answers, /8:00 am to 8:00 pm/);
  assert.match(D.VOICE_SETTINGS.tries, /once a day and twice a week/);
  assert.match(D.SCHEDULES.tries, /one unanswered call a day and two a week/);
  assert.match(D.SCHEDULES.callWindow, /9:00 am to 6:00 pm/);
  assert.equal(D.CALLS.status, `On · answers ${D.CALL_RULES.answersFrom} to ${D.CALL_RULES.answersTo} · hands over to the front desk`);
  const ai = D.RULE_FLOW.steps.find((s) => s.kind === "ai");
  assert.equal(ai.text, "9 am to 6 pm");
  assert.match(ai.note, /says it is an AI and that the call is recorded/i);
  assert.deepEqual([...D.QUIET_HOURS], ["9:00 pm", "8:00 am"]);
});

/* ———————————————— money ———————————————— */

test("money: October's bills, paid, still to collect by age, advances and cash in add up", () => {
  const M = D.MONEY;
  assert.equal(M.billedOct, 1248600);
  assert.equal(M.billedOct, M.paidOnOct + M.stillToCollectOct);
  assert.equal(M.paidOnOct, M.newMoneyOct + M.advancesUsedOct);
  assert.deepEqual([M.paidOnOct, M.newMoneyOct, M.advancesUsedOct], [932100, 822100, 110000]);
  assert.equal(M.allOpen, M.stillToCollectOct + M.olderOpen);
  assert.equal(M.allOpen, sum(D.AGEING.map((a) => a.value)));
  assert.deepEqual(D.AGEING.map((a) => a.value), [338700, 72400, 31900, 15800]);
  assert.equal(D.AGEING[0].value, D.AGEING_0_30.october + D.AGEING_0_30.lateSeptember);
  assert.equal(D.AGEING_0_30.october, M.stillToCollectOct);
  const A = D.ADVANCES;
  assert.equal(sum(A.rows.map((r) => r.amount)) + A.more.amount, A.total);
  assert.deepEqual(A.rows.map((r) => r.amount).concat(A.more.amount), [45000, 40000, 35000, 30000, 25000, 65000]);
  assert.equal(A.total, M.advancesHeld);
  assert.equal(A.total, 240000);
  assert.equal(sum(A.receivedOct.map((r) => r.amount)), M.advancesReceivedOct);
  assert.equal(M.cashInOct, M.newMoneyOct + M.advancesReceivedOct + M.collectedOlderOct);
  assert.deepEqual([M.cashInOct, M.advancesReceivedOct, M.collectedOlderOct], [951100, 75000, 54000]);
  assert.equal(M.collectedToday, sum(M.byMethod.map((x) => x.value)));
  assert.deepEqual(M.byMethod.map((x) => x.value), [27850, 12500, 8000]);
  const S = D.SIX_MONTHS;
  assert.equal(S.length, 6);
  assert.deepEqual([S.at(-1).billed, S.at(-1).collected], [M.billedOct, M.cashInOct]);
  assert.deepEqual([S.at(-2).billed, S.at(-2).collected], [D.SEPTEMBER.income, D.SEPTEMBER.collected]);
  assert.equal(S.filter((m) => m.partial).length, 1);
});

test("money: the seven balances (₹99,700), Athira's bill and plan, and the four ledger views agree", () => {
  const B = D.BILLS_OPEN;
  assert.equal(B.length, 7);
  for (const b of B) assert.equal(b.balance, b.total - b.paid, b.patient);
  assert.equal(sum(B.map((b) => b.balance)), 99700);
  assert.equal(D.MONEY.openBills, 64);
  assert.equal(D.BILLS_HEAD.sub, `${B.length} of ${D.MONEY.openBills} open bills need a follow-up`);
  assert.equal(D.BILLS_HEAD.send, `Send reminders (${B.length})`);
  const X = D.ATHIRA_BILL;
  assert.equal(sum(X.lines.map((l) => l.amount)), X.total);
  assert.deepEqual(X.lines.map((l) => l.amount), [7500, 11000]);
  assert.equal(sum(X.payments.map((p) => p.amount)), X.paid);
  assert.deepEqual(X.payments.map((p) => p.amount), [5000, 6000]);
  assert.equal(X.balance, X.total - X.paid);
  assert.equal(X.paidPct, Math.round((X.paid / X.total) * 100));
  assert.equal(X.paidPct, 59);
  assert.equal(X.paidPctBefore, Math.round((X.payments[0].amount / X.total) * 100));
  assert.equal(X.balanceBefore, X.total - X.payments[0].amount);
  const row = B.find((b) => b.bill === X.number);
  assert.deepEqual([row.total, row.paid, row.balance], [X.total, X.paid, X.balance]);
  const P = D.ATHIRA_PLAN;
  const chosen = P.steps.filter((s) => s.status !== "Not chosen");
  assert.equal(sum(chosen.map((s) => s.amount)), P.total);
  assert.equal(sum(P.payments.map((p) => p.amount)), P.total);
  assert.deepEqual(P.ledger, { planned: P.total, done: P.steps[0].amount, billed: X.total, paid: X.paid, balance: X.balance, advanceHeld: 0 });
  assert.equal(D.MONEY.expensesToday, D.RECENT_EXPENSES.find((e) => e.date === "26 Oct").amount);
  assert.equal(D.LAB_CASES[0].charge, D.MONEY.expensesToday);
});

test("accounts: September profit ₹2,23,900 (16.4%), collected view ₹1,67,300 (12.8%), expenses ₹11,38,500, shares ₹2,08,600", () => {
  const S = D.SEPTEMBER;
  assert.equal(S.profit, S.income - S.expenses);
  assert.deepEqual([S.income, S.expenses, S.profit], [1362400, 1138500, 223900]);
  assert.equal(S.profitPct, F.pct(S.profit / S.income, 1));
  assert.equal(S.profitPct, "16.4%");
  assert.equal(S.profitCollected, S.collected - S.expenses);
  assert.equal(S.profitCollected, 167300);
  assert.equal(S.profitCollectedPct, F.pct(S.profitCollected / S.collected, 1));
  assert.equal(S.profitCollectedPct, "12.8%");
  assert.equal(sum(D.SEPT_EXPENSES.map((e) => e.value)), S.expenses);
  assert.equal(D.SEPT_EXPENSES.find((e) => e.label === "Other").value, sum(D.SEPT_OTHER.map((e) => e.value)));
  const H = D.SHARES;
  assert.equal(D.SEPT_EXPENSES.find((e) => e.label === "Visiting dentists' share").value, H.total);
  for (const r of H.rows) assert.equal(r.amount, (r.of * r.pct) / 100, r.dentist);
  assert.deepEqual(H.rows.map((r) => r.amount), [95400, 69800, 43400]);
  assert.equal(sum(H.rows.map((r) => r.amount)), H.total);
  assert.equal(H.total, 208600);
  for (const r of H.rows) {
    const d = Object.values(D.DENTISTS).find((x) => x.name === r.dentist);
    assert.equal(d.share * 100, r.pct, `${r.dentist}'s share`);
  }
});

/* ———————————————— stock, lab, rules, the report ———————————————— */

test("stock: PO-2026-118 is ₹16,900, the low flags are the items below their reorder levels, expiry 20, 25, 29 days", () => {
  const O = D.DRAFT_ORDER;
  assert.equal(sum(O.lines.map((l) => l.qty * l.price)), O.total);
  assert.deepEqual(O.lines.map((l) => [l.qty, l.price]), [[10, 780], [4, 1650], [2, 1250]]);
  assert.equal(O.total, 16900);
  const low = D.STOCK_ITEMS.filter((i) => D.stockStatus(i).label === "Low");
  assert.deepEqual(low.map((i) => i.id), D.STOCK_ITEMS.filter((i) => i.inStock < i.reorder).map((i) => i.id));
  assert.deepEqual(low.map((i) => i.id), ["composite-a2", "rotary-files"]);
  assert.equal(low.length, D.STOCK.lowCount);
  assert.equal(D.ALERTS[1].text, `Low: ${low.map((i) => i.item.replace(/ F1 to F3$/, "").replace(/^Composite/, "composite").replace(/^Rotary/, "rotary")).join(", ")}`);
  assert.equal(D.STOCK_ITEMS.length, 12);
  assert.ok(O.lines.some((l) => l.item === low[0].item) && O.lines.some((l) => l.item === low[1].item), "both low items are on the draft order");
  const E = D.EXPIRING;
  assert.deepEqual(E.map((e) => F.daysBetween(D.TODAY.iso, e.expiresIso)), [20, 25, 29]);
  for (const e of E) {
    assert.equal(e.daysLeft, F.daysBetween(D.TODAY.iso, e.expiresIso));
    assert.equal(e.expires, F.dayMonth(e.expiresIso));
    assert.ok(e.daysLeft <= 30);
  }
  assert.equal(E.length, D.STOCK.expiringCount);
  assert.equal(D.ALERTS[0].text, `${E.length} batches expire within 30 days`);
  assert.equal(D.STOCK_ITEMS.find((i) => i.id === "etchant").inStock, Number(E[0].qty.split(" ")[0]), "all the etchant is the expiring batch");
  const late = D.LAB_CASES.find((l) => l.tone === "critical");
  assert.equal(late.patient, "Sajan Gomez");
  assert.equal(F.daysBetween("2026-10-24", D.TODAY.iso), 2);
  assert.equal(late.status, "2 days late");
  assert.equal(D.ALERTS[2].text, "Lab A: Sajan Gomez's bridge is 2 days late");
  assert.equal(D.LAB_CASES.length, 5);
});

test("automations: 27 starter rules; 142 = 118 + 9 + 3 + 12, 41 = 23 + 18, 26 = 21 + 5, ₹16.33 = 142 × ₹0.115", () => {
  const R = D.RULES;
  assert.equal(R.length, 27);
  assert.deepEqual(R.map((r) => r.id), Array.from({ length: 27 }, (_, i) => `AR-${String(i + 1).padStart(2, "0")}`));
  assert.equal(R.filter((r) => r.mark === "Core").length, 26);
  assert.equal(R.filter((r) => r.mark === "Later").length, 1);
  assert.equal(D.RULE_CARDS.length, 12);
  for (const id of D.RULE_CARDS) assert.ok(R.find((r) => r.id === id).card, `${id} has a card`);
  assert.equal(R.filter((r) => r.card).length, 12);
  assert.equal(R.find((r) => r.id === "AR-20").on, false, "birthday wishes ship switched off");
  assert.equal(R.find((r) => r.id === "AR-20").card.week, "Off");
  const W = D.RULE_WEEK;
  assert.equal(W.confirm.sent, W.confirm.confirmed + W.confirm.moved + W.confirm.cancelled + W.confirm.waiting);
  assert.equal(R.find((r) => r.id === "AR-02").card.week, `${W.confirm.sent} sent · ${W.confirm.confirmed} confirmed · ${W.confirm.moved} moved · ${W.confirm.cancelled} cancelled · ${W.confirm.waiting} waiting`);
  assert.equal(W.nextVisit.set, W.nextVisit.booked + W.nextVisit.waiting);
  assert.equal(R.find((r) => r.id === "AR-07").card.week, `${W.nextVisit.set} set · ${W.nextVisit.booked} booked · ${W.nextVisit.waiting} waiting`);
  assert.equal(W.recall.due, W.recall.booked + W.recall.waiting);
  assert.equal(R.find((r) => r.id === "AR-08").card.week, `This month: ${W.recall.due} due · ${W.recall.booked} booked · ${W.recall.waiting} waiting`);
  assert.equal(W.recall.waiting, D.RECALLS.due, "the recalls still waiting are the 18 recall follow-ups");
  assert.equal(R.find((r) => r.id === "AR-13").card.week, `${W.balance.sent} sent · ${F.inr(W.balance.paid)} paid`);
  assert.equal(R.find((r) => r.id === "AR-04").card.week, `${W.missed.calls} · ${W.missed.rebooked} rebooked`);
  const fee = Math.round(W.confirm.sent * D.WHATSAPP_UTILITY_FEE * 100) / 100;
  assert.equal(fee, 16.33);
  assert.equal(D.RULE_FLOW.week, `${W.confirm.sent} utility messages this week · ${F.inr(fee, 2)} in Meta fees, plus GST`);
  assert.equal(D.RUN_LOG.length, 9);
  assert.equal(D.RUN_FAILURES.length, 2);
});

test("the September report: 96 = 38 + 21 + 19 + 12 + 6; 49 of 812 = 6.0%; 47 of 74 = 64%", () => {
  const R = D.SEPT_REPORT;
  assert.equal(sum(R.sources.map((s) => s.value)), R.newPatients);
  assert.deepEqual(R.sources.map((s) => s.value), [38, 21, 19, 12, 6]);
  assert.equal(R.missedPct, F.pctOf(R.missed, R.visits, 1));
  assert.equal(R.missedPct, "6.0%");
  assert.equal(R.acceptedPct, F.pctOf(R.accepted, R.estimates));
  assert.equal(R.acceptedPct, "64%");
  assert.equal(R.recalls.pct, F.pctOf(R.recalls.booked, R.recalls.due));
  assert.deepEqual([...R.chairUse], [84, 71, 79, 58]);
});

test("teeth: FDI names, types and Universal numbers", () => {
  assert.equal(D.toothName(36), "Lower left first molar");
  assert.equal(D.TOOTH_36.title, `36 · ${D.toothName(36)}`);
  assert.equal(D.toothType(36), "molar");
  assert.equal(D.toothType(14), "premolar");
  assert.equal(D.toothType(13), "canine");
  assert.equal(D.toothType(21), "incisor");
  assert.equal(D.toothType(54), "molar", "milk teeth have molars where adults have premolars");
  assert.equal(D.universalOf(36), "19");
  assert.equal(D.universalOf(18), "1");
  assert.equal(D.universalOf(48), "32");
  assert.equal(D.universalOf(55), "A");
  assert.equal(D.universalOf(85), "T");
  assert.equal(D.UPPER_ADULT.length + D.LOWER_ADULT.length, 32);
  assert.equal(D.UPPER_MILK.length + D.LOWER_MILK.length, 20);
  assert.ok(D.ATHIRA_CHART[28].missing && D.ATHIRA_CHART[36].rootCanal === "done" && D.ATHIRA_CHART[36].crown === "planned");
});

/* ———————————————— Ask Odanta: every canned answer equals the rows it cites ———————————————— */

test("Ask Odanta: the six chips, and each answer equals the rows it cites", () => {
  const A = D.ASK;
  assert.equal(A.chips.length, 6);
  for (const c of A.chips) assert.equal(A[c.id].q, c.q, `chip ${c.id}`);

  // missed recalls: 18 due 1 to 26 Oct, not booked; the 6 who didn't answer two WhatsApps, all agreed to calls, each due on or before 19 Oct
  const r = A.recalls;
  assert.ok(r.a.startsWith(`${D.RECALLS.due} patients were due for a cleaning`));
  assert.match(r.a, new RegExp(`${D.RECALLS.rows.length} of them didn't reply to two WhatsApp reminders, and all ${D.RECALLS.rows.length} agreed to reminder calls`));
  assert.match(r.a, /between 1 and 26 October/);
  assert.equal(D.RECALLS.rows.length + D.RECALLS.more, D.RECALLS.due);
  for (const x of D.RECALLS.rows) {
    assert.ok(x.dueIso >= "2026-10-01" && x.dueIso <= "2026-10-19", `${x.name} due on or before 19 Oct`);
    assert.equal(x.due, F.dayMonth(x.dueIso));
    assert.ok(x.agreedToCalls, `${x.name} agreed to calls`);
    assert.match(x.whatsapp, /no reply$/);
    const [first, second] = [...x.whatsapp.matchAll(/\d+/g)].map((m) => Number(m[0]));
    assert.equal(first, Number(x.dueIso.slice(8)), `${x.name}: the first WhatsApp on the due date`);
    assert.equal(second, first + 7, `${x.name}: the second on day 7`);
  }
  assert.equal(r.buttons[0], `Remind all ${D.RECALLS.due} on WhatsApp`);
  assert.equal(r.buttons[1], `Have the receptionist call the ${D.RECALLS.rows.length}`);
  assert.ok(r.confirm.startsWith(`Call ${D.RECALLS.rows.length} patients tomorrow, ${D.TODAY.tomorrow}, between 10:00 am and 12:00 pm`));
  assert.ok(inWindow("10:00 am") && inWindow("12:00 pm"));
  assert.match(r.confirm, /All 6 agreed to reminder calls/);
  assert.match(r.confirm, /says it is an AI/);
  assert.equal(r.done, `Done. ${D.RECALLS.rows.length} calls lined up for tomorrow, 10:00 am. You'll see them under Calls.`);

  // pending payments
  const p = A.payments;
  const nums = [...p.a.matchAll(/\b\d+\b(?![,\d])/g)].map((m) => Number(m[0]));
  assert.equal(nums[0], D.MONEY.openBills);
  assert.deepEqual(figures(p.a), [D.MONEY.allOpen, sum(D.BILLS_OPEN.map((b) => b.balance)), Math.max(...D.BILLS_OPEN.map((b) => b.balance))]);
  assert.match(p.a, new RegExp(`These ${D.BILLS_OPEN.length} need a follow-up`));
  const largest = D.BILLS_OPEN.reduce((a, b) => (b.balance > a.balance ? b : a));
  assert.match(p.a, new RegExp(`the largest is ${largest.patient}'s`));
  const atNext = D.BILLS_OPEN.filter((b) => b.atNextVisit).length;
  assert.equal(atNext, 2);
  assert.match(p.a, /Two are due at the patient's next visit/);
  assert.equal(p.confirm, `Send payment reminders to the other ${D.BILLS_OPEN.length - atNext}?`);

  // collected today
  const c = A.collected;
  assert.deepEqual(figures(c.a), [D.MONEY.collectedToday, ...D.MONEY.byMethod.map((x) => x.value)]);
  assert.match(c.a, /UPI ₹27,850, cash ₹12,500, card ₹8,000/);

  // batches this month: none in October; 3 within 30 days
  const b = A.batches;
  assert.ok(!D.EXPIRING.some((e) => e.expiresIso.startsWith("2026-10")), "no batch expires in October");
  assert.ok(b.a.startsWith("None this month."));
  assert.match(b.a, new RegExp(`${D.EXPIRING.length} batches expire within 30 days`));
  assert.ok(D.EXPIRING.every((e) => e.expiresIso <= F.addDays(D.TODAY.iso, 30)));
  assert.match(b.lookedUp, new RegExp(`by ${F.dayMonthYear(F.addDays(D.TODAY.iso, 30))}`));

  // Athira's last prescription
  const x = A.athira;
  const rx = D.ATHIRA_RX;
  const [i1, i2] = rx.items;
  assert.equal(
    x.a,
    `On ${rx.date}, ${rx.by} prescribed ${i1.name.toLowerCase()} ${i1.strength} (${i1.dose}, ${i1.days}) and ${i2.name.toLowerCase()} ${i2.strength} if in pain. Her record lists a penicillin allergy.`,
  );
  assert.ok(i2.dose.startsWith("1 if in pain"));
  assert.match(D.ATHIRA.allergy.label, /penicillin/);
  assert.equal(D.ATHIRA_VISITS.find((v) => v.date === rx.date).by, rx.by, "the prescription's date is a visit of hers with the same dentist");

  // Lijo Philip's free times
  const l = A.lijo;
  assert.equal(l.a, `Dr. Nisha is free tomorrow at ${D.TOMORROW.freeNisha[0]} or ${D.TOMORROW.freeNisha[1]}.`);
  assert.deepEqual([...l.options], [...D.TOMORROW.freeNisha]);
  const lijo = D.VISITS.find((v) => v.patient === "Lijo Philip");
  assert.equal(lijo.dentist, "nisha");
  assert.equal(l.confirm, `Move Lijo Philip's check-up from today ${F.t12(lijo.start)} to ${D.TODAY.tomorrow}, ${D.TOMORROW.freeNisha[0]}. He gets a WhatsApp.`);
  for (const t of D.TOMORROW.freeNisha) assert.ok(F.mins(F.from12(t)) < F.mins("19:00"), `${t} is inside opening hours`);
});

/* ———————————————— the words in every file of the UI folder ———————————————— */

/** JSX text as React renders it (as scripts/check-dashes.mjs reads it) */
function jsxText(raw) {
  return raw
    .split(/\r\n|\n|\r/)
    .map((l) => l.trim())
    .filter(Boolean)
    .join(" ");
}

/** Every string literal, template part and JSX text in a .ts or .tsx file */
function literals(file) {
  const text = fs.readFileSync(file, "utf8");
  const sf = ts.createSourceFile(file, text, ts.ScriptTarget.Latest, true, file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const out = [];
  const visit = (node) => {
    let t;
    if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) t = node.text;
    else if (ts.isTemplateHead(node) || ts.isTemplateMiddle(node) || ts.isTemplateTail(node)) t = node.text;
    else if (ts.isJsxText(node)) t = jsxText(node.text);
    if (t) out.push({ t, line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1 });
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

const uiFiles = fs
  .readdirSync(UI)
  .filter((f) => /\.tsx?$/.test(f))
  .map((f) => path.join(UI, f));

/** The ten sample names lane A's checks.md swapped (public figures or a dentist): never in the UI folder */
const SWAPPED = /Tony Varghese|Ivana Tony|Joseph Kurian|Sajan George|Kiran Das\b|Lijo Paul|Jithin Raj|Meera Nair|Divya Menon|Rinu Mathew/;

/** plan §12.1's patterns, with word boundaries where a bare substring would catch innocent words */
const HONESTY = [
  /diagnos/i,
  /detects? (caries|decay|cavit)/i,
  /\bAI dentist\b/i,
  /smart diagnosis/i,
  /\bcures?\b/i,
  /guarantee/i,
  /\bused by\b/i,
  /\btrusted by\b/i,
  /\bclinics (use|love|trust)\b/i,
  /\bcustomers love\b/i,
  /\bapproved by\b/i,
  /\bcertified\b/i,
  /\b(NABIDH|DHA|ZATCA|ABDM|NPHIES|ADHICS)[ -]?(approved|certified|compliant)\b/i,
  /\bHIPAA\b/i,
  /\bTRAI compliant\b/i,
  /\bDPDP certified\b/i,
  /answers every call/i,
  /replaces? your receptionist/i,
  /\bbulk\b/i,
  /autodial/i,
  /never lose a patient/i,
  /data model is ready/i,
  /ready-made software/i,
  /never leaves India/i,
  /trained on your data/i,
  /odanta\.(com|in|app)\b/i,
  /\bstudio\b/i,
];

test("the UI folder's words: no placeholder, no app links, none of plan §12.1's patterns", () => {
  assert.ok(uiFiles.length >= 6, "the kit's files are there");
  const bad = [];
  for (const file of uiFiles) {
    for (const { t, line } of literals(file)) {
      const where = `${path.relative(SRC, file)}:${line}`;
      if (t.includes("[Product]")) bad.push(`${where} placeholder: ${t}`);
      if (/\btel:|mailto:|wa\.me|api\.whatsapp\.com|whatsapp:\/\//i.test(t)) bad.push(`${where} app link: ${t}`);
      for (const re of HONESTY) if (re.test(t)) bad.push(`${where} ${re}: ${t.slice(0, 120)}`);
      if (/ODANTA/.test(t)) bad.push(`${where} the name in capitals: ${t}`);
      if (SWAPPED.test(t)) bad.push(`${where} a sample name checks.md swapped: ${t.slice(0, 120)}`);
    }
  }
  assert.deepEqual(bad, []);
});

test("the UI folder's words: no exclamation mark (the voice-over's 'Meet Odanta!' aside), Malayalam only 'മലയാളം', no Arabic", () => {
  const bad = [];
  for (const file of uiFiles) {
    const timeline = path.basename(file) === "tour-timeline.ts";
    for (const { t, line } of literals(file)) {
      const where = `${path.relative(SRC, file)}:${line}`;
      const rest = timeline ? t.replace(/Meet Odanta!/g, "") : t;
      if (rest.includes("!")) bad.push(`${where} exclamation mark: ${t.slice(0, 120)}`);
      for (const m of t.matchAll(/[ഀ-ൿ]+/g)) if (m[0] !== "മലയാളം") bad.push(`${where} Malayalam beyond the label: ${m[0]}`);
      if (/[؀-ۿ]/.test(t)) bad.push(`${where} Arabic: ${t.slice(0, 60)}`);
    }
  }
  assert.deepEqual(bad, []);
});

test("the UI folder's words: every call window is 9 am to 6 pm (answering 8 am to 8 pm) and tries are once a day, twice a week", () => {
  const bad = [];
  const WINDOW = /(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s+to\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)/gi;
  const h24 = (h, ap) => (Number(h) % 12) + (ap.toLowerCase() === "pm" ? 12 : 0);
  for (const file of uiFiles) {
    for (const { t, line } of literals(file)) {
      const where = `${path.relative(SRC, file)}:${line}`;
      if (/\bthird try\b|\bthree tries\b|\btwice a day\b|\b(2|two) (call )?tries a day\b/i.test(t)) bad.push(`${where} tries: ${t}`);
      if (!/\bcall(s|ing|ed)?\b/i.test(t)) continue;
      for (const m of t.matchAll(WINDOW)) {
        const from = h24(m[1], m[3]);
        const to = h24(m[4], m[6]);
        const calling = from === 9 && to === 18;
        const answering = from === 8 && to === 20 && /answer/i.test(t);
        if (!calling && !answering) bad.push(`${where} call window ${m[0]}: ${t.slice(0, 120)}`);
      }
    }
  }
  assert.deepEqual(bad, []);
});
