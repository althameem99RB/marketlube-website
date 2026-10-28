/* Lintel Real Estate, Dubai. Concept build by Marketlube. Every figure here is fictional except the DLD fees, which are linked to their source on the page. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var G = window.gsap;
  var hasG = typeof G !== "undefined";
  var motionOK = false;
  var lenis = null;
  var IMG = "/demos/real-estate-website-dubai/img/";

  /* ---------- Data ---------- */
  var L = [
    { r: "LT-B01", t: "buy", c: "Dubai Marina", d: "Corner apartment on a high floor, marina-side, two balconies", bd: 2, ba: 3, sz: 1320, p: 2450000, sc: 21, ho: "Vacant on transfer", img: "marina", o: "40% 50%", z: 1, plan: "b01", alt: "A sliding door open to a high balcony over a marina of moored white boats, with residential towers in haze across the water and a cream armchair inside." },
    { r: "LT-B02", t: "buy", c: "Business Bay", d: "Canal-facing one-bedroom with a study nook", bd: 1, ba: 2, sz: 815, p: 1480000, sc: 18, ho: "Tenanted to Q2 2027", img: "canal", o: "45% 50%", z: 1, alt: "An oak desk and rattan chair beside a tall window that looks down on a landscaped water canal with a footbridge and mid-rise buildings." },
    { r: "LT-B03", t: "buy", c: "Jumeirah Village Circle", d: "End-of-row townhouse beside a park", bd: 3, ba: 4, sz: 2400, p: 3150000, sc: 5, ho: "Vacant", img: "street", o: "50% 55%", z: 1, plan: "b03", alt: "A quiet street of pale two-storey townhouses with timber garage doors and bougainvillea, a father and son walking." },
    { r: "LT-B04", t: "buy", c: "Al Furjan", d: "Four-bedroom townhouse with a maid's room and garden", bd: 4, ba: 5, sz: 3050, p: 4200000, sc: 4.5, ho: "Vacant in 60 days", img: "kitchen", o: "62% 55%", z: 1.12, alt: "A long oak dining table with a bowl of lemons in a townhouse kitchen, a garden beyond the open sliding door." },
    { r: "LT-B05", t: "buy", c: "Dubai Silicon Oasis", d: "Quiet one-bedroom over a courtyard", bd: 1, ba: 1, sz: 760, p: 865000, sc: 13, ho: "Vacant", img: "facade", o: "80% 18%", z: 1.9, plan: "b05", alt: "Deep shaded balconies with timber screens and potted plants on a sand-coloured apartment building." },
    { r: "LT-R01", t: "rent", c: "Umm Suqeim", d: "Four-bedroom villa, five minutes' walk to the beach", bd: 4, ba: 5, sz: 4600, p: 420000, chq: 2, furn: 0, ho: "From 1 Dec", start: "2026-12-01", img: "kitchen", o: "14% 45%", z: 1.7, alt: "A sliding door open from a dining room to a small garden with an olive tree under a timber pergola." },
    { r: "LT-R02", t: "rent", c: "Jumeirah Lake Towers", d: "Two-bedroom with a lake view, unfurnished", bd: 2, ba: 3, sz: 1180, p: 145000, chq: 4, furn: 0, ho: "Now", start: "2026-11-01", img: "hero", o: "96% 82%", z: 1.6, alt: "An oatmeal linen sofa beneath a tall window with sheer curtains, in a quiet living room." },
    { r: "LT-R03", t: "rent", c: "Mirdif", d: "Three-bedroom villa with a shaded majlis room", bd: 3, ba: 4, sz: 3000, p: 230000, chq: 2, furn: 0, ho: "From 15 Nov", start: "2026-11-15", img: "street", o: "8% 42%", z: 1.7, alt: "A pale two-storey house with a timber garage door and bougainvillea spilling over the boundary wall." },
    { r: "LT-R04", t: "rent", c: "Al Barsha", d: "One-bedroom, furnished, near the metro", bd: 1, ba: 2, sz: 850, p: 102000, chq: 6, furn: 1, ho: "Now", start: "2026-11-01", img: "facade", o: "60% 50%", z: 1, alt: "A woman in a black abaya walks past a sand-coloured apartment building with shaded balconies and date palms." },
    { r: "LT-O01", t: "off", c: "Al Jaddaf", d: "Two-bedroom in a creek-side mid-rise of 38 homes", bd: 2, ba: 2, sz: 1150, p: 2280000, sc: 17, ho: "Q4 2028", img: "creek", o: "50% 50%", z: 1, alt: "A creek-side promenade with benches and palms in front of sand-coloured apartment buildings, early morning." },
    { r: "LT-O02", t: "off", c: "Dubai South", d: "Three-bedroom townhouse in a row of twelve", bd: 3, ba: 4, sz: 2150, p: 2350000, sc: 4, ho: "Q2 2028", img: "street", o: "74% 50%", z: 1.25, alt: "A quiet street of pale two-storey townhouses in early morning light." },
    { r: "LT-O03", t: "off", c: "Jumeirah Village Triangle", d: "One-bedroom in a seven-storey block with a roof garden", bd: 1, ba: 2, sz: 780, p: 1190000, sc: 14, ho: "Q3 2027", img: "facade", o: "70% 0%", z: 1.6, alt: "The upper floors of a sand-coloured apartment block with shaded balconies against a pale sky." }
  ];
  var BY = {};
  L.forEach(function (h, i) { h.no = i + 1; BY[h.r] = h; });

  /* Off-plan schedules: k = stage kind, pct of the price, n = instalments */
  var OP = {
    "LT-O01": { plan: "10 / 50 / 40", st: [
      { k: "book", nm: "Booking", pct: 10, when: "On signing" },
      { k: "fee", nm: "DLD registration fee", pct: 4, when: "With the booking" },
      { k: "build", nm: "Construction", pct: 50, n: 5, when: "Q2 2027, Q4 2027, Q2 2028, Q3 2028, Q4 2028 (milestone based)" },
      { k: "hand", nm: "Handover", pct: 40, when: "Q4 2028" }] },
    "LT-O02": { plan: "20 / 40 / 40", st: [
      { k: "book", nm: "Booking", pct: 20, when: "On signing" },
      { k: "fee", nm: "DLD registration fee", pct: 4, when: "With the booking" },
      { k: "build", nm: "Construction", pct: 40, n: 4, when: "Q2 2027, Q3 2027, Q4 2027, Q1 2028 (milestone based)" },
      { k: "hand", nm: "Handover", pct: 40, when: "Q2 2028" }] },
    "LT-O03": { plan: "10 / 50 / 10 / 30", st: [
      { k: "book", nm: "Booking", pct: 10, when: "On signing" },
      { k: "fee", nm: "DLD registration fee", pct: 4, when: "With the booking" },
      { k: "build", nm: "Construction", pct: 50, n: 5, when: "Q1 2027 to Q3 2027 (milestone based)" },
      { k: "hand", nm: "Handover", pct: 10, when: "Q3 2027" },
      { k: "after", nm: "After handover", pct: 30, n: 24, when: "Over 24 months from Q3 2027" }] }
  };

  /* ---------- Formatting ---------- */
  var nf0 = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 });
  var nf2 = new Intl.NumberFormat("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function num(n) { n = Math.round(n * 100) / 100; return n % 1 ? nf2.format(n) : nf0.format(n); }
  function aed(n) { return "AED " + num(n); }
  function parse(v) { var n = parseFloat(String(v).replace(/[^\d.]/g, "")); return isFinite(n) ? n : 0; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var MO = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function addMonths(iso, m) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1 + m, +p[2]); }
  function dstr(d) { return d.getDate() + " " + MO[d.getMonth()] + " " + d.getFullYear(); }

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  function hOff() {
    var cs = getComputedStyle(root);
    return (parseFloat(cs.getPropertyValue("--mlc-h")) || 34) + (parseFloat(cs.getPropertyValue("--hh")) || 64) + 12;
  }
  function goTo(el, done) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -hOff(), duration: 1.1, onComplete: done });
    else { el.scrollIntoView({ block: "start" }); if (done) done(); }
  }

  /* Count a figure up (text only), one polite announcement at the end */
  function countTo(el, to) {
    if (!el) return;
    var from = typeof el._v === "number" ? el._v : to;
    el._v = to;
    if (!motionOK || from === to) { el.textContent = aed(to); return; }
    var o = { v: from };
    if (el._tw) el._tw.kill();
    el._tw = G.to(o, { v: to, duration: 0.6, ease: "power2.out", onUpdate: function () { el.textContent = aed(Math.round(o.v)); }, onComplete: function () { el.textContent = aed(to); } });
  }

  /* ---------- Cost model (buying) ---------- */
  function buyLines(price, status, method, loan) {
    var ln = [];
    if (status === "ready") {
      ln.push({ nm: "DLD transfer fee", rule: "4% of the price", v: price * 0.04, src: 1 });
      ln.push({ nm: "Registration trustee office", rule: "AED 4,000 + VAT (AED 2,000 + VAT under AED 500,000)", v: price < 500000 ? 2100 : 4200, src: 1 });
      ln.push({ nm: "Title deed", rule: "AED 250", v: 250, src: 1 });
      ln.push({ nm: "Map fee, apartment or villa", rule: "AED 250", v: 250, src: 1 });
      ln.push({ nm: "Knowledge and innovation fees", rule: "AED 10 + AED 10", v: 20, src: 1 });
      ln.push({ nm: "Lintel's fee (resale only)", rule: "2% + VAT", v: price * 0.021, own: 1 });
    } else {
      ln.push({ nm: "DLD registration fee", rule: "4% of the price, collected by the developer at booking", v: price * 0.04, src: 3 });
    }
    if (method === "mortgage") ln.push({ nm: "Mortgage registration", rule: "0.25% of the loan", v: loan * 0.0025, src: 2 });
    var add = ln.reduce(function (a, l) { return a + l.v; }, 0);
    return { lines: ln, add: add, all: price + add };
  }

  /* ---------- Header, menu, anchors ---------- */
  var menuBtn = $(".menu-btn"), sheet = $("#menuSheet");
  function menu(open) {
    if (!sheet) return;
    sheet.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (lenis) { if (open) lenis.stop(); else lenis.start(); }
    if (open) { var f = $(".menu-list a", sheet); if (f) f.focus(); }
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { menu(sheet.hidden); });
  $(".menu-close").addEventListener("click", function () { menu(false); menuBtn.focus(); });
  document.addEventListener("keydown", function (e) {
    if (sheet.hidden) return;
    if (e.key === "Escape") { menu(false); menuBtn.focus(); }
    if (e.key === "Tab") {
      var f = $$("a[href], button", sheet).filter(function (x) { return x.offsetParent !== null; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href");
    if (id === "#main") return;
    var el = id === "#top" ? document.body : $(id);
    if (!el) return;
    e.preventDefault();
    var wasOpen = !sheet.hidden;
    if (wasOpen) menu(false);
    var tab = a.getAttribute("data-tab-link");
    if (tab) setState({ tab: tab, com: "", beds: "", max: "" });
    if (id === "#top") { if (lenis) lenis.scrollTo(0, { duration: 1.1 }); else window.scrollTo(0, 0); return; }
    goTo(el, function () { if (el.matches && el.matches("[tabindex]")) el.focus({ preventScroll: true }); });
  });

  /* ---------- Tabs helper (role=tab with arrow keys) ---------- */
  function tablist(list, onPick) {
    var tabs = $$('[role="tab"]', list);
    function pick(t, focus) {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; });
      if (focus) t.focus();
      onPick(t.getAttribute("data-tab"));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t); });
      t.addEventListener("keydown", function (e) {
        var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
        if (j === null) return;
        e.preventDefault();
        pick(tabs[(j + tabs.length) % tabs.length], true);
      });
    });
    return function (tab) { tabs.forEach(function (x) { var on = x.getAttribute("data-tab") === tab; x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; }); };
  }

  /* ---------- Index ---------- */
  var S = { tab: "buy", com: "", beds: "", max: "", sort: "" };
  var PRICES = {
    buy: [1000000, 1500000, 2500000, 3500000, 5000000],
    off: [1500000, 2500000],
    rent: [110000, 150000, 250000, 450000]
  };
  var rowsEl = $("#rows");
  var TABNAME = { buy: "Buy", rent: "Rent", off: "Off-plan" };

  function priceOpts(sel, tab, val) {
    sel.innerHTML = '<option value="">Any</option>' + PRICES[tab].map(function (p) {
      return '<option value="' + p + '"' + (String(p) === String(val) ? " selected" : "") + ">" + aed(p) + (tab === "rent" ? " a year" : "") + "</option>";
    }).join("");
  }
  function comOpts(sel, tab, val) {
    sel.innerHTML = '<option value="">All communities</option>' + L.filter(function (h) { return h.t === tab; }).map(function (h) {
      return '<option' + (h.c === val ? " selected" : "") + ">" + h.c + "</option>";
    }).join("");
  }

  function spec(h) {
    var cells = [];
    if (h.t === "rent") cells.push(["sp-price", "Rent", aed(h.p) + "<small>a year, " + h.chq + " cheques</small>"]);
    else cells.push(["sp-price", "Price", (h.t === "off" ? "from " : "") + aed(h.p)]);
    cells.push(["", "Beds", h.bd]);
    cells.push(["", "Baths", h.ba]);
    cells.push(["", "Size", num(h.sz) + " sq ft"]);
    cells.push(["", "Service charge", h.t === "rent" ? "Paid by the landlord" : "AED " + num(h.sc) + "<small>per sq ft a year" + (h.t === "off" ? ", developer's estimate" : "") + "</small>"]);
    cells.push(["", "Status", h.t === "off" ? "Off-plan" : "Ready"]);
    cells.push(["", h.t === "rent" ? "Available" : "Handover", h.ho]);
    return '<dl class="spec">' + cells.map(function (c) { return '<div class="' + c[0] + '"><dt>' + c[1] + "</dt><dd>" + c[2] + "</dd></div>"; }).join("") + "</dl>";
  }

  function rowHTML(h) {
    var src = h.img === "hero"
      ? IMG + "hero-640.webp 640w, " + IMG + "hero-1024.webp 1024w, " + IMG + "hero-1600.webp 1600w"
      : IMG + h.img + "-640.webp 640w, " + IMG + h.img + "-1024.webp 1024w, " + IMG + h.img + "-1600.webp 1600w";
    var dims = h.img === "hero" ? 'width="1600" height="893"' : 'width="1600" height="1073"';
    var costLabel = h.t === "rent" ? "Cheques and move-in cash" : "Cost to own";
    return '<article class="row" id="row-' + h.r + '" data-ref="' + h.r + '" aria-labelledby="t-' + h.r + '">' +
      '<div class="row-grid">' +
      '<p class="row-no"><span>No. ' + (h.no < 10 ? "0" : "") + h.no + '</span><span class="ref">Ref. ' + h.r + "</span></p>" +
      '<div class="row-ph"><img src="' + IMG + h.img + '-1024.webp" srcset="' + src + '" sizes="(min-width: 1200px) 340px, (min-width: 800px) 34vw, 100vw" ' + dims + ' loading="lazy" decoding="async" alt="' + esc(h.alt) + '" style="--o:' + h.o + ";--z:" + h.z + '"></div>' +
      '<div class="row-body">' +
      '<h3 class="row-title" id="t-' + h.r + '">' + h.c + "</h3>" +
      '<p class="row-desc">' + h.d + ".</p>" + spec(h) +
      '<div class="permit"><span class="hatch" aria-hidden="true">QR</span><p>DLD advertising permit: no. and QR appear here on a live listing.<span class="rref">Ref. ' + h.r + "</span></p></div>" +
      '<div class="row-actions">' +
      '<button type="button" class="act act-cost" aria-expanded="false" aria-controls="cp-' + h.r + '">' + costLabel + "</button>" +
      (h.plan ? '<button type="button" class="act" data-plan="' + h.plan + '">View floor plan</button>' : "") +
      '<button type="button" class="act" data-sl="' + h.r + '" aria-pressed="false">Shortlist</button>' +
      '<button type="button" class="act" data-ask="' + h.r + '">Ask about this home</button>' +
      "</div></div>" +
      '<div class="cost-panel" id="cp-' + h.r + '" hidden></div>' +
      "</div></article>";
  }

  rowsEl.innerHTML = L.map(rowHTML).join("");
  var ROWS = $$(".row", rowsEl);

  var hsCom = $("#hsCommunity"), hsBeds = $("#hsBeds"), hsPrice = $("#hsPrice");
  var fCom = $("#fCommunity"), fBeds = $("#fBeds"), fPrice = $("#fPrice"), fSort = $("#fSort");
  var hsTab = "buy";
  var setHeroTabs = tablist($("#heroSearch .tabs"), function (t) { hsTab = t; comOpts(hsCom, t, ""); priceOpts(hsPrice, t, ""); });
  comOpts(hsCom, "buy", ""); priceOpts(hsPrice, "buy", "");
  var setIndexTabs = tablist($(".tabs-index"), function (t) { setState({ tab: t, com: "", max: "" }); });

  function matches(h) {
    if (h.t !== S.tab) return false;
    if (S.com && h.c !== S.com) return false;
    if (S.beds !== "") { var b = +S.beds; if (b === 4 ? h.bd < 4 : h.bd !== b) return false; }
    if (S.max && h.p > +S.max) return false;
    return true;
  }

  function setState(n, opts) {
    for (var k in n) S[k] = n[k];
    setIndexTabs(S.tab);
    $("#rows").setAttribute("aria-labelledby", "tab-" + S.tab);
    comOpts(fCom, S.tab, S.com); priceOpts(fPrice, S.tab, S.max);
    fBeds.value = S.beds; fSort.value = S.sort;
    applyIndex();
  }

  function applyIndex() {
    var state = motionOK && window.Flip ? Flip.getState(ROWS) : null;
    var list = L.filter(matches);
    if (S.sort === "pa") list.sort(function (a, b) { return a.p - b.p; });
    else if (S.sort === "pd") list.sort(function (a, b) { return b.p - a.p; });
    else if (S.sort === "sz") list.sort(function (a, b) { return b.sz - a.sz; });
    var show = {};
    list.forEach(function (h) { show[h.r] = 1; rowsEl.appendChild($("#row-" + h.r)); });
    ROWS.forEach(function (r) { r.hidden = !show[r.getAttribute("data-ref")]; });
    var total = L.filter(function (h) { return h.t === S.tab; }).length;
    $("#indexCount").textContent = "Showing " + list.length + " of 12 · " + TABNAME[S.tab] + " has " + total;
    $("#indexEmpty").hidden = list.length > 0;
    if (state) {
      Flip.from(state, {
        duration: 0.55, ease: "power2.inOut", absolute: false, nested: true,
        onEnter: function (els) { G.fromTo(els, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out", clearProps: "transform" }); },
        onComplete: function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); }
      });
    }
  }

  fCom.addEventListener("change", function () { setState({ com: fCom.value }); });
  fBeds.addEventListener("change", function () { setState({ beds: fBeds.value }); });
  fPrice.addEventListener("change", function () { setState({ max: fPrice.value }); });
  fSort.addEventListener("change", function () { setState({ sort: fSort.value }); });
  $("#clearFilters").addEventListener("click", function () { setState({ com: "", beds: "", max: "", sort: "" }); });
  $(".search-go").addEventListener("click", function () {
    setState({ tab: hsTab, com: hsCom.value, beds: hsBeds.value, max: hsPrice.value });
    goTo($("#homes"));
  });
  setState({});

  /* ---------- Cost-to-own panel inside each listing ---------- */
  function seg(name, opts, val) {
    return '<div class="seg seg-sm" role="radiogroup" aria-label="' + name + '">' + opts.map(function (o) {
      return '<label><input type="radio" name="' + name.replace(/\W/g, "") + Math.random().toString(36).slice(2, 7) + '" value="' + o[0] + '"' + (String(o[0]) === String(val) ? " checked" : "") + "><span>" + o[1] + "</span></label>";
    }).join("") + "</div>";
  }
  function bar(parts) {
    var tot = parts.reduce(function (a, p) { return a + p.v; }, 0) || 1;
    return '<div class="tl" aria-hidden="true">' + parts.map(function (p) { return '<span class="' + p.c + '" style="--w:' + (p.v / tot * 1000).toFixed(0) + '"></span>'; }).join("") + "</div>" +
      '<ul class="tl-key">' + parts.map(function (p) {
        return '<li><i class="' + p.c + '" style="background:' + p.bg + '"></i><span><b>' + p.nm + '</b><b class="amt">' + aed(p.v) + "</b><small>" + p.when + "</small></span></li>";
      }).join("") + "</ul>";
  }
  var BG = { "s-book": "#111111", "s-build": "#D6CFC2", "s-hand": "#C4877A", "s-after": "#5B6150", "s-fee": "#8E5245", "s-loan": "repeating-linear-gradient(135deg,#D6CFC2 0 3px,#F4F0E8 3px 8px)" };
  function part(c, nm, v, when) { return { c: c, nm: nm, v: v, when: when, bg: BG[c] }; }
  function cols(vis, tab) { return '<div class="cp-grid"><div class="cp-vis">' + vis + '</div><div class="cp-tab">' + tab + "</div></div>"; }
  function linesTable(rows, cap) {
    return '<table class="lines"><caption class="sr-only">' + cap + "</caption><tbody>" + rows.map(function (r) {
      return '<tr class="' + (r.cls || "") + '"><th scope="row">' + r.nm + (r.note ? '<br><span class="ln-note">' + r.note + "</span>" : "") + "</th><td>" + (typeof r.v === "number" ? aed(r.v) : r.v) + "</td></tr>";
    }).join("") + "</tbody></table>";
  }

  function panelBuy(h, method) {
    var price = h.p, loan = method === "mortgage" ? price * 0.8 : 0;
    var c = buyLines(price, "ready", method, loan), fees = c.add;
    var parts = [part("s-book", "Security deposit, 10%", price * 0.1, "On signing the sale agreement, held as it sets out")];
    if (method === "mortgage") {
      parts.push(part("s-build", "Your balance, 10%", price * 0.1, "Transfer day"));
      parts.push(part("s-loan", "Bank loan, 80%", loan, "Paid by the bank on transfer day"));
    } else parts.push(part("s-build", "Balance, 90%", price * 0.9, "Transfer day, by manager's cheque"));
    parts.push(part("s-fee", "Fees", fees, "Transfer day, line by line below"));
    var rows = [{ nm: "Price", v: price }].concat(c.lines.map(function (l) { return { nm: l.nm, note: l.rule, v: l.v }; }));
    rows.push({ nm: "Total to complete", v: c.all, cls: "sum" });
    if (method === "mortgage") rows.push({ nm: "Your cash, before bank fees", note: "Price less the loan, plus every fee above", v: price - loan + fees, cls: "sum" });
    return cols(bar(parts), linesTable(rows, "Cost to own " + h.r));
  }
  function panelOff(h, method) {
    var price = h.p, sch = OP[h.r], parts = [], hand = 0;
    sch.st.forEach(function (s) {
      var v = price * s.pct / 100;
      if (s.k === "book") parts.push(part("s-book", "Booking, " + s.pct + "%", v, s.when));
      if (s.k === "fee") parts.push(part("s-fee", "DLD fee, 4%", v, "Collected by the developer with the booking"));
      if (s.k === "build") parts.push(part("s-build", s.n + " instalments of " + aed(v / s.n), v, s.when));
      if (s.k === "hand") { hand = v; parts.push(part(method === "mortgage" ? "s-loan" : "s-hand", "Handover, " + s.pct + "%" + (method === "mortgage" ? ", by bank loan" : ""), v, s.when + (method === "mortgage" ? ", if a bank lends on the completed home" : ""))); }
      if (s.k === "after") parts.push(part("s-after", "After handover, " + s.pct + "%", v, aed(v / s.n) + " a month for " + s.n + " months"));
    });
    var c = buyLines(price, "off", method, hand);
    var rows = [{ nm: "Price", v: price }].concat(c.lines.map(function (l) { return { nm: l.nm, note: l.rule, v: l.v }; }));
    rows.push({ nm: "Lintel's fee", note: "None on off-plan: the developer pays the brokerage", v: "AED 0" });
    rows.push({ nm: "Total to complete", v: c.all, cls: "sum" });
    return cols(bar(parts), linesTable(rows, "Cost to own " + h.r));
  }
  function rentModel(rent, n, furn, startISO) {
    var per = rent / n, step = 12 / n, dates = [];
    for (var i = 0; i < n; i++) dates.push(dstr(addMonths(startISO, i * step)));
    var dep = rent * (furn ? 0.1 : 0.05);
    var fee = Math.max(rent * 0.05, 5000) * 1.05;
    var ej = 177.75;
    return { per: per, dates: dates, dep: dep, fee: fee, ej: ej, cash: per + dep + fee + ej };
  }
  function panelRent(h, n) {
    var m = rentModel(h.p, n, h.furn, h.start);
    var html = '<div class="tl" aria-hidden="true">' + m.dates.map(function (d, i) { return '<span class="' + (i ? "s-build" : "s-hand") + '" style="--w:1"></span>'; }).join("") + "</div>";
    html += '<ul class="tl-key">' + m.dates.map(function (d, i) { return '<li><i style="background:' + (i ? "#D6CFC2" : "#C4877A") + '"></i><span><b>Cheque ' + (i + 1) + '</b><b class="amt">' + aed(m.per) + "</b><small>Dated " + d + "</small></span></li>"; }).join("") + "</ul>";
    if (n > h.chq) html += '<p class="split-warn">The landlord on this home accepts up to ' + h.chq + " cheques. More would need their agreement, and often a higher rent.</p>";
    return cols(html, linesTable([
      { nm: "First cheque", note: "Dated the day the tenancy starts", v: m.per },
      { nm: "Security deposit", note: (h.furn ? "10%, furnished" : "5%, unfurnished") + ", returned when you leave", v: m.dep },
      { nm: "Lintel's fee", note: "5% of a year's rent + VAT, minimum AED 5,000 + VAT", v: m.fee },
      { nm: "Ejari registration", note: "Through the app or website", v: m.ej },
      { nm: "Cash at move-in", v: m.cash, cls: "sum" }
    ], "Move-in cash " + h.r));
  }

  function renderPanel(h, panel) {
    var head = '<div class="cp-top"><h4>' + (h.t === "rent" ? "A year's rent, cheque by cheque" : h.t === "off" ? "Payment timeline and cost" : "What leaves your account, and when") + "</h4><div class=\"cp-ctl\">";
    if (h.t === "rent") {
      var n = panel._n || h.chq;
      head += seg("Cheques", [[1, "1"], [2, "2"], [4, "4"], [6, "6"], [12, "12"]], n) + "</div></div>";
      panel.innerHTML = head + panelRent(h, n) + '<p class="cp-note">Dates assume a tenancy starting ' + dstr(addMonths(h.start, 0)) + ". The landlord sets the rent for each cheque count.</p>";
    } else {
      var meth = panel._m || "cash";
      head += seg("Paying by", [["cash", "Cash"], ["mortgage", "Mortgage"]], meth) + "</div></div>";
      panel.innerHTML = head + (h.t === "off" ? panelOff(h, meth) : panelBuy(h, meth)) +
        '<p class="cp-note">Official fees as listed by DLD, read 28 Oct 2026; <a href="#costs" data-calc="' + h.r + '">open this home in the full calculator</a>.' + (meth === "mortgage" ? " Loan shown at 80% of the price; banks set their own limits and fees." : "") + "</p>";
    }
    $$('input[type="radio"]', panel).forEach(function (i) {
      i.addEventListener("change", function () {
        if (h.t === "rent") panel._n = +i.value; else panel._m = i.value;
        var name = i.closest(".seg").getAttribute("aria-label");
        renderPanel(h, panel);
        var again = $('.seg[aria-label="' + name + '"] input:checked', panel);
        if (again) again.focus();
        growBar(panel);
      });
    });
  }
  function growBar(panel) {
    if (!motionOK) return;
    G.fromTo($$(".tl > span", panel), { scaleX: 0 }, { scaleX: 1, duration: 0.6, stagger: 0.05, ease: "power3.out", transformOrigin: "left" });
  }

  rowsEl.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var row = b.closest(".row"), h = BY[row.getAttribute("data-ref")];
    if (b.classList.contains("act-cost")) {
      var panel = $("#cp-" + h.r), open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { renderPanel(h, panel); panel.hidden = false; growBar(panel); if (motionOK) G.from(panel, { opacity: 0, y: 12, duration: 0.45, ease: "power2.out" }); }
      else panel.hidden = true;
      if (window.ScrollTrigger) ScrollTrigger.refresh();
      if (lenis) lenis.resize();
    } else if (b.hasAttribute("data-plan")) {
      showPlan(b.getAttribute("data-plan"));
      goTo($("#plans"));
    } else if (b.hasAttribute("data-sl")) {
      toggleSL(h.r);
    } else if (b.hasAttribute("data-ask")) {
      $("#cbRef").value = h.r;
      $("#cbIntent").value = h.t;
      goTo($("#enquiry"), function () { var n = $('#callback [name="name"]'); if (n) n.focus({ preventScroll: true }); });
    }
  });
  rowsEl.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-calc]");
    if (!a) return;
    var h = BY[a.getAttribute("data-calc")];
    cPrice.value = num(h.p);
    $('input[name="cStatus"][value="' + (h.t === "off" ? "off" : "ready") + '"]').checked = true;
    loanTouched = false;
    calc();
  }, true);

  /* Open the first listing's cost panel so the numbers are on the page from the start */
  (function () {
    var h = L[0], b = $("#row-" + h.r + " .act-cost"), panel = $("#cp-" + h.r);
    renderPanel(h, panel); panel.hidden = false; b.setAttribute("aria-expanded", "true");
  })();

  /* ---------- Shortlist ---------- */
  var SL = (store.get("lintel-shortlist") || []).filter(function (r) { return BY[r]; });
  function toggleSL(r) {
    var i = SL.indexOf(r);
    if (i < 0) SL.push(r); else SL.splice(i, 1);
    store.set("lintel-shortlist", SL);
    paintSL();
  }
  function paintSL() {
    $$("[data-sl]").forEach(function (b) {
      var on = SL.indexOf(b.getAttribute("data-sl")) > -1;
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.textContent = on ? "Shortlisted" : "Shortlist";
    });
    $$("[data-sl-count]").forEach(function (c) { c.textContent = SL.length; c.classList.toggle("has", SL.length > 0); });
    $("#slBox").hidden = !SL.length;
    $("#slList").innerHTML = SL.map(function (r) { return "<li>" + r + ' <button type="button" data-unsl="' + r + '" aria-label="Remove ' + r + ' from the shortlist">&times;</button></li>'; }).join("");
    var txt = SL.length ? "Hello Lintel, I would like to ask about " + SL.join(", ") + "." : "Hello Lintel";
    $("#waShort").href = "https://wa.me/97140000000?text=" + encodeURIComponent(txt);
  }
  $("#slList").addEventListener("click", function (e) {
    var b = e.target.closest("[data-unsl]");
    if (b) { toggleSL(b.getAttribute("data-unsl")); var next = $("#slList button") || $("#cbRef"); next.focus(); }
  });
  paintSL();

  /* ---------- Floor plans ---------- */
  var PLANS = {
    b05: { ref: "LT-B05", nm: "One-bedroom", c: "Dubai Silicon Oasis", deed: 760, fl: { g: { w: 30, h: 22,
      rooms: [["Living and dining", 0, 0, 16, 13], ["Kitchen", 0, 13, 8.5, 9], ["Hall", 8.5, 13, 7.5, 9], ["Bedroom", 16, 0, 14, 12.5], ["Bathroom", 16, 12.5, 7, 9.5], ["Wardrobe", 23, 12.5, 7, 4.5], ["Store", 23, 17, 7, 5]],
      out: [["Balcony", 2, -4, 12, 4]],
      doors: [[10, 22, 1, 0, 0, -1, 3], [16, 10, 0, -1, 1, 0, 2.6], [16, 21.6, 0, -1, 1, 0, 2.2]],
      gaps: [[1, 13, 7.5, 13], [9.5, 13, 15, 13], [24, 12.5, 29, 12.5], [24, 17, 29, 17]],
      wins: [[2, 0, 14, 0], [18, 0, 28, 0], [30, 2, 30, 10], [0, 15, 0, 20]] } } },
    b01: { ref: "LT-B01", nm: "Two-bedroom", c: "Dubai Marina", deed: 1320, fl: { g: { w: 50.58, h: 21.58,
      rooms: [["Living and dining", 12.5, 0, 22.33, 13.08], ["Kitchen", 12.5, 13.08, 9.83, 8.5], ["Entrance hall", 22.33, 13.08, 8.5, 8.5], ["Powder room", 30.83, 13.08, 4, 4.5, 0, [33.75, 16.55]], ["Linen", 30.83, 17.58, 4, 4],
        ["Bedroom 1, en suite", 34.83, 0, 15.75, 12.17], ["En suite", 34.83, 12.17, 8, 7.33], ["Wardrobe", 42.83, 12.17, 7.75, 7.33], ["Bedroom 2", 0, 0, 12.5, 11.17], ["Bathroom", 0, 11.17, 7.5, 8.33], ["Laundry", 7.5, 11.17, 5, 8.33]],
      out: [["Balcony", 14, -4, 12, 4], ["Balcony", 36.5, -4, 12, 4]],
      doors: [[24, 21.58, 1, 0, 0, -1, 3], [12.5, 8, 0, -1, -1, 0, 2.6], [34.83, 8, 0, -1, 1, 0, 2.6], [2, 11.17, 1, 0, 0, 1, 2.4], [36, 12.17, 1, 0, 0, 1, 2.4], [30.83, 13.6, 0, 1, 1, 0, 2.2], [12.5, 16.9, 0, 1, -1, 0, 2.3]],
      gaps: [[14, 13.08, 21, 13.08], [24, 13.08, 29.5, 13.08], [44, 12.17, 49, 12.17], [30.83, 18.5, 30.83, 20.8]],
      wins: [[0, 2, 0, 9], [2, 0, 10, 0], [14, 0, 26, 0], [37, 0, 48, 0], [50.58, 2, 50.58, 10], [14, 21.58, 20, 21.58]] } } },
    b03: { ref: "LT-B03", nm: "Townhouse", c: "Jumeirah Village Circle", deed: 2400, fl: {
      g: { w: 40, h: 28,
        rooms: [["Living", 0, 0, 18, 15], ["Dining", 18, 0, 12, 15], ["Kitchen", 30, 0, 10, 15], ["Entrance hall", 0, 15, 8, 13], ["Guest WC", 8, 15, 6, 6], ["Store", 8, 21, 6, 7], ["Inner hall", 14, 15, 8, 5], ["Stair", 14, 20, 8, 8, 1], ["Family room", 22, 15, 18, 13]],
        out: [["Garden", 0, -9, 40, 8.5]],
        doors: [[2, 28, 1, 0, 0, -1, 3], [8, 16.2, 0, 1, 1, 0, 2.2], [8, 22.5, 0, 1, 1, 0, 2.4]],
        gaps: [[1.5, 15, 7, 15], [15, 15, 21, 15], [22, 16, 22, 19.5], [18, 2, 18, 13], [30, 4, 30, 11], [15, 20, 21, 20]],
        wins: [[2, 0, 16, 0], [20, 0, 28, 0], [32, 0, 38, 0], [40, 3, 40, 12], [40, 17, 40, 26], [25, 28, 37, 28], [0, 2, 0, 12]] },
      f: { w: 40, h: 28,
        rooms: [["Bedroom 1", 0, 0, 17, 15], ["En suite 1", 17, 0, 7, 8], ["Wardrobe", 17, 8, 7, 7], ["Bedroom 2", 24, 0, 16, 15], ["Bedroom 3", 0, 15, 14, 13], ["Landing", 14, 15, 14, 5], ["Stair", 14, 20, 8, 8, 1], ["Linen", 22, 20, 6, 8], ["Bathroom", 28, 15, 6, 8], ["En suite 2", 34, 15, 6, 8], ["Store", 28, 23, 12, 5]],
        out: [],
        doors: [[14.3, 15, 1, 0, 0, -1, 2.5], [27.7, 15, -1, 0, 0, -1, 2.5], [14, 19.6, 0, -1, -1, 0, 2.5], [28, 15.4, 0, 1, 1, 0, 2.4], [35, 15, 1, 0, 0, 1, 2.4], [17, 6.5, 0, -1, 1, 0, 2.2]],
        gaps: [[23, 20, 27, 20], [28, 24, 28, 27], [17, 9, 17, 13.5], [15, 20, 21, 20]],
        wins: [[2, 0, 14, 0], [0, 3, 0, 12], [26, 0, 38, 0], [40, 3, 40, 12], [0, 17, 0, 26], [2, 28, 12, 28], [40, 16, 40, 22]] } } }
  };
  var P = { id: "b01", fl: "g", unit: "ft" };
  var svg = $("#planSvg"), roomList = $("#roomList");
  var NS = "http://www.w3.org/2000/svg";

  function ftin(x) { var f = Math.floor(x + 1e-6), i = Math.round((x - f) * 12); if (i === 12) { f++; i = 0; } return f + " ft " + i + " in"; }
  function ftS(x) { var f = Math.floor(x + 1e-6), i = Math.round((x - f) * 12); if (i === 12) { f++; i = 0; } return f + "′" + i + "″"; }
  function mS(x) { return (x * 0.3048).toFixed(2); }
  function area(a) { return P.unit === "ft" ? nf0.format(Math.round(a)) + " sq ft" : (a / 10.764).toFixed(1) + " m²"; }

  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function drawPlan() {
    var pl = PLANS[P.id], f = pl.fl[P.fl] || pl.fl.g;
    var minY = Math.min.apply(null, [0].concat(f.out.map(function (o) { return o[2]; }))) - 2.5;
    var vb = [-2.5, minY, f.w + 5, f.h - minY + 2.5];
    svg.setAttribute("viewBox", vb.join(" "));
    svg.innerHTML = "";
    f.out.forEach(function (o) {
      el("rect", { "class": "out", x: o[1], y: o[2], width: o[3], height: o[4] }, svg);
      var t = el("text", { "class": "ol", x: o[1] + o[3] / 2, y: o[2] + o[4] / 2 }, svg); t.textContent = o[0];
    });
    f.rooms.forEach(function (r, i) {
      el("rect", { "class": "room", x: r[1], y: r[2], width: r[3], height: r[4], "data-i": i }, svg);
    });
    f.rooms.forEach(function (r) {
      if (!r[5]) return;
      for (var y = r[2] + 1; y < r[2] + r[4]; y += 1) el("line", { "class": "tread", x1: r[1], y1: y, x2: r[1] + r[3], y2: y }, svg);
    });
    f.gaps.forEach(function (g) { el("line", { "class": "open", x1: g[0], y1: g[1], x2: g[2], y2: g[3] }, svg); });
    f.wins.forEach(function (w) {
      el("line", { "class": "win-bg", x1: w[0], y1: w[1], x2: w[2], y2: w[3] }, svg);
      var dx = w[1] === w[3] ? 0 : 0.28, dy = w[1] === w[3] ? 0.28 : 0;
      el("line", { "class": "win", x1: w[0] - dx, y1: w[1] - dy, x2: w[2] - dx, y2: w[3] - dy }, svg);
      el("line", { "class": "win", x1: w[0] + dx, y1: w[1] + dy, x2: w[2] + dx, y2: w[3] + dy }, svg);
    });
    f.doors.forEach(function (d) {
      var hx = d[0], hy = d[1], r = d[6];
      var cx = hx + d[2] * r, cy = hy + d[3] * r, ox = hx + d[4] * r, oy = hy + d[5] * r;
      var sweep = (d[4] * d[3] - d[5] * d[2]) > 0 ? 1 : 0;
      el("line", { "class": "open", x1: hx, y1: hy, x2: cx, y2: cy }, svg);
      el("path", { "class": "door", d: "M" + hx + " " + hy + "L" + ox + " " + oy + "A" + r + " " + r + " 0 0 " + sweep + " " + cx + " " + cy }, svg);
    });
    f.rooms.forEach(function (r, i) {
      var cx = r[1] + r[3] / 2, cy = r[2] + r[4] / 2, big = r[3] >= 7 && r[4] >= 6 && !r[5];
      var n = el("text", { "class": "rnum" + (big ? "" : " always"), x: r[6] ? r[6][0] : cx, y: r[6] ? r[6][1] : cy }, svg); n.textContent = i + 1;
      if (big) {
        var t = el("text", { "class": "rn", x: cx, y: cy - 0.55 }, svg); t.textContent = r[0].replace(", en suite", "");
        var s = el("text", { "class": "rs", x: cx, y: cy + 0.75 }, svg);
        s.textContent = P.unit === "ft" ? ftS(r[3]) + " × " + ftS(r[4]) : mS(r[3]) + " × " + mS(r[4]) + " m";
      } else n.setAttribute("class", "rnum always");
    });
    var outs = f.out.filter(function (o) { return o[0] === "Balcony"; });
    roomList.innerHTML = f.rooms.map(function (r, i) {
      var dims = P.unit === "ft" ? ftin(r[3]) + " × " + ftin(r[4]) : mS(r[3]) + " × " + mS(r[4]) + " m";
      return '<li><button type="button" class="rm" data-i="' + i + '"><span class="n">' + (i + 1) + "</span><span>" + r[0] + '</span><span class="d"><b>' + area(r[3] * r[4]) + "</b>" + (r[5] ? "Stair" : dims) + "</span></button></li>";
    }).join("") + (outs.length ? '<li><span class="rm" style="cursor:default"><span class="n"></span><span>' + (outs.length > 1 ? "Balconies, " + outs.length : "Balcony") + '</span><span class="d"><b>' + area(outs.reduce(function (a, o) { return a + o[3] * o[4]; }, 0)) + "</b>" + (outs.length > 1 ? "in total" : "") + "</span></span></li>" : "") +
      (f.out.some(function (o) { return o[0] === "Garden"; }) ? '<li><span class="rm" style="cursor:default"><span class="n"></span><span>Garden</span><span class="d"><b>' + area(40 * 8.5) + "</b>Private, at the back</span></span></li>" : "");
    $("#planHead").innerHTML = pl.ref + " · " + pl.nm + ", <i>" + pl.c + "</i>" + '<span class="num">' + area(pl.deed) + " title deed area" + (pl.fl.f ? " · " + (P.fl === "g" ? "Ground floor" : "First floor") : "") + "</span>";
    $("#planCap").textContent = "Floor plan of " + pl.ref + (pl.fl.f ? ", " + (P.fl === "g" ? "ground" : "first") + " floor" : "") + ", drawn in ink lines: " + f.rooms.length + " numbered rooms" + (f.out.length ? " and outdoor space dashed" : "") + ". North is up the page.";
    $("#floorPick").hidden = !pl.fl.f;
  }
  function hl(i, on) {
    var r = $('.room[data-i="' + i + '"]', svg), b = $('.rm[data-i="' + i + '"]', roomList);
    if (r) r.classList.toggle("on", on);
    if (b) b.classList.toggle("on", on);
  }
  roomList.addEventListener("mouseover", function (e) { var b = e.target.closest(".rm[data-i]"); if (b) hl(b.getAttribute("data-i"), true); });
  roomList.addEventListener("mouseout", function (e) { var b = e.target.closest(".rm[data-i]"); if (b) hl(b.getAttribute("data-i"), false); });
  roomList.addEventListener("focusin", function (e) { var b = e.target.closest(".rm[data-i]"); if (b) hl(b.getAttribute("data-i"), true); });
  roomList.addEventListener("focusout", function (e) { var b = e.target.closest(".rm[data-i]"); if (b) hl(b.getAttribute("data-i"), false); });
  svg.addEventListener("mouseover", function (e) { var r = e.target.closest && e.target.closest(".room"); if (r) hl(r.getAttribute("data-i"), true); });
  svg.addEventListener("mouseout", function (e) { var r = e.target.closest && e.target.closest(".room"); if (r) hl(r.getAttribute("data-i"), false); });

  function showPlan(id) {
    P.id = id; P.fl = "g";
    $('#planPick input[value="' + id + '"]').checked = true;
    $('#floorPick input[value="g"]').checked = true;
    drawPlan();
    if (motionOK) G.fromTo(svg, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
  }
  $$("#planPick input").forEach(function (i) { i.addEventListener("change", function () { showPlan(i.value); }); });
  $$("#unitPick input").forEach(function (i) { i.addEventListener("change", function () { P.unit = i.value; drawPlan(); }); });
  $$("#floorPick input").forEach(function (i) { i.addEventListener("change", function () { P.fl = i.value; drawPlan(); if (motionOK) G.fromTo(svg, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5 }); }); });
  drawPlan();

  /* ---------- Off-plan payment plans ---------- */
  function drawOP(ref, animate) {
    var h = BY[ref], sch = OP[ref], price = h.p;
    $("#opSum").innerHTML = '<span class="big">' + aed(price) + "</span><p>" + ref + ", <i>" + h.c + "</i>. Handover " + h.ho + ". Plan " + sch.plan + ".</p>";
    var bar = "", rows = "";
    sch.st.forEach(function (s) {
      var v = price * s.pct / 100;
      var cls = { book: "b-book", fee: "b-fee", build: "b-build", hand: "b-hand", after: "b-after" }[s.k];
      bar += '<div class="' + cls + (s.k === "fee" ? "" : s.pct < 8 ? " tiny" : s.pct < 15 ? " narrow" : "") + '" style="--w:' + s.pct + '"><b>' + (s.k === "fee" ? "DLD 4%" : s.nm + " " + s.pct + "%") + "</b><span>" + aed(v) + "</span></div>";
      var share = s.k === "build" ? s.n + " × " + (s.pct / s.n) + "%" : s.pct + "%";
      var amt = s.k === "build" ? aed(v / s.n) + " each" : s.k === "after" ? aed(v) + "<br><small>" + aed(v / s.n) + " a month</small>" : aed(v);
      var nm = s.k === "build" ? "Construction, " + s.n + " instalments" : s.nm;
      rows += '<tr><th scope="row">' + nm + "</th><td>" + share + "</td><td>" + amt + "</td><td>" + s.when + "</td></tr>";
    });
    $("#opBar").innerHTML = bar;
    $("#opRows").innerHTML = rows;
    if (animate && motionOK) G.fromTo($$("#opBar > div"), { scaleX: 0 }, { scaleX: 1, duration: 0.7, stagger: 0.07, ease: "power3.out", transformOrigin: "left" });
  }
  $$("#opPick input").forEach(function (i) { i.addEventListener("change", function () { drawOP(i.value, true); }); });
  drawOP("LT-O01");

  /* ---------- Cost of buying calculator ---------- */
  var cPrice = $("#cPrice"), cLoan = $("#cLoan"), loanTouched = false;
  function calc() {
    var price = parse(cPrice.value);
    var status = $('input[name="cStatus"]:checked').value, method = $('input[name="cMethod"]:checked').value;
    $("#cLoanWrap").hidden = method !== "mortgage";
    if (!loanTouched) cLoan.value = num(Math.round(price * 0.8));
    var loan = Math.min(parse(cLoan.value), price);
    var c = buyLines(price, status, method, loan);
    var html = c.lines.map(function (l) {
      var src = l.src ? '<sup><a href="#src' + l.src + '" aria-label="Source ' + l.src + '">' + l.src + "</a></sup>" : "";
      return '<tr><th scope="row">' + l.nm + src + '</th><td class="rule">' + l.rule + '</td><td class="num">' + aed(l.v) + "</td></tr>";
    }).join("");
    if (status === "off") html += '<tr class="info"><td colspan="3">Developer registration: the 4% is collected by the developer at booking. No Lintel fee on off-plan, because the developer pays the brokerage.</td></tr>';
    $("#cLines").innerHTML = html;
    countTo($("#cAdd"), Math.round(c.add * 100) / 100);
    countTo($("#cAll"), Math.round(c.all * 100) / 100);
    clearTimeout(calc._t);
    calc._t = setTimeout(function () { $("#cSay").textContent = "Total to complete " + aed(c.all); }, 700);
  }
  cPrice.addEventListener("input", calc);
  cPrice.addEventListener("blur", function () { cPrice.value = num(parse(cPrice.value)); });
  cLoan.addEventListener("input", function () { loanTouched = true; calc(); });
  cLoan.addEventListener("blur", function () { cLoan.value = num(parse(cLoan.value)); });
  $$('input[name="cStatus"], input[name="cMethod"]').forEach(function (i) { i.addEventListener("change", calc); });
  calc();

  /* ---------- Cheque splitter ---------- */
  var sHome = $("#sHome"), sRent = $("#sRent"), sStart = $("#sStart");
  L.filter(function (h) { return h.t === "rent"; }).forEach(function (h) {
    var o = document.createElement("option");
    o.value = h.r; o.textContent = h.r + ", " + h.c;
    sHome.appendChild(o);
  });
  sHome.value = "LT-R02";
  function split() {
    var rent = parse(sRent.value), n = +$('input[name="sChq"]:checked').value, furn = +$('input[name="sFurn"]:checked').value;
    var startISO = sStart.value || "2026-12-01";
    if (!rent) { $("#sOut").innerHTML = '<p class="small">Type a yearly rent to see the cheques.</p>'; return; }
    var m = rentModel(rent, n, furn, startISO), h = BY[sHome.value];
    var out = '<p class="per">' + aed(m.per) + "<small>" + (n === 1 ? "one cheque for the year" : "per cheque, " + n + " cheques, one every " + (12 / n) + (12 / n === 1 ? " month" : " months")) + "</small></p>";
    out += '<ol class="chqs">' + m.dates.map(function (d, i) { return "<li><b>" + d + "</b>Cheque " + (i + 1) + "</li>"; }).join("") + "</ol>";
    if (h && n > h.chq) out += '<p class="split-warn">The landlord on ' + h.r + " accepts up to " + h.chq + " cheques. More would need their agreement, and often a higher rent.</p>";
    out += linesTable([
      { nm: "First cheque", v: m.per },
      { nm: "Security deposit", note: furn ? "10% of a year's rent, furnished" : "5% of a year's rent, unfurnished", v: m.dep },
      { nm: "Lintel's fee", note: "5% + VAT, minimum AED 5,000 + VAT", v: m.fee },
      { nm: "Ejari", note: "About AED 178 through the app or website", v: m.ej },
      { nm: "Cash at move-in", v: m.cash, cls: "sum" }
    ], "Move-in cash");
    $("#sOut").innerHTML = out;
  }
  sHome.addEventListener("change", function () {
    var h = BY[sHome.value];
    if (h) {
      sRent.value = num(h.p);
      sStart.value = h.start;
      $('input[name="sFurn"][value="' + h.furn + '"]').checked = true;
      var c = $('input[name="sChq"][value="' + h.chq + '"]'); if (c) c.checked = true;
    }
    split();
  });
  sRent.addEventListener("input", function () { sHome.value = ""; split(); });
  sRent.addEventListener("blur", function () { if (parse(sRent.value)) sRent.value = num(parse(sRent.value)); });
  sStart.addEventListener("change", split);
  $$('input[name="sChq"], input[name="sFurn"]').forEach(function (i) { i.addEventListener("change", split); });
  sStart.value = "2026-11-01";
  split();

  /* ---------- Areas map and notes ---------- */
  function area_on(n, on) {
    $$('[data-area="' + n + '"]').forEach(function (x) { x.classList.toggle("on", on); });
  }
  $$(".dot, .note").forEach(function (x) {
    var n = x.getAttribute("data-area");
    x.addEventListener("mouseenter", function () { area_on(n, true); });
    x.addEventListener("mouseleave", function () { area_on(n, false); });
    x.addEventListener("focus", function () { area_on(n, true); });
    x.addEventListener("blur", function () { area_on(n, false); });
  });

  /* ---------- Motion ---------- */
  function startMotion() {
    if (!hasG || !window.ScrollTrigger) { root.classList.remove("motion"); return; }
    G.registerPlugin(ScrollTrigger);
    if (window.SplitText) G.registerPlugin(SplitText);
    if (window.Flip) G.registerPlugin(Flip);
    var mm = G.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      motionOK = true;
      window.__lintelMotion = true;
      var failed = false;
      if (window.Lenis) {
        lenis = new Lenis();
        window.lenis = lenis;
        lenis.on("scroll", ScrollTrigger.update);
        G.ticker.add(function (t) { lenis.raf(t * 1000); });
        G.ticker.lagSmoothing(0);
      }

      try {
      /* Hero */
      G.to(".hero-frame img", { scale: 1, duration: 1.8, ease: "power2.out" });
      G.from(".hero .label, .hero-sub, .search", { opacity: 0, y: 18, duration: 0.9, stagger: 0.1, delay: 0.35, ease: "power2.out" });

      var fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(function (r) { setTimeout(r, 1500); })]);
      fontsReady.then(function () {
        var h1 = $(".hero-title");
        if (failed) { G.set(h1, { visibility: "visible" }); return; }
        if (window.SplitText) {
          SplitText.create(h1, {
            type: "lines,words", mask: "lines", autoSplit: true,
            onSplit: function (self) {
              G.set(h1, { visibility: "visible" });
              return G.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "power4.out" });
            }
          });
          $$("h2.split").forEach(function (h) {
            SplitText.create(h, {
              type: "lines,words", mask: "lines", autoSplit: true,
              onSplit: function (self) {
                return G.from(self.lines, { yPercent: 105, duration: 0.95, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 88%", once: true } });
              }
            });
          });
        } else G.set(h1, { visibility: "visible" });
        ScrollTrigger.refresh();
      });

      /* Index rows rise one after another */
      var vis = ROWS.filter(function (r) { return !r.hidden; });
      vis.forEach(function (r) { r.classList.add("pre"); });
      ScrollTrigger.batch(vis, {
        start: "top 90%", once: true,
        onEnter: function (b) { G.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", onComplete: function () { b.forEach(function (x) { x.classList.remove("pre"); G.set(x, { clearProps: "transform,opacity" }); }); } }); }
      });
      ROWS.forEach(function (r) {
        if (r.hidden) return;
        var img = $(".row-ph", r);
        G.from(img, { opacity: 0, scale: 0.96, duration: 1, ease: "power3.out", scrollTrigger: { trigger: r, start: "top 88%", once: true } });
      });

      /* Image reveals: a paper veil slides off, the photo settles */
      $$(".reveal-img").forEach(function (f) {
        var v = $(".veil", f), img = $("img", f);
        var tl = G.timeline({ scrollTrigger: { trigger: f, start: "top 82%", once: true } });
        tl.to(v, { scaleX: 0, duration: 1.1, ease: "power3.inOut" }).from(img, { scale: 1.14, duration: 1.5, ease: "power3.out" }, 0.15);
      });

      /* Generic reveals */
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%", once: true,
        onEnter: function (b) { G.to(b, { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: "power3.out" }); }
      });

      /* Stage bar grows */
      G.from("#opBar > div", { scaleX: 0, transformOrigin: "left", duration: 0.9, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "#opBar", start: "top 85%", once: true } });

      /* Staggered cards */
      G.from(".broker", { opacity: 0, y: 24, duration: 0.8, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".broker-grid", start: "top 85%", once: true } });
      G.from(".note", { opacity: 0, y: 20, duration: 0.7, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".notes", start: "top 85%", once: true } });
      G.from(".fact", { opacity: 0, y: 20, duration: 0.7, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".facts", start: "top 90%", once: true } });
      G.from(".op-notes > div", { opacity: 0, y: 20, duration: 0.7, stagger: 0.08, ease: "power2.out", scrollTrigger: { trigger: ".op-notes", start: "top 90%", once: true } });
      G.from(".dot", { opacity: 0, scale: 0.4, transformOrigin: "50% 50%", duration: 0.5, stagger: 0.07, ease: "back.out(2)", scrollTrigger: { trigger: ".map", start: "top 80%", once: true } });

      } catch (err) {
        /* A failed scroll set-up never leaves content hidden */
        failed = true;
        root.classList.remove("motion");
        ROWS.forEach(function (r) { r.classList.remove("pre"); });
        try { ScrollTrigger.getAll().forEach(function (t) { t.kill(); }); } catch (e2) {}
        G.set(".hero-title", { visibility: "visible" });
        G.set(".row-ph, .reveal-img img, .veil, .broker, .note, .fact, .op-notes > div, .dot, #opBar > div, [data-reveal]", { clearProps: "opacity,transform,visibility" });
      }

      return function () {
        motionOK = false;
        if (lenis) { lenis.destroy(); lenis = null; window.lenis = null; }
        root.classList.remove("motion");
      };
    });
    mm.add("(prefers-reduced-motion: reduce)", function () { root.classList.remove("motion"); });
  }

  startMotion();
})();
