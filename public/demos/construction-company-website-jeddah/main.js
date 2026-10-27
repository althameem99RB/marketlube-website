/* Matanah Contracting: concept build by Marketlube (27 Oct 2026). Vanilla JS with GSAP 3.15 and Lenis 1.3.26. */
(function () {
  "use strict";
  window.__matanahReady = true;
  var html = document.documentElement;
  var AR = html.lang === "ar";
  var RTL = html.dir === "rtl";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var hasGsap = typeof window.gsap !== "undefined";
  var lenis = null;

  var T = AR ? {
    showing: function (n, t) { return "عرض " + n + " من " + t + " مشاريع"; },
    docs: function (n) {
      if (n === 0) return "لم يُختر أي مستند";
      if (n === 1) return "مستند واحد مختار";
      if (n === 2) return "مستندان مختاران";
      return "مستندات مختارة";
    },
    sheet: "بطاقة المشروع",
    apply: "التقديم على وظيفة: "
  } : {
    showing: function (n, t) { return "Showing " + n + " of " + t + " projects"; },
    docs: function (n) { return n === 1 ? "document selected" : "documents selected"; },
    sheet: "Project sheet",
    apply: "Apply: "
  };

  function headerOffset() {
    var bar = parseFloat(getComputedStyle(html).getPropertyValue("--mlc-h")) || 34;
    var h = $("#siteHeader");
    return bar + (h ? h.getBoundingClientRect().height : 64) + 8;
  }

  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -headerOffset(), duration: 1.2 });
    else el.scrollIntoView({ behavior: "auto", block: "start" });
  }

  /* Mobile menu */
  var menuBtn = $("#menuBtn");
  var panel = $("#menuPanel");
  function setMenu(open, returnFocus) {
    if (!menuBtn || !panel) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      panel.hidden = false;
      panel.classList.remove("is-opening");
      void panel.offsetWidth;
      panel.classList.add("is-opening");
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();
      var first = $("a", panel);
      if (first) first.focus();
    } else {
      panel.hidden = true;
      document.body.style.overflow = "";
      if (lenis) lenis.start();
      if (returnFocus) menuBtn.focus();
    }
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true", false); });
  }
  document.addEventListener("keydown", function (e) {
    if (!menuBtn || menuBtn.getAttribute("aria-expanded") !== "true") return;
    if (e.key === "Escape") { setMenu(false, true); return; }
    if (e.key !== "Tab") return;
    /* Keep Tab inside the open menu: the button plus the panel's links */
    var items = [menuBtn].concat($$("a, button", panel));
    var i = items.indexOf(document.activeElement);
    if (e.shiftKey && (i <= 0)) { e.preventDefault(); items[items.length - 1].focus(); }
    else if (!e.shiftKey && (i === items.length - 1 || i === -1)) { e.preventDefault(); items[0].focus(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 1200 && menuBtn && menuBtn.getAttribute("aria-expanded") === "true") setMenu(false, false);
  });

  /* In-page links (smooth with Lenis, filter-aware for the sector links) */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var target = document.getElementById(id.slice(1));
    if (!target) return;
    e.preventDefault();
    if (panel && !panel.hidden) setMenu(false, false);
    if (a.dataset.filter) applyFilter(a.dataset.filter);
    scrollToEl(target);
    target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    if (history.replaceState) history.replaceState(null, "", id);
  });

  /* Projects: filter, stage, sheet */
  var rows = $$(".proj");
  var chips = $$(".chip");
  var status = $("#filterStatus");
  var stageImgs = $$(".stage-img");
  var activeId = "p1";

  function setActive(id) {
    if (!id || id === activeId) return;
    activeId = id;
    rows.forEach(function (r) { r.classList.toggle("is-active", r.id === id); });
    stageImgs.forEach(function (s) { s.classList.toggle("is-active", s.dataset.for === id); });
    var row = document.getElementById(id);
    if (row) {
      $("#stageNo").textContent = row.dataset.no;
      $("#stageName").textContent = $("h3", row).textContent;
      $("#stageArea").textContent = row.dataset.area;
    }
  }
  rows.forEach(function (r) {
    r.addEventListener("mouseenter", function () { setActive(r.id); });
    r.addEventListener("focusin", function () { setActive(r.id); });
  });

  var motionNow = function () { return html.classList.contains("motion") && window.matchMedia("(prefers-reduced-motion: no-preference)").matches; };

  function applyFilter(f) {
    chips.forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.f === f ? "true" : "false"); });
    var show = function (r) { return f === "all" || r.dataset.sector === f; };
    var useFlip = hasGsap && window.Flip && motionNow();
    var state = useFlip ? Flip.getState(rows) : null;
    var n = 0;
    rows.forEach(function (r) {
      var on = show(r);
      r.style.display = on ? "" : "none";
      if (on) n++;
    });
    if (status) status.textContent = T.showing(n, rows.length);
    var list = $("#projList");
    if (list && list.scrollWidth > list.clientWidth + 2) list.scrollTo({ left: 0 });
    var firstOn = rows.filter(show)[0];
    if (firstOn) { activeId = ""; setActive(firstOn.id); }
    if (useFlip) {
      Flip.from(state, {
        duration: 0.6, ease: "power3.inOut", absolute: true, stagger: 0.03,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.15 }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, duration: 0.25 }); },
        onComplete: function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); }
      });
    } else if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  }
  chips.forEach(function (c) { c.addEventListener("click", function () { applyFilter(c.dataset.f); }); });

  var lastOpener = null;
  function openDialog(d, opener) {
    if (!d || typeof d.showModal !== "function") return;
    lastOpener = opener || null;
    d.showModal();
    if (lenis) lenis.stop();
  }
  $$("dialog.sheet").forEach(function (d) {
    d.addEventListener("close", function () {
      if (lenis) lenis.start();
      if (lastOpener) lastOpener.focus();
    });
    d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    $$("[data-close]", d).forEach(function (b) { b.addEventListener("click", function () { d.close(); }); });
  });

  var sheet = $("#sheet");
  $$("[data-sheet]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var row = document.getElementById(btn.dataset.sheet);
      if (!row || !sheet) return;
      $("#sheetNo").textContent = T.sheet + " " + row.dataset.no;
      $("#sheetMeta").textContent = $(".tag", row).textContent + " · " + $(".proj-area", row).textContent;
      $("#sheetTitle").textContent = $("h3", row).textContent;
      var fig = $("#sheetFig");
      fig.innerHTML = "";
      var img = $(".proj-media img", row).cloneNode(true);
      img.loading = "eager";
      img.sizes = "(min-width: 900px) 880px, 100vw";
      fig.appendChild(img);
      var specs = $("#sheetSpecs");
      specs.innerHTML = "";
      $$(".proj-specs > div", row).forEach(function (d) { specs.appendChild(d.cloneNode(true)); });
      var prog = $('[data-k="prog"]', row);
      if (prog) specs.appendChild(prog.cloneNode(true));
      $("#sheetNotes").innerHTML = $('[data-k="notes"]', row).innerHTML;
      openDialog(sheet, btn);
    });
  });

  var apply = $("#apply");
  $$("[data-apply]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $("#applyTitle").textContent = T.apply + btn.dataset.apply;
      var sel = $("#a-role");
      if (sel) $$("option", sel).forEach(function (o) { o.selected = o.textContent === btn.dataset.apply; });
      openDialog(apply, btn);
    });
  });
  var applyForm = $("#applyForm");
  if (applyForm) applyForm.addEventListener("submit", function () { setTimeout(function () { if (apply.open) apply.close(); }, 50); });

  /* Prequalification picker */
  var boxes = $$('#pqForm input[name="docs"]');
  function countDocs() {
    var n = boxes.filter(function (b) { return b.checked; }).length;
    var num = $("#pqNum"), lbl = $("#pqLabel");
    if (num) num.textContent = n;
    if (lbl) lbl.textContent = T.docs(n);
    if (num) num.hidden = AR && (n === 0 || n === 1 || n === 2);
  }
  boxes.forEach(function (b) { b.addEventListener("change", countDocs); });
  countDocs();

  /* Current section in the nav */
  var navLinks = $$(".nav a");
  if ("IntersectionObserver" in window && navLinks.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.toggle("is-current", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (l) { var s = document.getElementById(l.getAttribute("href").slice(1)); if (s) io.observe(s); });
  }

  if (!hasGsap) { html.classList.remove("motion"); return; }
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

  /* Desktop: the row nearest the middle of the screen drives the sticky photograph */
  var mmAll = gsap.matchMedia();
  mmAll.add("(min-width: 1100px)", function () {
    rows.forEach(function (r) {
      ScrollTrigger.create({
        trigger: r, start: "top 55%", end: "bottom 55%",
        onToggle: function (self) { if (self.isActive && r.style.display !== "none") setActive(r.id); }
      });
    });
  });

  function startMotion() {
    if (!html.classList.contains("motion")) return;
    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      if (window.Lenis) {
        lenis = new Lenis();
        window.lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        var raf = function (t) { lenis.raf(t * 1000); };
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);
      }

      /* Headings: line reveals */
      $$("[data-split]").forEach(function (el) {
        var isHero = el.classList.contains("hero-title");
        SplitText.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) {
            gsap.set(el, { visibility: "visible" });
            if (self.masks && self.masks.length) gsap.set(self.masks, { paddingTop: "0.06em", paddingBottom: "0.22em", marginTop: "-0.06em", marginBottom: "-0.22em" });
            return gsap.from(self.lines, {
              yPercent: 112, duration: isHero ? 1.25 : 1, ease: "expo.out", stagger: isHero ? 0.12 : 0.08, delay: isHero ? 0.25 : 0,
              scrollTrigger: isHero ? null : { trigger: el, start: "top 88%", once: true }
            });
          }
        });
      });

      /* Hero photograph and counters */
      var frame = $(".hero-frame");
      if (frame) {
        gsap.to(frame, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", delay: 0.35 });
        gsap.to($("img", frame), { scale: 1, duration: 2.4, ease: "power3.out", delay: 0.35 });
        gsap.to($("img", frame), { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".hero-media", start: "top top", end: "bottom top", scrub: true } });
      }
      $$("[data-count]").forEach(function (el) {
        var end = +el.dataset.count, o = { v: 0 };
        var fmt = function (v) { return Math.round(v).toLocaleString("en-US"); };
        el.textContent = fmt(0);
        gsap.to(o, {
          v: end, duration: 1.8, ease: "power2.out", delay: 0.9,
          onUpdate: function () { el.textContent = fmt(o.v); },
          onComplete: function () { el.textContent = fmt(end); },
          scrollTrigger: { trigger: ".spec-strip", start: "top 95%", once: true }
        });
      });

      /* Reveals: staggered, once */
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%", once: true,
        onEnter: function (batch) { gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }); }
      });
      $$("[data-clip]").forEach(function (el) {
        gsap.to(el, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        var im = $("img", el);
        if (im) gsap.fromTo(im, { scale: 1.14 }, { scale: 1, duration: 2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      });

      return function () {
        if (lenis) { lenis.destroy(); lenis = null; window.lenis = null; }
      };
    });

    /* Sector blocks: the number drifts against the block, only where the blocks are tall enough to give it room */
    mm.add("(min-width: 760px) and (prefers-reduced-motion: no-preference)", function () {
      $$(".sector-no").forEach(function (n) {
        gsap.fromTo(n, { y: 24 }, { y: -12, ease: "none", scrollTrigger: { trigger: n.closest(".sector"), start: "top bottom", end: "bottom top", scrub: true } });
      });
    });

    /* Delivery: pinned horizontal run on wide screens only */
    mm.add("(min-width: 1100px) and (prefers-reduced-motion: no-preference)", function () {
      var sec = $(".delivery"), track = $(".steps"), rail = $(".steps-rail i");
      if (!sec || !track) return;
      sec.classList.add("is-pinnable");
      var view = $(".steps-view");
      var dist = function () { return Math.max(0, track.scrollWidth - view.clientWidth); };
      gsap.set(rail, { scaleX: 0 });
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: sec, start: function () { return "top " + (headerOffset() - 8) + "px"; },
          end: function () { return "+=" + Math.max(dist(), 1); },
          pin: true, scrub: 0.6, invalidateOnRefresh: true, anticipatePin: 1
        }
      });
      tl.to(track, { x: function () { return (RTL ? 1 : -1) * dist(); }, ease: "none" }, 0)
        .to(rail, { scaleX: 1, ease: "none" }, 0);
      ScrollTrigger.refresh();
      return function () { sec.classList.remove("is-pinnable"); gsap.set([track, rail], { clearProps: "all" }); };
    });
  }

  var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  var started = false;
  var go = function () { if (started) return; started = true; startMotion(); };
  Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 2500); })]).then(go, go);
})();
