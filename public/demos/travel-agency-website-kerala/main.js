/* Marhala Travels: concept build by Marketlube (28 Oct 2026). */
(function () {
  "use strict";
  var d = document;
  var root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var gsap = window.gsap;
  var hasGsap = typeof gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var hasFlip = hasGsap && typeof window.Flip !== "undefined";
  var motionOK = false;
  var inr = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var refresh = function () { if (hasGsap) window.ScrollTrigger.refresh(); };

  /* ---------- Data (fictional sample packages) ---------- */
  var BANDS = { A: "up to 400 m", B: "400 to 900 m", C: "900 m to 1.5 km" };
  var CHILD = 62000;
  var ORDER = ["MR-N18", "MR-D20", "MR-J13", "MR-J27", "MR-F10", "MR-F26"];
  var P = {
    "MR-N18": { apt: "CCJ", city: "Calicut", date: "Wed 18 Nov 2026", days: 15, mk: 7, md: 7, band: ["B", "A"], tag: "", price: { quad: 86500, triple: 92000, double: 104000 } },
    "MR-D20": { apt: "COK", city: "Kochi", date: "Sun 20 Dec 2026", days: 12, mk: 6, md: 5, band: ["A", "A"], tag: "", price: { quad: 94000, triple: 99500, double: 112000 } },
    "MR-J13": { apt: "CNN", city: "Kannur", date: "Wed 13 Jan 2027", days: 21, mk: 12, md: 8, band: ["C", "B"], tag: "Long stay", price: { quad: 78000, triple: 82500, double: 92000 } },
    "MR-J27": { apt: "CCJ", city: "Calicut", date: "Wed 27 Jan 2027", days: 15, mk: 7, md: 7, band: ["A", "A"], tag: "Elders' pace", elders: true, price: { quad: 98500, triple: 104000, double: 117000 } },
    "MR-F10": { apt: "COK", city: "Kochi", date: "Wed 10 Feb 2027", days: 15, mk: 8, md: 6, band: ["B", "A"], tag: "Women's group", women: true, price: { quad: 91000, triple: 96500, double: 108500 } },
    "MR-F26": { apt: "CCJ", city: "Calicut", date: "Fri 26 Feb 2027", days: 15, mk: 10, md: 4, band: ["B", "B"], tag: "Last ten nights of Ramadan", ramadan: true, price: { quad: 138000, triple: 146000, double: 164000 } }
  };
  var ROOM_TEXT = {
    quad: "In a quad room, four people share one room with four single beds. This is how most families and friends travel.",
    triple: "In a triple room, three people share. Good for a couple with an adult son or daughter.",
    double: "In a double room, two people share one room. Couples and elders who need rest choose this."
  };

  function plan(code) {
    var p = P[code], mk = p.mk, md = p.md, out = [];
    var range = function (a, b) { return a === b ? "Day " + a : "Days " + a + " to " + b; };
    out.push([1, "Day 1, " + p.city + " to Makkah", "Meet at the airport 4 hours before the flight. The group leader checks every passport and vaccination card. Land in Jeddah, coach to the hotel in Makkah, rest. Umrah together after rest, at the pace of the slowest walker."]);
    out.push([2, "Day 2, Rest and settle", "A short walk with the group leader from the hotel to the Haram and back, so everyone knows the way and the meeting point."]);
    var mkText = p.ramadan
      ? "The last ten nights of Ramadan in Makkah. Iftar and suhoor at the hotel. Makkah ziyarat by coach on Day 5 (half day)."
      : "Prayers in your own time. The group leader is in the hotel lobby after Fajr and Isha every day. Makkah ziyarat by coach on Day 5 (half day).";
    if (p.elders) mkText += " An electric cart is booked for tawaf and sa'i.";
    out.push([3, range(3, mk) + ", Makkah", mkText]);
    out.push([mk + 1, "Day " + (mk + 1) + ", Makkah to Madinah", "Coach after breakfast, about 5 to 6 hours with a meal stop. The high-speed train is available as an add-on."]);
    if (md >= 3) out.push([mk + 2, range(mk + 2, mk + md - 1) + ", Madinah", "Rawdah permits booked for you through Nusuk where slots are open. Madinah ziyarat by coach on Day " + Math.min(mk + 3, mk + md - 1) + " (half day): Quba and Uhud."]);
    out.push([mk + md, "Day " + (mk + md) + ", Free day", "Shopping, rest, packing."]);
    out.push([mk + md + 1, "Day " + (mk + md + 1) + ", Madinah to " + p.city, "Coach to Madinah airport, flight home. Families are told the landing time the evening before."]);
    return out;
  }

  /* ---------- State ---------- */
  var S = { room: "quad", adults: 2, children: 1, month: "all", apt: "all", cmp: ["MR-N18", "MR-J27", "MR-F10"], open: {} };

  /* ---------- Header ---------- */
  var head = $(".site-head");
  var hero = $(".hero");
  var lastY = window.scrollY;
  function onScroll() {
    var y = window.scrollY;
    var heroEnd = hero ? hero.offsetTop + hero.offsetHeight - head.offsetHeight - 40 : 400;
    head.classList.toggle("is-solid", y > heroEnd);
    if (motionOK && !root.classList.contains("menu-open")) {
      var dy = y - lastY;
      if (y > 480 && dy > 6) head.classList.add("is-hidden");
      else if (dy < -6 || y < 200) head.classList.remove("is-hidden");
    } else head.classList.remove("is-hidden");
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  head.addEventListener("focusin", function () { head.classList.remove("is-hidden"); });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuBtn = $(".menu-btn");
  var menu = $("#menu");
  var menuLabel = $(".menu-label");
  function menuOpen() { return menuBtn.getAttribute("aria-expanded") === "true"; }
  function setMenu(open, restoreFocus) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuLabel.textContent = open ? "Close" : "Menu";
    menu.hidden = !open;
    root.classList.toggle("menu-open", open);
    head.classList.remove("is-hidden");
    root.style.overflow = open ? "hidden" : "";
    if (window.lenis) { if (open) window.lenis.stop(); else window.lenis.start(); }
    if (open) { var first = $("a", menu); if (first) first.focus(); }
    else if (restoreFocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { setMenu(!menuOpen(), true); });
  d.addEventListener("keydown", function (e) {
    if (!menuOpen()) return;
    if (e.key === "Escape") { e.preventDefault(); setMenu(false, true); return; }
    if (e.key === "Tab") {
      var f = [menuBtn].concat($$("a", menu));
      var i = f.indexOf(d.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener("resize", function () { if (menuOpen() && window.innerWidth >= 1280) setMenu(false, false); });

  /* ---------- Tabs ---------- */
  var tabs = $$(".tab");
  var tabsEl = $(".tabs");
  function setTab(name, focus) {
    tabs.forEach(function (t) {
      var on = t.id === "tab-" + name;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) t.focus();
    });
    if (name === "holidays") {
      var hols = $$(".hol");
      if (motionOK && !hols[0].dataset.shown) {
        gsap.fromTo(hols, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, stagger: .1, ease: "power3.out" });
      }
      hols.forEach(function (h) { h.dataset.shown = "1"; });
      setTimeout(function () { $$(".panel-holidays [data-clip]").forEach(function (c) { c.classList.add("is-in"); }); }, 60);
    }
    refresh();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { setTab(t.id.replace("tab-", ""), false); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = tabs.length - 1;
      if (n === null) return;
      e.preventDefault();
      setTab(tabs[n].id.replace("tab-", ""), true);
    });
  });
  setTab("umrah", false);

  /* ---------- In-page links ---------- */
  function scrollToEl(el, hash) {
    if (window.lenis) {
      var off = -((parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34) + head.offsetHeight + 12);
      window.lenis.scrollTo(hash === "#top" ? 0 : el, { offset: off, duration: 1.2 });
    } else if (hash === "#top") window.scrollTo(0, 0);
    else el.scrollIntoView();
  }
  d.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var hash = a.getAttribute("href");
    if (menuOpen()) setMenu(false, false);
    var target;
    if (a.hasAttribute("data-open-tab")) { setTab(a.getAttribute("data-open-tab"), false); target = tabsEl; }
    else target = hash.length > 1 ? d.getElementById(hash.slice(1)) : null;
    if (hash === "#top") target = d.body;
    if (!target) return;
    e.preventDefault();
    scrollToEl(target, hash);
    if (history.replaceState) history.replaceState(null, "", hash);
    if (hash === "#main" || hash === "#top") return;
    var ft = a.hasAttribute("data-open-tab") ? $("#tab-holidays") : target.querySelector("h2, h1");
    if (ft) { if (!ft.matches("button")) ft.setAttribute("tabindex", "-1"); ft.focus({ preventScroll: true }); }
  });
  if (location.hash === "#holidays") { setTab("holidays", false); setTimeout(function () { tabsEl.scrollIntoView(); }, 50); }

  /* ---------- Room sharing (synced across the comparer and the fare chart) ---------- */
  var fare = $("#fare");
  function setRoom(v) {
    S.room = v;
    $$("[data-room-group] input").forEach(function (i) { i.checked = i.value === v; });
    fare.setAttribute("data-sel", v);
    $("#fare-explain").textContent = ROOM_TEXT[v];
    $$(".dep").forEach(function (li) {
      $("[data-price]", li).textContent = inr(P[li.dataset.code].price[v]);
      $("[data-room-word]", li).textContent = v;
    });
    renderCompare(false);
  }
  $$("[data-room-group] input").forEach(function (i) {
    i.addEventListener("change", function () { if (i.checked) setRoom(i.value); });
  });

  /* ---------- Travellers ---------- */
  $$(".stepper").forEach(function (st) {
    var key = st.dataset.step, min = +st.dataset.min, max = +st.dataset.max;
    var out = $("output", st);
    var btns = $$(".st-btn", st);
    function sync() {
      out.textContent = S[key];
      btns[0].disabled = S[key] <= min;
      btns[1].disabled = S[key] >= max;
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        S[key] = Math.max(min, Math.min(max, S[key] + (+b.dataset.d)));
        sync();
        renderCompare(false);
      });
    });
    sync();
  });

  /* ---------- Departure cards (boarding passes) ---------- */
  var MON = { "Nov": "nov", "Dec": "dec", "Jan": "jan", "Feb": "feb", "Mar": "mar" };
  $("#dep-list").innerHTML = ORDER.map(function (c) {
    var p = P[c], f = function (k, v) { return "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>"; };
    return '<li class="dep" data-code="' + c + '" data-month="' + MON[p.date.split(" ")[2]] + '" data-apt="' + p.apt + '"><div class="pass-wrap"><div class="pass"><div class="pass-body">' +
      '<p class="pass-top"><span class="pass-code">' + c + '</span>' + (p.tag ? '<span class="pass-tag">' + esc(p.tag) + '</span>' : "") + '</p>' +
      '<div class="pass-route"><div><span class="f-lab">From</span><b>' + p.apt + '</b><span class="f-city">' + p.city + '</span></div><span class="route-line" aria-hidden="true"></span><div><span class="f-lab">To</span><b>JED</b><span class="f-city">Jeddah</span></div></div>' +
      '<dl class="pass-fields">' + f("Departs", p.date) + f("Days", p.days) + f("Nights", p.mk + " Makkah + " + p.md + " Madinah") + f("Hotel band", "Makkah " + p.band[0] + " · Madinah " + p.band[1]) + '</dl><p class="pass-foot">Sample package · prices are examples</p></div>' +
      '<div class="pass-stub"><p class="stub-lab">Per person, <span data-room-word>' + S.room + '</span></p><p class="stub-price" data-price>' + inr(p.price[S.room]) + '</p>' +
      '<button class="cmp-btn" type="button" aria-pressed="false" data-cmp="' + c + '"><span class="cmp-box" aria-hidden="true"></span><span class="cmp-txt">Compare<span class="sr-only"> ' + c + '</span></span></button></div></div></div></li>';
  }).join("");

  /* ---------- Filters ---------- */
  var deps = $$(".dep");
  var countEl = $("#pk-count");
  var emptyEl = $("#dep-empty");
  function applyFilters() {
    var state = motionOK && hasFlip ? window.Flip.getState(deps) : null;
    var n = 0;
    deps.forEach(function (li) {
      var ok = (S.month === "all" || li.dataset.month === S.month) && (S.apt === "all" || li.dataset.apt === S.apt);
      li.style.display = ok ? "" : "none";
      if (ok) n++;
    });
    countEl.textContent = n === 0 ? "No departures shown" : n + (n === 1 ? " departure shown" : " departures shown");
    emptyEl.hidden = n !== 0;
    if (state) {
      gsap.set(deps, { opacity: 1, y: 0 });
      window.Flip.from(state, {
        duration: .6, ease: "power2.inOut", absolute: true, scale: false,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5 }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, duration: .3 }); },
        onComplete: refresh
      });
    } else refresh();
  }
  $$("[data-filter]").forEach(function (group) {
    var key = group.dataset.filter;
    $$(".chip", group).forEach(function (chip) {
      chip.addEventListener("click", function () {
        S[key] = chip.dataset.v;
        $$(".chip", group).forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
        applyFilters();
      });
    });
  });

  /* ---------- Comparer ---------- */
  var grid = $("#cmp-grid");
  var sum = $("#cmp-sum");
  function travellersText() {
    var t = S.adults + (S.adults === 1 ? " adult" : " adults");
    if (S.children) t += " and " + S.children + (S.children === 1 ? " child" : " children");
    return t;
  }
  function incRows(p) {
    return [
      ["Visa processing and the visa fee", true],
      ["Return flights from " + p.city + " (" + p.apt + ")", true],
      ["Breakfast and dinner at the hotel", true],
      ["Ziyarat in Makkah and Madinah", true],
      ["Malayalam-speaking group leader", true],
      ["Elders' assistant and a wheelchair at both airports", !!p.elders, "On request"],
      ["Electric cart booked for tawaf and sa'i", !!p.elders, "Add-on"],
      ["Female coordinator with the group", !!p.women, "Not on this departure"]
    ];
  }
  function card(code) {
    var p = P[code], pp = p.price[S.room], fam = pp * S.adults + CHILD * S.children;
    var open = !!S.open[code];
    var inc = incRows(p).map(function (r) {
      return r[1]
        ? '<li><span class="tick" aria-hidden="true"></span><span>' + esc(r[0]) + '<span class="sr-only">: included</span></span></li>'
        : '<li class="off"><span class="notick" aria-hidden="true"></span><span>' + esc(r[0]) + ' <em>' + esc(r[2]) + '</em></span></li>';
    }).join("");
    var days = plan(code).map(function (x) {
      var parts = x[1].split(", ");
      return "<li><b>" + esc(parts[0]) + "</b><span><strong>" + esc(parts.slice(1).join(", ")) + ".</strong> " + esc(x[2]) + "</span></li>";
    }).join("");
    return '<article class="cc" data-flip-id="' + code + '" aria-label="' + code + ', ' + esc(p.date) + '">' +
      '<div class="cc-head"><p class="cc-code">' + code + ' · SAMPLE PACKAGE</p><p class="cc-route">' + p.apt + ' to JED<span>' + esc(p.date) + '</span></p>' + (p.tag ? '<span class="cc-tag">' + esc(p.tag) + '</span>' : "") + '</div>' +
      '<div class="cc-body">' +
        '<div class="cc-row"><p class="cc-k">Nights split, ' + p.days + ' days</p><p class="cc-v">' + p.mk + ' Makkah + ' + p.md + ' Madinah</p><div class="nbar" aria-hidden="true"><i class="mk" style="flex:' + p.mk + '"></i><i class="md" style="flex:' + p.md + '"></i></div></div>' +
        '<div class="cc-row"><p class="cc-k">Hotel distance band</p><p class="cc-v">Makkah ' + p.band[0] + ', ' + BANDS[p.band[0]] + '<br>Madinah ' + p.band[1] + ', ' + BANDS[p.band[1]] + '</p></div>' +
        '<div class="cc-row"><p class="cc-k">Inclusions</p><ul class="cc-inc">' + inc + '</ul></div>' +
        '<div class="cc-price"><p><small>Per person, ' + S.room + '</small><b>' + inr(pp) + '</b></p><p class="fam"><small>Total for ' + travellersText() + '</small><b>' + inr(fam) + '</b></p></div>' +
        '<div class="cc-actions"><button class="btn btn-line btn-sm" type="button" data-days="' + code + '" aria-expanded="' + open + '" aria-controls="days-' + code + '">' + (open ? "Hide the days" : "Day by day, " + p.days + " days") + '</button><button class="cc-remove" type="button" data-remove="' + code + '">Remove<span class="sr-only"> ' + code + '</span></button></div>' +
      '</div>' +
      '<div class="cc-days" id="days-' + code + '"' + (open ? "" : " hidden") + '><h4>Day by day, ' + code + '</h4><ol>' + days + '</ol></div>' +
    '</article>';
  }
  function renderCompare(animate) {
    var state = animate && motionOK && hasFlip ? window.Flip.getState(".cc, .cc-empty") : null;
    var codes = ORDER.filter(function (c) { return S.cmp.indexOf(c) > -1; });
    var html = codes.map(card).join("");
    for (var i = codes.length; i < 3; i++) html += '<div class="cc-empty" data-flip-id="empty-' + i + '"><p><b>Room for one more</b>Tick Compare on any departure above to line it up here.</p></div>';
    grid.innerHTML = html;
    sum.textContent = "Prices per person in a " + S.room + " room, and the total for " + travellersText() + ".";
    $$(".cmp-btn").forEach(function (b) {
      var on = S.cmp.indexOf(b.dataset.cmp) > -1;
      b.setAttribute("aria-pressed", String(on));
      $(".cmp-txt", b).innerHTML = (on ? "Comparing" : "Compare") + '<span class="sr-only"> ' + b.dataset.cmp + "</span>";
    });
    if (state) {
      window.Flip.from(state, {
        duration: .55, ease: "power2.inOut", absolute: true, scale: false,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .5 }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, duration: .25 }); },
        onComplete: refresh
      });
    } else refresh();
  }
  $$(".cmp-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = b.dataset.cmp, i = S.cmp.indexOf(c);
      if (i > -1) { S.cmp.splice(i, 1); countEl.textContent = c + " removed from the comparison"; }
      else {
        var dropped = S.cmp.length >= 3 ? S.cmp.shift() : null;
        S.cmp.push(c);
        countEl.textContent = c + " added to the comparison" + (dropped ? ", " + dropped + " moved out to make room" : "");
      }
      renderCompare(true);
    });
  });
  grid.addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.days) {
      var code = t.dataset.days, panel = $("#days-" + code), open = panel.hidden;
      S.open[code] = open;
      panel.hidden = !open;
      t.setAttribute("aria-expanded", String(open));
      t.textContent = open ? "Hide the days" : "Day by day, " + P[code].days + " days";
      if (open && motionOK) gsap.fromTo($$("li", panel), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .4, stagger: .04, ease: "power2.out" });
      refresh();
    } else if (t.dataset.remove) {
      S.cmp.splice(S.cmp.indexOf(t.dataset.remove), 1);
      countEl.textContent = t.dataset.remove + " removed from the comparison";
      renderCompare(true);
      var h = $("#cmp-title"); h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true });
    }
  });
  renderCompare(false);

  /* ---------- Day by day: 15-day and 12-day plans ---------- */
  var tl = $("#tl");
  var planBtn = $("#plan-toggle");
  var planName = $("#plan-name");
  var html15 = tl.innerHTML;
  function tlHTML(code) {
    return plan(code).map(function (x, i) {
      return '<li class="tl-item in" data-flip-id="t' + i + '"><span class="tl-node" aria-hidden="true">' + x[0] + "</span><div><h3>" + esc(x[1]) + "</h3><p>" + esc(x[2]) + "</p></div></li>";
    }).join("");
  }
  $$(".tl-item", tl).forEach(function (li, i) { li.setAttribute("data-flip-id", "t" + i); });
  planBtn.addEventListener("click", function () {
    var to12 = planBtn.getAttribute("aria-pressed") !== "true";
    var state = motionOK && hasFlip ? window.Flip.getState(".tl-item") : null;
    tl.innerHTML = to12 ? tlHTML("MR-D20") : html15;
    $$(".tl-item", tl).forEach(function (li) { li.classList.add("in"); });
    planBtn.setAttribute("aria-pressed", String(to12));
    planBtn.textContent = to12 ? "Show the 15-day plan" : "Show the 12-day plan";
    planName.innerHTML = to12 ? "<b>MR-D20</b> · 12 days · Kochi · 6 Makkah + 5 Madinah" : "<b>MR-N18</b> · 15 days · Calicut · 7 Makkah + 7 Madinah";
    if (state) {
      window.Flip.from(state, {
        duration: .6, ease: "power2.inOut", absolute: true, scale: false,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: .45 }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, duration: .25 }); },
        onComplete: refresh
      });
      gsap.fromTo($$(".tl-item div", tl), { opacity: .2 }, { opacity: 1, duration: .5, stagger: .04 });
    } else refresh();
  });

  /* ---------- Motion ---------- */
  if (!hasGsap) return;
  var ST = window.ScrollTrigger;
  var plugins = [ST];
  if (window.SplitText) plugins.push(window.SplitText);
  if (hasFlip) plugins.push(window.Flip);
  gsap.registerPlugin.apply(gsap, plugins);

  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    window.__mhMotion = true;
    motionOK = true;
    root.classList.add("motion");
    var lenis = null, tick = null;
    if (typeof window.Lenis !== "undefined") {
      lenis = new window.Lenis();
      lenis.on("scroll", ST.update);
      tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      window.lenis = lenis;
    }

    var h1 = $(".hero-title");
    var fontsReady = d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve();
    var splits = [];
    fontsReady.then(function () {
      if (!window.SplitText) {
        gsap.set([h1].concat($$("[data-split]")), { visibility: "visible" });
        return;
      }
      splits.push(window.SplitText.create(h1, {
        type: "lines,words", mask: "lines", autoSplit: true, linesClass: "ln",
        onSplit: function (self) {
          gsap.set(h1, { visibility: "visible" });
          return gsap.from(self.lines, { yPercent: 110, duration: 1.15, stagger: .1, ease: "power4.out", delay: .1 });
        }
      }));
      $$("[data-split]").forEach(function (el) {
        splits.push(window.SplitText.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true, linesClass: "ln",
          onSplit: function (self) {
            gsap.set(el, { visibility: "visible" });
            return gsap.from(self.lines, { yPercent: 105, duration: .95, stagger: .08, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          }
        }));
      });
      ST.refresh();
    });

    gsap.to("[data-hero-rv]", { opacity: 1, y: 0, duration: .9, stagger: .12, delay: .55, ease: "power3.out" });
    var pass = $(".hero-pass");
    var stub = $(".hero-pass .pass-stub");
    gsap.timeline({ delay: .8 })
      .to(pass, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" })
      .to(stub, { x: 5, rotation: 1.4, transformOrigin: "0% 0%", duration: .22, ease: "power2.in" }, "-=.2")
      .to(stub, { x: 3, rotation: 0, duration: .9, ease: "elastic.out(1, .45)" });

    ST.batch("[data-rv]", {
      start: "top 90%", once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .9, stagger: .1, ease: "power3.out" }); }
    });
    ST.batch(".dep-list .dep", {
      start: "top 92%", once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: .8, stagger: .09, ease: "power3.out" }); }
    });
    $$("[data-clip]").forEach(function (el) {
      if (el.closest(".panel-holidays")) return;
      ST.create({ trigger: el, start: "top 86%", once: true, onEnter: function () { el.classList.add("is-in"); } });
    });
    gsap.to(".tl-fill", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".tl-wrap", start: "top 70%", end: "bottom 70%", scrub: .4 } });
    ST.batch(".tl-item", {
      start: "top 82%", once: true,
      onEnter: function (b) { b.forEach(function (el, i) { setTimeout(function () { el.classList.add("in"); }, i * 110); }); }
    });
    ST.batch(".band", {
      start: "top 85%", once: true,
      onEnter: function (b) { gsap.to(b.map(function (x) { return $(".r-line i", x); }), { scaleX: 1, duration: 1.3, stagger: .18, ease: "power2.inOut" }); }
    });
    var segs = $$(".segment");
    ST.create({
      trigger: "#segments", start: "top 80%", once: true,
      onEnter: function () { segs.forEach(function (s, i) { setTimeout(function () { s.classList.add("lit"); }, 200 + i * 480); }); }
    });
    gsap.fromTo(".cta-photo img", { yPercent: -6, scale: 1.12 }, { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });

    return function () {
      splits.forEach(function (s) { s.revert(); });
      if (tick) gsap.ticker.remove(tick);
      if (lenis) { lenis.destroy(); window.lenis = null; }
      window.__mhMotion = false;
      motionOK = false;
      root.classList.remove("motion");
      head.classList.remove("is-hidden");
    };
  });
})();
