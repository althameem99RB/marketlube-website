/**
 * The category portfolios' share cards: each portfolio's cover slide as a 1200 x 630 JPEG in
 * public/portfolios/og/<slug>.jpg (the page's og:image: LinkedIn and WhatsApp show no WebP).
 * Run against a running server after a cover's copy or wall changes:
 *   NODE_PATH=<playwright>/node_modules node scripts/agent-tools/portfolio-og.mjs [base=http://localhost:3111] [slug ...]
 * With no slug it makes every portfolio's card (the slugs are read from src/app/<slug>-portfolio).
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ROOT = path.resolve(import.meta.dirname, "../..");
const [base = "http://localhost:3111", ...asked] = process.argv.slice(2);
const slugs = asked.length
  ? asked
  : fs.readdirSync(path.join(ROOT, "src/app")).filter((d) => /-portfolio$/.test(d) && d !== "website-portfolio");
const out = path.join(ROOT, "public/portfolios/og");
fs.mkdirSync(out, { recursive: true });

const browser = await chromium.launch({ channel: "chrome", args: ["--mute-audio"] });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const slug of slugs) {
  await page.goto(`${base}/${slug}?view=slides`, { waitUntil: "domcontentloaded", timeout: 240000 });
  await page.waitForSelector(".pf-deck .pfs-cover-card", { timeout: 120000 });
  // the card is the slide alone: no deck controls, no dev badge, the wall a little further on
  await page.addStyleTag({ content: ".zd-top,.zd-bottom,nextjs-portal{display:none!important}.pf-deck{--chrome:calc(var(--u)*3)!important}" });
  await page.waitForLoadState("networkidle", { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(3500);
  await page.screenshot({ path: path.join(out, `${slug}.jpg`), type: "jpeg", quality: 88 });
  console.log(`${slug}.jpg ${(fs.statSync(path.join(out, `${slug}.jpg`)).size / 1024).toFixed(0)} KB`);
}
await browser.close();
