/* Bunood Legal: concept build by Marketlube (28 Oct 2026). Shared by index.html and ar.html.
   Page strings live in each page's #bunood-data JSON, so this file holds no copy of its own. */
(function () {
  "use strict";
  var d = document, html = d.documentElement;
  var RTL = html.getAttribute("dir") === "rtl";
  var data = {};
  try { data = JSON.parse(d.getElementById("bunood-data").textContent); } catch (e) { data = {}; }
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var lenis = null;

  function headerOffset() {
    var bar = parseFloat(getComputedStyle(html).getPropertyValue("--mlc-h")) || 34;
    var head = $(".site-header");
    return bar + (head ? head.offsetHeight : 72) + 8;
  }

  /* ---------- Header state ---------- */
  var header = $(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", (window.scrollY || 0) > 40);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menu = $("#menu"), menuBtn = $(".menu-btn");
  function setMenu(open, returnFocus) {
    if (!menu || !menuBtn) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.hidden = !open;
    d.body.style.overflow = open ? "hidden" : "";
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
    if (open) { var first = $("a", menu); if (first) first.focus(); }
    else if (returnFocus) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true", true); });
  d.addEventListener("keydown", function (e) {
    if (!menuBtn || menuBtn.getAttribute("aria-expanded") !== "true") return;
    if (e.key === "Escape") { setMenu(false, true); return; }
    if (e.key !== "Tab") return;
    /* Keep focus inside the open menu: the button and the menu's own links. */
    var loop = [menuBtn].concat($$("a, button", menu));
    var i = loop.indexOf(d.activeElement);
    if (i === -1 || (!e.shiftKey && i === loop.length - 1) || (e.shiftKey && i === 0)) {
      e.preventDefault();
      loop[e.shiftKey ? (i <= 0 ? loop.length - 1 : i - 1) : (i === -1 || i === loop.length - 1 ? 0 : i + 1)].focus();
    }
  });
  window.matchMedia("(min-width: 1200px)").addEventListener("change", function (e) { if (e.matches) setMenu(false, false); });

  /* ---------- Practice article disclosures (phones) ---------- */
  var phone = window.matchMedia("(max-width: 767px)");
  var arts = $$(".art");
  function setArt(art, open) {
    var b = $(".art-toggle", art);
    art.classList.toggle("is-collapsed", !open);
    if (b) { b.setAttribute("aria-expanded", open ? "true" : "false"); b.textContent = open ? (data.hide || "Hide article") : (data.show || "Read article"); }
  }
  function layoutArts() { arts.forEach(function (a, i) { setArt(a, !phone.matches || i === 0); }); }
  arts.forEach(function (a) {
    var b = $(".art-toggle", a);
    if (b) b.addEventListener("click", function () { setArt(a, a.classList.contains("is-collapsed")); if (window.ScrollTrigger) ScrollTrigger.refresh(); });
  });
  layoutArts();
  phone.addEventListener("change", layoutArts);

  /* ---------- Anchor links through Lenis ---------- */
  function goTo(target) {
    if (!target) return;
    if (target.classList && target.classList.contains("art")) setArt(target, true);
    if (lenis) lenis.scrollTo(target, { offset: -headerOffset(), duration: 1.1 });
    else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - headerOffset(), behavior: "auto" });
    if (!target.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(target.tagName)) target.setAttribute("tabindex", "-1");
    try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  d.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var t = id ? d.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    if (menu && !menu.hidden) setMenu(false, false);
    goTo(t);
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  });

  /* ---------- Matter triage ---------- */
  var tForm = $("#triage-form"), brief = $("#brief");
  var params = new URLSearchParams(location.search);
  ["w", "s", "u"].forEach(function (k) {
    var v = params.get(k);
    if (!v || !tForm) return;
    var inp = tForm.querySelector('input[name="' + k + '"][value="' + v.replace(/[^a-z]/g, "") + '"]');
    if (inp) inp.checked = true;
  });
  function val(form, name) { var c = form && form.querySelector('input[name="' + name + '"]:checked'); return c ? c.value : ""; }
  function nextWorkingDay(n) {
    var day = new Date(); day.setHours(12, 0, 0, 0);
    var c = 0;
    while (c < n) { day.setDate(day.getDate() + 1); var w = day.getDay(); if (w !== 5 && w !== 6) c++; }
    return day;
  }
  function fmtDate(day) {
    try { return new Intl.DateTimeFormat(data.dateLocale || "en-GB", { weekday: "long", day: "numeric", month: "long" }).format(day); }
    catch (e) { return day.toDateString(); }
  }
  var status = $("#brief-status");
  function renderTriage(e) {
    if (!tForm || !brief || !data.subj) return;
    var w = data.who[val(tForm, "w")] || data.who.company;
    var sk = val(tForm, "s") || "contract", s = data.subj[sk];
    var uk = val(tForm, "u") || "routine", u = data.urg[uk];
    var put = function (k, v) { var el = brief.querySelector('[data-t="' + k + '"]'); if (el) el.textContent = v; };
    put("ref", w.code + "-" + (data.artPrefix || "A") + s.n + "-" + u.code);
    put("team", s.team);
    put("lead", s.lead);
    put("step", u.prefix + s.step);
    put("slot", fmtDate(nextWorkingDay(u.days)) + (data.timeSep || ", ") + u.time);
    put("place", w.place);
    var ul = brief.querySelector('[data-t="docs"]');
    if (ul) {
      ul.textContent = "";
      s.docs.concat([w.doc]).forEach(function (t) { var li = d.createElement("li"); li.textContent = t; ul.appendChild(li); });
    }
    var other = brief.querySelector('[data-t="other"]');
    if (other) other.href = data.otherHref + "?w=" + val(tForm, "w") + "&s=" + sk + "&u=" + uk + "#triage";
    if (status && e) status.textContent = s.team + ". " + s.lead + ". " + fmtDate(nextWorkingDay(u.days)) + (data.timeSep || ", ") + u.time;
  }
  if (tForm) tForm.addEventListener("change", renderTriage);
  renderTriage();
  var useBtn = $("[data-use]");
  if (useBtn) useBtn.addEventListener("click", function () {
    var sel = $("#f-matter");
    if (sel) sel.value = val(tForm, "s") || "contract";
    var sum = $("#f-summary");
    if (sum && !sum.value && val(tForm, "u") === "urgent" && data.urgentNote) { sum.value = data.urgentNote; sum.dispatchEvent(new Event("input")); }
    goTo($("#enquiry"));
    var name = $("#f-name");
    if (name) setTimeout(function () { try { name.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }, 50);
  });

  /* ---------- Forum guide ---------- */
  var gForm = $("#guide-form"), gText = $('[data-g="text"]');
  function renderGuide() {
    if (!gForm || !gText || !data.guide) return;
    var g = data.guide, reg = val(gForm, "reg"), cl = val(gForm, "clause"), emp = val(gForm, "emp");
    var out;
    if (!reg && !cl && !emp) out = g.start;
    else if (emp === "yes" && reg) out = reg === "mainland" ? g.empMainland : reg === "qfc" ? g.empQfc : reg === "fz" ? g.empFz : g.unsure;
    else if (cl === "arb") out = g.arb;
    else if (cl === "court") out = g.court;
    else if (reg && reg !== "ns") out = g[reg] + (cl === "ns" ? " " + g.unsure : "");
    else if (reg === "ns" || cl === "ns") out = g.unsure;
    else out = g.start;
    gText.textContent = out;
  }
  if (gForm) gForm.addEventListener("change", renderGuide);

  /* ---------- First-meeting tabs ---------- */
  var tabs = $$('[role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = d.getElementById(t.getAttribute("aria-controls"));
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t, false); });
    t.addEventListener("keydown", function (e) {
      var k = e.key, n = tabs.length, j = -1;
      var next = RTL ? "ArrowLeft" : "ArrowRight", prev = RTL ? "ArrowRight" : "ArrowLeft";
      if (k === next) j = (i + 1) % n;
      else if (k === prev) j = (i - 1 + n) % n;
      else if (k === "Home") j = 0;
      else if (k === "End") j = n - 1;
      if (j > -1) { e.preventDefault(); selectTab(tabs[j], true); }
    });
  });
  if (tabs.length) selectTab(tabs[0], false);
  var printBtn = $("[data-print]");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  /* ---------- Enquiry form ---------- */
  var sum = $("#f-summary"), count = $("#f-count");
  if (sum && count) {
    var upd = function () {
      var n = String(sum.value.length);
      if (data.digits) n = n.replace(/\d/g, function (x) { return data.digits[+x]; });
      count.textContent = (data.count || "{n} of 600 characters").replace("{n}", n);
    };
    sum.addEventListener("input", upd);
    upd();
  }

  /* ---------- Motion ---------- */
  function ready() { window.__bunoodReady = true; }
  if (!window.gsap || !window.ScrollTrigger) { html.classList.remove("motion"); ready(); return; }
  ready();
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    var tick = null;
    if (window.Lenis) {
      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);
      tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      window.lenis = lenis;
    }
    var once = function (el, start) { return { trigger: el, start: start || "top 88%", once: true }; };

    gsap.to(".hero-figure img", { scale: 1, duration: 2, ease: "power2.out" });
    gsap.to("[data-hero]", { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.09, delay: 0.45 });

    $$("[data-reveal]").forEach(function (el) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", scrollTrigger: once(el) });
    });
    ScrollTrigger.batch("[data-card]", {
      start: "top 92%", once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.09 }); }
    });
    /* Photographs: a paper veil scales away from the bottom up while the photo settles (transform only, in CSS). */
    $$("[data-reveal-img]").forEach(function (el) {
      ScrollTrigger.create({ trigger: el, start: "top 86%", once: true, onEnter: function () { el.classList.add("is-in"); } });
    });
    $$("[data-num] b").forEach(function (el) {
      gsap.to(el, { opacity: 1, x: 0, duration: 1, ease: "power3.out", scrollTrigger: once(el, "top 90%") });
    });
    $$(".rule[data-draw]").forEach(function (el) {
      gsap.to(el, { scaleX: 1, duration: 1.3, ease: "power2.inOut", scrollTrigger: once(el, "top 92%") });
    });
    var lib = $("[data-parallax]");
    if (lib) gsap.fromTo(lib, { yPercent: -6, scale: 1.14 }, { yPercent: 6, scale: 1.14, ease: "none", scrollTrigger: { trigger: lib.closest("section"), start: "top bottom", end: "bottom top", scrub: true } });

    if (window.SplitText) {
      (d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve()).then(function () {
        $$(".js-split").forEach(function (el) {
          var hero = el.id === "hero-h";
          SplitText.create(el, {
            type: "lines,words", mask: "lines", autoSplit: true,
            onSplit: function (self) {
              gsap.set(el, { visibility: "visible" });
              return gsap.from(self.lines, {
                yPercent: 110, duration: hero ? 1.1 : 0.95, ease: "power3.out", stagger: 0.09, delay: hero ? 0.15 : 0,
                scrollTrigger: hero ? undefined : once(el, "top 90%")
              });
            }
          });
        });
        ScrollTrigger.refresh();
      });
    } else {
      gsap.set(".js-split", { visibility: "visible" });
    }

    return function () {
      html.classList.remove("motion");
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = null; }
      if (tick) gsap.ticker.remove(tick);
    };
  });
})();
