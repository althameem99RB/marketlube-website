#!/usr/bin/env node
/**
 * Prints the ZAJEL proposal deck (/proposal/zajel) to the slides PDF its download menu offers:
 * one 1280 x 720 page per slide, from the deck's own print styles (src/app/proposal/zajel/deck.css).
 *
 *   ZAJEL_DECK_PASSWORD=... node scripts/agent-tools/zajel-deck-pdf.mjs [base=http://localhost:3111]
 *
 * Needs Playwright (not a project dependency: install it in a scratch folder and run with
 * NODE_PATH=<that folder>/node_modules) and Google Chrome. Writes
 * private/proposals/zajel/Zajel_SEO_Proposal_Slides.pdf. Re-run it whenever a slide changes.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = path.join(ROOT, "private/proposals/zajel/Zajel_SEO_Proposal_Slides.pdf");
const base = process.argv[2] || "http://localhost:3111";
const password = process.env.ZAJEL_DECK_PASSWORD;
if (!password) {
  console.error("Set ZAJEL_DECK_PASSWORD");
  process.exit(1);
}

const browser = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await page.goto(`${base}/proposal/zajel`, { waitUntil: "networkidle" });
  await page.fill("#zd-pw", password);
  await page.click(".zd-gate-btn");
  await page.waitForSelector(".zd-slide", { timeout: 30000 });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print", reducedMotion: "reduce" });
  await page.waitForTimeout(500);
  // A slide whose content is taller than its page would be cut off in the PDF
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
