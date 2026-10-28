/* Pathila Ayurveda House: concept build by Marketlube (28 Oct 2026). */
(function () {
  "use strict";
  var d = document;
  var root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var motionOn = false;

  /* ---------- Money and dates ---------- */
  var money = function (n, cur) {
    return cur === "usd" ? "US$ " + Math.round(n).toLocaleString("en-US") : "₹" + Math.round(n).toLocaleString("en-IN");
  };
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAY_MS = 864e5;
  var BASE = Date.UTC(2026, 10, 1); /* 1 November 2026: the start of the sample season */
  var LAST = 364;
  var at = function (offset) { return new Date(BASE + offset * DAY_MS); };
  var long = function (dt) { return DAYS[dt.getUTCDay()] + " " + dt.getUTCDate() + " " + MONTHS[dt.getUTCMonth()] + " " + dt.getUTCFullYear(); };
  var shortD = function (dt) { return DAYS[dt.getUTCDay()].slice(0, 3) + " " + dt.getUTCDate() + " " + MONTHS[dt.getUTCMonth()].slice(0, 3); };
  var iso = function (dt) { return dt.toISOString().slice(0, 10); };
  var offsetOf = function (dt) { return Math.round((dt.getTime() - BASE) / DAY_MS); };

  function seasonOf(dt) {
    var m = dt.getUTCMonth(), day = dt.getUTCDate();
    if (m === 5 && day <= 14) return "closed";
    if ((m === 6 && day >= 17) || (m === 7 && day <= 16)) return "kark";
    if (m >= 5 && m <= 8) return "mon";
    if (m >= 2 && m <= 4) return "hot";
    return "dry";
  }
  var SEASON_TEXT = {
    dry: "Dry and cooler: our busiest months, so ask early.",
    hot: "Hot afternoons and fewer guests: a quieter house.",
    mon: "Monsoon: rain most days, and the garden at its greenest.",
    kark: "Karkidakam, the quiet month: rain, simple food and only eight rooms open.",
    closed: "The house is closed for upkeep."
  };

  /* Look at every night of a stay: which seasons it touches */
  function stayFacts(startDt, nights) {
    var counts = { dry: 0, hot: 0, mon: 0, kark: 0, closed: 0 };
    for (var i = 0; i < nights; i++) counts[seasonOf(new Date(startDt.getTime() + i * DAY_MS))]++;
    var main = "dry", best = -1;
    Object.keys(counts).forEach(function (k) { if (counts[k] > best) { best = counts[k]; main = k; } });
    return { counts: counts, main: main };
  }

  /* ---------- Programmes and prices ---------- */
  var PROG = {
    7: { name: "Vishramam", inr: 72000, usd: 980, transfers: false },
    14: { name: "Laghu", inr: 136000, usd: 1840, transfers: true },
    21: { name: "Dinacharya", inr: 195000, usd: 2640, transfers: true }
  };
  var ROOMS = {
    garden: { name: "Garden room", inr: 0, usd: 0 },
    courtyard: { name: "Courtyard room", inr: 2000, usd: 25 },
    grove: { name: "Grove cottage", inr: 4500, usd: 55 }
  };
  function price(n, room, guests, cur) {
    var base = PROG[n][cur];
    var supp = ROOMS[room][cur] * n;
    var per = base + supp;
    if (guests === 2) per = cur === "inr" ? Math.round(per * 0.85 / 100) * 100 : Math.round(per * 0.85);
    return { base: base, supp: supp, per: per, total: per * guests };
  }

  /* Day plans: one entry per day, from arrival to leaving */
  function fill(arr, phase, from, to) { for (var i = from; i <= to; i++) arr[i - 1] = phase; }
  var PLAN = {};
  (function () {
    var a = []; fill(a, "routine", 1, 8); a[0] = "arrive"; a[3] = "lighter"; a[6] = "closing"; a[7] = "leave"; PLAN[7] = a;
    var b = []; fill(b, "light", 1, 15); b[0] = "arrive"; fill(b, "settle", 2, 4); b[6] = "quiet"; fill(b, "easing", 12, 13); b[13] = "closing"; b[14] = "leave"; PLAN[14] = b;
    var c = b.slice(0, 13); fill(c, "routine", 14, 22); c[13] = "quiet"; c[15] = "cook"; c[18] = "cook"; c[19] = "home"; c[20] = "closing"; c[21] = "leave"; PLAN[21] = c;
  })();
  var PHASE = {
    arrive: { label: "Arrive and consultation", cls: "ph-edge", key: "edge" },
    leave: { label: "Leave after breakfast", cls: "ph-edge", key: "edge" },
    routine: { label: "Daily routine", cls: "ph-routine", key: "routine" },
    settle: { label: "Settling in", cls: "ph-soft", key: "soft" },
    easing: { label: "Easing back to everyday food", cls: "ph-soft", key: "soft" },
    light: { label: "Light-diet routine", cls: "ph-light", key: "light" },
    lighter: { label: "A lighter day", cls: "ph-quiet", key: "quiet" },
    quiet: { label: "Quiet day, no therapy", cls: "ph-quiet", key: "quiet" },
    closing: { label: "Closing talk", cls: "ph-talk", key: "talk" },
    cook: { label: "Daily routine and a cooking lesson", cls: "ph-talk", key: "talk" },
    home: { label: "Daily routine and your home week", cls: "ph-talk", key: "talk" }
  };
  var LEGEND = [
    { key: "edge", cls: "ph-edge", label: "Arrive and leave" },
    { key: "talk", cls: "ph-talk", label: "Consultation, lessons and talks" },
    { key: "routine", cls: "ph-routine", label: "Daily routine" },
    { key: "soft", cls: "ph-soft", label: "Settling in, easing back" },
    { key: "light", cls: "ph-light", label: "Light-diet routine" },
    { key: "quiet", cls: "ph-quiet", label: "Quiet or lighter day" }
  ];
  var FOOD = {
    dry: { b: "Rice kanji or steamed puttu, a little fruit", l: "Red rice, a leaf thoran, a mild curry" },
    hot: { b: "Steamed puttu, fruit and herbal water", l: "Red rice, buttermilk and cooling greens" },
    mon: { b: "Warm kanji with green gram", l: "Red rice, a leaf thoran and a hot rasam" },
    kark: { b: "Marunnu kanji, rice gruel with herbs", l: "Red rice and pathila thoran, ten leaves from the garden" },
    closed: { b: "Rice kanji or steamed puttu", l: "Red rice, a leaf thoran, a mild curry" }
  };

  function S(t, s, dur, k, title) { return { t: t, s: s, d: dur, k: k, title: title }; }
  function daySlots(phase, focus, n, season) {
    var food = focus === "season" ? FOOD[season] : FOOD.dry;
    var bfast = food.b, lunch = food.l, dinner = "Dinner, light and early";
    if (phase === "light") { bfast = "Kanji, as your plan sets it"; lunch = "A simplified meal, stage by stage"; dinner = "Kanji or soup"; }
    if (phase === "easing") { bfast = "Everyday breakfast, brought back slowly"; lunch = "Lunch with a little more on the plate"; }
    if (phase === "arrive") {
      return [
        S("10 am", 10, 2.5, "rest", "Arrive from 10 am, settle into your room"),
        S("12.45 pm", 12.75, 0.75, "meal", "Lunch, if you arrive in time"),
        S("3 pm", 15, 1.25, "care", "Your consultation, about 45 minutes, then your written plan"),
        S("5.30 pm", 17.5, 0.67, "yoga", "Slow yoga, if you feel like it"),
        S("7.15 pm", 19.25, 0.75, "meal", "Dinner, light and early"),
        S("9.30 pm", 21.5, 0.5, "rest", "Lights low")
      ];
    }
    if (phase === "leave") {
      return [
        S("5.45 am", 5.75, 0.25, "rest", "Bell and warm water"),
        S("6.15 am", 6.25, 1, "yoga", "Last morning yoga"),
        S("7.30 am", 7.5, 0.75, "meal", "Breakfast"),
        S("9 am", 9, 1.5, "rest", PROG[n].transfers ? "Leave, with the transfer to the airport included" : "Leave after breakfast; airport transfer ₹1,800")
      ];
    }
    var yogaAm = S("6.15 am", 6.25, 1, "yoga", "Yoga and breathing, one hour");
    var walk = S("4 pm", 16, 1, "rest", "Dry ginger tea and a walk in the grove");
    var yogaPm = S("5.30 pm", 17.5, 0.67, "yoga", "Slow yoga and relaxation");
    var lights = S("9.30 pm", 21.5, 0.5, "rest", "Lights low");
    var extra = null;
    if (focus === "rest") {
      yogaAm = S("6.15 am", 6.25, 0.5, "yoga", "Gentle breathing and stretching, 30 minutes");
      walk = S("4 pm", 16, 1, "rest", "Tea on the verandah, nowhere to be");
      yogaPm = S("5.30 pm", 17.5, 0.67, "rest", "Rest before dinner, or slow yoga if you like");
      lights = S("9 pm", 21, 1, "rest", "Lights low a little earlier");
    } else if (focus === "yoga") {
      yogaAm = S("6.15 am", 6.25, 1.25, "yoga", "Yoga and breathing, 75 minutes");
      walk = S("4 pm", 16, 0.75, "care", "A short talk on the practice");
      yogaPm = S("5.30 pm", 17.5, 1, "yoga", "Slow yoga, one hour");
      extra = S("8 pm", 20, 0.25, "yoga", "Breathing practice, 15 minutes");
    } else if (focus === "season") {
      walk = S("4 pm", 16, 1, "rest", "Herb garden walk with the gardener");
    }
    if (n === 21 && !extra) extra = S("8 pm", 20, 0.25, "yoga", "Evening breathing practice");
    var therapy = S("9.30 am", 9.5, 2.5, "therapy", "Oil massage, steam and herbal bath, as your plan sets");
    if (phase === "settle") therapy = S("9.30 am", 9.5, 2, "therapy", "Oil massage and steam, gently at first");
    if (phase === "lighter") therapy = S("9.30 am", 9.5, 1.25, "therapy", "A shorter oil massage, then a free morning");
    if (phase === "quiet") therapy = S("9.30 am", 9.5, 2.5, "rest", "No therapy today: read, walk, sleep");
    if (phase === "closing") walk = S("4 pm", 16, 1, "care", "Closing talk and your one-page home routine");
    if (phase === "cook") walk = S("4 pm", 16, 1.25, "care", "Cooking lesson in the kitchen");
    if (phase === "home") walk = S("4 pm", 16, 1, "care", "Building the routine into your own week");
    var out = [
      S("5.45 am", 5.75, 0.25, "rest", "Bell and warm water at your door"),
      yogaAm,
      S("7.30 am", 7.5, 0.75, "meal", bfast),
      S("8.30 am", 8.5, 0.25, "care", "Ten minutes with the physician"),
      therapy,
      S("12.45 pm", 12.75, 0.75, "meal", lunch),
      S("2 pm", 14, 2, "rest", "Quiet hours"),
      walk, yogaPm,
      S("7.15 pm", 19.25, 0.75, "meal", dinner)
    ];
    if (extra) out.push(extra);
    out.push(lights);
    return out;
  }

  /* ---------- Planner ---------- */
  var planner = $("#planner");
  var state = { len: 7, focus: "rest", room: "garden", guests: 1, cur: "inr", start: 72, day: 2 };
  var strip = $("#strip");
  var squares = [];
  for (var i = 0; i < 22; i++) {
    var b = d.createElement("button");
    b.type = "button";
    b.className = "day-sq";
    b.setAttribute("data-i", String(i));
    b.textContent = String(i + 1);
    strip.appendChild(b);
    squares.push(b);
  }

  function renderStrip(animate) {
    var plan = PLAN[state.len];
    var flipState = animate && motionOn && window.Flip ? window.Flip.getState(squares) : null;
    var start = at(state.start);
    var used = {};
    squares.forEach(function (sq, idx) {
      var phase = plan[idx];
      if (!phase) { sq.hidden = true; return; }
      sq.hidden = false;
      var p = PHASE[phase];
      used[p.key] = true;
      sq.className = "day-sq " + p.cls;
      var dt = new Date(start.getTime() + idx * DAY_MS);
      sq.setAttribute("aria-label", "Day " + (idx + 1) + ", " + shortD(dt) + ": " + p.label);
      sq.setAttribute("aria-pressed", idx === state.day ? "true" : "false");
      sq.tabIndex = idx === state.day ? 0 : -1;
    });
    $("#legend").innerHTML = LEGEND.filter(function (l) { return used[l.key]; }).map(function (l) {
      return '<li><i class="' + l.cls + '"></i>' + l.label + "</li>";
    }).join("");
    if (flipState) {
      window.Flip.from(flipState, {
        duration: 0.55, ease: "power2.inOut", stagger: 0.006,
        onEnter: function (els) { return window.gsap.fromTo(els, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.45, stagger: 0.02, ease: "back.out(1.6)", clearProps: "opacity,transform" }); }
      });
    }
  }

  function renderDay() {
    var plan = PLAN[state.len];
    var phase = plan[state.day];
    var dt = new Date(at(state.start).getTime() + state.day * DAY_MS);
    var season = seasonOf(dt);
    var slots = daySlots(phase, state.focus, state.len, season);
    $("#ds-day").textContent = "Day " + (state.day + 1);
    $("#ds-date").textContent = long(dt);
    $("#ds-phase").textContent = PHASE[phase].label;
    $("#ds-track").innerHTML = slots.map(function (s) {
      var left = ((s.s - 5) / 17) * 100, w = (s.d / 17) * 100;
      return '<span class="ds-seg k-' + s.k + '" style="left:' + left.toFixed(2) + "%;width:" + w.toFixed(2) + '%"></span>';
    }).join("");
    $("#ds-list").innerHTML = slots.map(function (s) {
      return '<li><span class="t">' + s.t + '</span><i class="k-' + s.k + '"></i><span>' + s.title + "</span></li>";
    }).join("");
  }

  function renderPrice() {
    var p = price(state.len, state.room, state.guests, state.cur);
    var cur = state.cur;
    $("#est-total").textContent = money(p.total, cur);
    $("#est-for").textContent = "for " + (state.guests === 2 ? "two guests sharing" : "one guest") + ", " + state.len + " nights, " + ROOMS[state.room].name;
    var lines = [[PROG[state.len].name + ", " + state.len + " nights", money(PROG[state.len][cur], cur)]];
    if (p.supp) lines.push([ROOMS[state.room].name + ", " + state.len + " × " + money(ROOMS[state.room][cur], cur), money(p.supp, cur)]);
    if (state.guests === 2) lines.push(["Two sharing, 15% less each", money(p.per, cur) + " each"]);
    lines.push(PROG[state.len].transfers ? ["Airport transfers", "included"] : ["Airport transfer", "₹1,800 each way"]);
    $("#est-lines").innerHTML = lines.map(function (l) { return "<li><span>" + l[0] + "</span><span>" + l[1] + "</span></li>"; }).join("");
    $$("[data-supp]").forEach(function (em) {
      var r = ROOMS[em.getAttribute("data-supp")];
      em.textContent = r[cur] ? "+ " + money(r[cur], cur) + " a night" : "included";
    });
  }

  /* Season band */
  var band = $("#season-band");
  (function buildBand() {
    var html = "", runKey = null, runStart = 0;
    for (var k = 0; k <= LAST + 1; k++) {
      var key = k <= LAST ? seasonOf(at(k)) : null;
      if (key !== runKey) {
        if (runKey) html += '<span class="sb-' + runKey + '" style="left:' + (runStart / (LAST + 1) * 100).toFixed(3) + "%;width:" + ((k - runStart) / (LAST + 1) * 100).toFixed(3) + '%"></span>';
        runKey = key; runStart = k;
      }
    }
    band.innerHTML = html;
  })();
  var range = $("#season-range");
  var stay = $("#season-stay");

  function renderSeason() {
    var v = state.start, n = state.len;
    var start = at(v), end = at(v + n);
    var p = v / (LAST + 1), w = Math.min(n, LAST + 1 - v) / (LAST + 1);
    stay.style.left = "calc((100% - var(--thumb)) * " + p.toFixed(4) + ")";
    stay.style.width = "calc((100% - var(--thumb)) * " + w.toFixed(4) + ")";
    stay.classList.toggle("flip", p > 0.82);
    range.value = String(v);
    range.setAttribute("aria-valuetext", "Arrive " + long(start) + ", leave " + long(end));
    $("#sr-dates").textContent = "Arrive " + long(start) + ". Leave " + long(end) + ".";
    var f = stayFacts(start, n);
    $("#sr-season").textContent = SEASON_TEXT[f.main];
    var note = "";
    if (f.counts.closed) note = "We are closed for upkeep from 1 to 14 June. Try a week later.";
    else if (f.counts.kark) note = "Your dates fall in Karkidakam: only eight rooms open, so ask by April.";
    else if (v + n > LAST + 1) note = "Prices for nights after October 2027 are confirmed each spring.";
    $("#sr-note").textContent = note;
  }

  function renderAll(animateStrip) {
    $$(".prog-panel", planner).forEach(function (pn) {
      var on = Number(pn.getAttribute("data-len")) === state.len;
      var was = !pn.hidden;
      pn.hidden = !on;
      if (on && !was && motionOn) window.gsap.from(pn, { opacity: 0, y: 12, duration: 0.5, ease: "power2.out" });
    });
    renderStrip(animateStrip);
    renderDay();
    renderPrice();
    renderSeason();
  }

  planner.addEventListener("change", function (e) {
    var t = e.target;
    if (t.name === "plen") {
      state.len = Number(t.value);
      if (state.day > state.len) state.day = 2;
      renderAll(true);
    } else if (t.name === "pfocus") { state.focus = t.value; renderDay(); }
    else if (t.name === "proom") { state.room = t.value; renderPrice(); }
    else if (t.name === "pguests") { state.guests = Number(t.value); renderPrice(); }
    else if (t.name === "pcur") { state.cur = t.value; renderPrice(); }
  });
  range.addEventListener("input", function () {
    state.start = Number(range.value);
    renderSeason();
    renderStrip(false);
    renderDay();
  });
  function pickDay(idx, focus) {
    state.day = idx;
    renderStrip(false);
    renderDay();
    if (focus) squares[idx].focus();
  }
  strip.addEventListener("click", function (e) {
    var sq = e.target.closest(".day-sq");
    if (sq) pickDay(Number(sq.getAttribute("data-i")), false);
  });
  strip.addEventListener("keydown", function (e) {
    var max = state.len; /* last index = nights */
    var idx = state.day;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") idx = Math.min(max, idx + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") idx = Math.max(0, idx - 1);
    else if (e.key === "Home") idx = 0;
    else if (e.key === "End") idx = max;
    else return;
    e.preventDefault();
    pickDay(idx, true);
  });

  renderAll(false);

  /* ---------- Enquiry form and its summary ---------- */
  var form = $("#enq-form");
  function formVal(name) { var el = form.querySelector('[name="' + name + '"]:checked') || form.elements[name]; return el ? el.value : ""; }
  function renderSummary() {
    var raw = $("#f-arrive").value;
    var n = Number(formVal("flen")) || 14;
    var room = $("#f-room").value;
    var guests = Number($("#f-guests").value) || 1;
    var cur = formVal("fcur") || "inr";
    var flag = $("#sum-flag");
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
    var p = price(n, room, guests, cur);
    $("#sum-what").textContent = n + " nights, " + PROG[n].name + ", " + ROOMS[room].name + ", " + (guests === 2 ? "two guests sharing" : "one guest") + ".";
    $("#sum-total").textContent = money(p.total, cur);
    if (!m) { $("#sum-dates").textContent = "Choose an arrival date to see your dates."; flag.hidden = true; return; }
    var start = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    var end = new Date(start.getTime() + n * DAY_MS);
    $("#sum-dates").textContent = "Arrive " + long(start) + ". Leave " + long(end) + ".";
    var f = stayFacts(start, n);
    var msg = "";
    var today = new Date(); var todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
    if (start.getTime() < todayUtc) msg = "That date has passed. Choose a later one.";
    else if (f.counts.closed) msg = "We are closed for upkeep then. Try a week later.";
    else if (f.counts.kark) msg = "Your dates fall in Karkidakam: only eight rooms open.";
    else if (offsetOf(start) < 0 || offsetOf(start) + n > LAST + 1) msg = "Sample prices cover November 2026 to October 2027. We confirm later prices each spring.";
    flag.textContent = msg;
    flag.hidden = !msg;
  }
  form.addEventListener("input", renderSummary);
  form.addEventListener("change", renderSummary);
  renderSummary();

  /* Planner to form: carry the chosen stay down to the enquiry */
  $("#use-dates").addEventListener("click", function () {
    $("#f-arrive").value = iso(at(state.start));
    var lenInput = form.querySelector('input[name="flen"][value="' + state.len + '"]');
    if (lenInput) lenInput.checked = true;
    $("#f-room").value = state.room;
    $("#f-guests").value = String(state.guests);
    var curInput = form.querySelector('input[name="fcur"][value="' + state.cur + '"]');
    if (curInput) curInput.checked = true;
    renderSummary();
  });

  /* ---------- Year strip: outline this month ---------- */
  var nowM = new Date().getMonth();
  $$("#year-strip .m").forEach(function (li) {
    if (Number(li.getAttribute("data-m")) === nowM) { li.classList.add("is-now"); li.setAttribute("aria-current", "date"); }
  });

  /* ---------- Packing list, kept in this browser only ---------- */
  var KEY = "pathila-packing";
  var boxes = $$("#pack-list input");
  var saved = [];
  try { saved = JSON.parse(window.localStorage.getItem(KEY) || "[]") || []; } catch (e) { saved = []; }
  boxes.forEach(function (bx) { if (saved.indexOf(bx.value) > -1) bx.checked = true; });
  function renderPack() {
    var done = boxes.filter(function (bx) { return bx.checked; });
    $("#pack-progress").textContent = done.length + " of " + boxes.length + " packed";
    $("#pack-fill").style.transform = "scaleX(" + (done.length / boxes.length) + ")";
    try { window.localStorage.setItem(KEY, JSON.stringify(done.map(function (bx) { return bx.value; }))); } catch (e) {}
  }
  $("#pack-list").addEventListener("change", renderPack);
  renderPack();

  /* ---------- Questions ---------- */
  $$("#acc button[aria-controls]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      var panel = d.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
      if (!open && motionOn) window.gsap.from(panel, { opacity: 0, y: -6, duration: 0.35, ease: "power2.out" });
      if (hasGsap) window.ScrollTrigger.refresh();
    });
  });

  /* ---------- Header and menu ---------- */
  var head = $(".site-head");
  var menuBtn = $(".menu-btn");
  var menu = $("#menu");
  var menuLabel = $(".menu-label");
  function menuOpen() { return menuBtn.getAttribute("aria-expanded") === "true"; }
  function setMenu(open, restoreFocus) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuLabel.textContent = open ? "Close" : "Menu";
    menu.hidden = !open;
    root.classList.toggle("menu-open", open);
    if (window.lenis) { if (open) window.lenis.stop(); else window.lenis.start(); }
    if (open) { var first = $("a", menu); if (first) first.focus(); }
    else if (restoreFocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { setMenu(!menuOpen(), true); });
  d.addEventListener("keydown", function (e) {
    if (!menuOpen()) return;
    if (e.key === "Escape") { e.preventDefault(); setMenu(false, true); return; }
    if (e.key === "Tab") {
      var f = [menuBtn].concat($$("a, button", menu));
      var i = f.indexOf(d.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener("resize", function () { if (menuOpen() && window.innerWidth >= 1100) setMenu(false, false); });

  d.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href");
    var target = id === "#top" ? d.body : (id.length > 1 ? d.getElementById(id.slice(1)) : null);
    if (menuOpen()) setMenu(false, false);
    if (!target || !window.lenis) return;
    e.preventDefault();
    var off = -((parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34) + head.offsetHeight + 8);
    window.lenis.scrollTo(id === "#top" ? 0 : target, { offset: off, duration: 1.4 });
    if (history.replaceState) history.replaceState(null, "", id);
  });

  /* ---------- The day line: the sun follows the page, and the clock follows the section ---------- */
  var sun = $(".dl-sun");
  var sunTime = $(".dl-time");
  var line = $(".dayline");
  var chipTime = $("#chip-time"), chipPart = $("#chip-part");
  var marks = $$("[data-time]");
  var rows = $$(".row[data-time]");
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY || window.pageYOffset;
    head.classList.toggle("is-solid", y > 24);
    var vh = window.innerHeight;
    var mid = vh * 0.45;
    var cur = null;
    for (var k = 0; k < marks.length; k++) { if (marks[k].getBoundingClientRect().top < mid) cur = marks[k]; }
    if (line && line.offsetHeight) {
      var max = d.documentElement.scrollHeight - vh;
      var prog = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      sun.style.transform = "translate(-50%, " + Math.round(prog * (line.offsetHeight - 16)) + "px)";
      sunTime.textContent = cur ? cur.getAttribute("data-time") : "5.45 am";
    }
    var r = null;
    for (var j = 0; j < rows.length; j++) { if (rows[j].getBoundingClientRect().top < vh * 0.4) r = rows[j]; }
    r = r || rows[0];
    chipTime.textContent = r.getAttribute("data-time");
    chipPart.textContent = r.getAttribute("data-part");
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Motion ---------- */
  if (!hasGsap) { root.classList.remove("motion"); return; }
  var gsap = window.gsap;
  var ST = window.ScrollTrigger;
  var plugins = [ST];
  if (window.SplitText) plugins.push(window.SplitText);
  if (window.Flip) plugins.push(window.Flip);
  gsap.registerPlugin.apply(gsap, plugins);

  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    window.__ptlMotion = true;
    motionOn = true;
    root.classList.add("motion");

    var lenis = null, tick = null;
    if (typeof window.Lenis !== "undefined") {
      lenis = new window.Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ST.update);
      tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    /* Hero: the headline rises line by line, the room settles */
    var h1 = $(".hero-title");
    gsap.from(".hero-img", { scale: 1.08, duration: 2.4, ease: "power3.out" });
    gsap.to(".hero-fade", { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.35 });
    var fontsReady = Promise.race([
      d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve(),
      new Promise(function (res) { setTimeout(res, 1400); })
    ]);
    fontsReady.then(function () {
      if (!window.SplitText) { gsap.set(h1, { visibility: "visible" }); return; }
      window.SplitText.create(h1, {
        type: "lines,words", mask: "lines", autoSplit: true,
        onSplit: function (self) {
          gsap.set(h1, { visibility: "visible" });
          return gsap.from(self.lines, { yPercent: 110, duration: 1.25, ease: "expo.out", stagger: 0.11, delay: 0.05 });
        }
      });
    });

    /* Fact strip */
    ST.create({ trigger: ".facts", start: "top 95%", once: true, onEnter: function () {
      gsap.to(".fact", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08 });
    } });

    /* Fade-up reveals, once */
    ST.batch("[data-rv]", { start: "top 90%", once: true, onEnter: function (batch) {
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true });
    } });
    ST.batch(".row", { start: "top 88%", once: true, onEnter: function (batch) {
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", stagger: 0.1, overwrite: true });
    } });

    /* Photographs: a curtain lifts and the picture settles */
    $$("[data-clip]").forEach(function (el) {
      var img = $("img", el);
      ST.create({ trigger: el, start: "top 86%", once: true, onEnter: function () {
        el.classList.add("is-in");
        gsap.to(img, { scale: 1, duration: 1.8, ease: "expo.out" });
      } });
    });

    /* Calendar squares come in one by one the first time */
    ST.create({ trigger: "#strip", start: "top 88%", once: true, onEnter: function () {
      gsap.fromTo(squares.filter(function (s) { return !s.hidden; }), { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.7)", stagger: 0.03, clearProps: "opacity,transform" });
    } });

    var onLoad = function () { ST.refresh(); };
    window.addEventListener("load", onLoad);

    return function () {
      window.removeEventListener("load", onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) { lenis.destroy(); window.lenis = null; }
      window.__ptlMotion = false;
      motionOn = false;
      root.classList.remove("motion");
      $$("[data-clip]").forEach(function (el) { el.classList.remove("is-in"); });
    };
  });
  mm.add("(prefers-reduced-motion: reduce)", function () {
    motionOn = false;
    root.classList.remove("motion");
  });
})();
