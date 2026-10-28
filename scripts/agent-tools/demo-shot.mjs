#!/usr/bin/env node
/**
 * Concept-build QA capture (27 Oct 2026). Serves public/ itself (no dev server, no Next), opens a demo page in the
 * installed Google Chrome through Playwright, muted, and writes to <outdir>:
 *   desktop.jpg (1440 wide, full page), desktop-top.jpg (1440 x 900), mobile.jpg (390 wide, full page),
 *   mobile-top.jpg (390 x 844), reduced.jpg (390, prefers-reduced-motion, full page), report.json
 * Checks (printed and in report.json; findings never change the exit code):
 *   console errors and page errors; failed or non-200 requests; requests to hosts other than this server and Google
 *   Fonts; horizontal overflow at 360, 390, 414, 768, 1024 and 1440; the concept bar present, visible and labelled;
 *   meta robots noindex; images without alt or that failed to load; links leaving the site; elements still hidden
 *   (opacity under 0.05 or visibility hidden) after a full scroll, and with reduced motion before any scroll; LCP
 *   (local server, so an element check more than a timing); bytes served for the page.
 *
 * Run it ONLY through the heavy wrapper, one capture at a time per agent:
 *   PLAYWRIGHT_DIR=<folder with node_modules/playwright> \
 *   scripts/agent-tools/heavy node scripts/agent-tools/demo-shot.mjs <slug> <outdir> [page.html]
 * <slug> is the folder under public/demos/. [page.html] defaults to index.html (use ar.html for an Arabic page).
 * Exit codes: 0 done, 1 harness error, 3 watchdog timeout.
 *
 * DEMO_SHOT_FINAL=1 (scripts/agent-tools/concept-shots.mjs): the write-up pictures. Every run then uses
 * prefers-reduced-motion, so the demo shows all its content with no scroll animation or pinned section (a pin
 * captured at scroll 0 leaves a blank band), and scrolls through first so lazy images load.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const PUB = path.join(REPO, "public");
const [slug, outdirArg, pageArg = "index.html"] = process.argv.slice(2);
if (!slug || !outdirArg) {
  console.error("usage: demo-shot.mjs <slug> <outdir> [page.html]");
  process.exit(1);
}
const outdir = path.resolve(outdirArg);
fs.mkdirSync(outdir, { recursive: true });
const pagePath = `/demos/${slug}/${pageArg}`;
const FINAL = process.env.DEMO_SHOT_FINAL === "1";
if (!fs.existsSync(path.join(PUB, pagePath))) {
  console.error(`missing ${path.join(PUB, pagePath)}`);
  process.exit(1);
}

const watchdog = setTimeout(() => { console.error("WATCHDOG: capture took too long; giving up"); cleanup(); process.exit(3); }, (process.env.DEMO_SHOT_FINAL === "1" ? 12 : 6) * 60 * 1000);

function freePct() {
  try {
    const out = execFileSync("memory_pressure", { encoding: "utf8" });
    const m = out.match(/free percentage:\s*(\d+)/i);
    return m ? +m[1] : 100;
  } catch { return 100; }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (let i = 0; i < 36 && freePct() < 18; i++) {
  if (i === 0) console.log("memory under 18% free: waiting before launching Chrome");
  await sleep(5000);
}

function loadPlaywright() {
  const dirs = [process.env.PLAYWRIGHT_DIR, REPO, process.cwd()].filter(Boolean);
  for (const d of dirs) {
    try { return createRequire(path.join(d, "noop.js"))("playwright"); } catch {}
  }
  throw new Error("playwright not found: set PLAYWRIGHT_DIR to a folder holding node_modules/playwright");
}

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp",
  ".avif": "image/avif", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".gif": "image/gif",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".mp4": "video/mp4",
  ".webm": "video/webm", ".txt": "text/plain; charset=utf-8", ".pdf": "application/pdf",
};
let served = 0;
const server = http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  const live = p.match(/^\/projects\/([a-z0-9-]+)\/live\/?$/);
  if (live) p = `/demos/${live[1]}/index.html`;
  const f = path.join(PUB, p);
  if (!f.startsWith(PUB + path.sep)) { res.writeHead(403).end(); return; }
  fs.stat(f, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { "content-type": "text/plain" }).end("not found"); return; }
    served += st.size;
    res.writeHead(200, { "content-type": TYPES[path.extname(f).toLowerCase()] || "application/octet-stream", "content-length": st.size });
    fs.createReadStream(f).pipe(res);
  });
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const ORIGIN = `http://127.0.0.1:${server.address().port}`;
const URL0 = ORIGIN + pagePath;

let browser = null;
function cleanup() {
  try { server.close(); } catch {}
  try { browser && browser.close(); } catch {}
}
process.on("SIGINT", () => { cleanup(); process.exit(130); });
process.on("SIGTERM", () => { cleanup(); process.exit(143); });

const pw = loadPlaywright();
const report = { slug, page: pageArg, url: pagePath, at: new Date().toISOString(), runs: {}, overflow: {}, summary: [] };

const INIT = () => {
  window.__lcp = 0; window.__lcpEl = "";
  try {
    new PerformanceObserver((l) => {
      for (const e of l.getEntries()) {
        window.__lcp = e.startTime;
        const el = e.element;
        window.__lcpEl = el ? `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""}` : "";
      }
    }).observe({ type: "largest-contentful-paint", buffered: true });
  } catch {}
};

async function scrollThrough(page) {
  await page.evaluate(() => window.scrollTo(0, 0));
  for (let i = 0; i < 260; i++) {
    const done = await page.evaluate(() => window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4);
    if (done) break;
    await page.mouse.wheel(0, 420);
    await page.waitForTimeout(140);
  }
  await page.waitForTimeout(1400);
  await page.evaluate(() => {
    if (window.lenis && typeof window.lenis.scrollTo === "function") window.lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(900);
}

async function hiddenCheck(page) {
  return page.evaluate(() => {
    const out = [];
    const skip = (el) => el.closest("[hidden],[aria-hidden='true'],dialog:not([open]),[data-capture-skip],#mlc-toast,template,noscript");
    for (const el of document.querySelectorAll("main *, header *, footer *, section *")) {
      if (skip(el)) continue;
      const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1);
      const isMedia = el.tagName === "IMG" || el.tagName === "PICTURE" || el.tagName === "VIDEO";
      if (!hasText && !isMedia) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      let node = el, hidden = false;
      while (node && node !== document.body) {
        const cs = getComputedStyle(node);
        if (parseFloat(cs.opacity) < 0.05 || cs.visibility === "hidden") { hidden = true; break; }
        node = node.parentElement;
      }
      if (hidden) out.push(`${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""}: "${(el.textContent || el.getAttribute("alt") || "").trim().slice(0, 50)}"`);
    }
    return { count: out.length, items: out.slice(0, 15) };
  });
}

async function pageFacts(page) {
  return page.evaluate(() => {
    const bar = document.getElementById("mlc-bar");
    const br = bar ? bar.getBoundingClientRect() : null;
    const robots = document.querySelector('meta[name="robots"]');
    const imgs = [...document.images];
    const host = location.host;
    const links = [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
    return {
      title: document.title,
      lang: document.documentElement.lang, dir: document.documentElement.dir || "ltr",
      conceptAttr: document.documentElement.getAttribute("data-concept"),
      bar: bar ? { text: bar.textContent.trim(), height: Math.round(br.height), top: Math.round(br.top), visible: br.height >= 20 && getComputedStyle(bar).visibility !== "hidden" && parseFloat(getComputedStyle(bar).opacity) > 0.9 } : null,
      robots: robots ? robots.getAttribute("content") : null,
      h1: [...document.querySelectorAll("h1")].map((h) => h.textContent.trim().slice(0, 80)),
      imgsNoAlt: imgs.filter((i) => !i.hasAttribute("alt")).map((i) => i.currentSrc || i.src).slice(0, 8),
      imgsBroken: imgs.filter((i) => i.complete && i.naturalWidth === 0 && (i.currentSrc || i.src)).map((i) => i.currentSrc || i.src).slice(0, 8),
      external: links.filter((h) => /^https?:/i.test(h) && !h.includes(host)).slice(0, 10),
      appLinks: links.filter((h) => /^(tel:|mailto:|sms:)/i.test(h) || /(wa\.me|whatsapp\.com)/i.test(h)).length,
      height: document.documentElement.scrollHeight,
      lcp: Math.round(window.__lcp || 0), lcpEl: window.__lcpEl || "",
      emDash: (document.body.innerText.match(/—/g) || []).length,
    };
  });
}

async function loadAll(page) {
  // reduced motion: no Lenis, no pins; a plain scroll loads every lazy image, then back to the top
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 600) {
    await page.evaluate((yy) => window.scrollTo(0, yy), y);
    await page.waitForTimeout(90);
  }
  await page.waitForFunction(() => [...document.images].every((i) => i.complete), null, { timeout: 20000 }).catch(() => {});
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(700);
}

/**
 * Chrome repeats the page from the top past about 16,384 px in one full-page capture. For a taller page (FINAL mode)
 * capture 4,000 px slices with a clip and stitch them with sharp, so the write-up picture holds the whole page.
 */
async function stitched(page, file, H) {
  const sharp = createRequire(path.join(REPO, "noop.js"))("sharp");
  const vw = await page.evaluate(() => document.documentElement.clientWidth);
  const dpr = await page.evaluate(() => window.devicePixelRatio || 1);
  const SLICE = 4000;
  const parts = [];
  for (let y = 0; y < H; y += SLICE) {
    const h = Math.min(SLICE, H - y);
    const buf = await page.screenshot({ type: "png", fullPage: true, clip: { x: 0, y, width: vw, height: h } });
    parts.push({ input: buf, top: Math.round(y * dpr), left: 0 });
  }
  await sharp({ create: { width: Math.round(vw * dpr), height: Math.round(H * dpr), channels: 3, background: "#ffffff" } })
    .composite(parts)
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(file);
}

async function run(name, ctxOpts, { full = true, top = true, scroll = true } = {}) {
  if (FINAL) ctxOpts = { ...ctxOpts, reducedMotion: "reduce" };
  const ctx = await browser.newContext(ctxOpts);
  // FINAL: a fixed weekday morning (Wed 28 Oct 2026, 10:30 in Kerala, 09:00 in Dubai), so a demo's live clock never
  // shows "closed" or a midnight state in its write-up picture just because of when the capture ran
  if (FINAL && ctx.clock) await ctx.clock.setFixedTime(new Date("2026-10-28T05:00:00Z"));
  await ctx.addInitScript(INIT);
  const page = await ctx.newPage();
  const errors = [], failed = [], foreign = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 240)); });
  page.on("pageerror", (e) => errors.push("pageerror: " + String(e).slice(0, 240)));
  page.on("requestfailed", (r) => failed.push(`${r.url().slice(0, 160)} (${r.failure() && r.failure().errorText})`));
  page.on("response", (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url().slice(0, 160)}`); });
  page.on("request", (r) => {
    const u = r.url();
    if (!u.startsWith(ORIGIN) && !/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u) && !u.startsWith("data:")) foreign.push(u.slice(0, 160));
  });
  const before = served;
  const t0 = Date.now();
  await page.goto(URL0, { waitUntil: "load", timeout: 90000 });
  await page.evaluate(() => (document.fonts && document.fonts.ready ? document.fonts.ready : null)).catch(() => {});
  await page.waitForTimeout(1300);
  const loadMs = Date.now() - t0;
  let hiddenBefore = null;
  if (FINAL) await loadAll(page);
  if (!scroll) hiddenBefore = await hiddenCheck(page);
  if (top) await page.screenshot({ path: path.join(outdir, `${name}-top.jpg`), type: "jpeg", quality: 80 });
  if (scroll && !FINAL) await scrollThrough(page);
  const hidden = await hiddenCheck(page);
  const facts = await pageFacts(page);
  if (full) {
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    if (FINAL && H > 15000) await stitched(page, path.join(outdir, `${name}.jpg`), H);
    else await page.screenshot({ path: path.join(outdir, `${name}.jpg`), type: "jpeg", quality: 80, fullPage: true });
  }
  report.runs[name] = { loadMs, bytes: served - before, errors, failed, foreign, hidden, hiddenBefore, ...facts };
  await ctx.close();
}

try {
  browser = await pw.chromium.launch({
    headless: true,
    channel: process.env.PW_CHANNEL || "chrome",
    args: ["--mute-audio", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"],
  });
  await run("desktop", { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  // FINAL (the write-up pictures): the phone at 1x straight away; QA: 2x, then 1x when the page is too tall
  const mobileDpr = FINAL ? 1 : 2;
  await run("mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: mobileDpr, isMobile: true, hasTouch: true });
  if (!FINAL && (report.runs.mobile.height || 0) * mobileDpr > 16000) {
    await run("mobile", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }, { top: false });
    report.runs.mobile.note = "full page captured at DPR 1 (page taller than 8000 px)";
  }
  if (!FINAL) await run("reduced", { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: "reduce" }, { top: false, scroll: false });

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  if (!FINAL) {
  const page = await ctx.newPage();
  await page.goto(URL0, { waitUntil: "load", timeout: 90000 });
  for (const w of [360, 390, 414, 768, 1024, 1440]) {
    await page.setViewportSize({ width: w, height: 900 });
    await page.waitForTimeout(450);
    report.overflow[w] = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth <= vw + 1) return [];
      return [...document.querySelectorAll("body *")]
        .filter((el) => { const r = el.getBoundingClientRect(); return r.right > vw + 1 && r.width > 0; })
        .slice(0, 6)
        .map((el) => `${el.tagName.toLowerCase()}${typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""} right=${Math.round(el.getBoundingClientRect().right)}`);
    });
  }
  }
  await ctx.close();
} catch (e) {
  console.error("HARNESS ERROR:", e && e.stack ? e.stack.split("\n").slice(0, 4).join("\n") : e);
  cleanup();
  clearTimeout(watchdog);
  process.exit(1);
}

const s = report.summary;
for (const [name, r] of Object.entries(report.runs)) {
  s.push(`${name}: load ${r.loadMs} ms, ${Math.round(r.bytes / 1024)} KB, height ${r.height}px, LCP ${r.lcp} ms (${r.lcpEl || "?"})`);
  if (r.errors.length) s.push(`  console errors (${r.errors.length}): ${r.errors.slice(0, 3).join(" | ")}`);
  if (r.failed.length) s.push(`  failed requests (${r.failed.length}): ${r.failed.slice(0, 3).join(" | ")}`);
  if (r.foreign.length) s.push(`  other hosts (${r.foreign.length}): ${r.foreign.slice(0, 3).join(" | ")}`);
  if (r.hidden.count) s.push(`  still hidden after scrolling (${r.hidden.count}): ${r.hidden.items.slice(0, 4).join(" | ")}`);
  if (r.hiddenBefore && r.hiddenBefore.count) s.push(`  hidden with reduced motion, before scrolling (${r.hiddenBefore.count}): ${r.hiddenBefore.items.slice(0, 4).join(" | ")}`);
  if (!r.bar || !r.bar.visible || !/Concept build by Marketlube|Marketlube/.test(r.bar.text)) s.push("  CONCEPT BAR MISSING OR NOT VISIBLE");
  if (!r.robots || !/noindex/i.test(r.robots)) s.push("  META ROBOTS NOINDEX MISSING");
  if (r.imgsNoAlt.length) s.push(`  images without alt: ${r.imgsNoAlt.join(", ")}`);
  if (r.imgsBroken.length) s.push(`  broken images: ${r.imgsBroken.join(", ")}`);
  if (r.external.length) s.push(`  links leaving the site: ${r.external.join(", ")}`);
  if (r.emDash) s.push(`  em dashes in visible text: ${r.emDash}`);
}
for (const [w, list] of Object.entries(report.overflow)) if (list.length) s.push(`overflow at ${w}px: ${list.join(" | ")}`);
fs.writeFileSync(path.join(outdir, "report.json"), JSON.stringify(report, null, 1));
console.log(`demo-shot ${slug}/${pageArg} -> ${outdir}`);
for (const line of s) console.log(line);
console.log("files: desktop.jpg desktop-top.jpg mobile.jpg mobile-top.jpg reduced.jpg report.json");
cleanup();
clearTimeout(watchdog);
process.exit(0);
