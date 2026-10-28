/* Sudul (fictional abaya studio, Riyadh). Concept build by Marketlube, 28 Oct 2026. Vanilla JS + GSAP 3.15 + Lenis 1.3. */
(function () {
  "use strict";
  var d = document.documentElement;
  var isAr = d.lang === "ar";
  var rtl = d.dir === "rtl";
  var B = "/demos/abaya-store-website-riyadh";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var hasG = !!(window.gsap && window.ScrollTrigger);
  var motion = hasG && d.classList.contains("js-motion") && window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
  if (!motion) { d.classList.remove("js-motion"); d.classList.add("motion-ready"); }

  var LEN = [52, 54, 56, 58, 60, 62];
  var inCm = function (i) { return i * 2.54; };
  var r0 = function (n) { return Math.round(n); };
  var money = function (n) {
    var s = (Math.round(n * 100) / 100).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
    return isAr ? s + " ر.س" : "SAR " + s;
  };
  var bdi = function (s) { return "<bdi>" + s + "</bdi>"; };

  var T = isAr ? {
    inch: function (i) { return i + " إنشًا"; },
    lenOpt: function (i, rec) { return i + " إنشًا (" + r0(inCm(i)) + " سم)" + (rec ? "، المقترح لك" : ""); },
    add: function (i) { return i + " إنشًا"; },
    shoe: { "0": "وحذاء مسطّح", "4": "وكعب منخفض", "8": "وكعب عالٍ" },
    shoeU: { "0": "مع حذاء مسطّح", "4": "مع كعب منخفض", "8": "مع كعب عالٍ" },
    hemL: { "5": "يلامس القدم", "11": "فوق الكاحل بقليل", "1.5": "يلامس الأرض" },
    basis: function (s) { return s.mode === "usual" ? "انطلاقًا من طولك المعتاد " + s.usual + " إنشًا " + T.shoeU[s.heel] : "بطول " + r0(s.hcm) + " سم " + T.shoe[s.heel]; },
    basisSum: function (s) { return s.mode === "usual" ? "لطولك المعتاد " + s.usual + " إنشًا " + T.shoeU[s.heel] : "لطول " + r0(s.hcm) + " سم " + T.shoe[s.heel]; },
    fall: function (h) {
      if (h < -0.5) return "أطول من اللازم بنحو " + Math.max(1, r0(-h)) + " سم وستتجمع على الأرض. اختاري طولًا أقصر.";
      if (h < 2.5) return "يلامس الأرض.";
      if (h < 7.5) return "يغطي الكاحل ويلامس القدم بالكاد.";
      if (h <= 20) return "يقع على بُعد " + Math.max(1, r0(h - 7)) + " سم فوق الكاحل.";
      return "يقع على بُعد " + r0(h - 7) + " سم فوق الكاحل، وهذا أقصر مما تلبسه معظم النساء.";
    },
    phrase: function (h) {
      if (h < 2.5) return "يلامس الأرض";
      if (h < 7.5) return "يلامس القدم بالكاد";
      return "يقع نحو " + Math.max(1, r0(h - 7)) + " سم فوق الكاحل";
    },
    why: function (s, L, h) { return T.basis(s) + "، طول " + L + " إنشًا " + T.phrase(h) + "."; },
    custom: function (c) { return "أنتِ بين طولين. يمكننا تفصيلها بطول " + c + " سم مقابل 60 ر.س ويومَي عمل إضافيين، علمًا أن القطع المخصصة لا تُرجَع لتغيير الرأي."; },
    sum: function (s) { return "نعرض أين تقع كل قطعة " + T.basisSum(s) + "، والطرف " + T.hemL[s.hem] + ". "; },
    change: "غيّريه إلى طولك",
    rec: function (L) { return "طولك المقترح: " + L + " إنشًا"; },
    chose: function (L) { return "اخترتِ " + L + " إنشًا"; },
    match: "يطابق الكمّ الذي اخترتِه.",
    hintCm: "بين 140 و200 سم.", hintIn: "بين 55 و79 إنشًا.", hintErr: "أدخلي طولًا بين 140 و200 سم.", hintErrIn: "أدخلي طولًا بين 55 و79 إنشًا.",
    unitCm: "سم", unitIn: "إنش",
    count: function (n) { return n === 1 ? "تُعرض قطعة واحدة" : n === 2 ? "تُعرض قطعتان" : "تُعرض " + n + " قطع"; },
    menu: "القائمة", close: "إغلاق",
    left: function (n) { return "متبقٍّ " + n + " حرف"; },
    eta: { riyadh: "في اليوم نفسه للطلبات قبل الواحدة ظهرًا، من الأحد إلى الخميس.", main: "من 2 إلى 3 أيام عمل.", other: "من 3 إلى 5 أيام عمل." },
    free: "مجاني",
    vat: function (v) { return "يشمل " + bdi(money(v)) + " ضريبة قيمة مضافة بنسبة 15%."; },
    qty: "الكمية", less: "إنقاص الكمية", more: "زيادة الكمية", rm: "إزالة",
    meta: function (c, L) { return c + "، " + L + " إنشًا"; }
  } : {
    inch: function (i) { return i + " in"; },
    lenOpt: function (i, rec) { return i + " in (" + r0(inCm(i)) + " cm)" + (rec ? ", suggested" : ""); },
    add: function (i) { return i + " in"; },
    shoe: { "0": "in flats", "4": "in low heels", "8": "in high heels" },
    hemL: { "5": "touching the foot", "11": "just above the ankle", "1.5": "skimming the floor" },
    basis: function (s) { return s.mode === "usual" ? "From your usual " + s.usual + " inches, " + T.shoe[s.heel] : "At " + r0(s.hcm) + " cm " + T.shoe[s.heel]; },
    basisSum: function (s) { return s.mode === "usual" ? "your usual " + s.usual + " in, " + T.shoe[s.heel] : r0(s.hcm) + " cm " + T.shoe[s.heel]; },
    fall: function (h) {
      if (h < -0.5) return "Too long by about " + Math.max(1, r0(-h)) + " cm: it would gather on the floor. Choose a shorter length.";
      if (h < 2.5) return "Skims the floor.";
      if (h < 7.5) return "Covers the ankle and just touches the foot.";
      if (h <= 20) return "Falls " + Math.max(1, r0(h - 7)) + " cm above the ankle.";
      return "Falls " + r0(h - 7) + " cm above the ankle, shorter than most women wear it.";
    },
    phrase: function (h) {
      if (h < 2.5) return "skims the floor";
      if (h < 7.5) return "just touches the foot";
      return "falls about " + Math.max(1, r0(h - 7)) + " cm above the ankle";
    },
    why: function (s, L, h) { return T.basis(s) + ", " + L + " inches " + T.phrase(h) + "."; },
    custom: function (c) { return "You sit between two lengths. We can cut it to " + c + " cm for SAR 60 and two extra working days (custom pieces cannot be returned for change of mind)."; },
    sum: function (s) { return "Showing where each piece falls for " + T.basisSum(s) + ", hem " + T.hemL[s.hem] + ". "; },
    change: "Change it to yours",
    rec: function (L) { return "Your length: " + L + " in"; },
    chose: function (L) { return "You chose " + L + " in"; },
    match: "Matches the sleeve you chose.",
    hintCm: "Between 140 and 200 cm.", hintIn: "Between 55 and 79 inches.", hintErr: "Enter a height between 140 and 200 cm.", hintErrIn: "Enter a height between 55 and 79 inches.",
    unitCm: "cm", unitIn: "in",
    count: function (n) { return "Showing " + n + (n === 1 ? " piece" : " pieces"); },
    menu: "Menu", close: "Close",
    left: function (n) { return n + (n === 1 ? " character left" : " characters left"); },
    eta: { riyadh: "Same day for orders before 1 pm, Sunday to Thursday.", main: "2 to 3 working days.", other: "3 to 5 working days." },
    free: "Free",
    vat: function (v) { return "Includes " + bdi(money(v)) + " VAT at 15%."; },
    qty: "Quantity", less: "One fewer", more: "One more", rm: "Remove",
    meta: function (c, L) { return c + ", " + L + " in"; }
  };

  var IMGW = { hero: [640, 1024, 1600, 1808], "look-kohl": [640, 1024, 1600, 1611], eid: [640, 1024, 1600, 1613], ramadan: [640, 1024, 1600, 1856], fabric: [640, 1024, 1600, 1856], gift: [640, 1024, 1600, 1856], "p-asr": [640, 1024, 1400], "p-najd": [640, 1024, 1400], "p-rawdah": [640, 1024, 1400], "p-qamra": [640, 1024, 1400], "p-sahw": [640, 1024, 1400], "p-fajr": [640, 1024, 1400] };
  var srcset = function (n) { return IMGW[n].map(function (w) { return B + "/img/" + n + "-" + w + ".webp " + w + "w"; }).join(", "); };

  /* ---------- scrolling */
  var lenis = null;
  var header = $(".hdr");
  function offset() {
    var bar = parseFloat(getComputedStyle(d).getPropertyValue("--mlc-h")) || 34;
    return bar + (header ? header.offsetHeight : 64) + 12;
  }
  function scrollToEl(el) {
    if (!el) return;
    var y = el === document.body ? 0 : el.getBoundingClientRect().top + window.scrollY - offset();
    if (lenis) lenis.scrollTo(y, { duration: 1.1 });
    else window.scrollTo(0, Math.max(0, y));
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href").slice(1);
    var el = id === "main" ? document.body : document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    closeMenu(false);
    scrollToEl(el);
    try { history.replaceState(null, "", "#" + id); } catch (err) {}
    var focusEl = id === "main" ? $("#main") : el;
    if (!focusEl.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(focusEl.tagName)) focusEl.setAttribute("tabindex", "-1");
    focusEl.focus({ preventScroll: true });
  });

  /* language switch keeps the section */
  $$("[data-lang-switch]").forEach(function (a) {
    a.addEventListener("click", function () {
      var base = a.getAttribute("href").split("#")[0];
      if (location.hash) a.setAttribute("href", base + location.hash);
    });
  });

  /* ---------- mobile menu */
  var menuBtn = $(".menu-btn"), mnav = $("#mnav");
  function openMenu() {
    mnav.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    $(".menu-l", menuBtn).textContent = T.close;
    if (lenis) lenis.stop();
    var f = $("a", mnav); if (f) f.focus();
  }
  function closeMenu(refocus) {
    if (!mnav || mnav.hidden) return;
    mnav.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    $(".menu-l", menuBtn).textContent = T.menu;
    if (lenis) lenis.start();
    if (refocus) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { mnav.hidden ? openMenu() : closeMenu(true); });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1180) closeMenu(false); });

  /* ---------- VAT toggles and accordion */
  $$(".vat-i").forEach(function (b) {
    b.addEventListener("click", function () {
      var p = document.getElementById(b.getAttribute("aria-controls"));
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open ? "true" : "false");
      p.hidden = !open;
    });
  });
  $$(".acc-b").forEach(function (b) {
    b.addEventListener("click", function () {
      var p = document.getElementById(b.getAttribute("aria-controls"));
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open ? "true" : "false");
      p.hidden = !open;
      if (open && motion) gsap.fromTo(p, { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", clearProps: "transform,opacity" });
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* ---------- swatches (radio group, arrow keys) */
  function pickSwatch(card, sw, focus) {
    var group = $$(".sw", card);
    group.forEach(function (x) {
      var on = x === sw;
      x.setAttribute("aria-checked", on ? "true" : "false");
      x.tabIndex = on ? 0 : -1;
    });
    if (focus) sw.focus();
    $(".sw-name", card).textContent = sw.dataset.name;
    var hex = sw.dataset.hex, hex2 = sw.dataset.hex2;
    card.style.setProperty("--cloth", hex);
    var im = $(".card-img", card), cc = $(".card-cc", card);
    if (sw.dataset.img) {
      cc.hidden = true;
      im.hidden = false;
      var n = sw.dataset.img;
      if (im.dataset.cur !== n + (sw.dataset.z || "")) {
        im.srcset = srcset(n);
        im.src = B + "/img/" + n + "-1024.webp";
        im.dataset.cur = n + (sw.dataset.z || "");
      }
      im.alt = sw.dataset.alt || "";
      if (sw.dataset.z) {
        im.classList.add("is-crop");
        im.style.setProperty("--z", sw.dataset.z); im.style.setProperty("--ox", sw.dataset.ox); im.style.setProperty("--oy", sw.dataset.oy);
      } else {
        im.classList.remove("is-crop");
        im.style.removeProperty("--z");
      }
    } else {
      im.hidden = true;
      cc.hidden = false;
      cc.style.setProperty("--cc", hex);
      cc.style.setProperty("--cc2", hex2);
      cc.setAttribute("data-ink", sw.dataset.ink);
      if (hex !== hex2) cc.setAttribute("data-split", "1"); else cc.removeAttribute("data-split");
      $(".cc-name", cc).textContent = sw.dataset.name;
      if (motion) gsap.fromTo(cc, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" });
    }
  }
  $$(".card").forEach(function (card) {
    var sws = $$(".sw", card);
    var first = sws[0];
    if (first) card.style.setProperty("--cloth", first.dataset.hex);
    var im = $(".card-img", card);
    if (im && first && first.dataset.img) im.dataset.cur = first.dataset.img + (first.dataset.z || "");
    sws.forEach(function (sw, i) {
      sw.addEventListener("click", function () { pickSwatch(card, sw, false); });
      sw.addEventListener("keydown", function (e) {
        var k = e.key, step = 0;
        if (k === "ArrowRight" || k === "ArrowDown") step = (k === "ArrowRight" && rtl) ? -1 : 1;
        if (k === "ArrowLeft" || k === "ArrowUp") step = (k === "ArrowLeft" && rtl) ? 1 : -1;
        if (k === "Home") { e.preventDefault(); pickSwatch(card, sws[0], true); return; }
        if (k === "End") { e.preventDefault(); pickSwatch(card, sws[sws.length - 1], true); return; }
        if (!step) return;
        e.preventDefault();
        pickSwatch(card, sws[(i + step + sws.length) % sws.length], true);
      });
    });
  });

  /* ---------- fit finder: one state drives the finder and every card */
  var S = { mode: "height", hcm: 163, unit: "cm", usual: 56, heel: "0", hem: "5", sleeve: "any", rec: 56 };
  var hIn = $("#ff-h-in"), hint = $("[data-ff-hint]");
  function effH() { return S.mode === "usual" ? inCm(S.usual) + 20 : S.hcm; }
  function hemAbove(L) { return effH() + (+S.heel) - 15 - inCm(L); }
  function recommend() {
    var ideal = effH() + (+S.heel) - 15 - parseFloat(S.hem);
    var near = LEN[0], diff = 1e9;
    LEN.forEach(function (L) { var dd = Math.abs(inCm(L) - ideal); if (dd < diff) { diff = dd; near = L; } });
    return { L: near, ideal: ideal, custom: diff > 3.2 };
  }
  function setSil(svg, h) {
    var y = 70 - 2.2 * Math.max(0, Math.min(30, h));
    svg.style.setProperty("--cs", (y / 70).toFixed(4));
    svg.style.setProperty("--hy", y.toFixed(2) + "px");
  }
  function updateCard(card) {
    var sel = $(".len-sel", card);
    var L = +sel.value;
    var h = hemAbove(L);
    setSil($(".card-sil", card), h);
    $(".fit-fall", card).textContent = T.fall(h);
    $(".add-len", card).textContent = T.add(L);
    var rec = $(".card-rec", card);
    rec.hidden = false;
    rec.textContent = L === S.rec ? T.rec(L) : T.chose(L);
    $$("option", sel).forEach(function (o) { o.textContent = T.lenOpt(+o.value, +o.value === S.rec); });
    var sl = $(".fit-sleeve", card);
    var base = sl.getAttribute("data-sleeve-text");
    var match = S.sleeve !== "any" && card.dataset.sleeve === S.sleeve;
    sl.classList.toggle("is-match", match);
    sl.innerHTML = "";
    sl.appendChild(document.createTextNode(base + (match ? ". " : "")));
    if (match) { var m = document.createElement("span"); m.className = "match"; m.textContent = T.match; sl.appendChild(m); }
  }
  function renderFit(resetCards) {
    var r = recommend();
    S.rec = r.L;
    $("[data-ff-len]").textContent = r.L;
    $("[data-ff-cm]").textContent = r0(inCm(r.L)) + (isAr ? " سم" : " cm");
    var h = hemAbove(r.L);
    $("[data-ff-why]").textContent = T.why(S, r.L, h);
    setSil($(".ff-sil"), h);
    var c = $("[data-ff-custom]");
    if (r.custom) { c.hidden = false; c.textContent = T.custom(r0(r.ideal)); } else c.hidden = true;
    var sum = $("[data-fit-sum]");
    sum.textContent = T.sum(S);
    var a = document.createElement("a"); a.className = "tlink"; a.href = "#fit"; a.textContent = T.change; sum.appendChild(a);
    $$(".card").forEach(function (card) {
      if (resetCards) $(".len-sel", card).value = String(r.L);
      updateCard(card);
    });
  }
  function readHeight() {
    var v = parseFloat(hIn.value);
    var cmv = S.unit === "in" ? v * 2.54 : v;
    var ok = isFinite(v) && cmv >= 139.5 && cmv <= 201;
    hIn.setAttribute("aria-invalid", ok ? "false" : "true");
    hint.classList.toggle("is-err", !ok);
    hint.textContent = ok ? (S.unit === "in" ? T.hintIn : T.hintCm) : (S.unit === "in" ? T.hintErrIn : T.hintErr);
    if (ok) { S.hcm = cmv; renderFit(true); }
  }
  if (hIn) {
    hIn.addEventListener("input", readHeight);
    $$(".unit-b").forEach(function (b) {
      b.addEventListener("click", function () {
        var u = b.dataset.unit;
        if (u === S.unit) return;
        $$(".unit-b").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        S.unit = u;
        if (u === "in") { hIn.min = 55; hIn.max = 79; hIn.value = r0(S.hcm / 2.54); }
        else { hIn.min = 140; hIn.max = 200; hIn.value = r0(S.hcm); }
        readHeight();
      });
    });
    $$('input[name="ff-mode"]').forEach(function (x) {
      x.addEventListener("change", function () {
        S.mode = x.value;
        $("[data-ff-height]").hidden = S.mode !== "height";
        $("[data-ff-usual]").hidden = S.mode !== "usual";
        renderFit(true);
      });
    });
    $("#ff-usual").addEventListener("change", function (e) { S.usual = +e.target.value; renderFit(true); });
    [["ff-heel", "heel"], ["ff-hem", "hem"], ["ff-sleeve", "sleeve"]].forEach(function (p) {
      $$('input[name="' + p[0] + '"]').forEach(function (x) {
        x.addEventListener("change", function () { S[p[1]] = x.value; renderFit(p[1] !== "sleeve"); });
      });
    });
    $$(".len-sel").forEach(function (sel) { sel.addEventListener("change", function () { updateCard(sel.closest(".card")); }); });
    renderFit(true);
  }

  /* ---------- filters (Flip) */
  var grid = $("[data-grid]");
  var cards = $$(".card", grid);
  $$(".fchip").forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.filter;
      $$(".fchip").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var useFlip = motion && window.Flip;
      var state = useFlip ? Flip.getState(cards) : null;
      var n = 0;
      cards.forEach(function (c) {
        var show = f === "all" || c.dataset.tags.split(" ").indexOf(f) > -1;
        c.hidden = !show;
        if (show) n++;
      });
      $("[data-f-count]").textContent = T.count(n);
      if (useFlip) {
        Flip.from(state, {
          duration: 0.6, ease: "power2.inOut", scale: true, absolute: true,
          onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.45 }); },
          onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3 }); },
          onComplete: function () { ScrollTrigger.refresh(); }
        });
      } else if (window.ScrollTrigger) ScrollTrigger.refresh();
    });
  });

  /* Ramadan and Eid buttons open the shop with that edit filtered */
  $$("[data-filter-go]").forEach(function (a) {
    a.addEventListener("click", function () {
      var chip = $('.fchip[data-filter="' + a.dataset.filterGo + '"]');
      if (chip && chip.getAttribute("aria-pressed") !== "true") chip.click();
    });
  });

  /* ---------- bag drawer */
  var KEY = "sudul-bag-" + (isAr ? "ar" : "en");
  var bag = { items: [], gift: false, msg: "", city: "riyadh" };
  try { var saved = JSON.parse(sessionStorage.getItem(KEY) || "null"); if (saved && saved.items) bag = saved; } catch (err) {}
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(bag)); } catch (err) {} }
  var wrap = $("[data-bag]"), dlg = $("#bag"), opener = null, closeT = null;
  var goBtn = $("[data-checkout]"), doneBox = $("[data-bag-done]");
  goBtn.addEventListener("click", function () { doneBox.hidden = false; doneBox.focus(); });
  var giftCb = $("[data-gift]"), giftBox = $("[data-gift-box]"), giftMsg = $("[data-gift-msg]"), giftCount = $("[data-gift-count]"), city = $("[data-city]");

  function renderBag() {
    var lines = $("[data-bag-lines]");
    lines.innerHTML = "";
    var sub = 0, count = 0;
    bag.items.forEach(function (it, idx) {
      sub += it.price * it.qty; count += it.qty;
      var li = document.createElement("li");
      li.className = "bag-line";
      li.innerHTML =
        '<p class="bl-name"></p><p class="bl-price">' + bdi(money(it.price * it.qty)) + '</p><p class="bl-meta"></p>' +
        '<div class="bl-ctl"><div class="step" role="group" aria-label="' + T.qty + '"><button type="button" data-q="-1" aria-label="' + T.less + '">−</button>' +
        '<output aria-live="polite">' + it.qty + '</output><button type="button" data-q="1" aria-label="' + T.more + '">+</button></div>' +
        '<button type="button" class="bl-rm">' + T.rm + "</button></div>";
      $(".bl-name", li).textContent = it.name;
      $(".bl-meta", li).textContent = T.meta(it.colour, it.len);
      $$("[data-q]", li).forEach(function (q) {
        q.addEventListener("click", function () {
          it.qty = Math.max(1, Math.min(9, it.qty + (+q.dataset.q)));
          save(); renderBag();
          var again = $$(".bag-line")[idx]; if (again) $('[data-q="' + q.dataset.q + '"]', again).focus();
        });
      });
      $(".bl-rm", li).addEventListener("click", function () { bag.items.splice(idx, 1); save(); renderBag(); dlg.focus(); });
      lines.appendChild(li);
    });
    $("[data-bag-empty]").hidden = bag.items.length > 0;
    goBtn.disabled = !bag.items.length;
    if (!bag.items.length) doneBox.hidden = true;
    var del = 0;
    if (bag.items.length) del = bag.city === "riyadh" ? (sub >= 400 ? 0 : 25) : (sub >= 600 ? 0 : 35);
    var gift = bag.gift ? 25 : 0;
    var total = sub + del + gift;
    $("[data-sub]").innerHTML = bdi(money(sub));
    $("[data-del]").innerHTML = bag.items.length ? (del ? bdi(money(del)) : T.free) : bdi(money(0));
    $("[data-total]").innerHTML = bdi(money(total));
    $("[data-vat]").innerHTML = T.vat(total * 15 / 115);
    $("[data-gift-line]").hidden = !bag.gift;
    $("[data-eta]").textContent = T.eta[bag.city];
    $$("[data-bag-count]").forEach(function (c) { c.textContent = count; });
    giftCb.checked = !!bag.gift;
    giftBox.hidden = !bag.gift;
    if (giftMsg.value !== bag.msg) giftMsg.value = bag.msg || "";
    giftCount.textContent = T.left(200 - (bag.msg || "").length);
    city.value = bag.city;
  }
  function focusables() { return $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', dlg).filter(function (el) { return !el.disabled && el.offsetParent !== null; }); }
  function openBag(from) {
    opener = from || document.activeElement;
    clearTimeout(closeT);
    wrap.hidden = false;
    closeMenu(false);
    if (lenis) lenis.stop();
    requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add("is-open"); }); });
    dlg.focus();
  }
  function closeBag() {
    if (wrap.hidden) return;
    wrap.classList.remove("is-open");
    if (lenis) lenis.start();
    closeT = setTimeout(function () { wrap.hidden = true; }, motion ? 420 : 0);
    if (opener && opener.focus) opener.focus();
  }
  $$("[data-bag-open]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.hasAttribute("data-gift-on")) { bag.gift = true; save(); renderBag(); }
      openBag(b);
    });
  });
  $$("[data-bag-close]").forEach(function (b) { b.addEventListener("click", closeBag); });
  $$("[data-add]").forEach(function (b) {
    b.addEventListener("click", function () {
      var card = b.closest(".card");
      var sw = $('.sw[aria-checked="true"]', card);
      var L = +$(".len-sel", card).value;
      var id = card.dataset.id, colour = sw ? sw.dataset.name : "";
      var hit = bag.items.filter(function (x) { return x.id === id && x.colour === colour && x.len === L; })[0];
      if (hit) hit.qty = Math.min(9, hit.qty + 1);
      else bag.items.push({ id: id, name: $(".card-name", card).textContent, colour: colour, len: L, price: +card.dataset.price, qty: 1 });
      save(); renderBag(); openBag(b);
    });
  });
  giftCb.addEventListener("change", function () { bag.gift = giftCb.checked; save(); renderBag(); if (bag.gift) giftMsg.focus(); });
  giftMsg.addEventListener("input", function () { bag.msg = giftMsg.value.slice(0, 200); giftCount.textContent = T.left(200 - bag.msg.length); save(); });
  city.addEventListener("change", function () { bag.city = city.value; save(); renderBag(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!wrap.hidden) { closeBag(); return; }
      if (mnav && !mnav.hidden) closeMenu(true);
    }
    if (e.key === "Tab" && !wrap.hidden) {
      var f = focusables(); if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === dlg)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  renderBag();

  /* ---------- lookbook counter */
  var now = $("[data-lb-now]");
  if (now && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) now.textContent = en.target.dataset.look; });
    }, { rootMargin: "-45% 0px -45% 0px" });
    $$(".spread").forEach(function (s) { io.observe(s); });
  }

  /* ---------- motion */
  if (!motion) return;
  gsap.registerPlugin(ScrollTrigger);
  if (window.SplitText) gsap.registerPlugin(SplitText);
  if (window.Flip) gsap.registerPlugin(Flip);
  var mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", function () {
    if (window.Lenis) {
      lenis = new Lenis();
      window.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      var tick = function (t) { lenis.raf(t * 1000); };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    d.classList.add("motion-ready");
    var dx = rtl ? -1 : 1;

    /* hero */
    var heroH = $(".hero-h");
    var rest = $$(".hero-cap > :not(.hero-h)");
    gsap.from(".hero-img", { scale: 1.1, duration: 1.8, ease: "expo.out" });
    var shown = false;
    function showHero() {
      if (shown) return; shown = true;
      gsap.set(heroH, { visibility: "visible" });
      if (window.SplitText) {
        SplitText.create(heroH, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) { return gsap.from(self.lines, { yPercent: 110, duration: 1.15, stagger: 0.09, ease: "expo.out" }); }
        });
      }
      gsap.to(rest, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, delay: 0.35, ease: "power3.out" });
    }
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(showHero);
    setTimeout(showHero, 2200);

    /* section headings */
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      if (!window.SplitText) return;
      $$(".split").forEach(function (el) {
        SplitText.create(el, {
          type: "lines,words", mask: "lines", autoSplit: true,
          onSplit: function (self) {
            return gsap.from(self.lines, { yPercent: 110, duration: 1.05, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          }
        });
      });
    });

    /* image curtain reveals: an inner wrapper rises while the photo counter-moves (transform only) */
    $$(".rv-img").forEach(function (fig) {
      var im = $("img", fig);
      if (!im) return;
      var inner = document.createElement("span");
      inner.className = "rv-in";
      fig.insertBefore(inner, im);
      inner.appendChild(im);
      var tl = gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 85%", once: true } });
      tl.from(inner, { yPercent: 100, duration: 1.3, ease: "expo.inOut" })
        .from(im, { yPercent: -100, scale: 1.25, duration: 1.3, ease: "expo.inOut" }, 0);
    });

    /* lookbook captions slide in */
    $$(".spread").forEach(function (sp) {
      gsap.from($(".cap-in", sp), { x: 40 * dx * (sp.classList.contains("spread--flip") ? -1 : 1), opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: sp, start: "top 70%", once: true } });
    });

    /* promises, cards, returns: staggered */
    [[".prom li", 0.1], [".ret", 0.07], [".gift-facts li", 0.08]].forEach(function (p) {
      var els = $$(p[0]);
      if (!els.length) return;
      gsap.from(els, { y: 28, opacity: 0, duration: 0.9, stagger: p[1], ease: "power3.out", scrollTrigger: { trigger: els[0], start: "top 90%", once: true } });
    });
    gsap.set(cards, { opacity: 0, y: 40 });
    ScrollTrigger.batch(cards, {
      start: "top 92%", once: true,
      onEnter: function (batch) { gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", overwrite: true }); }
    });
    gsap.from(".finder", { y: 36, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".finder", start: "top 88%", once: true } });

    return function () {
      if (lenis) { lenis.destroy(); lenis = null; window.lenis = undefined; }
    };
  });
})();
