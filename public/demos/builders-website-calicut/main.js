/* Mukhappu Homes: concept build by Marketlube (fictional brand). Vanilla JS, GSAP 3.15, Lenis 1.3. */
(function () {
  "use strict";
  var root = document.documentElement;
  var hasGsap = !!(window.gsap && window.ScrollTrigger && window.SplitText && window.Flip);
  if (!hasGsap) root.classList.remove("js-motion");
  var motionOK = function () { return root.classList.contains("js-motion") && window.matchMedia("(prefers-reduced-motion: no-preference)").matches; };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

  function lakh(v, dp) {
    if (v >= 1e7) return "₹" + (v / 1e7).toFixed(2).replace(/\.?0+$/, "") + " Cr";
    if (v >= 1e5) return "₹" + (v / 1e5).toFixed(dp == null ? 1 : dp).replace(/\.0+$/, "") + " L";
    return "₹" + inr.format(Math.round(v));
  }

  if (hasGsap) gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

  /* ---------- Header state ---------- */
  var header = $(".site-header");
  function onScrollHeader() { header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Lenis + anchors ---------- */
  var lenis = null;
  function headOffset() {
    var bar = parseFloat(getComputedStyle(root).getPropertyValue("--mlc-h")) || 34;
    return bar + header.offsetHeight + 8;
  }
  function goTo(target) {
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -headOffset(), duration: 1.2 });
    else {
      var y = target.getBoundingClientRect().top + window.scrollY - headOffset();
      window.scrollTo(0, Math.max(0, y));
    }
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var t = document.getElementById(id.slice(1));
    if (!t) return;
    e.preventDefault();
    if (menuOpen) closeMenu(false);
    goTo(t);
    if (history.replaceState) history.replaceState(null, "", id);
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $(".menu-btn");
  var menu = $("#menu");
  var menuOpen = false;
  function openMenu() {
    menuOpen = true;
    menu.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    $(".menu-btn-label").textContent = "Close";
    root.classList.add("menu-open");
    if (lenis) lenis.stop();
    if (motionOK()) gsap.fromTo($$(".menu-list li, .menu-foot", menu), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power3.out" });
    var first = $("a", menu);
    if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    menuOpen = false;
    menu.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    $(".menu-btn-label").textContent = "Menu";
    root.classList.remove("menu-open");
    if (lenis) lenis.start();
    if (returnFocus !== false) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { menuOpen ? closeMenu() : openMenu(); });
  document.addEventListener("keydown", function (e) {
    if (!menuOpen) return;
    if (e.key === "Escape") { e.preventDefault(); closeMenu(); return; }
    if (e.key === "Tab") {
      var f = [menuBtn].concat($$("a, button", menu));
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  window.addEventListener("resize", function () { if (menuOpen && window.innerWidth >= 1180) closeMenu(false); });

  /* ---------- Concept-safe buttons ---------- */
  $$("[data-concept-note]").forEach(function (b) {
    b.addEventListener("click", function () { if (window.MLConcept) window.MLConcept.note(); });
  });

  /* ---------- Project filter (Flip) ---------- */
  var cards = $$("[data-card]");
  var chips = $$(".chip");
  var status = $("#filter-status");
  var words = { all: "", ongoing: "ongoing ", completed: "completed ", villa: "villa ", apartment: "apartment " };
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      var show = function (c) { return f === "all" || c.dataset.status === f || c.dataset.type === f; };
      var anim = motionOK();
      var state;
      if (anim) { gsap.set(cards, { opacity: 1, y: 0 }); state = Flip.getState(cards); }
      var n = 0;
      cards.forEach(function (c) { var s = show(c); c.classList.toggle("is-hidden", !s); if (s) n++; });
      status.textContent = f === "all" ? "Showing all " + n + " projects" : "Showing " + n + " " + words[f] + (n === 1 ? "project" : "projects");
      if (anim) {
        Flip.from(state, {
          duration: 0.7, ease: "power3.inOut", absolute: true, nested: true, prune: true,
          onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.55, delay: 0.15, ease: "power2.out" }); },
          onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.35, ease: "power2.in" }); }
        });
      }
    });
  });

  /* ---------- Floor plans ---------- */
  var PLANS = [
    {
      kicker: "Ilanji Villas · Chevayur", name: "3 BHK villa, ground floor", w: 42, h: 45, s: 11,
      facts: [["Built-up area", 2540, "area"], ["Carpet area", 2080, "area"], ["Bedrooms", "3"], ["Bathrooms", "4"], ["Facing", "East"], ["Plot", "6 cents"]],
      outline: [[0, 0], [42, 0], [42, 37.5], [0, 37.5]],
      rooms: [
        ["Kitchen", 0, 0, 12, 11], ["Work area", 12, 0, 8, 11], ["Stair", 20, 0, 7, 11, "stair"], ["Bedroom 1", 27, 0, 15, 13],
        ["Dining", 0, 11, 16, 13], ["Nadumuttam", 16, 11, 11, 10, "court"], ["Bath 1", 35, 13, 7, 6],
        ["Living", 0, 24, 16, 13.5], ["Study", 16, 21, 11, 10], ["Bedroom 2", 27, 19, 15, 12],
        ["Foyer", 16, 31, 11, 6.5, "", [-1.5, 0]], ["Bath 2", 27, 31, 8, 6.5], ["Dress", 35, 31, 7, 6.5], ["Passage", 27, 13, 6, 6, "pass"],
        ["Sit-out", 0, 37.5, 27, 7.5, "open"]
      ],
      doors: [[26.5, 37.5, 2.5, 180, -90], [4, 37.5, 3, 0, -90], [29, 13, 3, 0, -90], [29, 19, 3, 0, 90], [35, 13.5, 2.5, 90, 180], [18, 31, 3, 0, -90], [28, 31, 2.5, 0, -90], [36, 31, 2.5, 0, -90]],
      windows: [[3, 0, 8, 0], [31, 0, 38, 0], [0, 14, 0, 20], [0, 27, 0, 34], [42, 3, 42, 9], [42, 22, 42, 28], [42, 14.5, 42, 17.5], [38, 37.5, 41, 37.5]],
      pillars: [[0, 44], [13, 44], [26, 44]]
    },
    {
      kicker: "Ilanji Villas · Chevayur", name: "3 BHK villa, first floor", w: 42, h: 37.5, s: 11,
      facts: [["Built-up area", 2540, "area"], ["Carpet area", 2080, "area"], ["Bedrooms", "3"], ["Bathrooms", "4"], ["Facing", "East"], ["Plot", "6 cents"]],
      outline: [[0, 0], [42, 0], [42, 21], [16, 21], [16, 26], [0, 26]],
      rooms: [
        ["Bedroom 3", 0, 0, 15, 14], ["Bath 3", 15, 0, 5, 8], ["Stair", 20, 0, 7, 11, "stair"], ["Family lounge", 27, 0, 15, 14],
        ["Open to below", 16, 11, 11, 10, "open"], ["Upper hall", 0, 14, 16, 12], ["Bath 4", 27, 14, 8, 7], ["Office", 35, 14, 7, 7],
        ["Balcony", 0, 26, 16, 6, "open"], ["Open terrace", 16, 21, 26, 16.5, "open"]
      ],
      doors: [[15, 10, 3, 90, 180], [16, 8, 2.5, 0, 90], [34.5, 14, 2.5, 180, -90], [36, 14, 2.5, 0, -90], [1, 26, 3, 0, 90], [16, 21.5, 3, 90, 0]],
      windows: [[3, 0, 11, 0], [31, 0, 38, 0], [0, 3, 0, 10], [0, 17, 0, 23], [42, 3, 42, 10], [42, 16, 42, 19]],
      pillars: []
    },
    {
      kicker: "Kaavu Residences · Malaparamba", name: "2 BHK apartment, type B", w: 36, h: 31, s: 12.5,
      facts: [["Built-up area", 1060, "area"], ["Carpet area", 864, "area"], ["Bedrooms", "2"], ["Bathrooms", "2"], ["Facing", "North-east"], ["On floors", "1 to 7"]],
      outline: [[0, 0], [36, 0], [36, 31], [14, 31], [14, 25], [0, 25]],
      rooms: [
        ["Dining", 0, 0, 14, 11], ["Kitchen", 14, 0, 9, 10], ["Work area", 14, 10, 6, 5], ["Bedroom 2", 23, 0, 13, 12],
        ["Bath 1", 30, 12, 6, 6], ["Living", 0, 11, 14, 14], ["Bath 2", 14, 18, 9, 7], ["Bedroom 1", 23, 18, 13, 13],
        ["Entrance", 14, 25, 9, 6, "", [-1.5, 0]], ["Balcony", 0, 25, 14, 6, "open"], ["Hall", 20, 12, 10, 6, "pass"]
      ],
      doors: [[22.5, 31, 2.5, 180, -90], [24, 12, 3, 0, -90], [24, 18, 3, 0, 90], [30, 12.5, 2.2, 90, 180], [15, 18, 2.5, 0, -90], [1, 25, 3, 0, 90]],
      windows: [[3, 0, 10, 0], [16, 0, 21, 0], [26, 0, 33, 0], [0, 14, 0, 21], [36, 3, 36, 9], [36, 13.5, 36, 16.5], [36, 21, 36, 28], [27, 31, 33, 31]],
      pillars: []
    }
  ];
  var unit = "ft";
  var current = 0;
  var svg = $("#plan-svg");
  var NS = "http://www.w3.org/2000/svg";
  function ftStr(v) { var f = Math.floor(v + 1e-6), i = Math.round((v - f) * 12); if (i === 12) { f++; i = 0; } return f + "'" + i + '"'; }
  function mStr(v) { return (v * 0.3048).toFixed(2); }
  function sizeFt(w, h) { return ftStr(w) + " × " + ftStr(h); }
  function sizeM(w, h) { return mStr(w) + " × " + mStr(h) + " m"; }
  function areaStr(v, u) { return u === "m" ? inr.format(Math.round(v * 0.092903)) + " m²" : inr.format(v) + " sq ft"; }
  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function txt(parent, x, y, cls, ft, m) {
    var t = el("text", { x: x, y: y, "class": cls, "text-anchor": "middle" }, parent);
    t.setAttribute("data-ft", ft); t.setAttribute("data-m", m);
    t.textContent = unit === "m" ? m : ft;
    return t;
  }
  function rectPath(x, y, w, h) { return "M" + x + " " + y + "h" + w + "v" + h + "h" + -w + "z"; }

  function buildPlan(p) {
    var S = p.s, pad = 40;
    var W = p.w * S, H = p.h * S;
    svg.setAttribute("viewBox", (-pad) + " " + (-pad - 14) + " " + (W + pad * 2) + " " + (H + pad * 2 + 14));
    while (svg.lastChild && svg.lastChild.nodeName !== "title") svg.removeChild(svg.lastChild);
    $("#plan-svg-title").textContent = "Floor plan: " + p.kicker.split(" · ")[0] + ", " + p.name + ". Rooms: " + p.rooms.filter(function (r) { return r[5] !== "pass" && r[5] !== "stair"; }).map(function (r) { return r[0] + " " + sizeFt(r[3], r[4]); }).join(", ") + ".";
    var defs = el("defs", {}, svg);
    var pat = el("pattern", { id: "pebble", width: 14, height: 14, patternUnits: "userSpaceOnUse" }, defs);
    el("rect", { width: 14, height: 14, fill: "#E9DFCF" }, pat);
    el("circle", { cx: 4, cy: 4, r: 2, fill: "#C9B79C" }, pat);
    el("circle", { cx: 11, cy: 10, r: 2.4, fill: "#C9B79C" }, pat);
    var g = el("g", { "class": "p-g" }, svg);
    var fills = el("g", {}, g), lines = el("g", {}, g), labels = el("g", { "class": "p-labels" }, g);

    p.rooms.forEach(function (r) {
      var x = r[1] * S, y = r[2] * S, w = r[3] * S, h = r[4] * S, type = r[5];
      if (type === "pass") {
        var ps = el("text", { x: x + w / 2, y: y + h / 2 + 4, "class": "p-name p-name-sm p-pass", "text-anchor": "middle" }, labels);
        ps.textContent = r[0];
        return;
      }
      if (type === "open") el("path", { d: rectPath(x, y, w, h), "class": "p-open" }, fills);
      else if (type === "court") el("path", { d: rectPath(x + 8, y + 8, w - 16, h - 16), "class": "p-court" }, fills);
      if (type !== "open") el("path", { d: rectPath(x, y, w, h), "class": "p-room p-draw", pathLength: 1 }, lines);
      if (type === "stair") {
        var d = "";
        for (var k = 1; k < r[4] - 1; k++) d += "M" + x + " " + (y + k * S) + "h" + w;
        d += "M" + (x + w / 2) + " " + (y + h - 20) + "V" + (y + 10) + "m-5 8 5-8 5 8";
        el("path", { d: d, "class": "p-stair p-draw", pathLength: 1 }, lines);
      }
      var off = r[6] || [0, 0];
      var cx = x + w / 2 + off[0] * S, cy = y + h / 2 + off[1] * S;
      if (type === "court") el("rect", { x: cx - 50, y: cy - 22, width: 100, height: 42, fill: "#F6F1E8" }, labels);
      var narrow = w < 84;
      if (type === "stair") {
        var st = el("text", { x: cx, y: y + h + 0, "class": "p-size", "text-anchor": "middle", dy: -4 }, labels);
        st.textContent = "Up";
        return;
      }
      var name = el("text", { x: cx, y: cy - (narrow ? 10 : 4), "class": narrow ? "p-name p-name-sm" : "p-name", "text-anchor": "middle" }, labels);
      name.textContent = r[0];
      if (narrow) {
        txt(labels, cx, cy + 8, "p-size", ftStr(r[3]) + " ×", mStr(r[3]) + " ×");
        txt(labels, cx, cy + 22, "p-size", ftStr(r[4]), mStr(r[4]) + " m");
      } else {
        txt(labels, cx, cy + 14, "p-size", sizeFt(r[3], r[4]), sizeM(r[3], r[4]));
      }
    });
    var od = p.outline.map(function (pt, i) { return (i ? "L" : "M") + pt[0] * S + " " + pt[1] * S; }).join("") + "Z";
    el("path", { d: od, "class": "p-outline p-draw", pathLength: 1 }, lines);
    p.windows.forEach(function (wv) {
      var d = "M" + wv[0] * S + " " + wv[1] * S + "L" + wv[2] * S + " " + wv[3] * S;
      el("path", { d: d, "class": "p-win" }, lines);
      var vert = wv[0] === wv[2];
      var o = 2.2, d2 = vert
        ? "M" + (wv[0] * S - o) + " " + wv[1] * S + "V" + wv[3] * S + "M" + (wv[0] * S + o) + " " + wv[1] * S + "V" + wv[3] * S
        : "M" + wv[0] * S + " " + (wv[1] * S - o) + "H" + wv[2] * S + "M" + wv[0] * S + " " + (wv[1] * S + o) + "H" + wv[2] * S;
      el("path", { d: d2, "class": "p-win2" }, lines);
    });
    p.doors.forEach(function (dv) {
      var hx = dv[0] * S, hy = dv[1] * S, r = dv[2] * S, a0 = dv[3] * Math.PI / 180, a1 = dv[4] * Math.PI / 180;
      var px = hx + r * Math.cos(a1), py = hy + r * Math.sin(a1), qx = hx + r * Math.cos(a0), qy = hy + r * Math.sin(a0);
      var sweep = ((dv[3] - dv[4]) % 360 + 360) % 360 < 180 ? 1 : 0;
      el("path", { d: "M" + hx + " " + hy + "L" + px + " " + py + "A" + r + " " + r + " 0 0 " + sweep + " " + qx + " " + qy, "class": "p-door p-draw", pathLength: 1 }, lines);
    });
    p.pillars.forEach(function (pp) { el("rect", { x: pp[0] * S, y: pp[1] * S, width: S, height: S, fill: "#2A1C12" }, lines); });
    // overall width dimension
    var dy = -22;
    el("path", { d: "M0 " + dy + "H" + W + "M0 " + (dy - 6) + "v12M" + W + " " + (dy - 6) + "v12", "class": "p-dimline" }, lines);
    var dimBg = el("rect", { x: W / 2 - 34, y: dy - 9, width: 68, height: 18, fill: "#F6F1E8" }, labels);
    dimBg.setAttribute("aria-hidden", "true");
    txt(labels, W / 2, dy + 4, "p-dim", ftStr(p.w), mStr(p.w) + " m");
    return g;
  }

  function fillSide(p) {
    $("#plan-kicker").textContent = p.kicker;
    $("#plan-name").textContent = p.name;
    var facts = $("#plan-facts");
    facts.innerHTML = "";
    p.facts.forEach(function (f) {
      var d = document.createElement("div");
      var dt = document.createElement("dt"); dt.textContent = f[0];
      var dd = document.createElement("dd");
      if (f[2] === "area") { dd.setAttribute("data-area", f[1]); dd.textContent = areaStr(f[1], unit); }
      else dd.textContent = f[1];
      d.appendChild(dt); d.appendChild(dd); facts.appendChild(d);
    });
    var list = $("#plan-rooms");
    list.innerHTML = "";
    p.rooms.forEach(function (r) {
      if (r[5] === "stair" || r[5] === "pass" || r[0] === "Open to below") return;
      var li = document.createElement("li");
      var a = document.createElement("span"); a.textContent = r[0];
      var b = document.createElement("span"); b.setAttribute("data-ft", sizeFt(r[3], r[4])); b.setAttribute("data-m", sizeM(r[3], r[4]));
      b.textContent = unit === "m" ? sizeM(r[3], r[4]) : sizeFt(r[3], r[4]);
      li.appendChild(a); li.appendChild(b); list.appendChild(li);
    });
  }

  var planDrawn = false;
  function drawIn(g, delay) {
    var draws = $$(".p-draw", g), rest = $$(".p-labels, .p-open, .p-court, .p-win, .p-win2, rect, .p-dimline", g);
    gsap.set(draws, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.set(rest, { opacity: 0 });
    var tl = gsap.timeline({ delay: delay || 0 });
    tl.to(draws, { strokeDashoffset: 0, duration: 1.3, ease: "power2.inOut", stagger: { each: 0.03, from: "start" } })
      .to(rest, { opacity: 1, duration: 0.6, stagger: 0.01, ease: "power1.out" }, "-=0.7")
      .add(function () { gsap.set(draws, { clearProps: "strokeDasharray,strokeDashoffset" }); });
    return tl;
  }
  function showPlan(i, animate) {
    current = i;
    if (animate) planDrawn = true;
    var p = PLANS[i];
    var tabs = $$('[role="tab"]');
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    $("#plan-panel").setAttribute("aria-labelledby", "tab-" + i);
    var doIt = function () {
      var g = buildPlan(p);
      fillSide(p);
      if (animate && motionOK()) {
        drawIn(g);
        gsap.fromTo($$(".plan-side > *"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: "power2.out" });
      }
    };
    var old = $(".p-g", svg);
    if (animate && motionOK() && old) gsap.to(old, { opacity: 0, duration: 0.25, ease: "power1.in", onComplete: doIt });
    else doIt();
  }
  $$('[role="tab"]').forEach(function (t, k, all) {
    t.addEventListener("click", function () { if (k !== current) showPlan(k, true); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (k + 1) % all.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (k - 1 + all.length) % all.length;
      else if (e.key === "Home") n = 0;
      else if (e.key === "End") n = all.length - 1;
      if (n === null) return;
      e.preventDefault();
      all[n].focus();
      showPlan(n, true);
    });
  });
  $$(".unit-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      unit = b.getAttribute("data-unit");
      $$(".unit-btn").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      $$("[data-ft]").forEach(function (n) { n.textContent = n.getAttribute(unit === "m" ? "data-m" : "data-ft"); });
      $$("[data-area]").forEach(function (n) { n.textContent = areaStr(+n.getAttribute("data-area"), unit); });
      if (motionOK()) gsap.fromTo($$(".p-size, .p-dim, .plan-rooms span:last-child, [data-area]"), { opacity: 0.2 }, { opacity: 1, duration: 0.4, ease: "power1.out" });
    });
  });
  $$("[data-plan-link]").forEach(function (a) {
    a.addEventListener("click", function () { var i = +a.getAttribute("data-plan-link"); if (i !== current) showPlan(i, planDrawn); });
  });
  showPlan(0, false);

  /* ---------- Accordion ---------- */
  $$(".acc-btn").forEach(function (b) {
    b.addEventListener("click", function () {
      var panel = document.getElementById(b.getAttribute("aria-controls"));
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
      if (!open && motionOK()) gsap.fromTo($$(".spec-list > div", panel), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: "power2.out" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---------- Plot estimator ---------- */
  var STAGES = [
    ["Agreement and soil test", 0.10], ["Foundation and plinth", 0.15], ["Ground floor walls and lintels", 0.15], ["Roof slab", 0.15],
    ["Upper walls and roof truss", 0.15], ["Plaster, plumbing and wiring", 0.15], ["Flooring, doors and windows", 0.10], ["Paint and handover", 0.05]
  ];
  var area = $("#est-area"), areaOut = $("#est-area-out"), total = $("#est-total"), stagesEl = $("#est-stages"), bar = $("#est-bar");
  STAGES.forEach(function (s, i) {
    var li = document.createElement("li");
    li.innerHTML = "<span>" + (i + 1) + "</span><span>" + s[0] + "<small>" + Math.round(s[1] * 100) + "%</small></span><b></b>";
    stagesEl.appendChild(li);
    var seg = document.createElement("i"); seg.style.flex = String(s[1]); bar.appendChild(seg);
  });
  function estimate() {
    var a = +area.value;
    var rate = +($('input[name="est-pkg"]:checked') || { value: 2450 }).value;
    var t = a * rate;
    areaOut.textContent = inr.format(a) + " sq ft";
    total.textContent = "About " + lakh(t, t >= 1e7 ? 2 : 1);
    $$("b", stagesEl).forEach(function (b, i) { b.textContent = lakh(t * STAGES[i][1], 2); });
  }
  area.addEventListener("input", estimate);
  $$('input[name="est-pkg"]').forEach(function (r) { r.addEventListener("change", estimate); });
  estimate();

  /* ---------- EMI guide ---------- */
  var amt = $("#emi-amt"), amtOut = $("#emi-amt-out"), rateIn = $("#emi-rate"), yrs = $("#emi-yrs"), emiVal = $("#emi-val"), emiInt = $("#emi-int");
  function emi() {
    var P = +amt.value, R = parseFloat(rateIn.value), n = +yrs.value * 12;
    amtOut.textContent = lakh(P, 0);
    if (!(R > 0 && R < 40)) { emiVal.textContent = "Enter a rate"; emiInt.textContent = "Not set"; return; }
    var r = R / 1200, f = Math.pow(1 + r, n), e = P * r * f / (f - 1);
    emiVal.textContent = "₹" + inr.format(Math.round(e));
    emiInt.textContent = lakh(e * n - P, 1);
  }
  [amt, rateIn, yrs].forEach(function (x) { x.addEventListener("input", emi); x.addEventListener("change", emi); });
  $(".emi").addEventListener("submit", function (e) { e.preventDefault(); });
  emi();

  /* ---------- Motion ---------- */
  if (!hasGsap) return;
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    if (!root.classList.contains("js-motion")) root.classList.add("js-motion");
    try {
      lenis = new Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      var tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    } catch (err) { lenis = null; }

    var fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(function (r) { setTimeout(r, 1800); })]);

    // Hero
    var heroImg = $("[data-hero-media] img");
    var heroTl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
    heroTl.fromTo(heroImg, { scale: 1.14 }, { scale: 1, duration: 2.4, ease: "power2.out" }, 0)
      .to("[data-hero-block]", { clipPath: "inset(0 0% 0 0)", duration: 1.1, ease: "power3.inOut" }, 0.05)
      .fromTo("[data-hero-fade]", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 }, 0.75)
      .fromTo("[data-fact]", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }, 1.0);
    $$("[data-count]").forEach(function (n) {
      var end = +n.getAttribute("data-count"), o = { v: 0 };
      heroTl.to(o, { v: end, duration: 1.4, ease: "power2.out", onUpdate: function () { n.textContent = Math.round(o.v); } }, 1.05);
    });

    heroTl.play();
    fontsReady.then(function () {
      var h1 = $("[data-hero-split]");
      SplitText.create(h1, {
        type: "lines,words", mask: "lines", linesClass: "split-line", autoSplit: true,
        onSplit: function (self) {
          gsap.set(h1, { visibility: "visible" });
          return gsap.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "power4.out", delay: Math.max(0, 0.55 - heroTl.time()) });
        }
      });

      $$("[data-split]").forEach(function (h) {
        SplitText.create(h, {
          type: "lines,words", mask: "lines", linesClass: "split-line", autoSplit: true,
          onSplit: function (self) {
            gsap.set(h, { visibility: "visible" });
            if (!self.lines || !self.lines.length) return;
            return gsap.from(self.lines, { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%", toggleActions: "play none none none" } });
          }
        });
      });
      ScrollTrigger.refresh();
    });

    // Image reveals
    $$("[data-clip]").forEach(function (f) {
      var img = $("img", f);
      var tl = gsap.timeline({ scrollTrigger: { trigger: f, start: "top 85%", toggleActions: "play none none none" } });
      tl.to(f, { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "power3.inOut" }, 0);
      if (img) tl.fromTo(img, { scale: 1.16 }, { scale: 1, duration: 1.8, ease: "power2.out" }, 0);
    });

    // Staggered groups. Reveals play once and never reverse. They do not use once: true, because a once trigger
    // kills itself inside ScrollTrigger's refresh loop and, when several fire in one refresh (a reload mid-page),
    // the loop reads a removed trigger and throws, which leaves later content hidden.
    var fresh = function (els) { return els.filter(function (el) { if (el._mlcShown) return false; el._mlcShown = true; return true; }); };
    ["[data-reveal]", "[data-card]", "[data-step]", "[data-pkg]", "[data-practice]"].forEach(function (sel) {
      ScrollTrigger.batch(sel, {
        start: "top 88%",
        onEnter: function (batch) {
          batch = fresh(batch);
          if (batch.length) gsap.fromTo(batch, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", overwrite: true });
        }
      });
    });
    ScrollTrigger.batch(".stage-bar i", {
      start: "top 92%",
      onEnter: function (batch) {
        fresh(batch).forEach(function (b, i) {
          var p = parseFloat(getComputedStyle(b).getPropertyValue("--p")) || 0;
          gsap.fromTo(b, { scaleX: 0 }, { scaleX: p, duration: 1.2, delay: 0.2 + i * 0.08, ease: "power3.out" });
        });
      }
    });

    // Floor plan: draw on first view
    var g0 = $(".p-g", svg);
    if (g0) {
      gsap.set($$(".p-draw", g0), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set($$(".p-labels, .p-open, .p-court, .p-win, .p-win2, rect, .p-dimline", g0), { opacity: 0 });
    }
    ScrollTrigger.create({
      trigger: ".plan-stage", start: "top 75%",
      onEnter: function () { if (planDrawn) return; planDrawn = true; var g = $(".p-g", svg); if (g) drawIn(g, 0.1); }
    });

    return function () {
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = undefined; }
      root.classList.remove("js-motion");
    };
  });
})();
