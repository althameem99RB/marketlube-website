/* Dayyin Jewellers: concept build by Marketlube (28 Oct 2026). Fictional brand, sample rates only. */
(function () {
  "use strict";
  var root = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (!hasGsap) root.classList.remove("js-motion");
  var motionOn = function () { return hasGsap && root.classList.contains("js-motion"); };

  /* ---------- Rate engine: one source for every figure on the page ---------- */
  var RATES = {
    fils: { 24: 48200, 22: 44300, 21: 42400, 18: 36300 }, // selling rate per gram, in fils (1 BHD = 1,000 fils)
    setShort: "28 Oct 2026, 09:30",
    setLong: "Wednesday 28 October 2026 at 09:30",
    sample: true
  };
  var nf = new Intl.NumberFormat("en-BH", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  var bhd = function (fils) { return "BHD " + nf.format(fils / 1000); };
  var grams = function (c) { return (c / 100).toFixed(2) + " g"; };
  var toCenti = function (v) { var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? Math.round(n * 100) : NaN; };
  var toFils = function (v) { var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) ? Math.round(n * 1000) : NaN; };

  function price(k, wC, mkF, extraF) {
    var gold = Math.round(wC * RATES.fils[k] / 100);
    var mk = Math.round(wC * mkF / 100);
    var sub = gold + mk + (extraF || 0);
    var vat = Math.round(sub / 10);
    var total = sub + vat;
    return { k: k, wC: wC, mkF: mkF, gold: gold, mk: mk, extra: extraF || 0, sub: sub, vat: vat, total: total, ppg: Math.round(total * 100 / wC) };
  }

  $$("[data-rate]").forEach(function (el) { el.textContent = bhd(RATES.fils[el.getAttribute("data-rate")]); });
  $$("[data-rate-fig]").forEach(function (el) { el.textContent = nf.format(RATES.fils[el.getAttribute("data-rate-fig")] / 1000); });
  $$("[data-set-short]").forEach(function (el) { el.textContent = RATES.setShort; });
  $$("[data-set-long]").forEach(function (el) { el.textContent = RATES.setLong; });

  /* ---------- Piece slips ---------- */
  var slips = {};
  var calcW = $("#calc-w"), calcMk = $("#calc-mk"), calcHint = $("#calc-hint");
  var hintText = calcHint ? calcHint.textContent : "";

  function readState(slip) {
    var code = slip.getAttribute("data-piece");
    var k = +slip.getAttribute("data-k"), wC, mkF = toFils(slip.getAttribute("data-mk")), extra = toFils(slip.getAttribute("data-extra") || 0);
    if (code === "CALC") {
      var kr = $('input[name="calc-k"]:checked');
      if (kr) k = +kr.value;
      wC = toCenti(calcW.value);
      mkF = toFils(calcMk.value);
      var badW = !(wC > 0 && wC <= 500000), badM = !(mkF >= 0 && mkF <= 100000);
      calcW.setAttribute("aria-invalid", String(badW));
      calcMk.setAttribute("aria-invalid", String(badM));
      if (calcHint) calcHint.textContent = badW ? "Enter a weight above zero in grams, for example 12.35." : badM ? "Enter a making charge in dinars per gram, for example 4.500." : hintText;
      if (badW || badM) return null;
      return { code: code, name: "Your piece", p: price(k, wC, mkF, 0) };
    }
    var r = $('input[type="radio"]:checked', slip);
    if (r) k = +r.value;
    var parts = $$("input[data-part]", slip);
    if (parts.length) {
      wC = parts.reduce(function (s, p) { return s + (p.checked ? toCenti(p.value) : 0); }, 0);
      if (!wC) return null;
    } else {
      var w = $("[data-w]", slip);
      wC = toCenti(w ? w.value : 0);
    }
    return { code: code, name: slip.getAttribute("data-name"), p: price(k, wC, mkF, extra) };
  }

  function setText(slip, f, txt, changed) {
    var el = $('[data-f="' + f + '"]', slip);
    if (!el || el.textContent === txt) return;
    el.textContent = txt;
    if (f !== "total" && f !== "mkr" && f !== "ppg") changed.push(el);
  }

  function render(slip, animate) {
    var s = readState(slip);
    var code = slip.getAttribute("data-piece");
    var rec = slips[code];
    if (!s) {
      if (rec && $$("input[data-part]", slip).length) {
        var t = $('[data-f="total"]', slip);
        t.textContent = "Choose a piece";
      }
      return;
    }
    var p = s.p, changed = [];
    setText(slip, "k", p.k + "K", changed);
    setText(slip, "w", grams(p.wC), changed);
    setText(slip, "gold", bhd(p.gold), changed);
    setText(slip, "mkr", "(" + bhd(p.mkF) + " per g)", changed);
    setText(slip, "mk", bhd(p.mk), changed);
    if (p.extra) setText(slip, "extra", bhd(p.extra), changed);
    setText(slip, "sub", bhd(p.sub), changed);
    setText(slip, "vat", bhd(p.vat), changed);
    setText(slip, "ppg", bhd(p.ppg), changed);
    var totalEl = $('[data-f="total"]', slip);
    var prev = rec && rec.total != null ? rec.total : p.total;
    if (rec && rec.tween) rec.tween.kill();
    if (animate && motionOn() && prev !== p.total) {
      var o = { v: prev };
      rec.tween = gsap.to(o, { v: p.total, duration: 0.7, ease: "power2.out", onUpdate: function () { totalEl.textContent = bhd(Math.round(o.v)); } });
      gsap.fromTo(changed, { opacity: 0.25, y: 6 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: "power2.out", clearProps: "opacity,transform" });
    } else {
      totalEl.textContent = bhd(p.total);
    }
    if (animate) {
      changed.forEach(function (el) { el.classList.add("is-tick"); setTimeout(function () { el.classList.remove("is-tick"); }, 900); });
      var live = $("[data-live]", slip);
      if (live) {
        clearTimeout(rec.liveT);
        rec.liveT = setTimeout(function () { live.textContent = s.name + ", " + p.k + "K, " + grams(p.wC) + ": total " + bhd(p.total) + " including VAT."; }, 400);
      }
    }
    rec.total = p.total;
    rec.state = s;
    updateDrawer();
  }

  $$(".slip[data-piece]").forEach(function (slip) {
    var code = slip.getAttribute("data-piece");
    slips[code] = { el: slip, total: null, state: null };
    if (code !== "CALC") slip.addEventListener("change", function (e) {
      var parts = $$("input[data-part]", slip);
      if (parts.length && !parts.some(function (p) { return p.checked; })) {
        e.target.checked = true;
        var live = $("[data-live]", slip);
        if (live) live.textContent = "Keep at least one piece of the set on the slip.";
        return;
      }
      render(slip, true);
    });
  });
  var calcSlip = $('.slip[data-piece="CALC"]');
  if (calcSlip) {
    $("#calc").addEventListener("input", function () { render(calcSlip, true); });
    $("#calc").addEventListener("change", function () { render(calcSlip, true); });
    $("#calc").addEventListener("submit", function (e) { e.preventDefault(); });
  }

  /* ---------- Compare drawer (up to three pieces, by price per gram) ---------- */
  var drawer = $("#cmpd"), dToggle = $("#cmpd-toggle"), dPanel = $("#cmpd-panel"), dList = $("#cmpd-list"), dN = $("#cmpd-n"), dMsg = $("#cmpd-msg");
  var picks = [];
  function setPanel(open) {
    dPanel.hidden = !open;
    dToggle.setAttribute("aria-expanded", String(open));
    dToggle.textContent = open ? "Close compare" : "Open compare";
  }
  function updateDrawer() {
    if (!drawer) return;
    var wasHidden = drawer.hidden;
    drawer.hidden = picks.length === 0;
    root.style.setProperty("--cmpd-space", picks.length ? "84px" : "0px");
    if (!picks.length) { setPanel(false); return; }
    if (wasHidden && motionOn()) gsap.fromTo(drawer, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out", clearProps: "opacity,transform" });
    dN.textContent = picks.length;
    var items = picks.map(function (c) { return slips[c].state; }).filter(Boolean);
    var low = items.length > 1 ? Math.min.apply(null, items.map(function (s) { return s.p.ppg; })) : -1;
    dList.innerHTML = "";
    items.forEach(function (s) {
      var p = s.p, li = document.createElement("li");
      li.className = "cmpd__item" + (p.ppg === low ? " is-low" : "");
      li.innerHTML =
        '<p class="cmpd__code">' + (s.code === "CALC" ? "WORKED OUT" : s.code) + "</p>" +
        '<p class="cmpd__name">' + s.name + "</p>" +
        (p.ppg === low ? '<p class="cmpd__low">Lowest per gram</p>' : "") +
        '<p class="cmpd__ppg">' + bhd(p.ppg) + "<small>per g, all in</small></p>" +
        '<p class="cmpd__meta"><span>' + p.k + "K, <b>" + grams(p.wC) + "</b></span><span>Making <b>" + bhd(p.mkF) + "</b> per g</span><span>Total <b>" + bhd(p.total) + "</b> with VAT</span></p>";
      var rm = document.createElement("button");
      rm.type = "button";
      rm.className = "cmpd__rm";
      rm.textContent = "Remove";
      rm.setAttribute("aria-label", "Remove " + s.name + " from compare");
      rm.addEventListener("click", function () { toggle(s.code); if (picks.length) dToggle.focus(); });
      li.appendChild(rm);
      dList.appendChild(li);
    });
  }
  function toggle(code) {
    var i = picks.indexOf(code), btn = $("[data-compare]", slips[code].el);
    dMsg.textContent = "";
    if (i > -1) {
      picks.splice(i, 1);
      btn.setAttribute("aria-pressed", "false");
      btn.textContent = "Add to compare";
    } else {
      if (picks.length >= 3) {
        dMsg.textContent = "The drawer holds three pieces. Remove one to add " + slips[code].state.name + ".";
        if (dPanel.hidden) setPanel(true);
        return;
      }
      picks.push(code);
      btn.setAttribute("aria-pressed", "true");
      btn.textContent = "In compare";
    }
    updateDrawer();
  }
  $$("[data-compare]").forEach(function (b) {
    b.addEventListener("click", function () {
      var slip = b.closest(".slip");
      if (!slips[slip.getAttribute("data-piece")].state) return;
      toggle(slip.getAttribute("data-piece"));
    });
  });
  if (dToggle) dToggle.addEventListener("click", function () { setPanel(dPanel.hidden); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && dPanel && !dPanel.hidden && !menuOpen()) { setPanel(false); dToggle.focus(); }
  });

  /* ---------- Header offset and in-page links ---------- */
  var hdr = $(".hdr");
  var offset = function () {
    var bar = parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34;
    return bar + (hdr ? hdr.offsetHeight : 64) + 8;
  };
  function go(target, focusEl) {
    if (!target) return;
    if (window.lenis) window.lenis.scrollTo(target, { offset: -offset(), duration: 1.1 });
    else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset(), behavior: motionOn() ? "smooth" : "auto" });
    var f = focusEl || target;
    if (!focusEl && !f.hasAttribute("tabindex")) f.setAttribute("tabindex", "-1");
    setTimeout(function () { try { f.focus({ preventScroll: true }); } catch (e) {} }, window.lenis ? 700 : 0);
  }

  /* ---------- Mobile menu ---------- */
  var mbtn = $(".menu-btn"), menu = $("#menu"), mlabel = $(".menu-btn__label");
  function menuOpen() { return !!mbtn && mbtn.getAttribute("aria-expanded") === "true"; }
  function openMenu() {
    menu.hidden = false;
    mbtn.setAttribute("aria-expanded", "true");
    mlabel.textContent = "Close";
    document.body.classList.add("menu-open");
    if (window.lenis) window.lenis.stop();
    if (motionOn()) gsap.from($$("li, .menu__foot", menu), { opacity: 0, y: 16, duration: 0.45, stagger: 0.04, ease: "power3.out", clearProps: "opacity,transform" });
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
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    window.addEventListener("resize", function () { if (menuOpen() && window.innerWidth >= 1100) closeMenu(false); });
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    if (menuOpen()) closeMenu(false);
    var purpose = a.getAttribute("data-purpose");
    if (purpose) { var r = $('#book input[name="purpose"][value="' + purpose + '"]'); if (r) r.checked = true; }
    if (id === "top") {
      if (window.lenis) window.lenis.scrollTo(0, { duration: 1.1 }); else window.scrollTo({ top: 0, behavior: motionOn() ? "smooth" : "auto" });
      return;
    }
    go(t);
  });

  /* ---------- Booking: time slots from opening hours ---------- */
  var dateIn = $("#book-date"), slotsEl = $("#book-slots"), dayEl = $("#book-day");
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MORNING = ["9:30", "10:30", "11:30", "12:30"], EVENING = ["16:30", "17:30", "18:30", "19:30", "20:30"];
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var iso = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  function buildSlots() {
    if (!dateIn || !slotsEl) return;
    slotsEl.innerHTML = "";
    if (!dateIn.value) { dayEl.textContent = "Choose a date to see the times."; return; }
    var parts = dateIn.value.split("-"), d = new Date(+parts[0], +parts[1] - 1, +parts[2], 12);
    var fri = d.getDay() === 5;
    var list = fri ? EVENING : MORNING.concat(EVENING);
    var now = new Date(), today = iso(now) === dateIn.value;
    var minsNow = now.getHours() * 60 + now.getMinutes() + 60;
    if (today) list = list.filter(function (t) { var hm = t.split(":"); return +hm[0] * 60 + +hm[1] >= minsNow; });
    dayEl.textContent = DAYS[d.getDay()] + ": " + (fri ? "evening only, 16:30 to 21:30." : "morning and evening.") + (list.length ? "" : " No times left today, choose another date.");
    list.forEach(function (t, i) {
      var l = document.createElement("label");
      l.innerHTML = '<input type="radio" name="time" value="' + t + '"' + (i === 0 ? " checked" : "") + "><span>" + t + "</span>";
      slotsEl.appendChild(l);
    });
  }
  if (dateIn) {
    var now = new Date();
    dateIn.min = iso(now);
    var next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 12);
    dateIn.value = iso(next);
    dateIn.addEventListener("change", buildSlots);
    buildSlots();
  }

  /* Render every slip once from the rate engine (same figures as the printed HTML) */
  Object.keys(slips).forEach(function (c) { render(slips[c].el, false); });

  /* ---------- Motion ---------- */
  if (!hasGsap) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);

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

    /* Hero: copy rises in; the bangle is painted at once (it is the LCP image) and only settles in scale */
    gsap.to("[data-hero]", { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", delay: 0.35 });
    var heroImg = $("[data-hero-img] img");
    if (heroImg) gsap.fromTo(heroImg, { scale: 1.06 }, { scale: 1, duration: 1.8, ease: "power3.out", clearProps: "transform" });

    var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    var ready = Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1800); })]);
    ready.then(function () {
      var title = $(".hero__title");
      if (window.SplitText && title) {
        SplitText.create(title, {
          type: "lines,words", mask: "lines", autoSplit: true, linesClass: "split-line",
          onSplit: function (self) {
            gsap.set(title, { opacity: 1 });
            return gsap.from(self.lines, { yPercent: 105, duration: 1.15, stagger: 0.1, ease: "power4.out", delay: 0.1 });
          }
        });
      } else if (title) gsap.to(title, { opacity: 1, duration: 0.6 });

      $$("[data-split]").forEach(function (h) {
        if (!window.SplitText) { gsap.to(h, { opacity: 1, duration: 0.6, scrollTrigger: { trigger: h, start: "top 90%", once: true } }); return; }
        SplitText.create(h, {
          type: "lines,words", mask: "lines", autoSplit: true, linesClass: "split-line",
          onSplit: function (self) {
            gsap.set(h, { opacity: 1 });
            return gsap.from(self.lines, { yPercent: 105, duration: 1, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 90%", once: true } });
          }
        });
      });
      ScrollTrigger.refresh();
    });

    /* Text and block reveals */
    ScrollTrigger.batch("[data-r]", {
      start: "top 92%", once: true,
      onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: "power3.out", overwrite: true }); }
    });

    /* Photo reveals: clip up from the bottom while the piece settles from 1.06 */
    $$("[data-img]").forEach(function (f) {
      var img = $("img", f);
      gsap.timeline({ scrollTrigger: { trigger: f, start: "top 90%", once: true } })
        .to(f, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.25, ease: "power4.inOut" })
        .fromTo(img, { scale: 1.06 }, { scale: 1, duration: 1.7, ease: "power3.out", clearProps: "transform" }, 0);
    });

    /* Piece cards, staggered */
    gsap.from(".pc", {
      opacity: 0, y: 40, duration: 0.9, stagger: 0.12, ease: "power3.out", clearProps: "opacity,transform",
      scrollTrigger: { trigger: ".pieces__grid", start: "top 88%", once: true }
    });

    /* Receipt rows print in one by one; the total ticks up once */
    $$(".slip").forEach(function (slip) {
      var rows = $$(".slip__rows > div", slip);
      var totalEl = $('[data-f="total"]', slip), rec = slips[slip.getAttribute("data-piece")];
      gsap.from(rows, {
        opacity: 0, y: 8, duration: 0.5, stagger: 0.06, ease: "power2.out", clearProps: "opacity,transform",
        scrollTrigger: {
          trigger: slip, start: "top 85%", once: true,
          onEnter: function () {
            if (!rec || !rec.state) return;
            var end = rec.state.p.total, o = { v: Math.round(end * 0.86) };
            rec.tween = gsap.to(o, { v: end, duration: 1.1, delay: rows.length * 0.06, ease: "power3.out", onUpdate: function () { totalEl.textContent = bhd(Math.round(o.v)); } });
          }
        }
      });
    });

    /* Rate figures roll up to the morning's rate */
    var figs = $$("[data-rate-fig]");
    ScrollTrigger.create({
      trigger: ".rates", start: "top 85%", once: true,
      onEnter: function () {
        figs.forEach(function (el, i) {
          var end = RATES.fils[el.getAttribute("data-rate-fig")], o = { v: end - 1800 };
          gsap.to(o, { v: end, duration: 1.2, delay: i * 0.08, ease: "power3.out", onUpdate: function () { el.textContent = nf.format(Math.round(o.v) / 1000); } });
          gsap.from(el, { yPercent: 40, opacity: 0, duration: 0.6, delay: i * 0.08, ease: "power3.out", clearProps: "opacity,transform" });
        });
      }
    });

    return function () {
      if (lenis) { gsap.ticker.remove(raf); lenis.destroy(); }
      window.lenis = null;
      root.classList.remove("js-motion");
    };
  });
})();
