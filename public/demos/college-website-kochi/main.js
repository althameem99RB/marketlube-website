/* Ilanchira College of Arts and Science: concept build by Marketlube (27 Oct 2026). */
(function () {
  "use strict";
  var d = document;
  var root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var refresh = function () { if (hasGsap) window.ScrollTrigger.refresh(); };
  var inr = function (n) { return "₹" + Number(n).toLocaleString("en-IN"); };

  /* Header: solid once the page moves */
  var head = $(".site-head");
  var onScroll = function () { head.classList.toggle("is-solid", window.scrollY > 24); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  var menuBtn = $(".menu-btn");
  var menu = $("#menu");
  var menuLabel = $(".menu-label");
  function menuOpen() { return menuBtn.getAttribute("aria-expanded") === "true"; }
  function setMenu(open, restoreFocus) {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuLabel.textContent = open ? "Close" : "Menu";
    menu.hidden = !open;
    root.classList.toggle("menu-open", open);
    d.body.style.overflow = open ? "hidden" : "";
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
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener("resize", function () { if (menuOpen() && window.innerWidth >= 1080) setMenu(false, false); });

  /* In-page links: close the menu, and let Lenis do the scroll when it is on */
  d.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href");
    var target = id.length > 1 ? d.getElementById(id.slice(1)) : null;
    if (menuOpen()) setMenu(false, false);
    if (id === "#top") target = d.body;
    if (!target) return;
    if (window.lenis) {
      e.preventDefault();
      var off = -((parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34) + head.offsetHeight + 8);
      window.lenis.scrollTo(id === "#top" ? 0 : target, { offset: off, duration: 1.2 });
      if (history.replaceState) history.replaceState(null, "", id);
    }
    if (id === "#main" || id === "#top") return;
    var focusTarget = target.querySelector("h2, h1");
    if (focusTarget) { focusTarget.setAttribute("tabindex", "-1"); focusTarget.focus({ preventScroll: true }); }
  });

  /* Kit note for the prospectus button */
  $$("[data-concept-note]").forEach(function (b) {
    b.addEventListener("click", function () { if (window.MLConcept) window.MLConcept.note(); });
  });

  /* Notices filter. On phones the board scrolls sideways, so it joins the tab order there */
  var board = $("#board");
  var phone = window.matchMedia("(max-width: 759px)");
  var syncBoard = function () { if (phone.matches) board.setAttribute("tabindex", "0"); else board.removeAttribute("tabindex"); };
  syncBoard();
  if (phone.addEventListener) phone.addEventListener("change", syncBoard);
  var noteChips = $$(".notices .chip");
  var notes = $$(".note");
  noteChips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var cat = chip.getAttribute("data-cat");
      noteChips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      var shown = 0;
      notes.forEach(function (n) {
        var on = cat === "all" || n.getAttribute("data-cat") === cat;
        n.hidden = !on;
        if (on) shown++;
      });
      $(".board-empty").hidden = shown > 0;
      $("#board-hint").hidden = shown < 2;
      board.scrollLeft = 0;
      if (hasGsap) window.gsap.set(notes, { opacity: 1, y: 0 });
      refresh();
    });
  });

  /* Programme finder */
  var rows = $$(".prog");
  var levelInputs = $$('input[name="level"]');
  var streamChips = $$(".stream-chips .chip");
  var q = $("#prog-q");
  var count = $("#prog-count");
  var empty = $("#prog-empty");
  var touched = false;
  function filterProgrammes() {
    var level = (levelInputs.filter(function (i) { return i.checked; })[0] || {}).value || "all";
    var streams = streamChips.filter(function (c) { return c.getAttribute("aria-pressed") === "true"; }).map(function (c) { return c.getAttribute("data-stream"); });
    var term = (q.value || "").trim().toLowerCase();
    var shown = 0;
    rows.forEach(function (r) {
      var name = $(".p-name", r).textContent.toLowerCase() + " " + r.getAttribute("data-stream");
      var ok = (level === "all" || r.getAttribute("data-level") === level) &&
        (!streams.length || streams.indexOf(r.getAttribute("data-stream")) > -1) &&
        (!term || name.indexOf(term) > -1);
      r.hidden = !ok;
      if (ok) shown++;
    });
    count.textContent = shown === 18 ? "Showing all 18 programmes" : "Showing " + shown + (shown === 1 ? " programme" : " programmes") + " of 18";
    empty.hidden = shown > 0;
    if (!touched && hasGsap) { touched = true; window.gsap.set(rows, { opacity: 1, y: 0 }); }
    refresh();
  }
  levelInputs.forEach(function (i) { i.addEventListener("change", filterProgrammes); });
  streamChips.forEach(function (c) {
    c.addEventListener("click", function () {
      c.setAttribute("aria-pressed", String(c.getAttribute("aria-pressed") !== "true"));
      filterProgrammes();
    });
  });
  q.addEventListener("input", filterProgrammes);
  $("#prog-reset").addEventListener("click", function () {
    levelInputs[0].checked = true;
    streamChips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
    q.value = "";
    filterProgrammes();
    q.focus();
  });
  $$(".prog-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      d.getElementById(btn.getAttribute("aria-controls")).hidden = !open;
      refresh();
    });
  });

  /* Fee view: per year or whole course */
  var feeCol = $("#fee-col");
  var feeBasis = $("#fee-basis");
  $$('input[name="feeview"]').forEach(function (i) {
    i.addEventListener("change", function () {
      var whole = i.value === "course" && i.checked;
      feeCol.textContent = whole ? "Whole course" : "Per year";
      feeBasis.textContent = whole
        ? "Undergraduate totals are for the four-year honours route. Leave with a degree after three years and you pay for three. Postgraduate totals cover two years."
        : "Figures are per academic year, tuition plus fixed charges.";
      $$(".fee-table tbody tr").forEach(function (tr) {
        var fee = +tr.getAttribute("data-fee");
        var yrs = +tr.getAttribute("data-years");
        var cell = $(".fee-v", tr);
        cell.textContent = inr(whole ? fee * yrs : fee);
        cell.classList.remove("flash");
        void cell.offsetWidth;
        cell.classList.add("flash");
      });
    });
  });

  /* Admissions timeline status, worked out from today's date */
  var now = new Date();
  var parse = function (s, endOfDay) {
    if (s.indexOf("T") > -1) return new Date(s + ":00");
    var p = s.split("-");
    return endOfDay ? new Date(+p[0], +p[1] - 1, +p[2], 23, 59, 59) : new Date(+p[0], +p[1] - 1, +p[2]);
  };
  var nextMarked = false;
  $$(".tl-step").forEach(function (step) {
    var start = parse(step.getAttribute("data-start"), false);
    var end = parse(step.getAttribute("data-end"), true);
    var label = $(".tl-status", step);
    step.classList.remove("is-open", "is-closed", "is-next");
    if (now < start) {
      label.textContent = "Upcoming";
      if (!nextMarked) { step.classList.add("is-next"); nextMarked = true; }
    } else if (now <= end) { label.textContent = "Open now"; step.classList.add("is-open"); nextMarked = true; }
    else { label.textContent = "Closed"; step.classList.add("is-closed"); }
  });

  /* Days until applications open */
  var openDay = new Date(2027, 4, 12);
  var closeAt = new Date(2027, 5, 10, 17, 0, 0);
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var days = Math.round((openDay - today) / 86400000);
  var cta = $("#cta-days");
  if (days > 1) cta.textContent = "That is " + days + " days from today.";
  else if (days === 1) cta.textContent = "That is tomorrow.";
  else if (now < closeAt) cta.textContent = "Applications are open now, until 10 June at 5 pm.";
  else cta.textContent = "Applications for 2027 have closed. The 2028 dates follow in April.";

  /* Documents checklist, saved in this browser only */
  var KEY = "ilanchira-docs-2027";
  var boxes = $$(".docs-list input");
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { saved = {}; }
  function updateDocs() {
    var n = boxes.filter(function (b) { return b.checked; }).length;
    $("#docs-count").textContent = n + " of " + boxes.length + " ready";
    $("#docs-bar").style.transform = "scaleX(" + n / boxes.length + ")";
  }
  boxes.forEach(function (b) {
    b.checked = !!saved[b.getAttribute("data-doc")];
    b.addEventListener("change", function () {
      saved[b.getAttribute("data-doc")] = b.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
      updateDocs();
    });
  });
  updateDocs();

  /* Motion */
  if (!hasGsap) { root.classList.remove("motion"); return; }
  var gsap = window.gsap;
  var ST = window.ScrollTrigger;
  if (window.SplitText) gsap.registerPlugin(ST, window.SplitText); else gsap.registerPlugin(ST);

  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    window.__ilcMotion = true;
    root.classList.add("motion");

    var lenis = null;
    var tick = null;
    if (typeof window.Lenis !== "undefined") {
      lenis = new window.Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ST.update);
      tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    /* Hero: headline lines rise out of masks, picture settles */
    var h1 = $(".hero-title");
    gsap.from(".hero-img", { scale: 1.1, duration: 2.2, ease: "power3.out" });
    var fontsReady = Promise.race([
      d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve(),
      new Promise(function (r) { setTimeout(r, 1400); })
    ]);
    fontsReady.then(function () {
      if (!window.SplitText) { gsap.set(h1, { visibility: "visible" }); return; }
      window.SplitText.create(h1, {
        type: "lines,words",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: function (self) {
          gsap.set(h1, { visibility: "visible" });
          return gsap.from(self.lines, { yPercent: 112, duration: 1.2, ease: "expo.out", stagger: 0.12, delay: 0.05 });
        }
      });
    });

    /* Fade-up reveals, once */
    ST.batch("[data-rv]", {
      start: "top 92%",
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.07, overwrite: true });
      }
    });

    /* Picture reveals: a curtain lifts and the photograph settles */
    $$("[data-clip]").forEach(function (el) {
      var img = $("img", el);
      var isPond = el.classList.contains("pond-frame");
      ST.create({
        trigger: el, start: "top 86%", once: true,
        onEnter: function () {
          el.classList.add("is-in");
          if (!isPond) gsap.to(img, { scale: 1, duration: 1.8, ease: "expo.out" });
        }
      });
    });

    /* Pond: slow parallax inside its frame */
    var pond = $(".pond-img");
    if (pond) {
      gsap.fromTo(pond, { yPercent: -6 }, {
        yPercent: 6, ease: "none",
        scrollTrigger: { trigger: ".pond-frame", start: "top bottom", end: "bottom top", scrub: true }
      });
    }

    /* Admissions timeline: the brass line draws as you read down */
    gsap.to(".tl-fill", {
      scaleY: 1, ease: "none",
      scrollTrigger: { trigger: "#timeline", start: "top 72%", end: "bottom 62%", scrub: 0.6 }
    });
    $$(".tl-step").forEach(function (step) {
      gsap.from($(".tl-n", step), {
        scale: 0.6, opacity: 0.2, duration: 0.7, ease: "back.out(2)",
        scrollTrigger: { trigger: step, start: "top 74%", once: true }
      });
      gsap.from($(".tl-body", step), {
        y: 18, opacity: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: step, start: "top 80%", once: true }
      });
    });

    var onLoad = function () { ST.refresh(); };
    window.addEventListener("load", onLoad);

    return function () {
      window.removeEventListener("load", onLoad);
      if (tick) gsap.ticker.remove(tick);
      if (lenis) { lenis.destroy(); window.lenis = null; }
      window.__ilcMotion = false;
      root.classList.remove("motion");
      $$("[data-clip]").forEach(function (el) { el.classList.remove("is-in"); });
    };
  });

  mm.add("(prefers-reduced-motion: reduce)", function () {
    root.classList.remove("motion");
  });
})();
