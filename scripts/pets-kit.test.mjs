/**
 * Tailora's sample data adds up (docs/research/pets-2026-10-11/screens.md §1): every total the screens print is
 * proved from its parts, so a screen, a print sheet or a tour frame can never show a sum that does not hold. Also
 * the honesty rules the data must keep (made-up people with masked phones, no banned name, no brand of food or
 * medicine), and the formats (Indian grouping, three-decimal dinars).
 *   node --experimental-strip-types --test scripts/pets-kit.test.mjs
 */
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

if (!process.features?.typescript) {
  const run = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", ...process.execArgv, fileURLToPath(import.meta.url), ...process.argv.slice(2)], {
    stdio: "inherit",
  });
  process.exit(run.status ?? 1);
}

const { SRC } = await import("./lib/ts-hooks.mjs");
const load = (rel) => import(pathToFileURL(SRC + rel).href);
const D = await load("components/proposals/pets/data.ts");
const F = await load("components/proposals/pets/format.ts");

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const round2 = (n) => Math.round(n * 100) / 100;

test("formats: Indian grouping for rupees, three decimals for dinars and rials", () => {
  assert.equal(F.inr(124500), "₹1,24,500");
  assert.equal(F.inr(186400), "₹1,86,400");
  assert.equal(F.inr(984300), "₹9,84,300");
  assert.equal(F.inr(2853), "₹2,853");
  assert.equal(F.inr(338.49), "₹338.49");
  assert.equal(F.inr(500), "₹500");
  assert.equal(F.money(12.5, "KWD"), "KWD 12.500");
  assert.equal(F.money(7.25, "OMR"), "OMR 7.250");
  assert.equal(F.money(1100, "AED"), "AED 1,100.00");
  assert.equal(F.clock(700), "11:40 am");
  assert.equal(F.clock(16 * 60 + 30), "4:30 pm");
});

test("today: 14 vet visits, 9 grooms, the calendar agrees", () => {
  const v = D.VET_TODAY;
  assert.equal(v.done + v.inConsult + v.waiting + v.toCome + v.missed, v.total);
  assert.equal(v.total, 14);
  const vet = D.BOOKINGS.filter((b) => b.service === "vet");
  assert.equal(vet.length, 14);
  const by = (st) => vet.filter((b) => st.includes(b.status)).length;
  assert.equal(by(["done"]), v.done);
  assert.equal(by(["inRoom"]), v.inConsult);
  assert.equal(by(["waiting"]), v.waiting);
  assert.equal(by(["toCome", "unconfirmed", "ai"]), v.toCome);
  assert.equal(by(["missed"]), v.missed);
  const groom = D.BOOKINGS.filter((b) => b.service === "groom");
  assert.equal(groom.length, 9);
  const stage = (s) => groom.filter((b) => b.stage === s).length;
  assert.deepEqual(
    D.GROOM_STAGES.map(stage),
    [2, 1, 1, 1, 1, 1, 2],
    "Booked 2, Checked in 1, Bath 1, Dry 1, Style 1, Ready 1, Picked up 2",
  );
  // no column holds two bookings at once
  for (const col of D.COLUMNS) {
    const list = D.BOOKINGS.filter((b) => b.col === col.id).sort((a, b) => a.start - b.start);
    for (let i = 1; i < list.length; i++) assert.ok(list[i].start >= list[i - 1].start + list[i - 1].dur, `${col.id}: ${list[i - 1].id} overlaps ${list[i].id}`);
    for (const b of list) assert.ok(b.start >= D.DAY_START && b.start + b.dur <= D.DAY_END, `${b.id} inside the day`);
  }
  // Bella's booking is the AI's (4:30 pm), Leo's is the unconfirmed 3:00 pm
  assert.equal(D.BOOKINGS.find((b) => b.pet === "bella").status, "ai");
  assert.equal(F.clock(D.BOOKINGS.find((b) => b.pet === "bella").start), "4:30 pm");
  assert.equal(D.BOOKINGS.find((b) => b.pet === "leo").status, "unconfirmed");
});

test("boarding: 17 last night, 2 out and 1 in so far, 16 now and tonight; the kennel map agrees", () => {
  const b = D.BOARDING_TODAY;
  const now = b.lastNight - b.checkOuts.done + b.checkIns.done;
  assert.equal(now, b.now.dogs + b.now.cats);
  assert.equal(now, 16);
  assert.equal(b.lastNight - b.checkOuts.total + b.checkIns.total, b.tonight.dogs + b.tonight.cats);
  const units = D.UNITS;
  assert.equal(units.filter((u) => u.kind === "dog").length, b.capacity.dogs);
  assert.equal(units.filter((u) => u.kind === "cat").length, b.capacity.cats);
  const occupiedNow = (k) => units.filter((u) => u.kind === k && (u.state === "in" || u.state === "outToday")).length;
  const tonight = (k) => units.filter((u) => u.kind === k && (u.state === "in" || u.state === "inToday")).length;
  assert.equal(occupiedNow("dog"), b.now.dogs);
  assert.equal(occupiedNow("cat"), b.now.cats);
  assert.equal(tonight("dog"), b.tonight.dogs);
  assert.equal(tonight("cat"), b.tonight.cats);
  assert.equal(D.BOARD_MOVES.filter((m) => m.kind === "out").length, b.checkOuts.total - b.checkOuts.done);
  assert.equal(D.BOARD_MOVES.filter((m) => m.kind === "in").length, b.checkIns.total - b.checkIns.done);
  for (const m of D.BOARD_MOVES) assert.equal(units.find((u) => u.id === m.unit).pet, m.pet, `${m.pet} in ${m.unit}`);
  // a boarder never has a vet visit or a groom booked in the clinic's columns today (no pet is in two places)
  const boarders = new Set(units.filter((u) => u.pet && u.state !== "inToday").map((u) => u.pet));
  for (const bk of D.BOOKINGS) assert.ok(!boarders.has(bk.pet), `${bk.pet} is boarding and booked at ${F.clock(bk.start)}`);
  assert.ok(b.reportCards.sent <= b.reportCards.of && b.reportCards.of === now);
  assert.ok(D.DAYCARE_TODAY.in <= D.DAYCARE_TODAY.of);
});

test("follow-ups: 45 in five kinds, the widget's rows among them", () => {
  assert.equal(sum(Object.values(D.FOLLOW_COUNTS)), D.FOLLOW_TOTAL);
  assert.equal(D.FOLLOW_TOTAL, 45);
  assert.ok(D.FOLLOW_UPS.filter((f) => f.done).length <= D.FOLLOW_DONE);
  for (const k of Object.keys(D.FOLLOW_COUNTS)) assert.ok(D.FOLLOW_UPS.filter((f) => f.kind === k).length <= D.FOLLOW_COUNTS[k], k);
  assert.equal(D.FOLLOW_COUNTS.bill, D.OPEN_BILLS.pastThirty.count, "the 6 bills past 30 days are the 6 bill follow-ups");
});

test("money: today, money owed by age, October by service, six months, September's profit", () => {
  assert.equal(sum(D.MONEY_TODAY.byMethod.map((m) => m.amount)), D.MONEY_TODAY.collected);
  assert.equal(D.MONEY_TODAY.collected, 38640);
  assert.equal(sum(D.AGEING.map((a) => a.amount)), D.OPEN_BILLS.total);
  assert.equal(D.OPEN_BILLS.total, 186400);
  assert.equal(sum(D.AGEING.slice(1).map((a) => a.amount)), D.OPEN_BILLS.pastThirty.amount);
  assert.equal(sum(D.OCTOBER_BY_SERVICE.map((x) => x.amount)), D.OCTOBER.billed);
  const oct = D.SIX_MONTHS.at(-1);
  assert.deepEqual([oct.billed, oct.collected], [D.OCTOBER.billed, D.OCTOBER.collected]);
  assert.equal(D.SIX_MONTHS.find((m) => m.month === "Sep").billed, D.SEPTEMBER.income);
  for (const m of D.SIX_MONTHS) assert.ok(m.collected <= m.billed, m.month);
  const s = D.SEPTEMBER;
  assert.equal(sum(s.expenses.map((e) => e.amount)), s.expensesTotal);
  assert.equal(s.income - s.expensesTotal, s.profit);
  assert.equal(`${((100 * s.profit) / s.income).toFixed(1)}%`, s.margin);
  // commissions: 12% of each groomer's grooming, September's line in the expenses, October's base = October's grooming
  for (const c of [...D.COMMISSIONS.september, ...D.COMMISSIONS.october]) assert.equal(Math.round(c.base * D.COMMISSION_RATE), c.amount, c.who);
  assert.equal(sum(D.COMMISSIONS.september.map((c) => c.amount)), s.expenses.find((e) => e.label === "Groomer commissions").amount);
  assert.equal(sum(D.COMMISSIONS.october.map((c) => c.amount)), D.COMMISSIONS.octoberTotal);
  assert.equal(sum(D.COMMISSIONS.october.map((c) => c.base)), D.OCTOBER_BY_SERVICE.find((x) => x.service === "groom").amount);
});

test("bills: Simba's bill, Oreo's and Luna's stays, and the bills list agree", () => {
  const b = D.SIMBA_BILL;
  for (const l of b.lines) {
    if (l.qty && l.rate) assert.equal(l.qty * l.rate, l.amount, l.label);
    assert.equal(l.taxAmount, l.tax === "Exempt" ? 0 : Math.round(l.amount * 0.18), l.label);
  }
  assert.equal(sum(b.lines.map((l) => l.amount + l.taxAmount)), b.total);
  assert.equal(b.total, 9853);
  assert.equal(sum(b.payments.map((p) => p.amount)), b.paid);
  assert.equal(b.total - b.paid, b.balance);
  for (const st of [D.OREO_STAY, D.LUNA_STAY]) {
    assert.equal(st.nights * st.rate, st.sub);
    assert.equal(Math.round(st.sub * 0.18), st.gst);
    assert.equal(st.sub + st.gst, st.total);
    assert.equal(st.total - st.deposit, st.due);
  }
  const row = (id) => D.BILLS.find((x) => x.id === id);
  assert.deepEqual([row(b.id).total, row(b.id).paid, row(b.id).balance], [b.total, b.paid, b.balance]);
  const oreo = D.BILLS.find((x) => x.pet === "oreo");
  assert.deepEqual([oreo.total, oreo.paid, oreo.balance], [D.OREO_STAY.total, D.OREO_STAY.deposit, D.OREO_STAY.due]);
  for (const x of D.BILLS) assert.equal(x.total - x.paid, x.balance, x.id);
  assert.equal(D.BILLS.find((x) => x.pet === "rocky").balance, 6800);
  assert.equal(D.MAX_VISIT.estimateTotal, sum(D.MAX_VISIT.estimate.map((e) => e.amount)));
});

test("stock and the counter: 4 low items, the purchase order, Meera's basket", () => {
  assert.equal(D.LOW_STOCK.length, 4);
  assert.deepEqual(
    D.LOW_STOCK.map((s) => s.name),
    ["Rabies vaccine", "Oatmeal shampoo, 5 L", "Adult dog food, chicken, 10 kg", "Ear cleaner, 120 ml"],
  );
  assert.equal(sum(D.PURCHASE_ORDER.lines.map((l) => l.qty * l.rate)), D.PURCHASE_ORDER.total);
  const cart = Object.entries(D.CART_DEFAULT).map(([id, q]) => D.SHOP_ITEMS.find((i) => i.id === id).price * q);
  assert.equal(sum(cart), 2219);
  assert.equal(D.gstInside(2219), 338.49);
  assert.equal(round2(2219 - 2219 / 1.18), 338.49);
  for (const s of D.STOCK) if (s.daysLeft) assert.ok(s.daysLeft > 0 && s.daysLeft <= 60, `${s.name}: expiring within 60 days`);
});

test("vaccines, calls, rules and Ask Tailora's answers agree with the rest", () => {
  const w = D.DUE_THIS_WEEK;
  assert.equal(w.rabies + w.dhppi + w.tricat, w.vaccines);
  assert.equal(w.vaccines, D.FOLLOW_COUNTS.vaccine);
  const c = D.CALLS_TODAY;
  assert.equal(c.incoming.booked + c.incoming.moved + c.incoming.questions + c.incoming.handedOver, c.incoming.total);
  assert.equal(c.outgoing.vaccineReminders + c.outgoing.pickups + c.outgoing.afterSurgery + c.outgoing.bills, c.outgoing.total);
  assert.equal(c.incoming.total + c.outgoing.total, c.total);
  assert.equal(c.english + c.malayalam, c.total);
  assert.equal(D.RULES.length, 34);
  assert.equal(D.RULES.filter((r) => !r.addOn).length, 32, "32 starter rules in the core");
  assert.equal(new Set(D.RULES.map((r) => r.id)).size, D.RULES.length);
  // birthday and win-back go by message only, never an AI call
  for (const id of ["AR-30", "AR-31"]) assert.ok(!D.RULES.find((r) => r.id === id).channels.includes("AI call"), id);
  // Ask Tailora's answer about money is the bills' own figures
  assert.match(D.ASK_ANSWERS.collect.lead, /₹1,86,400 is still to collect on 23 bills/);
  assert.match(D.ASK_ANSWERS.collect.lead, /₹65,100/);
  assert.match(D.ASK_ANSWERS.boarding.lead, /16 pets are staying tonight: 12 dogs and 4 cats/);
  assert.equal(D.ASK_ANSWERS.rabies.rows.length, 4);
  // the booking Ask Tailora confirms is a real free slot of Merin's on Saturday, at the large full groom's price
  assert.equal(D.BRUNO_BOOKING.price, D.GROOM_PRICES.find((g) => g.name === "Full groom, large").price);
  // Bruno's last weight is his weight
  assert.equal(D.BRUNO.weights.at(-1).kg, D.BRUNO.weightKg);
  // the receptionist's first line says it is an AI and that the call is recorded
  assert.match(D.LIVE_CALL[0].text, /AI assistant/);
  assert.match(D.LIVE_CALL[0].text, /recorded/);
  assert.match(D.LIVE_CALL.at(-2).text, /can't give advice about her health/);
});

test("honesty: made-up people with masked phones, no banned name, no brand of food or medicine", () => {
  const all = JSON.stringify(D);
  assert.doesNotMatch(all, /reshma/i);
  assert.doesNotMatch(all, /pedigree|royal canin|drools|whiskas|nexgard|bravecto|frontline|zoetis|virbac|mars petcare|purina/i);
  for (const p of Object.values(D.PARENTS)) {
    assert.match(p.name, /^[A-Z][a-z]+ [A-Z]\.$/, `${p.name}: first name and an initial`);
    assert.match(p.phone, /^\+91 \d\d••• ••\d{3}$/, `${p.name}: a masked phone`);
  }
  for (const p of Object.values(D.PETS)) assert.ok(D.PARENTS[p.parent], `${p.name}'s parent`);
  assert.equal(D.PRODUCT, "Tailora");
  assert.doesNotMatch(all, /\bdiagnos/i, "the data never uses the word: the vet writes an assessment");
});
