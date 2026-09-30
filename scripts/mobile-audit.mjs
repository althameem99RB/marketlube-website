#!/usr/bin/env node
/**
 * Mobile QA audit (M6 gate for docs/MOBILE-DESIGN-PLAN.md). Read-only against a
 * running server. A port of the r2 `mobile-audit.js`, plus the §9 probes, the
 * CPU-4× touch-scroll jank pass and the §8 SEO-parity counter.
 *
 *   node scripts/mobile-audit.mjs audit  [opts] <route…|@file>   per-route JSONL (layout, taps, text, rails, media, KB, LCP/CLS)
 *   node scripts/mobile-audit.mjs report <audit-W.jsonl…>         plan §3.3 budgets → PASS/FAIL (exit 1 on FAIL)
 *   node scripts/mobile-audit.mjs parity [opts] <route…|@file>    server-HTML words / links / H1 / H2 / <details> / footer links
 *   node scripts/mobile-audit.mjs probe  [opts]                   WhatsApp button, menu sheet, 390×664 hero CTAs
 *   node scripts/mobile-audit.mjs jank   [opts] [route=/]         CPU 4× touch scroll: frames + long tasks per section
 *
 * Options: --base http://localhost:3111  --out <dir> (default .mobile-audit)
 *          --w 390 --h 844 --dpr 3  --shots (viewport slices)  --reduced (prefers-reduced-motion)
 *          --baseline <dir of saved server HTML; "/" → home.html, "/a/b" → a_b.html>  --wait load|domcontentloaded
 *
 * Playwright is not a project dependency: it is resolved from the project
 * (`npm i -D playwright`) or from PLAYWRIGHT_DIR (a folder containing
 * node_modules/playwright). Uses the installed Chrome (PW_CHANNEL=chrome).
 * Budgets are only meaningful at 390×844 ("one screen" = 844 px, plan §1).
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

// ── CLI ────────────────────────────────────────────────────────────────────
const argv = process.argv.slice(2);
const cmd = argv.shift();
const opts = { base: "http://localhost:3111", out: ".mobile-audit", w: 390, h: 844, dpr: 3, wait: "load" };
const rest = [];
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === "--shots" || a === "--reduced") opts[a.slice(2)] = true;
  else if (a.startsWith("--")) opts[a.slice(2)] = argv[++i];
  else if (a.startsWith("@")) rest.push(...fs.readFileSync(a.slice(1), "utf8").split(/\s+/).filter(Boolean));
  else rest.push(a);
}
["w", "h", "dpr"].forEach((k) => (opts[k] = +opts[k]));
const UA =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Mobile Safari/537.36";
const slugOf = (p) => (p === "/" ? "home" : p.replace(/^\//, "").replace(/\W+/g, "_")).slice(0, 80);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function loadPlaywright() {
  const bases = [process.cwd(), process.env.PLAYWRIGHT_DIR].filter(Boolean);
  for (const b of bases) {
    try {
      return createRequire(path.join(path.resolve(b), "noop.js"))("playwright");
    } catch {}
  }
  throw new Error("playwright not found: `npm i -D playwright`, or set PLAYWRIGHT_DIR=<dir with node_modules/playwright>");
}
const launch = (pw) => pw.chromium.launch({ channel: process.env.PW_CHANNEL ?? "chrome" });
const phone = (b, w = opts.w, h = opts.h, extra = {}) =>
  b.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: opts.dpr,
    isMobile: true,
    hasTouch: true,
    userAgent: UA,
    reducedMotion: opts.reduced ? "reduce" : "no-preference",
    ...extra,
  });
async function goto(p, route, wait = opts.wait) {
  for (let t = 0; ; t++) {
    try {
      return await p.goto(opts.base + route, { waitUntil: wait, timeout: 180000 });
    } catch (e) {
      if (t >= 6 || !/CONNECTION_REFUSED|ERR_EMPTY|CONNECTION_RESET|Timeout/.test(e.message)) throw e;
      await sleep(8000);
    }
  }
}

// ── Budgets (plan §3.3, at 390×844) ────────────────────────────────────────
const PAGE_BUDGET = [
  [/^\/$/, 14.5],
  [/^\/services$/, 9],
  [/^\/services\/[^/]+$/, 10.5],
  [/^\/industries$/, 7],
  [/^\/digital-marketing-agency-[^/]+$/, 11.5],
  [/^\/work$/, 11.5],
  [/^\/work\/[^/]+$/, 10.5],
  [/^\/case-studies\/[^/]+$/, 11],
  [/^\/about$/, 11],
  [/^\/blog$/, 7.5],
  [/^\/contact$/, 7.5],
];
// Sections allowed past 1.3 screens: [route, section-name, max]. Everything else ≤ 1.3.
const SECTION_ALLOW = [
  [/^\/$/, /service|grow|brand|build/i, 1.6],
  [/^\/work$/, /project|client|work|archive|concept/i, 2.0],
  [/^\/blog$/, /latest|post|article/i, 2.0],
  [/^\/industries$/, /industr|sector|grid/i, 2.0],
  [/^\/work\/[^/]+$/, /gallery/i, 2.0],
  [/^\/contact$/, /form|brief|project|contact|tell/i, 2.0],
  [/^\/blog\/[^/]+$/, /./, Infinity], // article body is exempt (TOC/table rules still apply)
];
const SECTION_MAX = 1.3,
  FOOTER_MAX = 1.4;
const budgetFor = (route) => (PAGE_BUDGET.find(([re]) => re.test(route)) || [])[1] ?? null;
const sectionMax = (route, name) => (SECTION_ALLOW.find(([re, sre]) => re.test(route) && sre.test(name)) || [])[2] ?? SECTION_MAX;

// ── In-page analysis (runs in the browser) ─────────────────────────────────
function analyze() {
  const vw = document.documentElement.clientWidth,
    vh = window.innerHeight,
    sy = window.scrollY;
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const hid = (el) => el.closest('[aria-hidden="true"],[inert],.sr-only');
  const clean = (s) => (s || "").trim().replace(/\s+/g, " ");
  const label = (el) =>
    clean(el.getAttribute("aria-label") || el.textContent || el.getAttribute("title") || el.getAttribute("placeholder") || el.getAttribute("name") || el.tagName).slice(0, 48);
  const secName = (s) => {
    if (!s) return "";
    const h = s.querySelector("h1,h2");
    return clean(s.getAttribute("aria-label") || (h && h.textContent) || s.id || String(s.className).slice(0, 40) || s.tagName).slice(0, 56);
  };
  const sectionOf = (el) => secName(el.closest("section, footer, header, aside, nav, article"));
  const effOpacity = (el) => {
    let o = 1;
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) o *= parseFloat(getComputedStyle(e).opacity);
    return o;
  };
  // The part of `el` left after every clipping ancestor below <body>; null when
  // it sits in a horizontal scroller (a rail) or is clipped away entirely.
  const visibleRect = (el) => {
    let { left, right, top, bottom } = el.getBoundingClientRect();
    for (let a = el.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      const acs = getComputedStyle(a);
      if (/(auto|scroll)/.test(acs.overflowX)) return null;
      if (acs.position === "fixed") return null;
      if (/(hidden|clip)/.test(acs.overflowX + acs.overflowY)) {
        const c = a.getBoundingClientRect();
        left = Math.max(left, c.left);
        right = Math.min(right, c.right);
        top = Math.max(top, c.top);
        bottom = Math.min(bottom, c.bottom);
        if (right - left < 1 || bottom - top < 1) return null;
      }
    }
    return { left, right, top, bottom };
  };
  const out = { vw, vh, docH: document.documentElement.scrollHeight, sw: document.documentElement.scrollWidth };
  // Horizontal overflow hidden by body{overflow-x:clip}: any painted box past the edge
  out.overflowEls = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || (r.right <= vw + 1 && r.left >= -1)) continue;
    if (!vis(el) || getComputedStyle(el).position === "fixed") continue;
    const vr = visibleRect(el);
    if (!vr || (vr.right <= vw + 1 && vr.left >= -1)) continue;
    // report only the outermost offender
    if (out.overflowEls.some((o) => o.el.contains(el))) continue;
    out.overflowEls.push({ el, tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 70), l: Math.round(vr.left), r: Math.round(vr.right), sec: sectionOf(el), hidden: !!hid(el) });
    if (out.overflowEls.length > 12) break;
  }
  out.overflowEls = out.overflowEls.map(({ el, ...o }) => o);
  out.mq = { hover: matchMedia("(hover: hover)").matches, coarse: matchMedia("(pointer: coarse)").matches };
  // Sections: outermost <section>s in main + other tall direct children
  const main = document.querySelector("main");
  const outer = main ? [...main.querySelectorAll("section")].filter((s) => !s.parentElement.closest("section")) : [];
  const extras = main ? [...main.children].filter((c) => c.tagName !== "SECTION" && !c.querySelector("section") && c.getBoundingClientRect().height > 40) : [];
  out.sections = [...outer, ...extras]
    .map((s) => {
      const r = s.getBoundingClientRect();
      return { name: secName(s), top: Math.round(r.top + sy), h: Math.round(r.height), screens: +(r.height / vh).toFixed(2) };
    })
    .filter((s) => s.h > 0)
    .sort((a, b) => a.top - b.top);
  const ft = document.querySelector("footer");
  if (ft) out.footerScreens = +(ft.getBoundingClientRect().height / vh).toFixed(2);
  const h1 = document.querySelector("h1");
  out.h1count = document.querySelectorAll("h1").length;
  if (h1) {
    const r = h1.getBoundingClientRect();
    out.h1 = { text: clean(h1.textContent).slice(0, 110), fs: getComputedStyle(h1).fontSize, top: Math.round(r.top + sy), bottom: Math.round(r.bottom + sy) };
  }
  out.heroScreens = out.sections[0] ? out.sections[0].screens : null;
  // Tap targets
  const ISEL =
    "a[href], button, input:not([type=hidden]):not([type=radio]):not([type=checkbox]), select, textarea, summary, [role=button], [role=tab], label:has(input[type=radio]), label:has(input[type=checkbox])";
  const small = new Map();
  let total = 0,
    inline = 0;
  document.querySelectorAll(ISEL).forEach((el) => {
    if (!vis(el) || hid(el)) return;
    total++;
    const r = el.getBoundingClientRect(),
      cs = getComputedStyle(el);
    // WCAG 2.5.8 inline exception: a link inside running text
    if (el.tagName === "A" && cs.display === "inline" && el.parentElement && clean(el.parentElement.textContent).length > clean(el.textContent).length + 12) {
      inline++;
      return;
    }
    if (r.width < 43.5 || r.height < 43.5) {
      const af = getComputedStyle(el, "::after"),
        bf = getComputedStyle(el, "::before");
      const pseudo = (af.content !== "none" && af.position === "absolute") || (bf.content !== "none" && bf.position === "absolute");
      const k = label(el) + "|" + Math.round(r.width) + "x" + Math.round(r.height) + "|" + sectionOf(el);
      const e = small.get(k) || { label: label(el), w: Math.round(r.width), h: Math.round(r.height), sec: sectionOf(el), n: 0, pseudo, top: Math.round(r.top + sy), href: el.getAttribute("href") || "" };
      e.n++;
      small.set(k, e);
    }
  });
  out.tap = { total, inline, small: [...small.values()].sort((a, b) => a.top - b.top) };
  // Text: small, clipped, offscreen, invisible
  const leaves = [...document.querySelectorAll("body *")].filter((el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1));
  const smallText = new Map(),
    clipped = [],
    offscreen = [],
    invisible = [];
  for (const el of leaves) {
    if (!vis(el) || hid(el) || ["SCRIPT", "STYLE", "NOSCRIPT", "TITLE"].includes(el.tagName)) continue;
    const cs = getComputedStyle(el),
      r = el.getBoundingClientRect(),
      fs = parseFloat(cs.fontSize);
    if (fs < 12) {
      const k = fs + "|" + sectionOf(el);
      const e = smallText.get(k) || { fs, sec: sectionOf(el), sample: clean(el.textContent).slice(0, 30), n: 0 };
      e.n++;
      smallText.set(k, e);
    }
    if (cs.textOverflow === "ellipsis" || (cs.webkitLineClamp && cs.webkitLineClamp !== "none" && el.scrollHeight > el.clientHeight + 1))
      clipped.push({ why: "clamp/ellipsis", text: clean(el.textContent).slice(0, 50), sec: sectionOf(el) });
    let scroller = false,
      clipBox = null;
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const acs = getComputedStyle(a);
      if (/(auto|scroll)/.test(acs.overflowX + acs.overflowY)) {
        scroller = true;
        break;
      }
      if (/(hidden|clip)/.test(acs.overflowX + acs.overflowY) && a !== el) {
        clipBox = a.getBoundingClientRect();
        break;
      }
    }
    if (
      !scroller &&
      clipBox &&
      (r.right > clipBox.right + 3 || r.left < clipBox.left - 3 || r.bottom > clipBox.bottom + 4 || r.top < clipBox.top - 4) &&
      effOpacity(el) > 0.05 &&
      !(r.bottom < clipBox.top || r.top > clipBox.bottom || r.right < clipBox.left || r.left > clipBox.right)
    )
      clipped.push({
        why: "cut by overflow box",
        text: clean(el.textContent).slice(0, 50),
        sec: sectionOf(el),
        over: [Math.round(r.left - clipBox.left), Math.round(clipBox.right - r.right), Math.round(r.top - clipBox.top), Math.round(clipBox.bottom - r.bottom)],
      });
    // Off-screen = still painted (not inside any scroller, not fully clipped by
    // an overflow box below <body>) yet past the viewport edge. <body> has
    // overflow-x: clip, so such text is silently cut at the screen edge.
    if (r.right > vw + 2 || r.left < -2) {
      const vr = visibleRect(el);
      if (vr && (vr.right > vw + 2 || vr.left < -2)) offscreen.push({ text: clean(el.textContent).slice(0, 50), l: Math.round(r.left), r: Math.round(r.right), sec: sectionOf(el) });
    }
    if (effOpacity(el) < 0.05) invisible.push({ text: clean(el.textContent).slice(0, 40), sec: sectionOf(el) });
  }
  out.text = { smallText: [...smallText.values()], clipped: clipped.slice(0, 20), offscreen: offscreen.slice(0, 20), invisible: invisible.slice(0, 20), invisibleN: invisible.length };
  // Rails (horizontal scrollers)
  out.rails = [...document.querySelectorAll("body *")]
    .filter((el) => {
      const cs = getComputedStyle(el);
      return /(auto|scroll)/.test(cs.overflowX) && el.scrollWidth > el.clientWidth + 4 && vis(el) && !el.closest("[role=dialog]");
    })
    .map((el) => {
      const cs = getComputedStyle(el);
      let items = [...el.children].filter(vis);
      if (items.length === 1 && items[0].children.length > 1) items = [...items[0].children].filter(vis);
      const r = el.getBoundingClientRect(),
        a = items[0] && items[0].getBoundingClientRect(),
        b = items[1] && items[1].getBoundingClientRect();
      return {
        sec: sectionOf(el),
        top: Math.round(r.top + sy),
        items: items.length,
        itemW: a ? Math.round(a.width) : null,
        peek: b ? Math.round(Math.max(0, Math.min(vw, r.right) - b.left)) : null,
        snap: cs.scrollSnapType,
        osb: cs.overscrollBehaviorX,
      };
    });
  out.pins = document.querySelectorAll(".pin-spacer").length;
  out.fixed = [...document.querySelectorAll("body *")]
    .filter((el) => getComputedStyle(el).position === "fixed" && vis(el))
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { what: label(el).slice(0, 30), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
    })
    .slice(0, 10);
  out.forms = [...document.querySelectorAll("input:not([type=hidden]), select, textarea")]
    .filter(vis)
    .map((el) => ({ name: el.name || el.id || el.type, type: el.type, fs: parseFloat(getComputedStyle(el).fontSize), h: Math.round(el.getBoundingClientRect().height), enterkeyhint: el.getAttribute("enterkeyhint") }));
  const imgs = [...document.querySelectorAll("img")].filter((i) => vis(i) && !hid(i));
  const dpr = window.devicePixelRatio;
  out.imgs = { n: imgs.length, lazy: imgs.filter((i) => i.loading === "lazy").length, notLoaded: imgs.filter((i) => !i.complete || !i.naturalWidth).length, blurry: [] };
  for (const i of imgs) {
    const r = i.getBoundingClientRect();
    if (i.naturalWidth && r.width >= 40 && i.naturalWidth < r.width * dpr * 0.55)
      out.imgs.blurry.push({ alt: clean(i.alt).slice(0, 40), rendered: Math.round(r.width), natural: i.naturalWidth, sec: sectionOf(i) });
  }
  out.imgs.blurry = out.imgs.blurry.slice(0, 12);
  out.videos = [...document.querySelectorAll("video")].map((v) => ({
    src: (v.currentSrc || v.src || (v.querySelector("source") || {}).src || "").split("/").slice(-1)[0].slice(0, 40),
    poster: !!v.poster,
    preload: v.preload,
    inline: v.playsInline,
    muted: v.muted,
    shown: vis(v),
    sec: sectionOf(v),
  }));
  out.details = { n: document.querySelectorAll("main details").length, open: document.querySelectorAll("main details[open]").length };
  return out;
}

function stepProbe() {
  const vh = window.innerHeight;
  const vids = [...document.querySelectorAll("video")];
  const playing = vids.filter((v) => !v.paused && !v.ended && v.readyState > 2);
  const inView = (v) => {
    const r = v.getBoundingClientRect();
    return r.bottom > 0 && r.top < vh && r.width > 0;
  };
  const header = document.querySelector("[data-site-header]") || document.querySelector("header");
  const hr = header ? header.getBoundingClientRect() : null;
  return { y: Math.round(scrollY), playing: playing.length, playingOff: playing.filter((v) => !inView(v)).length, headerTop: hr ? Math.round(hr.top) : null };
}

// ── audit ──────────────────────────────────────────────────────────────────
async function audit(routes) {
  const pw = loadPlaywright();
  fs.mkdirSync(path.join(opts.out, "slices"), { recursive: true });
  const file = path.join(opts.out, `audit-${opts.w}${opts.reduced ? "-reduced" : ""}.jsonl`);
  const b = await launch(pw);
  for (const route of routes) {
    const ctx = await phone(b);
    await ctx.addInitScript(() => {
      window.__lcp = null;
      window.__cls = 0;
      try {
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) window.__lcp = { t: Math.round(e.startTime), el: e.element ? e.element.tagName : "", size: e.size };
        }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
        }).observe({ type: "layout-shift", buffered: true });
      } catch {}
    });
    const p = await ctx.newPage();
    const cdp = await ctx.newCDPSession(p);
    await cdp.send("Network.enable");
    const reqs = new Map();
    cdp.on("Network.responseReceived", (e) => {
      const r = reqs.get(e.requestId) || { bytes: 0 };
      r.type = e.type;
      reqs.set(e.requestId, r);
    });
    cdp.on("Network.dataReceived", (e) => {
      const r = reqs.get(e.requestId) || { bytes: 0 };
      r.bytes += e.encodedDataLength || 0;
      reqs.set(e.requestId, r);
    });
    cdp.on("Network.loadingFinished", (e) => {
      const r = reqs.get(e.requestId);
      if (r) r.fin = e.encodedDataLength;
    });
    const kb = () => {
      const o = {};
      for (const r of reqs.values()) if (r.type) o[r.type] = (o[r.type] || 0) + Math.max(r.bytes || 0, r.fin || 0);
      for (const k in o) o[k] = Math.round(o[k] / 1024);
      return o;
    };
    const errs = [];
    p.on("pageerror", (e) => errs.push("pageerror: " + e.message.slice(0, 160)));
    p.on("console", (m) => {
      if (m.type() === "error" && !/Download the React DevTools|\[HMR\]|\[Fast Refresh\]/.test(m.text())) errs.push("console: " + m.text().slice(0, 160));
    });
    const rec = { path: route, width: opts.w, height: opts.h, reduced: !!opts.reduced };
    try {
      const res = await goto(p, route);
      rec.status = res && res.status();
      await p.waitForTimeout(2500);
      rec.lcp = await p.evaluate(() => window.__lcp);
      rec.clsLoad = await p.evaluate(() => +window.__cls.toFixed(3));
      rec.kbInitial = kb();
      if (opts.reduced) {
        // Reduced motion must show final states without any scrolling.
        rec.reducedInvisible = await p.evaluate(analyze).then((a) => a.text);
      }
      const docH = await p.evaluate(() => document.documentElement.scrollHeight);
      const probes = [];
      for (let y = 0; y < docH; y += Math.floor(opts.h * 0.5)) {
        await p.evaluate((yy) => window.scrollTo(0, yy), y);
        await p.waitForTimeout(opts.shots ? 260 : 140);
        probes.push(await p.evaluate(stepProbe));
      }
      rec.maxPlaying = Math.max(0, ...probes.map((x) => x.playing));
      rec.maxPlayingOff = Math.max(0, ...probes.map((x) => x.playingOff));
      rec.headerHides = probes.some((x) => x.headerTop !== null && x.headerTop < -10);
      await p.waitForTimeout(500);
      rec.kbScrolled = kb();
      rec.clsAll = await p.evaluate(() => +window.__cls.toFixed(3));
      await p.evaluate(() => window.scrollTo(0, 0));
      await p.waitForTimeout(700);
      Object.assign(rec, await p.evaluate(analyze));
      if (opts.shots) {
        const n = Math.min(30, Math.ceil(rec.docH / opts.h));
        for (let k = 0; k < n; k++) {
          await p.evaluate((yy) => window.scrollTo(0, yy), k * opts.h);
          await p.waitForTimeout(420);
          await p.screenshot({ path: path.join(opts.out, "slices", `${slugOf(route)}-${opts.w}-${String(k).padStart(2, "0")}.png`), scale: "css" });
        }
        rec.slices = n;
      }
    } catch (e) {
      rec.fail = e.message.slice(0, 200);
    }
    rec.errs = [...new Set(errs)].slice(0, 6);
    fs.appendFileSync(file, JSON.stringify(rec) + "\n");
    console.log(
      `[${route} @${opts.w}] ${rec.status} screens=${rec.docH ? (rec.docH / opts.h).toFixed(2) : "?"} footer=${rec.footerScreens} overflow=${rec.sw > rec.vw ? rec.sw : "no"} smallTaps=${rec.tap ? rec.tap.small.filter((t) => !t.pseudo).length : "?"} playMax=${rec.maxPlaying} errs=${rec.errs.length} ${rec.fail || ""}`,
    );
    await ctx.close();
  }
  await b.close();
  console.log("→", file);
}

// ── report ─────────────────────────────────────────────────────────────────
function report(files) {
  let fails = 0;
  const line = (ok, s) => {
    if (!ok) fails++;
    console.log(`  ${ok ? "PASS" : "FAIL"}  ${s}`);
  };
  for (const f of files) {
    const recs = new Map();
    for (const l of fs.readFileSync(f, "utf8").split("\n").filter(Boolean)) {
      const d = JSON.parse(l);
      recs.set(d.path, d); // last run of a route wins
    }
    for (const d of recs.values()) {
      const at390 = d.width === 390 && d.height === 844;
      const screens = d.docH ? +(d.docH / d.vh).toFixed(2) : null;
      console.log(`\n${d.path} @${d.width}×${d.height}  ${screens} screens  status=${d.status}${d.fail ? " FAIL: " + d.fail : ""}`);
      if (d.fail || d.status !== 200) {
        line(false, "loaded");
        continue;
      }
      const budget = budgetFor(d.path);
      if (at390 && budget) line(screens <= budget, `page length ${screens} ≤ ${budget}`);
      if (at390) {
        const over = d.sections.filter((s) => s.screens > sectionMax(d.path, s.name));
        line(!over.length, `sections within budget${over.length ? ": " + over.map((s) => `${s.name.slice(0, 32)}=${s.screens}`).join(" · ") : ""}`);
        line(d.footerScreens <= FOOTER_MAX, `footer ${d.footerScreens} ≤ ${FOOTER_MAX}`);
      }
      const ov = (d.overflowEls || []).filter((o) => !o.hidden);
      line(d.sw <= d.vw && !ov.length, `no horizontal overflow (scrollWidth ${d.sw} / ${d.vw}${ov.length ? "; past the edge, clipped by body: " + ov.slice(0, 4).map((o) => `<${o.tag}> ${o.l}..${o.r} [${o.sec.slice(0, 22)}] .${o.cls.slice(0, 40)}`).join(" · ") : ""})`);
      const ovh = (d.overflowEls || []).filter((o) => o.hidden);
      if (ovh.length) console.log(`  NOTE  ${ovh.length} aria-hidden box(es) past the edge: ${ovh.slice(0, 3).map((o) => `<${o.tag}> ${o.l}..${o.r} [${o.sec.slice(0, 22)}]`).join(" · ")}`);
      const taps = d.tap.small.filter((t) => !t.pseudo);
      line(!taps.length, `tap targets ≥ 44 px${taps.length ? ": " + taps.slice(0, 8).map((t) => `"${t.label.slice(0, 24)}" ${t.w}×${t.h}${t.n > 1 ? " ×" + t.n : ""} [${t.sec.slice(0, 20)}]`).join(" · ") : ""}`);
      const tiny = d.text.smallText.filter((t) => t.fs < 11);
      line(!tiny.length, `no text under 11 px${tiny.length ? ": " + tiny.map((t) => `${t.fs}px "${t.sample}" [${t.sec.slice(0, 20)}]`).join(" · ") : ""}`);
      line(!d.text.clipped.length, `no clipped text${d.text.clipped.length ? ": " + d.text.clipped.slice(0, 4).map((c) => `"${c.text.slice(0, 28)}" [${c.sec.slice(0, 18)}]`).join(" · ") : ""}`);
      line(!d.text.offscreen.length, `no text off-screen${d.text.offscreen.length ? ": " + d.text.offscreen.slice(0, 4).map((c) => `"${c.text.slice(0, 28)}" ${c.l}..${c.r}`).join(" · ") : ""}`);
      const inputs = d.forms.filter((x) => !["radio", "checkbox"].includes(x.type) && x.fs < 16);
      if (d.forms.length) line(!inputs.length, `inputs ≥ 16 px (${d.forms.length} fields)${inputs.length ? ": " + inputs.map((x) => `${x.name} ${x.fs}px`).join(", ") : ""}`);
      line(d.maxPlaying <= 1 && d.maxPlayingOff === 0, `videos playing ≤ 1 (max ${d.maxPlaying}, offscreen ${d.maxPlayingOff})`);
      line(d.h1count === 1, `exactly one H1 (${d.h1count})`);
      line(!d.errs.length, `no console/page errors${d.errs.length ? ": " + d.errs.slice(0, 2).join(" | ") : ""}`);
      if (d.reducedInvisible) line(d.reducedInvisible.invisibleN === 0, `reduced motion: nothing left invisible before scrolling (${d.reducedInvisible.invisibleN})`);
      const nopo = d.videos.filter((v) => !v.poster && v.shown);
      if (nopo.length) console.log(`  NOTE  ${nopo.length} shown video(s) without a poster`);
      console.log(`  INFO  hero ${d.heroScreens} · rails ${d.rails.length} (min peek ${Math.min(...d.rails.map((r) => r.peek ?? 999))}) · details ${d.details.n} · KB img ${d.kbInitial.Image ?? 0}/${d.kbScrolled.Image ?? 0} media ${d.kbInitial.Media ?? 0}/${d.kbScrolled.Media ?? 0} · CLS ${d.clsAll}`);
    }
  }
  console.log(`\n${fails ? fails + " FAIL line(s)" : "all PASS"}`);
  process.exitCode = fails ? 1 : 0;
}

// ── parity (server HTML, no browser) ───────────────────────────────────────
const VOID = new Set("area base br col embed hr img input link meta param source track wbr".split(" "));
function htmlStats(html) {
  html = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, "");
  const re = /<(\/?)([a-zA-Z][\w-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>|([^<]+)/g;
  let inMain = 0,
    inFoot = 0,
    words = 0,
    mainLinks = 0,
    h1 = 0,
    h2 = 0,
    details = 0,
    m;
  const footLinks = new Set(),
    mainHrefs = new Set(),
    h2s = [];
  let h2buf = null;
  while ((m = re.exec(html))) {
    if (m[4] !== undefined) {
      const t = m[4].replace(/&[a-z#0-9]+;/gi, " ");
      if (inMain || inFoot) words += (t.match(/[\w’'₹%+.-]+/g) || []).length;
      if (h2buf !== null) h2buf += t;
      continue;
    }
    const close = m[1] === "/",
      tag = m[2].toLowerCase(),
      attrs = m[3];
    if (close) {
      if (tag === "main") inMain--;
      if (tag === "footer") inFoot--;
      if (tag === "h2" && h2buf !== null) {
        h2s.push(h2buf.trim().replace(/\s+/g, " "));
        h2buf = null;
      }
      continue;
    }
    if (tag === "main") inMain++;
    if (tag === "footer") inFoot++;
    if (tag === "a") {
      const href = (attrs.match(/\bhref=("([^"]*)"|'([^']*)')/) || [])[2];
      if (href !== undefined) {
        if (inMain) {
          mainLinks++;
          mainHrefs.add(href);
        }
        if (inFoot && href.startsWith("/")) footLinks.add(href);
      }
    }
    if (tag === "h1") h1++;
    if (tag === "h2" && inMain) {
      h2++;
      h2buf = "";
    }
    if (tag === "details" && inMain) details++;
    if (VOID.has(tag)) continue;
  }
  return { words, mainLinks, uniqMain: mainHrefs.size, footLinks: footLinks.size, h1, h2, details, h2s, footHrefs: [...footLinks].sort() };
}
async function parity(routes) {
  const rows = [];
  for (const route of routes) {
    let html = "";
    for (let t = 0; t < 4 && !html; t++) {
      try {
        const r = await fetch(opts.base + route);
        if (r.ok) html = await r.text();
      } catch {}
      if (!html) await sleep(3000);
    }
    const now = html ? htmlStats(html) : null;
    let base = null;
    const bslug = route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "_");
    const bf = opts.baseline && path.join(opts.baseline, bslug + ".html");
    if (bf && fs.existsSync(bf)) base = htmlStats(fs.readFileSync(bf, "utf8"));
    rows.push({ route, now, base });
    const d = (k) => (base ? ` (${now[k] - base[k] >= 0 ? "+" : ""}${now[k] - base[k]})` : "");
    if (!now) console.log(`${route}: FETCH FAILED`);
    else {
      const lost = base ? base.h2s.filter((h) => !now.h2s.includes(h)) : [];
      const ok = now.h1 === 1 && (!base || (now.words >= base.words * 0.99 && now.mainLinks >= base.mainLinks && now.h2 >= base.h2 && now.footLinks >= base.footLinks));
      console.log(
        `${ok ? "PASS" : "FAIL"} ${route}: words ${now.words}${d("words")} · main links ${now.mainLinks}${d("mainLinks")} (uniq ${now.uniqMain}) · footer links ${now.footLinks}${d("footLinks")} · H1 ${now.h1} · H2 ${now.h2}${d("h2")} · details ${now.details}${d("details")}${lost.length ? " · H2 missing: " + lost.join(" | ") : ""}`,
      );
    }
  }
  fs.mkdirSync(opts.out, { recursive: true });
  fs.writeFileSync(path.join(opts.out, "parity.json"), JSON.stringify(rows, null, 1));
}

// ── probe: WhatsApp button, menu sheet, 390×664 hero ───────────────────────
async function probe() {
  const pw = loadPlaywright();
  fs.mkdirSync(opts.out, { recursive: true });
  const b = await launch(pw);
  const out = { pill: {}, sheet: {}, hero664: {} };
  const pillState = () => {
    const a = document.querySelector("[data-wa-pill]");
    if (!a) return { shown: false };
    const r = a.getBoundingClientRect(),
      cs = getComputedStyle(a);
    return {
      shown: parseFloat(cs.opacity) > 0.5 && cs.visibility !== "hidden",
      w: Math.round(r.width),
      h: Math.round(r.height),
      right: Math.round(innerWidth - r.right),
      bottom: Math.round(innerHeight - r.bottom),
    };
  };
  const ctx = await phone(b, 390, 844);
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  const swipe = (dy) => cdp.send("Input.synthesizeScrollGesture", { x: 195, y: dy < 0 ? 700 : 250, yDistance: dy, speed: 1400, gestureSourceType: "touch" });

  // 1. /contact: never shown at any scroll position
  await goto(p, "/contact", "domcontentloaded");
  await p.waitForTimeout(3500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  let shownOnContact = 0,
    stops = 0;
  for (let y = 0; y < H; y += 400, stops++) {
    await p.evaluate((yy) => scrollTo(0, yy), y);
    await p.waitForTimeout(350);
    if ((await p.evaluate(pillState)).shown) shownOnContact++;
  }
  out.pill.contact = { stops, shown: shownOnContact };

  // 2. /about: shown after 0.6 screen; hidden while a field has focus; hidden over the CTA band
  await goto(p, "/about", "domcontentloaded");
  await p.waitForTimeout(3500);
  await p.evaluate(() => scrollTo(0, 1500));
  await p.waitForTimeout(700);
  out.pill.aboutMid = await p.evaluate(pillState);
  await p.evaluate(() => {
    const i = document.createElement("input");
    i.id = "__m6_probe";
    i.style.cssText = "position:fixed;top:120px;left:20px;font-size:16px";
    document.body.appendChild(i);
    i.focus();
  });
  await p.waitForTimeout(600);
  out.pill.fieldFocused = await p.evaluate(pillState);
  await p.evaluate(() => {
    const i = document.getElementById("__m6_probe");
    i.blur();
    i.remove();
  });
  await p.waitForTimeout(700);
  out.pill.afterBlur = await p.evaluate(pillState);
  const bandAt = async (frac) => {
    await p.evaluate((f) => {
      const band = document.querySelector("[data-cta-band]");
      const r = band.getBoundingClientRect();
      // put `f` of the band's height (capped at the viewport) on screen from the bottom
      const visible = Math.min(r.height, innerHeight) * f;
      scrollTo(0, scrollY + r.top - innerHeight + visible);
    }, frac);
    await p.waitForTimeout(700);
    return p.evaluate(pillState);
  };
  out.pill.ctaBand60 = await bandAt(0.6);
  out.pill.ctaBand08 = await bandAt(0.08);

  // 3. Article: follows the header (hidden on scroll-down, back on scroll-up)
  const article = await p.evaluate(async (base) => {
    const t = await (await fetch(base + "/sitemap-blog.xml")).text();
    return (t.match(/<loc>[^<]*?(\/blog\/[a-z0-9-]+)<\/loc>/) || [])[1] || null;
  }, opts.base);
  out.pill.article = { route: article };
  if (article) {
    await goto(p, article, "domcontentloaded");
    await p.waitForTimeout(3500);
    await p.evaluate(() => scrollTo(0, 1200));
    await p.waitForTimeout(400);
    await swipe(-500);
    await swipe(-500);
    await p.waitForTimeout(700);
    out.pill.article.down = { ...(await p.evaluate(pillState)), headerHidden: await p.evaluate(() => document.querySelector("[data-site-header]")?.hasAttribute("data-hidden")) };
    await swipe(300);
    await p.waitForTimeout(800);
    out.pill.article.up = { ...(await p.evaluate(pillState)), headerHidden: await p.evaluate(() => document.querySelector("[data-site-header]")?.hasAttribute("data-hidden")) };
  }
  // Blog index page 2 / category: should behave like any other page (article rule shouldn't apply)
  await goto(p, "/blog", "domcontentloaded");
  await p.waitForTimeout(3000);
  out.pill.blogIndexCategoryHref = await p.evaluate(() => (document.querySelector('main a[href^="/blog/category/"]') || {}).getAttribute?.("href") || null);

  // 4. Menu sheet
  await goto(p, "/digital-marketing-agency-dubai", "domcontentloaded");
  await p.waitForTimeout(3500);
  const menuBtn = p.getByRole("button", { name: "Open menu" });
  await menuBtn.click();
  await p.waitForTimeout(700);
  const sheetState = () => {
    const s = document.querySelector('[role="dialog"][aria-label="Menu"]');
    if (!s) return null;
    const t = [...s.querySelectorAll("a[href],button,summary")]
      .filter((e) => e.getBoundingClientRect().width > 0)
      .map((e) => {
        const r = e.getBoundingClientRect();
        return [(e.getAttribute("aria-label") || e.textContent).trim().replace(/\s+/g, " ").slice(0, 26), Math.round(r.width), Math.round(r.height)];
      });
    const main = document.querySelector("main"),
      foot = document.querySelector("footer");
    return {
      ariaModal: s.getAttribute("aria-modal"),
      mainInert: !!main?.inert,
      footerInert: !!foot?.inert,
      locked: getComputedStyle(document.documentElement).overflow + "/" + getComputedStyle(document.body).overflow,
      markets: [...s.querySelectorAll("button")].some((x) => /markets/i.test(x.getAttribute("aria-label") || x.textContent)),
      small: t.filter((x) => x[2] < 44 || x[1] < 44),
      n: t.length,
    };
  };
  out.sheet.open = await p.evaluate(sheetState);
  const mk = p.getByRole("button", { name: /show markets/i });
  if (await mk.count()) {
    await mk.first().click();
    await p.waitForTimeout(500);
    out.sheet.marketLinks = await p.evaluate(() =>
      [...document.querySelectorAll('[role="dialog"][aria-label="Menu"] a[href*="digital-marketing-agency"]')]
        .filter((a) => a.getBoundingClientRect().height > 0)
        .map((a) => [a.textContent.trim().replace(/\s+/g, " ").slice(0, 20), Math.round(a.getBoundingClientRect().height), a.getAttribute("aria-current")]),
    );
  }
  await p.getByRole("button", { name: "Close menu" }).click();
  await p.waitForTimeout(600);
  out.sheet.focusAfterClose = await p.evaluate(() => document.activeElement?.getAttribute("aria-label") || document.activeElement?.tagName);
  out.sheet.mainInertAfterClose = await p.evaluate(() => !!document.querySelector("main")?.inert);
  await menuBtn.click();
  await p.waitForTimeout(600);
  await p.keyboard.press("Escape");
  await p.waitForTimeout(600);
  out.sheet.focusAfterEsc = await p.evaluate(() => document.activeElement?.getAttribute("aria-label") || document.activeElement?.tagName);
  await ctx.close();

  // 5. 390×664 (Safari with toolbars): hero CTA bottom ≤ 560, first visual ≤ 600 (doc px)
  const ctx2 = await phone(b, 390, 664);
  const p2 = await ctx2.newPage();
  for (const route of ["/services", "/services/branding", "/industries", "/about", "/digital-marketing-agency-dubai", "/digital-marketing-agency-kerala", "/", "/contact", "/work"]) {
    await goto(p2, route, "domcontentloaded");
    await p2.waitForTimeout(3000);
    out.hero664[route] = await p2.evaluate(() => {
      const main = document.querySelector("main");
      const h1 = document.querySelector("h1").getBoundingClientRect();
      const hero = [...main.querySelectorAll("section, header, div")].find((s) => s.contains(document.querySelector("h1")) && s.getBoundingClientRect().height > h1.height + 80) || main;
      const links = [...hero.querySelectorAll("a[href], button")].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && r.height >= 40 && r.top >= h1.top && !e.closest('nav[aria-label*="read" i]') && (e.textContent || "").trim().length > 2;
      });
      const first = links[0];
      const group = first ? [...first.parentElement.querySelectorAll(":scope > a, :scope > button, :scope > * > a")].filter((e) => e.getBoundingClientRect().height >= 40) : [];
      const ctaBottom = group.length ? Math.max(...group.map((e) => e.getBoundingClientRect().bottom)) : null;
      const media = [...main.querySelectorAll("img, video, [data-tile], [class*='tile']")].filter((e) => {
        const r = e.getBoundingClientRect();
        return r.height >= 60 && r.width >= 60 && r.top > h1.top;
      });
      const visTop = media.length ? Math.min(...media.map((e) => e.getBoundingClientRect().top)) : null;
      return {
        h1: [Math.round(h1.top), Math.round(h1.bottom)],
        cta: first ? (first.textContent || "").trim().replace(/\s+/g, " ").slice(0, 30) : null,
        ctaBottom: ctaBottom && Math.round(ctaBottom + scrollY),
        visualTop: visTop && Math.round(visTop + scrollY),
      };
    });
  }
  await ctx2.close();
  await b.close();
  fs.writeFileSync(path.join(opts.out, "probe.json"), JSON.stringify(out, null, 1));
  console.log(JSON.stringify(out, null, 1));
}

// ── jank: CPU 4× touch scroll ──────────────────────────────────────────────
async function jank(route = "/") {
  const pw = loadPlaywright();
  fs.mkdirSync(opts.out, { recursive: true });
  const b = await launch(pw);
  const ctx = await phone(b, 390, 844);
  const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p);
  await goto(p, route, "domcontentloaded");
  await p.waitForTimeout(8000);
  // warm pass (compiles lazy chunks on a dev server, fires one-shot reveals' code paths)
  const docH0 = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < docH0; y += 1600) {
    await p.evaluate((yy) => scrollTo(0, yy), y);
    await p.waitForTimeout(250);
  }
  await p.evaluate(() => scrollTo(0, 0));
  await p.waitForTimeout(2500);
  const secs = await p.evaluate(() => {
    const main = document.querySelector("main");
    const outer = [...main.querySelectorAll("section")].filter((s) => !s.parentElement.closest("section"));
    const f = document.querySelector("footer");
    return [...outer, ...(f ? [f] : [])]
      .map((s) => {
        const h = s.querySelector("h1,h2");
        const r = s.getBoundingClientRect();
        return { name: (s.getAttribute("aria-label") || (h && h.textContent) || s.tagName).trim().replace(/\s+/g, " ").slice(0, 34), top: Math.round(r.top + scrollY), bottom: Math.round(r.bottom + scrollY) };
      })
      .sort((a, b) => a.top - b.top);
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await p.evaluate(() => {
    window.__f = [];
    window.__lt = [];
    let last = performance.now();
    const tick = (t) => {
      window.__f.push([t - last, scrollY + innerHeight / 2]);
      last = t;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    try {
      new PerformanceObserver((l) => {
        for (const e of l.getEntries()) window.__lt.push([Math.round(e.duration), scrollY + innerHeight / 2]);
      }).observe({ type: "longtask" });
    } catch {}
  });
  const t0 = Date.now();
  const docH = await p.evaluate(() => document.documentElement.scrollHeight);
  let prev = -1,
    stuck = 0;
  while (Date.now() - t0 < 300000) {
    await cdp.send("Input.synthesizeScrollGesture", { x: 195, y: 700, yDistance: -560, speed: 1400, gestureSourceType: "touch" });
    const y = await p.evaluate(() => scrollY);
    if (y + 844 >= docH - 4) break;
    if (y === prev) {
      // A synthetic gesture latches to a nested scroller that can move even a
      // few px vertically (e.g. an x-rail with overflow-y:auto) and never chains.
      // Real fingers do chain, so nudge past it with raw touch events.
      for (const type of ["touchStart", "touchMove", "touchMove", "touchMove", "touchEnd"]) {
        const i = ["touchStart", "touchMove", "touchMove", "touchMove"].indexOf(type);
        await cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x: 195, y: 650 - Math.max(0, i) * 120 }] });
        await p.waitForTimeout(16);
      }
      await p.waitForTimeout(300);
      if (++stuck > 3) break;
    } else stuck = 0;
    prev = y;
  }
  await p.waitForTimeout(800);
  const { f, lt } = await p.evaluate(() => ({ f: window.__f, lt: window.__lt }));
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  const rows = secs.map((s) => {
    const fr = f.filter(([, y]) => y >= s.top && y < s.bottom).map(([d]) => d).sort((a, b) => a - b);
    const l = lt.filter(([, y]) => y >= s.top && y < s.bottom);
    return {
      sec: s.name,
      frames: fr.length,
      p95: fr.length ? Math.round(fr[Math.min(fr.length - 1, Math.floor(fr.length * 0.95))]) : 0,
      over33: fr.length ? Math.round((100 * fr.filter((d) => d > 33.4).length) / fr.length) : 0,
      longTasks: l.length,
      ltMax: l.length ? Math.max(...l.map((x) => x[0])) : 0,
    };
  });
  const all = f.map(([d]) => d).sort((a, b) => a - b);
  const res = {
    route,
    seconds: Math.round((Date.now() - t0) / 1000),
    reachedEnd: prev,
    frames: all.length,
    p95: Math.round(all[Math.floor(all.length * 0.95)] || 0),
    over33pct: all.length ? Math.round((100 * all.filter((d) => d > 33.4).length) / all.length) : 0,
    longTasks: lt.length,
    ltOver100: lt.filter((x) => x[0] > 100).length,
    rows,
  };
  fs.writeFileSync(path.join(opts.out, `jank${route.replace(/\W+/g, "_")}.json`), JSON.stringify(res, null, 1));
  console.log(JSON.stringify({ ...res, rows: undefined }));
  for (const r of rows)
    console.log(`${(r.over33 > 5 || r.ltMax > 100 ? "WARN " : "ok   ") + r.sec.padEnd(36)} frames=${r.frames} p95=${r.p95}ms >33ms=${r.over33}% longTasks=${r.longTasks} max=${r.ltMax}ms`);
  await b.close();
}

// ── main ───────────────────────────────────────────────────────────────────
const cmds = { audit: () => audit(rest), report: () => report(rest), parity: () => parity(rest), probe, jank: () => jank(rest[0]) };
if (!cmds[cmd]) {
  console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(1, 22).join("\n"));
  process.exit(cmd ? 1 : 0);
}
await cmds[cmd]();
