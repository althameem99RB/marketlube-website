#!/usr/bin/env node
/**
 * Prints a client proposal deck (/proposal/<slug>) to the slides PDF its download menu offers: one
 * 1280 x 720 page per slide, from the deck's own print styles. Same method as zajel-deck-pdf.mjs.
 *
 *   node scripts/agent-tools/deck-pdf.mjs <slug> <file name> [base=http://localhost:3111]
 *   e.g. node scripts/agent-tools/deck-pdf.mjs jaibharath JaiBharath_Website_SEO_Proposal.pdf
 *
 * Needs Playwright (not a project dependency: run with NODE_PATH=<a folder with playwright>/node_modules)
 * and Google Chrome; the browser is always muted. Writes private/proposals/<slug>/<file name> and warns
 * about any slide taller than its page. Re-run it whenever a slide changes.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const [slug, name, base = "http://localhost:3111"] = process.argv.slice(2);
if (!slug || !/^[a-z0-9-]+$/.test(slug) || !name || !name.endsWith(".pdf")) {
  console.error("usage: deck-pdf.mjs <slug> <file name>.pdf [base]");
  process.exit(1);
}
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "private/proposals", slug, name);
fs.mkdirSync(path.dirname(OUT), { recursive: true });

const browser = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto(`${base}/proposal/${slug}`, { waitUntil: "networkidle" });
  await page.waitForSelector(".zd-slide", { timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print", reducedMotion: "reduce" });
  await page.waitForTimeout(500);
  const tight = await page.evaluate(() =>
    [...document.querySelectorAll(".zd-slide .zd-scroll")]
      .map((s, i) => [i + 1, s.scrollHeight - s.clientHeight])
      .filter(([, over]) => over > 0),
  );
  for (const [n, over] of tight) console.warn(`slide ${n}: ${over}px taller than its page`);
  await page.pdf({ path: OUT, width: "1280px", height: "720px", printBackground: true, preferCSSPageSize: true });
  const slides = await page.locator(".zd-slide").count();
  console.log(`wrote ${path.relative(ROOT, OUT)} (${slides} slides)`);
} finally {
  await browser.close();
}
