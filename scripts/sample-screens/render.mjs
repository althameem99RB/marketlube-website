#!/usr/bin/env node
/**
 * Renders the sample screens (push 25, IT plan §16 and §17.6; the founder, 8 Oct 2026: "you can create some good
 * ai accounting software images, place it on a mac as mockup, because cant publish our design or contents") from
 * the HTML beside this file to WebP in public/samples/. The HTML is never shipped: the site shows images, so the
 * invented figures never reach a crawler as page text. <SampleScreen> (src/components/art/SampleScreen.tsx) draws
 * the flat Mac or phone frame and the caption; the service entries in src/content/services.ts name the files.
 *
 *   heavy node scripts/sample-screens/render.mjs                 every screen
 *   heavy node scripts/sample-screens/render.mjs erp-ai-accounting app-field-sales-order
 *   ... --png <dir>    also keep the 2x PNGs there (to look at them)
 *
 * One silent Chrome (Playwright's, channel "chrome", --mute-audio, a muted volume-0 init script), local files only
 * (every request that isn't file: is aborted), no clicks. Each screen renders at 2x: a Mac screen at 1440 × 900 CSS
 * pixels (2880 × 1800, the Mac frame's 16:10), a phone screen at 390 × 844 (780 × 1688). WebP at quality 82, lower
 * in steps until the file is under 200 KB (IT plan §8.7).
 *
 * Every screen carries a "Sample data" chip in its own UI and made-up data only: invented companies ("Sample
 * Traders"), round figures, roles instead of names ("Sales rep 2"), no phone number, no real place beyond Kerala.
 * The ERP screen copies nothing of our own accounting software (Critic, proof 1).
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../..");
const PLAYWRIGHT = process.env.PLAYWRIGHT_DIR || path.join(os.homedir(), ".npm/_npx/705bc6b22212b352/node_modules/playwright");
const { chromium } = require(PLAYWRIGHT);

const MAC = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };
/** name → its viewport; the output is public/samples/<name>.webp */
const SCREENS = {
  "erp-ai-accounting": MAC,
  "app-field-sales": MAC,
  "app-field-sales-visits": PHONE,
  "app-field-sales-order": PHONE,
  "crm-ai-call-note": MAC,
  "ai-step-approval": MAC,
};
const MAX_BYTES = 200 * 1024;

const args = process.argv.slice(2);
const pngAt = args.includes("--png") ? args[args.indexOf("--png") + 1] : undefined;
const names = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--png");
const todo = names.length ? names : Object.keys(SCREENS);
for (const n of todo) if (!SCREENS[n]) throw new Error(`no screen "${n}" (known: ${Object.keys(SCREENS).join(", ")})`);

const MUTE = `(() => {
  const mute = (el) => { try { el.muted = true; el.volume = 0; } catch {} };
  new MutationObserver(() => document.querySelectorAll("audio,video").forEach(mute)).observe(document, { childList: true, subtree: true });
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { mute(this); return play.call(this); };
})();`;

const browser = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
try {
  for (const name of todo) {
    const vp = SCREENS[name];
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2 });
    await ctx.addInitScript(MUTE);
    await ctx.route("**/*", (route) => (route.request().url().startsWith("file:") ? route.continue() : route.abort()));
    const page = await ctx.newPage();
    await page.goto(pathToFileURL(path.join(HERE, `${name}.html`)).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight}`));
    if (!fonts.some((f) => f.startsWith("Poppins"))) throw new Error(`${name}: Poppins didn't load (${fonts.join(", ") || "no fonts"})`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1 || document.documentElement.scrollHeight > innerHeight + 1);
    const png = await page.screenshot({ type: "png" });
    await ctx.close();
    if (pngAt) {
      fs.mkdirSync(pngAt, { recursive: true });
      fs.writeFileSync(path.join(pngAt, `${name}.png`), png);
    }
    let quality = 82;
    let webp;
    for (;;) {
      webp = await sharp(png).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
      if (webp.length <= MAX_BYTES || quality <= 60) break;
      quality -= 4;
    }
    const meta = await sharp(webp).metadata();
    const out = path.join(ROOT, "public/samples", `${name}.webp`);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, webp);
    console.log(
      `${name}: ${meta.width} × ${meta.height}, ${(webp.length / 1024).toFixed(0)} KB at q${quality}${webp.length > MAX_BYTES ? " (OVER 200 KB)" : ""}${overflow ? " (content overflows the screen)" : ""} → public/samples/${name}.webp`,
    );
  }
} finally {
  await browser.close();
}
