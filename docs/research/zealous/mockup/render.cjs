// Zealous Learning: the 2:1 Instagram phone mockup (3200 x 1600 master on Zealous red) and its crop-check sheet.
// Drillshore's renderer (scratchpad/drillshore/mockup), one muted headless Chrome, local files only, no clicks.
const { chromium } = require(process.env.HOME + "/.npm/_npx/705bc6b22212b352/node_modules/playwright");
const path = require("path");

const DIR = __dirname;
const file = (p) => "file://" + path.join(DIR, p);
const MUTE = `(() => {
  const mute = (el) => { try { el.muted = true; el.volume = 0; } catch (e) {} };
  const orig = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { mute(this); return orig.apply(this, arguments); };
  new MutationObserver(() => document.querySelectorAll("video,audio").forEach(mute)).observe(document, { childList: true, subtree: true });
})();`;
const MASTER = { out: "zealous-ig-phone-red-light.png", ground: "#d32626", theme: "light", shot: "../instagram/ig-clean-nobar-light-a1-mockup-v3.png" };

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--mute-audio", "--autoplay-policy=user-gesture-required"] });
  try {
    // 2400 x 1200 CSS px at 4/3 = a 3200 x 1600 master (the screen is then about 600 px wide)
    const ctx = await browser.newContext({ viewport: { width: 2400, height: 1200 }, deviceScaleFactor: 4 / 3 });
    await ctx.addInitScript(MUTE);
    const page = await ctx.newPage();
    const url = file("phone.html") + `?ground=${encodeURIComponent(MASTER.ground)}&theme=${MASTER.theme}&under=1&bar=${encodeURIComponent("#fbfbfb")}&shot=${encodeURIComponent(MASTER.shot)}`;
    await page.goto(url, { waitUntil: "load" });
    await page.waitForFunction(() => { const i = document.getElementById("shot"); return i.complete && i.naturalWidth > 0; });
    await page.waitForTimeout(300);
    await page.locator("#master").screenshot({ path: path.join(DIR, MASTER.out) });
    console.log("wrote", MASTER.out);
    await ctx.close();

    const sheet = await browser.newContext({ viewport: { width: 2620, height: 420 }, deviceScaleFactor: 1 });
    await sheet.addInitScript(MUTE);
    const sp = await sheet.newPage();
    const a = encodeURIComponent(file(MASTER.out));
    await sp.goto(file("crops.html") + `?a=${a}&aLabel=${encodeURIComponent("Zealous: 2:1 master on Zealous red, phone at 84% of the height, in every tile shape (object-fit: cover, centred)")}`, { waitUntil: "load" });
    await sp.waitForTimeout(600);
    await sp.locator("#sheet").screenshot({ path: path.join(DIR, "crop-check.png") });
    console.log("wrote crop-check.png");
  } finally {
    await browser.close();
  }
})();
