/* Padavu Entrance Academy, concept build by Marketlube (27 Oct 2026) */
(function () {
  "use strict";
  window.__pdvReady = true;
  var root = document.documentElement;
  var hasGsap = typeof window.gsap !== "undefined";
  if (!hasGsap) root.classList.remove("motion");
  var motionOK = function () { return root.classList.contains("motion") && window.matchMedia("(prefers-reduced-motion: no-preference)").matches; };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  if (hasGsap) {
    var plugins = [window.ScrollTrigger, window.SplitText, window.Flip].filter(Boolean);
    gsap.registerPlugin.apply(gsap, plugins);
  }

  /* ---------- Smooth scroll ---------- */
  var lenis = null;
  if (motionOK() && typeof window.Lenis !== "undefined") {
    lenis = new Lenis();
    window.lenis = lenis;
    if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  var head = $(".site-head");
  function headOffset() {
    var bar = parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34;
    return bar + (head ? head.offsetHeight : 64) + 12;
  }
  function goTo(target) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -headOffset(), duration: 1.1 });
    else {
      var y = target.getBoundingClientRect().top + window.scrollY - headOffset();
      window.scrollTo({ top: y, behavior: "auto" });
    }
  }

  /* ---------- Mobile menu ---------- */
  var menu = $("#menu");
  var menuBtn = $(".menu-btn");
  function setMenu(open, focusBack) {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
    if (open) {
      head.classList.remove("is-hidden");
      var first = $("a", menu);
      if (first) first.focus();
      if (motionOK()) gsap.from($$(".menu-list li", menu), { y: 18, opacity: 0, duration: 0.45, stagger: 0.035, ease: "power3.out" });
    } else if (focusBack) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { setMenu(menuBtn.getAttribute("aria-expanded") !== "true", false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) { setMenu(false, true); }
  });
  window.addEventListener("resize", function () { if (!menu.hidden && window.innerWidth >= 1180) setMenu(false, false); });

  /* ---------- In-page links ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var t = id ? document.getElementById(id) : null;
    if (!t) return;
    e.preventDefault();
    if (!menu.hidden) setMenu(false, false);
    if (a.dataset.tabLink) selectTab(a.dataset.tabLink, false);
    if (a.dataset.batchLink) setBatch(a.dataset.batchLink);
    if (a.dataset.fee) flashFee(a.dataset.fee);
    if (id === "top") { if (lenis) lenis.scrollTo(0, { duration: 1.1 }); else window.scrollTo(0, 0); }
    else goTo(t);
    if (id !== "top") {
      t.setAttribute("tabindex", "-1");
      t.focus({ preventScroll: true });
    }
  });

  /* ---------- Header hide on scroll down ---------- */
  var lastY = window.scrollY;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (menu.hidden) {
      if (y > 320 && y > lastY + 4) head.classList.add("is-hidden");
      else if (y < lastY - 4 || y < 120) head.classList.remove("is-hidden");
    }
    lastY = y;
  }, { passive: true });
  head.addEventListener("focusin", function () { head.classList.remove("is-hidden"); });

  /* ---------- Course tabs ---------- */
  var tabs = $$(".tab");
  function selectTab(key, focus) {
    tabs.forEach(function (t) {
      var on = t.dataset.tab === key;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var p = document.getElementById(t.getAttribute("aria-controls"));
      p.hidden = !on;
      if (on) {
        if (focus) t.focus();
        if (motionOK()) gsap.fromTo($$(".course", p), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: "power3.out", overwrite: true });
        else $$(".course", p).forEach(function (c) { c.style.opacity = 1; c.style.transform = "none"; });
      }
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t.dataset.tab, false); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n].dataset.tab, true); }
    });
  });

  /* ---------- Fee row flash + instalments ---------- */
  function flashFee(key) {
    var row = $('[data-fee-row="' + key + '"]');
    if (!row) return;
    row.classList.add("is-target");
    setTimeout(function () { row.classList.remove("is-target"); }, 2600);
  }
  var instBtn = $("#inst-toggle");
  instBtn.addEventListener("click", function () {
    var on = instBtn.getAttribute("aria-pressed") !== "true";
    instBtn.setAttribute("aria-pressed", on ? "true" : "false");
    var rows = $$(".ftable tr.inst");
    rows.forEach(function (r) { r.hidden = !on; });
    if (on && motionOK()) gsap.from(rows.map(function (r) { return r.querySelector("span"); }), { opacity: 0, y: -8, duration: 0.4, stagger: 0.03, ease: "power2.out" });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  });

  /* ---------- Demo form: next four Saturdays ---------- */
  (function () {
    var sel = $("#f-sat");
    if (!sel) return;
    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    var add = (6 - d.getDay() + 7) % 7 || 7;
    d.setDate(d.getDate() + add);
    sel.innerHTML = "";
    for (var i = 0; i < 4; i++) {
      var o = document.createElement("option");
      o.textContent = "Saturday " + d.getDate() + " " + months[d.getMonth()];
      sel.appendChild(o);
      d.setDate(d.getDate() + 7);
    }
  })();

  /* ---------- Timetable / batch finder ---------- */
  var DAYS = [["Mon", "തിങ്കൾ", "Monday"], ["Tue", "ചൊവ്വ", "Tuesday"], ["Wed", "ബുധൻ", "Wednesday"], ["Thu", "വ്യാഴം", "Thursday"], ["Fri", "വെള്ളി", "Friday"], ["Sat", "ശനി", "Saturday"], ["Sun", "ഞായർ", "Sunday"]];
  var PAIRS = {
    neet: ["Physics · Chemistry", "Botany · Zoology", "Chemistry · Physics", "Zoology · Botany", "Physics · Biology"],
    jee: ["Maths · Physics", "Maths · Chemistry", "Maths · Physics", "Maths · Chemistry", "Physics · Chemistry"],
    keam: ["Maths · Physics", "Chemistry · Maths", "Physics · Chemistry", "Maths · Physics", "Maths · Chemistry"]
  };
  var EXAM_NAME = { neet: "NEET", jee: "JEE Main", keam: "KEAM" };
  var TEST_NAME = { neet: "NEET pattern", jee: "JEE pattern", keam: "KEAM pattern" };
  function m(t) { var p = t.split(":"); return +p[0] * 60 + (+p[1] || 0); }
  var BATCHES = {
    p1: { name: "Plus One integrated", start: "2 June 2027", build: function () {
      var s = [];
      [0, 1, 2, 3, 4].forEach(function (d) { s.push({ d: d, k: "a", a: "16:30", b: "19:30", kind: "class", pair: d }); });
      s.push({ d: 5, k: "a", a: "9:00", b: "12:00", kind: "test", title: "Saturday test + review" });
      return s; } },
    p2: { name: "Plus Two integrated", start: "2 June 2027", build: function () {
      var s = [];
      [0, 2, 4].forEach(function (d) { s.push({ d: d, k: "a", a: "16:30", b: "19:30", kind: "class", pair: d }); });
      [1, 3].forEach(function (d) { s.push({ d: d, k: "a", a: "16:30", b: "18:30", kind: "class", pair: d }); });
      s.push({ d: 5, k: "a", a: "9:00", b: "12:30", kind: "test", title: "Saturday test + review" });
      return s; } },
    rep: { name: "Repeaters", start: "7 June 2027", build: function () {
      var s = [];
      [0, 1, 2, 3, 4].forEach(function (d) {
        s.push({ d: d, k: "a", a: "9:00", b: "12:30", kind: "class", pair: d });
        s.push({ d: d, k: "l", a: "12:30", b: "13:15", kind: "soft", title: "Lunch" });
        s.push({ d: d, k: "b", a: "13:15", b: "14:30", kind: "class", title: "Problem class" });
        s.push({ d: d, k: "s", a: "14:30", b: "17:00", kind: "soft", title: "Study hall", sub: "Optional, teacher on duty" });
      });
      s.push({ d: 5, k: "a", a: "9:00", b: "12:30", kind: "test", title: "Full mock" });
      return s; } },
    wk: { name: "Weekend KEAM", start: "5 June 2027", only: "keam", build: function () {
      return [
        { d: 2, k: "c", a: "18:30", b: "19:30", kind: "online", title: "Online doubt hour" },
        { d: 5, k: "b", a: "13:30", b: "17:30", kind: "class", title: "Physics · Chemistry · Maths" }
      ]; } }
  };
  var state = { exam: "neet", batch: "p1" };
  var grid = $("#tt-grid"), list = $("#tt-list"), info = $("#batch-info");
  var START = m("8:30"), SLOT = 15;
  var blockEls = {};

  function fmt(t) {
    var v = m(t), h = Math.floor(v / 60), mi = v % 60;
    var h12 = h > 12 ? h - 12 : h;
    return { s: h12 + ":" + (mi < 10 ? "0" : "") + mi, ap: h >= 12 ? "pm" : "am" };
  }
  function range(a, b) {
    var x = fmt(a), y = fmt(b);
    return x.ap === y.ap ? x.s + " to " + y.s + " " + y.ap : x.s + " " + x.ap + " to " + y.s + " " + y.ap;
  }
  function hoursText(mins) {
    var h = Math.floor(mins / 60), r = mins % 60;
    if (!r) return h + " hours a week";
    if (r === 30) return h + ".5 hours a week";
    return h + " h " + r + " min a week";
  }
  function sessions() {
    var exam = state.exam;
    return BATCHES[state.batch].build().map(function (s) {
      var o = {};
      for (var k in s) o[k] = s[k];
      if (o.kind === "class" && o.pair !== undefined) o.title = PAIRS[exam][o.pair];
      if (o.kind === "test" && !o.sub) o.sub = TEST_NAME[exam] + ", OMR";
      if (state.batch === "rep" && o.k === "b") o.sub = "Last week's wrong answers";
      if (state.batch === "wk" && o.kind === "class") o.sub = "KEAM pattern";
      o.key = "d" + o.d + o.k;
      return o;
    });
  }

  // static grid scaffold
  (function scaffold() {
    var frag = document.createDocumentFragment();
    var corner = document.createElement("div");
    corner.style.gridColumn = "1"; corner.style.gridRow = "1";
    frag.appendChild(corner);
    DAYS.forEach(function (d, i) {
      var h = document.createElement("div");
      h.className = "tt-day";
      h.style.gridColumn = String(i + 2);
      h.innerHTML = "<b>" + d[0] + "</b><span lang=\"ml\">" + d[1] + "</span>";
      frag.appendChild(h);
      if (i < 6) {
        var c = document.createElement("div");
        c.className = "tt-col";
        c.style.gridColumn = String(i + 2);
        frag.appendChild(c);
      }
    });
    for (var hr = 9; hr <= 19; hr++) {
      var row = (hr * 60 - START) / SLOT + 2;
      var line = document.createElement("div");
      line.className = "tt-hour";
      line.style.gridRow = String(row);
      frag.appendChild(line);
      var lab = document.createElement("div");
      lab.className = "tt-hl";
      lab.style.gridRow = String(row);
      lab.textContent = (hr > 12 ? hr - 12 : hr) + (hr >= 12 ? " pm" : " am");
      frag.appendChild(lab);
    }
    var hol = document.createElement("div");
    hol.className = "tt-hol";
    hol.innerHTML = "<p>Holiday: no classes, no tests</p>";
    frag.appendChild(hol);
    grid.appendChild(frag);
  })();

  function blockFor(key) {
    if (!blockEls[key]) {
      var b = document.createElement("div");
      b.className = "tt-b";
      b.innerHTML = '<span class="t"></span><span class="n"></span><span class="s"></span>';
      b.style.display = "none";
      grid.appendChild(b);
      blockEls[key] = b;
    }
    return blockEls[key];
  }

  function paintGrid(list) {
    var used = {};
    list.forEach(function (s) {
      var b = blockFor(s.key);
      used[s.key] = true;
      var r1 = (m(s.a) - START) / SLOT + 2, r2 = (m(s.b) - START) / SLOT + 2;
      b.style.gridColumn = String(s.d + 2);
      b.style.gridRow = r1 + " / " + r2;
      b.style.display = "";
      b.className = "tt-b " + s.kind + (r2 - r1 <= 3 ? " short" : "");
      b.querySelector(".t").textContent = range(s.a, s.b);
      b.querySelector(".n").textContent = s.title || "";
      b.querySelector(".s").textContent = s.sub || "";
    });
    Object.keys(blockEls).forEach(function (k) { if (!used[k]) blockEls[k].style.display = "none"; });
  }

  function paintList(ss) {
    var html = "";
    DAYS.forEach(function (d, i) {
      if (i === 6) {
        html += '<div class="day off"><h3>' + d[2] + '<span lang="ml">' + d[1] + '</span></h3><p>Holiday: no classes, no tests</p></div>';
        return;
      }
      var items = ss.filter(function (s) { return s.d === i; }).sort(function (a, b) { return m(a.a) - m(b.a); });
      html += '<div class="day' + (items.length ? "" : " off") + '"><h3>' + d[2] + '<span lang="ml">' + d[1] + "</span></h3>";
      if (!items.length) html += "<p>No class for this batch</p>";
      else {
        html += "<ul>";
        items.forEach(function (s) {
          html += '<li class="' + s.kind + '"><span><b>' + range(s.a, s.b) + "</b>" + (s.title || "") + (s.sub ? '<span class="li-sub">' + s.sub + "</span>" : "") + "</span></li>";
        });
        html += "</ul>";
      }
      html += "</div>";
    });
    list.innerHTML = html;
  }

  function paintInfo(ss) {
    var mins = 0, online = 0;
    ss.forEach(function (s) {
      var len = m(s.b) - m(s.a);
      if (s.kind === "class" || s.kind === "test") mins += len;
      if (s.kind === "online") online += len;
    });
    $(".bi-name", info).textContent = BATCHES[state.batch].name + ", " + EXAM_NAME[state.exam];
    $(".bi-hours", info).textContent = hoursText(mins) + (online ? ", plus " + online / 60 + " hour online" : "");
    $(".bi-start", info).textContent = BATCHES[state.batch].start;
  }

  function syncChips() {
    $$("#exam-chips .chip").forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.exam === state.exam ? "true" : "false"); });
    $$("#batch-chips .bchip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.dataset.batch === state.batch ? "true" : "false");
      var only = BATCHES[c.dataset.batch].only;
      if (only && only !== state.exam) c.classList.add("is-off"); else c.classList.remove("is-off");
    });
  }

  function render(animate) {
    var ss = sessions();
    var canFlip = animate && motionOK() && window.Flip && grid.offsetParent !== null;
    var blocks = Object.keys(blockEls).map(function (k) { return blockEls[k]; });
    var st = canFlip ? Flip.getState(blocks) : null;
    paintGrid(ss);
    if (canFlip) {
      Flip.from(st, {
        targets: Object.keys(blockEls).map(function (k) { return blockEls[k]; }),
        duration: 0.7, ease: "power3.inOut", scale: true, absolute: true, stagger: 0.012,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.2, ease: "power2.out" }); }
      });
    }
    paintList(ss);
    if (animate && motionOK() && list.offsetParent !== null) gsap.from($$(".day", list), { opacity: 0, y: 10, duration: 0.35, stagger: 0.03, ease: "power2.out" });
    paintInfo(ss);
    syncChips();
  }

  function setBatch(b) {
    state.batch = b;
    if (BATCHES[b].only) state.exam = BATCHES[b].only;
    render(true);
  }
  $$("#exam-chips .chip").forEach(function (c) {
    c.addEventListener("click", function () {
      state.exam = c.dataset.exam;
      if (BATCHES[state.batch].only && BATCHES[state.batch].only !== state.exam) state.batch = "p2";
      render(true);
    });
  });
  $$("#batch-chips .bchip").forEach(function (c) {
    c.addEventListener("click", function () { setBatch(c.dataset.batch); });
  });
  render(false);

  /* ---------- Motion ---------- */
  if (!hasGsap) return;
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    if (!root.classList.contains("motion")) return;
    var ST = window.ScrollTrigger;

    // hero
    var heroImg = $(".hero-frame img"), heroCover = $(".hero-frame .cover");
    var tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.to(heroCover, { scaleX: 0, duration: 1.05, ease: "power4.inOut" }, 0.1)
      .to(heroImg, { scale: 1, duration: 1.6, ease: "power2.out" }, 0.1)
      .to(".hero-steps span", { y: 0, duration: 0.6, stagger: 0.14, ease: "power3.out" }, 0.75)
      .to(".hero-sub, .hero-actions", { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 }, 0.55);

    // never hold the h1 back for long: go after the fonts, or after 1.2 s if they are slow
    var fontsOrTimeout = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(function (r) { setTimeout(r, 1200); })]);
    fontsOrTimeout.then(function () {
      var h1 = $(".hero-title");
      if (window.SplitText) {
        SplitText.create(h1, {
          type: "lines,words", mask: "lines", autoSplit: true, linesClass: "split-line",
          onSplit: function (self) {
            gsap.set(h1, { visibility: "visible" });
            return gsap.from(self.lines, { yPercent: 105, duration: 0.95, stagger: 0.09, ease: "power4.out", delay: 0.15 });
          }
        });
        $$(".split").forEach(function (h) {
          SplitText.create(h, {
            type: "lines,words", mask: "lines", autoSplit: true, linesClass: "split-line",
            onSplit: function (self) {
              return gsap.from(self.lines, { yPercent: 105, duration: 0.85, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
            }
          });
        });
      } else gsap.set(h1, { visibility: "visible" });
      if (ST) ST.refresh();
    });

    // generic reveals (hero ones handled above)
    $$("[data-r]").forEach(function (el) {
      if (el.closest(".hero")) return;
      gsap.to(el, { opacity: 1, y: 0, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
    });

    // image reveals: a marigold cover slides off, the photo settles
    $$(".reveal-img").forEach(function (fr) {
      if (fr.classList.contains("hero-frame")) return;
      var c = $(".cover", fr), img = $("img", fr);
      var t = gsap.timeline({ scrollTrigger: { trigger: fr, start: "top 82%", once: true } });
      t.to(c, { scaleX: 0, duration: 1, ease: "power4.inOut" }, 0).to(img, { scale: 1, duration: 1.5, ease: "power2.out" }, 0);
    });

    // staggered groups
    [[".panel:not([hidden]) .course", "#courses .cards"], [".fac", ".faculty"], [".rules li", ".rules"], [".checks li", ".checks"], [".counts li", ".counts"]].forEach(function (g) {
      var wrap = $(g[1]);
      if (!wrap) return;
      gsap.to($$(g[0]), { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: wrap, start: "top 85%", once: true } });
    });
    // courses in hidden panels: visible once their tab opens
    $$(".panel[hidden] .course").forEach(function (c) { gsap.set(c, { opacity: 1, y: 0 }); });

    // count up
    $$(".count-n").forEach(function (el) {
      var to = +el.dataset.count, o = { v: 0 };
      gsap.to(o, { v: to, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: function () { el.textContent = Math.round(o.v); } });
    });

    // tests loop: each step fills in turn as you scroll
    var steps = $$(".loop-step");
    if (ST && steps.length) {
      var setOn = function (i) { steps.forEach(function (s, j) { s.classList.toggle("is-on", j === i); }); };
      ST.create({
        trigger: "#loop", start: "top 70%", end: "bottom 30%",
        onUpdate: function (self) { setOn(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))); },
        onLeaveBack: function () { setOn(0); }
      });
      setOn(0);
      gsap.from(steps, { y: 50, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: "#loop", start: "top 85%", once: true } });
    }

    // CTA photo drifts slowly
    var ctaImg = $(".cta-img img");
    if (ctaImg && ST) {
      gsap.fromTo(ctaImg, { scale: 1.12, yPercent: -3 }, { scale: 1, yPercent: 3, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(".cta-block", { y: 60, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".cta", start: "top 70%", once: true } });
    }

    return function () { };
  });

  window.addEventListener("load", function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); });
})();
