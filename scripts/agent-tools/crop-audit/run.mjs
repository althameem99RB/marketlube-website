// Crop audit runner (auditor C). One silent Chromium, one context per width, pages in turn.
// usage: node run.mjs --site local|prod --widths 390,1680 --dpr 2 --pages work,work-social,... (or --pages work-all) --out dir
// One width per run through bin/heavy keeps one browser alive at a time; app links (mailto, tel, sms,
// WhatsApp) are aborted, analytics blocked, every media element muted (Chromium --mute-audio and an
// init script). Then: subjects.mjs, analyze.mjs, findings.mjs, compare.mjs (all read config.mjs).
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
import { DIR, PORT, PLAYWRIGHT } from './config.mjs';
const { chromium } = require(PLAYWRIGHT);

const argv = process.argv.slice(2);
const arg = (k, d) => { const i = argv.indexOf('--' + k); return i >= 0 ? argv[i + 1] : d; };
const site = arg('site', 'local');
const widths = arg('widths', '390,768,1024,1280,1440,1680,1920').split(',').map(Number);
const dprArg = arg('dpr', 'auto');
const outDir = arg('out', path.join(DIR, 'data'));
const BASE = site === 'prod' ? 'https://marketlube.in' : `http://localhost:${arg('port', PORT)}`;
const HEIGHTS = { 390: 844, 768: 1024, 1024: 768, 1280: 800, 1440: 900, 1680: 1050, 1920: 1080 };

const INDUSTRIES = ['real-estate', 'healthcare', 'education', 'restaurants-cafes', 'hotels-tourism', 'retail-ecommerce', 'jewellery', 'construction-interiors', 'automotive', 'fashion-textiles', 'fmcg-food-brands', 'beauty-wellness'];
const TYPES = ['websites', 'ecommerce', 'crm-software', 'apps', 'ui-ux', 'branding', 'packaging-print', 'social', 'performance', 'video', 'seo'];
const SERVICES = ['performance-marketing', 'social-media-marketing', 'seo', 'branding', 'packaging-design', 'video-production', 'ai-video-production', 'saas-explainer-videos', 'web-development', 'ecommerce-development', 'ui-ux-design', 'crm-development', 'custom-software-development', 'ai-automation', 'app-development', 'it-support'];
const ALL = {
  work: '/work',
  ...Object.fromEntries(TYPES.map((t) => [`work-${t}`, `/work?type=${t}`])),
  ...Object.fromEntries(INDUSTRIES.map((i) => [`work-ind-${i}`, `/work?industry=${i}`])),
  'work-index': '/work?view=index',
  home: '/',
  'case-studies': '/case-studies',
  'case-branding': '/case-studies/branding',
  ...Object.fromEntries(SERVICES.map((s) => [`svc-${s}`, `/services/${s}`])),
};
const pageArg = arg('pages', 'all');
const pages = pageArg === 'all' ? Object.keys(ALL) : pageArg === 'work-all' ? Object.keys(ALL).filter((k) => k.startsWith('work')) : pageArg.split(',');
fs.mkdirSync(outDir, { recursive: true });

const inpage = fs.readFileSync(new URL('./inpage.js', import.meta.url), 'utf8');
const relaysJs = fs.readFileSync(new URL('./relays.js', import.meta.url), 'utf8');
const mode = arg('mode', 'measure');

const BLOCK = /googletagmanager|google-analytics|analytics\.google|clarity\.ms|doubleclick|facebook\.net|connect\.facebook|_vercel\/insights|_vercel\/speed-insights|vitals\.vercel/;

const MUTE = () => {
  try { localStorage.setItem('ml-consent', 'denied'); } catch {}
  const mute = (m) => { try { m.muted = true; m.defaultMuted = true; m.volume = 0; } catch {} };
  const P = HTMLMediaElement.prototype;
  const play = P.play;
  P.play = function () { mute(this); return play.apply(this, arguments); };
  for (const ev of ['play', 'playing', 'loadedmetadata', 'volumechange']) document.addEventListener(ev, (e) => { if (e.target instanceof HTMLMediaElement && (!e.target.muted || e.target.volume)) mute(e.target); }, true);
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    const Wrapped = function (...a) { const ctx = new AC(...a); try { ctx.suspend(); } catch {} return ctx; };
    Wrapped.prototype = AC.prototype;
    window.AudioContext = Wrapped; window.webkitAudioContext = Wrapped;
  }
};

const browser = await chromium.launch({
  channel: 'chrome',
  headless: true,
  args: ['--mute-audio', '--autoplay-policy=user-gesture-required', '--disable-features=MediaSessionService', '--js-flags=--max-old-space-size=512'],
});
const t0 = Date.now();
try {
  for (const w of widths) {
    const dpr = dprArg === 'auto' ? (w === 390 || w === 1680 ? 2 : 1) : Number(dprArg);
    const context = await browser.newContext({
      viewport: { width: w, height: HEIGHTS[w] || 900 },
      deviceScaleFactor: dpr,
      reducedMotion: 'reduce',
      isMobile: w < 768,
      hasTouch: w < 768,
      userAgent: w < 768
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1 CropAudit'
        : undefined,
    });
    await context.addInitScript(MUTE);
    await context.route(BLOCK, (r) => r.abort());
    // never follow app links
    await context.route(/^(mailto|tel|sms|whatsapp):|wa\.me|api\.whatsapp\.com/, (r) => r.abort());
    for (const key of pages) {
      const url = BASE + ALL[key];
      const file = path.join(outDir, `${mode === 'relays' ? 'relays__' : ''}${site}__${key}__${w}.json`);
      if (fs.existsSync(file) && !argv.includes('--force')) continue;
      const page = await context.newPage();
      const started = Date.now();
      let recs = [], err = null, scrollH = 0;
      try {
        await page.goto(url, { waitUntil: 'load', timeout: 90000 });
        await page.waitForTimeout(600);
        await page.evaluate(() => {
          document.documentElement.setAttribute('data-cv-done', '');
          const st = document.createElement('style');
          st.textContent = '.cv-defer{content-visibility:visible!important}';
          document.head.appendChild(st);
          document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
          document.querySelectorAll('details').forEach((d) => { d.open = true; });
        });
        // one pass down the page (lazy islands, in-view frames), then back to the top
        scrollH = await page.evaluate(() => document.documentElement.scrollHeight);
        const vh = HEIGHTS[w] || 900;
        for (let y = 0; y < scrollH; y += Math.round(vh * 0.9)) {
          await page.evaluate((yy) => window.scrollTo(0, yy), y);
          await page.waitForTimeout(90);
        }
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.evaluate(() => Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.addEventListener('load', r, { once: true }); i.addEventListener('error', r, { once: true }); setTimeout(r, 12000); }))));
        await page.waitForTimeout(300);
        recs = mode === 'relays'
          ? await page.evaluate(`(async () => { ${relaysJs}; return await __relays(); })()`)
          : await page.evaluate(`(async () => { ${inpage}; return await __measure({ min: 40 }); })()`);
        scrollH = await page.evaluate(() => document.documentElement.scrollHeight);
      } catch (e) {
        err = String(e).slice(0, 400);
      }
      fs.writeFileSync(file, JSON.stringify({ site, key, url, width: w, height: HEIGHTS[w] || 900, dpr, scrollH, err, ms: Date.now() - started, recs }));
      console.log(`${site} ${key} ${w}@${dpr}x ${recs.length} recs ${err ? 'ERR ' + err : ''} ${((Date.now() - started) / 1000).toFixed(1)}s`);
      await page.close();
    }
    await context.close();
  }
} finally {
  await browser.close();
  console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
