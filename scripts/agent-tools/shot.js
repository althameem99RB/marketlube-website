// Screenshot helper for agents: node shot.js <path-or-url> <out.png> [width=1440] [full|top]
// Prints console errors, failed requests and horizontal-overflow offenders.
const { chromium } = require('playwright');
(async () => {
  const [, , target, out, w = '1440', mode = 'top'] = process.argv;
  const width = parseInt(w, 10);
  const mobile = width < 600;
  const url = /^https?:/.test(target) ? target : `http://localhost:3111${target.startsWith('/') ? '' : '/'}${target}`;
  const browser = await chromium.launch({ channel: 'chrome' });
  const ctx = await browser.newContext({
    viewport: { width, height: mobile ? 844 : 900 },
    deviceScaleFactor: mobile ? 3 : 1,
    isMobile: mobile,
    hasTouch: mobile,
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push('console: ' + m.text().slice(0, 300)));
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e).slice(0, 300)));
  page.on('requestfailed', (r) => errors.push('failed: ' + r.url().slice(0, 200)));
  const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 180000 });
  await page.waitForLoadState('load', { timeout: 15000 }).catch(() => {}); await page.waitForTimeout(1500);
  if (mode === 'full') {
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += innerHeight * 0.8) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
      scrollTo(0, 0);
    });
    await page.waitForTimeout(800);
  }
  const overflow = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth <= vw + 1) return [];
    return [...document.querySelectorAll('body *')]
      .filter((el) => el.getBoundingClientRect().right > vw + 1)
      .slice(0, 8)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} right=${Math.round(el.getBoundingClientRect().right)}`);
  });
  await page.screenshot({ path: out, fullPage: mode === 'full' });
  console.log(`status ${res && res.status()} · ${url} · ${width}px · ${mode}`);
  if (overflow.length) console.log('OVERFLOW (page wider than viewport):\n  ' + overflow.join('\n  '));
  if (errors.length) console.log('ERRORS:\n  ' + errors.slice(0, 15).join('\n  '));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
