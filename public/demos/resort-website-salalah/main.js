/* Fazayah (fictional resort, Salalah). Concept build by Marketlube. Hand-built, no network requests. */
(function () {
 "use strict";
 var html = document.documentElement;
 var $ = function (s, r) { return (r || document).querySelector(s); };
 var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
 var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
 if (hasGsap) window.__fzMotion = true;
 var motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
 var motionOK = function () { return hasGsap && motionQuery.matches; };

 /* ---------- data (fictional) ---------- */
 var ROOMS = {
  garden: { name: "Garden Room", rates: { khareef: 68, sarb: 46, winter: 58, summer: 38 }, maxA: 2, maxT: 3, sleeps: "2 adults and 1 child under 12" },
  sea: { name: "Sea Room", rates: { khareef: 82, sarb: 56, winter: 72, summer: 46 }, maxA: 2, maxT: 2, sleeps: "2 adults" },
  family: { name: "Connecting Family Rooms", rates: { khareef: 124, sarb: 84, winter: 106, summer: 70 }, maxA: 4, maxT: 5, sleeps: "2 adults and 3 children, or 4 adults" },
  hill: { name: "Hill Suite", rates: { khareef: 118, sarb: 78, winter: 98, summer: 64 }, maxA: 3, maxT: 3, sleeps: "3 guests" },
  grove: { name: "Grove Villa", rates: { khareef: 168, sarb: 112, winter: 145, summer: 96 }, maxA: 2, maxT: 4, sleeps: "2 adults and 2 children" },
  villa: { name: "Family Villa", rates: { khareef: 236, sarb: 158, winter: 204, summer: 134 }, maxA: 4, maxT: 6, sleeps: "4 adults and 2 children" }
 };
 var SEASONS = {
  khareef: { name: "Khareef", dates: "21 June to 21 September", min: 3, color: "#4F6349" },
  sarb: { name: "Sarb", dates: "late September to November", min: 1, color: "#6F5136" },
  winter: { name: "Winter sun", dates: "December to March", min: 2, color: "#34525C" },
  summer: { name: "Early summer", dates: "April to 20 June", min: 1, color: "#55605F" }
 };
 var TRANSFER = { none: { label: "none", price: 0 }, sedan: { label: "sedan", price: 36 }, van: { label: "family van", price: 52 } };
 var EXTRA_BED = 12, WEEKEND_UP = 1.15, DEPOSIT = 0.3;

 /* ---------- dates as whole UTC day numbers ---------- */
 var DAY = 864e5;
 var WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
 var WDL = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
 var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
 var MONL = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
 var now = new Date();
 var T = Math.round(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY);
 var MAXN = T + 540;
 var toD = function (n) { return new Date(n * DAY); };
 var ymd = function (n) { return toD(n).toISOString().slice(0, 10); };
 function fromYmd(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s || "")) return null;
  var p = s.split("-");
  return Math.round(Date.UTC(+p[0], +p[1] - 1, +p[2]) / DAY);
 }
 function label(n, withYear) {
  var d = toD(n);
  return WD[d.getUTCDay()] + " " + d.getUTCDate() + " " + MON[d.getUTCMonth()] + (withYear ? " " + d.getUTCFullYear() : "");
 }
 function longLabel(n) {
  var d = toD(n);
  return WDL[d.getUTCDay()] + " " + d.getUTCDate() + " " + MONL[d.getUTCMonth()] + " " + d.getUTCFullYear();
 }
 function md(n) { var d = toD(n); return (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); }
 function seasonOf(n) {
  var x = md(n);
  if (x >= 621 && x <= 921) return "khareef";
  if (x >= 922 && x <= 1130) return "sarb";
  if (x >= 1201 || x <= 331) return "winter";
  return "summer";
 }
 var isWeekend = function (n) { var w = toD(n).getUTCDay(); return w === 4 || w === 5; };
 function nightRate(room, n) {
  var b = ROOMS[room].rates[seasonOf(n)];
  return isWeekend(n) ? Math.round(b * WEEKEND_UP) : b;
 }
 function roomTotal(room, a, nights) { var t = 0; for (var i = 0; i < nights; i++) t += nightRate(room, a + i); return t; }
 function weekendCount(a, nights) { var c = 0; for (var i = 0; i < nights; i++) if (isWeekend(a + i)) c++; return c; }
 function money(x) { return "OMR " + x.toLocaleString("en-GB", { minimumFractionDigits: 3, maximumFractionDigits: 3 }); }
 function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
 function rangeLabel(a, d) {
  var ya = toD(a).getUTCFullYear(), yd = toD(d).getUTCFullYear();
  return label(a, ya !== yd) + " to " + label(d, true);
 }

 function climateNote(n) {
  var x = md(n);
  if (x >= 621 && x <= 710) return "Early Khareef: cloud building on the hills, the first drizzle and the sea turning rough.";
  if (x >= 711 && x <= 731) return "Khareef settling in: mist on the hills most days, light drizzle and the green coming up fast.";
  if (x >= 801 && x <= 831) return "The heart of the Khareef: fog and drizzle on the hills, the fullest green of the year and the busiest roads.";
  if (x >= 901 && x <= 921) return "Late Khareef: the mist starting to thin, wet hills, and the wadis running after a good season.";
  if (x >= 922 && x <= 1031) return "Early Sarb: the cloud lifting, clearer days, the hills still green and the beaches quiet.";
  if (x >= 1101 && x <= 1130) return "Late Sarb: mostly clear days, the sea settling and the hills turning gold.";
  if (x >= 1201 || x <= 229) return "Winter sun: clear days, a calm warm sea and cool evenings on the terrace.";
  if (x >= 301 && x <= 331) return "End of winter: warm days, a calm sea and quiet weeks before the heat.";
  if (x >= 401 && x <= 531) return "Early summer: hot and humid on the coast, with the sea calmest early in the day.";
  return "Before the monsoon: hot, humid and hazy, with the first cloud gathering over the hills.";
 }

 /* ---------- booking state ---------- */
 function defaultArrival() { var n = T + 5; while (toD(n).getUTCDay() !== 4) n++; return n; }
 var S = { arrival: defaultArrival(), departure: null, adults: 2, children: 0, ages: [], room: "sea", transfer: "van", extraBed: false, picking: false };
 S.departure = S.arrival + 3;
 var view = monthOf(S.arrival);
 var monthsShown = 1;
 var focusN = S.arrival;

 function monthOf(n) { var d = toD(n); return { y: d.getUTCFullYear(), m: d.getUTCMonth() }; }
 function monthIndex(v) { return v.y * 12 + v.m; }
 function fromIndex(i) { return { y: Math.floor(i / 12), m: i % 12 }; }
 var MINV = monthIndex(monthOf(T)), MAXV = monthIndex(monthOf(MAXN));

 var el = {
  arrival: $("#bArrival"), departure: $("#bDeparture"), nights: $("#nightsPill"), months: $("#calMonths"), hint: $("#calHint"),
  prev: $("#calPrev"), next: $("#calNext"), climate: $("#climate"), climateText: $("#climateText"),
  adults: $("#bAdults"), children: $("#bChildren"), ages: $("#ages"), fit: $("#fitNote"), extra: $("#bExtraBed"),
  sumDates: $("#sumDates"), sumRoom: $("#sumRoom"), lines: $("#priceLines"), total: $("#total"), deposit: $("#deposit"),
  minWarn: $("#minWarn"), save: $("#saveBox"), cont: $("#continueBtn"),
  step1: $("#step1"), step2: $("#step2"), confirm: $("#confirmCard"), form: $("#bookForm")
 };

 function nights() { return S.departure ? S.departure - S.arrival : 0; }
 function minNeeded() { return SEASONS[seasonOf(S.arrival)].min; }

 /* calendar */
 function renderCal(restoreFocus) {
  var start = Math.min(Math.max(monthIndex(view), MINV), MAXV);
  view = fromIndex(start);
  el.prev.disabled = start <= MINV;
  el.next.disabled = start + monthsShown - 1 >= MAXV;
  el.months.classList.toggle("two", monthsShown === 2);
  var out = "";
  var firstVisible = null, lastVisible = null;
  for (var k = 0; k < monthsShown; k++) {
   var v = fromIndex(start + k);
   if (monthIndex(v) > MAXV) break;
   var first = Math.round(Date.UTC(v.y, v.m, 1) / DAY);
   var days = new Date(Date.UTC(v.y, v.m + 1, 0)).getUTCDate();
   var lead = toD(first).getUTCDay();
   var capId = "cap-" + v.y + "-" + v.m;
   if (firstVisible === null) firstVisible = first;
   lastVisible = first + days - 1;
   out += '<div class="cal-month"><p class="cal-cap" id="' + capId + '">' + MONL[v.m] + " " + v.y + '</p><table aria-labelledby="' + capId + '"><thead><tr>';
   for (var w = 0; w < 7; w++) out += '<th scope="col" abbr="' + WDL[w] + '">' + WD[w].slice(0, 2) + "</th>";
   out += "</tr></thead><tbody><tr>";
   for (var b = 0; b < lead; b++) out += "<td></td>";
   for (var d = 1; d <= days; d++) {
    var n = first + d - 1, col = (lead + d - 1) % 7;
    out += "<td>" + dayButton(n) + "</td>";
    if (col === 6 && d < days) out += "</tr><tr>";
   }
   var tail = (7 - ((lead + days) % 7)) % 7;
   for (var t = 0; t < tail; t++) out += "<td></td>";
   out += "</tr></tbody></table></div>";
  }
  el.months.innerHTML = out;
  // roving tabindex
  var target = focusN;
  if (target < firstVisible || target > lastVisible || target < T) {
   target = (S.arrival >= firstVisible && S.arrival <= lastVisible) ? S.arrival : Math.max(firstVisible, T);
  }
  focusN = target;
  var fb = el.months.querySelector('.day[data-n="' + target + '"]');
  if (fb) { fb.tabIndex = 0; if (restoreFocus) fb.focus({ preventScroll: true }); }
 }
 function dayButton(n) {
  var past = n < T || n > MAXN;
  var s = seasonOf(n), wk = isWeekend(n);
  var cls = "day s-" + s + (wk ? " wk" : "") + (n === T ? " today" : "");
  var start = n === S.arrival, end = S.departure && n === S.departure;
  if (start) cls += " is-start";
  if (end) cls += " is-end";
  if (S.departure && n > S.arrival && n < S.departure) cls += " in-range";
  if (S.picking && n > S.arrival && n < S.arrival + SEASONS[seasonOf(S.arrival)].min) cls += " short";
  var rate = nightRate(S.room, n);
  var aria = longLabel(n) + ", " + SEASONS[s].name + (wk ? ", weekend night" : "") + ", OMR " + rate + " for the " + ROOMS[S.room].name +
   ", minimum " + plural(SEASONS[s].min, "night", "nights") + (start ? ", your arrival" : "") + (end ? ", your departure" : "");
  return '<button type="button" class="' + cls + '" data-n="' + n + '" tabindex="-1" aria-pressed="' + (start || end ? "true" : "false") + '" aria-label="' + aria + '"' + (past ? " disabled" : "") + '><span class="d-num" aria-hidden="true">' + toD(n).getUTCDate() + '</span><span class="d-rate" aria-hidden="true">' + rate + "</span></button>";
 }
 function setPre(toN) {
  $$(".day", el.months).forEach(function (b) {
   var n = +b.getAttribute("data-n");
   b.classList.toggle("pre", S.picking && toN != null && n > S.arrival && n <= toN);
  });
 }
 function pick(n) {
  if (n < T || n > MAXN) return;
  if (!S.picking) { S.arrival = n; S.departure = null; S.picking = true; }
  else if (n <= S.arrival) { S.arrival = n; S.departure = null; }
  else { S.departure = n; S.picking = false; }
  focusN = n;
  update(true);
 }
 el.months.addEventListener("click", function (e) {
  var b = e.target.closest(".day");
  if (b && !b.disabled) pick(+b.getAttribute("data-n"));
 });
 el.months.addEventListener("mouseover", function (e) { var b = e.target.closest(".day"); if (b && S.picking) setPre(+b.getAttribute("data-n")); });
 el.months.addEventListener("mouseleave", function () { setPre(null); });
 el.months.addEventListener("focusin", function (e) { var b = e.target.closest(".day"); if (b && S.picking) setPre(+b.getAttribute("data-n")); });
 el.months.addEventListener("keydown", function (e) {
  var b = e.target.closest(".day");
  if (!b) return;
  var n = +b.getAttribute("data-n"), dow = toD(n).getUTCDay(), to = null;
  switch (e.key) {
   case "ArrowLeft": to = n - 1; break;
   case "ArrowRight": to = n + 1; break;
   case "ArrowUp": to = n - 7; break;
   case "ArrowDown": to = n + 7; break;
   case "Home": to = n - dow; break;
   case "End": to = n + (6 - dow); break;
   case "PageUp": to = n - 30; break;
   case "PageDown": to = n + 30; break;
   default: return;
  }
  e.preventDefault();
  to = Math.min(Math.max(to, T), MAXN);
  focusN = to;
  var vi = monthIndex(monthOf(to)), si = monthIndex(view);
  if (vi < si) view = monthOf(to);
  else if (vi > si + monthsShown - 1) view = fromIndex(vi - monthsShown + 1);
  renderCal(true);
  if (S.picking) setPre(to);
 });
 el.prev.addEventListener("click", function () { view = fromIndex(monthIndex(view) - 1); renderCal(false); });
 el.next.addEventListener("click", function () { view = fromIndex(monthIndex(view) + 1); renderCal(false); });

 var SEASON_MONTH = { khareef: 6, sarb: 9, winter: 11, summer: 3 };
 function jumpTo(season) {
  var cur = seasonOf(T), idx;
  if (cur === season) idx = MINV;
  else { idx = MINV; while (idx % 12 !== SEASON_MONTH[season]) idx++; }
  view = fromIndex(idx);
  focusN = Math.max(T, Math.round(Date.UTC(view.y, view.m, 1) / DAY));
  renderCal(false);
  el.hint.textContent = "Showing " + SEASONS[season].name + " months. Choose your arrival night.";
 }
 $$("[data-cal-jump]").forEach(function (b) { b.addEventListener("click", function () { jumpTo(b.getAttribute("data-cal-jump")); }); });

 /* months shown by width */
 function sizeMonths() {
  var two = el.months.getBoundingClientRect().width >= 600;
  var want = two ? 2 : 1;
  if (want !== monthsShown) { monthsShown = want; renderCal(false); }
 }
 if ("ResizeObserver" in window) new ResizeObserver(sizeMonths).observe(el.months);
 else window.addEventListener("resize", sizeMonths);

 /* native inputs */
 el.arrival.addEventListener("change", function () {
  var n = fromYmd(el.arrival.value);
  if (n == null) return;
  var keep = Math.max(nights() || 0, SEASONS[seasonOf(Math.max(n, T))].min);
  S.arrival = Math.min(Math.max(n, T), MAXN - 1);
  S.departure = S.arrival + keep;
  S.picking = false;
  view = monthOf(S.arrival); focusN = S.arrival;
  update(false);
 });
 el.departure.addEventListener("change", function () {
  var n = fromYmd(el.departure.value);
  if (n == null || n <= S.arrival) return;
  S.departure = Math.min(n, MAXN);
  S.picking = false;
  update(false);
 });

 /* steppers */
 var LIMITS = { qNights: [1, 21], bAdults: [1, 6], bChildren: [0, 4] };
 $$(".step-btn").forEach(function (b) {
  b.addEventListener("click", function () {
   var id = b.getAttribute("data-step"), out = document.getElementById(id), lim = LIMITS[id];
   var v = Math.min(Math.max(+out.textContent + +b.getAttribute("data-dir"), lim[0]), lim[1]);
   out.textContent = v;
   if (id === "bAdults") { S.adults = v; update(false); }
   if (id === "bChildren") { S.children = v; renderAges(); update(false); }
  });
 });
 function renderAges() {
  var prev = $$("select", el.ages).map(function (s) { return s.value; });
  var out = "";
  for (var i = 0; i < S.children; i++) {
   var opts = '<option value="0">Under 1</option>';
   for (var a = 1; a <= 11; a++) opts += '<option value="' + a + '">' + a + (a === 1 ? " year" : " years") + "</option>";
   out += '<div class="field"><label for="age' + i + '">Child ' + (i + 1) + ' age</label><select id="age' + i + '">' + opts + "</select></div>";
  }
  el.ages.innerHTML = out;
  $$("select", el.ages).forEach(function (s, i) { s.value = prev[i] || "4"; });
 }

 /* room radios, transfer, extra bed */
 $$('input[name="room"]').forEach(function (r) { r.addEventListener("change", function () { if (r.checked) { S.room = r.value; update(false); } }); });
 $$('input[name="transfer"]').forEach(function (r) { r.addEventListener("change", function () { if (r.checked) { S.transfer = r.value; update(false); } }); });
 el.extra.addEventListener("change", function () { S.extraBed = el.extra.checked; update(false); });

 /* Enter inside step 1 must not submit the form */
 el.step1.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && e.target.tagName === "INPUT") e.preventDefault();
 });

 function suggestion() {
  var N = nights();
  if (!N || N > 6 || N < minNeeded()) return null;
  var cur = roomTotal(S.room, S.arrival, N), wk = weekendCount(S.arrival, N);
  if (!wk) return null;
  var best = null;
  for (var s = -3; s <= 4; s++) {
   if (!s) continue;
   var a = S.arrival + s;
   if (a < T || a + N > MAXN) continue;
   if (N < SEASONS[seasonOf(a)].min) continue;
   if (weekendCount(a, N) >= wk) continue;
   var t = roomTotal(S.room, a, N);
   if (t >= cur) continue;
   if (!best || t < best.t || (t === best.t && Math.abs(s) < Math.abs(best.s))) best = { a: a, t: t, s: s };
  }
  return best ? { a: best.a, d: best.a + N, t: best.t, cur: cur } : null;
 }

 function guestsText() {
  return plural(S.adults, "adult", "adults") + (S.children ? ", " + plural(S.children, "child", "children") : "");
 }

 function update(restoreFocus) {
  var N = nights();
  el.arrival.min = ymd(T); el.arrival.max = ymd(MAXN - 1);
  el.arrival.value = ymd(S.arrival);
  el.departure.min = ymd(S.arrival + 1); el.departure.max = ymd(MAXN);
  el.departure.value = S.departure ? ymd(S.departure) : "";
  el.nights.textContent = N ? plural(N, "night", "nights") : "Choose a departure date";
  var need = minNeeded();
  if (S.picking) el.hint.textContent = "Now choose your departure date. " + SEASONS[seasonOf(S.arrival)].name + " stays from " + label(S.arrival) + " need at least " + plural(need, "night", "nights") + ".";
  else el.hint.textContent = plural(N, "night", "nights") + " from " + label(S.arrival) + ". Choose another night to start again.";
  renderCal(restoreFocus);

  // climate note for the arrival week
  el.climateText.textContent = "Week of " + label(S.arrival).slice(4) + ". " + climateNote(S.arrival);
  el.climate.style.setProperty("--climate", SEASONS[seasonOf(S.arrival)].color);

  // radios: stay price per room
  Object.keys(ROOMS).forEach(function (k) {
   var span = $('[data-rr-rate="' + k + '"]');
   if (!span) return;
   span.textContent = N ? money(roomTotal(k, S.arrival, N)) + " for " + plural(N, "night", "nights") : "OMR " + nightRate(k, S.arrival) + " the first night";
  });
  var radio = $('input[name="room"][value="' + S.room + '"]');
  if (radio) radio.checked = true;

  // fit check
  var R = ROOMS[S.room], eb = S.extraBed ? 1 : 0;
  var fits = function (r) { return S.adults <= r.maxA + eb && S.adults + S.children <= r.maxT + eb; };
  if (!fits(R)) {
   var alt = Object.keys(ROOMS).filter(function (k) { return fits(ROOMS[k]); }).map(function (k) { return ROOMS[k].name; });
   el.fit.textContent = "The " + R.name + " sleeps " + R.sleeps + ". For " + guestsText() + ", " +
    (alt.length ? "try the " + alt.slice(0, 2).join(" or the ") + (S.extraBed ? "" : ", or add the extra bed") : "book two rooms: tell us in the next step and we will hold them together") + ".";
   el.fit.hidden = false;
  } else el.fit.hidden = true;

  // summary
  el.sumDates.textContent = S.departure ? rangeLabel(S.arrival, S.departure) : "Arriving " + label(S.arrival, true);
  el.sumRoom.textContent = R.name + " · " + guestsText();
  var lines = "", roomSum = 0, extra = 0, tr = TRANSFER[S.transfer].price;
  if (N) {
   var groups = [], map = {};
   for (var i = 0; i < N; i++) {
    var n = S.arrival + i, s = seasonOf(n), wk = isWeekend(n), r = nightRate(S.room, n), key = s + wk + r;
    if (!map[key]) { map[key] = { s: s, wk: wk, r: r, c: 0 }; groups.push(map[key]); }
    map[key].c++;
    roomSum += r;
   }
   groups.forEach(function (g) {
    lines += '<li><span>Room: ' + plural(g.c, "night", "nights") + " × " + money(g.r) + " (" + SEASONS[g.s].name + (g.wk ? ", weekend" : "") + ')</span><span class="amt">' + money(g.c * g.r) + "</span></li>";
   });
   extra = S.extraBed ? EXTRA_BED * N : 0;
  } else {
   lines += '<li><span class="muted">Room: choose a departure date</span><span class="amt">…</span></li>';
  }
  lines += S.transfer === "none"
   ? '<li><span>Airport transfer: none</span><span class="amt">' + money(0) + "</span></li>"
   : "<li><span>Airport transfer, " + TRANSFER[S.transfer].label + ', both ways</span><span class="amt">' + money(tr) + "</span></li>";
  lines += S.extraBed && N
   ? "<li><span>Extra bed: " + plural(N, "night", "nights") + " × " + money(EXTRA_BED) + '</span><span class="amt">' + money(extra) + "</span></li>"
   : '<li><span>Extra bed: none</span><span class="amt">' + money(0) + "</span></li>";
  el.lines.innerHTML = lines;
  var total = roomSum + extra + tr;
  if (el.total.textContent !== money(total)) {
   el.total.textContent = money(total);
   el.total.classList.remove("swap"); void el.total.offsetWidth; el.total.classList.add("swap");
  }
  el.deposit.textContent = "Deposit to hold the dates: 30% of the room total" + (N ? " (" + money(Math.round(roomSum * DEPOSIT * 1000) / 1000) + ")" : "") + ", balance paid at the resort.";

  // min stay
  var ok = N > 0 && N >= need;
  if (N > 0 && N < need) {
   el.minWarn.textContent = SEASONS[seasonOf(S.arrival)].name + " stays start at " + plural(need, "night", "nights") + ". Add " + plural(need - N, "more night", "more nights") + ", or choose other dates.";
   el.minWarn.hidden = false;
  } else el.minWarn.hidden = true;
  el.cont.disabled = !ok;

  // mid-week suggestion
  var sg = suggestion();
  if (sg) {
   $("#saveYours").textContent = rangeLabel(S.arrival, S.departure);
   $("#saveYoursP").textContent = money(sg.cur);
   $("#saveAlt").textContent = rangeLabel(sg.a, sg.d);
   $("#saveAltP").textContent = money(sg.t);
   $("#saveDiff").textContent = "Same " + plural(N, "night", "nights") + ", same room: save " + money(sg.cur - sg.t) + ".";
   el.save.hidden = false;
   el.save._sg = sg;
  } else el.save.hidden = true;
 }
 $("#saveUse").addEventListener("click", function () {
  var sg = el.save._sg;
  if (!sg) return;
  S.arrival = sg.a; S.departure = sg.d; S.picking = false;
  view = monthOf(S.arrival); focusN = S.arrival;
  update(false);
  el.hint.textContent = "Moved to " + rangeLabel(S.arrival, S.departure) + ".";
  $("#sumTitle").setAttribute("tabindex", "-1");
  $("#sumTitle").focus({ preventScroll: true });
 });

 /* steps */
 function showStep(k) {
  el.step1.hidden = k !== 1;
  el.step2.hidden = k !== 2;
  el.confirm.hidden = k !== 3;
  el.cont.hidden = k !== 1;
  $$("[data-step-ind]").forEach(function (li) { li.classList.toggle("is-on", +li.getAttribute("data-step-ind") === Math.min(k, 2)); });
  if (hasGsap) ScrollTrigger.refresh();
  var focusEl = k === 2 ? $("#step2Title") : k === 3 ? el.confirm : null;
  if (focusEl) focusEl.focus({ preventScroll: true });
  scrollToEl($("#book .panel"));
 }
 el.cont.addEventListener("click", function () { if (!el.cont.disabled) showStep(2); });
 $("#backBtn").addEventListener("click", function () { showStep(1); });
 $("#restartBtn").addEventListener("click", function () { el.form.reset(); S.extraBed = false; S.transfer = "van"; showStep(1); update(false); });
 el.form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (!el.step2.hidden) showStep(3);
 });

 /* quick bar in the hero */
 var qA = $("#qArrival");
 qA.min = ymd(T); qA.max = ymd(MAXN - 1); qA.value = ymd(S.arrival);
 function quickGo() {
  var n = fromYmd(qA.value);
  if (n == null || n < T) n = S.arrival;
  var nn = +$("#qNights").textContent;
  S.arrival = Math.min(n, MAXN - nn); S.departure = S.arrival + nn; S.picking = false;
  S.adults = +$("#qAdults").value; S.children = +$("#qChildren").value;
  el.adults.textContent = S.adults; el.children.textContent = S.children; renderAges();
  var r = $("#qRoom").value;
  if (r) S.room = r;
  view = monthOf(S.arrival); focusN = S.arrival;
  showStep(1);
  update(false);
  var h = $("#bookTitle");
  h.focus({ preventScroll: true });
 }
 $("#qGo").addEventListener("click", quickGo);
 $("#quick").addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT")) { e.preventDefault(); quickGo(); } });

 /* choose a room from a postcard */
 $$("[data-choose]").forEach(function (b) {
  b.addEventListener("click", function () {
   S.room = b.getAttribute("data-choose");
   showStep(1);
   update(false);
   var r = $('input[name="room"][value="' + S.room + '"]');
   scrollToEl($("#roomRadios"));
   if (r) r.focus({ preventScroll: true });
  });
 });

 /* ---------- seasons ---------- */
 var tabs = $$("[data-season-tab]");
 function setSeason(key, focus) {
  html.setAttribute("data-season", key);
  tabs.forEach(function (t) {
   var on = t.getAttribute("data-season-tab") === key;
   t.setAttribute("aria-selected", on ? "true" : "false");
   t.tabIndex = on ? 0 : -1;
   if (on && focus) t.focus();
   $("#" + t.getAttribute("aria-controls")).hidden = !on;
  });
  $$("[data-season-name]").forEach(function (n) { n.textContent = SEASONS[key].name; });
  $$("[data-season-dates]").forEach(function (n) { n.textContent = SEASONS[key].dates; });
  $$(".card").forEach(function (c) {
   var room = ROOMS[c.getAttribute("data-room")];
   var p = $("[data-room-price]", c);
   p.textContent = "OMR " + room.rates[key];
   var stamp = $(".stamp", c);
   stamp.classList.remove("swap"); void stamp.offsetWidth; stamp.classList.add("swap");
   var row = $(".rate-row", c), parts = [];
   ["khareef", "sarb", "winter", "summer"].forEach(function (s) {
    var t = (s === "winter" ? "Winter" : SEASONS[s].name) + " " + room.rates[s];
    parts.push(s === key ? "<b>" + t + "</b>" : "<span>" + t + "</span>");
   });
   row.innerHTML = "A night in OMR: " + parts.join(" · ");
  });
  if (hasGsap) ScrollTrigger.refresh();
 }
 tabs.forEach(function (t, i) {
  t.addEventListener("click", function () { setSeason(t.getAttribute("data-season-tab"), false); });
  t.addEventListener("keydown", function (e) {
   var j = null;
   if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
   else if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
   else if (e.key === "Home") j = 0;
   else if (e.key === "End") j = tabs.length - 1;
   if (j === null) return;
   e.preventDefault();
   setSeason(tabs[j].getAttribute("data-season-tab"), true);
  });
 });
 $$("[data-jump-season]").forEach(function (b) {
  b.addEventListener("click", function () {
   showStep(1);
   jumpTo(b.getAttribute("data-jump-season"));
   scrollToEl($("#cal"));
   var first = el.months.querySelector('.day[tabindex="0"]');
   if (first) first.focus({ preventScroll: true });
  });
 });
 var todaySeason = seasonOf(T);
 setSeason(todaySeason === "summer" ? "khareef" : todaySeason, false);
 // phones: the season band scrolls sideways, so start it on the selected season
 (function () {
  var band = $(".band-scroll"), on = $('.band-tab[aria-selected="true"]');
  if (band && on && band.scrollWidth > band.clientWidth + 1) {
   var r = on.getBoundingClientRect(), b = band.getBoundingClientRect();
   band.scrollLeft += (r.left + r.width / 2) - (b.left + b.width / 2);
  }
 })();

 /* ---------- nearby filter ---------- */
 var places = $$(".place");
 var NAMES = { all: "all seasons", khareef: "the Khareef", sarb: "Sarb", winter: "winter" };
 $$("[data-filter]").forEach(function (b) {
  b.addEventListener("click", function () {
   var f = b.getAttribute("data-filter");
   $$("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
   var state = motionOK() && window.Flip ? Flip.getState(places) : null;
   var count = 0;
   places.forEach(function (p) {
    var on = f === "all" || p.getAttribute("data-seasons").split(" ").indexOf(f) > -1;
    p.classList.toggle("is-out", !on);
    if (on) { count++; p.classList.add("is-in"); }
   });
   if (state) {
    Flip.from(state, {
     duration: 0.6, ease: "power3.inOut", absolute: true, nested: true,
     onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.15, clearProps: "transform,opacity" }); },
     onLeave: function (els) { return gsap.to(els, { opacity: 0, duration: 0.25 }); },
     onComplete: function () { ScrollTrigger.refresh(); }
    });
   } else if (hasGsap) ScrollTrigger.refresh();
   $("#filterStatus").textContent = "Showing " + plural(count, "place", "places") + " for " + NAMES[f] + ".";
  });
 });

 /* ---------- header, menu, anchors ---------- */
 var header = $("#siteHeader"), seasonLine = $("#seasonLine"), hero = $("#hero");
 if ("IntersectionObserver" in window && hero) {
  new IntersectionObserver(function (entries) {
   var e = entries[0];
   var past = !e.isIntersecting && e.boundingClientRect.top < 0;
   header.classList.toggle("is-dark", past);
   seasonLine.classList.toggle("show", past);
   seasonLine.setAttribute("aria-hidden", past ? "false" : "true");
  }, { rootMargin: "-110px 0px 0px 0px" }).observe(hero);
 }
 function headerOffset() { return header.getBoundingClientRect().bottom + 12 + (seasonLine.classList.contains("show") ? 0 : 30); }
 function scrollToEl(t) {
  if (!t) return;
  var y = t.getBoundingClientRect().top + window.scrollY - headerOffset();
  if (window.lenis) window.lenis.scrollTo(Math.max(0, y), { duration: 1.1 });
  else window.scrollTo({ top: Math.max(0, y), behavior: "auto" });
 }

 var menuBtn = $(".menu-btn"), menu = $("#mobileMenu");
 function setMenu(open, restore) {
  menu.hidden = !open;
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  $("span", menuBtn).textContent = open ? "Close" : "Menu";
  document.body.style.overflow = open ? "hidden" : "";
  if (window.lenis) { if (open) window.lenis.stop(); else window.lenis.start(); }
  if (open) { var f = $("a", menu); if (f) f.focus(); }
  else if (restore) menuBtn.focus();
 }
 menuBtn.addEventListener("click", function () { setMenu(menu.hidden, true); });
 document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !menu.hidden) { setMenu(false, true); return; }
  if (e.key === "Tab" && !menu.hidden) {
   var items = [menuBtn].concat($$("a", menu)), first = items[0], last = items[items.length - 1];
   if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
   else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
 });
 window.addEventListener("resize", function () { if (!menu.hidden && window.innerWidth >= 1140) setMenu(false, false); });

 document.addEventListener("click", function (e) {
  var a = e.target.closest('a[href^="#"]');
  if (!a) return;
  var id = a.getAttribute("href");
  if (id === "#" || id.length < 2) return;
  var t = id === "#top" ? document.body : document.getElementById(id.slice(1));
  if (!t) return;
  e.preventDefault();
  if (!menu.hidden) setMenu(false, false);
  if (id === "#top") { if (window.lenis) window.lenis.scrollTo(0, { duration: 1.2 }); else window.scrollTo(0, 0); }
  else scrollToEl(t);
  if (id === "#main") { var m = $("#main"); m.setAttribute("tabindex", "-1"); m.focus({ preventScroll: true }); }
  history.replaceState(null, "", id);
 });

 /* first render */
 renderAges();
 update(false);

 /* ---------- motion ---------- */
 if (!hasGsap) return;
 gsap.registerPlugin(ScrollTrigger);
 if (window.SplitText) gsap.registerPlugin(SplitText);
 if (window.Flip) gsap.registerPlugin(Flip);

 function revealBatch(sel, opts) {
  ScrollTrigger.batch(sel, {
   start: "top 90%", once: true,
   onEnter: function (batch) {
    gsap.fromTo(batch, { opacity: 0, y: opts && opts.y || 28 }, {
     opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: opts && opts.stagger || 0.08, overwrite: true,
     onComplete: function () { batch.forEach(function (b) { b.classList.add("is-in"); }); gsap.set(batch, { clearProps: "transform,opacity" }); }
    });
   }
  });
 }

 var mm = gsap.matchMedia();
 mm.add("(prefers-reduced-motion: no-preference)", function () {
  var lenis = new Lenis();
  window.lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  var tick = function (t) { lenis.raf(t * 1000); };
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  // hero
  gsap.fromTo(".hero-img", { scale: 1.06 }, { scale: 1, duration: 2, ease: "power2.out" });
  gsap.to(".quick", { opacity: 1, y: 0, duration: 1, delay: 0.45, ease: "power3.out" });
  gsap.fromTo(".hero .eyebrow, .hero-lead", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.25, stagger: 0.12, ease: "power3.out" });

  revealBatch("[data-reveal]");
  revealBatch(".band-tab", { stagger: 0.1 });
  revealBatch(".card", { stagger: 0.1, y: 40 });
  revealBatch(".place", { stagger: 0.07 });

  $$(".img-reveal").forEach(function (fig) {
   var c = $(".curtain", fig), img = $("img", fig);
   var tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 88%", once: true } });
   tl.to(c, { scaleY: 0, duration: 1.15, ease: "power4.inOut" });
   if (!/zoom-/.test(fig.className)) tl.fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.5, ease: "power3.out" }, 0.1);
  });

  gsap.fromTo(".cta-strip img", { yPercent: -16 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });

  // headings
  var splits = [];
  var h1 = $(".hero-title");
  var fallback = setTimeout(function () { gsap.set(h1, { opacity: 1 }); }, 2600);
  if (window.SplitText) {
   document.fonts.ready.then(function () {
    clearTimeout(fallback);
    splits.push(SplitText.create(h1, {
     type: "lines,words", mask: "lines", autoSplit: true,
     onSplit: function (self) {
      gsap.set(h1, { opacity: 1 });
      return gsap.from(self.lines, { yPercent: 105, duration: 1.15, stagger: 0.11, ease: "power4.out", delay: 0.05 });
     }
    }));
    $$(".split-title").forEach(function (h) {
     splits.push(SplitText.create(h, {
      type: "lines,words", mask: "lines", autoSplit: true,
      onSplit: function (self) {
       return gsap.from(self.lines, { yPercent: 105, duration: 1, stagger: 0.09, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 90%", once: true } });
      }
     }));
    });
    ScrollTrigger.refresh();
   });
  } else gsap.set(h1, { opacity: 1 });

  window.addEventListener("load", function () { ScrollTrigger.refresh(); }, { once: true });

  return function () {
   clearTimeout(fallback);
   splits.forEach(function (s) { s.revert(); });
   gsap.ticker.remove(tick);
   lenis.destroy();
   window.lenis = null;
  };
 });
})();
