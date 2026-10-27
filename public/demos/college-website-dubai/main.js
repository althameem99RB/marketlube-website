/* Corvale College Dubai: concept build by Marketlube (27 Oct 2026). Vanilla JS, GSAP 3.15, Lenis 1.3.26. */
(function () {
  "use strict";
  window.__cvReady = true;
  var html = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (!hasGsap) html.classList.remove("motion");
  var motionOK = html.classList.contains("motion");
  var lenis = null;

  var fmt = function (n) { return "AED " + Math.round(n).toLocaleString("en-US"); };
  var headerOffset = function () {
    var cs = getComputedStyle(html);
    var bar = parseFloat(cs.getPropertyValue("--mlc-h")) || 34;
    var head = $(".site-head");
    return bar + (head ? head.offsetHeight : 72) + 8;
  };

  /* Concept note buttons (no real application portal) */
  $$("[data-concept-note]").forEach(function (b) {
    b.addEventListener("click", function () { if (window.MLConcept) window.MLConcept.note(); });
  });

  /* Mobile menu */
  var menu = $("#menu");
  var menuBtn = $(".menu-btn");
  function focusables(el) {
    return $$("a[href], button:not([disabled]), input, select", el).filter(function (n) { return n.offsetParent !== null; });
  }
  function openMenu() {
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.textContent = "Close";
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    var f = focusables(menu)[0];
    if (f) f.focus();
  }
  function closeMenu(restore) {
    if (menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.textContent = "Menu";
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (restore !== false) menuBtn.focus();
  }
  if (menu && menuBtn) {
    menuBtn.addEventListener("click", function () { menu.hidden ? openMenu() : closeMenu(); });
    $(".menu-close", menu).addEventListener("click", function () { closeMenu(); });
    document.addEventListener("keydown", function (e) {
      if (menu.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeMenu(); return; }
      if (e.key === "Tab") {
        var f = focusables(menu).concat([menuBtn]);
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1200) closeMenu(false); });
  }

  /* In-page links: smooth with Lenis, native otherwise (CSS scroll-padding handles the header) */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var target = id === "#top" ? document.body : document.getElementById(id.slice(1));
    if (!target) return;
    var inMenu = menu && menu.contains(a);
    if (inMenu) closeMenu(false);
    if (lenis) {
      e.preventDefault();
      lenis.scrollTo(id === "#top" ? 0 : target, { offset: -headerOffset(), duration: 1.2 });
      if (id !== "#top" && id !== "#main") history.replaceState(null, "", id);
    }
  });

  /* Current section in the nav */
  var navLinks = $$(".nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var map = {};
    navLinks.forEach(function (l) { map[l.getAttribute("href").slice(1)] = l; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var l = map[en.target.id];
        if (!l) return;
        if (en.isIntersecting && window.scrollY > 400) {
          navLinks.forEach(function (n) { n.classList.remove("is-current"); n.removeAttribute("aria-current"); });
          l.classList.add("is-current");
          l.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    window.addEventListener("scroll", function () {
      if (window.scrollY < 400) navLinks.forEach(function (n) { n.classList.remove("is-current"); n.removeAttribute("aria-current"); });
    }, { passive: true });
    Object.keys(map).forEach(function (k) { var s = document.getElementById(k); if (s) io.observe(s); });
  }

  /* Programme finder: school tabs, level and start filters */
  var finder = $("[data-finder]");
  if (finder) {
    var tabs = $$('[role="tab"]', finder);
    var panels = $$('[role="tabpanel"]', finder);
    var status = $("[data-status]", finder);
    var level = "all", intake = "all", current = 0;
    var schoolName = { business: "School of Business", computing: "School of Computing", design: "School of Design" };

    function select(i, focus) {
      current = i;
      tabs.forEach(function (t, j) {
        var on = j === i;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
      if (motionOK && window.gsap) {
        var p = panels[i];
        var fig = $(".panel-fig", p);
        if (fig) gsap.set(fig, { clipPath: "inset(0% 0% 0% 0%)" });
        gsap.fromTo($(".panel-body", p), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" });
        gsap.fromTo($(".panel-fig img", p), { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" });
      }
      update();
    }
    function update() {
      var total = 0;
      panels.forEach(function (p) {
        var n = 0;
        $$(".prog", p).forEach(function (r) {
          var ok = (level === "all" || r.dataset.level === level) && (intake === "all" || r.dataset.intake.indexOf(intake) > -1);
          r.hidden = !ok;
          if (ok) n++;
        });
        $(".prog-empty", p).hidden = n > 0;
        var c = $('[data-count="' + p.dataset.school + '"]', finder);
        if (c) { c.textContent = n; c.classList.toggle("is-zero", n === 0); }
        total += n;
      });
      var school = panels[current].dataset.school;
      var here = $$(".prog:not([hidden])", panels[current]).length;
      var lv = level === "ug" ? " undergraduate" : level === "pg" ? " postgraduate" : "";
      var st = intake === "jan" ? " with a January start" : intake === "sep" ? " with a September start" : "";
      status.textContent = schoolName[school] + ": " + here + lv + " programme" + (here === 1 ? "" : "s") + st + ". " + total + " of 9 across all three schools.";
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { if (i !== current) select(i); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length, k = e.key, to = null;
        if (k === "ArrowRight" || k === "ArrowDown") to = (i + 1) % n;
        else if (k === "ArrowLeft" || k === "ArrowUp") to = (i - 1 + n) % n;
        else if (k === "Home") to = 0;
        else if (k === "End") to = n - 1;
        if (to !== null) { e.preventDefault(); select(to, true); }
      });
    });
    function segGroup(attr, set) {
      var btns = $$("[" + attr + "]", finder);
      btns.forEach(function (b) {
        b.addEventListener("click", function () {
          btns.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
          set(b.getAttribute(attr));
          update();
        });
      });
    }
    segGroup("data-level", function (v) { level = v; });
    segGroup("data-intake", function (v) { intake = v; });
    panels.forEach(function (p, j) { p.hidden = j !== 0; });
    update();
  }

  /* Intakes: toggle, countdown, CTA headline and the mobile apply bar text */
  var INTAKES = {
    jan: { name: "January 2027", close: Date.UTC(2026, 10, 15, 19, 59), closeText: "15 November 2026", cta: "Applications for January close on 15 November.", bar: "Apply for January 2027" },
    sep: { name: "September 2027", close: Date.UTC(2027, 6, 15, 19, 59), closeText: "15 July 2027", cta: "Applications for September close on 15 July.", bar: "Apply for September 2027" }
  };
  var pick = "jan";
  var cdD = $('[data-cd="d"]'), cdH = $('[data-cd="h"]'), cdM = $('[data-cd="m"]');
  var cdLabel = $("[data-cd-label]"), cdText = $("[data-cd-text]");
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  function tick() {
    var it = INTAKES[pick];
    var ms = it.close - Date.now();
    if (ms <= 0) {
      cdLabel.textContent = "Applications for " + it.name + " have closed";
      cdD.textContent = cdH.textContent = cdM.textContent = "00";
      return;
    }
    var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
    cdLabel.textContent = "Applications for " + it.name + " close in";
    cdD.textContent = pad(d); cdH.textContent = pad(h); cdM.textContent = pad(m);
  }
  function setIntake(k) {
    pick = k;
    var it = INTAKES[k];
    $$("[data-intake-pick]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.intakePick === k ? "true" : "false"); });
    $$("[data-dates]").forEach(function (l) { l.hidden = l.dataset.dates !== k; });
    cdText.textContent = "Applications for " + it.name + " close on " + it.closeText + " at 11.59 pm, Dubai time.";
    var ctaH = $("[data-cta-h]"); if (ctaH) ctaH.textContent = it.cta;
    var barT = $("[data-apply-bar-t]"); if (barT) barT.textContent = it.bar;
    tick();
    if (motionOK && window.gsap) {
      gsap.fromTo([cdD, cdH, cdM], { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, stagger: 0.06, ease: "power3.out" });
      gsap.fromTo($$('[data-dates="' + k + '"] li'), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out" });
    }
  }
  $$("[data-intake-pick]").forEach(function (b) { b.addEventListener("click", function () { setIntake(b.dataset.intakePick); }); });
  if (cdD) { setIntake("jan"); setInterval(tick, 20000); }

  /* Fee estimator */
  var FEES = {
    bba: { ug: true, year: 49500, years: 4 }, acc: { ug: true, year: 51000, years: 4 }, cs: { ug: true, year: 54000, years: 4 },
    cyber: { ug: true, year: 55500, years: 4 }, int: { ug: true, year: 56500, years: 4 }, vc: { ug: true, year: 53000, years: 4 },
    mba: { ug: false, total: 79000, terms: 4, length: "twenty months" }, msc: { ug: false, total: 72000, terms: 3, length: "eighteen months" },
    ma: { ug: false, total: 66000, terms: 3, length: "eighteen months" }
  };
  var est = $("[data-estimator]");
  if (est) {
    var sel = $("[data-est-prog]", est), sib = $("[data-est-sib]", est);
    var plans = $$("[data-est-plan]", est);
    var k1 = $("[data-est-k1]", est), k2 = $("[data-est-k2]", est), v1 = $("[data-est-v1]", est), v2 = $("[data-est-v2]", est);
    var note = $("[data-est-note]", est), yearLabel = $("[data-plan-year-label]", est);
    var rows = $$(".fees-table tbody tr");
    var calc = function () {
      var f = FEES[sel.value];
      var plan = plans.filter(function (p) { return p.checked; })[0].value;
      var off = sib.checked ? 0.9 : 1;
      var dep = " The AED 5,000 enrolment deposit is deducted from your first payment.";
      if (f.ug) {
        yearLabel.textContent = "Pay per year";
        var yr = f.year * off;
        var each = plan === "term" ? yr / 3 : yr;
        k1.textContent = plan === "term" ? "Each payment, three a year" : "Each payment, one a year";
        k2.textContent = "Yearly total";
        v1.textContent = fmt(each); v2.textContent = fmt(yr);
        note.textContent = "Four-year tuition: " + fmt(yr * f.years) + (sib.checked ? ", with the sibling discount." : ".") + dep;
      } else {
        yearLabel.textContent = "Pay in full";
        var tot = f.total * off;
        var e = plan === "term" ? tot / f.terms : tot;
        k1.textContent = plan === "term" ? "Each payment, " + f.terms + " terms" : "One payment";
        k2.textContent = "Programme total";
        v1.textContent = fmt(e); v2.textContent = fmt(tot);
        note.textContent = "Postgraduate fees cover the whole programme, " + f.length + "." + dep;
      }
      rows.forEach(function (r) { r.classList.toggle("is-picked", r.dataset.prog === sel.value); });
    };
    est.addEventListener("change", calc);
    calc();
  }

  /* Visa stepper: one step open at a time, cobalt rule grows to the open step */
  var stepper = $("[data-stepper]");
  if (stepper) {
    var steps = $$(".vs", stepper);
    var setProg = function () {
      var open = -1;
      steps.forEach(function (s, i) { if ($(".vs-btn", s).getAttribute("aria-expanded") === "true") open = i; });
      steps.forEach(function (s, i) { s.classList.toggle("is-done", open > -1 && i < open); });
      var h = stepper.offsetHeight || 1;
      var y = open > -1 ? (steps[open].offsetTop + 40) : 0;
      stepper.style.setProperty("--prog", Math.min(1, y / h).toFixed(3));
    };
    steps.forEach(function (s, i) {
      var b = $(".vs-btn", s), body = $(".vs-body", s);
      body.hidden = b.getAttribute("aria-expanded") !== "true";
      b.addEventListener("click", function () {
        var willOpen = b.getAttribute("aria-expanded") !== "true";
        steps.forEach(function (o) { $(".vs-btn", o).setAttribute("aria-expanded", "false"); $(".vs-body", o).hidden = true; });
        if (willOpen) {
          b.setAttribute("aria-expanded", "true");
          body.hidden = false;
          if (motionOK && window.gsap) gsap.fromTo(body, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
        }
        setProg();
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });
    });
    setProg();
    window.addEventListener("resize", setProg);
  }

  /* FAQ: native details; a soft fade for the answer when motion is allowed */
  $$(".qa").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open && motionOK && window.gsap) gsap.fromTo($(".qa-a", d), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* Mobile apply bar: after the hero, hidden over the open days, CTA band and footer */
  var bar = $("[data-apply-bar]");
  if (bar) {
    var heroEl = $(".hero"), endEl = $("#open-days");
    var queued = false;
    var sync = function () {
      queued = false;
      var vh = window.innerHeight;
      var on = heroEl.getBoundingClientRect().bottom < 0 && endEl.getBoundingClientRect().top > vh;
      if (on === bar.classList.contains("is-on")) return;
      bar.classList.toggle("is-on", on);
      if (on) { bar.removeAttribute("aria-hidden"); bar.inert = false; bar.removeAttribute("inert"); }
      else { bar.setAttribute("aria-hidden", "true"); bar.inert = true; }
    };
    var req = function () { if (!queued) { queued = true; requestAnimationFrame(sync); } };
    window.addEventListener("scroll", req, { passive: true });
    window.addEventListener("resize", req);
    sync();
  }

  /* Motion */
  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    html.classList.add("motion");
    motionOK = true;
    if (window.Lenis) {
      lenis = new Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }
    var ease = "expo.out";

    /* Hero intro */
    var tl = gsap.timeline({ defaults: { ease: ease } });
    tl.to(".hero-media", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5 }, 0.15)
      .fromTo(".hero-media img", { scale: 1.06 }, { scale: 1, duration: 2.2, ease: "power2.out" }, 0.15)
      .to(".eyebrow", { opacity: 1, y: 0, duration: 0.9 }, 0.1)
      .to(".hero-copy > .hero-intake, .hero-main > *", { opacity: 1, y: 0, duration: 1, stagger: 0.09 }, 0.55)
      .add(function () { $(".facts").classList.add("is-in"); }, 0.7)
      .to(".facts li > *", { opacity: 1, y: 0, duration: 0.9, stagger: 0.05 }, 0.85);

    /* Headline line reveals */
    var splits = [];
    var runSplits = function () {
      if (!window.SplitText) { $$(".split").forEach(function (el) { el.classList.add("is-split"); }); return; }
      $$(".split").forEach(function (el) {
        var isHero = el.classList.contains("hero-h");
        splits.push(SplitText.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) {
            el.classList.add("is-split");
            return gsap.from(self.lines, {
              yPercent: 110, duration: isHero ? 1.2 : 1, stagger: isHero ? 0.1 : 0.08, ease: ease, delay: isHero ? 0.1 : 0,
              scrollTrigger: isHero ? null : { trigger: el, start: "top 90%", once: true }
            });
          }
        }));
      });
      var q = $(".dean-q p");
      if (q) {
        splits.push(SplitText.create(q, {
          type: "lines", autoSplit: true,
          onSplit: function (self) {
            gsap.set(q, { opacity: 1 });
            return gsap.from(self.lines, { opacity: 0, y: 24, duration: 1.1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: q, start: "top 85%", once: true } });
          }
        }));
      }
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(runSplits); else runSplits();

    /* Staggered reveals */
    ScrollTrigger.batch(".reveal", {
      start: "top 92%", once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }); }
    });

    /* Image reveals: clip from the bottom up, picture settles from a slight scale */
    /* The campus picture keeps a little extra scale for its drift only on wide screens (21:9 crop);
       on phones it settles at full size so nobody at the edges of the 3:2 frame is cut off. */
    var wide = window.matchMedia("(min-width: 1000px)").matches;
    $$(".img-reveal").forEach(function (fig) {
      var inPanel = fig.closest(".panels");
      var trigger = inPanel ? $(".panels") : fig;
      var drift = wide && fig.classList.contains("campus-fig");
      gsap.timeline({ scrollTrigger: { trigger: trigger, start: "top 85%", once: true } })
        .to(fig, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" }, 0)
        .fromTo($("img", fig), { scale: drift ? 1.2 : 1.12 }, { scale: drift ? 1.1 : 1, duration: 1.8, ease: "power3.out" }, 0);
    });

    /* Campus picture drifts slowly as you pass it (wide screens) */
    var campusImg = $(".campus-fig img");
    if (campusImg && wide) {
      gsap.fromTo(campusImg, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: ".campus-fig", start: "top bottom", end: "bottom top", scrub: true } });
    }

    return function () {
      gsap.ticker.remove(raf);
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = undefined; }
      splits.forEach(function (s) { s.revert(); });
      html.classList.remove("motion");
      motionOK = false;
    };
  });
  function raf(t) { if (lenis) lenis.raf(t * 1000); }
})();
