/**
 * Tailora's sample data agrees with itself (docs/research/pets-2026-10-11/screens.md §1; data in
 * src/components/proposals/pets/data.ts). What this file proves, and what it cannot:
 *
 * - Sums: every total data.ts states is rebuilt from its parts (today's visits and grooms, boarding and the kennel
 *   map, the follow-ups, money by method, by age and by service, six months, September's profit, commissions, each
 *   bill and stay, the purchase order, the basket).
 * - One fact, many screens: a line that repeats a fact another screen holds is tied to it (the follow-up rows to the
 *   calendar, the vaccine grid, the calls and the bills past 30 days; Ask Tailora's four answers to the grid, the
 *   bills, the kennels; the call list to the calendar and the rule log; the week's row for today; the roster; the
 *   rules' timings to the day they ran; the parent app's free times, visits and report card).
 * - Dates: every weekday printed beside a date is that date's weekday in its year, and a count of days or nights is
 *   the calendar's own.
 * - Honesty: made-up people with masked phones, no protected name, no brand of food, medicine or vaccine, never the
 *   word for what only a vet may give, and no goods line on a bill marked tax-exempt.
 *
 * Out of its reach: a figure typed in a screen file and not read from data.ts. The review of 12 Oct 2026 moved the
 * ones it found into data.ts; a new one would not be seen here.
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

/* ———————————————— dates as the sample writes them ———————————————— */

const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY = 86_400_000;
const YEAR = Number(D.TODAY.iso.slice(0, 4));
const TODAY_MS = Date.parse(`${D.TODAY.iso}T00:00:00Z`);

/** Every "[Sat] 7 Nov [2026]" in a line: its weekday as written (if any), its time in ms, the text matched */
function datesIn(text) {
  const out = [];
  const re = /(?:\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat) )?\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b(?: (\d{4}))?/g;
  for (const m of text.matchAll(re)) out.push({ dow: m[1], ms: Date.UTC(m[4] ? Number(m[4]) : YEAR, MONTHS.indexOf(m[3]), Number(m[2])), text: m[0] });
  return out;
}
/** The first date in a line, in ms (fails when there is none) */
const dateOf = (text) => {
  const d = datesIn(text)[0];
  assert.ok(d, `a date in "${text}"`);
  return d.ms;
};
/** "Sat 7 Nov": the sample's short date for a day */
const shortDay = (ms) => `${DOW[new Date(ms).getUTCDay()]} ${new Date(ms).getUTCDate()} ${MONTHS[new Date(ms).getUTCMonth()]}`;
/** Minutes after midnight of the first "4:30 pm" in a line */
const minutesOf = (text) => {
  const m = /(\d{1,2}):(\d{2}) (am|pm)/.exec(text);
  assert.ok(m, `a time in "${text}"`);
  return (Number(m[1]) % 12) * 60 + (m[3] === "pm" ? 720 : 0) + Number(m[2]);
};
/** Every weekday written beside a date in these lines is that date's own */
function weekdaysHold(lines, where) {
  for (const line of lines)
    for (const d of datesIn(line)) if (d.dow) assert.equal(d.dow, DOW[new Date(d.ms).getUTCDay()], `${where}: "${d.text}" in "${line}"`);
}
const petName = (id) => D.PETS[id].name;
const parentName = (id) => D.PARENTS[D.PETS[id].parent].name;
const rule = (id) => D.RULES.find((r) => r.id === id);
const bookingOf = (pet) => D.BOOKINGS.find((b) => b.pet === pet);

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

test("the sample moment: Wednesday 28 October 2026, 11:40 am, said the same way everywhere", () => {
  const t = D.TODAY;
  const d = new Date(TODAY_MS);
  assert.equal(t.short, shortDay(TODAY_MS));
  assert.equal(t.long, `${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d.getUTCDay()]} ${d.getUTCDate()} October ${YEAR}`);
  assert.equal(F.clock(t.now), t.time);
  assert.equal(D.OCTOBER.throughDay, d.getUTCDate());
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
  assert.equal(bookingOf("bella").status, "ai");
  assert.equal(F.clock(bookingOf("bella").start), "4:30 pm");
  assert.equal(bookingOf("leo").status, "unconfirmed");
  // a visit that is done or missed began before now; one still to come begins after
  for (const b of D.BOOKINGS) {
    if (b.status === "done" || b.status === "missed") assert.ok(b.start < D.TODAY.now, `${b.id} is ${b.status}, so it began before ${D.TODAY.time}`);
    if (["toCome", "unconfirmed", "ai"].includes(b.status)) assert.ok(b.start > D.TODAY.now, `${b.id} is still to come`);
  }
  assert.ok(D.WALK_INS.waiting <= D.WALK_INS.today);
});

test("the week and the month: today's row is today's counts; the month's notes are real days", () => {
  // the week runs Mon 26 Oct to Sun 1 Nov, in order
  const monday = TODAY_MS - ((new Date(TODAY_MS).getUTCDay() + 6) % 7) * DAY;
  D.WEEK.forEach((w, i) => {
    const d = new Date(monday + i * DAY);
    assert.equal(w.day, `${DOW[d.getUTCDay()]} ${d.getUTCDate()}`, "the week's days in order");
  });
  const today = D.WEEK.find((w) => w.day === D.TODAY.short.replace(/ [A-Z][a-z]{2}$/, ""));
  assert.ok(today, "today is in the week");
  const b = D.BOARDING_TODAY;
  assert.deepEqual(
    [today.vet, today.groom, today.board, today.daycare],
    [D.VET_TODAY.total, D.BOOKINGS.filter((x) => x.service === "groom").length, b.checkIns.total + b.checkOuts.total, D.DAYCARE_TODAY.in],
    "the week's row for today is today's own counts (boarding: the day's check-ins and check-outs)",
  );
  for (const w of D.WEEK) assert.ok(w.daycare <= D.DAYCARE_TODAY.of, `${w.day}: daycare within its places`);
  // the month view: dots on October's days, grooming's on Saturdays (its fullest day in the week's own counts)
  const m = D.MONTH_NOTES;
  for (const [day, svc] of Object.entries(m.busy)) {
    const ms = Date.UTC(YEAR, 9, Number(day));
    assert.equal(new Date(ms).getUTCMonth(), 9, `${day} October is a real day`);
    assert.ok(D.SERVICES[svc], `${svc} is a service`);
    if (svc === "groom") assert.equal(new Date(ms).getUTCDay(), 6, `grooming's busy ${day} October is a Saturday`);
  }
  const sat = D.WEEK.find((w) => w.day.startsWith("Sat"));
  assert.equal(Math.max(...D.WEEK.map((w) => w.groom)), sat.groom, "grooming is fullest on the Saturday");
  // Kerala Piravi is 1 November; in 2026 a Sunday, so the Sunday hours apply
  const holiday = new Date(TODAY_MS + m.holiday.daysAhead * DAY);
  assert.deepEqual([holiday.getUTCDate(), holiday.getUTCMonth(), holiday.getUTCDay()], [1, 10, 0]);
  assert.match(D.BUSINESS.hours, /Sun \d/);
  const cap = b.capacity.dogs + b.capacity.cats;
  assert.ok(m.boardingNearlyFull.booked < cap && m.boardingNearlyFull.booked / cap >= 0.85, "nearly full: 85% or more, not full");
  assert.ok(m.boardingNearlyFull.daysAhead > 0);
});

test("the team: 8 of the 10 on the roster are in, and every named member is placed", () => {
  const s = D.SHIFT;
  for (const g of s.on) assert.equal(g.faces.length, g.n, g.group);
  const on = sum(s.on.map((g) => g.n));
  assert.equal(on, 8);
  assert.equal(on + s.off.length, s.roster);
  const faces = s.on.flatMap((g) => g.faces);
  assert.equal(new Set(faces).size, faces.length, "no one is on shift twice");
  for (const m of Object.values(D.STAFF)) {
    const first = m.name.replace(/^Dr\. /, "");
    assert.ok(faces.includes(m.initials) !== s.off.some((x) => x.startsWith(first)), `${m.name} is either on shift or off, not both and not neither`);
  }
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
  for (const m of D.BOARD_MOVES) {
    const u = units.find((x) => x.id === m.unit);
    assert.equal(u.pet, m.pet, `${m.pet} in ${m.unit}`);
    assert.equal(u.state, m.kind === "in" ? "inToday" : "outToday");
    assert.ok(u.note.endsWith(m.at), `${m.unit}'s note carries the move's time`);
    assert.ok(minutesOf(m.at) > D.TODAY.now, `${m.pet}'s move is still to come`);
  }
  // each unit holds a pet of its kind; no pet is in two units
  for (const u of units) if (u.pet) assert.equal(D.PETS[u.pet].kind, u.kind, `${u.id}: a ${u.kind}`);
  const housed = units.filter((u) => u.pet).map((u) => u.pet);
  assert.equal(new Set(housed).size, housed.length);
  // a boarder never has a vet visit or a groom booked in the clinic's columns today (no pet is in two places)
  const boarders = new Set(units.filter((u) => u.pet && u.state !== "inToday").map((u) => u.pet));
  for (const bk of D.BOOKINGS) assert.ok(!boarders.has(bk.pet), `${bk.pet} is boarding and booked at ${F.clock(bk.start)}`);
  assert.ok(b.reportCards.sent <= b.reportCards.of && b.reportCards.of === now);
  // the two stays spelt out: the nights are the calendar's, the unit is the pet's, the last day is the move's
  for (const st of [D.OREO_STAY, D.LUNA_STAY]) {
    assert.equal((dateOf(st.to) - dateOf(st.from)) / DAY, st.nights, `${st.pet}: nights between ${st.from} and ${st.to}`);
    assert.equal(units.find((u) => u.id === st.unit).pet, st.pet);
    weekdaysHold([st.from, st.to], `${st.pet}'s stay`);
  }
  assert.equal(dateOf(D.OREO_STAY.to), TODAY_MS, "Oreo goes home today");
  assert.equal(minutesOf(D.OREO_STAY.to), minutesOf(D.BOARD_MOVES.find((m) => m.pet === "oreo").at));
  assert.ok(dateOf(D.LUNA_STAY.from) <= TODAY_MS && dateOf(D.LUNA_STAY.to) > TODAY_MS, "Luna is staying now");
  // the rounds: lunch for the cats in now and no more dogs than are in; dinner for everyone staying tonight
  const lunch = /Lunch for (\d+) dogs, (\d+) cats/.exec(D.FEEDING[0].what);
  assert.ok(Number(lunch[1]) <= b.now.dogs && Number(lunch[2]) === b.now.cats);
  const dinner = /Dinner for (\d+)/.exec(D.FEEDING.at(-1).what);
  assert.equal(Number(dinner[1]), b.tonight.dogs + b.tonight.cats);
  for (const f of D.FEEDING) {
    const own = /^(\w+) \(([KC]\d+)\)/.exec(f.what);
    if (own) assert.equal(petName(units.find((u) => u.id === own[2]).pet), own[1], `${f.what}: the pet in ${own[2]}`);
  }
  assert.equal(D.OREO_CARD.reportAt, D.APP.report.at, "the morning's report cards went out together");
});

test("stays: all 16 pets staying have their dates, their bill and, for 9 of them, this morning's report card", () => {
  const b = D.BOARDING_TODAY;
  const staying = D.UNITS.filter((u) => u.state === "in" || u.state === "outToday");
  assert.equal(D.STAYS.length, staying.length);
  assert.equal(D.STAYS.length, b.now.dogs + b.now.cats);
  assert.ok(D.STAYS.includes(D.OREO_STAY) && D.STAYS.includes(D.LUNA_STAY), "the two stays stated in full are in the list");
  for (const st of D.STAYS) {
    const u = D.UNITS.find((x) => x.id === st.unit);
    assert.ok(u && staying.includes(u) && u.pet === st.pet, `${st.unit}: ${st.pet} is the pet staying there`);
    assert.equal(st.rate, D.STAY_RATES[u.kind], `${st.unit}: the ${u.kind} rate`);
    assert.equal(st.nights * st.rate, st.sub);
    assert.equal(Math.round(st.sub * D.STAY_GST_RATE), st.gst);
    assert.equal(st.sub + st.gst, st.total);
    assert.equal(st.total - st.deposit, st.due);
    assert.ok(st.deposit > 0 && st.deposit < st.total);
    assert.equal((dateOf(st.to) - dateOf(st.from)) / DAY, st.nights, `${st.unit}: the nights between ${st.from} and ${st.to}`);
    weekdaysHold([st.from, st.to], `${st.unit}'s stay`);
    assert.ok(dateOf(st.from) <= TODAY_MS && dateOf(st.to) >= TODAY_MS, `${st.unit}: staying today`);
    assert.equal(dateOf(st.to) === TODAY_MS, u.state === "outToday", `${st.unit}: a stay that ends today is the unit going home today`);
    const end = minutesOf(st.to);
    assert.ok(end >= D.DAY_START && end <= D.DAY_END + 60, `${st.unit}: pickup inside the day`);
  }
  // one stay began today (the check-in done so far); the two that end today are the check-outs still to come, at their times
  assert.equal(D.STAYS.filter((st) => dateOf(st.from) === TODAY_MS).length, b.checkIns.done);
  for (const m of D.BOARD_MOVES.filter((x) => x.kind === "out")) assert.equal(minutesOf(D.STAYS.find((st) => st.unit === m.unit).to), minutesOf(m.at), `${m.unit}: home at ${m.at}`);
  // tomorrow's pickups belong to as many parents as the pickup calls lined up
  const tomorrow = D.STAYS.filter((st) => dateOf(st.to) === TODAY_MS + DAY);
  const parents = new Set(tomorrow.map((st) => D.PETS[st.pet].parent));
  assert.equal(`${parents.size} parents`, D.LINED_UP.find((l) => /pickup/i.test(l.what)).who);
  // pets of one family share their dates
  for (const st of D.STAYS) for (const other of D.STAYS) if (D.PETS[st.pet].parent === D.PETS[other.pet].parent) assert.deepEqual([st.from, st.to], [other.from, other.to], `${st.pet} and ${other.pet}`);
  // the two stays still to begin are the two arrivals, from their arrival times
  assert.equal(D.STAYS_TO_COME.length, b.checkIns.total - b.checkIns.done);
  for (const st of D.STAYS_TO_COME) {
    const m = D.BOARD_MOVES.find((x) => x.kind === "in" && x.unit === st.unit);
    assert.ok(m && m.pet === st.pet && st.from.endsWith(m.at), `${st.unit}: ${st.pet} arrives ${m?.at}`);
    assert.equal(dateOf(st.from), TODAY_MS);
    assert.equal((dateOf(st.to) - dateOf(st.from)) / DAY, st.nights);
    assert.equal(st.sub + st.gst - st.deposit, st.due);
    weekdaysHold([st.from, st.to], `${st.unit}'s booking`);
  }
  assert.equal(D.STAYS.length - D.BOARD_MOVES.filter((x) => x.kind === "out").length + D.STAYS_TO_COME.length, b.tonight.dogs + b.tonight.cats, "tonight");
  // report cards: 9 of 16 sent at 10:30 am, each by a boarding team member on shift, none about the pet's health
  const sentUnits = [...Object.keys(D.STAY_REPORTS), D.OREO_STAY.unit, D.LUNA_STAY.unit];
  assert.equal(new Set(sentUnits).size, b.reportCards.sent);
  for (const [unit, r] of Object.entries(D.STAY_REPORTS)) {
    assert.ok(D.STAYS.some((st) => st.unit === unit && dateOf(st.from) < TODAY_MS), `${unit}: a pet that was here this morning`);
    assert.equal(r.at, D.OREO_CARD.reportAt);
    const by = Object.values(D.STAFF).find((m) => m.name === r.by);
    assert.ok(by && /Boarding/.test(by.role) && D.SHIFT.on.some((g) => g.faces.includes(by.initials)), `${unit}: sent by ${r.by}, on shift`);
    assert.doesNotMatch(r.text, /sick|vomit|limp|wound|fever|infect|pain|medicine works/i, `${unit}: a report card is not a health note`);
  }
  // a report repeats only what the kennel map holds: the medicine round, the walk-alone note, the going-home time, the kennel mate
  assert.ok(D.STAY_REPORTS.K1.text.includes(D.FEEDING.find((f) => /\(K1\)/.test(f.what)).at));
  assert.ok(/alone/i.test(D.STAY_REPORTS.K6.text) && /alone/i.test(D.UNITS.find((u) => u.id === "K6").note));
  assert.ok(D.STAY_REPORTS.C5.text.includes(D.BOARD_MOVES.find((m) => m.unit === "C5").at));
  for (const [unit, r] of Object.entries(D.STAY_REPORTS)) {
    for (const p of Object.values(D.PETS)) {
      if (p.id === D.STAYS.find((st) => st.unit === unit).pet || !new RegExp(`\\b${p.name}\\b`).test(r.text)) continue;
      assert.ok(D.STAYS.some((st) => st.pet === p.id), `${unit}: ${p.name}, named in the report, is staying too`);
    }
  }
});

test("daycare: the 11 in the yard are 11 dogs who are here", () => {
  const yard = D.DAYCARE_PETS;
  assert.equal(yard.length, D.DAYCARE_TODAY.in);
  assert.ok(D.DAYCARE_TODAY.in <= D.DAYCARE_TODAY.of);
  assert.equal(new Set(yard).size, yard.length);
  const boarding = new Set(D.UNITS.map((u) => u.pet).filter(Boolean));
  for (const id of yard) {
    assert.equal(D.PETS[id].kind, "dog", `${id}: daycare takes dogs`);
    assert.ok(!boarding.has(id), `${id} is not also in a kennel`);
    assert.notEqual(bookingOf(id)?.status, "missed", `${id} is in the yard, so a visit of his today cannot be missed`);
  }
  const pass = D.PACKAGES.find((p) => /daycare/i.test(p.name));
  assert.ok(yard.includes(pass.pet), "the daycare pass's dog is in the yard");
});

test("follow-ups: 45 in five kinds, and every row is a fact another screen holds", () => {
  const rows = D.FOLLOW_UPS;
  assert.equal(sum(Object.values(D.FOLLOW_COUNTS)), D.FOLLOW_TOTAL);
  assert.equal(D.FOLLOW_TOTAL, 45);
  assert.ok(rows.filter((f) => f.done).length <= D.FOLLOW_DONE);
  assert.equal(new Set(rows.map((f) => f.id)).size, rows.length);
  for (const k of Object.keys(D.FOLLOW_COUNTS)) {
    const n = rows.filter((f) => f.kind === k).length;
    assert.ok(n >= 5 && n <= D.FOLLOW_COUNTS[k], `${k}: ${n} rows, from five to its count`);
  }
  assert.deepEqual(rows.slice(0, 6).map((f) => f.kind).sort(), ["bill", "call", "confirm", "groom", "vaccine", "vaccine"], "the All tab's six rows show every kind");
  for (const f of rows) {
    if (f.pet) assert.equal(f.who, parentName(f.pet), `${f.id}: ${petName(f.pet)}'s parent`);
    else assert.match(f.who, /^\+91 \d\d••• ••\d{3}$/, `${f.id}: a caller with no record shows a masked number`);
    weekdaysHold([f.what, f.status], f.id);
  }
  // visits to confirm: each is the calendar's own booking at its own time (or tomorrow's, with no clash today)
  for (const f of rows.filter((x) => x.kind === "confirm" && /today/.test(x.what))) {
    const b = bookingOf(f.pet);
    assert.ok(b && ["toCome", "unconfirmed"].includes(b.status), `${f.id}: a visit still to come`);
    assert.equal(minutesOf(f.what), b.start, `${f.id}: the calendar's time`);
  }
  assert.equal(bookingOf(rows[0].pet).status, "unconfirmed", "the first row is the unconfirmed visit");
  assert.equal(D.LINED_UP[0].who, rows[0].who, "its AI call is lined up for the same parent");
  // vaccines: each row's date and tone are the grid's
  for (const f of rows.filter((x) => x.kind === "vaccine")) {
    const grid = D.VACCINE_GRID.find((g) => g.pet === f.pet);
    assert.ok(grid, `${f.id}: ${f.pet} is in the vaccine grid`);
    const cell = grid.cells.find((c) => c && f.what.includes(c.text) && (c.tone === "overdue") === /overdue/.test(f.what));
    assert.ok(cell, `${f.id}: "${f.what}" matches a cell of the grid`);
  }
  assert.ok(rows.find((f) => f.pet === "tiger").what.startsWith(D.CAT_VACCINE));
  // a vaccine row that says "Booked" is a booking another line holds: the 9:35 am call's, and tomorrow's visit to confirm
  const booked = rows.filter((f) => f.kind === "vaccine" && /^Booked/.test(f.status));
  assert.ok(booked.length >= 2);
  for (const f of booked) {
    const call = D.CALLS.find((c) => c.what.startsWith(petName(f.pet)) && c.outcome === f.status);
    const visit = rows.find((x) => x.kind === "confirm" && x.pet === f.pet && /tomorrow/.test(x.what));
    assert.ok(call || (visit && f.status.includes(F.clock(minutesOf(visit.what)).replace(/ am| pm/, ""))), `${f.id}: ${f.status} is held elsewhere`);
    if (visit) assert.equal(dateOf(f.what), TODAY_MS + DAY, `${f.id}: due tomorrow, the day of the visit to confirm`);
  }
  // grooms: Bruno's is six weeks after his last groom (the rule's own interval)
  const lastGroom = D.BRUNO.visits.find((v) => v.service === "groom");
  const weeks = Number(/(\d+) weeks/.exec(rule("AR-11").when)[1]);
  const bruno = rows.find((f) => f.kind === "groom" && f.pet === "bruno");
  assert.equal(dateOf(bruno.what), dateOf(lastGroom.date) + weeks * 7 * DAY, "Bruno's groom fell due 6 weeks after his last");
  assert.ok(bruno.what.includes(lastGroom.date.replace(/ \d{4}$/, "")));
  // bills: the six rows are the six bills past 30 days, to the rupee and the day
  const bills = rows.filter((f) => f.kind === "bill");
  assert.equal(bills.length, D.OVERDUE_BILLS.length);
  for (const o of D.OVERDUE_BILLS) assert.equal(bills.find((f) => f.pet === o.pet)?.what, `${F.inr(o.amount)} open for ${o.days} days`, o.pet);
  // calls: Simba's is the AI's 10:00 am call; Jimmy's is the missed visit; the chocolate caller is the 9:42 call
  const simba = D.CALLS.find((c) => c.what.startsWith("Simba"));
  assert.ok(rows.find((f) => f.pet === "simba").status.includes(simba.at.replace(/ am| pm/, "")));
  const jimmy = rows.find((f) => f.pet === "jimmy");
  assert.equal(bookingOf("jimmy").status, "missed");
  assert.equal(minutesOf(jimmy.what), bookingOf("jimmy").start);
  const choc = D.CALLS.find((c) => /chocolate/i.test(c.what));
  const chocRow = rows.find((f) => /chocolate/i.test(f.what));
  assert.ok(choc.who.endsWith(chocRow.who) && chocRow.what.includes(choc.at));
  for (const f of rows.filter((x) => /Missed call at/.test(x.what))) assert.ok(minutesOf(f.what) < D.TODAY.now, `${f.id}: before now`);
});

test("money: today, money owed by age, October by service, six months, September's profit", () => {
  assert.equal(sum(D.MONEY_TODAY.byMethod.map((m) => m.amount)), D.MONEY_TODAY.collected);
  assert.equal(D.MONEY_TODAY.collected, 38640);
  assert.ok(D.MONEY_TODAY.collected <= D.MONEY_TODAY.billed);
  assert.equal(sum(D.AGEING.map((a) => a.amount)), D.OPEN_BILLS.total);
  assert.equal(D.OPEN_BILLS.total, 186400);
  assert.equal(sum(D.AGEING.slice(1).map((a) => a.amount)), D.OPEN_BILLS.pastThirty.amount);
  // the six bills past 30 days: their count, their sum, and each age band's sum
  const o = D.OVERDUE_BILLS;
  assert.equal(o.length, D.OPEN_BILLS.pastThirty.count);
  assert.equal(D.FOLLOW_COUNTS.bill, D.OPEN_BILLS.pastThirty.count, "the 6 bills past 30 days are the 6 bill follow-ups");
  assert.equal(sum(o.map((x) => x.amount)), D.OPEN_BILLS.pastThirty.amount);
  const band = (lo, hi) => sum(o.filter((x) => x.days > lo && x.days <= hi).map((x) => x.amount));
  assert.deepEqual([band(30, 60), band(60, 90), band(90, Infinity)], D.AGEING.slice(1).map((a) => a.amount), "31 to 60, 61 to 90, over 90");
  assert.ok(o.every((x) => x.days > 30));
  assert.ok(D.OPEN_BILLS.count > o.length, "the other open bills are under 30 days old");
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

test("bills: Simba's and Rocky's bills, Oreo's and Luna's stays, and the bills list agree", () => {
  const b = D.SIMBA_BILL;
  for (const l of b.lines) {
    if (l.qty && l.rate) assert.equal(l.qty * l.rate, l.amount, l.label);
    assert.equal(l.taxAmount, l.tax === "Exempt" ? 0 : Math.round(l.amount * 0.18), l.label);
  }
  assert.equal(sum(b.lines.map((l) => l.amount + l.taxAmount)), b.total);
  assert.equal(b.total, 9853);
  assert.equal(sum(b.payments.map((p) => p.amount)), b.paid);
  assert.equal(b.total - b.paid, b.balance);
  weekdaysHold([b.date, ...b.payments.map((p) => p.label)], "Simba's bill");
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
  // Rocky: his bill's lines add to its total; its balance and age are the bills past 30 days' and the follow-up's
  const rocky = D.BILLS.find((x) => x.pet === "rocky");
  assert.equal(rocky.id, D.ROCKY_BILL.id);
  assert.equal(sum(D.ROCKY_BILL.lines.map((l) => l.amount + l.taxAmount)), rocky.total);
  const owed = D.OVERDUE_BILLS.find((x) => x.pet === "rocky");
  assert.deepEqual([rocky.balance, rocky.age], [owed.amount, `${owed.days} days`]);
  assert.equal(rocky.balance, 6800);
  // the one tax fact: a vet clinic's treatment is exempt. So no goods line (a shop item, medicine, food) is ever exempt
  for (const l of [...b.lines, ...D.ROCKY_BILL.lines]) {
    if (/\(shop\)|medicine|tablet|food|collar|shampoo/i.test(l.label)) assert.notEqual(l.tax, "Exempt", `"${l.label}" is goods: never marked exempt`);
  }
  assert.equal(D.MAX_VISIT.estimateTotal, sum(D.MAX_VISIT.estimate.map((e) => e.amount)));
  // packages: a pack in use says in words what its fields say; Coco's groom today is that pack's next use
  for (const p of D.PACKAGES.filter((x) => x.pet)) {
    assert.ok(p.used <= p.of);
    assert.ok([`${petName(p.pet)}: ${p.used} of ${p.of} used`, `${petName(p.pet)}: ${p.of - p.used} of ${p.of} left`].includes(p.note), p.name);
    assert.ok(p.name.includes(String(p.of)), `${p.name} holds ${p.of}`);
  }
  const pack = D.PACKAGES.find((p) => p.pet === "coco");
  assert.ok(D.BILLS.find((x) => x.pet === "coco").what.includes(`package ${pack.used} of ${pack.of}`));
});

test("stock and the counter: 4 low items, the purchase order, Meera's basket, the food reminder", () => {
  assert.equal(D.LOW_STOCK.length, 4);
  assert.deepEqual(
    D.LOW_STOCK.map((s) => s.name),
    ["Rabies vaccine", "Oatmeal shampoo, 5 L", "Adult dog food, chicken, 10 kg", "Ear cleaner, 120 ml"],
  );
  assert.equal(sum(D.PURCHASE_ORDER.lines.map((l) => l.qty * l.rate)), D.PURCHASE_ORDER.total);
  for (const l of D.PURCHASE_ORDER.lines) {
    const item = D.LOW_STOCK.find((s) => s.name === l.name);
    assert.ok(item, `${l.name} is on the order because it is low`);
    assert.ok(item.qty + l.qty >= item.reorder, `${l.name}: the order brings it back to its reorder level`);
  }
  const cart = Object.entries(D.CART_DEFAULT).map(([id, q]) => D.SHOP_ITEMS.find((i) => i.id === id).price * q);
  assert.equal(sum(cart), 2219);
  assert.equal(D.gstInside(2219), 338.49);
  assert.equal(round2(2219 - 2219 / 1.18), 338.49);
  // a batch's days left are the calendar's, from today to its expiry
  for (const s of D.STOCK) {
    if (s.daysLeft === undefined) continue;
    assert.equal(s.daysLeft, (dateOf(s.expires) - TODAY_MS) / DAY, `${s.name}: days to ${s.expires}`);
    assert.ok(s.daysLeft > 0 && s.daysLeft <= 60, `${s.name}: expiring within 60 days`);
  }
  for (const s of D.STOCK) if (s.expires) assert.ok(dateOf(s.expires) > TODAY_MS, `${s.name}: not expired`);
  // the reminder: the bag's days less the Food reorder rule's lead; the food is in the basket
  const r = D.FOOD_REMINDER;
  const lead = Number(/(\d+) days before/.exec(rule("AR-24").when)[1]);
  assert.equal(r.lastsDays - lead, r.inDays);
  assert.ok(D.CART_DEFAULT[r.item] > 0 && D.SHOP_ITEMS.find((i) => i.id === r.item).group === "Food");
  assert.ok(D.STOCK.some((s) => s.name.startsWith(D.CAT_VACCINE)), "the cats' vaccine is in stock under the grid's name");
});

test("vaccines: the grid, Bruno's record, the due counts and the parent app agree", () => {
  const w = D.DUE_THIS_WEEK;
  assert.equal(w.rabies + w.dhppi + w.cat3, w.vaccines);
  assert.equal(w.vaccines, D.FOLLOW_COUNTS.vaccine);
  for (const g of D.VACCINE_GRID) assert.equal(g.cells.length, D.VACCINE_COLS.length, g.pet);
  // a dog has no cat vaccine and a cat no DHPPi
  const cat = D.VACCINE_COLS.indexOf(D.CAT_VACCINE);
  const dhppi = D.VACCINE_COLS.indexOf("DHPPi");
  for (const g of D.VACCINE_GRID) assert.equal(g.cells[D.PETS[g.pet].kind === "cat" ? dhppi : cat], null, `${g.pet}: the other kind's vaccine is blank`);
  // Bruno's record carries the grid's four dates, and each is a year (or its interval) after the dose
  const bruno = D.VACCINE_GRID.find((g) => g.pet === "bruno");
  for (const t of D.BRUNO.timeline) {
    const cell = bruno.cells[D.VACCINE_COLS.indexOf(t.label)];
    assert.ok(cell && t.due.startsWith(cell.text) && cell.tone === t.tone, `Bruno's ${t.label}: ${t.due} is the grid's ${cell?.text}`);
    assert.ok(dateOf(t.due) > dateOf(t.given));
  }
  // a boarder's tick and flea cell says so
  for (const st of [D.OREO_STAY, D.LUNA_STAY]) assert.equal(D.VACCINE_GRID.find((g) => g.pet === st.pet).cells.at(-1).tone, "boarding");
  // the parent app: Luna's doses are in date and the yearly line is their due date
  for (const v of D.APP.vaccines) assert.ok(dateOf(v.given) < TODAY_MS, `${v.label} was given before today`);
  const luna = D.APP.vaccines.filter((v) => v.pet === "luna");
  assert.ok(luna.some((v) => v.label === D.CAT_VACCINE));
  const yearly = D.APP.visits.find((v) => /yearly vaccines/.test(v.what));
  assert.ok(luna.every((v) => dateOf(v.due) === dateOf(yearly.when)), "Luna's yearly vaccines fall due on her doses' due date");
  assert.equal(D.BRUNO.weights.at(-1).kg, D.BRUNO.weightKg, "Bruno's last weight is his weight");
  // Bruno's visits: the boarding bill is 4 nights at the dog rate with the sample GST; the groom is the large full groom
  const stay = D.BRUNO.visits.find((v) => v.service === "board");
  assert.equal(stay.amount, Math.round(4 * D.OREO_STAY.rate * 1.18));
  assert.equal(D.BRUNO.visits.find((v) => v.service === "groom").amount, D.GROOM_PRICES.find((g) => g.name === "Full groom, large").price);
  const visits = D.BRUNO.visits.map((v) => dateOf(v.date));
  assert.deepEqual([...visits].sort((a, b) => b - a), visits, "newest first");
  const ids = D.BRUNO.visits.map((v) => v.bill);
  assert.deepEqual([...ids].sort().reverse(), ids, "a later visit has a later bill number");
  assert.ok(ids.every((id) => !D.BILLS.some((x) => x.id === id)) && D.BRUNO.visits.every((v) => v.paid));
  assert.equal(D.BRUNO.alerts[0], D.BRUNO_BOOKING.alert);
  assert.equal(D.GROOM_ALERTS.bruno, D.BRUNO.alerts[0]);
  assert.ok(parseInt(D.PETS.daisy.age, 10) >= 8, "Daisy's card says senior because she is 8 or more");
  // Max's visit: the X-ray was uploaded, then the estimate sent, then it is now
  const upload = minutesOf(/uploaded (\d{1,2}:\d{2} [ap]m)/.exec(D.MAX_VISIT.notes.found)[1]);
  const sent = minutesOf(D.MAX_VISIT.estimateSentAt);
  assert.ok(minutesOf(D.MAX_VISIT.started) <= upload && upload <= sent && sent <= D.TODAY.now);
  assert.equal(minutesOf(D.MAX_VISIT.started), bookingOf("max").start);
  weekdaysHold([D.MAX_VISIT.notes.plan, D.MAX_VISIT.review, ...D.MAX_VISIT.estimate.map((e) => e.state)], "Max's visit");
});

test("calls: 19 by 11:40, and the list agrees with the calendar, the rule log and the follow-ups", () => {
  const c = D.CALLS_TODAY;
  assert.equal(c.incoming.booked + c.incoming.moved + c.incoming.questions + c.incoming.handedOver, c.incoming.total);
  assert.equal(c.outgoing.vaccineReminders + c.outgoing.pickups + c.outgoing.afterSurgery + c.outgoing.bills, c.outgoing.total);
  assert.equal(c.incoming.total + c.outgoing.total, c.total);
  assert.equal(c.english + c.malayalam, c.total);
  // the split by language is stated, not counted (the sample lists 8 of the 19 calls): pinned to screens.md §1.7
  assert.deepEqual([c.english, c.malayalam], [14, 5]);
  const list = D.CALLS;
  for (const x of list) assert.ok(["English", "Malayalam"].includes(x.lang), `${x.at}: the receptionist speaks English or Malayalam`);
  const times = list.map((x) => minutesOf(x.at));
  assert.deepEqual([...times].sort((a, b) => b - a), times, "newest first");
  assert.ok(times.every((t) => t <= D.TODAY.now));
  const n = (f) => list.filter(f).length;
  assert.ok(n((x) => x.dir === "In") <= c.incoming.total && n((x) => x.dir === "Out") <= c.outgoing.total);
  assert.ok(n((x) => x.lang === "English") <= c.english && n((x) => x.lang === "Malayalam") <= c.malayalam);
  assert.equal(n((x) => x.dir === "Out" && /bill/i.test(x.what)), c.outgoing.bills);
  assert.equal(n((x) => x.dir === "Out" && /surgery/i.test(x.what)), c.outgoing.afterSurgery);
  assert.ok(n((x) => x.dir === "Out" && /rabies|vaccine/i.test(x.what)) <= c.outgoing.vaccineReminders);
  // the call window: outgoing AI calls 9 am to 6 pm, said the same way in the call rules and in the vaccine rule
  const window = /(\d{1,2}:\d{2} [ap]m) to (\d{1,2}:\d{2} [ap]m)/.exec(D.CALL_RULES.find((r) => /outgoing/i.test(r)));
  assert.ok(D.VACCINE_RULE.at.some((x) => x.includes(window[0])));
  for (const x of list.filter((y) => y.dir === "Out")) assert.ok(minutesOf(x.at) >= minutesOf(window[1]) && minutesOf(x.at) <= minutesOf(window[2]), `${x.at}: inside the call window`);
  // every other call's two summary lines repeat facts the other screens hold
  for (const x of list.slice(1)) assert.equal(x.said?.length, 2, `${x.at}: two summary lines`);
  assert.equal(list[0].said, undefined, "the featured call has its transcript instead");
  const sum2 = (re) => list.find((x) => re.test(x.what)).said.join(" ");
  const coco = bookingOf("coco");
  assert.ok(sum2(/Coco/).includes(F.clock(coco.start)) && sum2(/Coco/).includes(F.clock(coco.start + coco.dur)) && sum2(/Coco/).includes(D.STAFF[coco.col].name) && coco.stage === "Bath");
  const ginger = bookingOf("ginger");
  assert.ok(sum2(/Ginger/).includes(F.clock(ginger.start)) && sum2(/Ginger/).includes(D.STAFF[ginger.col].name));
  const owed = D.OVERDUE_BILLS.find((o) => o.pet === "rocky");
  assert.ok(sum2(/Rocky/).includes(F.inr(owed.amount)) && sum2(/Rocky/).includes(`${owed.days} days`));
  const toffeeCell = D.VACCINE_GRID.find((g) => g.pet === "toffee").cells[0];
  assert.ok(sum2(/Toffee/).includes(toffeeCell.text) && sum2(/Toffee/).includes("Fri 30 Oct"));
  assert.ok(sum2(/Bolt/).includes(D.LINED_UP.at(-1).at) && sum2(/Bolt/).includes(D.VACCINE_GRID.find((g) => g.pet === "bolt").cells[0].text));
  assert.ok(sum2(/Simba/).includes("eating well") && D.FOLLOW_UPS.find((f) => f.pet === "simba").what.includes("eating well"));
  weekdaysHold(list.flatMap((x) => x.said ?? []), "the calls' summaries");
  // a call about a pet's health carries no advice: the summary says it went to a vet or the team
  for (const x of list) for (const line of x.said ?? []) assert.doesNotMatch(line, /should|give (?:him|her|it)|dose|mg\b|induce/i, `${x.at}: no health advice in "${line}"`);
  // the featured call booked Bella's visit: the calendar's own time and vet, said in the transcript
  const bella = bookingOf("bella");
  assert.match(list[0].what, /^Bella/);
  const said = D.LIVE_CALL.find((l) => l.who === "ai" && /^Booked/.test(l.text)).text;
  assert.ok(said.includes(F.clock(bella.start)) && said.includes(D.COLUMNS.find((col) => col.id === bella.col).label) && said.toLowerCase().includes(bella.what.toLowerCase()));
  assert.equal(minutesOf(D.LIVE_CALL.at(-1).text), D.TODAY.now, "handed over as the sample opens");
  // Ginger's groom was moved to the calendar's time; Simba's check is the after-surgery rule's
  assert.ok(list.find((x) => /Ginger/.test(x.what)).outcome.includes(F.clock(bookingOf("ginger").start)));
  // the receptionist's first line says it is an AI and that the call is recorded; health goes to a person
  assert.match(D.LIVE_CALL[0].text, /AI assistant/);
  assert.match(D.LIVE_CALL[0].text, /recorded/);
  assert.ok(D.LIVE_CALL[0].text.startsWith(`Hello, this is ${D.BUSINESS.label}.`), "it opens with the business's name");
  assert.match(D.LIVE_CALL.at(-2).text, /can't give advice about her health/);
  // lined up: each call is inside the window, and each is what another screen says
  for (const l of D.LINED_UP) assert.ok(minutesOf(l.at) >= minutesOf(window[1]) && minutesOf(l.at) <= minutesOf(window[2]), `${l.at}: inside the call window`);
  assert.ok(D.LINED_UP[0].what.includes(F.clock(bookingOf("leo").start)) && minutesOf(D.LINED_UP[0].at) < bookingOf("leo").start);
  assert.ok(minutesOf(D.LINED_UP[0].at) > D.TODAY.now && minutesOf(D.LINED_UP[1].at) > D.TODAY.now);
  const bolt = list.find((x) => /Bolt/.test(x.what));
  assert.ok(D.LINED_UP.at(-1).at.startsWith(DOW[new Date(TODAY_MS + DAY).getUTCDay()]), "Bolt's second try is tomorrow");
  assert.equal(D.LINED_UP.at(-1).who, bolt.who);
});

test("rules: 34 rules, 32 in the core, 29 on; each timing is the one the sample day kept", () => {
  assert.equal(D.RULES.length, 34);
  assert.equal(D.RULES.filter((r) => !r.addOn).length, 32, "32 starter rules in the core");
  assert.equal(D.RULES.filter((r) => r.on).length, 29, "29 on in the sample");
  assert.equal(new Set(D.RULES.map((r) => r.id)).size, D.RULES.length);
  // birthday and win-back go by message only, never an AI call; nor does grooming (an offer is never a call)
  for (const id of ["AR-30", "AR-31", "AR-11"]) assert.ok(!rule(id).channels.includes("AI call"), id);
  // the pickup rule's time is the time its calls are lined up for
  const pickup = D.LINED_UP.find((l) => /pickup/i.test(l.what));
  assert.ok(rule("AR-17").when.startsWith(pickup.at), `AR-17 runs at ${pickup.at}`);
  // the after-surgery check runs N days after surgery: Simba's was N days ago, and the call was made at its time
  const check = rule("AR-19");
  const days = Number(/(\d+) days after surgery/.exec(check.when)[1]);
  assert.equal(dateOf(D.SIMBA_BILL.date) + days * DAY, TODAY_MS, "Simba's surgery was that many days ago");
  const simba = D.CALLS.find((x) => /Simba/.test(x.what));
  assert.equal(minutesOf(check.when), minutesOf(simba.at));
  // the vaccine rule: today's reminders are for the date 7 days away; its two calls are the call list's
  const v = D.VACCINE_RULE;
  const lead = Number(/(\d+) days away/.exec(v.when)[1]);
  assert.ok(rule("AR-06").when.startsWith(`${lead} days before`));
  assert.equal(v.dueToday, shortDay(TODAY_MS + lead * DAY));
  for (const line of v.log) {
    const m = /^(\d{1,2}:\d{2} [ap]m) · (\w+) \(([^)]+)\): /.exec(line);
    assert.ok(m, `"${line}" starts with a time, a pet and its parent`);
    assert.ok(minutesOf(m[1]) <= D.TODAY.now, "it ran before now");
    const pet = Object.values(D.PETS).find((p) => p.name === m[2]);
    assert.equal(D.PARENTS[pet.parent].name, m[3], `${m[2]}'s parent`);
    weekdaysHold([line], "the vaccine rule's log");
    const call = D.CALLS.find((x) => x.at === m[1] && x.dir === "Out");
    if (/AI call/.test(line)) assert.ok(call && call.what.startsWith(m[2]) && call.who === m[3], `${m[1]}: the call list holds this call`);
    else assert.ok(line.includes(`due ${v.dueToday}`), `a reminder sent today is for ${v.dueToday}`);
  }
  for (const x of D.CALLS.filter((y) => y.dir === "Out" && /rabies|vaccine/i.test(y.what))) assert.ok(v.log.some((l) => l.startsWith(x.at)), `${x.at}: in the rule's log`);
  const toffee = D.CALLS.find((x) => /Toffee/.test(x.what));
  assert.ok(v.log.find((l) => l.startsWith(toffee.at)).toLowerCase().includes(toffee.outcome.toLowerCase()));
  // quiet hours run overnight, and the vaccine rule's own hours sit outside them
  const q = /(\d{1,2}:\d{2} [ap]m) to (\d{1,2}:\d{2} [ap]m)/.exec(D.RULE_GUARDS.quietHours);
  const own = /(\d{1,2}:\d{2} [ap]m) to (\d{1,2}:\d{2} [ap]m)/.exec(v.at[0]);
  assert.ok(minutesOf(own[1]) >= minutesOf(q[2]) && minutesOf(own[2]) <= minutesOf(q[1]));
  for (const line of v.log) assert.ok(minutesOf(line) >= minutesOf(own[1]), "inside the rule's hours");
  // the owner's summary and the freed-slot rule are the two that need an add-on
  assert.deepEqual(D.RULES.filter((r) => r.addOn).map((r) => r.id).sort(), ["AR-07", "AR-34"]);
});

test("Ask Tailora: each answer is the records' own figures", () => {
  const a = D.ASK_ANSWERS;
  // rabies: the grid's dogs with a rabies booster due or overdue in October, each with the grid's date
  const month = MONTHS[new Date(TODAY_MS).getUTCMonth()];
  const due = D.VACCINE_GRID.filter((g) => D.PETS[g.pet].kind === "dog" && g.cells[0] && g.cells[0].tone !== "done" && g.cells[0].text.endsWith(month));
  assert.deepEqual(a.rabies.rows.map((r) => r.pet).sort(), due.map((g) => g.pet).sort());
  for (const r of a.rabies.rows) {
    const cell = D.VACCINE_GRID.find((g) => g.pet === r.pet).cells[0];
    assert.ok(r.text.includes(cell.text) && r.tone === cell.tone, `${r.pet}: ${r.text} is the grid's ${cell.text}`);
    assert.ok(r.text.startsWith(`${petName(r.pet)}, ${parentName(r.pet)} · `));
  }
  weekdaysHold(a.rabies.rows.map((r) => r.text), "the rabies answer");
  const overdue = a.rabies.rows.filter((r) => r.tone === "overdue").length;
  assert.equal(a.rabies.lead, `${a.rabies.rows.length} dogs still need a rabies booster in October. ${a.rabies.rows.length - overdue} are due by the 31st and ${overdue} is overdue.`);
  assert.equal(a.rabies.rows.length, 4);
  // a row that says "Booked" is a dog a call or the follow-ups booked
  assert.ok(D.CALLS.some((x) => /Toffee/.test(x.what) && /Booked/.test(x.outcome)) && a.rabies.rows.find((r) => r.pet === "toffee").chip === "Booked");
  // money: the open bills' own figures, band by band, and the largest of the six past 30 days
  const o = D.OPEN_BILLS;
  const top = [...D.OVERDUE_BILLS].sort((x, y) => y.amount - x.amount)[0];
  assert.equal(
    a.collect.lead,
    `${F.inr(o.total)} is still to collect on ${o.count} bills. ${o.pastThirty.count} bills are past 30 days, ${F.inr(o.pastThirty.amount)} together. The largest of them is ${petName(top.pet)}'s ${F.inr(top.amount)}, open for ${top.days} days.`,
  );
  assert.equal(a.collect.rows.length, D.AGEING.length);
  D.AGEING.forEach((band, i) => assert.ok(a.collect.rows[i].text.endsWith(`· ${F.inr(band.amount)}`) && a.collect.rows[i].text.startsWith(band.band.replace(/ days$/, "")), band.band));
  assert.ok(a.collect.actions[0].includes(`the ${o.pastThirty.count} past 30 days`));
  // boarding: tonight's count, and the four moves still to come, each at its unit and time
  const b = D.BOARDING_TODAY;
  const out = D.BOARD_MOVES.filter((m) => m.kind === "out");
  const inn = D.BOARD_MOVES.filter((m) => m.kind === "in");
  assert.equal(a.boarding.lead, `${b.tonight.dogs + b.tonight.cats} pets are staying tonight: ${b.tonight.dogs} dogs and ${b.tonight.cats} cats. Still to come today: ${out.length} check-outs and ${inn.length} check-ins.`);
  assert.deepEqual(
    a.boarding.rows.map((r) => r.text).sort(),
    D.BOARD_MOVES.map((m) => `${petName(m.pet)} ${m.kind === "out" ? "goes home" : "arrives"} ${m.at} (${m.unit})`).sort(),
  );
  // the booking: the Confirm card's day is a Saturday, the answer says the same day and time, and Bruno's record shows it
  const k = D.BRUNO_BOOKING;
  weekdaysHold([k.when], "the Confirm card");
  const day = new Date(dateOf(k.when));
  assert.equal(day.getUTCDay(), 6, "the question asks for Saturday");
  assert.ok(a.bookBruno.lead.includes(`${k.who} is free on Saturday ${day.getUTCDate()} October at ${F.clock(minutesOf(k.when))}`));
  assert.ok(D.BRUNO.nextBooking.startsWith(k.when) && D.BRUNO.nextBooking.endsWith(k.who));
  assert.match(D.ASK_CHIPS.find((x) => x.id === "bookBruno").q, /Saturday at 11/);
  // the price is the large full groom's (Bruno is a Labrador); its length is a full groom's on today's calendar
  assert.equal(k.price, D.GROOM_PRICES.find((g) => g.name === k.service).price);
  assert.ok(D.BOOKINGS.some((x) => x.what === "Full groom" && `${x.dur} minutes` === k.length));
  assert.ok(Object.values(D.STAFF).some((m) => m.name === k.who && m.role === "Groomer"));
  // the log's earlier lines were written today, newest first, before now
  const at = D.ASK_LOG_AT.map(minutesOf);
  assert.deepEqual([...at].sort((x, y) => y - x), at);
  assert.ok(at.every((t) => t < D.TODAY.now && t >= D.DAY_START));
});

test("the parent app: Meera's pets, free times on real days, the report card, the stay", () => {
  const app = D.APP;
  for (const id of app.pets) assert.equal(D.PETS[id].parent, app.parent);
  // every free time is a real weekday; a groom or vet time is inside the day; none is in the past
  const all = Object.values(app.slots).flat();
  weekdaysHold(all, "the app's free times");
  weekdaysHold(app.visits.map((v) => v.when), "the app's visits");
  for (const s of [...app.slots.groom, ...app.slots.vet]) {
    assert.ok(dateOf(s) > TODAY_MS, `${s}: after today`);
    assert.ok(minutesOf(s) >= D.DAY_START && minutesOf(s) < D.DAY_END, `${s}: inside the day`);
    assert.notEqual(new Date(dateOf(s)).getUTCDay(), 0, `${s}: not a Sunday (the centre closes at 1:00 pm)`);
  }
  for (const s of app.slots.stay) {
    const [from, to] = datesIn(s.replace(/^(\w{3} \d{1,2}) to (\w{3} \d{1,2}) (\w{3})$/, "$1 $3 to $2 $3"));
    assert.ok(from.ms > TODAY_MS && to.ms > from.ms, `${s}: a stay to come`);
  }
  // Pepper's nail trim holds the first groom time, with a groomer of the team
  const trim = app.visits.find((v) => /Pepper/.test(v.what));
  assert.ok(app.slots.groom.includes(trim.when), "Pepper's booking is one of the groom times (the app hides it from her)");
  assert.ok(Object.values(D.STAFF).some((m) => m.role === "Groomer" && trim.what.endsWith(m.name)));
  // Luna goes home at her stay's end; her report card is the morning's, by a boarding team member on shift
  const home = app.visits.find((v) => /goes home/.test(v.what));
  assert.equal(home.when, D.LUNA_STAY.to);
  assert.ok(minutesOf(app.report.at) < D.TODAY.now);
  const by = Object.values(D.STAFF).find((m) => m.name === app.report.by);
  assert.ok(by && /Boarding/.test(by.role) && D.SHIFT.on.some((g) => g.faces.includes(by.initials)));
  // the eye drops in her report are the kennels' 2:00 pm medicine line
  const drops = D.FEEDING.find((f) => /Luna/.test(f.what));
  assert.ok(app.report.notes.some((x) => /eye drops/i.test(x) && x.includes(drops.at)));
  // the messages: the pickup the desk confirms is the stay's own time
  assert.ok(app.messages.at(-1).text.includes(F.clock(minutesOf(D.LUNA_STAY.to))));
  for (const m of app.messages) assert.ok(minutesOf(m.at) <= D.TODAY.now);
  // what was paid earlier is for something on the card
  for (const p of app.paidEarlier) assert.ok(app.vaccines.some((v) => v.pet === p.pet && v.label === p.label), `${p.label}: on ${p.pet}'s card`);
  assert.equal(Object.keys(D.APP_LABELS.en).join(), Object.keys(D.APP_LABELS.ml).join(), "every label has its Malayalam");
});

test("honesty: made-up people with masked phones, no protected name, no brand, no word a vet alone may use", () => {
  const all = JSON.stringify(D);
  // the protected first name is never written out, here or in the data: the pattern is built from its letters' codes
  const protectedName = new RegExp(String.fromCharCode(114, 101, 115, 104, 109, 97), "i");
  assert.doesNotMatch(all, protectedName);
  // food and medicine by kind only (pet food, parasite and medicine makers and their product names)
  assert.doesNotMatch(all, /pedigree|royal canin|drools|whiskas|nexgard|bravecto|frontline|zoetis|virbac|mars petcare|purina/i);
  // vaccines by kind only: no maker's product name (the first sample's "Tricat" is part of one)
  assert.doesNotMatch(all, /tricat|nobivac|rabisin|felocell|purevax|defensor|canigen|megavac|raksharab|biocan|eurican|feligen/i);
  const phones = new Set();
  for (const p of Object.values(D.PARENTS)) {
    assert.match(p.name, /^[A-Z][a-z]+ [A-Z]\.$/, `${p.name}: first name and an initial`);
    assert.match(p.phone, /^\+91 \d\d••• ••\d{3}$/, `${p.name}: a masked phone`);
    assert.equal(p.initials, p.name.replace(/^(\w)\w* (\w)\.$/, "$1$2"), `${p.name}: the initials are the name's`);
    phones.add(p.phone);
  }
  assert.equal(phones.size, Object.keys(D.PARENTS).length, "no two parents share a number");
  for (const [id, p] of Object.entries(D.PETS)) {
    assert.ok(D.PARENTS[p.parent], `${p.name}'s parent`);
    assert.equal(p.id, id);
  }
  const names = Object.values(D.PETS).map((p) => p.name);
  assert.equal(new Set(names).size, names.length, "no two pets share a name (a screen names a pet by its first name alone)");
  assert.equal(D.PRODUCT, "Tailora");
  assert.doesNotMatch(all, /\bdiagnos/i, "the data never uses the word: the vet writes an assessment");
});
