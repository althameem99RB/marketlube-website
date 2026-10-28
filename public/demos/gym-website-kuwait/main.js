/* Shadd Athletic Club: concept build by Marketlube (28 Oct 2026). Shadd is a fictional brand. */
(function () {
  "use strict";

  /*DATA*/
  var DAYS = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  var SHORT = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  var FLOOR_NAME = { M: "Men's floor", L: "Ladies' floor", K: "Kids and family" };
  var LEVEL_NAME = { beg: "Beginner friendly", int: "Intermediate", adv: "Advanced", all: "All levels", k7: "Ages 7 to 12", k13: "Ages 13 to 16" };
  var TYPE = {
    "Strength Basics": "strength", "Ladies' Strength": "strength", "Barbell Club": "strength", "Teen Strength": "strength",
    "Open Floor Strength": "strength", "Ladies' Open Floor": "strength", "Kettlebell Flow": "strength", "Open Floor": "strength",
    "Row and Ride Intervals": "conditioning", "Boxing Conditioning": "conditioning", "Hybrid Engine": "conditioning",
    "Late Hybrid Engine": "conditioning", "Family Friday Rowing": "conditioning", "Family Saturday": "conditioning",
    "Mat Pilates": "mobility", "Mobility and Core": "mobility", "Ladies' Mobility": "mobility", "Kids Movement": "mobility"
  };
  // [day 0 = Saturday, time, class, coach, level, capacity, floor]
  var REG = [
    [0, "7:00 am", "Strength Basics", "Faisal", "beg", 12, "M"],
    [0, "9:30 am", "Family Saturday", "Yousef and Dana", "all", 16, "K"],
    [0, "10:00 am", "Ladies' Strength", "Noura", "int", 12, "L"],
    [0, "5:30 pm", "Row and Ride Intervals", "Omar", "int", 10, "M"],
    [0, "7:00 pm", "Mat Pilates", "Maryam", "beg", 14, "L"],
    [1, "6:15 am", "Barbell Club", "Faisal", "adv", 10, "M"],
    [1, "9:30 am", "Kettlebell Flow", "Hessa", "beg", 12, "L"],
    [1, "4:30 pm", "Kids Movement", "Yousef", "k7", 12, "K"],
    [1, "6:30 pm", "Boxing Conditioning", "Omar", "int", 14, "M"],
    [1, "8:00 pm", "Ladies' Strength", "Noura", "int", 12, "L"],
    [2, "6:15 am", "Strength Basics", "Faisal", "beg", 12, "M"],
    [2, "10:00 am", "Mobility and Core", "Maryam", "beg", 14, "L"],
    [2, "5:00 pm", "Teen Strength", "Yousef", "k13", 10, "K"],
    [2, "7:00 pm", "Hybrid Engine", "Omar", "adv", 12, "M"],
    [2, "7:30 pm", "Row and Ride Intervals", "Dana", "int", 10, "L"],
    [3, "6:15 am", "Row and Ride Intervals", "Omar", "int", 10, "M"],
    [3, "9:30 am", "Ladies' Strength", "Noura", "int", 12, "L"],
    [3, "4:30 pm", "Kids Movement", "Yousef", "k7", 12, "K"],
    [3, "6:30 pm", "Barbell Club", "Faisal", "adv", 10, "M"],
    [3, "8:00 pm", "Kettlebell Flow", "Hessa", "beg", 12, "L"],
    [4, "6:15 am", "Mobility and Core", "Omar", "beg", 14, "M"],
    [4, "10:00 am", "Mat Pilates", "Maryam", "beg", 14, "L"],
    [4, "5:00 pm", "Teen Strength", "Dana", "k13", 10, "K"],
    [4, "7:00 pm", "Strength Basics", "Faisal", "beg", 12, "M"],
    [4, "7:30 pm", "Hybrid Engine", "Dana", "adv", 12, "L"],
    [5, "6:15 am", "Barbell Club", "Faisal", "adv", 10, "M"],
    [5, "9:30 am", "Mobility and Core", "Hessa", "beg", 14, "L"],
    [5, "6:00 pm", "Boxing Conditioning", "Omar", "int", 14, "M"],
    [5, "7:00 pm", "Ladies' Strength", "Noura", "int", 12, "L"],
    [6, "3:30 pm", "Open Floor Strength", "Faisal", "all", 16, "M"],
    [6, "4:00 pm", "Ladies' Open Floor", "Noura", "all", 14, "L"],
    [6, "5:00 pm", "Family Friday Rowing", "Yousef and Hessa", "all", 12, "K"]
  ];
  // Ramadan week: [days, time, class, coach, level, capacity, floor]
  var RAM = [
    [[0, 2, 4], "9:30 pm", "Strength Basics", "Faisal", "beg", 12, "M"],
    [[0, 2, 4], "9:45 pm", "Ladies' Strength", "Noura", "int", 12, "L"],
    [[1, 3, 5], "9:30 pm", "Ladies' Mobility", "Maryam", "beg", 14, "L"],
    [[1, 3, 5], "10:30 pm", "Row and Ride Intervals", "Omar", "int", 10, "M"],
    [[0, 1, 2, 3, 4, 5], "11:30 pm", "Barbell Club", "Faisal", "adv", 10, "M"],
    [[0, 1, 2, 3, 4, 5], "11:00 pm", "Kettlebell Flow", "Hessa", "beg", 12, "L"],
    [[0, 1, 2, 3, 4, 5, 6], "12:30 am", "Late Hybrid Engine", "Omar", "adv", 12, "M"],
    [[6], "10:00 pm", "Open Floor", "Faisal", "all", 16, "M"],
    [[6], "10:00 pm", "Open Floor", "Noura", "all", 16, "L"]
  ];

  function mins(t, late) {
    var m = /^(\d+):(\d+) (am|pm)$/.exec(t);
    var h = +m[1] % 12 + (m[3] === "pm" ? 12 : 0);
    var v = h * 60 + +m[2];
    if (late && v < 300) v += 1440;
    return v;
  }
  function tod(v) {
    if (v < 720) return "morning";
    if (v < 1020) return "afternoon";
    if (v < 1260) return "evening";
    return "late";
  }
  function make(rows, ramadan) {
    var out = [];
    rows.forEach(function (r, i) {
      var v = mins(r[1], ramadan);
      var taken = (i * 7 + r[5] * 3 + r[0] * 5 + (ramadan ? 4 : 0)) % (r[5] - 1);
      out.push({
        id: (ramadan ? "r" : "w") + i, day: r[0], time: r[1], v: v, name: r[2], coach: r[3], level: r[4], cap: r[5],
        floor: r[6], type: TYPE[r[2]] || "strength", tod: tod(v), taken: taken
      });
    });
    out.sort(function (a, b) { return a.day - b.day || a.v - b.v || (a.floor < b.floor ? -1 : 1); });
    return out;
  }
  function expandRam() {
    var rows = [];
    RAM.forEach(function (r) { r[0].forEach(function (d) { rows.push([d, r[1], r[2], r[3], r[4], r[5], r[6]]); }); });
    return rows;
  }
  var WEEK = make(REG, false);
  var RAMWEEK = make(expandRam(), true);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function cellHTML(c, booked) {
    var left = Math.max(0, c.cap - c.taken - (booked || 0));
    var parts = c.time.split(" ");
    var low = left <= 3;
    return '<li class="cls cls-' + c.floor + '" data-id="' + c.id + '">' +
      '<button class="cls-btn" type="button" aria-haspopup="dialog">' +
      '<span class="cls-time"><b>' + parts[0] + "</b><i>" + parts[1] + "</i></span>" +
      '<span class="cls-name">' + esc(c.name) + "</span>" +
      '<span class="cls-meta"><span class="vh">' + FLOOR_NAME[c.floor] + ", </span>" + esc(c.coach) + ", " + LEVEL_NAME[c.level] + "</span>" +
      '<span class="cls-cap"><span class="cls-bar" aria-hidden="true"><i style="--f:' + +((c.cap - left) / c.cap).toFixed(2) + '"></i></span>' +
      '<span class="cls-left' + (low ? " is-low" : "") + '">' + (left === 0 ? "Full, join the wait list" : left + " of " + c.cap + " places left") + "</span></span>" +
      "</button></li>";
  }
  function weekHTML(list, booked) {
    var html = "";
    for (var d = 0; d < 7; d++) {
      var items = list.filter(function (c) { return c.day === d; });
      html += '<div class="tt-day" id="day-' + d + '" data-day="' + d + '">' +
        '<h3 class="tt-head"><span class="tt-num" aria-hidden="true">' + pad(d + 1) + '</span><span class="tt-name">' + SHORT[d] +
        '<span class="vh">' + DAYS[d].slice(3) + " " + pad(d + 1) + '</span></span><span class="tt-today">Today</span></h3>' +
        '<ol class="tt-list">' + items.map(function (c) { return cellHTML(c, booked && booked[c.id]); }).join("") + "</ol>" +
        '<p class="tt-empty" hidden>No classes match on ' + DAYS[d] + ". Try another filter.</p></div>";
    }
    return html;
  }
  function tabsHTML() {
    var html = "";
    for (var d = 0; d < 7; d++) {
      html += '<button class="tt-tab" type="button" id="tab-' + d + '" data-day="' + d + '" aria-controls="day-' + d + '" tabindex="-1">' +
        '<span class="tt-tab-num">' + pad(d + 1) + '</span><span class="tt-tab-day">' + SHORT[d] + "</span></button>";
    }
    return html;
  }
  /*END*/

  if (typeof document === "undefined") return;

  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var motionOK = window.matchMedia && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  var hasGsap = typeof window.gsap !== "undefined";
  if (hasGsap) window.__shaddReady = true;
  var lenis = null;

  var now = new Date();
  var todayIdx = (now.getDay() + 1) % 7;
  var state = { ramadan: false, floor: "all", tod: "all", type: "all", level: "all", day: todayIdx, booked: {}, trial: null };
  try { state.ramadan = localStorage.getItem("shadd-ramadan") === "1"; } catch (e) {}
  doc.classList.remove("is-ramadan-boot");

  function data() { return state.ramadan ? RAMWEEK : WEEK; }
  function byId(id) {
    return INDEX[id] || null;
  }

  /* ---------- Header, menu and anchors ---------- */
  var header = $("#siteHeader");
  function onScrollHeader() { header.classList.toggle("is-scrolled", (window.scrollY || 0) > 8); }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  var menuBtn = $("#menuBtn"), sheet = $("#menuSheet");
  function setMenu(open, refocus) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    sheet.hidden = !open;
    doc.classList.toggle("menu-open", open);
    if (lenis) { open ? lenis.stop() : lenis.start(); }
    if (open) { var f = sheet.querySelector("a"); if (f) f.focus(); }
    else if (refocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true", true); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") setMenu(false, true);
  });
  window.matchMedia("(min-width: 1180px)").addEventListener("change", function (m) { if (m.matches) setMenu(false, false); });

  function offset() {
    var bar = parseFloat(getComputedStyle(doc).getPropertyValue("--mlc-h")) || 34;
    return bar + header.offsetHeight + 8;
  }
  function goTo(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -offset(), duration: 1.1 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset(), behavior: "auto" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("skip")) return;
    var id = a.getAttribute("href").slice(1);
    var t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    if (menuBtn.getAttribute("aria-expanded") === "true") setMenu(false, false);
    goTo(t);
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  });

  /* ---------- Timetable ---------- */
  var weekEl = $("#ttWeek"), tabsEl = $("#ttTabs"), statusEl = $("#ttStatus");
  var hero = $(".hero");
  var mqNarrow = window.matchMedia("(max-width: 1099px)");
  var introDone = false;

  function render() {
    weekEl.innerHTML = weekHTML(data(), state.booked);
    $$(".cls", weekEl).forEach(function (li) { var c = INDEX[li.dataset.id]; li.setAttribute("data-flip-id", c.day + "-" + c.name + "-" + c.floor); });
    var t = document.getElementById("day-" + todayIdx);
    if (t) t.classList.add("is-today");
    if (introDone) weekEl.classList.add("is-in");
    setPicker();
    applyFilters(false);
  }

  var INDEX = {};
  WEEK.concat(RAMWEEK).forEach(function (c) { INDEX[c.id] = c; });
  function matches(li) {
    var d = INDEX[li.dataset.id];
    if (state.floor !== "all" && d.floor !== state.floor) return false;
    if (state.tod !== "all" && d.tod !== state.tod) return false;
    if (state.type !== "all" && d.type !== state.type) return false;
    if (state.level !== "all" && d.level !== state.level && d.level !== "all") return false;
    return true;
  }

  function applyFilters(animate) {
    var cells = $$(".cls", weekEl);
    var flipState = null;
    if (animate && motionOK && hasGsap && window.Flip) flipState = Flip.getState(cells);
    var n = 0;
    cells.forEach(function (li) { var ok = matches(li); li.hidden = !ok; if (ok) n++; });
    $$(".tt-day", weekEl).forEach(function (col) {
      var any = col.querySelector(".cls:not([hidden])");
      col.querySelector(".tt-empty").hidden = !!any;
    });
    if (flipState) {
      Flip.from(flipState, {
        duration: 0.45, ease: "power2.inOut", nested: true,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.02 }); }
      });
    }
    var where = state.floor === "all" ? "on all floors" : state.floor === "K" ? "in kids and family" : "on the " + FLOOR_NAME[state.floor].toLowerCase();
    var when = { all: "", morning: "morning ", afternoon: "afternoon ", evening: "evening ", late: "late " }[state.tod];
    var on = ["floor", "tod", "type", "level"].filter(function (k) { return state[k] !== "all"; }).length;
    $("#fCount").textContent = on ? "(" + on + " on)" : "";
    statusEl.textContent = "Showing " + n + " " + when + (n === 1 ? "class " : "classes ") + where + (state.ramadan ? " in the Ramadan week." : " this week.");
    updateBuilder();
  }

  function setPicker() {
    var narrow = mqNarrow.matches;
    tabsEl.setAttribute("role", narrow ? "tablist" : "group");
    $$(".tt-tab", tabsEl).forEach(function (b) {
      var d = +b.dataset.day, on = d === state.day;
      if (narrow) { b.setAttribute("role", "tab"); b.setAttribute("aria-selected", on ? "true" : "false"); b.removeAttribute("aria-pressed"); }
      else { b.removeAttribute("role"); b.removeAttribute("aria-selected"); }
      b.tabIndex = on ? 0 : -1;
      b.classList.toggle("is-on", on);
      b.classList.toggle("is-today", d === todayIdx);
    });
    $$(".tt-day", weekEl).forEach(function (col) {
      var d = +col.dataset.day;
      if (narrow) { col.setAttribute("role", "tabpanel"); col.setAttribute("aria-labelledby", "tab-" + d); }
      else { col.removeAttribute("role"); col.removeAttribute("aria-labelledby"); }
      col.classList.toggle("is-off", narrow && d !== state.day);
    });
  }
  tabsEl.innerHTML = tabsHTML();
  tabsEl.addEventListener("click", function (e) {
    var b = e.target.closest(".tt-tab");
    if (!b) return;
    state.day = +b.dataset.day;
    setPicker();
    if (motionOK && hasGsap) gsap.fromTo($$("#day-" + state.day + " .cls:not([hidden])"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04 });
  });
  tabsEl.addEventListener("keydown", function (e) {
    var keys = { ArrowRight: 1, ArrowLeft: -1, Home: "h", End: "e" };
    if (!(e.key in keys)) return;
    e.preventDefault();
    var k = keys[e.key];
    state.day = k === "h" ? 0 : k === "e" ? 6 : (state.day + k + 7) % 7;
    setPicker();
    document.getElementById("tab-" + state.day).focus();
  });
  mqNarrow.addEventListener("change", setPicker);
  // Filters fold into one "Filter classes" row on phones, open everywhere else
  var det = $("#ttFilters"), mqPhone = window.matchMedia("(max-width: 699px)");
  function setDet() { det.open = !mqPhone.matches; }
  setDet();
  mqPhone.addEventListener("change", setDet);

  $$(".seg[data-filter]").forEach(function (seg) {
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      $$("button", seg).forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      state[seg.dataset.filter] = b.dataset.value;
      applyFilters(true);
    });
  });
  $$("select[data-filter]").forEach(function (sel) {
    sel.addEventListener("change", function () { state[sel.dataset.filter] = sel.value; applyFilters(true); });
  });

  var sw = $("#ramadanSwitch");
  function setRamadan(on, animate) {
    state.ramadan = on;
    sw.setAttribute("aria-checked", on ? "true" : "false");
    hero.classList.toggle("is-ramadan", on);
    $("#ttWeekName").textContent = on ? "The Ramadan week" : "The regular week";
    try { localStorage.setItem("shadd-ramadan", on ? "1" : "0"); } catch (e) {}
    var flipState = null;
    if (animate && motionOK && hasGsap && window.Flip) flipState = Flip.getState($$(".cls", weekEl));
    render();
    if (flipState) {
      Flip.from(flipState, {
        targets: $$(".cls", weekEl), duration: 0.6, ease: "power3.inOut",
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.015, delay: 0.1 }); }
      });
    }
  }
  sw.addEventListener("click", function () { setRamadan(sw.getAttribute("aria-checked") !== "true", true); });
  $("#ramJump").addEventListener("click", function () {
    if (!state.ramadan) setRamadan(true, false);
    goTo($("#timetable"));
    setTimeout(function () { sw.focus({ preventScroll: true }); }, 900);
  });

  /* ---------- Dialogs ---------- */
  var lastFocus = null;
  function openDlg(dlg, from) {
    lastFocus = from || document.activeElement;
    var wrap = dlg.querySelector(".dlg-form-wrap"), conf = dlg.querySelector(".confirm"), form = dlg.querySelector("form");
    if (wrap) wrap.hidden = false;
    if (conf) conf.hidden = true;
    if (form) { form.reset(); var er = form.querySelector(".tstep-error"); if (er) er.textContent = ""; }
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    if (lenis) lenis.stop();
    var first = dlg.querySelector("input, select");
    if (first) setTimeout(function () { first.focus(); }, 30);
  }
  $$(".dlg").forEach(function (dlg) {
    dlg.addEventListener("close", function () {
      if (lenis) lenis.start();
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
    });
  });
  $$("[data-open]").forEach(function (b) {
    b.addEventListener("click", function () { openDlg(document.getElementById(b.dataset.open), b); });
  });
  function invalidMsg(form) {
    var bad = form.querySelector(":invalid");
    if (!bad) return "";
    var label = bad.closest("label");
    if (bad.type === "checkbox") return "Please tick the health note box.";
    var name = label && label.querySelector("span") ? label.querySelector("span").textContent : "this field";
    return "Please fill in " + name.toLowerCase() + ".";
  }
  $$(".demo-form").forEach(function (form) {
    form.addEventListener("submit", function () {
      var er = form.querySelector(".tstep-error");
      if (!form.checkValidity()) { er.textContent = invalidMsg(form); form.querySelector(":invalid").focus(); return; }
      var dlg = form.closest("dialog");
      dlg.querySelector(".dlg-form-wrap").hidden = true;
      var conf = dlg.querySelector(".confirm");
      conf.hidden = false;
      conf.focus();
    });
  });

  var bookDlg = $("#bookDlg"), bookForm = $("#bookForm"), current = null;
  function niceClass(c) { return DAYS[c.day] + " " + pad(c.day + 1) + ", " + c.time + ", " + c.name + ", " + FLOOR_NAME[c.floor].toLowerCase() + "."; }
  weekEl.addEventListener("click", function (e) {
    var b = e.target.closest(".cls-btn");
    if (!b) return;
    current = byId(b.parentNode.dataset.id);
    if (!current) return;
    $("#bookFloor").textContent = FLOOR_NAME[current.floor];
    bookDlg.dataset.floor = current.floor;
    $("#bookClass").textContent = DAYS[current.day] + " " + pad(current.day + 1) + ", " + current.time + ". " + current.name + " with " + current.coach + ", " + LEVEL_NAME[current.level].toLowerCase() + ".";
    var left = current.cap - current.taken - (state.booked[current.id] || 0);
    $("#bookTitle").textContent = left > 0 ? "Hold a trial place" : "Join the wait list";
    openDlg(bookDlg, b);
  });
  bookForm.addEventListener("submit", function () {
    var er = $("#bookError");
    if (!bookForm.checkValidity()) { er.textContent = invalidMsg(bookForm); bookForm.querySelector(":invalid").focus(); return; }
    if (!current) return;
    state.booked[current.id] = (state.booked[current.id] || 0) + 1;
    state.trial = current;
    $("#bookWhat").textContent = niceClass(current);
    $("#bookFormWrap").hidden = true;
    var conf = $("#bookConfirm");
    conf.hidden = false;
    conf.focus();
    var li = weekEl.querySelector('[data-id="' + current.id + '"]');
    if (li) {
      var tmp = document.createElement("ol");
      tmp.innerHTML = cellHTML(current, state.booked[current.id]);
      var fresh = tmp.firstChild;
      fresh.hidden = li.hidden;
      li.parentNode.replaceChild(fresh, li);
      lastFocus = fresh.querySelector(".cls-btn");
    }
    updateBuilder();
  });

  /* ---------- Membership builder ---------- */
  var PLANS = { 1: { p: 35, join: 10, freeze: 0 }, 3: { p: 95, join: 10, freeze: 7 }, 6: { p: 175, join: 0, freeze: 15 }, 12: { p: 310, join: 0, freeze: 30 } };
  var PT = { 0: 0, 8: 120, 16: 224, 24: 312 };
  var KIDS = { 0: 0, 1: 22, 2: 38 };
  var builder = $("#builder"), buildAside = $(".build"), freezeBlocks = 0, buildFloor = "M", shownTotal = null;
  var HOURS = {
    M: "Men's floor hours: Saturday to Thursday 5:30 am to midnight, Friday 1 pm to midnight.",
    L: "Ladies' floor hours: Saturday to Thursday 6 am to 11 pm, Friday 3 pm to 10 pm."
  };
  var RHOURS = {
    M: "Ramadan hours, men's floor: 1:00 to 4:30 pm before iftar, then 8:30 pm to 3:00 am.",
    L: "Ramadan hours, ladies' floor: 1:00 to 4:30 pm before iftar, then 8:30 pm to 1:30 am."
  };
  function fmt(n) { return Number.isInteger(n) ? String(n) : n.toFixed(1); }
  function val(name) { var i = builder.querySelector('input[name="' + name + '"]:checked'); return i ? +i.value : 0; }
  function updateBuilder() {
    if (!builder) return;
    var term = val("term") || 12, plan = PLANS[term], pt = val("pt"), kids = val("kids");
    var ptCost = PT[pt], kidsCost = KIDS[kids] * term, freezeCost = freezeBlocks * 5;
    var total = plan.p + plan.join + ptCost + kidsCost + freezeCost;
    var rows = [
      [term + (term === 1 ? " month" : " months") + ", " + FLOOR_NAME[buildFloor].toLowerCase(), "KWD " + plan.p],
      ["Joining fee", plan.join ? "KWD " + plan.join : "Waived"],
      ["Personal training", pt ? pt + " sessions, KWD " + ptCost : "None"],
      ["Freeze days", (plan.freeze + freezeBlocks * 7) + " days" + (freezeBlocks ? ", KWD " + freezeCost : ", included")],
      ["Kids class pass", kids ? (kids === 1 ? "1 child" : "2 children") + ", KWD " + kidsCost : "None"]
    ];
    $("#sum").innerHTML = rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("");
    var numEl = $("#totalNum");
    if (motionOK && hasGsap && shownTotal !== null && shownTotal !== total) {
      var o = { v: shownTotal };
      gsap.to(o, { v: total, duration: 0.5, ease: "power2.out", onUpdate: function () { numEl.textContent = Math.round(o.v); } });
    } else numEl.textContent = total;
    shownTotal = total;
    var sub = "About KWD " + fmt(Math.round((plan.p / term) * 10) / 10) + " a month for the membership.";
    if (term >= 6) sub += " Or pay in two parts: KWD " + fmt(total / 2) + " now and KWD " + fmt(total / 2) + " a month later.";
    $("#totalSub").textContent = sub;
    $("#freezeOut").textContent = freezeBlocks ? "+" + freezeBlocks * 7 + " days" : "0 extra days";
    $("#freezeMinus").disabled = freezeBlocks === 0;
    $("#freezePlus").disabled = freezeBlocks === 4;
    buildAside.dataset.floor = buildFloor;
    $("#buildHours").textContent = state.ramadan ? RHOURS[buildFloor] : HOURS[buildFloor];
    var count = data().filter(function (c) { return c.floor === buildFloor; }).length;
    $("#buildCount").textContent = count + " classes on the " + FLOOR_NAME[buildFloor].toLowerCase() + (state.ramadan ? " in the Ramadan week." : " this week.");
    var tr = $("#buildTrial");
    if (state.trial) { tr.hidden = false; tr.textContent = "Trial place held: " + niceClass(state.trial); }
    else tr.hidden = true;
  }
  if (builder) {
    builder.addEventListener("change", updateBuilder);
    $("#freezeMinus").addEventListener("click", function () { freezeBlocks = Math.max(0, freezeBlocks - 1); updateBuilder(); });
    $("#freezePlus").addEventListener("click", function () { freezeBlocks = Math.min(4, freezeBlocks + 1); updateBuilder(); });
    var fb = $$("#buildFloor button");
    function setBuildFloor(b, focus) {
      fb.forEach(function (x) { var on = x === b; x.setAttribute("aria-checked", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; });
      buildFloor = b.dataset.value;
      if (focus) b.focus();
      updateBuilder();
    }
    fb.forEach(function (b, i) {
      b.addEventListener("click", function () { setBuildFloor(b, false); });
      b.addEventListener("keydown", function (e) {
        if (["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"].indexOf(e.key) < 0) return;
        e.preventDefault();
        setBuildFloor(fb[(i + 1) % fb.length], true);
      });
    });
    builder.addEventListener("submit", function () {
      var done = $("#buildDone");
      var term = val("term") || 12;
      done.hidden = false;
      done.textContent = "Reserved (demo): " + term + (term === 1 ? " month" : " months") + " on the " + FLOOR_NAME[buildFloor].toLowerCase() + ", KWD " + shownTotal + " in total. On a live site the desk would call you to finish sign-up with your Civil ID. This is a concept build, so nothing was sent.";
    });
  }

  /* ---------- Free trial stepper ---------- */
  var tForm = $("#trialForm"), steps = $$(".tstep", tForm), step = 1;
  var tBack = $("#trialBack"), tNext = $("#trialNext"), tSubmit = $("#trialSubmit"), tErr = $("#trialError");
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var next7 = [];
  for (var i = 0; i < 7; i++) { var dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i); next7.push({ date: dt, wd: (dt.getDay() + 1) % 7, i: i }); }
  function tval(name) { var x = tForm.querySelector('input[name="' + name + '"]:checked'); return x ? x.value : ""; }
  function renderDays() {
    $("#trialDays").innerHTML = next7.map(function (d) {
      return '<label class="dayopt"><input type="radio" name="tday" value="' + d.i + '"><span><b>' + pad(d.date.getDate()) + "</b><small>" +
        (d.i === 0 ? "Today" : SHORT[d.wd] + " " + MONTHS[d.date.getMonth()]) + "</small></span></label>";
    }).join("");
  }
  function slots(floor, wd) {
    if (state.ramadan) return floor === "M" ? ["1:00 pm", "3:00 pm", "9:00 pm", "11:00 pm", "1:00 am"] : ["1:00 pm", "3:00 pm", "9:00 pm", "11:00 pm"];
    if (wd === 6) return floor === "M" ? ["1:00 pm", "4:00 pm", "8:00 pm"] : ["3:00 pm", "5:00 pm", "8:00 pm"];
    return floor === "M" ? ["6:00 am", "9:00 am", "1:00 pm", "4:00 pm", "8:00 pm"] : ["7:00 am", "10:00 am", "1:00 pm", "4:00 pm", "8:00 pm"];
  }
  function renderTimes() {
    var box = $("#trialTimes"), di = tval("tday");
    if (di === "") { box.innerHTML = '<p class="times-empty">Times appear here once you pick a day.</p>'; return; }
    var d = next7[+di], floor = tval("tfloor"), kind = tval("kind"), opts;
    if (kind === "class") {
      opts = data().filter(function (c) { return c.day === d.wd && c.floor === floor; }).map(function (c) {
        return { v: c.time + ", " + c.name, t: c.time, s: c.name + " with " + c.coach };
      });
    } else {
      opts = slots(floor, d.wd).map(function (t) { return { v: t + ", " + (kind === "open" ? "open floor visit" : "day pass"), t: t, s: kind === "open" ? "Open floor, a coach shows you round" : "Open floor, day pass" }; });
    }
    if (!opts.length) { box.innerHTML = '<p class="times-empty">No classes on this floor that day. Pick another day or an open floor visit.</p>'; return; }
    box.innerHTML = opts.map(function (o) {
      return '<label class="timeopt"><input type="radio" name="ttime" value="' + esc(o.v) + '"><span><b>' + o.t + "</b><small>" + esc(o.s) + "</small></span></label>";
    }).join("");
  }
  function showStep(n, focus) {
    step = n;
    steps.forEach(function (s) { s.classList.toggle("is-off", +s.dataset.step !== n); });
    tBack.hidden = n === 1;
    tNext.hidden = n === 4;
    tSubmit.hidden = n !== 4;
    tErr.textContent = "";
    $("#trialBar").style.transform = "scaleX(" + n / 4 + ")";
    $$(".trial-steps-list li").forEach(function (li, i) { li.classList.toggle("is-on", i === n - 1); });
    if (focus) { var lg = steps[n - 1].querySelector(".tstep-title"); lg.focus({ preventScroll: true }); }
  }
  if (tForm) {
    doc.classList.add("has-stepper");
    renderDays();
    showStep(1, false);
    tForm.addEventListener("change", function (e) {
      tErr.textContent = "";
      if (e.target.name === "tday" || e.target.name === "tfloor" || e.target.name === "kind") renderTimes();
    });
    tNext.addEventListener("click", function () {
      if (step === 3 && (!tval("tday") || !tval("ttime"))) { tErr.textContent = !tval("tday") ? "Please pick a day." : "Please pick a time."; return; }
      showStep(step + 1, true);
    });
    tBack.addEventListener("click", function () { showStep(step - 1, true); });
    tForm.addEventListener("submit", function () {
      var f4 = steps[3];
      var bad = f4.querySelector(":invalid");
      if (bad) { tErr.textContent = invalidMsg(tForm); bad.focus(); return; }
      var d = next7[+tval("tday")];
      var floor = tval("tfloor") === "M" ? "men's floor" : "ladies' floor";
      $("#trialWhat").textContent = DAYS[d.wd] + " " + pad(d.date.getDate()) + " " + MONTHS[d.date.getMonth()] + ", " + tval("ttime") + ", " + floor + ".";
      tForm.hidden = true;
      var c = $("#trialConfirm");
      c.hidden = false;
      c.focus();
    });
    $("#trialAgain").addEventListener("click", function () {
      tForm.reset();
      renderTimes();
      tForm.hidden = false;
      $("#trialConfirm").hidden = true;
      showStep(1, true);
    });
  }

  /* ---------- First render ---------- */
  sw.setAttribute("aria-checked", state.ramadan ? "true" : "false");
  hero.classList.toggle("is-ramadan", state.ramadan);
  $("#ttWeekName").textContent = state.ramadan ? "The Ramadan week" : "The regular week";
  render();
  renderTimes();

  /* ---------- Motion ---------- */
  if (!hasGsap) { doc.classList.remove("js-motion"); weekEl.classList.add("is-in"); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    if (typeof window.Lenis === "function") {
      lenis = new Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
    }

    // Hero photo settles in
    gsap.fromTo(".hero-photo img", { scale: 1.08 }, { scale: 1, duration: 1.8, ease: "power2.out" });
    gsap.fromTo(".hero-photo-in", { yPercent: 6, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.1, ease: "power3.out", delay: 0.1 });
    gsap.fromTo(".hero-copy .eyebrow, .hero-lede, .hero-copy .btn-row",
      { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.07, ease: "power3.out", delay: 0.35 });

    // Week intro: numerals rise, cells stagger, capacity bars fill
    var nums = $$(".tt-num", weekEl), cells = $$(".cls", weekEl), bars = $$(".cls-bar i", weekEl);
    var tl = gsap.timeline({ paused: true });
    tl.fromTo(nums, { yPercent: 70, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.06, ease: "power4.out" })
      .fromTo(cells, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.015, ease: "power3.out" }, 0.2)
      .from(bars, { scaleX: 0, duration: 0.9, stagger: 0.01, ease: "power2.out" }, 0.45);
    weekEl.classList.add("is-in");
    introDone = true;
    ScrollTrigger.create({ trigger: weekEl, start: "top 88%", once: true, onEnter: function () { tl.play(); } });

    // Section blocks and cards
    ScrollTrigger.batch(".rv", { start: "top 88%", once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }); } });
    ScrollTrigger.batch(".rv-card", { start: "top 90%", once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }); } });

    // Image reveals: a solid block lifts off, the photo settles
    $$(".img-reveal").forEach(function (box) {
      var shade = box.querySelector(".shade"), img = box.querySelector("img");
      var t = gsap.timeline({ scrollTrigger: { trigger: box, start: "top 85%", once: true } });
      t.to(shade, { scaleY: 0, duration: 1, ease: "power4.inOut" }).fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.4, ease: "power3.out" }, 0);
    });
    gsap.fromTo(".kit-photo img", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: ".kit", start: "top bottom", end: "bottom top", scrub: true } });

    // Headlines: line reveal
    document.fonts.ready.then(function () {
      $$("[data-split]").forEach(function (el) {
        var isHero = !!el.closest(".hero");
        SplitText.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) {
            gsap.set(el, { opacity: 1 });
            return gsap.from(self.lines, {
              yPercent: 110, duration: isHero ? 1.1 : 0.9, stagger: 0.09, ease: "power4.out", delay: isHero ? 0.15 : 0,
              scrollTrigger: isHero ? null : { trigger: el, start: "top 88%", once: true }
            });
          }
        });
      });
      ScrollTrigger.refresh();
    });

    return function () {
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = undefined; }
    };
  });
  mm.add("(prefers-reduced-motion: reduce)", function () { weekEl.classList.add("is-in"); introDone = true; });
})();
