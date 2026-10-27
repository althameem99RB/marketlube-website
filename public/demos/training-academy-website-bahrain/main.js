/* Fasht Institute: concept build by Marketlube (27 Oct 2026). Fictional brand. */
(function () {
  "use strict";
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (!hasGsap) root.classList.remove("js-motion");
  var motionOn = function () { return hasGsap && root.classList.contains("js-motion"); };

  var hdr = $(".hdr");
  var offset = function () {
    var bar = parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34;
    return bar + (hdr ? hdr.offsetHeight : 68) + 8;
  };

  function go(target, focusEl) {
    if (!target) return;
    if (window.lenis) window.lenis.scrollTo(target, { offset: -offset(), duration: 1.1 });
    else {
      var y = target.getBoundingClientRect().top + window.scrollY - offset();
      window.scrollTo({ top: y, behavior: motionOn() ? "smooth" : "auto" });
    }
    var f = focusEl || target;
    if (!focusEl && !f.hasAttribute("tabindex")) f.setAttribute("tabindex", "-1");
    setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, window.lenis ? 650 : 0);
  }

  /* ---------- Mobile menu ---------- */
  var mbtn = $(".menu-btn"), menu = $("#menu"), mlabel = $(".menu-btn__label");
  function menuOpen() { return mbtn && mbtn.getAttribute("aria-expanded") === "true"; }
  function openMenu() {
    menu.hidden = false;
    mbtn.setAttribute("aria-expanded", "true");
    mlabel.textContent = "Close";
    document.body.classList.add("menu-open");
    if (window.lenis) window.lenis.stop();
    if (motionOn()) gsap.from($$("li, .menu__foot", menu), { opacity: 0, y: 18, duration: 0.45, stagger: 0.04, ease: "power3.out", clearProps: "opacity,transform" });
    var first = $("a", menu);
    if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    menu.hidden = true;
    mbtn.setAttribute("aria-expanded", "false");
    mlabel.textContent = "Menu";
    document.body.classList.remove("menu-open");
    if (window.lenis) window.lenis.start();
    if (returnFocus) mbtn.focus();
  }
  if (mbtn && menu) {
    mbtn.addEventListener("click", function () { menuOpen() ? closeMenu(true) : openMenu(); });
    document.addEventListener("keydown", function (e) {
      if (!menuOpen()) return;
      if (e.key === "Escape") { e.preventDefault(); closeMenu(true); return; }
      if (e.key === "Tab") {
        var f = [mbtn].concat($$("a, button", menu));
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.addEventListener("resize", function () { if (menuOpen() && window.innerWidth > 1060) closeMenu(false); });
  }

  /* ---------- In-page links (offset for the bar and header) ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    if (a.hasAttribute("data-goto-track")) setFilter(a.getAttribute("data-goto-track"));
    if (menuOpen()) closeMenu(false);
    if (id === "top") {
      if (window.lenis) window.lenis.scrollTo(0, { duration: 1.1 }); else window.scrollTo({ top: 0, behavior: motionOn() ? "smooth" : "auto" });
      var logo = $(".logo"); if (logo) setTimeout(function () { logo.focus({ preventScroll: true }); }, 50);
      return;
    }
    go(t);
  });

  /* ---------- Course filter (GSAP Flip) ---------- */
  var cards = $$(".course"), flipEls = $$("#course-list > li"), pills = $$(".pill[data-filter]"), countEl = $("#course-count");
  function setFilter(f) {
    pills.forEach(function (p) { p.setAttribute("aria-pressed", String(p.getAttribute("data-filter") === f)); });
    var useFlip = motionOn() && window.Flip;
    var state = useFlip ? Flip.getState(flipEls) : null;
    var n = 0;
    cards.forEach(function (c) {
      var on = f === "all" || c.getAttribute("data-track") === f;
      c.classList.toggle("is-out", !on);
      if (on) n++;
    });
    if (countEl) countEl.textContent = n + (n === 1 ? " course" : " courses") + " shown";
    if (useFlip) {
      Flip.from(state, {
        duration: 0.6, ease: "power3.inOut", absolute: true, scale: false,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, delay: 0.15, clearProps: "opacity,transform" }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.3 }); },
        onComplete: function () { gsap.set(flipEls, { clearProps: "transform,opacity" }); ScrollTrigger.refresh(); }
      });
    }
  }
  pills.forEach(function (p) { p.addEventListener("click", function () { setFilter(p.getAttribute("data-filter")); }); });

  /* ---------- Timetable: month tabs and format toggle ---------- */
  var tabs = $$('.tabs [role="tab"]');
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
  var segs = $$(".seg [data-format]");
  var ttStatus = $("#tt-status"), ttEmpty = $("#tt-empty");
  var fmt = "all", cur = 0;
  var fmtLabel = { all: "", classroom: ", classroom in Manama", online: ", live online" };

  function applyFormat(animate) {
    var p = panels[cur];
    var rows = $$("tbody tr", p), shown = [];
    rows.forEach(function (r) {
      var on = fmt === "all" || r.getAttribute("data-format") === fmt;
      r.hidden = !on;
      if (on) shown.push(r);
    });
    var table = $("table", p);
    table.hidden = shown.length === 0;
    ttEmpty.hidden = shown.length !== 0;
    var month = p.getAttribute("data-month");
    ttStatus.textContent = shown.length
      ? shown.length + (shown.length === 1 ? " start date" : " start dates") + " in " + month + fmtLabel[fmt]
      : "No start dates in " + month + fmtLabel[fmt];
    if (animate && motionOn() && shown.length) {
      gsap.fromTo(shown, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "opacity,transform" });
    }
  }
  function selectTab(i, focus) {
    cur = i;
    tabs.forEach(function (t, j) {
      var on = j === i;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    applyFormat(true);
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(i, false); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = tabs.length, to = null;
      if (k === "ArrowRight") to = (i + 1) % n;
      else if (k === "ArrowLeft") to = (i - 1 + n) % n;
      else if (k === "Home") to = 0;
      else if (k === "End") to = n - 1;
      if (to !== null) { e.preventDefault(); selectTab(to, true); }
    });
  });
  segs.forEach(function (b) {
    b.addEventListener("click", function () {
      fmt = b.getAttribute("data-format");
      segs.forEach(function (s) { s.setAttribute("aria-pressed", String(s === b)); });
      applyFormat(true);
    });
  });
  if (panels.length) applyFormat(false);

  /* ---------- Enquiry form helpers ---------- */
  var form = $("#enquiry-form");
  var fName = $("#f-name"), fTrack = $("#f-track"), fFormat = $("#f-format"), fCourse = $("#f-course"), fMsg = $("#f-msg");
  var fLearnWrap = $("#f-learners-wrap"), fLearners = $("#f-learners");
  var radios = $$('input[name="for"]');
  function setFor(v) {
    radios.forEach(function (r) { r.checked = r.value === v; });
    fLearnWrap.hidden = v !== "team";
  }
  radios.forEach(function (r) { r.addEventListener("change", function () { if (r.checked) setFor(r.value); }); });

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".hold");
    if (!b) return;
    fCourse.value = b.getAttribute("data-course") + ", starting " + b.getAttribute("data-date");
    fTrack.value = b.getAttribute("data-track");
    fFormat.value = b.getAttribute("data-fmt");
    setFor("myself");
    go(form, fName);
  });

  /* ---------- Team fee estimate ---------- */
  var eSel = $("#est-course"), eRange = $("#est-range"), eNum = $("#est-n");
  var ePP = $("#est-pp"), eRate = $("#est-rate"), eTotal = $("#est-total"), eCount = $("#est-count"), eCohort = $("#est-cohort");
  var money, liveT, eLive = $("#est-live");
  try { money = new Intl.NumberFormat("en-BH", { style: "currency", currency: "BHD", minimumFractionDigits: 3, maximumFractionDigits: 3 }); }
  catch (err) { money = { format: function (v) { return "BHD " + v.toFixed(3); } }; }
  var bhd = function (v) { return money.format(v); };
  var clampN = function (v) { v = parseInt(v, 10); if (isNaN(v)) v = 1; return Math.min(40, Math.max(1, v)); };
  function calc(n, quiet) {
    var fee = parseFloat(eSel.value);
    var d = n >= 10 ? 0.15 : n >= 5 ? 0.1 : 0;
    var each = fee * (1 - d);
    ePP.textContent = bhd(fee);
    eRate.textContent = d ? Math.round(d * 100) + " percent off, " + bhd(each) + " each" : "Applies from 5 learners";
    eTotal.textContent = bhd(each * n);
    eCount.parentNode.firstChild.nodeValue = "Total for ";
    eCount.textContent = n;
    eCount.nextSibling.nodeValue = n === 1 ? " learner" : " learners";
    eCohort.hidden = n < 12;
    eRange.style.setProperty("--p", ((n - 1) / 39) * 100 + "%");
    clearTimeout(liveT);
    if (!quiet) liveT = setTimeout(function () { if (eLive) eLive.textContent = "Total for " + n + (n === 1 ? " learner: " : " learners: ") + bhd(each * n) + (d ? ", " + Math.round(d * 100) + " percent off" : ""); }, 450);
  }
  if (eSel) {
    eRange.addEventListener("input", function () { var n = clampN(eRange.value); eNum.value = n; calc(n); });
    eNum.addEventListener("input", function () { if (eNum.value === "") return; var n = clampN(eNum.value); eRange.value = n; calc(n); });
    eNum.addEventListener("change", function () { var n = clampN(eNum.value); eNum.value = n; eRange.value = n; calc(n); });
    eSel.addEventListener("change", function () { calc(clampN(eNum.value)); });
    calc(clampN(eNum.value), true);
    $("#est-cta").addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var n = clampN(eNum.value);
      var name = eSel.options[eSel.selectedIndex].text.split(",")[0];
      setFor("team");
      fLearners.value = n;
      fTrack.value = "team";
      fCourse.value = name + ", private cohort";
      if (!fMsg.value) fMsg.value = "We would like a proposal for " + n + " learners on " + name + ".";
      go(form, fName);
    });
  }

  /* ---------- Motion ---------- */
  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  if (window.Flip) gsap.registerPlugin(Flip);

  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    root.classList.add("js-motion");

    var lenis = null, raf = null;
    if (window.Lenis) {
      lenis = new Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      raf = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    /* Hero */
    var tl = gsap.timeline({ delay: 0.05 });
    tl.fromTo(".hero__media img", { scale: 1.06 }, { scale: 1, duration: 1.8, ease: "power3.out" }, 0)
      .to("[data-hero]", { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, 0.3);

    var title = $(".hero__title");
    var showTitle = function () {
      if (!window.SplitText) { gsap.to(title, { opacity: 1, duration: 0.6 }); return; }
      SplitText.create(title, {
        type: "lines,words", mask: "lines", autoSplit: true, linesClass: "split-line",
        onSplit: function (self) {
          gsap.set(title, { opacity: 1 });
          return gsap.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.1, ease: "power4.out", delay: 0.12 });
        }
      });
    };
    var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1800); })]).then(showTitle);

    /* Text and block reveals */
    ScrollTrigger.batch("[data-r]", {
      start: "top 90%", once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }); }
    });

    /* Image reveals: clip from the bottom, settle the scale */
    $$("[data-img]").forEach(function (f) {
      var img = $("img", f);
      gsap.timeline({ scrollTrigger: { trigger: f, start: "top 88%", once: true } })
        .to(f, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" })
        .fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
    });

    /* Course cards, staggered */
    gsap.from("#course-list > li:not(.is-out)", {
      opacity: 0, y: 30, duration: 0.8, stagger: 0.06, ease: "power3.out", clearProps: "opacity,transform",
      scrollTrigger: { trigger: "#course-list", start: "top 88%", once: true }
    });

    return function () {
      if (lenis) { gsap.ticker.remove(raf); lenis.destroy(); }
      window.lenis = null;
      root.classList.remove("js-motion");
    };
  });

  /* Exam rail: a crimson line that draws once when the rail comes into view (a timed tween, so a fast scroll never leaves it half drawn) */
  mm.add({
    desk: "(min-width: 1000px) and (prefers-reduced-motion: no-preference)",
    mob: "(max-width: 999px) and (prefers-reduced-motion: no-preference)"
  }, function (ctx) {
    var desk = ctx.conditions.desk;
    var from = desk ? { scaleX: 0 } : { scaleY: 0 };
    var to = desk ? { scaleX: 1 } : { scaleY: 1 };
    to.ease = "power2.inOut";
    to.duration = desk ? 1.6 : 2.2;
    to.scrollTrigger = { trigger: ".rail", start: desk ? "top 75%" : "top 70%", once: true };
    gsap.fromTo(".rail__fill", from, to);
  });
})();
