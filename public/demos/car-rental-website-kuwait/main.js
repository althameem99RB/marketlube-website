/* Sanbouk car leasing, Kuwait City. Concept build by Marketlube (27 Oct 2026). */
(function () {
  "use strict";
  var html = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var motionOK = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: no-preference)").matches);
  var hasGsap = !!(window.gsap && window.ScrollTrigger && window.SplitText);
  if (hasGsap) gsap.registerPlugin(ScrollTrigger, SplitText);
  if (!hasGsap) html.classList.remove("js-motion");
  var animate = motionOK && hasGsap;

  /* ---------- Header state ---------- */
  var header = $("#siteHeader");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Lenis (only when motion is allowed) ---------- */
  var lenis = null;
  if (animate && window.Lenis) {
    lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis;
  }

  function headerOffset() {
    var bar = parseFloat(getComputedStyle(html).getPropertyValue("--mlc-h")) || 34;
    return -(bar + header.offsetHeight + 12);
  }
  function scrollToEl(el) {
    if (!el || el.id === "top") {
      if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: motionOK ? "smooth" : "auto" });
      return;
    }
    if (lenis) { lenis.scrollTo(el, { offset: headerOffset() }); return; }
    var y = el.getBoundingClientRect().top + window.scrollY + headerOffset();
    window.scrollTo({ top: y, behavior: motionOK ? "smooth" : "auto" });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("#menuBtn");
  var sheet = $("#menuSheet");
  var menuLabel = $(".menu-btn-label", menuBtn);
  function openMenu() {
    sheet.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    menuLabel.textContent = "Close";
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    var first = $("a", sheet);
    if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    if (sheet.hidden) return;
    sheet.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuLabel.textContent = "Menu";
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () {
    if (sheet.hidden) openMenu(); else closeMenu(true);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !sheet.hidden) { e.preventDefault(); closeMenu(true); }
  });
  window.matchMedia("(min-width: 1180px)").addEventListener("change", function (m) { if (m.matches) closeMenu(false); });

  /* ---------- Lease calculator ---------- */
  var BASE = { city: 85, saloon: 110, pickup: 155, suv: 230 };
  var NAMES = { city: "City", saloon: "Saloon", pickup: "Pickup", suv: "Family SUV" };
  var MULT = { 1: 1.25, 3: 1.15, 6: 1.08, 12: 1, 24: 0.95, 36: 0.9 };
  var EXTRA = { excess: 9, driver: 5, seat: 4 };
  var EXTRA_NAMES = { excess: "zero-excess cover", driver: "second driver", seat: "child seat" };
  var form = $("#calcForm");
  var outNum = $("#outNum");
  var miniNum = $("#miniNum");
  var outTotal = $("#outTotal");
  var outTotalLabel = $("#outTotalLabel");
  var outSummary = $("#outSummary");
  var outLive = $("#outLive");
  var qdSummary = $("#qdSummary");
  var shown = { v: 110 };
  var liveTimer = 0;
  var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };

  function readCalc() {
    var car = (form.querySelector("input[name=car]:checked") || {}).value || "saloon";
    var term = +((form.querySelector("input[name=term]:checked") || {}).value || 12);
    var km = +((form.querySelector("input[name=km]:checked") || {}).value || 3000);
    var extras = $$("input[name=extra]:checked", form).map(function (i) { return i.value; });
    var monthly = Math.round(BASE[car] * MULT[term]) + (km === 5000 ? 12 : 0);
    extras.forEach(function (x) { monthly += EXTRA[x]; });
    return { car: car, term: term, km: km, extras: extras, monthly: monthly, total: monthly * term };
  }
  function setNum(v) { var t = fmt(v); outNum.textContent = t; miniNum.textContent = t; }
  function updateCalc(instant) {
    var c = readCalc();
    var months = c.term === 1 ? "1 month" : c.term + " months";
    var parts = [NAMES[c.car], months, fmt(c.km) + " km a month"];
    parts = parts.concat(c.extras.length ? c.extras.map(function (x) { return EXTRA_NAMES[x]; }) : ["standard cover"]);
    var summary = parts.join(", ") + ".";
    outTotalLabel.textContent = "Total over " + months;
    outTotal.textContent = "KWD " + fmt(c.total);
    outSummary.textContent = summary;
    qdSummary.textContent = summary + " KWD " + fmt(c.monthly) + " a month, deposit KWD 100.";
    if (animate && !instant) {
      gsap.to(shown, { v: c.monthly, duration: 0.7, ease: "power3.out", overwrite: true, onUpdate: function () { setNum(shown.v); } });
      gsap.fromTo(outNum, { y: -8 }, { y: 0, duration: 0.45, ease: "power3.out", overwrite: "auto" });
    } else {
      shown.v = c.monthly;
      setNum(c.monthly);
    }
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () {
      outLive.textContent = "KWD " + fmt(c.monthly) + " a month. Total KWD " + fmt(c.total) + " over " + months + ".";
    }, instant ? 0 : 450);
  }
  form.addEventListener("change", function () { updateCalc(false); });
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  function setRadio(name, value) {
    var r = form.querySelector("input[name=" + name + "][value='" + value + "']");
    if (r && !r.checked) { r.checked = true; updateCalc(false); }
  }
  updateCalc(true);

  /* ---------- Tabs (roving tabindex, arrow keys) ---------- */
  var tabs = $$("[role=tab]");
  function selectTab(i, focus) {
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
      if (on && focus) t.focus();
      if (on && animate && p) gsap.fromTo(p.querySelectorAll("li"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "power2.out", overwrite: true });
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(i, false); });
    t.addEventListener("keydown", function (e) {
      var n = tabs.length, k = e.key, to = -1;
      if (k === "ArrowRight" || k === "ArrowDown") to = (i + 1) % n;
      else if (k === "ArrowLeft" || k === "ArrowUp") to = (i - 1 + n) % n;
      else if (k === "Home") to = 0;
      else if (k === "End") to = n - 1;
      if (to > -1) { e.preventDefault(); selectTab(to, true); }
    });
  });
  function tabByName(name) {
    var idx = tabs.findIndex(function (t) { return t.id === "tab-" + name; });
    if (idx > -1) selectTab(idx, false);
  }

  /* ---------- In-page links ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a[href^='#']") : null;
    if (!a) return;
    var id = a.getAttribute("href");
    var target = id === "#" ? null : document.getElementById(id.slice(1));
    if (id !== "#top" && !target) return;
    e.preventDefault();
    closeMenu(false);
    if (a.dataset.car) setRadio("car", a.dataset.car);
    if (a.dataset.term) setRadio("term", a.dataset.term);
    if (a.dataset.tab) tabByName(a.dataset.tab);
    scrollToEl(target);
    if (target && id !== "#top") {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });

  /* ---------- Dialogs ---------- */
  var opener = null;
  $$("[data-open]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = document.getElementById(b.getAttribute("data-open"));
      if (!d || typeof d.showModal !== "function") return;
      opener = b;
      d.showModal();
      if (lenis) lenis.stop();
      if (animate) gsap.fromTo(d, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.35, ease: "power3.out" });
    });
  });
  $$("dialog.dlg").forEach(function (d) {
    d.setAttribute("data-lenis-prevent", "");
    d.addEventListener("close", function () {
      if (lenis) lenis.start();
      if (opener) { opener.focus(); opener = null; }
    });
    d.addEventListener("click", function (e) {
      if (e.target === d) d.close();
      if (e.target.closest && e.target.closest("[data-close]")) d.close();
    });
    var f = $("form", d);
    if (f) f.addEventListener("submit", function () { setTimeout(function () { d.close(); }, 120); });
  });

  /* ---------- FAQ: soft fade for the answer (motion only) ---------- */
  $$("details.qa").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open && animate) gsap.fromTo($(".qa-a", d), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
    });
  });

  /* ---------- Scroll and entrance motion ---------- */
  if (animate) {
    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      // Hero
      gsap.fromTo(".hero-img", { scale: 1.06 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      gsap.to("[data-hero-fade]", { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, delay: 0.35 });
      var h1 = $("[data-split]");
      document.fonts.ready.then(function () {
        SplitText.create(h1, {
          type: "lines,words",
          mask: "lines",
          autoSplit: true,
          onSplit: function (self) {
            gsap.set(h1, { opacity: 1 });
            return gsap.from(self.lines, { yPercent: 110, duration: 1.05, ease: "power4.out", stagger: 0.1 });
          }
        });
      });

      // Headings and ledes
      $$("[data-reveal]").forEach(function (el) {
        gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });

      // Cards and list items, staggered as they enter
      ScrollTrigger.batch("[data-stagger]", {
        start: "top 90%",
        once: true,
        onEnter: function (batch) { gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.08, overwrite: true }); }
      });

      // Image reveals: a solid curtain slides away while the photo settles
      $$(".reveal-img").forEach(function (fig) {
        var c = $(".curtain", fig), img = $("img", fig);
        var tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 82%", once: true } });
        tl.to(c, { scaleX: 0, duration: 1.1, ease: "power4.inOut" })
          .fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.6, ease: "power3.out", immediateRender: false }, 0);
      });

      // Price board numbers count up once
      $$(".tile .num[data-count]").forEach(function (el) {
        var end = +el.getAttribute("data-count");
        var o = { v: 0 };
        if (el.getBoundingClientRect().top > window.innerHeight) el.textContent = "0";
        ScrollTrigger.create({
          trigger: el, start: "top 92%", once: true,
          onEnter: function () {
            gsap.to(o, { v: end, duration: 1.2, ease: "power2.out", onUpdate: function () { el.textContent = Math.round(o.v); }, onComplete: function () { el.textContent = end; } });
          }
        });
      });

      // Map pins drop in, one after another
      gsap.fromTo("[data-pin]", { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, {
        opacity: 1, scale: 1, duration: 0.55, ease: "back.out(2)", stagger: 0.12,
        scrollTrigger: { trigger: ".map", start: "top 78%", once: true }
      });

      // Steps progress bar
      gsap.to(".steps-bar", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".steps-list", start: "top 80%", end: "bottom 55%", scrub: 0.6 } });

      // Lifestyle band: gentle parallax inside its frame
      gsap.fromTo(".band-img", { yPercent: -5, scale: 1.12 }, {
        yPercent: 5, scale: 1.12, ease: "none",
        scrollTrigger: { trigger: ".band", start: "top bottom", end: "bottom top", scrub: true }
      });
    });
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  }

  window.__sanboukReady = true;
})();
