/* Hasik Engineering and Contracting: concept build by Marketlube (fictional brand) */
(function () {
  "use strict";
  var html = document.documentElement;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  if (!hasGsap) { html.classList.remove("js-motion"); }
  else { gsap.registerPlugin(ScrollTrigger); if (window.Flip) gsap.registerPlugin(Flip); if (window.SplitText) gsap.registerPlugin(SplitText); }

  var motion = function () { return hasGsap && motionQuery.matches; };
  var headerH = function () {
    var bar = parseFloat(getComputedStyle(html).getPropertyValue("--mlc-h")) || 34;
    return bar + ($("#siteHeader") ? $("#siteHeader").offsetHeight : 68);
  };

  /* Smooth anchor scrolling (Lenis when active, native otherwise) */
  function goTo(target) {
    if (!target) return;
    if (window.lenis && motion()) {
      window.lenis.scrollTo(target, { offset: -headerH() - 8, duration: 1.2 });
    } else {
      var y = target.getBoundingClientRect().top + window.scrollY - headerH() - 8;
      window.scrollTo({ top: y, behavior: "auto" });
    }
    if (target.hasAttribute("tabindex") || /^(A|BUTTON|INPUT|SELECT|TEXTAREA|FORM)$/.test(target.tagName)) {
      target.focus({ preventScroll: true });
    } else {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    if (!id) return;
    var t = document.getElementById(id);
    if (!t) return;
    e.preventDefault();
    if (html.classList.contains("menu-open")) closeMenu(false);
    if (t.classList.contains("project") && t.classList.contains("is-hidden")) applyFilter("all");
    goTo(t);
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  });

  /* Header fill after the hero */
  var header = $("#siteHeader");
  var heroMedia = $(".hero-media");
  function headerState() {
    if (!header || !heroMedia) return;
    var limit = heroMedia.getBoundingClientRect().bottom;
    header.classList.toggle("is-solid", limit <= headerH());
  }
  window.addEventListener("scroll", headerState, { passive: true });
  window.addEventListener("resize", headerState);
  headerState();

  /* Mobile menu */
  var menuBtn = $("#menuBtn");
  var panel = $("#menuPanel");
  function openMenu() {
    panel.hidden = false;
    html.classList.add("menu-open");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.querySelector(".menu-btn-label").textContent = "Close";
    if (window.lenis) window.lenis.stop();
    requestAnimationFrame(function () { panel.classList.add("is-open"); });
    var first = panel.querySelector("a");
    if (first) setTimeout(function () { first.focus(); }, 60);
  }
  function closeMenu(returnFocus) {
    panel.classList.remove("is-open");
    html.classList.remove("menu-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.querySelector(".menu-btn-label").textContent = "Menu";
    if (window.lenis) window.lenis.start();
    setTimeout(function () { if (!panel.classList.contains("is-open")) panel.hidden = true; }, motion() ? 320 : 0);
    if (returnFocus !== false) menuBtn.focus();
  }
  if (menuBtn && panel) {
    menuBtn.addEventListener("click", function () {
      if (menuBtn.getAttribute("aria-expanded") === "true") closeMenu(); else openMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && html.classList.contains("menu-open")) closeMenu();
    });
    panel.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var items = $$("a", panel).concat([menuBtn]);
      var i = items.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); menuBtn.focus(); }
      else if (!e.shiftKey && i === items.length - 2) { e.preventDefault(); menuBtn.focus(); }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1100 && html.classList.contains("menu-open")) closeMenu(false);
    });
  }

  /* Sectors: hover or focus swaps the photo */
  var sectors = $$(".sector");
  var stageImgs = $$(".stage-img");
  var stageNo = $(".stage-no");
  var stageName = $(".stage-name");
  function setSector(i) {
    sectors.forEach(function (s, k) {
      s.classList.toggle("is-active", k === i);
      s.querySelector(".sector-name").setAttribute("aria-pressed", k === i ? "true" : "false");
    });
    stageImgs.forEach(function (img, k) {
      img.classList.toggle("is-on", k === i);
      if (k === i) img.removeAttribute("aria-hidden"); else img.setAttribute("aria-hidden", "true");
    });
    var nm = sectors[i].querySelector(".sector-name");
    if (stageNo) stageNo.textContent = nm.querySelector(".sector-no").textContent;
    if (stageName) stageName.textContent = nm.textContent.replace(/^\d+/, "").trim();
  }
  sectors.forEach(function (s, i) {
    var b = s.querySelector(".sector-name");
    b.addEventListener("click", function () { setSector(i); });
    b.addEventListener("focus", function () { setSector(i); });
    s.addEventListener("mouseenter", function () { if (window.matchMedia("(hover: hover)").matches) setSector(i); });
  });

  /* Projects filter with Flip */
  var chips = $$(".chip");
  var cards = $$(".project");
  var countEl = $("#projectCount");
  var names = { all: "", buildings: "buildings ", roads: "roads ", industrial: "industrial ", marine: "marine " };
  function applyFilter(f) {
    var state = hasGsap && window.Flip ? Flip.getState(cards) : null;
    var shown = 0;
    chips.forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.filter === f ? "true" : "false"); });
    cards.forEach(function (c) {
      var on = f === "all" || c.dataset.sector === f;
      c.classList.toggle("is-hidden", !on);
      if (on) { shown++; if (hasGsap) gsap.set(c, { opacity: 1, y: 0 }); }
    });
    if (countEl) countEl.textContent = "Showing " + shown + " " + names[f] + (shown === 1 ? "project" : "projects");
    if (state && motion()) {
      Flip.from(state, {
        duration: 0.6, ease: "power3.inOut", absolute: true, scale: false,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.5 }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.96, duration: 0.3 }); },
        onComplete: function () { ScrollTrigger.refresh(); }
      });
    } else if (hasGsap) {
      ScrollTrigger.refresh();
    }
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { applyFilter(c.dataset.filter); }); });

  /* Map pins and the linked list */
  var PROJECTS = {
    viaduct: { name: "Coastal link viaduct", sector: "Roads", detail: "Muscat Governorate, 2023 to 2025", href: "#p-viaduct" },
    clinic: { name: "Primary health centre and staff housing", sector: "Buildings", detail: "Al Batinah South, 2023 to 2025", href: "#p-clinic" },
    piperack: { name: "Pipe rack and utilities package", sector: "Industrial", detail: "Sohar industrial area, 2024 to 2025", href: "#p-piperack" },
    road: { name: "Mountain road upgrade", sector: "Roads", detail: "Ad Dakhiliyah, 2021 to 2024", href: "#p-road" },
    harbour: { name: "Fishing harbour and breakwater", sector: "Marine", detail: "Al Wusta, 2022 to 2024", href: "#p-harbour" },
    shore: { name: "Shore protection and outfall", sector: "Marine", detail: "Dhofar, 2022 to 2023", href: "#p-shore" }
  };
  var pins = $$(".pin");
  var listBtns = $$("#mapList button");
  var mp = $("#mapPanel");
  function setPin(key) {
    var p = PROJECTS[key];
    if (!p) return;
    pins.forEach(function (b) {
      var on = b.dataset.pin === key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    listBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.pin === key ? "true" : "false"); });
    $(".mp-sector", mp).textContent = p.sector;
    $(".mp-name", mp).textContent = p.name;
    $(".mp-detail", mp).textContent = p.detail;
    $(".mp-link", mp).setAttribute("href", p.href);
    if (motion()) gsap.fromTo(mp, { opacity: 0.4, y: 8 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", overwrite: true });
  }
  pins.concat(listBtns).forEach(function (b) { b.addEventListener("click", function () { setPin(b.dataset.pin); }); });

  /* Fleet tabs */
  var tabs = $$('[role="tab"]');
  var counted = {};
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var pnl = document.getElementById(t.getAttribute("aria-controls"));
      if (pnl) pnl.hidden = !on;
    });
    if (focus) tab.focus();
    var panelEl = document.getElementById(tab.getAttribute("aria-controls"));
    if (panelEl && !counted[panelEl.id] && fleetSeen) { counted[panelEl.id] = true; countUp($$("[data-count]", panelEl)); }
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

  /* Count up, once */
  var fleetSeen = false;
  function fmt(v, el) {
    var n = Math.round(v);
    return el.dataset.format === "comma" ? n.toLocaleString("en-GB") : String(n);
  }
  function countUp(els) {
    if (!motion()) return;
    els.forEach(function (el, i) {
      var end = parseFloat(el.dataset.count);
      var o = { v: 0 };
      el.textContent = fmt(0, el);
      gsap.to(o, {
        v: end, duration: end > 100 ? 1.6 : 1.1, delay: i * 0.06, ease: "power2.out",
        onUpdate: function () { el.textContent = fmt(o.v, el); },
        onComplete: function () { el.textContent = fmt(end, el); }
      });
    });
  }

  /* Keep project photos decoded once they arrive */
  $$(".project img").forEach(function (im) {
    var d = function () { if (im.decode) im.decode().catch(function () {}); };
    if (im.complete) d(); else im.addEventListener("load", d, { once: true });
  });

  if (!hasGsap) { window.__hasikReady = true; return; }

  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    var lenis = null;
    if (typeof window.Lenis === "function") {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      lenis.on("scroll", headerState);
      var raf = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      window.lenis = lenis;
    }

    var fontsReady = Promise.race([
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(),
      new Promise(function (r) { setTimeout(r, 1800); })
    ]);

    /* Hero */
    var heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .to(".hero-cover", { scaleY: 0, duration: 1.25, ease: "power4.inOut" }, 0.15)
      .fromTo(".hero-img", { scale: 1.06 }, { scale: 1, duration: 2.2, ease: "power2.out" }, 0.15)
      .to(".hero [data-reveal]", { opacity: 1, y: 0, duration: 0.9, stagger: 0.1 }, 0.35);

    var splits = [];
    fontsReady.then(function () {
      var h1 = $(".hero-title");
      if (h1 && window.SplitText) {
        splits.push(SplitText.create(h1, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) {
            gsap.set(h1, { autoAlpha: 1 });
            return gsap.from(self.lines, { yPercent: 108, duration: 1.15, stagger: 0.1, ease: "power4.out", delay: 0.05 });
          }
        }));
      } else if (h1) { gsap.set(h1, { autoAlpha: 1 }); }

      $$(".split").forEach(function (el) {
        if (!window.SplitText) return;
        splits.push(SplitText.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) {
            return gsap.from(self.lines, {
              yPercent: 108, duration: 1, stagger: 0.08, ease: "power4.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true }
            });
          }
        }));
      });
      ScrollTrigger.refresh();
    });

    /* Generic reveals (outside the hero) */
    $$("[data-reveal]").forEach(function (el) {
      if (el.closest(".hero")) return;
      gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });
    ScrollTrigger.batch("[data-stagger]", {
      start: "top 92%", once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", overwrite: true }); }
    });
    ScrollTrigger.batch(".project", {
      start: "top 90%", once: true,
      onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", overwrite: true }); }
    });

    /* Facts count up */
    ScrollTrigger.create({
      trigger: ".facts", start: "top 85%", once: true,
      onEnter: function () { countUp($$(".facts [data-count]")); }
    });
    /* Fleet count up */
    ScrollTrigger.create({
      trigger: ".fleet", start: "top 80%", once: true,
      onEnter: function () {
        fleetSeen = true;
        var vis = $$(".tab-panel").filter(function (p) { return !p.hidden; })[0];
        if (vis) { counted[vis.id] = true; countUp($$("[data-count]", vis)); }
      }
    });

    /* Image reveals: a cover panel slides away while the photo settles */
    $$("[data-img-reveal]").forEach(function (frame) {
      var cover = document.createElement("span");
      cover.className = "img-cover";
      cover.setAttribute("aria-hidden", "true");
      frame.appendChild(cover);
      var img = frame.querySelector("img");
      var tl = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 82%", once: true } });
      tl.to(cover, { scaleX: 0, duration: 1.2, ease: "power4.inOut" })
        .fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
    });
    $$(".project-media").forEach(function (m) {
      var img = m.querySelector("img, svg");
      if (!img) return;
      gsap.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: m, start: "top 90%", once: true } });
    });

    /* Map: pins drop in, yards follow */
    ScrollTrigger.create({
      trigger: ".map-canvas", start: "top 75%", once: true,
      onEnter: function () {
        gsap.fromTo(".pin", { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: "back.out(2)", delay: 0.2 });
        gsap.fromTo(".yard", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.5, stagger: 0.08, ease: "power2.out", delay: 0.75 });
      }
    });

    /* CTA contour drifts with the scroll */
    gsap.fromTo(".topo", { rotation: -6, yPercent: -4 }, {
      rotation: 6, yPercent: 4, ease: "none",
      scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true }
    });

    /* Hero photo drifts slightly as you leave it */
    gsap.to(".hero-frame picture", {
      yPercent: 8, ease: "none",
      scrollTrigger: { trigger: ".hero-media", start: "top top", end: "bottom top", scrub: true }
    });

    window.addEventListener("load", function () { ScrollTrigger.refresh(); });

    return function () {
      splits.forEach(function (s) { s.revert(); });
      if (lenis) { lenis.destroy(); window.lenis = null; }
    };
  });

  window.__hasikReady = true;
})();
