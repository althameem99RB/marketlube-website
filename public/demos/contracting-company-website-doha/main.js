/* Qirmiz: interior fit-out and joinery, Doha. Concept build by Marketlube. */
(function () {
  "use strict";
  window.__qirmizReady = true;
  var d = document, root = d.documentElement;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var lenis = null;

  /* Header state */
  var header = $("#siteHeader");
  function onScroll() { header.classList.toggle("is-solid", window.scrollY > 80); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function headerOffset() {
    var bar = parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34;
    return bar + header.offsetHeight;
  }

  /* Mobile menu */
  var menuBtn = $("#menuBtn"), panel = $("#menuPanel");
  function focusables() { return [menuBtn].concat($$("a, button", panel)); }
  function openMenu() {
    panel.hidden = false;
    panel.classList.add("is-opening");
    menuBtn.setAttribute("aria-expanded", "true");
    $(".menu-btn-label", menuBtn).textContent = "Close";
    header.classList.add("menu-open");
    d.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    var first = $("a", panel);
    if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    if (panel.hidden) return;
    panel.hidden = true;
    panel.classList.remove("is-opening");
    menuBtn.setAttribute("aria-expanded", "false");
    $(".menu-btn-label", menuBtn).textContent = "Menu";
    header.classList.remove("menu-open");
    d.body.style.overflow = "";
    if (lenis) lenis.start();
    if (returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () {
    if (panel.hidden) openMenu(); else closeMenu(true);
  });
  d.addEventListener("keydown", function (e) {
    if (panel.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); closeMenu(true); return; }
    if (e.key === "Tab") {
      var f = focusables(), i = f.indexOf(d.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1100) closeMenu(false); });

  /* In-page links: close the menu, scroll smoothly with Lenis when it runs */
  d.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href");
    var target = id === "#top" ? d.body : (id.length > 1 ? d.getElementById(id.slice(1)) : null);
    if (!target) return;
    var wasOpen = !panel.hidden;
    closeMenu(false);
    if (lenis) {
      e.preventDefault();
      lenis.scrollTo(id === "#top" ? 0 : target, { offset: -headerOffset() + 1, duration: wasOpen ? 0.9 : 1.4 });
      if (history.replaceState) history.replaceState(null, "", id);
    }
  });

  /* Before and after slider */
  var frame = $("#baFrame"), range = $("#baRange");
  if (frame && range) {
    var setPos = function (v) {
      v = Math.max(0, Math.min(100, v));
      range.value = v;
      frame.style.setProperty("--pos", v + "%");
      var r = Math.round(v);
      range.setAttribute("aria-valuetext", r <= 2 ? "Showing the finished floor" : r >= 98 ? "Showing the bare shell" : r + " percent before, " + (100 - r) + " percent after");
    };
    var fromPointer = function (x) {
      var b = frame.getBoundingClientRect();
      setPos(((x - b.left) / b.width) * 100);
    };
    var dragging = false, startX = 0, startY = 0, decided = false;
    frame.addEventListener("pointerdown", function (e) {
      dragging = true; decided = e.pointerType === "mouse"; startX = e.clientX; startY = e.clientY;
      if (decided) { frame.classList.add("is-drag"); fromPointer(e.clientX); frame.setPointerCapture(e.pointerId); }
    });
    frame.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      if (!decided) {
        var dx = Math.abs(e.clientX - startX), dy = Math.abs(e.clientY - startY);
        if (dx < 6 && dy < 6) return;
        if (dy > dx) { dragging = false; return; }
        decided = true; frame.classList.add("is-drag");
        try { frame.setPointerCapture(e.pointerId); } catch (err) {}
      }
      fromPointer(e.clientX);
    });
    var end = function (e) {
      if (dragging && !decided && e && e.type === "pointerup") fromPointer(e.clientX);
      dragging = false; frame.classList.remove("is-drag");
    };
    frame.addEventListener("pointerup", end);
    frame.addEventListener("pointercancel", end);
    range.addEventListener("input", function () { setPos(parseFloat(range.value)); });
    range.addEventListener("keydown", function (e) {
      var v = parseFloat(range.value), step = 5;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") { e.preventDefault(); setPos(v - step); }
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") { e.preventDefault(); setPos(v + step); }
      else if (e.key === "Home") { e.preventDefault(); setPos(0); }
      else if (e.key === "End") { e.preventDefault(); setPos(100); }
    });
    frame.addEventListener("click", function () { range.focus({ preventScroll: true }); });
  }

  /* Material swatches */
  var MATS = {
    travertine: { name: "Travertine", c: "#D6C3A2",
      use: "Floors, reception counters, vanity surfaces and low coffee tables.",
      why: "Warm, quiet and cool underfoot through a Doha summer. We specify it honed and filled so it is easy to live with.",
      care: "Sealed on site after grouting and resealed at the twelve-month visit. pH-neutral cleaner only: lemon, vinegar and coffee etch it." },
    walnut: { name: "American walnut", c: "#5A3925",
      use: "Reception desks, wall panelling and doors.",
      why: "Stable once conditioned, and it darkens beautifully with light and age.",
      care: "We condition every veneer in the workshop for 72 hours before pressing, so it settles to the humidity it will live in." },
    brass: { name: "Brushed brass", c: "#B59762",
      use: "Reveals, door pulls, skirting inlays and the joints between lacquered panels.",
      why: "A brushed finish hides fingerprints and warms up under evening light.",
      care: "Lacquered for public areas, or left living in villas to darken naturally. A dry cloth only, never an abrasive pad." },
    velvet: { name: "Wool velvet", c: "#5B1621",
      use: "Lounge seating, banquettes, bolsters and headboards.",
      why: "A deep colour that stays rich, and wool recovers from crushing better than synthetic pile.",
      care: "Specified at contract rub ratings for hotels, and kept out of direct afternoon sun or paired with UV film on the glass." },
    boucle: { name: "Bouclé", c: "#EDE5D7",
      use: "Armchairs, majlis cushions and upholstered acoustic panels.",
      why: "Texture that reads well in a plain room and takes the edge off hard acoustics.",
      care: "A tight loop for family rooms so it does not snag. Vacuum on low suction and spot clean only." },
    oak: { name: "White oak", c: "#C9AB7E",
      use: "Slatted ceilings, floors in guest suites and the inside of wardrobes.",
      why: "A pale, even grain that lets darker finishes stand forward.",
      care: "Ceiling slats are fire treated and hung on demountable frames, so the services above stay reachable. Matt lacquer, recoated every few years." },
    verde: { name: "Verde marble", c: "#2E4A3B",
      use: "Bar fronts, vanity splashbacks and the occasional statement table.",
      why: "A deep green that sits well beside maroon, walnut and brass.",
      care: "Chosen slab by slab at the yard, with you. Sealed, and kept away from acidic cleaners." }
  };
  var matPanel = $("#matPanel");
  $$(".sw").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var m = MATS[btn.getAttribute("data-m")];
      if (!m) return;
      $$(".sw").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      $("#matName").textContent = m.name;
      $("#matChip").style.setProperty("--c", m.c);
      $("#matUse").textContent = m.use;
      $("#matWhy").textContent = m.why;
      $("#matCare").textContent = m.care;
      matPanel.classList.remove("is-swap"); void matPanel.offsetWidth; matPanel.classList.add("is-swap");
    });
  });

  /* Estimator */
  var TYPES = {
    office: { lo: 1450, hi: 2600, w0: 10, w1: 16, a0: 300, a1: 2000 },
    hospitality: { lo: 2800, hi: 4800, w0: 12, w1: 20, a0: 200, a1: 1500 },
    retail: { lo: 1900, hi: 3400, w0: 6, w1: 10, a0: 80, a1: 600 },
    villa: { lo: 2200, hi: 4200, w0: 16, w1: 28, a0: 250, a1: 1200 }
  };
  var estType = $("#estType"), estArea = $("#estArea");
  var fmt = function (n) { return n.toLocaleString("en-US"); };
  var round = function (n) { return Math.round(n / 10000) * 10000; };
  function estimate() {
    var t = TYPES[estType.value] || TYPES.office, a = parseFloat(estArea.value);
    var k = Math.max(0, Math.min(1, (a - t.a0) / (t.a1 - t.a0)));
    var w = t.w0 + k * (t.w1 - t.w0);
    if (a > t.a1) w += Math.min(8, ((a - t.a1) / t.a1) * 6);
    if (a < t.a0) w -= Math.min(3, ((t.a0 - a) / t.a0) * 3);
    var wl = Math.max(3, Math.round(w - 1)), wh = Math.max(wl + 1, Math.round(w + 1));
    $("#estAreaOut").textContent = fmt(a) + " m²";
    $("#estWeeks").textContent = wl + " to " + wh + " weeks";
    $("#estRate").textContent = "QAR " + fmt(t.lo) + " to " + fmt(t.hi) + " per m²";
    $("#estTotal").textContent = "QAR " + fmt(Math.max(10000, round(a * t.lo))) + " to " + fmt(Math.max(20000, round(a * t.hi)));
    estArea.style.setProperty("--fill", ((a - estArea.min) / (estArea.max - estArea.min)) * 100 + "%");
  }
  if (estType && estArea) {
    estType.addEventListener("change", estimate);
    estArea.addEventListener("input", estimate);
    estimate();
  }

  /* Careers: inline application forms */
  $$(".role-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var form = d.getElementById(btn.getAttribute("aria-controls"));
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      btn.textContent = open ? "Apply" : "Close";
      form.hidden = open;
      if (!open) { var f = $("input", form); if (f) f.focus({ preventScroll: true }); }
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
  });

  /* Motion */
  if (!window.gsap) { root.classList.remove("motion"); return; }
  var gsap = window.gsap, ST = window.ScrollTrigger, Split = window.SplitText;
  gsap.registerPlugin(ST, Split);
  var mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", function (ctx) {
    root.classList.add("motion");
    if (window.Lenis) {
      lenis = new window.Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ST.update);
      var raf = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    /* Hero */
    gsap.to(".hero-pic", { scale: 1, duration: 2.4, ease: "power2.out" });
    gsap.to(".hero [data-fade]", { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, delay: 0.35 });
    gsap.to(".hero-pic img", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero-media", start: "top top", end: "bottom top", scrub: true } });

    /* Fades outside the hero */
    $$("[data-fade]").forEach(function (el) {
      if (el.closest(".hero")) return;
      gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
    });

    /* Staggered groups */
    $$("[data-stagger]").forEach(function (el) {
      gsap.to(el.children, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09,
        delay: el.closest(".hero") ? 0.6 : 0,
        scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });

    /* Image unmask from the bottom */
    $$("[data-unmask]").forEach(function (el) {
      var inner = $(".um-inner", el), img = $("img", el);
      var tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onComplete: function () { gsap.set([inner, img], { clearProps: "transform" }); } });
      tl.to(inner, { yPercent: 0, y: 0, duration: 1.3, ease: "power3.inOut" }, 0)
        .to(img, { yPercent: 0, y: 0, scale: 1, duration: 1.6, ease: "power3.out" }, 0);
    });

    /* Before and after: a short reveal sweep when it scrolls into view */
    if (frame) {
      var sweep = { v: 50 };
      var paint = function () { frame.style.setProperty("--pos", sweep.v + "%"); range.value = sweep.v; };
      var hint = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 70%", once: true } })
        .to(sweep, { v: 78, duration: 0.9, ease: "power2.inOut", onUpdate: paint })
        .to(sweep, { v: 50, duration: 1.1, ease: "power3.inOut", onUpdate: paint });
      /* the hint never fights a visitor who has already grabbed the handle */
      var stopHint = function () { hint.kill(); };
      frame.addEventListener("pointerdown", stopHint, { once: true });
      range.addEventListener("keydown", stopHint, { once: true });
    }

    /* Headlines: SplitText line reveal once fonts are ready */
    ctx.add("splits", function () {
      $$("[data-split]").forEach(function (el) {
        var isHero = el.getAttribute("data-split") === "hero";
        Split.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true, linesClass: "split-line",
          onSplit: function (self) {
            gsap.set(el, { opacity: 1 });
            /* a re-split on resize after the reveal has played must not hide and replay the lines */
            if (el.__revealed) return;
            return gsap.from(self.lines, {
              yPercent: 110, duration: 1.1, ease: "power3.out", stagger: 0.09, delay: isHero ? 0.15 : 0,
              scrollTrigger: isHero ? null : { trigger: el, start: "top 88%", once: true },
              onComplete: function () { el.__revealed = true; }
            });
          }
        });
      });
      ST.refresh();
    });
    (d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(function () { ctx.splits(); });

    return function () {
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = null; }
      root.classList.remove("motion");
    };
  });

  /* Desktop: pinned horizontal process rail */
  mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", function () {
    var section = $("#process"), track = $("#steps"), fill = $("#railFill");
    section.classList.add("is-rail");
    var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
    var tween = gsap.to(track, {
      x: function () { return -dist(); }, ease: "none",
      scrollTrigger: {
        trigger: section, start: function () { return "top " + headerOffset(); },
        end: function () { return "+=" + dist(); }, pin: true, scrub: 0.6, invalidateOnRefresh: true,
        onUpdate: function (self) { gsap.set(fill, { scaleX: self.progress }); }
      }
    });
    return function () { tween.kill(); section.classList.remove("is-rail"); gsap.set(track, { clearProps: "transform" }); };
  });

  window.addEventListener("load", function () { ST.refresh(); });
})();
