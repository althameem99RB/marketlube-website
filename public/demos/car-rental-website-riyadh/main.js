/* Rawahil (fictional car rental, Riyadh). Concept build by Marketlube, 27 Oct 2026. Vanilla JS + GSAP 3.15 + Lenis 1.3. */
(function () {
  "use strict";
  var d = document.documentElement;
  var isAr = d.lang === "ar";
  var rtl = d.dir === "rtl";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };
  var hasG = !!(window.gsap && window.ScrollTrigger);
  var motion = hasG && d.classList.contains("js-motion") && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (!motion) d.classList.remove("js-motion");
  d.classList.add("motion-ready");

  var NAMES = {
    "city-sedan": ["City sedan", "سيدان صغيرة"], "compact-suv": ["Compact SUV", "دفع رباعي صغيرة"],
    "midsize-sedan": ["Midsize sedan", "سيدان متوسطة"], "family-suv": ["Family SUV", "دفع رباعي عائلية"],
    mpv: ["Seven-seat MPV", "عائلية سبعة ركاب"], pickup: ["Double-cab pickup", "بيك أب غمارتين"],
    "large-4x4": ["Large 4x4", "دفع رباعي كبيرة"], executive: ["Executive saloon", "سيدان تنفيذية"]
  };
  var T = isAr ? {
    money: function (n) { return fmt(n) + " ر.س"; },
    per: { day: "لليوم", week: "للأسبوع", month: "للشهر" },
    km: { day: "300 كم يوميًا", week: "300 كم يوميًا", month: "3,000 كم شهريًا" },
    count: function (n) { return n === 1 ? "تُعرض فئة واحدة" : n === 2 ? "تُعرض فئتان" : "تُعرض " + n + " فئات"; },
    chosen: function (c) { return "اخترت " + c + ". حدّد التاريخ ومكان الاستلام."; },
    branch: function () { return "تم اختيار مكان الاستلام. حدّد التاريخ والفئة."; },
    term: function (t) { return t === 1 ? "شهر واحد" : t === 12 ? "12 شهرًا" : t + " أشهر"; },
    calcTerm: function (v, t) { return v + " لكامل المدة (" + t + ")، شامل الضريبة."; },
    calcFleet: function (n, m, total) { return n === 1 ? "سيارة واحدة." : n + " سيارات: " + m + " شهريًا، و" + total + " لكامل المدة."; },
    menu: "القائمة", close: "إغلاق"
  } : {
    money: function (n) { return "SAR " + fmt(n); },
    per: { day: "a day", week: "a week", month: "a month" },
    km: { day: "300 km a day", week: "300 km a day", month: "3,000 km a month" },
    count: function (n) { return "Showing " + n + (n === 1 ? " class" : " classes"); },
    chosen: function (c) { return c + " selected. Now pick your dates and where you want the car."; },
    branch: function () { return "Pick-up point set. Now pick your dates and class."; },
    term: function (t) { return t === 1 ? "1 month" : t + " months"; },
    calcTerm: function (v, t) { return v + " for the term (" + t + "), VAT included."; },
    calcFleet: function (n, m, total) { return n === 1 ? "1 car." : n + " cars: " + m + " a month, " + total + " for the term."; },
    menu: "Menu", close: "Close"
  };
  var nameOf = function (k) { return (NAMES[k] || ["", ""])[isAr ? 1 : 0]; };

  /* ---------- scrolling ---------- */
  var lenis = null;
  var header = $(".site-header");
  function offset() {
    var bar = parseFloat(getComputedStyle(d).getPropertyValue("--mlc-h")) || 34;
    return bar + (header ? header.offsetHeight : 0) + 12;
  }
  function scrollToEl(el, focus) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -offset(), duration: 1.1 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset(), behavior: "auto" });
    if (focus) {
      if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    }
  }

  /* ---------- tabs ---------- */
  function initTabs(list) {
    var tabs = $$("[role=tab]", list);
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute("aria-selected", on ? "true" : "false");
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute("aria-controls"));
        if (p) {
          p.hidden = !on;
          if (on && motion) gsap.fromTo(p, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" });
        }
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length, j = null;
        var next = rtl ? "ArrowLeft" : "ArrowRight", prev = rtl ? "ArrowRight" : "ArrowLeft";
        if (e.key === next) j = (i + 1) % n;
        else if (e.key === prev) j = (i - 1 + n) % n;
        else if (e.key === "Home") j = 0;
        else if (e.key === "End") j = n - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
    return select;
  }
  $$("[data-tabs]").forEach(initTabs);
  function openTab(id) {
    var t = document.getElementById(id);
    if (t && t.getAttribute("aria-selected") !== "true") t.click();
  }

  /* ---------- booking dates ---------- */
  function iso(dt) { return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
  var today = new Date();
  var addDays = function (n) { var x = new Date(today); x.setDate(x.getDate() + n); return x; };
  var dFrom = $("#d-from"), dTo = $("#d-to"), cDate = $("#c-date");
  if (dFrom && dTo) {
    dFrom.min = iso(today); dFrom.value = iso(addDays(1));
    dTo.min = dFrom.value; dTo.value = iso(addDays(2));
    dFrom.addEventListener("change", function () {
      if (!dFrom.value) return;
      var f = new Date(dFrom.value + "T12:00:00");
      var nx = new Date(f); nx.setDate(nx.getDate() + 1);
      dTo.min = iso(nx);
      if (!dTo.value || dTo.value < dTo.min) dTo.value = iso(nx);
    });
  }
  if (cDate) { cDate.min = iso(today); cDate.value = iso(addDays(1)); }
  var status = $("#book-status");
  var book = $("#book");

  /* ---------- fleet ---------- */
  var grid = $("#cars");
  var cars = grid ? $$(".car", grid) : [];
  var countEl = $("#car-count");
  var state = { period: "day", filter: "all", sort: "price" };

  function setPrices(animate) {
    var shown = [];
    cars.forEach(function (c) {
      var n = $(".pnum", c);
      n.textContent = T.money(+c.dataset[state.period]);
      $(".pper", c).textContent = T.per[state.period];
      $(".km", c).textContent = T.km[state.period];
      if (!c.hidden) shown.push(n);
    });
    if (animate && motion && shown.length) {
      gsap.fromTo(shown, { yPercent: 80, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.03, ease: "power3.out" });
    }
  }
  function layout(animate) {
    if (!grid) return;
    var fstate = animate && motion && window.Flip ? Flip.getState(cars) : null;
    var key = state.sort === "seats" ? "seats" : state.period;
    var sorted = cars.slice().sort(function (a, b) {
      if (state.sort === "seats") return (+b.dataset.seats - +a.dataset.seats) || (+a.dataset.day - +b.dataset.day);
      return +a.dataset[key] - +b.dataset[key];
    });
    sorted.forEach(function (c) { grid.appendChild(c); });
    var n = 0;
    cars.forEach(function (c) {
      var show = state.filter === "all" || c.dataset.cats.split(" ").indexOf(state.filter) > -1;
      c.hidden = !show;
      if (show) n++;
    });
    if (countEl) countEl.textContent = T.count(n);
    if (fstate) {
      Flip.from(fstate, {
        duration: 0.6, ease: "power3.inOut", absolute: true, scale: false,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15 }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3 }); }
      });
    }
  }
  function setPeriod(p, animate) {
    state.period = p;
    $$(".period [data-p]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.p === p ? "true" : "false"); });
    setPrices(animate);
    if (state.sort === "price") layout(animate);
  }
  $$(".period [data-p]").forEach(function (b) { b.addEventListener("click", function () { setPeriod(b.dataset.p, true); }); });
  $$(".chips [data-f]").forEach(function (b) {
    b.addEventListener("click", function () {
      state.filter = b.dataset.f;
      $$(".chips [data-f]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      layout(true);
    });
  });
  var sortSel = $("#sort");
  if (sortSel) sortSel.addEventListener("change", function () { state.sort = sortSel.value; layout(true); });
  if (grid) {
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-choose]");
      if (!b) return;
      var v = b.dataset.choose;
      $$("[data-class-select]").forEach(function (s) { if ($('option[value="' + v + '"]', s)) s.value = v; });
      openTab(state.period === "month" ? "bt-monthly" : "bt-daily");
      if (status) status.textContent = T.chosen(nameOf(v));
      calc();
      scrollToEl(book, true);
    });
  }

  /* booking "show cars" */
  var go = $("#book-go");
  if (go) go.addEventListener("click", function () {
    var sel = $("#book [role=tab][aria-selected=true]");
    var id = sel ? sel.id : "bt-daily";
    if (id === "bt-chauffeur") { scrollToEl($("#chauffeur"), true); return; }
    setPeriod(id === "bt-monthly" ? "month" : "day", false);
    scrollToEl($("#fleet"), true);
  });

  /* in-page links: Lenis scroll, plus optional period and tab */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var target = id ? document.getElementById(id) : null;
    if (id === "top") target = document.body;
    if (!target) return;
    e.preventDefault();
    if (a.dataset.period) setPeriod(a.dataset.period, false);
    if (a.dataset.tab) openTab(a.dataset.tab);
    closeMenu(false);
    if (id === "top") { if (lenis) lenis.scrollTo(0); else window.scrollTo(0, 0); return; }
    scrollToEl(target, true);
  });

  /* ---------- leasing calculator ---------- */
  var form = $("#calc");
  var DISC = { 1: 0, 3: 0.06, 6: 0.12, 12: 0.18 };
  function monthPrice(k) {
    var c = cars.filter(function (x) { return x.dataset.class === k; })[0];
    return c ? +c.dataset.month : 0;
  }
  function calc() {
    if (!form) return;
    var k = $("#k-class").value;
    var term = +(($('input[name="kterm"]:checked', form) || {}).value || 12);
    var km = +(($('input[name="kkm"]:checked', form) || {}).value || 0);
    var inp = $("#k-cars");
    var n = Math.min(50, Math.max(1, parseInt(inp.value, 10) || 1));
    var per = Math.round(monthPrice(k) * (1 - DISC[term])) + km;
    $("#k-month").textContent = T.money(per);
    $("#k-term").textContent = T.calcTerm(T.money(per * term), T.term(term));
    $("#k-fleet").textContent = T.calcFleet(n, T.money(per * n), T.money(per * n * term));
  }
  if (form) {
    form.addEventListener("input", calc);
    form.addEventListener("change", function (e) {
      if (e.target.id === "k-cars") e.target.value = Math.min(50, Math.max(1, parseInt(e.target.value, 10) || 1));
      calc();
    });
    $$("[data-step]", form).forEach(function (b) {
      b.addEventListener("click", function () {
        var inp = $("#k-cars");
        inp.value = Math.min(50, Math.max(1, (parseInt(inp.value, 10) || 1) + +b.dataset.step));
        calc();
      });
    });
    calc();
  }
  var mClass = $("#m-class"), kClass = $("#k-class");
  if (mClass && kClass) mClass.addEventListener("change", function () { kClass.value = mClass.value; calc(); });

  /* ---------- branches map ---------- */
  var pins = {};
  $$(".map .pin").forEach(function (p) { pins[p.dataset.pin] = p; });
  var items = $$(".br[data-branch]");
  function hi(id) {
    Object.keys(pins).forEach(function (k) { pins[k].classList.toggle("is-on", k === id); });
    items.forEach(function (li) { li.classList.toggle("is-on", li.dataset.branch === id); });
  }
  items.forEach(function (li) {
    li.addEventListener("mouseenter", function () { hi(li.dataset.branch); });
    li.addEventListener("mouseleave", function () { hi(null); });
    li.addEventListener("focusin", function () { hi(li.dataset.branch); });
    li.addEventListener("focusout", function () { hi(null); });
  });
  Object.keys(pins).forEach(function (k) {
    pins[k].addEventListener("mouseenter", function () { hi(k); });
    pins[k].addEventListener("mouseleave", function () { hi(null); });
    pins[k].addEventListener("click", function () {
      var b = $('[data-pick="' + k + '"]');
      if (b) b.focus();
    });
  });
  $$("[data-pick]").forEach(function (b) {
    b.addEventListener("click", function () {
      var s = $("#d-pick");
      if (s) s.value = b.dataset.pick;
      openTab("bt-daily");
      if (status) status.textContent = T.branch();
      scrollToEl(book, true);
    });
  });

  /* ---------- FAQ ---------- */
  $$(".faq-list details").forEach(function (det) {
    det.addEventListener("toggle", function () {
      if (det.open && motion) gsap.fromTo($(".faq-a", det), { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---------- mobile menu ---------- */
  var mBtn = $(".menu-btn"), menu = $("#menu"), mLabel = $(".menu-label");
  /* while the panel is open, the page behind it leaves the tab order */
  var behind = [$("#main"), $(".footer"), $(".skip")].filter(Boolean);
  function setInert(on) { behind.forEach(function (el) { el.inert = on; if (on) el.setAttribute("aria-hidden", "true"); else el.removeAttribute("aria-hidden"); }); }
  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    mBtn.setAttribute("aria-expanded", "true");
    if (mLabel) mLabel.textContent = T.close;
    if (lenis) lenis.stop();
    document.body.style.overflow = "hidden";
    setInert(true);
    if (motion) gsap.fromTo($$("li, .menu-foot > *", menu), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.035, ease: "power2.out", clearProps: "transform" });
    var first = $("a", menu);
    if (first) first.focus();
  }
  function closeMenu(refocus) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    mBtn.setAttribute("aria-expanded", "false");
    if (mLabel) mLabel.textContent = T.menu;
    document.body.style.overflow = "";
    setInert(false);
    if (lenis) lenis.start();
    if (refocus !== false) mBtn.focus();
  }
  if (mBtn) mBtn.addEventListener("click", function () { if (menu.hidden) openMenu(); else closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1100) closeMenu(false); });

  setPrices(false);
  layout(false);

  /* ---------- motion ---------- */
  if (!hasG) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  if (window.Flip) gsap.registerPlugin(Flip);
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    motion = true;
    var tick = null;
    if (window.Lenis) {
      lenis = new Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    /* hero */
    var heroImg = $(".hero-media img");
    if (heroImg) gsap.fromTo(heroImg, { scale: 1.06 }, { scale: 1, duration: 1.8, ease: "power2.out" });
    gsap.to(".hero [data-fade]", { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.25 });

    /* reveals */
    $$("[data-reveal]").forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });
    $$("[data-stagger]").forEach(function (wrap) {
      if (wrap.closest(".hero")) return;
      gsap.to(wrap.children, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: wrap, start: "top 88%", once: true } });
    });

    /* image frames: curtain wipe + scale, then a small parallax */
    $$(".frame").forEach(function (f) {
      var c = $(".curtain", f), img = $("img", f);
      if (!img) return;
      gsap.set(img, { scale: 1.08 });
      var tl = gsap.timeline({ scrollTrigger: { trigger: f, start: "top 82%", once: true } });
      if (c) tl.to(c, { scaleX: 0, duration: 1.1, ease: "power3.inOut" }, 0);
      tl.fromTo(img, { scale: 1.2 }, { scale: 1.08, duration: 1.5, ease: "power3.out" }, 0);
      gsap.fromTo(img, { yPercent: -3 }, { yPercent: 3, ease: "none", scrollTrigger: { trigger: f, start: "top bottom", end: "bottom top", scrub: true } });
    });
    var road = $(".road img");
    if (road) gsap.fromTo(road, { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".road", start: "top bottom", end: "bottom top", scrub: true } });

    /* headline line reveals */
    var splits = [];
    var doSplit = function () {
      if (!window.SplitText) { gsap.set("[data-split]", { visibility: "visible" }); return; }
      $$("[data-split]").forEach(function (el) {
        var inHero = !!el.closest(".hero");
        splits.push(SplitText.create(el, {
          type: isAr ? "lines" : "lines,words", mask: "lines", autoSplit: true, linesClass: "split-line",
          onSplit: function (self) {
            gsap.set(el, { visibility: "visible" });
            var v = { yPercent: 110, duration: inHero ? 1.1 : 0.95, stagger: 0.09, ease: "power4.out", delay: inHero ? 0.1 : 0 };
            if (!inHero) v.scrollTrigger = { trigger: el, start: "top 88%", once: true };
            return gsap.from(self.lines, v);
          }
        }));
      });
      ScrollTrigger.refresh();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(doSplit); else doSplit();

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });

    return function () {
      splits.forEach(function (s) { s.revert(); });
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = null; }
      if (tick) gsap.ticker.remove(tick);
      motion = false;
      gsap.set("[data-split]", { visibility: "visible" });
    };
  });
  mm.add("(prefers-reduced-motion: reduce)", function () { motion = false; d.classList.remove("js-motion"); });
})();
