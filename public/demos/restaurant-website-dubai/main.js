/* Fustuq, three grill and mezze kitchens in Dubai. Concept build by Marketlube. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  var hasGsap = typeof window.gsap !== "undefined";
  var motionOK = false;
  var lenis = null;
  var mqDesk = window.matchMedia("(min-width: 1024px)");

  var KITCHENS = {
    jum: { name: "Fustuq Jumeirah", short: "Jumeirah", area: "Al Wasl, Jumeirah 1" },
    bb: { name: "Fustuq Business Bay", short: "Business Bay", area: "Business Bay" },
    jlt: { name: "Fustuq JLT", short: "JLT", area: "Jumeirah Lake Towers" }
  };
  function hoursFor(k, dow) {
    if (k === "jum") return [480, 1410];
    if (k === "bb") return (dow === 5 || dow === 6) ? [660, 1500] : [660, 1440];
    return [720, 1440];
  }
  var OFF = {
    manousheh: { not: ["bb", "jlt"], why: "Jumeirah only: it comes from the bread oven there." },
    seabream: { not: ["jlt"], why: "Not at JLT: there is no fish counter in that kitchen." }
  };
  function A(n, k, min, fee, t, al) { return { n: n, k: k, min: min, fee: fee, t: t, al: al || [] }; }
  var AREAS = [
    A("Jumeirah 1", "jum", 50, 7, 15, ["jumeirah", "jumeira", "jumeirah one"]), A("Jumeirah 2", "jum", 50, 7, 15), A("Jumeirah 3", "jum", 50, 7, 15),
    A("Al Wasl", "jum", 50, 7, 15, ["wasl"]), A("Al Safa", "jum", 50, 7, 15, ["safa"]), A("City Walk", "jum", 50, 7, 15),
    A("Al Satwa", "jum", 50, 7, 15, ["satwa"]), A("Umm Suqeim", "jum", 80, 12, 25, ["umm suqeim 1", "umm suqeim 2", "umm suqeim 3"]), A("Al Quoz", "jum", 80, 12, 25, ["quoz"]),
    A("Business Bay", "bb", 50, 7, 15, ["bay"]), A("Downtown", "bb", 50, 7, 15, ["downtown dubai", "burj khalifa"]),
    A("DIFC", "bb", 70, 10, 20, ["financial centre", "financial center"]), A("Za'abeel", "bb", 70, 10, 20, ["zabeel", "zaabeel"]), A("Al Jaddaf", "bb", 70, 10, 20, ["jaddaf"]),
    A("JLT", "jlt", 50, 7, 15, ["jumeirah lake towers", "jumeirah lakes towers"]), A("Dubai Marina", "jlt", 50, 7, 15, ["marina"]), A("JBR", "jlt", 50, 7, 15, ["jumeirah beach residence"]),
    A("Barsha Heights", "jlt", 80, 12, 25, ["tecom"]), A("Al Sufouh", "jlt", 80, 12, 25, ["sufouh"]), A("JVC", "jlt", 80, 12, 25, ["jumeirah village circle", "jumeirah village"])
  ];
  var FREE_OVER = 150;

  var DISHES = $$(".dish[data-id]").map(function (el) {
    return { id: el.dataset.id, name: el.dataset.name, price: +el.dataset.price, el: el };
  });
  var byId = {};
  DISHES.forEach(function (d) { byId[d.id] = d; });

  var KEY = "fustuq-order-v1";
  var S = { items: {}, mode: "delivery", area: "", kitchen: "", pay: "card", day: 0, slot: "soon" };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && typeof saved === "object") {
      if (saved.items && typeof saved.items === "object") {
        Object.keys(saved.items).forEach(function (id) { var q = +saved.items[id]; if (byId[id] && q > 0 && q < 100) S.items[id] = q; });
      }
      if (saved.mode === "pickup" || saved.mode === "delivery") S.mode = saved.mode;
      if (typeof saved.area === "string" && findArea(saved.area, true)) S.area = findArea(saved.area, true).n;
      if (KITCHENS[saved.kitchen]) S.kitchen = saved.kitchen;
      if (["card", "apple", "cash"].indexOf(saved.pay) > -1) S.pay = saved.pay;
    }
  } catch (e) {}
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ items: S.items, mode: S.mode, area: S.area, kitchen: S.kitchen, pay: S.pay })); } catch (e) {}
  }

  var fmt = function (n) { return "AED " + Math.round(n).toLocaleString("en-US"); };
  var fmt2 = function (n) { return "AED " + n.toFixed(2); };
  function norm(s) { return String(s || "").toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim(); }
  function findArea(q, exactOnly) {
    var n = norm(q);
    if (!n) return null;
    var i, a, names;
    for (i = 0; i < AREAS.length; i++) {
      a = AREAS[i]; names = [norm(a.n)].concat(a.al);
      if (names.indexOf(n) > -1) return a;
    }
    if (exactOnly) return null;
    for (i = 0; i < AREAS.length; i++) {
      a = AREAS[i]; names = [norm(a.n)].concat(a.al);
      if (names.some(function (x) { return x.indexOf(n) === 0; })) return a;
    }
    if (n.length >= 3) {
      for (i = 0; i < AREAS.length; i++) {
        a = AREAS[i]; names = [norm(a.n)].concat(a.al);
        if (names.some(function (x) { return x.indexOf(n) > -1 || n.indexOf(x) > -1 && x.length >= 3; })) return a;
      }
    }
    return null;
  }
  function areaObj() { return S.area ? findArea(S.area, true) : null; }
  function kitchenNow() {
    if (S.mode === "pickup") return S.kitchen || "";
    var a = areaObj();
    return a ? a.k : "";
  }
  function isOff(id, k) { return !!(k && OFF[id] && OFF[id].not.indexOf(k) > -1); }
  function headerOffset() {
    var cs = getComputedStyle(root);
    return (parseFloat(cs.getPropertyValue("--mlc-h")) || 34) + (parseFloat(cs.getPropertyValue("--hh")) || 64) + 12;
  }
  function scrollToEl(el) {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -headerOffset(), duration: 1.1 });
    else window.scrollTo(0, el.getBoundingClientRect().top + window.pageYOffset - headerOffset());
  }

  /* Dubai time, whatever the visitor's clock says */
  function dubaiNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Dubai", weekday: "short", hour: "2-digit", minute: "2-digit", year: "numeric", month: "2-digit", day: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      var o = {};
      parts.forEach(function (p) { o[p.type] = p.value; });
      var dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday);
      return { dow: dow < 0 ? new Date().getDay() : dow, min: (+o.hour % 24) * 60 + (+o.minute), ymd: o.year + "-" + o.month + "-" + o.day };
    } catch (e) {
      var d = new Date();
      return { dow: d.getDay(), min: d.getHours() * 60 + d.getMinutes(), ymd: d.toISOString().slice(0, 10) };
    }
  }
  function clock(m) {
    m = ((m % 1440) + 1440) % 1440;
    var h = Math.floor(m / 60), mm = m % 60;
    if (h === 0 && mm === 0) return "midnight";
    if (h === 12 && mm === 0) return "noon";
    return (h % 12 || 12) + ":" + (mm < 10 ? "0" : "") + mm + " " + (h < 12 ? "am" : "pm");
  }
  function addDays(ymd, n) {
    var p = ymd.split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return d.toISOString().slice(0, 10);
  }

  function leadMinutes() {
    if (S.mode === "pickup") return 20;
    var a = areaObj();
    return 20 + (a ? a.t : 15);
  }
  function windowFor(day) {
    var k = kitchenNow();
    if (!k) return null;
    var now = dubaiNow();
    var dow = (now.dow + day) % 7;
    var h = hoursFor(k, dow);
    var lead = leadMinutes();
    var start = day === 0 ? Math.max(now.min, h[0]) + lead : h[0] + lead;
    start = Math.ceil(start / 5) * 5;
    if (start > h[1]) return { closed: true, open: h[0], close: h[1] };
    var slots = [];
    for (var t = Math.ceil((start + 10) / 30) * 30; t <= h[1] && slots.length < 32; t += 30) slots.push(t);
    return { closed: false, soon: start, slots: slots, open: h[0], close: h[1] };
  }

  function renderAct(d, focusWhat) {
    var box = $("[data-act]", d.el);
    var q = S.items[d.id] || 0;
    var k = kitchenNow();
    var off = isOff(d.id, k);
    if (q > 0 && !off) {
      box.innerHTML = '<div class="qty" role="group" aria-label="' + d.name + ', quantity">' +
        '<button type="button" data-dec aria-label="One fewer ' + d.name + '">&minus;</button>' +
        "<output>" + q + "</output>" +
        '<button type="button" data-inc aria-label="One more ' + d.name + '">+</button></div>';
    } else {
      box.innerHTML = '<button class="add" type="button" data-add aria-label="' + (off ? d.name + " is not made at " + KITCHENS[k].short : "Add " + d.name + ", AED " + d.price) + '"' + (off ? ' aria-disabled="true"' : "") + ">" + (off ? "Not here" : "Add") + "</button>";
    }
    if (focusWhat) {
      var f = $(focusWhat, box) || $("button", box);
      if (f) f.focus();
    }
  }
  function renderAvailability() {
    var k = kitchenNow();
    DISHES.forEach(function (d) {
      var off = isOff(d.id, k);
      d.el.classList.toggle("is-off", off);
      var note = $("[data-off]", d.el);
      if (!note && off) { note = document.createElement("p"); note.className = "dish-off"; note.setAttribute("data-off", ""); $(".dish-alg", d.el).after(note); }
      if (note) note.textContent = off ? OFF[d.id].why : "";
      renderAct(d);
    });
  }
  function setQty(id, q, focusWhat) {
    q = Math.max(0, Math.min(30, q));
    if (q) S.items[id] = q; else delete S.items[id];
    if (byId[id]) renderAct(byId[id], focusWhat);
    renderTicket();
    save();
  }
  $("#dishes").addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var tile = b.closest(".dish[data-id]");
    if (!tile) return;
    var id = tile.dataset.id, d = byId[id];
    var q = S.items[id] || 0;
    if (b.hasAttribute("data-add")) {
      if (b.getAttribute("aria-disabled") === "true") { announce(d.name + " is not made at " + KITCHENS[kitchenNow()].short + "."); return; }
      setQty(id, 1, "[data-inc]");
      announce(d.name + " added. " + summaryText());
      pulseCount();
    } else if (b.hasAttribute("data-inc")) {
      setQty(id, q + 1, "[data-inc]");
      announce(d.name + ", " + (q + 1) + ". " + summaryText());
    } else if (b.hasAttribute("data-dec")) {
      setQty(id, q - 1, q - 1 > 0 ? "[data-dec]" : "[data-add]");
      announce(q - 1 > 0 ? d.name + ", " + (q - 1) + ". " + summaryText() : d.name + " removed. " + summaryText());
    }
  });

  var tk = {
    from: $("#tkFrom"), lines: $("#tkLines"), empty: $("#tkEmpty"), sub: $("#tkSub"), feeK: $("#tkFeeK"), fee: $("#tkFee"),
    total: $("#tkTotal"), vat: $("#tkVat"), min: $("#tkMin"), slots: $("#tkSlots"), eta: $("#tkEta"), place: $("#placeBtn"),
    wa: $("#waLink"), live: $("#tkLive"), cash: $("#payCash")
  };
  var lastCalc = null;

  function calc() {
    var k = kitchenNow();
    var a = areaObj();
    var count = 0, sub = 0, offCount = 0;
    Object.keys(S.items).forEach(function (id) {
      var q = S.items[id];
      count += q;
      if (isOff(id, k)) offCount += q; else sub += q * byId[id].price;
    });
    var fee = 0, feeText = "", block = "";
    if (S.mode === "delivery") {
      if (!a) { feeText = "Choose an area"; }
      else if (sub >= FREE_OVER) { fee = 0; feeText = "Free over AED " + FREE_OVER; }
      else { fee = sub > 0 ? a.fee : 0; feeText = fmt(a.fee); }
    } else {
      feeText = "Pickup, free";
    }
    var total = sub + fee;
    var shortBy = (S.mode === "delivery" && a && sub > 0 && sub < a.min) ? a.min - sub : 0;
    var win = windowFor(S.day);
    if (count - offCount <= 0) block = "Add a dish from the board first.";
    else if (S.mode === "delivery" && !a) block = "Type your delivery area on the board first.";
    else if (S.mode === "pickup" && !k) block = "Choose a kitchen to pick up from.";
    else if (shortBy) block = "Add " + fmt(shortBy) + " more to reach the " + fmt(a.min) + " minimum for " + a.n + ".";
    else if (win && win.closed) block = KITCHENS[k].name + " has closed for today. Choose tomorrow.";
    return { k: k, a: a, count: count, sub: sub, fee: fee, feeText: feeText, total: total, vat: total * 5 / 105, shortBy: shortBy, offCount: offCount, block: block, win: win };
  }
  function summaryText() {
    var c = calc();
    return c.count + (c.count === 1 ? " item, " : " items, ") + fmt(c.total) + ".";
  }

  function countTo(el, to, f) {
    f = f || fmt;
    var from = typeof el._v === "number" ? el._v : to;
    el._v = to;
    if (!motionOK || !hasGsap || from === to) { el.textContent = f(to); return; }
    var o = { v: from };
    if (el._tw) el._tw.kill();
    el._tw = gsap.to(o, { v: to, duration: 0.45, ease: "power2.out", onUpdate: function () { el.textContent = f(o.v); } });
  }

  function renderSlots(c) {
    var k = c.k;
    var html = "";
    if (!k) {
      html = '<p class="slots-empty">Times appear once you choose ' + (S.mode === "delivery" ? "your area." : "a kitchen.") + "</p>";
      tk.slots.innerHTML = html;
      tk.eta.textContent = "";
      return;
    }
    var w = c.win;
    if (w.closed) {
      tk.slots.innerHTML = '<p class="slots-empty">' + KITCHENS[k].short + " has closed for today. It opens again at " + clock(w.open) + ".</p>";
      tk.eta.textContent = "";
      return;
    }
    if (S.slot !== "soon" && w.slots.indexOf(+S.slot) < 0) S.slot = "soon";
    var verb = S.mode === "delivery" ? "Delivered" : "Ready";
    html += '<button type="button" role="radio" class="slot-soon" data-slot="soon" aria-checked="' + (S.slot === "soon") + '"' + (S.slot === "soon" ? "" : ' tabindex="-1"') + ">" + (S.day === 0 ? "Soonest" : "First thing") + "<small>about " + clock(w.soon) + "</small></button>";
    w.slots.forEach(function (t) {
      var on = String(S.slot) === String(t);
      html += '<button type="button" role="radio" data-slot="' + t + '" aria-checked="' + on + '"' + (on ? "" : ' tabindex="-1"') + ">" + clock(t) + "</button>";
    });
    tk.slots.innerHTML = html;
    var when = S.slot === "soon" ? "about " + clock(w.soon) : "at " + clock(+S.slot);
    var dayWord = S.day === 0 ? "today" : "tomorrow";
    tk.eta.innerHTML = "<strong>" + verb + " " + when + "</strong> " + dayWord + ", from " + KITCHENS[k].name + ".";
  }

  function renderTicket() {
    var c = calc();
    lastCalc = c;
    var k = c.k, a = c.a;

    if (S.mode === "delivery") {
      tk.from.innerHTML = a
        ? "Delivery to <strong>" + a.n + "</strong> from <strong>" + KITCHENS[k].name + "</strong>. Minimum " + fmt(a.min) + "."
        : "Delivery: type your area on the board to see which kitchen cooks it.";
    } else {
      tk.from.innerHTML = k ? "Pickup from <strong>" + KITCHENS[k].name + "</strong>, " + KITCHENS[k].area + ". No minimum." : "Pickup: choose a kitchen on the board.";
    }

    var ids = DISHES.map(function (d) { return d.id; }).filter(function (id) { return S.items[id]; });
    tk.lines.innerHTML = ids.map(function (id) {
      var d = byId[id], q = S.items[id], off = isOff(id, k);
      return '<li class="' + (off ? "is-off" : "") + '" data-line="' + id + '">' +
        '<span class="tk-line-n">' + q + " &times; " + d.name + "<small>" + (off ? "Not made at " + KITCHENS[k].short + ", not counted" : fmt(d.price) + " each") + "</small></span>" +
        '<span class="tk-line-v">' + fmt(q * d.price) + "</span>" +
        '<span class="tk-line-ctl">' + (off ? "" : '<button type="button" data-ldec aria-label="One fewer ' + d.name + '">&minus;</button><button type="button" data-linc aria-label="One more ' + d.name + '">+</button>') +
        '<button type="button" data-lrm aria-label="Remove ' + d.name + '">Remove</button></span></li>';
    }).join("");
    tk.empty.hidden = ids.length > 0;

    countTo(tk.sub, c.sub);
    tk.fee.innerHTML = (S.mode === "delivery" && a && c.sub >= FREE_OVER) ? '<span class="tk-fee-free">Free</span>' : c.feeText;
    if (S.mode === "delivery" && a && c.sub === 0) tk.fee.textContent = fmt(a.fee);
    tk.feeK.textContent = S.mode === "delivery" ? "Delivery fee" : "Pickup";
    countTo(tk.total, c.total);
    countTo(tk.vat, c.vat, fmt2);

    tk.min.hidden = !c.shortBy && !(c.win && c.win.closed && c.count);
    if (!tk.min.hidden) tk.min.textContent = c.block;
    tk.place.setAttribute("aria-disabled", c.block ? "true" : "false");
    tk.cash.textContent = S.mode === "delivery" ? "Cash on delivery" : "Pay at the counter";

    renderSlots(c);

    var lines = ids.filter(function (id) { return !isOff(id, k); }).map(function (id) { return S.items[id] + " x " + byId[id].name; });
    var text = "Hello Fustuq, I would like to order:\n" + (lines.length ? lines.join("\n") : "(nothing yet)") + "\n" +
      (S.mode === "delivery" ? "Delivery to " + (a ? a.n : "my area") : "Pickup from " + (k ? KITCHENS[k].name : "the nearest kitchen")) +
      "\nTotal " + fmt(c.total) + " including VAT";
    tk.wa.setAttribute("href", "https://wa.me/97140000000?text=" + encodeURIComponent(text));

    var countTxt = c.count + (c.count === 1 ? " item" : " items");
    $$("[data-count]").forEach(function (el) { el.textContent = countTxt; });
    $$("[data-total]").forEach(function (el) { el.textContent = fmt(c.total); });
    var ob = $("#obar");
    if (ob) ob.classList.toggle("is-empty", !c.count);
  }

  tk.lines.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var id = b.closest("[data-line]").dataset.line;
    var q = S.items[id] || 0;
    if (b.hasAttribute("data-linc")) setQty(id, q + 1);
    else if (b.hasAttribute("data-ldec")) setQty(id, q - 1);
    else if (b.hasAttribute("data-lrm")) setQty(id, 0);
    var again = $('[data-line="' + id + '"] ' + (b.hasAttribute("data-lrm") ? "" : "[" + Array.prototype.slice.call(b.attributes).filter(function (x) { return x.name.indexOf("data-l") === 0; })[0].name + "]"), tk.lines);
    if (again && again.tagName === "BUTTON") again.focus();
    else $("#ticketTitle").setAttribute("tabindex", "-1"), $("#ticketTitle").focus();
    announce(summaryText());
  });

  tk.slots.addEventListener("click", function (e) {
    var b = e.target.closest("[data-slot]");
    if (!b) return;
    S.slot = b.dataset.slot === "soon" ? "soon" : +b.dataset.slot;
    renderSlots(lastCalc || calc());
    var nb = $('[data-slot="' + b.dataset.slot + '"]', tk.slots);
    if (nb) nb.focus();
  });
  function radioKeys(group, sel, onPick) {
    group.addEventListener("keydown", function (e) {
      if (["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].indexOf(e.key) < 0) return;
      var items = $$(sel, group);
      var i = items.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var n = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : (i + ((e.key === "ArrowRight" || e.key === "ArrowDown") ? 1 : -1) + items.length) % items.length;
      onPick(items[n]);
    });
  }
  radioKeys(tk.slots, "[data-slot]", function (b) { b.click(); });

  var dayBtns = $$("#tkDays button");
  function setDay(d) {
    S.day = d; S.slot = "soon";
    dayBtns.forEach(function (b) { var on = +b.dataset.day === d; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; });
    renderTicket();
  }
  dayBtns.forEach(function (b) { b.addEventListener("click", function () { setDay(+b.dataset.day); b.focus(); }); });
  radioKeys($("#tkDays"), "button", function (b) { b.click(); });

  $$('input[name="pay"]').forEach(function (r) {
    r.checked = r.value === S.pay;
    r.addEventListener("change", function () { if (r.checked) { S.pay = r.value; save(); } });
  });

  /* Live region: one calm message per change */
  function announce(text) {
    clearTimeout(tk.live._t);
    tk.live._t = setTimeout(function () { tk.live.textContent = text; }, 300);
  }
  function pulseCount() {
    if (!motionOK || !hasGsap) return;
    gsap.fromTo(["#hdrChip", "#obarBtn .obar-info"], { scale: 1 }, { scale: 1.06, duration: 0.16, yoyo: true, repeat: 1, ease: "power2.out" });
  }

  var dlg = $("#orderDlg");
  tk.place.addEventListener("click", function () {
    var c = calc();
    if (c.block) {
      tk.min.hidden = false;
      tk.min.textContent = c.block;
      announce(c.block);
      if (/area/.test(c.block)) { closeTicket(false); scrollToEl($("#service")); setTimeout(function () { $("#areaIn").focus({ preventScroll: true }); }, 500); }
      return;
    }
    var w = c.win;
    var when = S.slot === "soon" ? "about " + clock(w.soon) : "at " + clock(+S.slot);
    var payWord = { card: "card", apple: "Apple Pay", cash: S.mode === "delivery" ? "cash on delivery" : "paying at the counter" }[S.pay];
    $("#dlgId").textContent = "FQ-" + (1000 + Math.floor(Math.random() * 9000));
    $("#dlgSummary").textContent = c.count + (c.count === 1 ? " item, " : " items, ") + fmt(c.total) + " including VAT of " + fmt2(c.vat) + ". " +
      (S.mode === "delivery" ? "Delivery to " + c.a.n : "Pickup") + " from " + KITCHENS[c.k].name + ", " + when + (S.day ? " tomorrow" : " today") + ", by " + payWord + ".";
    if (typeof dlg.showModal === "function") {
      dlg.showModal();
      if (lenis) lenis.stop();
      $("#dlgClose").focus();
    } else {
      window.alert($("#dlgSummary").textContent + " Nothing was charged.");
    }
  });
  $("#dlgClose").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("close", function () { if (lenis && !sheetOpen()) lenis.start(); tk.place.focus(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  var areaIn = $("#areaIn");
  var status = $("#svcStatus");
  $("#areaList").innerHTML = AREAS.map(function (a) { return '<option value="' + a.n.replace(/"/g, "&quot;") + '">' + KITCHENS[a.k].short + " kitchen</option>"; }).join("");

  function renderService(fromUser) {
    $("#svcDelivery").hidden = S.mode !== "delivery";
    $("#svcQuick").hidden = S.mode !== "delivery";
    $("#svcPickup").hidden = S.mode !== "pickup";
    status.classList.remove("is-warn");
    if (S.mode === "delivery") {
      var a = areaObj();
      if (a) {
        status.innerHTML = "<strong>" + a.n + "</strong> is served by <strong>" + KITCHENS[a.k].name + "</strong>. Fee " + fmt(a.fee) + ", free over AED " + FREE_OVER + ". Minimum " + fmt(a.min) + ". About " + (20 + a.t) + " minutes." + offNote(a.k);
      } else if (fromUser && norm(areaIn.value)) {
        status.classList.add("is-warn");
        status.textContent = "We do not deliver to " + areaIn.value.trim() + " yet. Try a nearby area from the list, or switch to pickup.";
      } else {
        status.textContent = "Type your area and the board shows what your nearest kitchen makes, with its fee and minimum.";
      }
    } else {
      var k = S.kitchen;
      status.innerHTML = k
        ? "Pickup from <strong>" + KITCHENS[k].name + "</strong>. Ready in about 20 minutes, free, and no minimum." + offNote(k)
        : "Choose the kitchen you will collect from. Pickup is free and ready in about 20 minutes.";
    }
    $$('input[name="kitchen"]').forEach(function (r) { r.checked = r.value === S.kitchen; });
  }
  function offNote(k) {
    var names = DISHES.filter(function (d) { return isOff(d.id, k); }).map(function (d) { return d.name; });
    return names.length ? " Greyed out on the board, not made here: " + names.join(" and ") + "." : " Every dish on the board is made here.";
  }
  function refreshAll(fromUser) {
    renderService(fromUser);
    renderAvailability();
    renderTicket();
    save();
  }
  function setArea(val, fuzzy) {
    var a = findArea(val, !fuzzy);
    S.area = a ? a.n : "";
    if (a && fuzzy) areaIn.value = a.n;
    S.slot = "soon";
    refreshAll(true);
  }
  areaIn.value = S.area;
  areaIn.addEventListener("input", function () {
    var a = findArea(areaIn.value, true);
    if (a && a.n !== S.area) setArea(areaIn.value, false);
    else if (!a && S.area && norm(areaIn.value) !== norm(S.area)) { S.area = ""; refreshAll(false); }
  });
  areaIn.addEventListener("change", function () { setArea(areaIn.value, true); });
  areaIn.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); setArea(areaIn.value, true); } });
  $$("#svcQuick button").forEach(function (b) {
    b.addEventListener("click", function () { areaIn.value = b.dataset.area; setArea(b.dataset.area, true); });
  });
  $$('input[name="mode"]').forEach(function (r) {
    r.checked = r.value === S.mode;
    r.addEventListener("change", function () {
      if (!r.checked) return;
      S.mode = r.value; S.slot = "soon";
      if (S.mode === "pickup" && !S.kitchen) { var a = areaObj(); if (a) S.kitchen = a.k; }
      refreshAll(false);
    });
  });
  $$('input[name="kitchen"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) { S.kitchen = r.value; S.slot = "soon"; refreshAll(true); } });
  });

  var tabs = $$("#cats [role=tab]");
  function filterTo(cat) {
    var tiles = $$(".dish");
    var state = (motionOK && window.Flip) ? Flip.getState(tiles) : null;
    tiles.forEach(function (t) {
      var c = t.dataset.cat;
      t.hidden = !(cat === "all" || c === cat);
    });
    if (state) {
      Flip.from(state, {
        duration: 0.55, ease: "power3.inOut", absolute: true,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.45, delay: 0.1 }); },
        onLeave: function (els) { return gsap.to(els, { opacity: 0, scale: 0.94, duration: 0.3 }); },
        onComplete: function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); }
      });
    }
  }
  function selectTab(t, focus) {
    tabs.forEach(function (x) { var on = x === t; x.setAttribute("aria-selected", on); x.tabIndex = on ? 0 : -1; });
    if (focus) t.focus();
    filterTo(t.dataset.cat);
  }
  tabs.forEach(function (t) { t.addEventListener("click", function () { selectTab(t, false); }); });
  $("#cats").addEventListener("keydown", function (e) {
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var n = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : -1;
    if (n < 0) return;
    e.preventDefault();
    selectTab(tabs[n], true);
  });

  var ticket = $("#ticket");
  var obarBtn = $("#obarBtn");
  var scrim = $("#scrim");
  function sheetOpen() { return ticket.classList.contains("is-open"); }
  function syncSheetMode() {
    if (mqDesk.matches) {
      ticket.classList.remove("is-open");
      ticket.removeAttribute("aria-hidden");
      ticket.inert = false;
      ticket.removeAttribute("role"); ticket.removeAttribute("aria-modal");
      scrim.hidden = true;
      obarBtn.setAttribute("aria-expanded", "false");
    } else if (!sheetOpen()) {
      ticket.setAttribute("aria-hidden", "true");
      ticket.inert = true;
    }
  }
  function openTicket() {
    if (mqDesk.matches) { scrollToEl($("#menu")); return; }
    ticket.classList.add("is-open");
    ticket.removeAttribute("aria-hidden");
    ticket.inert = false;
    ticket.setAttribute("role", "dialog"); ticket.setAttribute("aria-modal", "true");
    scrim.hidden = false;
    obarBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    $("#tkClose").focus({ preventScroll: true });
  }
  function closeTicket(returnFocus) {
    if (!sheetOpen()) return;
    ticket.classList.remove("is-open");
    ticket.setAttribute("aria-hidden", "true");
    ticket.inert = true;
    ticket.removeAttribute("role"); ticket.removeAttribute("aria-modal");
    scrim.hidden = true;
    obarBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (returnFocus !== false) {
      var back = $("#obar").classList.contains("is-empty") ? $("#menu") : obarBtn;
      if (back === obarBtn || !back) { obarBtn.focus(); } else { if (!back.hasAttribute("tabindex")) back.setAttribute("tabindex", "-1"); back.focus({ preventScroll: true }); }
    }
  }
  obarBtn.addEventListener("click", openTicket);
  $("#tkClose").addEventListener("click", function () { closeTicket(); });
  scrim.addEventListener("click", function () { closeTicket(); });
  ticket.addEventListener("keydown", function (e) {
    if (!sheetOpen()) return;
    if (e.key === "Escape") { e.preventDefault(); closeTicket(); return; }
    if (e.key !== "Tab") return;
    var f = $$("button:not([disabled]), a[href], input:not([disabled]), [tabindex='0']", ticket).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  if (mqDesk.addEventListener) mqDesk.addEventListener("change", syncSheetMode);
  syncSheetMode();
  $("#hdrChip").addEventListener("click", function (e) { e.preventDefault(); openTicket(); });

  var menuBtn = $("#menuBtn");
  var menuSheet = $("#menuSheet");
  function openMenu() {
    menuSheet.hidden = false;
    menuBtn.setAttribute("aria-expanded", "true");
    $(".menu-btn-label", menuBtn).textContent = "Close";
    document.body.style.overflow = "hidden";
    if (lenis) lenis.stop();
    var first = $("a", menuSheet);
    if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    if (menuSheet.hidden) return;
    menuSheet.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    $(".menu-btn-label", menuBtn).textContent = "Menu";
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    if (returnFocus !== false) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { if (menuSheet.hidden) openMenu(); else closeMenu(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menuSheet.hidden) { e.preventDefault(); closeMenu(); }
  });
  menuSheet.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var f = [menuBtn].concat($$("a[href]", menuSheet));
    var i = f.indexOf(document.activeElement);
    if (e.shiftKey && i === 0) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); menuBtn.focus(); }
  });
  menuBtn.addEventListener("keydown", function (e) {
    if (e.key === "Tab" && !e.shiftKey && !menuSheet.hidden) { e.preventDefault(); var a = $("a", menuSheet); if (a) a.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth >= 1180) closeMenu(false); });

  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.id === "hdrChip") return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var t = document.getElementById(id.slice(1));
    if (!t) return;
    e.preventDefault();
    var fromMenu = !!a.closest("#menuSheet");
    closeMenu(false);
    closeTicket(false);
    if (id === "#page") { if (lenis) lenis.scrollTo(0); else window.scrollTo(0, 0); return; }
    setTimeout(function () { scrollToEl(t); }, fromMenu ? 30 : 0);
    if (id === "#main") { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
  });

  var pins = $$(".pin");
  var branchBtns = $$("[data-show]");
  var pinned = "";
  function lightPin(k) {
    pins.forEach(function (p) { p.classList.toggle("is-on", p.dataset.pin === k); });
    $$(".branch").forEach(function (b) { b.classList.toggle("is-on", b.dataset.branch === k); });
  }
  branchBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      pinned = pinned === b.dataset.show ? "" : b.dataset.show;
      branchBtns.forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.show === pinned); });
      lightPin(pinned);
      if (pinned && !window.matchMedia("(min-width: 1024px)").matches) scrollToEl($(".map-card"));
    });
  });
  $$(".branch").forEach(function (art) {
    var k = art.dataset.branch;
    art.addEventListener("mouseenter", function () { lightPin(k); });
    art.addEventListener("mouseleave", function () { lightPin(pinned); });
    art.addEventListener("focusin", function () { lightPin(k); });
    art.addEventListener("focusout", function () { lightPin(pinned); });
  });

  var bBranch = $("#bBranch"), bDate = $("#bDate"), bTime = $("#bTime"), bGuests = $("#bGuests");
  var today = dubaiNow();
  bDate.min = today.ymd;
  bDate.max = addDays(today.ymd, 60);
  bDate.value = today.ymd;
  function bookSlots() {
    var now = dubaiNow();
    var ymd = bDate.value || now.ymd;
    var p = ymd.split("-");
    var dow = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])).getUTCDay();
    var h = hoursFor(bBranch.value, dow);
    var from = h[0];
    if (ymd === now.ymd) from = Math.max(from, Math.ceil((now.min + 30) / 30) * 30);
    var prev = bTime.value;
    var opts = [];
    for (var t = from; t <= h[1] - 60; t += 30) opts.push('<option value="' + t + '">' + clock(t) + "</option>");
    bTime.innerHTML = opts.length ? opts.join("") : '<option value="">No tables left today: try another date</option>';
    if (prev && $$("option", bTime).some(function (o) { return o.value === prev; })) bTime.value = prev;
    else {
      var pref = $$("option", bTime).filter(function (o) { return +o.value >= 1170; })[0];
      if (pref) bTime.value = pref.value;
    }
  }
  bBranch.addEventListener("change", bookSlots);
  bDate.addEventListener("change", bookSlots);
  bookSlots();
  $$(".stepper button").forEach(function (b) {
    b.addEventListener("click", function () {
      var v = Math.max(1, Math.min(10, (+bGuests.value || 2) + (+b.dataset.step)));
      bGuests.value = v; bGuests.textContent = v;
      $$(".stepper button").forEach(function (x) { x.disabled = (+x.dataset.step < 0 && v <= 1) || (+x.dataset.step > 0 && v >= 10); });
    });
  });

  var cGuests = $("#cGuests"), cPack = $("#cPack"), cEst = $("#cEst"), cDate = $("#cDate");
  cDate.min = addDays(today.ymd, 2);
  cDate.value = addDays(today.ymd, 7);
  function estimate() {
    var g = Math.round(+cGuests.value || 0);
    if (g < 10) { cEst.textContent = "Catering starts at 10 guests. For fewer, order from the board."; return; }
    if (g > 200) { cEst.textContent = "Above 200 guests, we plan it with you by phone."; return; }
    cEst.textContent = "Estimate: " + g + " guests at " + fmt(+cPack.value) + " is " + fmt(g * +cPack.value) + ", VAT included." + (g > 50 ? " Order 5 days ahead." : " Order 48 hours ahead.");
  }
  cGuests.addEventListener("input", estimate);
  cPack.addEventListener("change", estimate);
  estimate();

  renderService(false);
  renderAvailability();
  renderTicket();

  function initMotion() {
    if (!hasGsap) return;
    var plugins = [window.ScrollTrigger, window.SplitText, window.Flip].filter(Boolean);
    gsap.registerPlugin.apply(gsap, plugins);
    var mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", function () {
      window.__fqMotion = true;
      motionOK = true;
      var tick = null;
      if (window.Lenis) {
        lenis = new Lenis();
        window.lenis = lenis;
        if (window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
        tick = function (t) { lenis.raf(t * 1000); };
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);
      }

      gsap.fromTo(".hero-img", { scale: 1.07 }, { scale: 1, duration: 1.9, ease: "power2.out" });
      gsap.to("[data-hero]", { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.45 });

      var splits = [];
      var fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      fontsReady.then(function () {
        var h1 = $(".hero-title");
        gsap.set(h1, { opacity: 1 });
        if (window.SplitText) {
          splits.push(SplitText.create(h1, {
            type: "lines,words", mask: "lines", autoSplit: true,
            onSplit: function (self) { return gsap.from(self.lines, { yPercent: 110, duration: 1.05, ease: "power4.out", stagger: 0.1, delay: 0.05 }); }
          }));
          $$(".split").forEach(function (el) {
            el.classList.add("is-split");
            splits.push(SplitText.create(el, {
              type: "lines,words", mask: "lines", autoSplit: true,
              onSplit: function (self) {
                return gsap.from(self.lines, { yPercent: 110, duration: 0.95, ease: "power4.out", stagger: 0.08, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
              }
            }));
          });
        } else {
          $$(".split").forEach(function (el) { el.classList.add("is-split"); });
        }
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      });

      if (window.ScrollTrigger) {
        ScrollTrigger.batch(".rv", {
          start: "top 94%", once: true,
          onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, overwrite: true }); }
        });
        $$(".curtain").forEach(function (c) {
          var img = c.parentElement.querySelector("img");
          var tl = gsap.timeline({ scrollTrigger: { trigger: c.parentElement, start: "top 86%", once: true } });
          tl.to(c, { yPercent: -101, duration: 1.15, ease: "power4.inOut" });
          if (img && !img.classList.contains("parallax")) tl.from(img, { scale: 1.16, duration: 1.5, ease: "power3.out" }, 0);
        });
        gsap.fromTo(".parallax", { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".ramadan", start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(".cta-side", { opacity: 0, y: 30, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".cta", start: "top 85%", once: true } });
      }
      return function () {
        if (tick) gsap.ticker.remove(tick);
        if (lenis) { lenis.destroy(); lenis = null; window.lenis = undefined; }
        splits.forEach(function (s) { if (s && s.revert) s.revert(); });
        motionOK = false;
        root.classList.remove("motion");
      };
    });
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", function () {
      if (!window.ScrollTrigger) return;
      gsap.from(".ticket-paper", { y: 60, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ".board-grid", start: "top 85%", once: true } });
    });
  }
  initMotion();
})();
