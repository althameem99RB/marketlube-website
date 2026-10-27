/* Lanternfield International School: concept build by Marketlube (27 Oct 2026). Fictional brand. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var hasGsap = typeof window.gsap !== "undefined";
  var motionOK = doc.classList.contains("motion");
  if (motionOK && !hasGsap) doc.classList.add("no-anim");
  var lenis = null;
  var aed = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 });
  var money = function (n) { return "AED " + aed.format(Math.round(n)); };
  var DAY = 86400000;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var parseDay = function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var longDate = function (d) { return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }); };

  /* Header hairline */
  var head = $(".site-head");
  var onScrollHead = function () { head.classList.toggle("scrolled", window.scrollY > 8); };
  window.addEventListener("scroll", onScrollHead, { passive: true });
  onScrollHead();

  /* Mobile menu */
  var menuBtn = $(".menu-btn");
  var menu = $("#menu");
  function trapKeys(e) {
    if (e.key === "Escape") { closeMenu(true); return; }
    if (e.key !== "Tab") return;
    var items = [menuBtn].concat($$("a, button", menu));
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.textContent = "Close";
    document.body.classList.add("menu-open");
    if (lenis) lenis.stop();
    document.addEventListener("keydown", trapKeys);
    var a = $("a", menu); if (a) a.focus();
  }
  function closeMenu(returnFocus) {
    if (menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
    document.body.classList.remove("menu-open");
    if (lenis) lenis.start();
    document.removeEventListener("keydown", trapKeys);
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { if (menu.hidden) openMenu(); else closeMenu(true); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { closeMenu(false); }); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1200) closeMenu(false); });

  /* In-page links: smooth with Lenis, native otherwise (scroll-padding handles the offset) */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !lenis) return;
    var id = a.getAttribute("href");
    var t = id === "#top" ? document.body : $(id);
    if (!t) return;
    e.preventDefault();
    var off = -((parseFloat(getComputedStyle(doc).getPropertyValue("--mlc-h")) || 34) + head.offsetHeight + 12);
    lenis.scrollTo(id === "#top" ? 0 : t, { offset: off, duration: 1.2 });
    if (id !== "#top") { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
  });

  /* Curriculum tabs */
  var tabs = $$('[role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
    var panel = document.getElementById(tab.getAttribute("aria-controls"));
    if (hasGsap && motionOK && panel) {
      var img = $("img", panel), copy = $(".panel-copy", panel);
      gsap.fromTo(img, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power2.out", overwrite: true });
      gsap.fromTo(copy, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", overwrite: true });
    }
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t, false); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = tabs[(i + 1) % tabs.length];
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === "Home") n = tabs[0];
      else if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* Admissions journey: place "you are here" from today's date */
  var journey = $(".journey");
  var steps = $$(".step");
  var mark = $("#now-mark");
  var note = $("#now-note");
  var track = $(".track");
  var prog = 0;
  var starts = steps.map(function (s) { return parseDay(s.getAttribute("data-start")); });
  var endDay = parseDay(steps[steps.length - 1].getAttribute("data-end"));
  var cur = -1;
  starts.forEach(function (d, i) { if (today >= d) cur = i; });
  steps.forEach(function (s, i) {
    s.classList.toggle("is-past", i < cur);
    s.classList.toggle("is-current", i === cur);
    s.classList.toggle("is-next", i === cur + 1);
  });
  if (cur === -1) {
    var days = Math.round((starts[0] - today) / DAY);
    note.textContent = "Today is " + longDate(today) + ". Applications for August 2027 open on 1 November 2026, " + (days === 1 ? "tomorrow." : "in " + days + " days.");
  } else if (today > endDay) {
    note.textContent = "Today is " + longDate(today) + ". The August 2027 intake has started. Ask us about places for this year and next.";
  } else {
    note.textContent = "Today is " + longDate(today) + ". We are at step " + (cur + 1) + ": " + $("h3", steps[cur]).textContent.toLowerCase() + ".";
  }
  function placeMark() {
    var horiz = window.matchMedia("(min-width: 900px)").matches;
    var tr = track.getBoundingClientRect();
    var len = horiz ? tr.width : tr.height;
    var centres = steps.map(function (s) {
      var r = $(".step-n", s).getBoundingClientRect();
      return horiz ? r.left + r.width / 2 - tr.left : r.top + r.height / 2 - tr.top;
    });
    var pos;
    if (cur === -1) pos = Math.max(0, centres[0] - 30);
    else {
      var a = centres[cur];
      var b = cur < steps.length - 1 ? centres[cur + 1] : len;
      var from = starts[cur];
      var to = cur < steps.length - 1 ? starts[cur + 1] : endDay;
      var f = Math.min(1, Math.max(0, (today - from) / (to - from || 1)));
      pos = a + (b - a) * f;
    }
    mark.style.setProperty("--pos", pos + "px");
    prog = len ? pos / len : 0;
    if (!journey.dataset.animating) journey.style.setProperty("--prog", prog);
  }
  placeMark();
  window.addEventListener("resize", placeMark);

  /* Fee calculator */
  var FEES = [["FS1", 42500], ["FS2", 44000], ["Year 1", 51500], ["Year 2", 51500], ["Year 3", 55800], ["Year 4", 55800], ["Year 5", 55800], ["Year 6", 55800], ["Year 7", 63900], ["Year 8", 63900], ["Year 9", 63900], ["Year 10", 69400], ["Year 11", 69400], ["Year 12", 77800], ["Year 13", 77800]];
  var rows = $("#child-rows");
  var addBtn = $("#add-child");
  var zone = $("#calc-zone");
  var MAX = 4;
  var uid = 0;
  function addChild(def) {
    uid += 1;
    var row = document.createElement("div");
    row.className = "child-row";
    var id = "child-y-" + uid;
    row.innerHTML = '<span class="child-n" aria-hidden="true"></span><label class="sr-only" for="' + id + '"></label><select id="' + id + '">' +
      FEES.map(function (f, i) { return '<option value="' + i + '"' + (i === def ? " selected" : "") + ">" + f[0] + " (AED " + aed.format(f[1]) + ")</option>"; }).join("") +
      '</select><button type="button" class="child-x" aria-label="Remove this child">×</button>';
    rows.appendChild(row);
    $("select", row).addEventListener("change", calc);
    $(".child-x", row).addEventListener("click", function () { row.remove(); renumber(); calc(); addBtn.focus(); });
    renumber();
    calc();
  }
  function renumber() {
    var list = $$(".child-row", rows);
    list.forEach(function (r, i) {
      $(".child-n", r).textContent = i + 1;
      $("label", r).textContent = "Year group of child " + (i + 1);
      $(".child-x", r).hidden = list.length === 1;
      $(".child-x", r).setAttribute("aria-label", "Remove child " + (i + 1));
    });
    addBtn.disabled = list.length >= MAX;
    addBtn.textContent = list.length >= MAX ? "Four children is the most this tool adds" : "Add another child";
  }
  function calc() {
    var sel = $$(".child-row select", rows);
    var tuition = 0, disc = 0;
    sel.forEach(function (s, i) {
      var fee = FEES[+s.value][1];
      tuition += fee;
      if (i === 1) disc += fee * 0.05;
      if (i >= 2) disc += fee * 0.1;
    });
    var bus = (+zone.value) * sel.length;
    var perTerm = ($('input[name="per"]:checked') || {}).value === "term";
    var k = perTerm ? 1 / 3 : 1;
    var total = tuition - disc + bus;
    $("#o-tuition").textContent = money(tuition * k);
    $("#o-disc").textContent = disc ? "−" + money(disc * k) : "AED 0";
    $("#o-bus").textContent = money(bus * k);
    $("#o-label").textContent = perTerm ? "Total per term" : "Total per year";
    $("#o-total").textContent = money(total * k);
    $("#o-alt").textContent = perTerm ? "That is " + money(total) + " for the year, over three terms." : "That is " + money(total / 3) + " a term, over three terms.";
  }
  addBtn.addEventListener("click", function () { addChild(0); var s = $$(".child-row select", rows).pop(); if (s) s.focus(); });
  zone.addEventListener("change", calc);
  $$('input[name="per"]').forEach(function (r) { r.addEventListener("change", calc); });
  $("#calc").addEventListener("submit", function (e) { e.preventDefault(); });
  addChild(4);

  /* Events filter */
  var chips = $$(".chip");
  var evs = $$(".ev");
  var evCount = $("#ev-count");
  chips.forEach(function (c) {
    c.addEventListener("click", function () {
      var f = c.getAttribute("data-filter");
      chips.forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); });
      var shown = [];
      evs.forEach(function (ev) {
        var on = f === "all" || (" " + ev.getAttribute("data-tags") + " ").indexOf(" " + f + " ") > -1;
        ev.hidden = !on;
        if (on) shown.push(ev);
      });
      $("#ev-empty").hidden = shown.length > 0;
      evCount.textContent = shown.length + (shown.length === 1 ? " event shown" : " events shown");
      if (hasGsap && motionOK && shown.length) gsap.fromTo(shown, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "power2.out", overwrite: true });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });
  $$(".ev-add").forEach(function (b) {
    b.addEventListener("click", function () { if (window.MLConcept) window.MLConcept.note(); });
  });

  /* Tour dates: the next six Tuesdays and Thursdays from 3 November 2026 or today, whichever is later */
  (function () {
    var first = new Date(2026, 10, 3);
    var d = today > first ? new Date(today.getTime() + DAY) : first;
    if (d.getTime() === first.getTime()) return;
    var sel = $("#t-date"), out = [];
    while (out.length < 6) {
      if (d.getDay() === 2 || d.getDay() === 4) out.push(d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).replace(",", ""));
      d = new Date(d.getTime() + DAY);
    }
    sel.innerHTML = out.map(function (t) { return "<option>" + t + "</option>"; }).join("");
  })();

  /* Motion */
  if (!hasGsap || !motionOK) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    if (typeof window.Lenis !== "undefined") {
      lenis = new Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      var tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    var heroBits = $$("[data-hero]");
    var heroImg = $(".hero-photo img");
    gsap.to(heroImg, { scale: 1, duration: 1.8, ease: "power3.out" });

    var once = function (el, vars, start) {
      vars.scrollTrigger = { trigger: el, start: start || "top 90%", once: true };
      return gsap.to(el, vars);
    };

    function splitHeads() {
      var h1 = $(".hero-title");
      var reveal = function (el, delay, trigger) {
        gsap.set(el, { visibility: "visible" });
        if (!window.SplitText) { gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }); return; }
        SplitText.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) {
            var v = { yPercent: 110, duration: 1, stagger: 0.09, ease: "power4.out", delay: delay || 0 };
            if (trigger) v.scrollTrigger = { trigger: el, start: "top 90%", once: true };
            return gsap.from(self.lines, v);
          }
        });
      };
      reveal(h1, 0.1, false);
      gsap.to(heroBits, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, delay: 0.35, ease: "power3.out" });
      $$("[data-split]").forEach(function (el) { reveal(el, 0, true); });
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(splitHeads); else splitHeads();

    $$("[data-reveal]").forEach(function (el) { once(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }); });
    $$("[data-stagger]").forEach(function (list) {
      gsap.to(list.children, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: list, start: "top 88%", once: true } });
    });
    $$("[data-curtain]").forEach(function (fig) {
      var c = $(".curtain", fig), img = $("img", fig);
      var tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 85%", once: true } });
      tl.to(c, { scaleY: 0, duration: 1.1, ease: "power3.inOut" }).from(img, { scale: 1.14, duration: 1.6, ease: "power3.out" }, 0);
    });
    journey.dataset.animating = "1";
    journey.style.setProperty("--prog", 0);
    gsap.to(journey, {
      "--prog": function () { return prog; }, duration: 1.4, ease: "power2.inOut",
      scrollTrigger: { trigger: journey, start: "top 75%", once: true },
      onComplete: function () { delete journey.dataset.animating; }
    });
    gsap.from(mark, { scale: 0, duration: 0.6, ease: "back.out(2)", scrollTrigger: { trigger: journey, start: "top 75%", once: true }, delay: 1.1 });

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });

    return function () {
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = undefined; }
      doc.classList.add("no-anim");
    };
  });
})();
