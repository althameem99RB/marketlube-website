#!/usr/bin/env node
/**
 * A proposal's PDF, printed from its page (docs/research/proposals-2026-10-10/plan.md), so the page and the
 * PDF never disagree: a RUNNING server's /proposals/<slug> (a production build: next build, then next start),
 * printed by Chrome with the page's own print layout (src/app/proposals/_components/proposal.css: the cover,
 * the light pages, the page breaks), to public/proposals/<slug>.pdf.
 *
 *   node scripts/proposal-pdf.mjs [slug ...] [--base http://localhost:3000] [--out file.pdf]
 *
 * No slug: every proposal with a content file (src/content/proposals/<slug>.ts). --out only with one slug.
 * A4, print media, backgrounds on (the colour blocks), the same margins as the page's @page rule, page
 * numbers in the footer, a tagged PDF with an outline from the headings. Every same-site link is rewritten
 * onto the page's canonical origin first, so the PDF's links open marketlube.in, never the print server.
 *
 * The browser (agent rules): Playwright's Chrome channel, --mute-audio and every video muted at volume 0
 * by an init script, analytics and the tour's MP4 blocked (the print says where to watch it), nothing clicked.
 * Playwright comes from the project if it has it, else PLAYWRIGHT_MODULE, else the npx cache
 * (~/.npm/_npx/705bc6b22212b352).
 *
 * The PDF is a file in public/, so it ships with the NEXT build: print it from a build of the final
 * content, commit public/proposals/<slug>.pdf, then build and deploy again.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT = path.join(ROOT, "src/content/proposals");
const OUT_DIR = path.join(ROOT, "public/proposals");
/** The page's @page margins (proposal.css), so a PDF and a browser print lay out the same pages */
const MARGIN = { top: "16mm", right: "14mm", bottom: "20mm", left: "14mm" };
/** Analytics never run in an agent's browser; the tour's film isn't printed (a block says where to watch it) */
const BLOCK = /googletagmanager\.com|google-analytics\.com|analytics\.google\.com|clarity\.ms|doubleclick\.net|facebook\.(?:net|com)\/tr|connect\.facebook\.net|\.mp4(?:[?#]|$)/i;

/* ———————————————— arguments ———————————————— */

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const base = (flag("--base") ?? process.env.PROPOSAL_BASE ?? "http://localhost:3000").replace(/\/$/, "");
const outArg = flag("--out");
const slugs = args.length
  ? args
  : fs
      .readdirSync(CONTENT)
      .filter((f) => f.endsWith(".ts") && f !== "index.ts" && f !== "types.ts")
      .map((f) => f.replace(/\.ts$/, ""));
if (!slugs.length) {
  console.error("proposal-pdf: no proposals to print (src/content/proposals has no <slug>.ts)");
  process.exit(1);
}
if (outArg && slugs.length > 1) {
  console.error("proposal-pdf: --out takes one slug");
  process.exit(1);
}
for (const s of slugs)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s)) {
    console.error(`proposal-pdf: "${s}" is not a slug`);
    process.exit(1);
  }

/* ———————————————— Playwright ———————————————— */

async function chromium() {
  const tries = [
    "playwright",
    process.env.PLAYWRIGHT_MODULE,
    path.join(os.homedir(), ".npm/_npx/705bc6b22212b352/node_modules/playwright/index.mjs"),
  ].filter(Boolean);
  for (const t of tries) {
    try {
      const mod = await import(t.startsWith("/") ? pathToFileURL(t).href : t);
      const c = mod.chromium ?? mod.default?.chromium;
      if (c) return c;
    } catch {
      /* next */
    }
  }
  throw new Error(`Playwright not found (tried ${tries.join(", ")}). Set PLAYWRIGHT_MODULE to its index.mjs.`);
}

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** The footer on every page: the proposal, Marketlube, the page number (Chrome fills pageNumber and totalPages) */
const footer = (label) =>
  `<div style="box-sizing:border-box;width:100%;padding:0 ${MARGIN.left};font-family:Helvetica,Arial,sans-serif;font-size:8px;line-height:1.2;color:#5a6180;display:flex;justify-content:space-between;align-items:center;-webkit-print-color-adjust:exact">` +
  `<span>${esc(label)}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;

/* ———————————————— print ———————————————— */

const browser = await (await chromium()).launch({ channel: "chrome", headless: true, args: ["--mute-audio"] });
let failed = false;
try {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: "dark" });
  // every film muted at volume 0, whatever plays it
  await ctx.addInitScript(() => {
    const hush = (el) => {
      try {
        el.muted = true;
        el.volume = 0;
      } catch {
        /* not a media element */
      }
    };
    const play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function (...a) {
      hush(this);
      return play.apply(this, a);
    };
    document.addEventListener("play", (e) => hush(e.target), true);
    new MutationObserver(() => document.querySelectorAll("video, audio").forEach(hush)).observe(document, { childList: true, subtree: true });
  });
  await ctx.route("**/*", (route) => (BLOCK.test(route.request().url()) ? route.abort() : route.continue()));

  for (const slug of slugs) {
    const url = `${base}/proposals/${slug}`;
    const out = outArg ? path.resolve(outArg) : path.join(OUT_DIR, `${slug}.pdf`);
    const page = await ctx.newPage();
    const bad = [];
    page.on("response", (r) => {
      if (r.status() >= 400 && r.url().startsWith(base)) bad.push(`${r.status()} ${r.url().slice(base.length)}`);
    });
    page.on("pageerror", (e) => bad.push(`page error: ${String(e).slice(0, 200)}`));

    const res = await page.goto(url, { waitUntil: "load", timeout: 180_000 });
    if (!res || res.status() !== 200) throw new Error(`${url} answered ${res?.status() ?? "nothing"}`);
    await page.waitForLoadState("networkidle", { timeout: 20_000 }).catch(() => {});
    const name = await page.evaluate(() => document.querySelector("[data-proposal]")?.getAttribute("data-proposal-name") ?? null);
    if (name === null) throw new Error(`${url} is not a proposal page (no [data-proposal])`);

    // the PDF's links open the live site: a relative href would resolve against this print server (localhost), so
    // every same-server link is rewritten onto the page's canonical origin (https://marketlube.in)
    const relinked = await page.evaluate(() => {
      let origin;
      try {
        origin = new URL(document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "").origin;
      } catch {
        return -1;
      }
      let n = 0;
      for (const a of document.querySelectorAll("a[href]")) {
        const u = new URL(a.getAttribute("href"), location.href);
        if (u.origin !== location.origin) continue;
        a.setAttribute("href", origin + u.pathname + u.search + u.hash);
        n++;
      }
      return n;
    });
    if (relinked < 0) throw new Error(`${url} has no canonical URL, so the PDF's links can't point at the live site`);

    // every picture loaded before the print: lazy ones made eager, the page walked once, then the print layout
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll('img[loading="lazy"]')) img.loading = "eager";
      for (const d of document.querySelectorAll("[data-proposal] details")) d.open = true;
      const step = Math.max(400, Math.floor(innerHeight * 0.9));
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
    });
    await page.emulateMedia({ media: "print" });
    const missing = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll("[data-proposal] img")];
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? null
            : new Promise((r) => {
                img.addEventListener("load", r, { once: true });
                img.addEventListener("error", r, { once: true });
                setTimeout(r, 15_000);
              }),
        ),
      );
      await document.fonts.ready;
      return imgs.filter((img) => img.getClientRects().length && !img.naturalWidth).map((img) => img.currentSrc || img.src);
    });
    await page.waitForTimeout(300);

    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.pdf({
      path: out,
      format: "A4",
      printBackground: true,
      margin: MARGIN,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: footer(`${name} · a proposal by Marketlube · marketlube.in/proposals/${slug}`),
      tagged: true,
      outline: true,
    });
    await page.close();

    const bytes = fs.readFileSync(out);
    const pages = (bytes.toString("latin1").match(/\/Type\s*\/Page(?![a-z])/g) ?? []).length;
    console.log(
      `proposal-pdf: ${path.relative(ROOT, out)} · ${pages || "?"} pages · ${Math.round(bytes.length / 1024)} KB · ${relinked} links onto the live site · from ${url}`,
    );
    for (const m of missing) console.warn(`  ! a picture did not load, so the PDF prints it blank: ${m}`);
    for (const b of bad) console.warn(`  ! ${b}`);
    if (missing.length) failed = true;
  }
} finally {
  await browser.close();
}
process.exit(failed ? 2 : 0);
