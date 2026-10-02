#!/usr/bin/env node
/**
 * device-audit.mjs: device-matrix audit harness for the Marketlube site (Chromium + WebKit).
 *
 * WHAT ONE JOB DOES (one route on one device)
 *   Load the page (load event, then networkidle capped at --idle ms, fonts ready capped),
 *   read the load metrics, scroll through once (0.85 screen per step) so lazy images,
 *   reveals and sliders run, return to the top, then record as JSON:
 *     overflow      page wider than the screen (px), the elements that cause it, and any
 *                   width that only appeared mid-scroll ("transient")
 *     stickingOut   painted elements cut by the screen edge (body has overflow-x: clip, so
 *                   these do not scroll, they are silently cut)
 *     textClip      text cut by an overflow box: "cut-bottom"/"cut-top" (glyph ink sliced,
 *                   from Poppins' real glyph bounds, so descenders count), "cut-box" (the
 *                   container cuts the text's whole block), "hidden-lines" (some lines of a
 *                   paragraph hidden), "cut-x"/"spill-x" (text wider than its own box, cut or
 *                   spilling), "ellipsis", "line-clamp". Each finding has count: true|false
 *                   (aria-hidden art counts only when real glyphs are cut; spills under 8 px
 *                   and text under 9 px are info)
 *     overlaps      two different text blocks painted over each other (middle band of each
 *                   line). A hit test with pointer-events forced on multiplies how much light
 *                   the layers between the two texts let through (background alpha x opacity);
 *                   under 30% = covered, not an overlap (stacked scroll panels, slides, the
 *                   upper block's own background). Needs two looks, 12% of a screen apart
 *     verification  every text and overlap candidate is scrolled to 35% of the screen, given
 *                   350 ms to settle (scroll scenes, reveals, cycling words), and measured again;
 *                   only what persists is reported (checks.verify has the counts). Closed
 *                   <details> clip their content; under rotation or 3D tilt findings are info
 *     tap           touch devices only: tap targets under 44 px (hit box includes
 *                   absolutely positioned ::before/::after), under 24 px, links inside a
 *                   sentence exempt (WCAG 2.5.8), grouped; inputs under 16 px (iOS zoom)
 *     images        failed, still pending after the scroll (visible ones only), no size
 *                   attributes, zero size, distorted, oversized (natural width over 2x the box
 *                   at this DPR, info); plus every image response >= 400; rec.kb = KB per
 *                   resource type from content-length (dev-server JS is unminified)
 *     videos        MediaError or NETWORK_NO_SOURCE (for example a format Safari cannot play)
 *     console       console errors and uncaught page errors (deduplicated), the Next dev
 *                   badge's issue count (checks.devIssues), bad responses, failed requests
 *                   (aborted media ranges only counted)
 *     cls           layout shifts during load and during the scroll pass, the CLS session
 *                   value and the top shifting elements (Chromium; WebKit has no API). Every
 *                   shift counts: Chromium's mobile emulation fakes an input at load, which
 *                   would otherwise hide early shifts (cls.inputMarked)
 *     lcp           LCP element, time, size and URL (where the engine supports it)
 *     anchors       in-page #links: target covered by a fixed or sticky bar after the jump,
 *                   and targets whose scroll-margin-top is shorter than the header (a target
 *                   at the very top, like the skip link's #main, is not a jump: atTop)
 *     fonts         webfont faces loaded or failed, body and h1 webfont actually loaded
 *                   (a system font stack always passes)
 *     shots         JPEG q70 at CSS pixel scale: the first screen for every job, the full
 *                   page for template representatives (routes.json "rep": true)
 *   Findings carry a CSS path, the section heading, page coordinates ("at": [x, y]) and, on the
 *   dev server, the React owner chain ("ServiceWork < ServicePage"), so the source file is one
 *   search away. Before each job the dev server must answer; a job that overlapped one of its
 *   memory restarts (lost connections, ChunkLoadError, dead HMR socket) is re-run, twice at most,
 *   then stored as an error so the next resume retries it.
 *
 * RUN IT (heavy semaphore, in the background, poll the log; never in the foreground)
 *   SP=/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad
 *   cd "/Users/althameem/Marketlube website"
 *   nohup $SP/bin/heavy node scripts/agent-tools/device-audit.mjs --family A --devices core \
 *         --name a-core > $SP/audit/runs/a-core.log 2>&1 &
 *   tail -3 $SP/audit/runs/a-core.log                  # one line per finished job
 *   cat $SP/audit/runs/a-core/summary.md               # tables, rebuilt after every run
 *   A job takes 5 to 20 s (page length, dev-server compile). --plan prints the job count;
 *   the core preset on all 157 routes is 1,256 jobs, about 2.5 hours at --concurrency 2,
 *   so split it (--family, --template, --shard i/n) and keep each process to one heavy slot.
 *   Refresh routes.json first when pages were added (--build-routes, no browser needed).
 *
 * HANGS (a run never needs an outside watchdog)
 *   Every Playwright call outside a job's own --job-timeout has a limit of its own (newPage 30 s,
 *   page and context close 15 s, browser close 20 s); a context is dropped after any job error,
 *   so a page that timed out mid-load or lost its context to a reload cannot wedge the next job.
 *   A watchdog kills the browser when a worker stays silent for --stall seconds in one step (the
 *   job is recorded as an error, the next job gets a fresh browser) and exits with code 3 if the
 *   worker is still stuck a minute later. SIGTERM or SIGINT: stop after the current jobs; a
 *   second signal, or 30 s, forces the exit (unfinished jobs have no record and rerun on resume).
 *
 * CHOOSE THE WORK
 *   --routes <file>      route list (default $AUDIT_DIR/routes.json, see --build-routes)
 *   --urls /a,/b         explicit paths instead (metadata still read from routes.json)
 *   --family A,B         route families: A home/services/industries/markets,
 *                        B work/case studies/ai-videos, C blog/people/legal/about/contact/404
 *   --template t1,t2     e.g. case-study,blog-post (see routes.json "templates")
 *   --reps               only the template representatives
 *   --match <regex>      filter paths;  --no-review  drop review-only pages;  --limit N
 *   --devices <list>     device ids and presets, comma separated (default: core).
 *                        Presets: all phones tablets laptops desktops apple android core
 *                        edge smoke. "id@webkit" / "id@chromium" forces an engine.
 *   --engines <e>        default (each device's own engine) | both | chromium | webkit
 *   --reduced            emulate prefers-reduced-motion: reduce (device keys get "+rm")
 *   --dpr1               force device pixel ratio 1 (lighter; layout is unchanged)
 *
 * SPLIT, RESUME, MERGE
 *   --name <n> | --out <dir>   run directory (default $AUDIT_DIR/runs/<name>); every process
 *                        appends to its own results/*.jsonl there
 *   --shard i/n          take slice i of n of the job list (contiguous, 1-based), so several
 *                        processes or agents can share one run directory
 *   resume               automatic: jobs already recorded in the run directory are skipped;
 *                        jobs that ended in an error are retried (--no-retry keeps them);
 *                        --fresh ignores earlier results
 *   --max-jobs N         stop after N jobs (short chunks); rerun the same command to continue
 *   --summary-only       rebuild run.json + summary.md from everything recorded so far
 *
 * TUNING (defaults in brackets)
 *   --concurrency [2] pages at once per engine · --idle [4000] networkidle cap ms
 *   --nav-timeout [60000] · --job-timeout [150000] · --dwell [140] ms per scroll step
 *   --shots [auto] auto | viewport | full | none · --full-max [16000] px cap for full shots
 *   --anchors [8] targets checked per page · --min-font [12] small-text threshold px
 *   --verify-ms [8000] time budget for the in-view verification per page
 *   --stall [job-timeout + 60] seconds one step of a job may stay silent before the watchdog
 *                        kills the browser (see HANGS)
 *   --min-free-gb [1.5] below this much free disk, screenshots are skipped (checks still run)
 *   --base [http://localhost:3111]
 *
 * OTHER MODES
 *   --list-devices       print the device matrix and presets (--json for machine-readable)
 *   --plan               print the job count per device for the chosen work and exit
 *   --self-test          audit a built-in page of planted defects and clean controls on Chromium
 *                        and WebKit phones, then PASS/FAIL every flag (about 20 s; exit 1 on a
 *                        miss). Run it after changing a check.
 *   --build-routes       rebuild routes.json from the dev server's sitemaps plus the
 *                        review-only pages found in src/content (concepts, gated industries
 *                        and markets, app development, ZAJEL, Welt, blog pages, a 404 probe);
 *                        every candidate is fetched once; --routes-out <file> to write elsewhere
 *
 * OUTPUT (run directory)
 *   results/*.jsonl      one record per job (append-only, the resume source)
 *   run.json             meta + device matrix used + every latest record + summary tables
 *   summary.md           by device, by route, and every job (issue counts, CLS, LCP, shot path)
 *   shots/<engine>_<device>/<route>.jpg and .full.jpg
 *   Exit code 0 unless the harness itself failed (1), the watchdog gave up on a stuck worker (3)
 *   or a signal forced the exit (130 SIGINT, 143 SIGTERM). Findings never change the exit code.
 *
 * ENVIRONMENT
 *   AUDIT_DIR (default <scratchpad>/audit), PLAYWRIGHT_DIR (folder with
 *   node_modules/playwright, default <scratchpad>/pw), PW_CHANNEL (Chromium channel,
 *   default "chrome" = the installed Google Chrome), AUDIT_SCRATCH (scratchpad root).
 *   WebKit comes from `npx playwright install webkit` in PLAYWRIGHT_DIR.
 *
 * LIMITS (by design)
 *   Emulation, not real devices: no Safari toolbars, no notch or safe-area insets
 *   (env() is 0), no real touch scrolling physics. Viewports are the full CSS screen sizes.
 *   CLS needs Chromium. Glyph clipping uses Poppins' metrics (the site font) and is a
 *   heuristic; look at the screenshot before filing a fix. Dev-server timings are not
 *   production timings; use Lighthouse on a production build for performance numbers.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, "../..");
const SCRATCH =
  process.env.AUDIT_SCRATCH ||
  "/private/tmp/claude-501/-Users-althameem-Marketlube-website/44db823f-3beb-4967-a70a-449279a27507/scratchpad";
const AUDIT_DIR = process.env.AUDIT_DIR || path.join(SCRATCH, "audit");
const PW_DIR = process.env.PLAYWRIGHT_DIR || path.join(SCRATCH, "pw");

// ─── Device matrix ──────────────────────────────────────────────────────────
// iPadOS Safari asks for desktop sites with a Mac user agent, so iPads use it too.
const UA = {
  ios: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1",
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15",
  android: "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Mobile Safari/537.36",
  win: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36",
};
const dev = (id, label, engine, w, h, dpr, kind, ua) => ({
  id, label, engine, w, h, dpr, kind, ua,
  touch: kind === "phone" || kind === "tablet",
  mobile: kind === "phone" || kind === "tablet",
});
export const DEVICES = [
  dev("iphone-se", "iPhone SE (2nd/3rd gen)", "webkit", 375, 667, 2, "phone", UA.ios),
  dev("iphone-16", "iPhone 15 / 16 / 16 Pro", "webkit", 393, 852, 3, "phone", UA.ios),
  dev("iphone-16-plus", "iPhone 15/16 Plus, 15 Pro Max", "webkit", 430, 932, 3, "phone", UA.ios),
  dev("iphone-16-pro-max", "iPhone 16 Pro Max", "webkit", 440, 956, 3, "phone", UA.ios),
  dev("iphone-landscape", "iPhone 15/16, landscape", "webkit", 852, 393, 3, "phone", UA.ios),
  dev("pixel-8", "Google Pixel 8", "chromium", 412, 915, 2.625, "phone", UA.android),
  dev("galaxy-s24", "Samsung Galaxy S24", "chromium", 360, 780, 3, "phone", UA.android),
  dev("fold-cover", "Galaxy Z Fold, cover screen", "chromium", 344, 882, 2.625, "phone", UA.android),
  dev("fold-open", "Galaxy Z Fold, unfolded", "chromium", 673, 841, 2.625, "tablet", UA.android),
  dev("android-390", "Chromium phone 390x844 (the site's reference width)", "chromium", 390, 844, 3, "phone", UA.android),
  dev("ipad-mini", "iPad mini (6th/7th gen)", "webkit", 744, 1133, 2, "tablet", UA.mac),
  dev("ipad-air", "iPad Air 11 / iPad 10th gen", "webkit", 820, 1180, 2, "tablet", UA.mac),
  dev("ipad-air-landscape", "iPad Air 11, landscape", "webkit", 1180, 820, 2, "tablet", UA.mac),
  dev("ipad-pro-11", "iPad Pro 11", "webkit", 834, 1194, 2, "tablet", UA.mac),
  dev("ipad-pro-13", "iPad Pro 13", "webkit", 1032, 1376, 2, "tablet", UA.mac),
  dev("macbook-1280", "MacBook Air 13 (1280x800)", "webkit", 1280, 800, 2, "laptop", UA.mac),
  dev("laptop-1366", "Windows laptop 1366x768", "chromium", 1366, 768, 1, "laptop", UA.win),
  dev("macbook-1440", "MacBook Air 13 (1440x900)", "webkit", 1440, 900, 2, "laptop", UA.mac),
  dev("macbook-pro-14", "MacBook Pro 14 (1512x982)", "webkit", 1512, 982, 2, "laptop", UA.mac),
  dev("macbook-pro-16", "MacBook Pro 16 (1728x1117)", "webkit", 1728, 1117, 2, "laptop", UA.mac),
  dev("chrome-1440", "Chrome desktop 1440x900", "chromium", 1440, 900, 1, "desktop", UA.win),
  dev("desktop-1920", "Full HD desktop 1920x1080", "chromium", 1920, 1080, 1, "desktop", UA.win),
  dev("desktop-2560", "QHD desktop 2560x1440", "chromium", 2560, 1440, 1, "desktop", UA.win),
  dev("ultrawide-3440", "Ultrawide 3440x1440", "chromium", 3440, 1440, 1, "desktop", UA.win),
];
const ofKind = (...k) => DEVICES.filter((d) => k.includes(d.kind)).map((d) => d.id);
export const PRESETS = {
  all: DEVICES.map((d) => d.id),
  phones: ofKind("phone").concat("fold-open"),
  tablets: ofKind("tablet").filter((id) => id !== "fold-open"),
  laptops: ofKind("laptop"),
  desktops: ofKind("desktop"),
  apple: DEVICES.filter((d) => d.engine === "webkit").map((d) => d.id),
  android: DEVICES.filter((d) => d.ua === UA.android).map((d) => d.id),
  // every route: 360 to 1920 in both engines
  core: ["galaxy-s24", "iphone-se", "android-390", "iphone-16-pro-max", "ipad-air", "laptop-1366", "macbook-1440", "desktop-1920"],
  // the unusual shapes: run on template representatives
  edge: ["fold-cover", "fold-open", "iphone-landscape", "ipad-air-landscape", "ipad-mini", "ipad-pro-13", "desktop-2560", "ultrawide-3440"],
  smoke: ["iphone-se", "pixel-8", "ipad-air", "macbook-1440"],
};

// ─── CLI ────────────────────────────────────────────────────────────────────
const FLAGS = new Set(["reps", "no-review", "reduced", "dpr1", "fresh", "no-retry", "summary-only", "list-devices", "build-routes", "help", "quiet", "plan", "json", "self-test"]);
const opts = {
  base: "http://localhost:3111", devices: "core", engines: "default", concurrency: 2, idle: 4000,
  "nav-timeout": 60000, "job-timeout": 150000, dwell: 140, shots: "auto", "full-max": 16000,
  anchors: 8, "min-font": 12, "max-jobs": 0, "verify-ms": 8000, "min-free-gb": 1.5, stall: 0,
};
{
  const a = process.argv.slice(2);
  for (let i = 0; i < a.length; i++) {
    if (!a[i].startsWith("--")) { console.error(`unexpected argument: ${a[i]} (see --help)`); process.exit(2); }
    const k = a[i].slice(2);
    if (FLAGS.has(k)) opts[k] = true;
    else if (k.includes("=")) opts[k.slice(0, k.indexOf("="))] = k.slice(k.indexOf("=") + 1);
    else opts[k] = a[++i];
  }
  for (const k of ["concurrency", "idle", "nav-timeout", "job-timeout", "dwell", "full-max", "anchors", "min-font", "max-jobs", "verify-ms", "min-free-gb", "stall"]) opts[k] = +opts[k];
  // the watchdog's limit: one step of a job may not stay silent longer than this (seconds)
  if (!(opts.stall > 0)) opts.stall = Math.round(opts["job-timeout"] / 1000) + 60;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const stamp = () => new Date().toTimeString().slice(0, 8);
const slugOf = (p) => (p === "/" ? "home" : p.replace(/^\/+/, "").replace(/[^a-z0-9]+/gi, "_")).slice(0, 90);

function loadPlaywright() {
  for (const b of [PW_DIR, REPO, process.cwd()]) {
    try { return createRequire(path.join(b, "noop.js"))("playwright"); } catch {}
  }
  throw new Error(`playwright not found in ${PW_DIR} (set PLAYWRIGHT_DIR)`);
}

function resolveDevices(spec, engines) {
  const out = [];
  const seen = new Set();
  for (const raw of String(spec).split(",").map((s) => s.trim()).filter(Boolean)) {
    const [name, forced] = raw.split("@");
    const ids = PRESETS[name] || [name];
    for (const id of ids) {
      const d = DEVICES.find((x) => x.id === id);
      if (!d) throw new Error(`unknown device "${id}" (--list-devices)`);
      let list = [forced || d.engine];
      if (!forced && engines === "both") list = ["chromium", "webkit"];
      else if (!forced && (engines === "chromium" || engines === "webkit")) list = [engines];
      for (const engine of list) {
        const key = `${engine}:${d.id}${opts.reduced ? "+rm" : ""}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({ ...d, engine, key, fileKey: key.replace(/[:+]/g, "_") });
      }
    }
  }
  return out;
}

// ─── Page-side code (serialised into the page; no outer references) ──────────
/**
 * 2 Oct 2026: a test click on a mailto: link in real Chrome opened the founder's
 * Mail app (tel:, sms: and whatsapp: open FaceTime, Messages and WhatsApp the same
 * way). Every audited page blocks clicks on app-opening links, and WhatsApp's web
 * hosts are aborted: tests read the href instead of following it.
 */
const APP_HOSTS = /^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//;
function noAppLinks() {
  const block = (e) => {
    const a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (a && /^(mailto|tel|sms|facetime|whatsapp):/i.test(a.getAttribute("href") || "")) e.preventDefault();
  };
  document.addEventListener("click", block, true);
  document.addEventListener("auxclick", block, true);
}

function auditInit() {
  if (window.top !== window || window.__audit) return;
  const A = (window.__audit = { phase: "load", shifts: [], lcp: null, lcpEl: null, lcpLoad: null, lcpLoadEl: null, resErrors: [], supported: {} });
  let types = [];
  try { types = PerformanceObserver.supportedEntryTypes || []; } catch (e) {}
  A.supported = { layoutShift: types.includes("layout-shift"), lcp: types.includes("largest-contentful-paint"), paint: types.includes("paint") };
  const clean = (A.clean = (s) => String(s == null ? "" : s).replace(/\s+/g, " ").trim());
  const esc = (c) => (window.CSS && CSS.escape ? CSS.escape(c) : c);
  A.sel = (el) => {
    if (el && el.nodeType === 3) el = el.parentElement;
    if (!el || el.nodeType !== 1) return null;
    const parts = [];
    for (let e = el, d = 0; e && e.nodeType === 1 && d < 4; e = e.parentElement, d++) {
      const tag = e.tagName.toLowerCase();
      if (tag === "body" || tag === "html") break;
      if (e.id) { parts.unshift(tag + "#" + esc(e.id)); break; }
      let s = tag;
      const cls = Array.from(e.classList || []).filter((c) => !/[:\[\]\/()%.]/.test(c)).slice(0, 2);
      if (cls.length) s += "." + cls.map(esc).join(".");
      const p = e.parentElement;
      if (p) {
        const same = Array.from(p.children).filter((c) => c.tagName === e.tagName);
        if (same.length > 1) s += ":nth-of-type(" + (same.indexOf(e) + 1) + ")";
      }
      parts.unshift(s);
    }
    return parts.join(" > ");
  };
  A.sec = (el) => {
    if (el && el.nodeType === 3) el = el.parentElement;
    const s = el && el.closest && el.closest("section, footer, header, aside, nav, article, [role=dialog], main");
    if (!s) return "";
    const h = s.querySelector("h1, h2, h3");
    return clean(s.getAttribute("aria-label") || (h && h.textContent) || s.id || s.tagName.toLowerCase()).slice(0, 50);
  };
  const INTERNAL = /^(InnerLayoutRouter|OuterLayoutRouter|RenderFromTemplateContext|ScrollAndFocusHandler|InnerScrollAndFocusHandler|RedirectBoundary|RedirectErrorBoundary|NotFoundBoundary|NotFoundErrorBoundary|HTTPAccessFallbackBoundary|HTTPAccessFallbackErrorBoundary|LoadingBoundary|ErrorBoundary|ErrorBoundaryHandler|GlobalError|DevRootHTTPAccessFallbackBoundary|AppRouter|Router|HotReload|ReactDevOverlay|ServerRoot|ClientPageRoot|ClientSegmentRoot|SegmentViewNode|SegmentStateProvider|SegmentViewStateNode|MetadataBoundary|ViewportBoundary|OutletBoundary|LinkComponent|Link|Image|ImageElement|Suspense|Fragment|Provider|Consumer|LazyMotion|MotionConfig)$/;
  const nameOf = (o) => {
    if (!o) return null;
    if (typeof o.name === "string" && o.type === undefined) return o.name; // server component info
    const t = o.type;
    if (!t || typeof t === "string") return null;
    if (typeof t === "function") return t.displayName || t.name || null;
    return t.displayName || (t.render && (t.render.displayName || t.render.name)) || (t.type && (t.type.displayName || t.type.name)) || null;
  };
  A.own = (el) => {
    try {
      if (el && el.nodeType === 3) el = el.parentElement;
      if (!el) return null;
      const k = Object.keys(el).find((x) => x.startsWith("__reactFiber$"));
      if (!k) return null;
      const f = el[k];
      const out = [];
      let guard = 0;
      for (let o = f && f._debugOwner; o && out.length < 3 && guard++ < 40; o = o._debugOwner || o.owner || null) {
        const n = nameOf(o);
        if (n && !INTERNAL.test(n) && out[out.length - 1] !== n) out.push(n);
      }
      if (!out.length)
        for (let r = f && f.return; r && out.length < 3 && guard++ < 80; r = r.return) {
          const n = nameOf(r);
          if (n && !INTERNAL.test(n) && out[out.length - 1] !== n) out.push(n);
        }
      return out.length ? out.join(" < ") : null;
    } catch (e) {
      return null;
    }
  };
  A.floating = () => {
    const seen = new Set(), out = [];
    const W = innerWidth, H = innerHeight;
    for (const fx of [0.05, 0.5, 0.95])
      for (const fy of [0.02, 0.25, 0.5, 0.75, 0.97])
        for (const e0 of document.elementsFromPoint(W * fx, H * fy))
          for (let a = e0; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
            const s = getComputedStyle(a);
            if (s.position !== "fixed" && s.position !== "sticky") continue;
            if (!seen.has(a)) {
              seen.add(a);
              const r = a.getBoundingClientRect();
              if (r.width > 0 && r.height > 0 && s.visibility === "visible" && parseFloat(s.opacity) > 0.05)
                out.push({ sel: A.sel(a), pos: s.position, box: [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)] });
            }
            break;
          }
    return out.slice(0, 8);
  };
  try {
    if (A.supported.layoutShift)
      new PerformanceObserver((list) => {
        for (const e of list.getEntries())
          A.shifts.push({
            v: e.value, t: Math.round(e.startTime), input: !!e.hadRecentInput, ph: A.phase,
            src: (e.sources || []).slice(0, 3).map((s) => ({
              n: s.node ? A.sel(s.node) : null,
              dy: s.previousRect && s.currentRect ? Math.round(s.currentRect.y - s.previousRect.y) : null,
              dh: s.previousRect && s.currentRect ? Math.round(s.currentRect.height - s.previousRect.height) : null,
            })),
          });
      }).observe({ type: "layout-shift", buffered: true });
  } catch (e) {}
  try {
    if (A.supported.lcp)
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          A.lcp = { t: Math.round(e.startTime), size: e.size, url: e.url ? String(e.url).slice(0, 180) : null, ph: A.phase };
          A.lcpEl = e.element || null;
          if (A.phase === "load") { A.lcpLoad = A.lcp; A.lcpLoadEl = A.lcpEl; }
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
  } catch (e) {}
  addEventListener(
    "error",
    (ev) => {
      const t = ev.target;
      if (t && t !== window && t.tagName && A.resErrors.length < 30)
        A.resErrors.push({ tag: t.tagName.toLowerCase(), src: String(t.currentSrc || t.src || t.href || "").slice(0, 200), ph: A.phase });
    },
    true,
  );
}

function collectLoad() {
  const A = window.__audit || {};
  const nav = performance.getEntriesByType("navigation")[0];
  const fcp = performance.getEntriesByName("first-contentful-paint")[0];
  let lcp = null;
  const L = A.lcpLoad || A.lcp;
  const el = A.lcpLoad ? A.lcpLoadEl : A.lcpEl;
  if (L) {
    lcp = { ...L };
    if (el && el.isConnected) {
      lcp.el = A.sel(el);
      lcp.tag = el.tagName.toLowerCase();
      lcp.text = el.tagName === "IMG" || el.tagName === "VIDEO" ? null : A.clean(el.textContent).slice(0, 60);
      lcp.own = A.own(el);
    }
  }
  return {
    supported: A.supported || {},
    timing: nav ? { ttfb: Math.round(nav.responseStart), dcl: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd) } : null,
    fcp: fcp ? Math.round(fcp.startTime) : null,
    lcp,
    mq: { hover: matchMedia("(hover: hover)").matches, coarse: matchMedia("(pointer: coarse)").matches, reduced: matchMedia("(prefers-reduced-motion: reduce)").matches },
    dpr: devicePixelRatio, iw: innerWidth, ih: innerHeight, cw: document.documentElement.clientWidth,
    floatingTop: A.floating ? A.floating() : null,
  };
}

async function scrollPass(o) {
  const A = window.__audit || {};
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const se = document.scrollingElement || document.documentElement;
  A.phase = "scroll";
  const vh = innerHeight;
  const vw = Math.min(document.documentElement.clientWidth, o.deviceW);
  const step = Math.max(160, Math.round(vh * o.step));
  const t0 = performance.now();
  let y = 0, steps = 0, maxSW = se.scrollWidth, transient = null, mid = null;
  const scan = () => {
    const out = [];
    const all = document.body.getElementsByTagName("*");
    for (let i = 0; i < all.length && out.length < 3; i++) {
      const el = all[i];
      const r = el.getBoundingClientRect();
      if (r.width < 1 || r.right <= vw + 1) continue;
      let clipped = false;
      for (let a = el.parentElement; a && a !== document.body; a = a.parentElement)
        if (getComputedStyle(a).overflowX !== "visible") { clipped = true; break; }
      if (clipped || out.some((x) => x.el.contains(el))) continue;
      out.push({ el, r: Math.round(r.right) });
    }
    return out.map((x) => ({ sel: A.sel ? A.sel(x.el) : x.el.tagName, own: A.own ? A.own(x.el) : null, r: x.r }));
  };
  for (;;) {
    y += step;
    window.scrollTo({ top: y, left: 0, behavior: "instant" });
    steps++;
    await wait(o.dwell);
    const sw = se.scrollWidth;
    if (!transient && sw > vw + 1 && sw > maxSW + 1) transient = { y: Math.round(scrollY), sw, who: scan() };
    if (sw > maxSW) maxSW = sw;
    if (!mid && scrollY + vh / 2 >= se.scrollHeight / 2) mid = A.floating ? A.floating() : null;
    if (scrollY + vh >= se.scrollHeight - 2) break;
    if (steps >= o.maxSteps || performance.now() - t0 > o.maxMs) break;
  }
  await wait(o.bottomWait);
  const height = se.scrollHeight;
  const bottom = scrollY + vh >= height - 2;
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  await wait(o.topWait);
  A.phase = "after";
  return { steps, height, bottom, maxSW, transient, floatingMid: mid, ms: Math.round(performance.now() - t0) };
}

async function pageChecks(o) {
  const t0 = performance.now();
  const L = window.__audit;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const de = document.documentElement, body = document.body;
  const se = document.scrollingElement || de;
  const vw = Math.min(de.clientWidth, o.deviceW), vh = innerHeight;
  const out = { vw, vh, iw: innerWidth, docH: se.scrollHeight, sw: se.scrollWidth, scale: window.visualViewport ? +visualViewport.scale.toFixed(3) : 1 };
  out.screens = +(out.docH / vh).toFixed(2);
  out.h1 = document.querySelectorAll("h1").length;
  const { clean, sel, sec, own } = L;
  const at = (r) => [Math.round(r.left), Math.round(r.top + scrollY)];
  const desc = (el, text) => ({ sel: sel(el), sec: sec(el), own: own(el), text: clean(text != null ? text : el.innerText || el.textContent).slice(0, 70) });
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TITLE", "META", "LINK", "HEAD", "BR", "WBR", "OPTION", "OPTGROUP", "DATALIST", "SOURCE", "TRACK", "PARAM", "NEXTJS-PORTAL", "IFRAME", "TEXTAREA", "CANVAS", "VIDEO", "AUDIO"]);

  // caches: rects and clip boxes are dropped whenever the page scrolls
  const csC = new Map();
  let rC = new Map(), chainC = new Map(), clipC = new Map();
  const effC = new Map(), blockC = new Map();
  const reset = () => { rC = new Map(); chainC = new Map(); clipC = new Map(); };
  const cs = (el) => { let s = csC.get(el); if (!s) { s = getComputedStyle(el); csC.set(el, s); } return s; };
  const rect = (el) => { let r = rC.get(el); if (!r) { r = el.getBoundingClientRect(); rC.set(el, r); } return r; };
  const eff = (el) => {
    if (!el || el === de || el.nodeType !== 1) return 1;
    let v = effC.get(el);
    if (v !== undefined) return v;
    const s = cs(el);
    v = s.display === "none" ? 0 : eff(el.parentElement) * (parseFloat(s.opacity) || 0);
    effC.set(el, v);
    return v;
  };
  const shown = (el) => cs(el).visibility === "visible" && eff(el) > 0.05;
  const deco = (el) => !!el.closest('[aria-hidden="true"],[inert]');
  const srOnly = (el) => {
    for (let e = el, i = 0; e && e !== body && i < 4; e = e.parentElement, i++) {
      const r = rect(e), s = cs(e);
      if ((r.width <= 1.5 || r.height <= 1.5) && (s.overflow !== "visible" || s.position === "absolute")) return true;
      if (s.clip === "rect(0px, 0px, 0px, 0px)" || s.clipPath === "inset(50%)") return true;
    }
    return false;
  };
  const padBox = (el) => {
    const r = rect(el);
    const kx = el.offsetWidth ? r.width / el.offsetWidth : 1, ky = el.offsetHeight ? r.height / el.offsetHeight : 1;
    const l = r.left + el.clientLeft * kx, t = r.top + el.clientTop * ky;
    return { l, t, r: el.clientWidth ? l + el.clientWidth * kx : r.right, b: el.clientHeight ? t + el.clientHeight * ky : r.bottom };
  };
  const clipOf = (el) => {
    if (clipC.has(el)) return clipC.get(el);
    const s = cs(el);
    let k = null;
    if (el.tagName === "DETAILS" && !el.open) {
      // a closed accordion hides its answer even when an animated ::details-content keeps it laid out
      const r = rect(el);
      k = { el, box: { l: r.left, t: r.top, r: r.right, b: r.bottom }, x: true, y: true, sx: false, sy: false };
    } else if (s.display !== "inline" && s.display !== "contents") {
      const cp = /paint|strict|content/.test(s.contain || "");
      const x = s.overflowX !== "visible" || cp, y = s.overflowY !== "visible" || cp;
      if (x || y) k = { el, box: padBox(el), x, y, sx: /auto|scroll/.test(s.overflowX), sy: /auto|scroll/.test(s.overflowY) };
    }
    clipC.set(el, k);
    return k;
  };
  // clip boxes that apply to el's own box, nearest first (absolute skips static ancestors, fixed escapes all)
  const chain = (el) => {
    let c = chainC.get(el);
    if (c) return c;
    const pos = cs(el).position;
    let p = el.parentElement;
    if (pos === "fixed") c = [];
    else {
      if (pos === "absolute")
        while (p && p !== body && p !== de && cs(p).position === "static" && cs(p).transform === "none") p = p.parentElement;
      if (!p || p === body || p === de) c = [];
      else {
        const k = clipOf(p);
        c = k ? [k, ...chain(p)] : chain(p);
      }
    }
    chainC.set(el, c);
    return c;
  };
  const blockOf = (el) => {
    let b = blockC.get(el);
    if (b) return b;
    b = el;
    while (b && b !== body) {
      const d = cs(b).display;
      if (d !== "inline" && d !== "contents") break;
      b = b.parentElement;
    }
    b = b || body;
    blockC.set(el, b);
    return b;
  };
  // rotation, skew or 3D perspective anywhere above: bounding boxes stop nesting, geometry is approximate
  const rotC = new Map();
  const offAxis = (st) => {
    if (st.rotate && st.rotate !== "none") return true;
    const m = /matrix(3d)?\(([^)]+)\)/.exec(st.transform || "");
    if (!m) return false;
    const v = m[2].split(",").map(parseFloat);
    return (m[1] ? [1, 2, 3, 4, 6, 7, 8, 9, 11] : [1, 2]).some((i) => Math.abs(v[i]) > 1e-4);
  };
  const rotated = (el) => {
    if (!el || el === de || el.nodeType !== 1) return false;
    let v = rotC.get(el);
    if (v === undefined) { v = offAxis(cs(el)) || rotated(el.parentElement); rotC.set(el, v); }
    return v;
  };
  // visible part of a box after every clipping ancestor and the screen's x range; null when nothing shows
  const visiblePart = (r, clips) => {
    let l = r.left, t = r.top, rr = r.right, b = r.bottom;
    for (const c of clips) { l = Math.max(l, c.box.l); rr = Math.min(rr, c.box.r); t = Math.max(t, c.box.t); b = Math.min(b, c.box.b); }
    l = Math.max(l, 0); rr = Math.min(rr, vw);
    return rr - l > 1 && b - t > 1 ? { l, t, r: rr, b } : null;
  };
  const safe = (name, fn) => { try { return fn(); } catch (e) { (out.errs ||= []).push(name + ": " + String((e && e.message) || e).slice(0, 160)); return null; } };

  // 1. Horizontal overflow and elements cut by the screen edge
  safe("overflow", () => {
    const esc = [];
    const all = body.getElementsByTagName("*");
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      if (SKIP.has(el.tagName)) continue;
      if (el instanceof SVGElement && !(el instanceof SVGSVGElement)) continue;
      const r = rect(el);
      if (r.width < 1 || r.height < 1) continue;
      if (r.right <= vw + 1 && r.left >= -1) continue;
      if (chain(el).some((c) => c.x)) continue;
      if (esc.some((x) => x.el.contains(el))) continue;
      const s = cs(el);
      esc.push({ el, fixed: s.position === "fixed", fully: r.left >= vw - 1 || r.right <= 1, vis: shown(el), l: Math.round(r.left), r: Math.round(r.right), at: at(r) });
    }
    out.overflow = { px: Math.max(0, out.sw - vw), layoutWider: innerWidth > o.deviceW + 1 };
    if (out.overflow.px > 1 || out.overflow.layoutWider)
      out.overflow.causes = esc.filter((x) => x.r > vw + 1).sort((a, b) => b.r - a.r).slice(0, 5)
        .map((x) => ({ ...desc(x.el), l: x.l, r: x.r, at: x.at, vis: x.vis, fixed: x.fixed }));
    const stick = esc.filter((x) => x.vis && !x.fully && !(x.fixed && out.overflow.layoutWider));
    out.stickingOutN = stick.length;
    out.stickingOut = stick.slice(0, 12).map((x) => ({ ...desc(x.el), l: x.l, r: x.r, at: x.at, fixed: x.fixed, deco: deco(x.el) }));
    out.offscreenN = esc.filter((x) => x.fully && !x.fixed).length;
  });

  // 2. Text. Poppins (the site font) has a 1.4 em content area with the baseline at 0.75 of it;
  //    descenders (g j p q y) reach 0.27 em below the baseline, ascenders and i/j dots 0.74 to 0.78 em
  //    above it, accents and brackets higher. Ink positions below are fractions of the line box height.
  const inkBottom = (s) => (/[gjpqy]/.test(s) ? 0.943 : /[(),;Q[\]{}|@$]/.test(s) ? 0.89 : 0.757);
  const inkTop = (s) => (/[À-ÿ([{]/.test(s) ? 0.07 : /[bdfhijklt0-9A-Z'"!?%&#]/.test(s) ? 0.2 : 0.35);
  const range = document.createRange();
  const analyzeText = (n, withLines) => {
    const res = { f: [], lines: [] };
    const p = n.parentElement;
    if (!p || SKIP.has(p.tagName) || p.closest("svg")) return res;
    if (!shown(p)) return res;
    range.selectNodeContents(n);
    const rs = range.getClientRects();
    if (!rs.length || srOnly(p)) return res;
    const ps = cs(p);
    const fs = parseFloat(ps.fontSize) || 16;
    const dec = deco(p);
    const B = blockOf(p);
    const bb = padBox(B);
    const bR = rect(B);
    const own0 = clipOf(p);
    const clips = own0 ? [own0, ...chain(p)] : chain(p);
    const yClips = clips.filter((c) => c.y && !c.sy);
    const fb = inkBottom(n.data), ft = inkTop(n.data);
    const thr = Math.max(1.5, 0.02 * fs); // below this the two engines disagree by sub-pixel rounding
    let overX = 0, cutX = false, cutY = null, hidden = 0, vis = 0, first = null;
    const folds = yClips.filter((c) => c.el.tagName === "DETAILS"); // closed accordions: hidden by design
    const cuts = clips.filter((c) => c.el.tagName !== "DETAILS");
    const yCuts = yClips.filter((c) => c.el.tagName !== "DETAILS");
    for (const r of rs) {
      if (r.width < 0.5 || r.height < 0.5) continue;
      if (folds.some((c) => r.bottom <= c.box.t + 0.5 || r.top >= c.box.b - 0.5)) continue;
      if (!first) first = r;
      const ox = Math.max(r.right - bb.r, bb.l - r.left);
      if (ox > overX) overX = ox;
      if (ox > 2 && (r.right > vw + 1 || r.left < -1 || cuts.some((c) => c.x && !c.sx && (r.right > c.box.r + 1 || r.left < c.box.l - 1)))) cutX = true;
      let out1 = false;
      for (const c of yCuts) {
        if (r.bottom <= c.box.t + 0.5 || r.top >= c.box.b - 0.5) { out1 = true; break; }
        const cb = r.top + r.height * fb - c.box.b, ct = c.box.t - (r.top + r.height * ft);
        const cut = Math.max(cb, ct);
        if (cut > thr && (!cutY || cut > cutY.by)) {
          // the container cuts the text's whole block (bleeding art, a card too short) or only the glyphs
          const boxOut = c.el !== B && (bR.bottom > c.box.b + 1 || bR.top < c.box.t - 1);
          cutY = { kind: boxOut ? "cut-box" : cb >= ct ? "cut-bottom" : "cut-top", by: Math.round(cut), clipper: c.el, r };
        }
      }
      if (out1) { hidden++; continue; }
      vis++;
      if (withLines && !dec) {
        const v = visiblePart(r, clips);
        if (v) {
          const q = r.height * 0.25; // middle band of the line: where the letters are
          const tt = Math.max(v.t, r.top + q), bt = Math.min(v.b, r.bottom - q);
          if (bt - tt > 1 && v.r - v.l > 3) res.lines.push({ B, l: v.l + 1, r: v.r - 1, t: tt, b: bt });
        }
      }
    }
    const text = n.data;
    const rot = rotated(p);
    const extra = rot ? { approx: "rotated or 3D transform" } : {};
    // what counts as an issue: visible cuts of real-size text; aria-hidden art only when its glyphs are cut;
    // under a rotation or 3D tilt the boxes are approximate, so those findings are info only
    if (overX > 2) {
      const count = !rot && (cutX ? !dec || fs >= 9 : overX > 8 && fs >= 10 && !dec);
      res.f.push({ kind: cutX ? "cut-x" : "spill-x", by: Math.round(overX), fs, ...desc(B, text), at: first ? at(first) : null, deco: dec, count, ...extra, _el: B });
    }
    if (cutY) res.f.push({ kind: cutY.kind, by: cutY.by, fs, clipper: sel(cutY.clipper), ...desc(p, text), at: at(cutY.r), deco: dec, count: !rot && (cutY.kind === "cut-box" ? !dec : fs >= 9), ...extra, _el: B });
    if (hidden && vis) res.f.push({ kind: "hidden-lines", lines: hidden + "/" + (hidden + vis), fs, ...desc(p, text), at: first ? at(first) : null, deco: dec, count: !rot && !dec, ...extra, _el: B });
    res.fs = fs; res.dec = dec; res.p = p; res.B = B; res.vis = vis; res.first = first;
    return res;
  };
  // overlap of line bands from two different blocks; returns the first overlap box per block pair
  const overlapPairs = (ls) => {
    ls.sort((a, b) => a.t - b.t);
    const pairs = [];
    for (let i = 0; i < ls.length; i++) {
      const a = ls[i];
      for (let j = i + 1; j < ls.length && ls[j].t < a.b; j++) {
        const c = ls[j];
        if (c.B === a.B || a.B.contains(c.B) || c.B.contains(a.B)) continue;
        const l = Math.max(a.l, c.l), r = Math.min(a.r, c.r), t = Math.max(a.t, c.t), b = Math.min(a.b, c.b);
        if (r - l < 4 || b - t < 2) continue;
        const amin = Math.min((a.r - a.l) * (a.b - a.t), (c.r - c.l) * (c.b - c.t));
        if ((r - l) * (b - t) < 0.3 * amin) continue;
        if (pairs.some((p) => (p.a === a.B && p.b === c.B) || (p.a === c.B && p.b === a.B))) continue;
        pairs.push({ a: a.B, b: c.B, box: { l, t, r, b } });
        if (pairs.length >= 25) return pairs;
      }
    }
    return pairs;
  };
  const bgAlpha = (c) => {
    if (!c || c === "transparent") return 0;
    let m = c.match(/\/\s*([\d.]+)(%?)\s*\)$/);
    if (m) return m[2] ? parseFloat(m[1]) / 100 : parseFloat(m[1]);
    m = c.match(/^rgba\((?:[^,]+,){3}\s*([\d.]+)\)/);
    return m ? parseFloat(m[1]) : 1;
  };
  // Is one text painted over by what sits between the two in paint order (stacked panels, slides)?
  // Hit test with pointer-events forced on, then multiply how much light each layer between them
  // lets through: coverage (background alpha, image, replaced element) x its own opacity chain.
  const occluded = (A, Bb, x, y) => {
    const st = document.createElement("style");
    st.textContent = "*,*::before,*::after{pointer-events:auto!important}";
    document.head.appendChild(st);
    let stack = [];
    try { stack = document.elementsFromPoint(x, y); } finally { st.remove(); }
    const ia = stack.findIndex((e) => e === A || A.contains(e)), ib = stack.findIndex((e) => e === Bb || Bb.contains(e));
    if (ia < 0 || ib < 0) return "not-hit";
    const lower = ia < ib ? Bb : A;
    let pass = 1;
    for (let k = Math.min(ia, ib); k < Math.max(ia, ib) && pass >= 0.3; k++) {
      const e = stack[k];
      if (e.contains(lower)) continue; // ancestors of the lower text paint beneath it
      const s = getComputedStyle(e);
      let cover = Math.max(bgAlpha(s.backgroundColor), s.backgroundImage !== "none" ? 0.9 : 0, /^(IMG|VIDEO|CANVAS|PICTURE|IFRAME|svg)$/i.test(e.tagName) ? 1 : 0, s.backdropFilter && s.backdropFilter !== "none" ? 0.8 : 0);
      if (!cover) continue;
      for (let a = e; a && !a.contains(lower); a = a.parentElement) cover *= parseFloat(getComputedStyle(a).opacity) || 0;
      pass *= 1 - cover;
    }
    return pass < 0.3 ? "occluded" : "visible";
  };

  const cands = [];
  const small = new Map();
  const seenB = new Set();
  const blockFindings = [];
  let textNodes = 0;
  safe("text", () => {
    const lines = [];
    const tw = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      if (!/\S/.test(n.data)) continue;
      const res = analyzeText(n, true);
      if (!res.p || !res.vis) continue;
      textNodes++;
      for (const l of res.lines) lines.push(l);
      if (res.f.length) cands.push({ type: "text", n, kinds: res.f, y: res.first.top + scrollY });
      if (res.fs < o.minFont && !res.dec) {
        const k = res.fs + "|" + sec(res.p);
        const e = small.get(k) || { fs: res.fs, sec: sec(res.p), sample: clean(n.data).slice(0, 40), sel: sel(res.p), n: 0 };
        e.n++;
        small.set(k, e);
      }
      const B = res.B;
      if (!seenB.has(B)) {
        seenB.add(B);
        const bs = cs(B);
        if (bs.textOverflow === "ellipsis" && B.scrollWidth > B.clientWidth + 1) blockFindings.push({ kind: "ellipsis", ...desc(B), at: at(rect(B)), deco: deco(B), count: !deco(B), _el: B });
        const lc = bs.webkitLineClamp || bs.getPropertyValue("-webkit-line-clamp");
        if (lc && lc !== "none" && B.scrollHeight > B.clientHeight + 1) blockFindings.push({ kind: "line-clamp", lines: lc, ...desc(B), at: at(rect(B)), deco: deco(B), count: !deco(B), _el: B });
      }
    }
    for (const pr of overlapPairs(lines)) cands.push({ type: "pair", a: pr.a, b: pr.b, y: pr.box.t + scrollY });
  });
  out.textNodes = textNodes;
  out.smallText = [...small.values()].sort((a, b) => b.n - a.n).slice(0, 10);

  // 3. Verify every candidate in view: scroll it to 35% of the screen, let scroll scenes and
  //    animations settle, measure again. Kept only if it is still there; overlaps also need both
  //    texts to be visible at the overlap (not covered by an opaque panel between them).
  const textClip = [];
  const overlaps = [];
  const vstat = { cands: cands.length, kept: 0, dropped: 0, occluded: 0, offscreen: 0, unverified: 0 };
  const topOf = (c) => {
    if (c.type === "text") {
      if (!c.n.isConnected) return null;
      range.selectNodeContents(c.n);
      const r = range.getBoundingClientRect();
      return r.height ? r.top : null;
    }
    if (!c.a.isConnected || !c.b.isConnected) return null;
    const r = c.a.getBoundingClientRect();
    return r.height ? r.top : null;
  };
  const linesOf = (B) => {
    const ls = [];
    const tw = document.createTreeWalker(B, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      if (!/\S/.test(n.data)) continue;
      for (const l of analyzeText(n, true).lines) if (l.B === B) ls.push(l);
    }
    return ls;
  };
  const measurePair = (c) => {
    const pr = overlapPairs([...linesOf(c.a), ...linesOf(c.b)])[0];
    if (!pr) return { state: "dropped" };
    const cx = (pr.box.l + pr.box.r) / 2, cy = (pr.box.t + pr.box.b) / 2;
    const hit = cy > 0 && cy < vh ? occluded(c.a, c.b, cx, cy) : "visible";
    if (hit !== "visible") return { state: "occluded" };
    const da = deco(c.a), db = deco(c.b), rot = rotated(c.a) || rotated(c.b);
    return {
      state: "visible",
      f: { a: { ...desc(c.a), deco: da }, b: { ...desc(c.b), deco: db }, w: Math.round(pr.box.r - pr.box.l), h: Math.round(pr.box.b - pr.box.t), at: [Math.round(cx), Math.round(cy + scrollY)], deco: da || db, count: !(da || db) && !rot, ...(rot ? { approx: "rotated or 3D transform" } : {}) },
    };
  };
  const remeasure = (c) => {
    if (c.type === "text") {
      const again = analyzeText(c.n, false).f;
      const keep = c.kinds.map((f) => again.find((g) => g.kind === f.kind)).filter(Boolean);
      if (keep.length) { textClip.push(...keep); c.state = "kept"; } else c.state = "dropped";
      return;
    }
    const m = measurePair(c);
    if (m.state === "visible") { c.look1 = m.f; c.state = "look1"; } else c.state = m.state;
  };
  if (cands.length) {
    cands.sort((a, b) => a.y - b.y);
    const tEnd = performance.now() + o.verifyMs;
    for (const c of cands) {
      if (c.state) continue;
      if (performance.now() > tEnd) { c.state = "unverified"; continue; }
      for (let attempt = 0; attempt < 2 && !c.state; attempt++) {
        const t = topOf(c);
        if (t == null) { c.state = "dropped"; break; }
        window.scrollTo({ top: Math.max(0, scrollY + t - vh * 0.35), left: 0, behavior: "instant" });
        await wait(o.settle);
        reset();
        for (const d of cands) {
          if (d.state) continue;
          const td = topOf(d);
          if (td == null) { d.state = "dropped"; continue; }
          if (td < 0 || td > vh - 4) continue;
          safe("verify", () => remeasure(d));
          if (!d.state) d.state = "dropped";
        }
        // overlaps need a second look after a small scroll: scroll-scrubbed stacks change, real overlaps stay
        const once = cands.filter((d) => d.state === "look1");
        if (once.length) {
          window.scrollTo({ top: scrollY + Math.round(vh * 0.12), left: 0, behavior: "instant" });
          await wait(o.settle);
          reset();
          for (const d of once) {
            const td = topOf(d);
            const m = td == null || td < 0 || td > vh - 4 ? { state: "visible", f: d.look1 } : safe("verify2", () => measurePair(d)) || { state: "dropped" };
            if (m.state === "visible") { overlaps.push(m.f); d.state = "kept"; } else d.state = m.state;
          }
        }
      }
      if (!c.state) c.state = "offscreen";
    }
    for (const c of cands) vstat[c.state] = (vstat[c.state] || 0) + 1;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    await wait(o.topWait);
    reset();
  }
  for (const f of blockFindings) textClip.push(f);
  // one finding per element: the most specific kind wins, the others are listed in "also"
  const RANK = ["ellipsis", "line-clamp", "hidden-lines", "cut-box", "cut-x", "cut-bottom", "cut-top", "spill-x"];
  const byEl = new Map();
  for (const f of textClip.sort((a, b) => RANK.indexOf(a.kind) - RANK.indexOf(b.kind))) {
    const g = byEl.get(f._el);
    if (!g) byEl.set(f._el, f);
    else if (g.kind !== f.kind && !(g.also || []).includes(f.kind)) { (g.also ||= []).push(f.kind); g.count = g.count || f.count; }
  }
  out.textClip = [...byEl.values()].sort((a, b) => (b.count ? 1 : 0) - (a.count ? 1 : 0)).slice(0, 25).map(({ _el, ...f }) => f);
  out.overlaps = overlaps.slice(0, 10);
  out.verify = vstat;

  // 4. Tap targets and inputs (touch devices)
  if (o.touch)
    safe("tap", () => {
      const ISEL = "a[href], button, input:not([type=hidden]), select, textarea, summary, label[for], [role=button], [role=link], [role=tab], [role=menuitem], [role=switch], [role=checkbox], [role=radio], [role=option]";
      const groups = new Map();
      let total = 0, inline = 0, hiddenDup = 0, under44 = 0, under24 = 0;
      for (const el of document.querySelectorAll(ISEL)) {
        const r = rect(el);
        if (r.width < 2 || r.height < 2) continue;
        if (!shown(el) || el.disabled || cs(el).pointerEvents === "none") continue;
        if (deco(el)) { hiddenDup++; continue; }
        if (srOnly(el)) continue;
        if (r.bottom < -2000 || r.right < 0 || r.left > vw) continue; // parked off-screen (skip links, rail items out of view)
        if (el.parentElement && el.parentElement.closest(ISEL)) continue; // nested: the outer one is the target
        const fold = el.closest("details:not([open])");
        if (fold && !el.closest("summary")) { const fr = rect(fold); if (r.top >= fr.bottom - 1 || r.bottom <= fr.top + 1) continue; } // folded away
        total++;
        const s = cs(el);
        if (el.tagName === "A" && s.display === "inline") {
          const blk = blockOf(el);
          if (clean(blk.textContent).length > clean(el.textContent).length + 12) { inline++; continue; }
        }
        let l = r.left, t = r.top, rr = r.right, b = r.bottom, pseudo = false;
        if (s.position !== "static")
          for (const ps of ["::before", "::after"]) {
            const q = getComputedStyle(el, ps);
            if (q.content === "none" || q.content === "normal" || q.position !== "absolute") continue;
            const L0 = parseFloat(q.left), T0 = parseFloat(q.top), W0 = parseFloat(q.width), H0 = parseFloat(q.height);
            if ([L0, T0, W0, H0].every(Number.isFinite)) {
              const pl = r.left + el.clientLeft + L0, pt = r.top + el.clientTop + T0;
              l = Math.min(l, pl); t = Math.min(t, pt); rr = Math.max(rr, pl + W0); b = Math.max(b, pt + H0);
              pseudo = true;
            }
          }
        const w = rr - l, h = b - t;
        if (Math.min(w, h) >= 43.5) continue;
        under44++;
        if (Math.min(w, h) < 23.5) under24++;
        const label = clean(el.getAttribute("aria-label") || el.textContent || el.getAttribute("title") || el.getAttribute("placeholder") || el.tagName).slice(0, 40);
        const k = label + "|" + Math.round(w) + "x" + Math.round(h) + "|" + sec(el);
        const g = groups.get(k) || { label, w: Math.round(w), h: Math.round(h), n: 0, pseudo, sec: sec(el), sel: sel(el), own: own(el), href: (el.getAttribute("href") || "").slice(0, 80), at: at(r) };
        g.n++;
        groups.set(k, g);
      }
      out.tap = { total, inline, hiddenDup, under44, under24, items: [...groups.values()].sort((a, b) => a.at[1] - b.at[1]).slice(0, 30) };
      out.inputs = [...document.querySelectorAll("input:not([type=hidden]):not([type=checkbox]):not([type=radio]):not([type=submit]):not([type=button]), select, textarea")]
        .filter((el) => rect(el).width > 1 && shown(el) && parseFloat(cs(el).fontSize) < 15.5)
        .map((el) => ({ sel: sel(el), fs: parseFloat(cs(el).fontSize), name: el.getAttribute("name") || el.type }))
        .slice(0, 10);
    });

  // 5. Images and videos
  safe("media", () => {
    const img = { total: 0, failed: [], pending: [], noDims: [], zero: [], distorted: [], oversized: [] };
    for (const im of document.images) {
      img.total++;
      const src = (im.currentSrc || im.src || "").slice(0, 180);
      const r = rect(im);
      const s = cs(im);
      const onPage = r.width > 0 && r.height > 0 && shown(im);
      const showing = onPage && !!visiblePart(r, chain(im));
      const svg = /\.svg(\?|$)/i.test(src) || src.startsWith("data:image/svg");
      if (im.complete && im.naturalWidth === 0 && src && !svg) img.failed.push({ src, sel: sel(im), sec: sec(im), at: at(r) });
      else if (!im.complete && showing) img.pending.push({ src, sel: sel(im), loading: im.loading, at: at(r) });
      if (!im.hasAttribute("width") && !im.hasAttribute("height") && !/absolute|fixed/.test(s.position) && s.aspectRatio === "auto" && onPage)
        img.noDims.push({ src, sel: sel(im) });
      if (im.complete && im.naturalWidth > 0 && s.display !== "none" && s.visibility === "visible" && (r.width < 1 || r.height < 1) && eff(im) > 0.05 && !deco(im))
        img.zero.push({ src, sel: sel(im) });
      if (showing && im.complete && im.naturalWidth > 0 && !svg) {
        const need = r.width * devicePixelRatio;
        if (im.naturalWidth > need * 2 && im.naturalWidth - need > 300) img.oversized.push({ src, natural: im.naturalWidth, box: Math.round(r.width), x: +(im.naturalWidth / need).toFixed(1) });
      }
      if (showing && im.complete && im.naturalWidth > 0 && s.objectFit === "fill" && r.width > 24 && r.height > 24 && !svg) {
        const k = r.width / r.height / (im.naturalWidth / im.naturalHeight);
        if (Math.abs(k - 1) > 0.06) img.distorted.push({ src, sel: sel(im), k: +k.toFixed(2) });
      }
    }
    img.oversizedN = img.oversized.length;
    img.oversized.sort((a, b) => b.x - a.x);
    for (const k of ["failed", "pending", "noDims", "zero", "distorted", "oversized"]) img[k] = img[k].slice(0, 12);
    out.images = img;
    const vid = { total: 0, errors: [], playing: 0, poster: 0 };
    for (const v of document.querySelectorAll("video")) {
      vid.total++;
      const src = (v.currentSrc || v.src || (v.querySelector("source") || {}).src || "").slice(0, 180);
      if (!v.paused) vid.playing++;
      if (v.poster) vid.poster++;
      if (v.error || (v.networkState === 3 && src))
        vid.errors.push({ src, code: v.error ? v.error.code : null, msg: v.error ? String(v.error.message || "").slice(0, 120) : "NETWORK_NO_SOURCE", sel: sel(v), sec: sec(v) });
    }
    vid.errors = vid.errors.slice(0, 10);
    out.videos = vid;
  });

  // 6. Fonts
  safe("fonts", () => {
    const faces = [...document.fonts].map((f) => ({ fam: f.family.replace(/["']/g, ""), w: f.weight, s: f.style, st: f.status }));
    const loaded = new Set(faces.filter((f) => f.st === "loaded").map((f) => f.fam));
    const declared = new Set(faces.map((f) => f.fam));
    const first = (el) => (el ? cs(el).fontFamily.split(",")[0].replace(/["']/g, "").trim() : null);
    const ok = (fam) => (fam == null ? null : declared.has(fam) ? loaded.has(fam) : true); // system fonts always render
    const h1 = document.querySelector("h1");
    out.fonts = {
      status: document.fonts.status, faces: faces.length, loaded: [...loaded].slice(0, 8),
      failed: faces.filter((f) => f.st === "error").slice(0, 8),
      body: first(body), bodyLoaded: ok(first(body)),
      h1: first(h1), h1Loaded: h1 ? ok(first(h1)) : null,
    };
  });
  // Next dev tools badge: data-error="true" when the dev server has issues for this page
  const portal = document.querySelector("nextjs-portal");
  const sr = portal && portal.shadowRoot;
  if (sr && sr.querySelector('[data-error="true"], [data-nextjs-dialog]')) {
    const cnt = sr.querySelector("[data-issues-count]");
    out.devIssues = clean((cnt && cnt.textContent) || "error") || "error";
  }
  out.ms = Math.round(performance.now() - t0);
  return out;
}

async function anchorCheck(o) {
  const A = window.__audit;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = { links: 0, targets: 0, checked: 0, atTop: 0, missing: [], covered: [], shortMargin: [], chromeH: 0 };
  const targets = new Map();
  for (const a of document.querySelectorAll('a[href*="#"]')) {
    let u;
    try { u = new URL(a.getAttribute("href"), location.href); } catch (e) { continue; }
    if (u.origin !== location.origin || u.pathname !== location.pathname || u.hash.length < 2) continue;
    out.links++;
    let id = u.hash.slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    const t = document.getElementById(id);
    if (!t) { if (out.missing.length < 10 && !out.missing.includes(id)) out.missing.push(id); continue; }
    if (!targets.has(id)) targets.set(id, t);
  }
  out.targets = targets.size;
  if (!targets.size) return out;
  const fixedAt = (x, y) => {
    for (const e of document.elementsFromPoint(x, y))
      for (let a = e; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
        const p = getComputedStyle(a).position;
        if (p === "fixed" || p === "sticky") return a;
      }
    return null;
  };
  window.scrollTo({ top: 0, behavior: "instant" });
  await wait(250);
  for (const fx of [0.1, 0.5, 0.9]) {
    const f = fixedAt(innerWidth * fx, 3);
    if (!f) continue;
    const r = f.getBoundingClientRect();
    if (r.top <= 1 && r.height < innerHeight * 0.5) out.chromeH = Math.max(out.chromeH, Math.round(r.bottom));
  }
  const spt = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  for (const [id, t] of targets) {
    if (out.checked >= o.max) break;
    out.checked++;
    const smt = parseFloat(getComputedStyle(t).scrollMarginTop) || 0;
    if (smt + spt < out.chromeH - 1) out.shortMargin.push({ id, margin: Math.round(smt + spt), header: out.chromeH });
    window.scrollTo({ top: 0, behavior: "instant" });
    await wait(40);
    t.scrollIntoView({ block: "start", behavior: "instant" });
    await wait(o.settle);
    if (scrollY < 1) { out.atTop++; continue; } // target at the top of the page (skip link to #main): nothing to jump to
    const r = t.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= innerHeight) continue;
    const y = Math.max(1, Math.min(innerHeight - 2, r.top + Math.min(6, r.height / 2)));
    for (const x0 of [r.left + 6, (r.left + r.right) / 2, r.right - 6]) {
      const x = Math.max(1, Math.min(innerWidth - 2, x0));
      const top = document.elementFromPoint(x, y);
      if (!top || t.contains(top) || top.contains(t)) continue;
      const f = fixedAt(x, y);
      if (f && !f.contains(t)) {
        const fr = f.getBoundingClientRect();
        out.covered.push({ id, targetTop: Math.round(r.top), by: A.sel(f), barBottom: Math.round(fr.bottom), over: Math.round(fr.bottom - r.top) });
        break;
      }
    }
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  await wait(120);
  return out;
}

// ─── Node side ──────────────────────────────────────────────────────────────
const shortUrl = (u, base) => {
  const s = String(u);
  return (s.startsWith(base) ? s.slice(base.length) || "/" : s).slice(0, 180);
};
function bump(map, k) { map.set(k, (map.get(k) || 0) + 1); }
let warnedDisk = false;
function diskFreeGB(dir) {
  try { const st = fs.statfsSync(dir); return (st.bavail * st.bsize) / 1e9; } catch { return null; }
}
// The harness never sends input, but Chromium's mobile emulation reports a synthetic input at
// load (lastInputTime ~30-90 ms), which marks early shifts hadRecentInput. So every shift counts;
// cls.inputMarked says how many Chromium would have dropped.
function clsOf(shifts) {
  let max = 0, cur = 0, start = -1, prev = -1;
  for (const s of shifts) {
    if (prev >= 0 && s.t - prev < 1000 && s.t - start < 5000) cur += s.v;
    else { cur = s.v; start = s.t; }
    prev = s.t;
    if (cur > max) max = cur;
  }
  return +max.toFixed(4);
}

async function waitForServer(base, maxMs = 90000, tick = () => {}) {
  const t0 = Date.now();
  while (Date.now() - t0 < maxMs) {
    tick();
    try {
      const r = await fetch(base + "/robots.txt", { signal: AbortSignal.timeout(8000) });
      if (r.status < 500) return true;
    } catch {}
    await sleep(3000);
  }
  return false;
}

// ─── Hang protection ────────────────────────────────────────────────────────
// A page that timed out mid-navigation, or lost its execution context to a reload, can wedge
// Playwright: page.close(), context.close() or newPage() then never settle, and the chunk sat
// idle until something killed it (1 Oct 2026: about 4 chunks of 25 in one re-verify run). So
// every Playwright call outside the job's own time limit has a limit of its own, a context is
// never reused after an error, and a watchdog (--stall) kills a wedged browser (see main()).
/** Resolves true once `p` settles (either way), false if it is still pending after `ms`. */
function settle(p, ms) {
  return new Promise((resolve) => {
    const t = setTimeout(() => resolve(false), ms);
    Promise.resolve(p).then(() => { clearTimeout(t); resolve(true); }, () => { clearTimeout(t); resolve(true); });
  });
}
/** `p`, or an error marked `wedged` when it is still pending after `ms`. */
function withTimeout(p, ms, what) {
  let t;
  const limit = new Promise((_, reject) => {
    t = setTimeout(() => reject(Object.assign(new Error(`${what} still pending after ${Math.round(ms / 1000)} s`), { wedged: true })), ms);
  });
  return Promise.race([p, limit]).finally(() => clearTimeout(t));
}
/** The browsers this process launched: Playwright spawns each as a direct child, as its own
 * process group, so a SIGKILL to the group takes its renderers along (Playwright's own kill). */
function browserPids() {
  try {
    const out = execFileSync("ps", ["-A", "-o", "pid=,ppid=,command="], { encoding: "utf8", timeout: 5000 });
    return out.split("\n").map((l) => l.trim().match(/^(\d+)\s+(\d+)\s+(.*)$/))
      .filter((m) => m && +m[2] === process.pid && /chrom|webkit|playwright|minibrowser|pw_run/i.test(m[3]))
      .map((m) => +m[1]);
  } catch { return []; }
}
function killBrowsers(why) {
  const pids = browserPids();
  for (const pid of pids) { try { process.kill(-pid, "SIGKILL"); } catch { try { process.kill(pid, "SIGKILL"); } catch {} } }
  console.log(`${stamp()} harness: ${why}; killed browser ${pids.length ? "pid " + pids.join(", ") : "(no browser process found)"}`);
  return pids.length;
}
const CONN_ERR = /ECONNREFUSED|CONNECTION_REFUSED|ECONNRESET|EMPTY_RESPONSE|CONNECTION_RESET|Could not connect|connection refused|NS_ERROR_CONNECTION|Connection closed/i;
// The supervised dev server restarts itself under memory pressure ("approaching the used memory
// threshold"); a job that overlapped a restart shows lost connections, a dead HMR socket or chunk
// load errors. Such a job is re-run, never reported as page errors.
const HICCUP = /Could not connect to the server|network connection was lost|ERR_CONNECTION_REFUSED|ERR_CONNECTION_RESET|ERR_EMPTY_RESPONSE|ERR_NETWORK_CHANGED|ECONNREFUSED|ChunkLoadError|_next\/webpack-hmr|NS_ERROR_CONNECTION_REFUSED|NS_ERROR_NET_RESET|Importing a module script failed/i;
function hiccupOf(rec) {
  const msgs = [...((rec.net && rec.net.failed) || []).map((f) => f.e), ...((rec.console && rec.console.errors) || []).map((e) => e.m), ...(rec.pageErrors || []).map((e) => e.m)];
  return msgs.find((m) => HICCUP.test(m)) || null;
}

async function runJob(ctx, job, run) {
  const { d, route } = job;
  const base = opts.base.replace(/\/$/, "");
  const rec = {
    key: job.key, path: route.path, family: route.family || null, template: route.template || null, rep: !!route.rep,
    expect: route.expect || 200, device: d.id, engine: d.engine, dkey: d.key, label: d.label, kind: d.kind,
    vp: { w: d.w, h: d.h, dpr: opts.dpr1 ? 1 : d.dpr }, touch: d.touch, reduced: !!opts.reduced, at: new Date().toISOString(),
  };
  const t0 = Date.now();
  // beats tell the watchdog which step is running; a job that already lost its race stays quiet
  let live = true;
  const beat = (step) => { if (live && run.beat) run.beat(step); };
  beat("newPage");
  const page = await withTimeout(ctx.newPage(), 30000, "newPage");
  const cons = new Map(), perr = new Map();
  let warnings = 0;
  const net = { bad: [], failed: [], aborted: 0 };
  const bytes = {};
  page.on("console", (m) => {
    const t = m.type();
    if (t === "error") bump(cons, m.text().replace(/\s+/g, " ").slice(0, 260));
    else if (t === "warning") warnings++;
  });
  page.on("pageerror", (e) => bump(perr, String((e && e.message) || e).replace(/\s+/g, " ").slice(0, 260)));
  page.on("response", (r) => {
    const s = r.status();
    const type = r.request().resourceType();
    if (s >= 400 && net.bad.length < 30 && r.url() !== base + route.path) net.bad.push({ s, u: shortUrl(r.url(), base), t: type });
    const len = +(r.headers()["content-length"] || 0);
    if (len) bytes[type] = (bytes[type] || 0) + len;
  });
  page.on("requestfailed", (r) => {
    const e = (r.failure() && r.failure().errorText) || "";
    if (/ABORTED|cancel|NS_BINDING_ABORTED|Load request cancelled/i.test(e)) net.aborted++;
    else if (net.failed.length < 20) net.failed.push({ e: e.slice(0, 80), u: shortUrl(r.url(), base), t: r.resourceType() });
  });
  let tid;
  const work = (async () => {
    const url = base + route.path;
    let resp = null, tries = 0;
    for (;;) {
      try {
        beat("goto");
        resp = await page.goto(url, { waitUntil: "load", timeout: opts["nav-timeout"] });
        if (resp && resp.status() >= 500 && tries < 1) { tries++; await sleep(3000); continue; }
        break;
      } catch (e) {
        if (++tries <= 2 && CONN_ERR.test(String(e.message))) { await waitForServer(base, 90000, () => beat("waitForServer")); continue; }
        throw e;
      }
    }
    rec.status = resp ? resp.status() : null;
    rec.final = shortUrl(page.url(), base);
    rec.tries = tries;
    const tNav = Date.now();
    rec.ms = { nav: tNav - t0 };
    beat("load metrics");
    await page.waitForLoadState("networkidle", { timeout: opts.idle }).catch(() => { rec.idleCapped = true; });
    const hasInit = await page.evaluate(() => !!window.__audit).catch(() => false);
    if (!hasInit) { await page.evaluate(auditInit); rec.lateInit = true; }
    rec.fonts0 = await page.evaluate(() => Promise.race([document.fonts.ready.then(() => document.fonts.status), new Promise((r) => setTimeout(() => r("timeout"), 2500))])).catch(() => null);
    const m0 = await page.evaluate(collectLoad);
    Object.assign(rec, { supported: m0.supported, timing: m0.timing, fcp: m0.fcp, lcp: m0.lcp, mq: m0.mq, floatingTop: m0.floatingTop });
    rec.env = { dpr: m0.dpr, iw: m0.iw, ih: m0.ih, cw: m0.cw };
    beat("scroll pass");
    rec.scroll = await page.evaluate(scrollPass, { deviceW: d.w, step: 0.85, dwell: opts.dwell, maxSteps: 90, maxMs: 30000, bottomWait: 500, topWait: 600 });
    // lazy images that started during the pass get a short grace period
    await page.evaluate(async () => {
      const t = performance.now();
      while (performance.now() - t < 3000) {
        const pend = [...document.images].filter((i) => !i.complete && i.getBoundingClientRect().width > 0);
        if (!pend.length) return;
        await new Promise((r) => setTimeout(r, 200));
      }
    }).catch(() => {});
    beat("page checks");
    rec.checks = await page.evaluate(pageChecks, { deviceW: d.w, touch: d.touch, minFont: opts["min-font"], verifyMs: opts["verify-ms"], settle: 350, topWait: 500 });
    const sh = await page.evaluate(() => {
      const A = window.__audit;
      return { shifts: A.shifts, resErrors: A.resErrors, supported: A.supported };
    });
    const loadS = sh.shifts.filter((s) => s.ph === "load"), scrollS = sh.shifts.filter((s) => s.ph === "scroll");
    if (sh.supported.layoutShift) {
      const src = new Map();
      for (const s of [...loadS, ...scrollS]) for (const x of s.src) if (x.n) src.set(x.n, (src.get(x.n) || 0) + s.v / Math.max(1, s.src.length));
      rec.cls = {
        load: +loadS.reduce((a, s) => a + s.v, 0).toFixed(4),
        scroll: +scrollS.reduce((a, s) => a + s.v, 0).toFixed(4),
        value: clsOf([...loadS, ...scrollS]),
        n: loadS.length + scrollS.length,
        inputMarked: [...loadS, ...scrollS].filter((x) => x.input).length,
        top: [...src.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).map(([n, v]) => ({ n, v: +v.toFixed(4) })),
        big: [...loadS, ...scrollS].sort((a, b) => b.v - a.v).slice(0, 3).map((x) => ({ v: +x.v.toFixed(4), t: x.t, ph: x.ph, src: x.src })),
      };
    } else rec.cls = null;
    rec.resErrors = sh.resErrors;
    // screenshots (skipped while the disk is nearly full: this Mac is shared by many agents)
    const freeGB = diskFreeGB(run.out);
    const lowDisk = freeGB != null && freeGB < opts["min-free-gb"];
    if (lowDisk && !warnedDisk) { warnedDisk = true; console.log(`${stamp()} WARNING: ${freeGB.toFixed(1)} GB free, below --min-free-gb ${opts["min-free-gb"]}: screenshots are skipped until space is freed`); }
    const wantFull = !lowDisk && (opts.shots === "full" || (opts.shots === "auto" && route.rep));
    const wantView = !lowDisk && opts.shots !== "none";
    if (lowDisk) rec.shots = { skipped: `low disk (${freeGB.toFixed(1)} GB free)` };
    if (wantView || wantFull) {
      beat("screenshots");
      const dir = path.join(run.out, "shots", d.fileKey);
      fs.mkdirSync(dir, { recursive: true });
      rec.shots = {};
      if (wantView) {
        const f = path.join(dir, slugOf(route.path) + ".jpg");
        await page.screenshot({ path: f, type: "jpeg", quality: 70, scale: "css", timeout: 20000 }).then(() => { rec.shots.view = path.relative(run.out, f); }).catch((e) => { rec.shots.viewErr = String(e.message).slice(0, 120); });
      }
      if (wantFull) {
        const f = path.join(dir, slugOf(route.path) + ".full.jpg");
        const docH = rec.checks && rec.checks.docH ? rec.checks.docH : 0;
        const o = { path: f, type: "jpeg", quality: 70, scale: "css", fullPage: true, timeout: 45000 };
        if (docH > opts["full-max"]) { o.clip = { x: 0, y: 0, width: d.w, height: opts["full-max"] }; rec.shots.fullCapped = true; }
        await page.screenshot(o).then(() => { rec.shots.full = path.relative(run.out, f); }).catch((e) => { rec.shots.fullErr = String(e.message).slice(0, 120); });
      }
    }
    beat("anchors");
    if (opts.anchors > 0) rec.anchors = await page.evaluate(anchorCheck, { max: opts.anchors, settle: 320 });
    rec.ms.total = Date.now() - t0;
  })();
  work.catch(() => {});
  try {
    await Promise.race([work, new Promise((_, rej) => { tid = setTimeout(() => rej(new Error("job-timeout")), opts["job-timeout"]); })]);
  } catch (e) {
    rec.error = String((e && e.message) || e).split("\n")[0].slice(0, 240);
  } finally {
    clearTimeout(tid);
    live = false; // the step that lost the race may still be running: only the close beats now
    if (run.beat) run.beat("page.close");
    rec.console = { errors: [...cons.entries()].map(([m, n]) => ({ m, n })).slice(0, 15), warnings };
    rec.pageErrors = [...perr.entries()].map(([m, n]) => ({ m, n })).slice(0, 10);
    rec.net = net;
    rec.kb = Object.fromEntries(Object.entries(bytes).map(([k, v]) => [k, Math.round(v / 1024)]));
    if (!rec.ms) rec.ms = {};
    rec.ms.total = rec.ms.total || Date.now() - t0;
    rec.flags = flagsOf(rec);
    // A page that lost its context to a navigation or timed out mid-load can hold close() for
    // good (seen 1 Oct after "Execution context was destroyed"); the worker then drops the context
    if (!(await settle(page.close(), 15000))) rec.wedged = "page.close";
  }
  return rec;
}

function flagsOf(r) {
  const c = r.checks || {};
  const norm = (u) => String(u || "").replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/, "").replace(/[?#].*$/, "");
  const imgUrls = new Set([
    ...((c.images && c.images.failed) || []).map((x) => norm(x.src)),
    ...((r.net && r.net.bad) || []).filter((b) => b.t === "image").map((b) => norm(b.u)),
    ...((r.resErrors || []).filter((x) => x.tag === "img").map((x) => norm(x.src))),
  ]);
  const conErr = ((r.console && r.console.errors) || []).filter((e) => !/^Failed to load resource/.test(e.m));
  const f = {
    st: r.status == null ? null : r.status === r.expect ? 0 : 1,
    ovf: c.overflow ? (c.overflow.px > 1 || c.overflow.layoutWider ? Math.max(1, c.overflow.px) : 0) : null,
    tr: r.scroll && r.scroll.transient ? 1 : 0,
    stick: c.stickingOut ? c.stickingOut.filter((x) => !x.deco).length : null,
    // one per (kind, component, section): twelve wall tiles cutting the same way are one issue
    clip: c.textClip ? new Set(c.textClip.filter((x) => x.count).map((x) => `${x.kind}|${x.own || String(x.sel).split(" > ").slice(0, 2).join(" > ")}|${x.sec}`)).size : null,
    ovl: c.overlaps ? c.overlaps.filter((x) => x.count).length : null,
    tap: r.touch ? (c.tap ? c.tap.under44 : null) : null,
    inp: r.touch ? (c.inputs ? c.inputs.length : null) : null,
    img: imgUrls.size,
    vid: c.videos ? c.videos.errors.length : null,
    con: conErr.length + (r.pageErrors || []).length + (c.devIssues ? 1 : 0),
    net: r.net ? r.net.bad.filter((b) => b.t !== "image").length + r.net.failed.length : 0,
    anc: r.anchors ? r.anchors.covered.length + r.anchors.shortMargin.length : null,
    font: c.fonts ? c.fonts.failed.length + (c.fonts.bodyLoaded === false ? 1 : 0) + (c.fonts.h1Loaded === false ? 1 : 0) : null,
    cls: r.cls ? r.cls.value : null,
    lcp: r.lcp ? r.lcp.t : null,
  };
  f.issues = ["st", "ovf", "tr", "stick", "clip", "ovl", "tap", "inp", "img", "vid", "con", "net", "anc", "font"].reduce((a, k) => a + (f[k] > 0 ? 1 : 0), 0) + (f.cls > 0.1 ? 1 : 0) + (r.error ? 1 : 0);
  return f;
}

// ─── Results store, summary ─────────────────────────────────────────────────
function readRecords(out) {
  const dir = path.join(out, "results");
  const latest = new Map();
  if (!fs.existsSync(dir)) return latest;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".jsonl"))) {
    for (const line of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
      if (!line.trim()) continue;
      let r;
      try { r = JSON.parse(line); } catch { continue; }
      const prev = latest.get(r.key);
      if (!prev || prev.at <= r.at) latest.set(r.key, r);
    }
  }
  return latest;
}
const COLS = ["st", "ovf", "tr", "stick", "clip", "ovl", "tap", "inp", "img", "vid", "con", "net", "anc", "font"];
function summarize(out, { print = true } = {}) {
  fs.mkdirSync(out, { recursive: true });
  // flags are recomputed from the stored findings, so a change in the counting rules applies to old results too
  const recs = [...readRecords(out).values()].map((r) => ({ ...r, flags: flagsOf(r) }));
  const meta = fs.existsSync(path.join(out, "meta.json")) ? JSON.parse(fs.readFileSync(path.join(out, "meta.json"), "utf8")) : {};
  const fmt = (v) => (v == null ? "·" : v === 0 ? "0" : String(v));
  const median = (a) => { const s = a.filter((x) => x != null).sort((x, y) => x - y); return s.length ? s[Math.floor(s.length / 2)] : null; };
  const roll = (group) => {
    const m = new Map();
    for (const r of recs) {
      const k = group(r);
      const g = m.get(k) || { key: k, jobs: 0, errors: 0, withIssues: 0, cls: [], lcp: [], ...Object.fromEntries(COLS.map((c) => [c, 0])) };
      g.jobs++;
      if (r.error) g.errors++;
      const f = r.flags || {};
      if (f.issues) g.withIssues++;
      for (const c of COLS) g[c] += f[c] > 0 ? (c === "ovf" ? 1 : f[c]) : 0;
      g.cls.push(f.cls);
      g.lcp.push(f.lcp);
      m.set(k, g);
    }
    return [...m.values()].map((g) => ({ ...g, clsMax: Math.max(0, ...g.cls.filter((x) => x != null)), lcpMed: median(g.lcp), cls: undefined, lcp: undefined }));
  };
  const byDevice = roll((r) => r.dkey).sort((a, b) => a.key.localeCompare(b.key));
  const byRoute = roll((r) => r.path).sort((a, b) => a.key.localeCompare(b.key));
  const rows = recs
    .map((r) => ({ path: r.path, dkey: r.dkey, status: r.status, error: r.error || null, ...(r.flags || {}), shot: r.shots && (r.shots.full || r.shots.view) }))
    .sort((a, b) => (b.issues || 0) - (a.issues || 0) || a.path.localeCompare(b.path) || a.dkey.localeCompare(b.dkey));
  const head = (first) => `| ${first} | jobs | err | with issues | ${COLS.join(" | ")} | CLS max | LCP med |\n|${"---|".repeat(COLS.length + 6)}`;
  const line = (g) => `| ${g.key} | ${g.jobs} | ${g.errors} | ${g.withIssues} | ${COLS.map((c) => fmt(g[c])).join(" | ")} | ${g.clsMax} | ${g.lcpMed ?? "·"} |`;
  const md = [
    `# Device audit: ${path.basename(out)}`,
    ``,
    `Base ${meta.base || opts.base} · ${recs.length} jobs recorded · ${recs.filter((r) => r.error).length} errors · ${rows.filter((r) => r.issues).length} jobs with at least one flag · updated ${new Date().toISOString()}`,
    ``,
    `Columns: st = status not as expected · ovf = page wider than the screen · tr = width grew mid-scroll · stick = elements cut by the screen edge · clip = clipped or truncated text · ovl = overlapping text · tap = touch targets under 44 px · inp = inputs under 16 px · img = failed images · vid = video errors · con = console and page errors · net = bad responses and failed requests · anc = anchor targets under the header · font = fonts not loaded. Counts are findings (clip = distinct kind + component + section; ovf in the rollups = jobs). "·" = not measured (for example tap on a desktop).`,
    ``,
    `## By device`,
    head("device"),
    ...byDevice.map(line),
    ``,
    `## By route`,
    head("route"),
    ...byRoute.map(line),
    ``,
    `## Every job (most flags first)`,
    `| route | device | status | ${COLS.join(" | ")} | CLS | LCP | shot |`,
    `|${"---|".repeat(COLS.length + 6)}`,
    ...rows.map((r) => `| ${r.path} | ${r.dkey} | ${r.error ? "ERR " + r.error.slice(0, 40) : r.status} | ${COLS.map((c) => fmt(r[c])).join(" | ")} | ${fmt(r.cls)} | ${fmt(r.lcp)} | ${r.shot || ""} |`),
    ``,
  ].join("\n");
  const run = {
    meta: { ...meta, updated: new Date().toISOString(), jobs: recs.length, errors: recs.filter((r) => r.error).length },
    devices: DEVICES.filter((x) => recs.some((r) => r.device === x.id)),
    summary: { columns: COLS, byDevice, byRoute, rows },
    results: recs.sort((a, b) => a.path.localeCompare(b.path) || a.dkey.localeCompare(b.dkey)),
  };
  const tmp = path.join(out, `.run.${process.pid}.json`);
  fs.writeFileSync(tmp, JSON.stringify(run));
  fs.renameSync(tmp, path.join(out, "run.json"));
  fs.writeFileSync(path.join(out, "summary.md"), md);
  if (print) {
    console.log(`\n${md.split("## Every job")[0].split("## By route")[0]}`);
    const worst = rows.filter((r) => r.issues).slice(0, 20);
    if (worst.length) {
      console.log(`Most flagged jobs:`);
      for (const r of worst) console.log(`  ${r.path} @ ${r.dkey}: ${r.error ? "ERROR " + r.error : COLS.filter((c) => r[c] > 0).map((c) => `${c}=${r[c]}`).join(" ")}${r.cls > 0.1 ? " cls=" + r.cls : ""}`);
    }
    console.log(`\nrun.json + summary.md in ${out}`);
  }
  return run;
}

// ─── Routes ─────────────────────────────────────────────────────────────────
function classify(p) {
  const rules = [
    [/^\/$/, "A", "home"],
    [/^\/services$/, "A", "services-hub"],
    [/^\/services\/[^/]+$/, "A", "service"],
    [/^\/industries$/, "A", "industries-hub"],
    [/^\/industries\/[^/]+$/, "A", "industry"],
    [/^\/digital-marketing-agency-[^/]+$/, "A", "market"],
    [/^\/work$/, "B", "work-hub"],
    [/^\/work\/[^/]+$/, "B", "project"],
    [/^\/case-studies$/, "B", "case-studies-hub"],
    [/^\/case-studies\/branding$/, "B", "brand-hub"],
    [/^\/case-studies\/branding\/[^/]+$/, "B", "brand-study"],
    [/^\/case-studies\/[^/]+$/, "B", "case-study"],
    [/^\/ai-videos$/, "B", "ai-videos"],
    [/^\/blog$/, "C", "blog-hub"],
    [/^\/blog\/category\/[^/]+$/, "C", "blog-category"],
    [/^\/blog\/page\/\d+$/, "C", "blog-page"],
    [/^\/blog\/[^/]+$/, "C", "blog-post"],
    [/^\/about$/, "C", "about"],
    [/^\/contact$/, "C", "contact"],
    [/^\/careers$/, "C", "careers"],
    [/^\/people\/[^/]+$/, "C", "person"],
    [/^\/editorial-policy$/, "C", "editorial"],
    [/^\/(privacy-policy|terms)$/, "C", "legal"],
  ];
  for (const [re, fam, tpl] of rules) if (re.test(p)) return { family: fam, template: tpl };
  return { family: "C", template: "other" };
}
const NOT_FOUND_PROBE = "/audit-probe-missing-page";
const REPS = [
  "/", "/services", "/services/branding", "/industries", "/industries/real-estate", "/digital-marketing-agency-dubai",
  "/work", "/work/kursii-seating-brand-identity", "/work/harbourline-realty-crm", "/case-studies", "/case-studies/xale",
  "/case-studies/skymark-education", "/case-studies/branding", "/case-studies/branding/damascas", "/ai-videos",
  "/blog", "/blog/category/playbooks", "/blog/page/2", "/blog/whatsapp-crm-guide", "/about", "/contact", "/careers",
  "/people/althameem-ali", "/editorial-policy", "/privacy-policy", NOT_FOUND_PROBE,
];

async function buildRoutes() {
  const base = opts.base.replace(/\/$/, "");
  const get = async (p, manual = false) => {
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch(base + p, { redirect: manual ? "manual" : "follow", signal: AbortSignal.timeout(90000) });
        const text = manual ? "" : await r.text();
        return { status: r.status, text, location: r.headers.get("location") };
      } catch (e) {
        console.log(`  ${p}: ${String(e.cause?.code || e.message)}; waiting for the server`);
        await waitForServer(base);
      }
    }
    return { status: 0, text: "" };
  };
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()).pathname.replace(/\/$/, "") || "/");
  const index = await get("/sitemap.xml");
  if (index.status !== 200) throw new Error(`sitemap.xml answered ${index.status}`);
  const inSitemap = new Map();
  for (const sm of locs(index.text)) {
    const x = await get(sm);
    for (const p of locs(x.text)) inSitemap.set(p, path.basename(sm));
    console.log(`${stamp()} ${sm}: ${locs(x.text).length} URLs`);
  }
  // review-only candidates from the content files (read-only)
  const slugs = (rel) => {
    const f = path.join(REPO, rel);
    if (!fs.existsSync(f)) return [];
    const files = fs.statSync(f).isDirectory() ? fs.readdirSync(f).filter((x) => /\.tsx?$/.test(x)).map((x) => path.join(f, x)) : [f];
    return [...new Set(files.flatMap((file) => [...fs.readFileSync(file, "utf8").matchAll(/\bslug:\s*"([^"]+)"/g)].map((m) => m[1])))];
  };
  const concept = new Set(["src/content/projects/concepts-a.ts", "src/content/projects/concepts-b.ts"].flatMap((f) => slugs(f)).map((s) => "/work/" + s));
  const cand = new Set([
    "/", "/services", "/industries", "/work", "/case-studies", "/case-studies/branding", "/ai-videos", "/blog", "/about",
    "/contact", "/careers", "/editorial-policy", "/privacy-policy", "/terms",
    ...slugs("src/content/services.ts").map((s) => "/services/" + s),
    ...slugs("src/content/industries").map((s) => "/industries/" + s),
    ...slugs("src/content/locations.ts").map((s) => "/" + s),
    ...slugs("src/content/case-studies.ts").map((s) => "/case-studies/" + s),
    ...slugs("src/content/brand-studies.ts").map((s) => "/case-studies/branding/" + s),
    ...slugs("src/content/projects").map((s) => "/work/" + s),
    ...fs.readdirSync(path.join(REPO, "src/content/blog")).filter((f) => /\.mdx?$/.test(f)).map((f) => "/blog/" + f.replace(/\.mdx?$/, "")),
  ]);
  for (const p of inSitemap.keys()) cand.add(p);
  const routes = [], skipped = [];
  let i = 0;
  const all = [...cand].sort();
  for (const p of all) {
    i++;
    const r = await get(p, true);
    if (r.status === 200) routes.push(p);
    else skipped.push({ path: p, status: r.status, location: r.location || undefined, inSitemap: inSitemap.has(p) });
    if (i % 20 === 0) console.log(`${stamp()} checked ${i}/${all.length}`);
  }
  for (let n = 2; n < 20; n++) {
    const r = await get(`/blog/page/${n}`, true);
    if (r.status !== 200) break;
    if (!routes.includes(`/blog/page/${n}`)) routes.push(`/blog/page/${n}`);
  }
  const nf = await get(NOT_FOUND_PROBE, true);
  const list = routes.map((p) => {
    const c = classify(p);
    return {
      path: p, ...c, inSitemap: inSitemap.has(p), sitemap: inSitemap.get(p) || null,
      reviewOnly: !inSitemap.has(p) && !/^\/blog\/page\//.test(p), concept: concept.has(p) || undefined,
      rep: REPS.includes(p) || undefined,
    };
  });
  list.push({ path: NOT_FOUND_PROBE, family: "C", template: "not-found", inSitemap: false, reviewOnly: false, expect: 404, rep: true, probeStatus: nf.status });
  const order = { A: 0, B: 1, C: 2 };
  const tOrder = ["home", "services-hub", "service", "industries-hub", "industry", "market", "work-hub", "project", "case-studies-hub", "case-study", "brand-hub", "brand-study", "ai-videos", "blog-hub", "blog-category", "blog-page", "blog-post", "about", "contact", "careers", "person", "editorial", "legal", "not-found", "other"];
  list.sort((a, b) => order[a.family] - order[b.family] || tOrder.indexOf(a.template) - tOrder.indexOf(b.template) || (a.concept ? 1 : 0) - (b.concept ? 1 : 0) || a.path.localeCompare(b.path));
  const fam = (f) => list.filter((r) => r.family === f);
  const templates = {};
  for (const r of list) (templates[r.template] ||= { family: r.family, count: 0, reps: [] }).count++;
  for (const r of list) if (r.rep) templates[r.template].reps.push(r.path);
  const json = {
    generated: new Date().toISOString(),
    base,
    note: "Built by device-audit.mjs --build-routes from the dev server's sitemaps plus review-only pages in src/content. reviewOnly = not in any sitemap (concepts, gated or noindex pages); they must never reach marketlube.in. rep = template representative (full-page screenshots, full device matrix).",
    families: {
      A: { label: "home, services hub + services, industries hub + industries, markets", count: fam("A").length, paths: fam("A").map((r) => r.path) },
      B: { label: "/work + every project, /case-studies + studies + branding studies, /ai-videos", count: fam("B").length, paths: fam("B").map((r) => r.path) },
      C: { label: "/blog + categories + pages + posts, /about, /contact, /careers, /people/*, /editorial-policy, legal, 404", count: fam("C").length, paths: fam("C").map((r) => r.path) },
    },
    counts: {
      total: list.length, inSitemap: list.filter((r) => r.inSitemap).length, sitemapUrls: inSitemap.size,
      reviewOnly: list.filter((r) => r.reviewOnly).length, concepts: list.filter((r) => r.concept).length, reps: list.filter((r) => r.rep).length,
    },
    templates,
    routes: list,
    skipped,
  };
  const dest = opts["routes-out"] || path.join(AUDIT_DIR, "routes.json");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, JSON.stringify(json, null, 1));
  console.log(`${stamp()} wrote ${dest}: ${list.length} routes (A ${fam("A").length}, B ${fam("B").length}, C ${fam("C").length}); sitemap ${inSitemap.size}; review-only ${json.counts.reviewOnly}; skipped ${skipped.length}`);
  // 404s off the sitemap are nested content slugs (industry refs inside case studies, projects without a page)
  for (const s of skipped) if (s.status !== 404 || s.inSitemap) console.log(`  skipped ${s.path} -> ${s.status}${s.location ? " " + s.location : ""}${s.inSitemap ? " (IN SITEMAP)" : ""}`);
  const missing = [...inSitemap.keys()].filter((p) => !routes.includes(p));
  if (missing.length) console.log(`  sitemap URLs that did not answer 200: ${missing.join(", ")}`);
}

function loadRoutes() {
  const file = opts.routes || path.join(AUDIT_DIR, "routes.json");
  const known = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")).routes : [];
  let rs;
  if (opts.urls) rs = String(opts.urls).split(",").map((p) => p.trim()).filter(Boolean).map((p) => known.find((r) => r.path === p) || { path: p, ...classify(p), expect: p === NOT_FOUND_PROBE ? 404 : 200 });
  else {
    if (!known.length) throw new Error(`no routes: ${file} missing (run --build-routes) or pass --urls`);
    rs = known;
  }
  if (opts.family) { const f = String(opts.family).toUpperCase().split(","); rs = rs.filter((r) => f.includes(r.family)); }
  if (opts.template) { const t = String(opts.template).split(","); rs = rs.filter((r) => t.includes(r.template)); }
  if (opts.reps) rs = rs.filter((r) => r.rep);
  if (opts.match) { const re = new RegExp(opts.match); rs = rs.filter((r) => re.test(r.path)); }
  if (opts["no-review"]) rs = rs.filter((r) => !r.reviewOnly);
  if (opts.limit) rs = rs.slice(0, +opts.limit);
  return rs;
}

// ─── Self-test: a page of known defects next to controls that must stay clean ─
// `--self-test` serves it from memory and checks every flag in both engines (exit 1 on a miss).
const FIX_HEAD = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Harness fixture</title>
<style>
@font-face { font-family: "Missing Face"; src: url("/missing-font.woff2") format("woff2"); }
body { margin: 0; font: 16px/1.5 -apple-system, "Helvetica Neue", Arial, sans-serif; overflow-x: clip; background: #fff; color: #111; }
header { position: fixed; top: 0; left: 0; right: 0; height: 64px; background: #222; color: #fff; z-index: 50; display: flex; align-items: center; padding: 0 16px; }
main { padding: 80px 16px 40px; } section { margin: 0 0 48px; position: relative; }
.wide { width: 600px; height: 20px; background: #fdd; }
.rail { overflow-x: auto; white-space: nowrap; } .rail span { display: inline-block; width: 200px; }
.mask { overflow: hidden; font-size: 60px; line-height: 0.9; }
.mask-ok { overflow: hidden; font-size: 60px; line-height: 0.9; padding-bottom: 0.3em; }
.ell { width: 100px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.clamp { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; width: 200px; }
.short { height: 40px; overflow: hidden; width: 220px; }
.btn-cut { display: inline-block; width: 80px; overflow: hidden; white-space: nowrap; }
.ovl, .stack { position: relative; height: 60px; }
.ovl p { position: absolute; top: 0; left: 0; margin: 0; font-size: 20px; }
.stack div { position: absolute; inset: 0; font-size: 20px; } .stack .under { background: #eee; } .stack .over { background: #fff; }
.small-btn { width: 30px; height: 30px; } .big-btn { width: 48px; height: 48px; }
.icon-btn { position: relative; width: 32px; height: 32px; border: 0; padding: 0; }
.icon-btn::after { content: ""; position: absolute; inset: -6px; }
.tiny { font-size: 10px; } .missing-font { font-family: "Missing Face", serif; }
#target { scroll-margin-top: 0; height: 400px; background: #eef; }
#target-ok { height: 400px; background: #efe; scroll-margin-top: 80px; }
</style></head><body><header>Fixture header</header><main>`;
const FIXTURE = {
  "/index.html": { type: "text/html", body: FIX_HEAD + `
<section id="s-mask"><div class="mask">going deeply</div><div class="mask-ok">going deeply</div></section>
<section id="s-ellipsis"><div class="ell">This label is far too long for its box</div></section>
<section id="s-clamp"><p class="clamp">One two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty.</p></section>
<section id="s-short"><div class="short"><p style="margin:0">Line one of a paragraph that wraps into several lines inside a box that is only forty pixels tall, so later lines are hidden.</p></div></section>
<section id="s-cutx"><span class="btn-cut">Download the brochure</span></section>
<section id="s-overlap" class="ovl"><p>Overlapping heading text</p><p>Overlapping heading again</p></section>
<section id="s-stack" class="stack"><div class="under">Hidden panel text here</div><div class="over">Visible panel text here</div></section>
<section id="s-taps"><button class="small-btn">x</button> <button class="big-btn">ok</button> <button class="icon-btn" aria-label="icon"></button>
<p>This sentence has <a href="/elsewhere">an inline link</a> inside it, which is exempt.</p>
<label>Email <input type="email" name="email" style="font-size:14px"></label></section>
<section id="s-media"><img src="/nope.png" width="100" height="100" alt="broken"><video src="/nope.mp4" muted></video><img src="/ok.svg" width="40" height="40" alt="ok"></section>
<section id="s-text"><p class="tiny">Tiny ten pixel text</p><p class="missing-font">Uses a missing font</p></section>
<section><a href="#target">jump to target</a> · <a href="#target-ok">jump to ok target</a></section>
<div id="target">Target without scroll margin</div><div id="target-ok">Target with scroll margin</div><div style="height:600px"></div>
</main><script>
console.error("fixture console error");
setTimeout(() => { throw new Error("fixture page error"); }, 50);
setTimeout(() => { const d = document.createElement("div"); d.style.height = "120px"; d.textContent = "late banner"; document.querySelector("main").prepend(d); }, 400);
</script></body></html>` },
  "/overflow.html": { type: "text/html", body: FIX_HEAD + `
<section id="s-overflow"><div class="wide">wide box</div><div class="rail"><span>a</span><span>b</span><span>c</span></div></section>
<section><div style="overflow:hidden"><div style="width:900px">clipped wide child: fine</div></div></section>
<div style="height:1200px"></div></main></body></html>` },
  "/ok.svg": { type: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#0a0"/></svg>' },
};
// [path, flag, test, what the fixture plants]; "chromium only" rows skip WebKit
const EXPECT = [
  ["/index.html", "clip", (v) => v === 5, "5 cut texts: descenders in a tight mask, ellipsis, line clamp, hidden lines, cut label (padded mask stays clean)"],
  ["/index.html", "ovl", (v) => v === 1, "1 overlap (the opaque stacked panel is not one)"],
  ["/index.html", "tap", (v) => v === 2, "30 px button + 22 px input (48 px button, 44 px pseudo hit area and inline link pass)"],
  ["/index.html", "inp", (v) => v === 1, "14 px input"],
  ["/index.html", "img", (v) => v === 1, "1 broken image (the SVG loads)"],
  ["/index.html", "vid", (v) => v === 1, "1 video that cannot load"],
  ["/index.html", "con", (v) => v === 2, "console.error + uncaught error"],
  ["/index.html", "net", (v) => v >= 2, "404 video + 404 font"],
  ["/index.html", "anc", (v) => v === 2, "#target covered by the header + short scroll-margin (#target-ok passes)"],
  ["/index.html", "ovf", (v) => v === 0, "no overflow on this page"],
  ["/index.html", "cls", (v) => v > 0.05, "late banner shifts the page (chromium only)", "chromium"],
  ["/overflow.html", "ovf", (v) => v > 150, "600 px box on a phone"],
  ["/overflow.html", "stick", (v) => v === 1, "only the box sticks out (scroller and clipped child are fine)"],
  ["/overflow.html", "clip", (v) => v === 0, "nothing cut"],
];
function startFixtureServer() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const f = FIXTURE[new URL(req.url, "http://x").pathname];
      if (!f) { res.writeHead(404, { "content-type": "text/plain" }); res.end("not found"); return; }
      res.writeHead(200, { "content-type": f.type, "cache-control": "no-store" });
      res.end(f.body);
    });
    srv.listen(0, "127.0.0.1", () => resolve(srv));
  });
}
function checkSelfTest(out) {
  const recs = [...readRecords(out).values()];
  let fails = 0;
  console.log("\nself-test:");
  for (const r of recs.sort((a, b) => a.key.localeCompare(b.key))) {
    const f = flagsOf(r);
    for (const [p, flag, test, what, only] of EXPECT) {
      if (p !== r.path || (only && only !== r.engine)) continue;
      const ok = !r.error && test(f[flag]);
      if (!ok) fails++;
      console.log(`  ${ok ? "PASS" : "FAIL"}  ${r.dkey.padEnd(22)} ${p.padEnd(15)} ${flag}=${f[flag]}  (${what})${r.error ? " ERROR " + r.error : ""}`);
    }
  }
  console.log(fails ? `self-test: ${fails} FAILED` : "self-test: all checks passed");
  return fails;
}

// ─── Main ───────────────────────────────────────────────────────────────────
async function main() {
  if (opts.help) {
    const src = fs.readFileSync(fileURLToPath(import.meta.url), "utf8");
    console.log(src.slice(src.indexOf("/**") + 3, src.indexOf("*/")).replace(/^ \* ?/gm, ""));
    return;
  }
  if (opts["list-devices"]) {
    if (opts.json) { console.log(JSON.stringify({ devices: DEVICES, presets: PRESETS }, null, 1)); return; }
    console.log("id                  engine    viewport     dpr    kind    label");
    for (const d of DEVICES) console.log(`${d.id.padEnd(20)}${d.engine.padEnd(10)}${(d.w + "x" + d.h).padEnd(13)}${String(d.dpr).padEnd(7)}${d.kind.padEnd(8)}${d.label}`);
    console.log("\npresets:");
    for (const [k, v] of Object.entries(PRESETS)) console.log(`  ${k.padEnd(9)} ${v.join(", ")}`);
    return;
  }
  if (opts["build-routes"]) return buildRoutes();
  let fixtureServer = null;
  if (opts["self-test"]) {
    fixtureServer = await startFixtureServer();
    Object.assign(opts, { base: `http://127.0.0.1:${fixtureServer.address().port}`, urls: "/index.html,/overflow.html", devices: "android-390,iphone-se", name: opts.name || "self-test", fresh: true, shots: "viewport", engines: "default" });
    delete opts.family; delete opts.template; delete opts.reps; delete opts.match; delete opts.shard;
  }
  const name = opts.name || `run-${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "")}`;
  const out = path.resolve(opts.out || path.join(AUDIT_DIR, "runs", name));
  if (opts["summary-only"]) { summarize(out); return; }
  if (opts["self-test"]) fs.rmSync(out, { recursive: true, force: true });

  const routes = loadRoutes();
  const devices = resolveDevices(opts.devices, opts.engines);
  let jobs = [];
  for (const d of devices) for (const route of routes) jobs.push({ key: `${d.key}|${route.path}`, d, route });
  jobs.sort((a, b) => (a.d.engine === b.d.engine ? 0 : a.d.engine === "chromium" ? -1 : 1));
  const planned = jobs.length;
  if (opts.shard) {
    const [i, n] = String(opts.shard).split("/").map(Number);
    if (!(i >= 1 && i <= n)) throw new Error("--shard i/n with 1 <= i <= n");
    jobs = jobs.filter((_, k) => Math.floor((k * n) / planned) === i - 1);
  }
  const prev = opts.fresh ? new Map() : readRecords(out);
  const before = jobs.length;
  jobs = jobs.filter((j) => { const r = prev.get(j.key); return !r || (r.error && !opts["no-retry"]); });
  const already = before - jobs.length;
  if (opts["max-jobs"] > 0) jobs = jobs.slice(0, opts["max-jobs"]);
  if (opts.plan) {
    const per = new Map();
    for (const j of jobs) per.set(j.d.key, (per.get(j.d.key) || 0) + 1);
    console.log(`${routes.length} routes x ${devices.length} device configs = ${planned} jobs; to run now: ${jobs.length} (${already} already done)`);
    for (const [k, n] of per) console.log(`  ${k.padEnd(28)} ${n}`);
    console.log(`rough time at ~15 s per job and --concurrency ${opts.concurrency}: ${Math.round((jobs.length * 15) / opts.concurrency / 60)} min`);
    return;
  }
  fs.mkdirSync(path.join(out, "results"), { recursive: true });
  const metaFile = path.join(out, "meta.json");
  const meta = fs.existsSync(metaFile) ? JSON.parse(fs.readFileSync(metaFile, "utf8")) : { created: new Date().toISOString(), base: opts.base, commands: [] };
  meta.commands.push({ at: new Date().toISOString(), argv: process.argv.slice(2).join(" "), jobs: jobs.length });
  fs.writeFileSync(metaFile, JSON.stringify(meta, null, 1));
  console.log(`${stamp()} ${routes.length} routes x ${devices.length} device configs = ${planned} jobs${opts.shard ? `, shard ${opts.shard} = ${before}` : ""}; ${already} already done; running ${jobs.length}${opts["max-jobs"] > 0 ? ` (--max-jobs ${opts["max-jobs"]})` : ""} -> ${out}`);
  if (!jobs.length) { summarize(out); return; }

  const pw = loadPlaywright();
  const shardTag = (opts.shard ? String(opts.shard).replace("/", "of") : "all") + "-" + process.pid;
  const resultsFile = path.join(out, "results", `${shardTag}.jsonl`);
  let done = 0, stopping = false;
  const total = jobs.length;
  const errRec = (job, msg) => {
    const r = { key: job.key, path: job.route.path, family: job.route.family, template: job.route.template, device: job.d.id, engine: job.d.engine, dkey: job.d.key, expect: job.route.expect || 200, at: new Date().toISOString(), error: msg.slice(0, 240) };
    r.flags = flagsOf(r);
    return r;
  };
  // Signals: the first stops after the current jobs; a second one, or 30 s without them ending
  // (a wedged browser), kills the browser and exits. A job cut short has no record, so the next
  // run with the same arguments picks it up. (Playwright's own SIGINT/SIGTERM/SIGHUP handlers
  // are off: they closed the browser under the running jobs, and SIGHUP broke nohup runs.)
  const forceExit = (why, code) => { killBrowsers(why); process.exit(code); };
  const onSignal = (sig, code) => {
    if (stopping) return forceExit(`${sig} again: forced exit`, code);
    stopping = true;
    console.log(`${stamp()} ${sig}: stopping after the current jobs (a second ${sig}, or 30 s, forces the exit)`);
    setTimeout(() => forceExit(`${sig}: the current jobs still ran after 30 s`, code), 30000).unref();
  };
  process.on("SIGINT", () => onSignal("SIGINT", 130));
  process.on("SIGTERM", () => onSignal("SIGTERM", 143));
  // Watchdog: each worker beats at every step of a job (load, scroll pass, checks, shots, close).
  // A worker silent for --stall seconds is stuck in a call nothing else bounds: kill the browser,
  // so the pending calls fail, the job is recorded as an error and the worker goes on with a
  // fresh browser. Still silent a minute later: record the job and exit (exit code 3), so a
  // lane's next chunk can run. Without this a wedged chunk waited for an outside SIGKILL.
  const beats = new Map();
  const watchdog = setInterval(() => {
    const now = Date.now();
    for (const [w, b] of beats) {
      const quiet = now - b.at;
      if (!b.killed && quiet > opts.stall * 1000) {
        b.killed = now;
        killBrowsers(`watchdog: worker ${w} silent ${Math.round(quiet / 1000)} s in ${b.step} (${b.job ? b.job.key : "-"})`);
      } else if (b.killed && now - b.killed > 60000) {
        if (b.job) fs.appendFileSync(resultsFile, JSON.stringify(errRec(b.job, `harness: stuck in ${b.step} for ${Math.round(quiet / 1000)} s and still stuck after the browser was killed; the process exited (rerun to retry)`)) + "\n");
        console.log(`${stamp()} harness: watchdog: worker ${w} still stuck 60 s after the browser kill; exiting (rerun the same command to continue)`);
        process.exit(3);
      }
    }
  }, 5000);
  watchdog.unref();
  const t0 = Date.now();
  const base = opts.base.replace(/\/$/, "");
  for (const engine of ["chromium", "webkit"]) {
    const ej = jobs.filter((j) => j.d.engine === engine);
    if (!ej.length || stopping) continue;
    let browser = null, launching = null;
    const quiet = { handleSIGINT: false, handleSIGTERM: false, handleSIGHUP: false };
    const getBrowser = async () => {
      if (browser && browser.isConnected()) return browser;
      if (!launching)
        launching = (engine === "webkit" ? pw.webkit.launch({ headless: true, ...quiet }) : pw.chromium.launch({ headless: true, ...quiet, channel: process.env.PW_CHANNEL || "chrome", args: ["--mute-audio", "--disable-background-timer-throttling", "--disable-renderer-backgrounding"] }))
          .then((b) => { browser = b; launching = null; return b; }, (e) => { launching = null; throw e; });
      return launching;
    };
    await getBrowser();
    const queue = ej.slice();
    const worker = async (_, id) => {
      let ctx = null, ctxKey = null, used = 0;
      const beat = (step, job) => {
        const b = beats.get(id) || {};
        Object.assign(b, { at: Date.now(), step, killed: 0 }, job ? { job } : {});
        beats.set(id, b);
      };
      // A context is closed with a limit; one that will not close means a wedged browser, which
      // is killed (getBrowser() launches a fresh one for the next job).
      const closeCtx = async (why) => {
        const c = ctx;
        ctx = null; ctxKey = null; used = 0;
        if (!c) return;
        beat("context.close");
        if (!(await settle(c.close(), 15000))) {
          killBrowsers(`context.close still pending after 15 s${why ? " (" + why + ")" : ""}`);
          await sleep(1500);
        }
      };
      while (queue.length && !stopping) {
        const job = queue.shift();
        beat("job start", job);
        let rec;
        try {
          beat("browser");
          const b = await getBrowser();
          if (!ctx || ctxKey !== job.d.key || used >= 15 || !b.isConnected()) {
            await closeCtx();
            const d = job.d;
            beat("newContext");
            ctx = await withTimeout(b.newContext({
              viewport: { width: d.w, height: d.h }, screen: { width: d.w, height: d.h },
              deviceScaleFactor: opts.dpr1 ? 1 : d.dpr, isMobile: d.mobile, hasTouch: d.touch, userAgent: d.ua,
              locale: "en-IN", timezoneId: "Asia/Kolkata", reducedMotion: opts.reduced ? "reduce" : "no-preference",
              serviceWorkers: "block", ignoreHTTPSErrors: true,
            }), 30000, "newContext");
            ctxKey = d.key;
            await withTimeout(ctx.addInitScript(auditInit), 15000, "addInitScript");
            await withTimeout(ctx.addInitScript(noAppLinks), 15000, "addInitScript");
            await withTimeout(ctx.route(APP_HOSTS, (r) => r.abort()), 15000, "route");
          }
          used++;
          await waitForServer(base, 120000, () => beat("waitForServer")); // health gate: never start a job while the dev server restarts
          rec = await runJob(ctx, job, { out, beat });
          for (let k = 0; k < 2 && !rec.error && !rec.wedged && hiccupOf(rec); k++) {
            console.log(`${stamp()} dev server hiccup on ${job.key}: ${hiccupOf(rec).slice(0, 80)}; waiting and re-running`);
            await waitForServer(base, 120000, () => beat("waitForServer"));
            await sleep(4000);
            rec = await runJob(ctx, job, { out, beat });
            rec.hiccupRetries = k + 1;
          }
          if (!rec.error && hiccupOf(rec)) { rec.error = "dev server restarted during the job (rerun to retry): " + hiccupOf(rec).slice(0, 100); rec.flags = flagsOf(rec); }
        } catch (e) {
          rec = errRec(job, "harness: " + String(e.message).split("\n")[0].slice(0, 200));
          // newPage / newContext / addInitScript that never answer: the browser itself is stuck
          if (e && e.wedged) { killBrowsers(String(e.message)); await sleep(1500); }
        }
        // Never reuse a context after an error: a page that timed out mid-load or lost its
        // execution context to a navigation can leave the context wedged, and the next job's
        // newPage() then waited forever (the end-of-chunk hangs of 1 Oct 2026)
        if (rec.error || rec.wedged) await closeCtx(rec.wedged ? "after page.close timed out" : "after a job error");
        fs.appendFileSync(resultsFile, JSON.stringify(rec) + "\n");
        done++;
        const f = rec.flags || {};
        const flags = COLS.filter((c) => f[c] > 0).map((c) => `${c}=${f[c]}`).join(" ");
        if (!opts.quiet)
          console.log(`${stamp()} [${done}/${total}] ${rec.dkey.padEnd(24)} ${rec.path.padEnd(44)} ${rec.error ? "ERR " + rec.error.slice(0, 80) : rec.status} ${((rec.ms && rec.ms.total) / 1000 || 0).toFixed(1)}s${flags ? "  " + flags : ""}${f.cls != null ? "  cls=" + f.cls : ""}${f.lcp != null ? " lcp=" + f.lcp : ""}${rec.wedged ? "  (" + rec.wedged + " timed out: context dropped)" : ""}`);
      }
      await closeCtx();
      beats.delete(id);
    };
    await Promise.all(Array.from({ length: Math.max(1, Math.min(opts.concurrency, ej.length)) }, worker));
    if (browser && !(await settle(browser.close(), 20000))) killBrowsers("browser.close still pending after 20 s");
  }
  clearInterval(watchdog);
  console.log(`${stamp()} ${done} jobs in ${((Date.now() - t0) / 60000).toFixed(1)} min`);
  summarize(out, { print: !opts["self-test"] });
  if (fixtureServer) {
    fixtureServer.close();
    if (checkSelfTest(out)) process.exitCode = 1;
  }
  // everything is written; an open handle (a browser pipe that never closed) must not keep the
  // process alive, which a lane would read as a hang
  setTimeout(() => process.exit(process.exitCode || 0), 10000).unref();
}

main().catch((e) => {
  console.error(e && e.stack ? e.stack : e);
  process.exit(1);
});
