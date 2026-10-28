/* Thelima Polyclinic: concept build by Marketlube (28 Oct 2026). All people, hours and fees are fictional. */
(function () {
  "use strict";
  var d = document;
  var root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} }
  };

  /* Data: one timetable feeds the board, the finder, the doctor cards, the form and every status line */
  var DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var DAYF = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var DAYML = ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var WEEK = [1, 2, 3, 4, 5, 6, 0];
  var ORDER = "ABCDEFGHIJ".split("");
  var BASE_BRING = ["A photo ID", "Earlier prescriptions and reports, from any hospital, in any language", "The medicines you take now, in their strips or bottles"];
  var DEPTS = {
    A: { n: "General Medicine", ml: "ജനറൽ മെഡിസിൻ", fee: 350, bring: ["A photo ID", "Earlier prescriptions and reports, including any from the Gulf", "The medicines you take now, in their strips or bottles", "For a fitness or work medical form: the form and two passport photographs"] },
    B: { n: "Paediatrics", ml: "കുട്ടികളുടെ വിഭാഗം", fee: 500, bring: ["The child's immunisation card", "Earlier prescriptions for the child", "A note of temperature readings and times, if there is a fever", "A change of clothes and a feed for little ones"] },
    C: { n: "Obstetrics and Gynaecology", s: "Obs and Gynae", ml: "പ്രസവ, സ്ത്രീരോഗ വിഭാഗം", fee: 500, bring: ["The antenatal card, if you have one", "Earlier scan and blood test reports", "The date your last period started", "The tablets and supplements you take now"] },
    D: { n: "Orthopaedics", ml: "അസ്ഥിരോഗ വിഭാഗം", fee: 500, bring: ["Earlier X-ray or MRI films with their reports", "The discharge summary, if you had surgery elsewhere", "Loose clothing that lets the doctor see the joint", "The medicines you take now"] },
    E: { n: "ENT", ml: "ഇ.എൻ.ടി.", fee: 500, bring: ["Earlier hearing test reports", "Earlier prescriptions for ear, nose or throat", "The medicines and drops you use now"] },
    F: { n: "Dermatology", ml: "ത്വക്‌രോഗ വിഭാഗം", fee: 500, bring: ["The names of creams, soaps and oils you use", "Photos on your phone of how the skin looked on worse days", "Earlier prescriptions for the skin"] },
    G: { n: "Diabetes and Thyroid", ml: "പ്രമേഹം, തൈറോയ്ഡ്", fee: 500, bring: ["Your glucose meter or a note of recent readings", "Earlier HbA1c and thyroid reports", "The medicines and insulin you use now", "If a fasting test is planned: follow the fasting time the lab gave you"] },
    H: { n: "Cardiology", ml: "ഹൃദ്രോഗ വിഭാഗം", fee: 500, bring: ["Earlier ECGs and echo reports", "The discharge summary from any hospital stay", "The medicines you take now, in their strips"] },
    I: { n: "Dental", ml: "ദന്തരോഗ വിഭാഗം", fee: 400, bring: ["Earlier dental X-rays, if you have them", "A list of medicines, especially blood thinners", "For children: a parent or guardian at the visit"] },
    J: { n: "Physiotherapy", ml: "ഫിസിയോതെറാപ്പി", fee: 400, bring: ["The doctor's referral, if you have one", "Scans and reports for the injury or surgery", "Loose clothing you can move in"] }
  };
  var DOCS = {
    tessa: { n: "Dr Tessa M.", sh: "Dr Tessa M.", d: "A", l: "Malayalam, English, Hindi" },
    ajmal: { n: "Dr Ajmal P.", sh: "Dr Ajmal P.", d: "A", l: "Malayalam, English, Tamil" },
    duty: { n: "Duty doctor", sh: "Duty doctor", d: "A", l: "Malayalam, English", hidden: true },
    arjun: { n: "Dr Arjun P.", sh: "Dr Arjun P.", d: "B", l: "Malayalam, English, Hindi" },
    rehana: { n: "Dr Rehana K.", sh: "Dr Rehana K.", d: "C", l: "Malayalam, English, Hindi" },
    vivek: { n: "Dr Vivek E.", sh: "Dr Vivek E.", d: "D", l: "Malayalam, English, Tamil" },
    liya: { n: "Dr Liya C.", sh: "Dr Liya C.", d: "E", l: "Malayalam, English" },
    fathima: { n: "Dr Fathima N.", sh: "Dr Fathima N.", d: "F", l: "Malayalam, English, Hindi" },
    joel: { n: "Dr Joel K.", sh: "Dr Joel K.", d: "G", l: "Malayalam, English, Tamil" },
    hari: { n: "Dr Hari M.", sh: "Dr Hari M.", d: "H", l: "Malayalam, English, Hindi" },
    anjali: { n: "Dr Anjali V.", sh: "Dr Anjali V.", d: "I", l: "Malayalam, English, Kannada" },
    nimmy: { n: "Nimmy K.", sh: "Nimmy K.", d: "J", l: "Malayalam, English, Hindi", role: "Physiotherapist" }
  };
  var M6 = [1, 2, 3, 4, 5, 6];
  var SESS = [
    ["A", "tessa", M6, 480, 780], ["A", "ajmal", M6, 960, 1200], ["A", "duty", [0], 480, 780],
    ["B", "arjun", M6, 540, 780], ["B", "arjun", [1, 3, 5], 1020, 1140], ["B", "arjun", [0], 540, 720],
    ["C", "rehana", [1, 2, 4, 5], 600, 780], ["C", "rehana", [6], 960, 1140],
    ["D", "vivek", [1, 3, 6], 540, 720], ["D", "vivek", [2, 4], 1020, 1200],
    ["E", "liya", [2, 4, 6], 600, 780],
    ["F", "fathima", [1, 3, 5], 960, 1140],
    ["G", "joel", M6, 480, 660],
    ["H", "hari", [2, 5], 600, 780],
    ["I", "anjali", M6, 540, 780], ["I", "anjali", M6, 900, 1140],
    ["J", "nimmy", M6, 480, 720], ["J", "nimmy", M6, 900, 1140]
  ].map(function (a, i) { return { i: i, d: a[0], doc: a[1], days: a[2], f: a[3], t: a[4] }; });
  var HOURS = {
    op: function (w) { return w === 0 ? [480, 780] : [480, 1200]; },
    lab: function (w) { return w === 0 ? [420, 720] : [420, 1200]; },
    pharmacy: function () { return [450, 1320]; },
    xray: function (w) { return w === 0 ? null : [480, 1200]; }
  };

  /* Time in Kochi */
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var fmt = function (m) {
    if (m === 720) return "12 noon";
    var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 || 12;
    return h12 + (mm ? "." + pad(mm) : "") + (h < 12 ? " am" : " pm");
  };
  var range = function (f, t) { return fmt(f) + " to " + fmt(t); };
  var mlPart = function (m) {
    var h = Math.floor(m / 60), mm = m % 60, h12 = h % 12 || 12;
    var p = h < 12 ? "രാവിലെ" : h < 15 ? "ഉച്ചയ്ക്ക്" : h < 19 ? "വൈകിട്ട്" : "രാത്രി";
    return p + " " + h12 + (mm ? "." + pad(mm) : "");
  };
  var mlRange = function (f, t) { return mlPart(f) + " മുതൽ " + mlPart(t) + " വരെ"; };
  var now;
  function kochiNow() {
    var o = {};
    try {
      new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", hourCycle: "h23" })
        .formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    } catch (e) {
      var x = new Date(Date.now() + 330 * 60000);
      o = { year: x.getUTCFullYear(), month: x.getUTCMonth() + 1, day: x.getUTCDate(), hour: x.getUTCHours(), minute: x.getUTCMinutes() };
    }
    var y = +o.year, mo = +o.month, da = +o.day;
    return { y: y, mo: mo, da: da, dow: new Date(Date.UTC(y, mo - 1, da)).getUTCDay(), min: (+o.hour % 24) * 60 + (+o.minute) };
  }
  function dayAt(off) {
    var x = new Date(Date.UTC(now.y, now.mo - 1, now.da + off));
    return { off: off, dow: x.getUTCDay(), date: x.getUTCDate(), month: MON[x.getUTCMonth()], short: x.getUTCDate() + " " + MON[x.getUTCMonth()].slice(0, 3) };
  }
  function dayWord(off, dow) { return off === 0 ? "today" : off === 1 ? "tomorrow" : DAYF[dow]; }
  function sessOn(dept, dow, doc) {
    return SESS.filter(function (s) { return (!dept || dept === "all" || s.d === dept) && (!doc || s.doc === doc) && s.days.indexOf(dow) > -1; })
      .sort(function (a, b) { return a.f - b.f || ORDER.indexOf(a.d) - ORDER.indexOf(b.d); });
  }
  /* A same-day session takes requests until 45 minutes before it ends; then only walk-in tokens at the desk */
  function state(s, off) {
    if (off > 0) return { k: "open", t: "Taking requests" };
    var m = now.min;
    if (m < s.f) return { k: "open", t: "Taking requests" };
    if (m < s.t - 45) return { k: "open", t: "In now. Requests until " + fmt(s.t - 45) };
    if (m < s.t) return { k: "last", t: "Last tokens at the desk till " + fmt(s.t) };
    return { k: "done", t: "Finished for today" };
  }
  function nextOP(dept, doc) {
    for (var off = 0; off < 8; off++) {
      var day = dayAt(off);
      var list = sessOn(dept, day.dow, doc);
      for (var j = 0; j < list.length; j++) {
        var s = list[j];
        if (off === 0 && s.t <= now.min) continue;
        return { off: off, day: day, s: s, inNow: off === 0 && s.f <= now.min };
      }
    }
    return null;
  }
  function nextText(n) {
    if (!n) return "";
    if (n.inNow) return "In now, till " + fmt(n.s.t);
    return "Next OP: " + dayWord(n.off, n.day.dow) + " " + fmt(n.s.f);
  }
  function svcStatus(key) {
    var h = HOURS[key](now.dow);
    if (h && now.min >= h[0] && now.min < h[1]) return { open: true, t: "Open now till " + fmt(h[1]) };
    if (h && now.min < h[0]) return { open: false, t: "Closed. Opens " + fmt(h[0]) };
    for (var i = 1; i < 8; i++) {
      var w = (now.dow + i) % 7, hh = HOURS[key](w);
      if (hh) return { open: false, t: "Closed. Opens " + (i === 1 ? "tomorrow " : DAYF[w] + " ") + fmt(hh[0]) };
    }
    return { open: false, t: "Closed" };
  }
  function daysText(days) {
    var wk = WEEK.filter(function (w) { return days.indexOf(w) > -1; });
    var str = wk.join(",");
    if (str === "1,2,3,4,5,6") return "Mon to Sat";
    if (str === "1,2,3,4,5") return "Mon to Fri";
    return wk.map(function (w) { return DAY[w]; }).join(", ");
  }

  /* Live status lines */
  function updateLive() {
    now = kochiNow();
    var op = svcStatus("op");
    var pill = $("#status-pill");
    pill.classList.toggle("is-open", op.open);
    $(".pill-text", pill).innerHTML = op.open ? "<b>Open now</b>, OP till " + esc(fmt(HOURS.op(now.dow)[1])) : esc(op.t.replace("Closed.", "OP closed."));
    $$("[data-status]").forEach(function (el) {
      var st = svcStatus(el.getAttribute("data-status"));
      el.textContent = st.t;
      el.classList.toggle("is-open", st.open);
    });
    $$("[data-hours]").forEach(function (el) {
      var h = HOURS[el.getAttribute("data-hours")](now.dow);
      el.textContent = (now.dow === 0 ? "Sun " : "") + (h ? range(h[0], h[1]) : "Closed today");
    });
    $$("[data-next]").forEach(function (el) {
      var n = nextOP(el.getAttribute("data-next"));
      el.textContent = nextText(n);
      el.classList.toggle("is-soon", !!n && (n.inNow || n.off === 0));
    });
    /* CTA line */
    var today = sessOn("all", now.dow);
    var inNow = today.filter(function (s) { return s.f <= now.min && now.min < s.t; });
    var later = today.filter(function (s) { return s.f > now.min; });
    var msg, open = false;
    if (inNow.length) {
      var pick = inNow.filter(function (s) { return s.d === "A"; })[0] || inNow[inNow.length - 1];
      msg = DEPTS[pick.d].n + " is in until " + fmt(pick.t) + ".";
      open = true;
    } else if (later.length) {
      msg = "Next today: " + DEPTS[later[0].d].n + " from " + fmt(later[0].f) + ".";
    } else {
      var tm = sessOn("all", (now.dow + 1) % 7)[0];
      msg = "OP has finished for today. Tomorrow the first OP is " + DEPTS[tm.d].n + " at " + fmt(tm.f) + ".";
    }
    var cta = $("#cta-live");
    cta.textContent = "Today is " + DAYF[now.dow] + ". " + msg;
    cta.classList.toggle("is-open", open);
  }

  /* Doctor cards: hours from the timetable */
  function renderDocHours() {
    $$("[data-hours-doc]").forEach(function (ul) {
      var id = ul.getAttribute("data-hours-doc");
      var rows = SESS.filter(function (s) { return s.doc === id; }).map(function (s) { return "<li>" + daysText(s.days) + ", " + range(s.f, s.t) + "</li>"; });
      ul.innerHTML = rows.join("");
    });
  }

  /* OP finder: department chips, day radios, board, results */
  var sel = { dept: "all", off: 0 };
  var chipsEl = $("#dept-chips"), daysEl = $("#day-radios"), headRow = $("#board-head"), body = $("#board-body");
  var hl = $("#board-hl"), board = $("#board"), resList = $("#res-list");

  function renderChips() {
    var html = '<button type="button" class="chip chip-all" data-dept="all" aria-pressed="true">All departments</button>';
    ORDER.forEach(function (k) {
      html += '<button type="button" class="chip" data-dept="' + k + '" aria-pressed="false"><b aria-hidden="true">' + k + "</b>" + esc(DEPTS[k].s || DEPTS[k].n) + "</button>";
    });
    chipsEl.innerHTML = html;
  }
  function renderDays() {
    var html = "";
    for (var off = 0; off < 7; off++) {
      var dy = dayAt(off);
      html += '<button type="button" class="day" role="radio" data-off="' + off + '" aria-checked="' + (off === sel.off) + '" tabindex="' + (off === sel.off ? 0 : -1) + '" aria-label="' + (off === 0 ? "Today, " : off === 1 ? "Tomorrow, " : "") + DAYF[dy.dow] + " " + dy.date + " " + dy.month + '">' +
        '<span class="d1" aria-hidden="true">' + (off === 0 ? "Today" : "") + "</span>" +
        '<span class="d2" aria-hidden="true">' + DAY[dy.dow] + "</span>" +
        '<span class="d3" aria-hidden="true">' + dy.date + "</span>" +
        '<span class="d4" lang="ml" aria-hidden="true">' + DAYML[dy.dow] + "</span></button>";
    }
    daysEl.innerHTML = html;
  }
  function renderBoard() {
    var cols = '<colgroup><col class="c-dept">' + WEEK.map(function () { return "<col>"; }).join("") + "</colgroup>";
    var t = $("#board-t");
    var old = $("colgroup", t); if (old) old.remove();
    t.insertAdjacentHTML("afterbegin", cols);
    var cap = $("caption", t); if (cap) t.insertBefore(cap, t.firstChild);
    var h = '<th scope="col" class="b-dept">Department</th>';
    WEEK.forEach(function (w) {
      h += '<th scope="col" data-w="' + w + '"><abbr title="' + DAYF[w] + '" style="text-decoration:none">' + DAY[w] + '</abbr><span class="h-ml" lang="ml">' + DAYML[w] + "</span></th>";
    });
    headRow.innerHTML = h;
    var b = "";
    ORDER.forEach(function (k) {
      b += '<tr data-dept="' + k + '"><th scope="row"><span class="r-row"><span class="r-l" aria-hidden="true">' + k + "</span><span>" + esc(DEPTS[k].n) + '<span class="r-ml" lang="ml">' + DEPTS[k].ml + "</span></span></span></th>";
      WEEK.forEach(function (w) {
        var list = sessOn(k, w);
        b += '<td data-w="' + w + '">' + (list.length ? list.map(function (s) {
          return '<span class="b-s">' + range(s.f, s.t) + "<small>" + esc(DOCS[s.doc].sh) + "</small></span>";
        }).join("") : '<span class="b-none">No OP</span>') + "</td>";
      });
      b += "</tr>";
    });
    body.innerHTML = b;
  }
  function placeHL() {
    if (!board || !board.offsetParent) return;
    var w = dayAt(sel.off).dow;
    var th = $('th[data-w="' + w + '"]', headRow);
    if (!th) return;
    var thead = $("thead", board);
    hl.style.top = thead.offsetHeight + "px";
    hl.style.height = body.offsetHeight + "px";
    hl.style.width = th.offsetWidth + "px";
    hl.style.transform = "translateX(" + th.offsetLeft + "px)";
  }
  function syncBoard() {
    var w = dayAt(sel.off).dow;
    $$("[data-w]", board).forEach(function (c) { c.classList.toggle("is-sel", +c.getAttribute("data-w") === w); });
    $$("tr[data-dept]", body).forEach(function (tr) { tr.classList.toggle("is-dim", sel.dept !== "all" && tr.getAttribute("data-dept") !== sel.dept); });
    placeHL();
  }
  var lastList = "", half = null, halfEl = $("#half");
  halfEl.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) { half = b.getAttribute("data-h"); renderResults(true); } });
  function renderResults(animate) {
    var h, dy = dayAt(sel.off);
    var list = sessOn(sel.dept, dy.dow);
    var title = (sel.off === 0 ? "Today, " : sel.off === 1 ? "Tomorrow, " : "") + DAYF[dy.dow] + " " + dy.date + " " + dy.month;
    if ($("#res-title").textContent !== title) $("#res-title").textContent = title;
    var who = sel.dept === "all" ? "All departments" : DEPTS[sel.dept].n;
    var meta = esc(who) + " · " + list.length + (list.length === 1 ? " session" : " sessions") + ' · <span lang="ml">' + DAYML[dy.dow] + "</span> · Kochi time";
    var mEl = $("#res-meta");
    if (mEl.getAttribute("data-m") !== meta) { mEl.innerHTML = meta; mEl.setAttribute("data-m", meta); }
    halfEl.hidden = sel.dept !== "all" || !list.length;
    if (!list.length) {
      var n = nextOP(sel.dept);
      var nOff = n ? n.off : -1;
      h = '<li class="res-empty"><p>No ' + esc(DEPTS[sel.dept].n) + " OP on " + DAYF[dy.dow] + ".</p>" +
        (n ? "<p>" + esc(nextText(n)) + ".</p>" : "") +
        (n && nOff >= 0 && nOff < 7 && nOff !== sel.off ? '<button type="button" class="btn btn-line" data-go="' + nOff + '">Show ' + (nOff === 0 ? "today" : nOff === 1 ? "tomorrow" : DAYF[n.day.dow]) + "</button>" : "") + "</li>";
    } else if (sel.dept === "all") {
      var mo = list.filter(function (s) { return s.f < 780; }), ev = list.filter(function (s) { return s.f >= 780; });
      var hv = half || (sel.off === 0 && now.min >= 780 ? "e" : "m");
      if (!(hv === "m" ? mo : ev).length) hv = hv === "m" ? "e" : "m";
      $$("button", halfEl).forEach(function (b) {
        var k = b.getAttribute("data-h"), c = (k === "m" ? mo : ev).length;
        b.setAttribute("aria-pressed", String(k === hv)); b.disabled = !c; $("b", b).textContent = c;
      });
      h = (hv === "m" ? mo : ev).map(function (s) {
        var st = state(s, sel.off), dep = DEPTS[s.d], doc = DOCS[s.doc];
        var cls = st.k === "last" ? " is-last" : st.k === "done" ? " is-done" : "";
        return '<li class="res res-c' + (st.k === "done" ? " is-done" : "") + '"><span class="res-l" aria-hidden="true">' + s.d + "</span><div>" +
          '<p class="res-t">' + range(s.f, s.t) + "</p>" +
          '<p class="res-n">' + esc(dep.n) + "<span>" + esc(doc.n) + "</span></p>" +
          '<p class="res-lang">Speaks ' + esc(doc.l) + '</p><p class="res-st' + cls + '">' + esc(st.t) + "</p></div>" +
          (st.k === "done" ? "" : '<button type="button" class="res-go" data-pick="' + s.i + '" aria-label="Request ' + esc(dep.n) + ", " + esc(doc.n) + ", " + range(s.f, s.t) + '">Request</button>') +
          "</li>";
      }).join("");
    } else {
      h = list.map(function (s) {
        var st = state(s, sel.off), dep = DEPTS[s.d], doc = DOCS[s.doc];
        return '<li class="res' + (st.k === "done" ? " is-done" : "") + '"><span class="res-l" aria-hidden="true">' + s.d + "</span><div>" +
          '<p class="res-dept">' + esc(dep.n) + '<span lang="ml">' + dep.ml + "</span></p>" +
          '<p class="res-doc">' + esc(doc.n) + (doc.role ? ", " + doc.role.toLowerCase() : "") + "</p>" +
          '<p class="res-time bi"><span class="en">' + range(s.f, s.t) + '</span><span class="ml" lang="ml">' + mlRange(s.f, s.t) + "</span></p>" +
          '<p class="res-lang">Speaks ' + esc(doc.l) + ". Consultation ₹" + dep.fee + ".</p>" +
          '<p class="res-st' + (st.k === "last" ? " is-last" : st.k === "done" ? " is-done" : "") + '">' + esc(st.t) + "</p>" +
          (st.k === "done" ? "" : '<button type="button" class="btn btn-solid res-btn" data-pick="' + s.i + '">Request this session</button>') +
          "</div></li>";
      }).join("");
    }
    if (h === lastList && !animate) return;
    lastList = h; resList.innerHTML = h;
    if (animate && window.__thMotion && window.gsap) window.gsap.from($$("li", resList), { y: 14, opacity: 0, duration: .45, ease: "power2.out", stagger: .03, clearProps: "transform,opacity" });
  }
  function setDept(k) {
    sel.dept = k;
    $$(".chip", chipsEl).forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-dept") === k)); });
    syncBoard(); renderResults(true); refresh();
  }
  function setOff(off, focus) {
    sel.off = off;
    $$(".day", daysEl).forEach(function (b) {
      var on = +b.getAttribute("data-off") === off;
      b.setAttribute("aria-checked", String(on));
      b.tabIndex = on ? 0 : -1;
      if (on && focus) b.focus();
    });
    syncBoard(); renderResults(true); refresh();
  }
  function refresh() { if (window.ScrollTrigger) window.ScrollTrigger.refresh(); }

  chipsEl.addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (c) setDept(c.getAttribute("data-dept")); });
  daysEl.addEventListener("click", function (e) { var b = e.target.closest(".day"); if (b) setOff(+b.getAttribute("data-off"), false); });
  daysEl.addEventListener("keydown", function (e) {
    var k = e.key, o = sel.off;
    if (k === "ArrowRight" || k === "ArrowDown") o = (o + 1) % 7;
    else if (k === "ArrowLeft" || k === "ArrowUp") o = (o + 6) % 7;
    else if (k === "Home") o = 0;
    else if (k === "End") o = 6;
    else return;
    e.preventDefault(); setOff(o, true);
  });
  resList.addEventListener("click", function (e) {
    var g = e.target.closest("[data-go]");
    if (g) { setOff(+g.getAttribute("data-go"), false); return; }
    var p = e.target.closest("[data-pick]");
    if (!p) return;
    var s = SESS[+p.getAttribute("data-pick")];
    prefill(s.d, s.doc === "duty" ? "" : s.doc, sel.off, s.f < 780 ? "Morning" : "Evening");
  });
  window.addEventListener("resize", placeHL);

  /* Appointment request form */
  var form = $("#req-form");
  var fDept = $("#f-dept"), fDoc = $("#f-doc"), fDay = $("#f-day");
  fDept.insertAdjacentHTML("beforeend", ORDER.map(function (k) { return '<option value="' + k + '">' + k + ". " + esc(DEPTS[k].n) + "</option>"; }).join(""));
  function sessionsFor(dept, doc, off) {
    var dy = dayAt(off);
    return sessOn(dept, dy.dow, doc).filter(function (s) { return off > 0 || s.t - 45 > now.min; });
  }
  function fillDocs() {
    var k = fDept.value, keep = fDoc.value;
    var ids = [];
    SESS.forEach(function (s) { if (s.d === k && !DOCS[s.doc].hidden && ids.indexOf(s.doc) < 0) ids.push(s.doc); });
    fDoc.innerHTML = '<option value="">' + (k ? "Any doctor in this department" : "Choose a department first") + "</option>" + ids.map(function (id) { return '<option value="' + id + '">' + esc(DOCS[id].n) + "</option>"; }).join("");
    if (ids.indexOf(keep) > -1) fDoc.value = keep;
  }
  function fillDays() {
    var k = fDept.value, keep = fDay.value;
    if (!k) { fDay.innerHTML = '<option value="">Choose a department first</option>'; return; }
    var html = '<option value="">Choose a day</option>';
    for (var off = 0; off < 7; off++) {
      var dy = dayAt(off), ok = sessionsFor(k, fDoc.value, off).length > 0;
      html += '<option value="' + off + '"' + (ok ? "" : " disabled") + ">" + (off === 0 ? "Today, " : off === 1 ? "Tomorrow, " : "") + DAY[dy.dow] + " " + dy.short + (ok ? "" : " (no OP)") + "</option>";
    }
    fDay.innerHTML = html;
    var opt = keep !== "" ? fDay.querySelector('option[value="' + keep + '"]') : null;
    if (opt && !opt.disabled) fDay.value = keep;
  }
  function fillSession() {
    var k = fDept.value, off = fDay.value;
    var radios = $$('input[name="session"]', form);
    if (!k || off === "") { radios.forEach(function (r) { r.disabled = false; }); return; }
    var list = sessionsFor(k, fDoc.value, +off);
    var has = { Morning: list.some(function (s) { return s.f < 780; }), Evening: list.some(function (s) { return s.f >= 780; }) };
    radios.forEach(function (r) { r.disabled = !has[r.value]; });
    var cur = radios.filter(function (r) { return r.checked; })[0];
    if (!cur || cur.disabled) { var first = radios.filter(function (r) { return !r.disabled; })[0]; if (first) first.checked = true; }
  }
  function chosen() {
    var k = fDept.value, off = fDay.value, doc = fDoc.value;
    var sess = (form.querySelector('input[name="session"]:checked') || {}).value || "";
    if (!k) return null;
    var out = { k: k, doc: doc, off: off === "" ? null : +off, sess: sess, s: null };
    if (out.off !== null) {
      var list = sessionsFor(k, doc, out.off).filter(function (s) { return sess === "Morning" ? s.f < 780 : s.f >= 780; });
      out.s = list[0] || null;
    }
    return out;
  }
  function slotLine(c) {
    var dep = DEPTS[c.k];
    var who = c.doc ? " with " + DOCS[c.doc].n : c.s ? " with " + DOCS[c.s.doc].n : "";
    if (c.s && DOCS[c.s.doc].hidden && !c.doc) who = " with the duty doctor";
    if (c.off === null) return dep.n + who + (/\.$/.test(who) ? "" : ".") + " Day not chosen yet.";
    var dy = dayAt(c.off);
    return dep.n + who + ", " + (c.off === 0 ? "today, " : c.off === 1 ? "tomorrow, " : "") + DAYF[dy.dow] + " " + dy.date + " " + dy.month + (c.s ? ", " + c.sess.toLowerCase() + " (" + range(c.s.f, c.s.t) + ")" : "");
  }
  function syncSlot() {
    var c = chosen();
    var card = $("#slot-card");
    var bring = c ? DEPTS[c.k].bring : BASE_BRING;
    $("#slot-bring").innerHTML = bring.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("");
    if (!c) {
      $("#slot-main").textContent = "No slot chosen yet.";
      $("#slot-sub").textContent = "Pick one on the OP board above, or fill in the form. The desk confirms the exact time.";
      card.classList.remove("is-set");
    } else {
      $("#slot-main").textContent = slotLine(c) + ".";
      $("#slot-sub").textContent = "Consultation ₹" + DEPTS[c.k].fee + ". The desk confirms the exact time by phone or WhatsApp.";
      card.classList.add("is-set");
    }
    var name = $("#f-name").value.trim();
    var text = "Hello Thelima. I would like to request an appointment" + (c ? ": " + slotLine(c) + "." : ".") + (name ? " Patient's name: " + name + "." : "");
    $("#slot-wa").setAttribute("href", "https://wa.me/910000000000?text=" + encodeURIComponent(text));
  }
  fDept.addEventListener("change", function () { fillDocs(); fillDays(); fillSession(); syncSlot(); clearErr(fDept); });
  fDoc.addEventListener("change", function () { fillDays(); fillSession(); syncSlot(); });
  fDay.addEventListener("change", function () { fillSession(); syncSlot(); clearErr(fDay); });
  form.addEventListener("change", function (e) {
    if (e.target.name === "session") syncSlot();
    if (e.target.name === "other") $("#other-wrap").hidden = e.target.value !== "Yes" ;
    if (e.target.name === "consent") clearErr(e.target);
  });
  $("#f-name").addEventListener("input", function () { clearErr(this); syncSlot(); });
  $("#f-mobile").addEventListener("input", function () { clearErr(this); });

  function prefill(dept, doc, off, sess) {
    fDept.value = dept; fillDocs();
    fDoc.value = doc || ""; fillDays();
    if (off !== undefined && off !== null) {
      var opt = fDay.querySelector('option[value="' + off + '"]');
      if (opt && !opt.disabled) fDay.value = String(off);
    }
    fillSession();
    if (sess) { var r = form.querySelector('input[name="session"][value="' + sess + '"]'); if (r && !r.disabled) r.checked = true; }
    syncSlot(); clearErr(fDept); clearErr(fDay);
    $("#req-done").hidden = true;
    goTo($("#request"), function () { $("#f-name").focus({ preventScroll: true }); });
    if (window.__thMotion && window.gsap) window.gsap.fromTo("#slot-card", { scale: .97, opacity: .6 }, { scale: 1, opacity: 1, duration: .6, ease: "power3.out", delay: .5, clearProps: "transform,opacity" });
  }
  $$("[data-req-dept]").forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); prefill(a.getAttribute("data-req-dept")); }); });
  $$("[data-req-doc]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var id = a.getAttribute("data-req-doc"), n = nextOP(DOCS[id].d, id);
      prefill(DOCS[id].d, id, n && n.off < 7 ? n.off : null, n ? (n.s.f < 780 ? "Morning" : "Evening") : null);
    });
  });

  function setErr(el, id, msg) { el.setAttribute("aria-invalid", "true"); $("#" + id).textContent = msg; }
  function clearErr(el) { el.removeAttribute("aria-invalid"); var ids = (el.getAttribute("aria-describedby") || "").split(" "); ids.forEach(function (i) { var x = d.getElementById(i); if (x && x.classList.contains("err")) x.textContent = ""; }); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = [];
    var name = $("#f-name"), mob = $("#f-mobile"), rel = $("#f-rel"), con = $("#f-consent");
    [name, mob, fDept, fDay, rel, con].forEach(clearErr);
    if (!name.value.trim()) { setErr(name, "e-name", "Please enter the patient's name."); bad.push(name); }
    var digits = mob.value.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    if (!/^[6-9]\d{9}$/.test(digits)) { setErr(mob, "e-mobile", "Please enter a 10-digit Indian mobile number."); bad.push(mob); }
    if (!fDept.value) { setErr(fDept, "e-dept", "Please choose a department."); bad.push(fDept); }
    if (fDay.value === "") { setErr(fDay, "e-day", fDept.value ? "Please choose a day with OP for this department." : "Choose a department, then a day."); bad.push(fDay); }
    if (form.other.value === "Yes" && !rel.value.trim()) { setErr(rel, "e-rel", "Please add your name and how you are related to the patient."); bad.push(rel); }
    if (!con.checked) { setErr(con, "e-consent", "Please tick the box so we may use these details for this appointment."); bad.push(con); }
    if (bad.length) { bad[0].focus(); return; }
    var c = chosen();
    $("#done-sum").textContent = slotLine(c) + ". Reach " + name.value.trim() + " by " + form.reach.value.toLowerCase() + ".";
    var done = $("#req-done");
    done.hidden = false;
    done.focus({ preventScroll: true });
    goTo(done, null, -160);
  });

  /* First-visit checklist */
  var checks = $$("#checklist input");
  var saved = {};
  try { saved = JSON.parse(store.get("thelima-checklist") || "{}") || {}; } catch (e) { saved = {}; }
  function progress() {
    var n = checks.filter(function (c) { return c.checked; }).length;
    $("#prog-t").textContent = n + " of " + checks.length + " ready";
    $("#prog-fill").style.transform = "scaleX(" + (n / checks.length) + ")";
  }
  checks.forEach(function (c) {
    c.checked = !!saved[c.getAttribute("data-k")];
    c.addEventListener("change", function () {
      saved[c.getAttribute("data-k")] = c.checked;
      store.set("thelima-checklist", JSON.stringify(saved));
      progress();
    });
  });
  progress();

  /* Language order */
  var langBtns = $$(".lang button");
  function setLang(l) {
    root.classList.toggle("ml-first", l === "ml");
    langBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === l)); });
    store.set("thelima-lang", l);
  }
  langBtns.forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });
  setLang(root.classList.contains("ml-first") ? "ml" : "en");

  /* Privacy note: the full list on phones */
  var pm = $(".priv-more");
  pm.addEventListener("click", function () {
    var open = pm.getAttribute("aria-expanded") !== "true";
    pm.setAttribute("aria-expanded", String(open));
    $("#priv-list").classList.toggle("is-open", open);
    pm.textContent = open ? "Show less" : "Read the full note";
    refresh();
  });

  /* Department index */
  $$(".dep-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      d.getElementById(b.getAttribute("aria-controls")).hidden = !open;
      refresh();
    });
  });

  /* Header, menu, in-page links */
  var head = $(".site-head");
  var onScroll = function () { head.classList.toggle("is-solid", head.getBoundingClientRect().top <= (parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34) + 1 && window.scrollY > 30); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = $(".menu-btn"), menu = $("#menu"), menuLabel = $(".menu-label");
  function menuOpen() { return menuBtn.getAttribute("aria-expanded") === "true"; }
  function setMenu(open, restore) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuLabel.textContent = open ? "Close" : "Menu";
    if (open) menu.style.top = Math.round(head.getBoundingClientRect().bottom) + "px";
    menu.hidden = !open;
    root.classList.toggle("menu-open", open);
    d.body.style.overflow = open ? "hidden" : "";
    if (window.lenis) { if (open) window.lenis.stop(); else window.lenis.start(); }
    if (open) { var f = $("a", menu); if (f) f.focus(); }
    else if (restore) menuBtn.focus();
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
  window.addEventListener("resize", function () { if (menuOpen() && window.innerWidth >= 1200) setMenu(false, false); });

  function headOffset() { return (parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34) + head.offsetHeight + 12; }
  function goTo(target, done, extra) {
    var off = -(headOffset()) + (extra || 0);
    if (window.lenis) {
      window.lenis.scrollTo(target, { offset: off, duration: 1.2, onComplete: done || undefined });
    } else {
      var y = target.getBoundingClientRect().top + window.scrollY + off;
      window.scrollTo({ top: y, behavior: "auto" });
      if (done) done();
    }
  }
  d.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || e.defaultPrevented) return;
    var id = a.getAttribute("href");
    if (a.hasAttribute("data-today")) setOff(0, false);
    if (menuOpen()) setMenu(false, false);
    var target = id.length > 1 ? d.getElementById(id.slice(1)) : null;
    if (id === "#top") target = d.body;
    if (!target) return;
    e.preventDefault();
    if (id === "#top") { if (window.lenis) window.lenis.scrollTo(0, { duration: 1.2 }); else window.scrollTo(0, 0); }
    else goTo(target);
    if (history.replaceState) history.replaceState(null, "", id);
    if (id === "#main" || id === "#top") return;
    var h = target.querySelector("h2, h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  });

  /* First render, and a refresh every minute */
  now = kochiNow();
  renderChips(); renderDays(); renderBoard(); renderDocHours();
  syncBoard(); renderResults(false); updateLive(); fillDocs(); fillDays(); syncSlot();
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(placeHL);
  window.addEventListener("load", placeHL);
  setInterval(function () {
    var before = now.dow;
    updateLive();
    if (now.dow !== before) { renderDays(); renderBoard(); syncBoard(); fillDays(); }
    renderResults(false);
  }, 60000);

  /* Motion */
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  if (!hasGsap) { root.classList.remove("motion"); return; }
  var gsap = window.gsap, ST = window.ScrollTrigger;
  if (window.SplitText) gsap.registerPlugin(ST, window.SplitText); else gsap.registerPlugin(ST);

  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    window.__thMotion = true;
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

    /* Hero: lines rise out of masks, the rest follows, the picture settles */
    var h1 = $(".hero-title");
    gsap.from(".hero-img", { scale: 1.08, duration: 2.4, ease: "power3.out" });
    gsap.to(".today-cell", { y: 0, opacity: 1, duration: .9, ease: "power3.out", stagger: .08, delay: .5 });
    var fontsReady = Promise.race([d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve(), new Promise(function (r) { setTimeout(r, 1400); })]);
    fontsReady.then(function () {
      if (!window.SplitText) { gsap.set(h1, { visibility: "visible" }); return; }
      window.SplitText.create(h1, {
        type: "lines,words", mask: "lines", autoSplit: true,
        onSplit: function (self) {
          gsap.set(h1, { visibility: "visible" });
          return gsap.from(self.lines, { yPercent: 110, duration: 1.15, ease: "expo.out", stagger: .1, delay: .05 });
        }
      });
      gsap.to([".hero .kicker", ".hero-ml", ".hero-lead", ".hero-btns"], { y: 0, opacity: 1, duration: .9, ease: "power3.out", stagger: .08, delay: .25 });
    });

    /* Fade-up reveals, once */
    ST.batch("[data-rv]", { start: "top 95%", once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .9, ease: "power3.out", stagger: .07, overwrite: true }); } });
    /* Department cards rise like cards pinned to a board, the letter last */
    ST.batch(".dep", {
      start: "top 92%", once: true,
      onEnter: function (b) {
        gsap.to(b, { opacity: 1, y: 0, duration: .8, ease: "power3.out", stagger: .06, overwrite: true });
        gsap.to(b.map(function (x) { return $(".dep-letter", x); }), { y: 0, scale: 1, duration: .9, ease: "back.out(1.6)", stagger: .06, delay: .12 });
      }
    });
    ST.batch(".doc, .tile, .svc", { start: "top 92%", once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .8, ease: "power3.out", stagger: .06, overwrite: true }); } });
    /* Timetable rows fade up once */
    ST.create({
      trigger: "#board", start: "top 85%", once: true,
      onEnter: function () { gsap.from($$("#board-body tr:not(.is-dim)"), { y: 16, opacity: 0, duration: .6, ease: "power2.out", stagger: .04, clearProps: "transform,opacity", onComplete: placeHL }); }
    });
    /* Photographs: a lime-wash curtain lifts and the picture settles */
    $$("[data-clip]").forEach(function (el) {
      var img = $("img", el);
      ST.create({ trigger: el, start: "top 86%", once: true, onEnter: function () { el.classList.add("is-in"); if (img) gsap.to(img, { scale: 1, duration: 1.8, ease: "expo.out" }); } });
    });

    /* Safety net: anything still waiting is shown once the footer comes into view */
    ST.create({ trigger: ".foot", start: "top bottom", once: true, onEnter: function () {
      gsap.to($$("[data-rv], .dep, .doc, .tile, .svc").filter(function (x) { return +getComputedStyle(x).opacity < 1; }), { opacity: 1, y: 0, duration: .6, overwrite: true });
      $$("[data-clip]").forEach(function (el) { el.classList.add("is-in"); var i = $("img", el); if (i) gsap.to(i, { scale: 1, duration: 1 }); });
    } });
    var onLoad = function () { ST.refresh(); placeHL(); };
    window.addEventListener("load", onLoad);
    return function () {
      window.removeEventListener("load", onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) { lenis.destroy(); window.lenis = null; }
      window.__thMotion = false;
      root.classList.remove("motion");
      $$("[data-clip]").forEach(function (el) { el.classList.remove("is-in"); });
    };
  });
  mm.add("(prefers-reduced-motion: reduce)", function () { root.classList.remove("motion"); });
})();
