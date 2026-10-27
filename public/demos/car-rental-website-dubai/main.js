/* Leyl, self-drive car rental in Dubai. Concept build by Marketlube. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var hasGsap = typeof window.gsap !== "undefined";
  var motionOK = false;
  var lenis = null;

  var CARS = [
    { n: "Small hatchback", c: "economy", d: 89, w: 520, m: 1390 },
    { n: "Compact saloon", c: "economy", d: 99, w: 580, m: 1550 },
    { n: "Mid-size saloon", c: "economy", d: 135, w: 790, m: 2150 },
    { n: "Compact SUV", c: "suv", d: 155, w: 920, m: 2490 },
    { n: "Mid-size SUV", c: "suv", d: 210, w: 1250, m: 3450 },
    { n: "Seven-seat SUV", c: "suv", d: 295, w: 1790, m: 4950 },
    { n: "Executive saloon", c: "luxury", d: 450, w: 2700, m: 7900 },
    { n: "Large luxury SUV", c: "luxury", d: 690, w: 4150, m: 11900 },
    { n: "Grand tourer coupe", c: "luxury", d: 890, w: 5350, m: 15500 }
  ];
  var CLASS = {
    economy: { label: "Economy", first: 0, cover: 30, nodep: 30, dep: 1000 },
    suv: { label: "SUV", first: 3, cover: 45, nodep: 30, dep: 1500 },
    luxury: { label: "Luxury", first: 6, cover: 120, nodep: 0, dep: 5000 }
  };

  var fmt = function (n) { return "AED " + Math.round(n).toLocaleString("en-US"); };
  var headerOffset = function () {
    var cs = getComputedStyle(root);
    return (parseFloat(cs.getPropertyValue("--mlc-h")) || 34) + (parseFloat(cs.getPropertyValue("--hh")) || 64) + 12;
  };

  /* Count a number up or down inside an element */
  function countTo(el, to, prefix) {
    if (!el) return;
    prefix = prefix === undefined ? "AED " : prefix;
    var from = typeof el._v === "number" ? el._v : to;
    el._v = to;
    if (!motionOK || !hasGsap || from === to) { el.textContent = prefix + Math.round(to).toLocaleString("en-US"); return; }
    var o = { v: from };
    if (el._tw) el._tw.kill();
    el._tw = gsap.to(o, {
      v: to, duration: 0.5, ease: "power2.out",
      onUpdate: function () { el.textContent = prefix + Math.round(o.v).toLocaleString("en-US"); }
    });
  }

  /* One calm announcement per change, not one per count-up frame */
  function say(el, text) {
    if (!el || !say.on) return;
    clearTimeout(el._t);
    el._t = setTimeout(function () { if (el.textContent !== text) el.textContent = text; }, 450);
  }

  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -headerOffset(), duration: 1.1 });
    else el.scrollIntoView({ behavior: "auto", block: "start" });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("#menuBtn");
  var sheet = $("#menuSheet");
  function focusables() {
    return [menuBtn].concat($$("a[href], button:not([disabled])", sheet));
  }
  function openMenu() {
    sheet.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    $(".menu-btn-label", menuBtn).textContent = "Close";
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    var first = $("a", sheet);
    if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    if (sheet.hidden) return;
    sheet.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    $(".menu-btn-label", menuBtn).textContent = "Menu";
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () {
    if (sheet.hidden) openMenu(); else closeMenu(true);
  });
  document.addEventListener("keydown", function (e) {
    if (sheet.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeMenu(true); return; }
    if (e.key === "Tab") {
      var f = focusables();
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  $$("a", sheet).forEach(function (a) { a.addEventListener("click", function () { closeMenu(false); }); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1180) closeMenu(false); });

  /* In-page anchors through Lenis, with the header offset */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var t = id === "#top" ? document.body : document.querySelector(id);
    if (!t) return;
    e.preventDefault();
    if (id === "#top") lenis.scrollTo(0, { duration: 1.1 }); else scrollToEl(t);
  });

  /* ---------- Instant quote ---------- */
  var form = $("#quote");
  var qPick = $("#qPick"), qReturn = $("#qReturn"), qSame = $("#qSame");
  var qFrom = $("#qFrom"), qTo = $("#qTo");
  var qCover = $("#qCover"), qNoDep = $("#qNoDep");
  var state = { car: 0, period: "day" };

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function toLocal(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "T" + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
  function fromLocal(v) { var d = new Date(v); return isNaN(d) ? null : d; }
  function setDates(daysLong) {
    var a = new Date(); a.setDate(a.getDate() + 1); a.setHours(10, 0, 0, 0);
    var b = new Date(a); b.setDate(b.getDate() + daysLong);
    qFrom.value = toLocal(a); qTo.value = toLocal(b);
  }
  var now = new Date(); now.setMinutes(0, 0, 0);
  qFrom.min = toLocal(now); qTo.min = toLocal(now);
  setDates(3);

  function zoneOf(v) {
    if (v === "dxb" || v === "dwc") return v;
    return v.slice(0, 2);
  }
  function fee(v, days) {
    var z = zoneOf(v);
    if (z === "z1") return days >= 3 ? 0 : 40;
    if (z === "z2") return days >= 7 ? 0 : 40;
    if (z === "z3") return days >= 28 ? 0 : 60;
    if (z === "dxb") return 50;
    if (z === "dwc") return 90;
    return 0;
  }
  function dayCount() {
    var a = fromLocal(qFrom.value), b = fromLocal(qTo.value);
    if (!a || !b) return 1;
    if (b <= a) { b = new Date(a); b.setDate(b.getDate() + 1); qTo.value = toLocal(b); }
    var hours = (b - a) / 36e5;
    var full = Math.floor(hours / 24);
    var rem = hours - full * 24;
    return Math.max(1, full + (rem > 2 ? 1 : 0));
  }
  function carPrice(car, days) {
    if (days < 7) {
      var daily = car.d * days;
      return daily > car.w ? { t: car.w, band: days + (days === 1 ? " day" : " days") + ", capped at the weekly price" } : { t: daily, band: days + (days === 1 ? " day" : " days") + " at the daily rate" };
    }
    if (days < 28) {
      var wk = car.w / 7 * days;
      return wk > car.m ? { t: car.m, band: days + " days, capped at the monthly price" } : { t: wk, band: days + " days at the weekly rate, pro rata" };
    }
    return { t: car.m * Math.max(days, 30) / 30, band: days + " days at the monthly rate" + (days > 30 ? ", pro rata" : "") };
  }

  function update() {
    var car = CARS[state.car];
    var cls = CLASS[car.c];
    var days = dayCount();
    if (qSame.checked) qReturn.value = qPick.value;
    var collect = form.qdel.value === "collect";
    qPick.disabled = collect;
    qReturn.disabled = collect || qSame.checked;
    qSame.disabled = collect;

    var noDepAllowed = cls.nodep > 0;
    qNoDep.disabled = !noDepAllowed;
    if (!noDepAllowed) qNoDep.checked = false;
    qNoDep.closest(".switch").classList.toggle("is-off", !noDepAllowed);
    qNoDep.closest(".switch").lastElementChild.textContent = noDepAllowed ? "No-deposit option, AED 30 a day" : "No-deposit option, not on Luxury";

    var p = carPrice(car, days);
    var carT = Math.round(p.t);
    var del = collect ? 0 : fee(qPick.value, days) + fee(qReturn.value, days);
    var cover = qCover.checked ? cls.cover * days : 0;
    var nodep = qNoDep.checked ? cls.nodep * days : 0;
    var total = carT + del + cover + nodep;
    var vat = total - total / 1.05;

    var bandKey = days < 7 ? "day" : (days < 28 ? "week" : "month");
    $$("#qLadder li").forEach(function (li) { li.classList.toggle("is-on", li.getAttribute("data-band") === bandKey); });
    $("#qCar").textContent = car.n + " or similar, automatic";
    $("#qrBand").textContent = p.band;
    $("#qrCar").textContent = fmt(carT);
    $("#qrDel").textContent = collect ? "You collect, free" : (del === 0 ? "Free" : fmt(del));
    $("#qrCover").textContent = qCover.checked ? fmt(cover) : "Not added";
    $("#qrNoDep").textContent = qNoDep.checked ? fmt(nodep) : "Not added";
    $("#qrVat").textContent = fmt(vat);
    $("#qrDep").textContent = qNoDep.checked ? "None, no-deposit option" : fmt(cls.dep);
    countTo($("#qrTotal"), total);

    say($("#qLive"), car.n + ", " + p.band + ". Total " + fmt(total) + ", deposit " + (qNoDep.checked ? "none" : fmt(cls.dep)) + ".");

    $("#bbClass").textContent = cls.label;
    $("#bbDays").textContent = days + (days === 1 ? " day" : " days");
    $("#bbTotal").textContent = fmt(total);
  }

  function setClass(c) {
    if (CARS[state.car].c !== c) state.car = CLASS[c].first;
    update();
  }
  $$('input[name="qclass"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) setClass(r.value); });
  });
  [qPick, qReturn, qSame, qFrom, qTo, qCover, qNoDep].forEach(function (el) {
    el.addEventListener("change", update);
    el.addEventListener("input", update);
  });
  $$('input[name="qdel"]').forEach(function (r) { r.addEventListener("change", update); });

  function pickCar(i) {
    state.car = i;
    var r = $('input[name="qclass"][value="' + CARS[i].c + '"]');
    if (r) r.checked = true;
    update();
  }
  $$(".car-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      pickCar(+b.getAttribute("data-pick"));
      scrollToEl(form);
      setTimeout(function () { var r = $('input[name="qclass"]:checked'); if (r) r.focus({ preventScroll: true }); }, lenis ? 1100 : 0);
    });
  });
  update();

  /* ---------- Sticky booking bar ---------- */
  var bar = $("#bookBar");
  var footer = $("#siteFooter");
  var vis = { quote: true, footer: false };
  function setBar() {
    var above = form.getBoundingClientRect().bottom < 0;
    var on = !vis.quote && !vis.footer && above && sheet.hidden;
    bar.classList.toggle("is-on", on);
    bar.setAttribute("aria-hidden", on ? "false" : "true");
    if (on) bar.removeAttribute("inert"); else bar.setAttribute("inert", "");
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.target === form) vis.quote = en.isIntersecting;
        if (en.target === footer) vis.footer = en.isIntersecting;
      });
      setBar();
    }, { threshold: 0 });
    io.observe(form); io.observe(footer);
  }

  /* ---------- Fleet: price period ---------- */
  var PER = { day: "a day", week: "a week", month: "a month" };
  var HEAD = { day: "A day", week: "A week", month: "A month" };
  function setPeriod(p) {
    state.period = p;
    $$('input[name="fperiod"], input[name="tperiod"]').forEach(function (r) { r.checked = r.value === p; });
    $$(".car").forEach(function (card) {
      var num = $(".cp-num", card);
      countTo(num, +num.getAttribute("data-" + p));
      $(".cp-per", card).textContent = PER[p];
      var alt = $(".car-alt", card);
      alt.textContent = ["day", "week", "month"].filter(function (k) { return k !== p; }).map(function (k) {
        return fmt(+alt.getAttribute("data-" + k)) + " " + PER[k];
      }).join(", ");
    });
    $$(".pt-num").forEach(function (el) { countTo(el, +el.getAttribute("data-" + p)); });
    $("#pHead").textContent = HEAD[p];
  }
  $$('input[name="fperiod"], input[name="tperiod"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) setPeriod(r.value); });
  });
  $$(".cp-num, .pt-num").forEach(function (el) { el._v = +el.getAttribute("data-day"); });
  setPeriod("day");

  /* ---------- Fleet: class filter (Flip) ---------- */
  var rail = $("#fleetRail");
  var cards = $$(".car", rail);
  var tabs = $$("#fleetTabs [role=tab]");
  function filter(f) {
    var hasFlip = motionOK && hasGsap && window.Flip;
    var st = hasFlip ? Flip.getState(cards) : null;
    var shown = 0;
    cards.forEach(function (c) {
      var on = f === "all" || c.getAttribute("data-class") === f;
      c.hidden = !on;
      if (on) shown++;
    });
    rail.scrollLeft = 0;
    if (hasFlip) {
      Flip.from(st, {
        duration: 0.55, ease: "power3.out", scale: true,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" }); }
      });
    }
    $("#railCount").textContent = shown + " cars" + (f === "all" ? ", all automatic" : " in " + (f === "suv" ? "SUV" : f.charAt(0).toUpperCase() + f.slice(1)));
    railButtons();
  }
  function selectTab(t, focus) {
    tabs.forEach(function (x) {
      var on = x === t;
      x.setAttribute("aria-selected", on ? "true" : "false");
      x.tabIndex = on ? 0 : -1;
    });
    if (focus) t.focus();
    filter(t.getAttribute("data-filter"));
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t, false); });
    t.addEventListener("keydown", function (e) {
      var j = null;
      if (e.key === "ArrowRight") j = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") j = 0;
      if (e.key === "End") j = tabs.length - 1;
      if (j !== null) { e.preventDefault(); selectTab(tabs[j], true); }
    });
  });

  /* ---------- Fleet: rail scroll, buttons, keys, drag ---------- */
  var prev = $("#railPrev"), next = $("#railNext");
  function step() {
    var c = cards.filter(function (x) { return !x.hidden; })[0];
    var gap = parseFloat(getComputedStyle(rail).columnGap) || 16;
    return c ? c.getBoundingClientRect().width + gap : 320;
  }
  function railButtons() {
    var max = rail.scrollWidth - rail.clientWidth - 2;
    prev.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft >= max;
  }
  var reduceScroll = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function by(dir) { rail.scrollBy({ left: dir * step(), behavior: reduceScroll ? "auto" : "smooth" }); }
  prev.addEventListener("click", function () { by(-1); });
  next.addEventListener("click", function () { by(1); });
  rail.addEventListener("scroll", railButtons, { passive: true });
  window.addEventListener("resize", railButtons);
  rail.addEventListener("keydown", function (e) {
    if (e.target !== rail) return;
    if (e.key === "ArrowRight") { e.preventDefault(); by(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); by(-1); }
  });
  railButtons();

  var drag = null, moved = false;
  rail.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag = { x: e.clientX, s: rail.scrollLeft };
    moved = false;
  });
  window.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (!moved && Math.abs(dx) > 6) { moved = true; rail.classList.add("is-drag"); }
    if (moved) rail.scrollLeft = drag.s - dx;
  });
  window.addEventListener("pointerup", function () {
    if (!drag) return;
    drag = null;
    if (moved) {
      rail.classList.remove("is-drag");
      var s = step(), target = Math.round(rail.scrollLeft / s) * s;
      rail.scrollTo({ left: target, behavior: reduceScroll ? "auto" : "smooth" });
    }
  });
  rail.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

  /* ---------- Delivery zones ---------- */
  var mapCard = $("#mapCard");
  var zones = $$(".zone");
  var activeZone = "1";
  function showZone(z) { mapCard.setAttribute("data-zone", z); }
  zones.forEach(function (b) {
    var z = b.getAttribute("data-zone");
    b.addEventListener("click", function () {
      activeZone = z;
      zones.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      showZone(z);
    });
    b.addEventListener("mouseenter", function () { showZone(z); });
    b.addEventListener("focus", function () { showZone(z); });
    b.addEventListener("mouseleave", function () { showZone(activeZone); });
    b.addEventListener("blur", function () { showZone(activeZone); });
  });

  /* ---------- Monthly calculator ---------- */
  var cCar = $("#cCar"), cTerm = $("#cTerm");
  var DISC = { 1: 0, 3: 0.05, 6: 0.09, 12: 0.14 };
  function calc() {
    var car = CARS[+cCar.value], term = +cTerm.value;
    var price = Math.round(car.m * (1 - DISC[term]));
    var save = car.m - price;
    countTo($("#cPrice"), price);
    var saveText = term === 1
      ? "Month to month at the full monthly rate. Cancel with 7 days' notice."
      : "You save " + fmt(save) + " a month, " + fmt(save * term) + " over " + term + " months.";
    $("#cSave").textContent = saveText;
    say($("#cLive"), car.n + ": " + fmt(price) + " a month. " + saveText);
  }
  cCar.addEventListener("change", calc);
  cTerm.addEventListener("change", calc);
  $("#cPrice")._v = 1265;
  calc();
  say.on = true;
  $("#startMonthly").addEventListener("click", function (e) {
    e.preventDefault();
    pickCar(+cCar.value);
    setDates(30);
    update();
    scrollToEl(form);
  });

  /* ---------- FAQ: one open at a time ---------- */
  var faqs = $$("#faqList details");
  faqs.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---------- Motion ---------- */
  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    motionOK = true;
    window.__leylMotion = true;
    root.classList.add("motion");

    if (window.Lenis) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      var raf = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      window.lenis = lenis;
    }

    /* Hero */
    gsap.fromTo(".hero-img", { scale: 1.06 }, { scale: 1, duration: 2.2, ease: "power2.out" });
    var heroIn = function () {
      var title = $(".hero-title");
      SplitText.create(title, {
        type: "lines,words", mask: "lines", autoSplit: true,
        onSplit: function (self) {
          gsap.set(title, { opacity: 1 });
          return gsap.from(self.lines, { yPercent: 110, duration: 1.05, ease: "power4.out", stagger: 0.09 });
        }
      });
      var tl = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.8 } });
      tl.to(".hero-eyebrow", { opacity: 1, y: 0 }, 0)
        .to(".hero-sub", { opacity: 1, y: 0 }, 0.45)
        .to(".hero-facts li", { opacity: 1, y: 0, stagger: 0.08 }, 0.6);
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(heroIn); else heroIn();

    /* Reveals */
    ScrollTrigger.batch(".reveal", {
      start: "top 90%", once: true,
      onEnter: function (batch) { gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, stagger: 0.08, ease: "power3.out", overwrite: true }); }
    });

    /* Fleet cards */
    gsap.from(".car", {
      y: 48, opacity: 0, duration: 0.8, stagger: 0.07, ease: "power3.out",
      scrollTrigger: { trigger: rail, start: "top 88%", once: true }
    });

    /* Photo wipes: a solid amber block slides off, the photo settles */
    $$(".wipe").forEach(function (fig) {
      var cover = $(".wipe-cover", fig), img = $("img", fig);
      var tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 82%", once: true } });
      tl.to(cover, { scaleX: 0, duration: 1.05, ease: "power4.inOut" })
        .fromTo(img, { scale: 1.14 }, { scale: 1, duration: 1.5, ease: "power3.out" }, 0.1);
    });

    /* Map card and zones */
    gsap.from(".zone", { y: 24, opacity: 0, duration: 0.6, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: "#zones", start: "top 90%", once: true } });

    /* Road line draws, step markers drop in */
    gsap.to(".road-line", { scaleX: 1, duration: 1.4, ease: "power2.inOut", scrollTrigger: { trigger: ".how .steps", start: "top 85%", once: true } });
    gsap.from(".step-n", { scale: 0.4, opacity: 0, duration: 0.5, stagger: 0.18, delay: 0.25, ease: "back.out(2)", scrollTrigger: { trigger: ".how .steps", start: "top 85%", once: true } });

    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });

    return function () {
      motionOK = false;
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = undefined; }
      root.classList.remove("motion");
    };
  });
})();
