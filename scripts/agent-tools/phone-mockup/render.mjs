#!/usr/bin/env node
/**
 * Phone mockups for the social work (work plan 2.5a): a screenshot of a profile inside a plain black phone
 * drawn in CSS (phone.html), centred at 84% of the height on one flat ground, as a 2:1 master. Under
 * object-fit: cover any box from about 0.44:1 to 2.38:1 only trims ground, never the phone (rule 12), so
 * the master suits every tile, rail and hero with no packer help.
 *
 *   node scripts/agent-tools/phone-mockup/render.mjs tejori          (a preset below)
 *   node scripts/agent-tools/phone-mockup/render.mjs --shot <png> --ground <#hex> --out </public path.webp>
 *        [--blur left,top,width,height[,sigma]]... [--share </public path.jpg>]
 *        [--scale 1.333] [--dry] [--to <dir>]
 * A light or a dark capture both work: the status bar takes the shot's own top edge colour (and black or
 * white type on it), so the screen reads as one capture (the Drillshore draft's "theme" switch, made automatic).
 * --to writes the outputs under that folder instead of public/ (a preview to look at before it ships).
 * A preset's screenshot path is read from this checkout, else from the main one (source-media/ is
 * git-ignored, so worktrees don't have it).
 *
 * Run it through bin/heavy: one silent Chrome (Playwright's, channel "chrome", --mute-audio, every media
 * element muted by an init script), local files only (every network request is aborted), no clicks.
 *
 * It only ever takes a REDACTED copy of the screenshot: the blur boxes (in the screenshot's own pixels)
 * are applied with sharp into a temporary file outside the repo before the render, so the original never
 * reaches public/. Blur what the site can't caption: a child's face, a phone number, a lead's name, a
 * client's own figures or claims (Big Deals' "No 1 RERA" bio is the precedent, share-cards.mjs
 * BIG_DEALS_BLUR). Blurred, never retouched; the picture's alt text says what is blurred.
 *
 * Writes the WebP master (q82), optionally a 1200 × 630 JPEG share card (a centre crop), and prints the
 * phone's box as fractions of the master: the `keep` for src/content/media-fit.ts (KEEP) or a case
 * image's keep. The ground must keep at least 3:1 against the phone's dark frame (WCAG 1.4.11) or the
 * run stops.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const sharp = require("sharp");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../../..");
const PLAYWRIGHT = process.env.PLAYWRIGHT_DIR || path.join(os.homedir(), ".npm/_npx/705bc6b22212b352/node_modules/playwright");

/** The phone's outer edge in phone.html: the ground must read against it */
const FRAME = "#1c1d20";

/**
 * Presets. Tejori (founder, 8 Oct 2026; plan 2.5a): its profile on 7 Oct 2026 (git-ignored source-media,
 * dark mode, no status bar). The pinned stat post's figure and line, "92% of users experienced visible
 * flake reduction in 2 weeks*", are Tejori's own claim, which no uncaptioned picture of ours may carry:
 * blurred, with the post's two small claim lines, so its layout stays visible. The unblurred post stays
 * in the page's gallery, captioned as Tejori's. Ground: a light tint of Tejori's own teal (its #284445 is
 * under 2:1 against the frame and the dark screen merges into it).
 */
const PRESETS = {
  tejori: {
    shot: "source-media/tejori-instagram/tejori-profile-grid-clean.png",
    ground: "#8db9b5",
    out: "/work/social/tejori-instagram-profile.webp",
    blur: [
      [254, 624, 80, 42, 9], // "92%"
      [226, 666, 136, 33, 7], // "of users experienced visible flake reduction in 2 weeks*"
      [212, 703, 74, 16, 5], // "Tejori restores scalp health at the root cause: deep scalp imbalance."
      [219, 769, 58, 17, 5], // "Significantly reduces visible flaking and itch."
    ],
  },
};

const argv = process.argv.slice(2);
const opt = (k) => {
  const i = argv.indexOf(`--${k}`);
  return i >= 0 ? argv[i + 1] : undefined;
};
const all = (k) => argv.flatMap((a, i) => (a === `--${k}` ? [argv[i + 1]] : []));
const preset = argv[0] && !argv[0].startsWith("--") ? PRESETS[argv[0]] : undefined;
if (argv[0] && !argv[0].startsWith("--") && !preset) {
  console.error(`unknown preset ${argv[0]} (have: ${Object.keys(PRESETS).join(", ")})`);
  process.exit(2);
}
const job = {
  shot: opt("shot") ?? preset?.shot,
  ground: opt("ground") ?? preset?.ground,
  out: opt("out") ?? preset?.out,
  share: opt("share") ?? preset?.share,
  scale: Number(opt("scale") ?? preset?.scale ?? 1),
  blur: [...(preset?.blur ?? []), ...all("blur").map((b) => b.split(",").map(Number))],
};
const DRY = argv.includes("--dry");
const TO = opt("to") ? path.resolve(opt("to")) : path.join(ROOT, "public");
if (!job.shot || !job.ground || !job.out) {
  console.error("need --shot, --ground and --out (or a preset)");
  process.exit(2);
}

/* ———————— contrast (WCAG 2) ———————— */

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const toHex = (rgb) => "#" + rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("");

const ratio = contrast(job.ground, FRAME);
console.log(`[phone-mockup] ground ${job.ground}: ${ratio.toFixed(2)}:1 against the frame ${FRAME}`);
if (ratio < 3) {
  console.error("[phone-mockup] the ground must keep 3:1 against the phone's frame (WCAG 1.4.11): pick a lighter or darker one");
  process.exit(1);
}

/* ———————— the redacted copy (outside the repo) ———————— */

/** A repo path in this checkout, else in the main checkout (git-ignored source-media lives only there) */
function inRepo(p) {
  const here = path.resolve(ROOT, p);
  if (fs.existsSync(here)) return here;
  const common = execFileSync("git", ["-C", ROOT, "rev-parse", "--path-format=absolute", "--git-common-dir"], { encoding: "utf8" }).trim();
  return path.resolve(path.dirname(common), p);
}
const shotPath = inRepo(job.shot);
const original = fs.readFileSync(shotPath);
const meta = await sharp(original).metadata();
const patches = await Promise.all(
  job.blur.map(async ([left, top, width, height, sigma = 6]) => ({
    input: await sharp(original).extract({ left, top, width, height }).blur(sigma).toBuffer(),
    left,
    top,
  })),
);
const redacted = await sharp(original).composite(patches).png().toBuffer();
const tmp = path.join(os.tmpdir(), `phone-mockup-${process.pid}.png`);
fs.writeFileSync(tmp, redacted);
console.log(`[phone-mockup] ${path.relative(ROOT, shotPath)} ${meta.width} × ${meta.height}, ${patches.length} blur box(es), redacted copy in ${tmp}`);

// the status bar continues the shot's own top edge, so the screen reads as one capture
const { data: top, info } = await sharp(redacted).extract({ left: 0, top: 0, width: meta.width, height: 6 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const sum = [0, 0, 0];
for (let i = 0; i < top.length; i += info.channels) for (let c = 0; c < 3; c++) sum[c] += top[i + c];
const statusBg = toHex(sum.map((v) => v / (top.length / info.channels)));
const statusFg = lum(statusBg) > 0.4 ? "#000000" : "#ffffff";

/* ———————— the render ———————— */

const MUTE = () => {
  const mute = (m) => {
    try {
      m.muted = true;
      m.defaultMuted = true;
      m.volume = 0;
    } catch {}
  };
  const P = HTMLMediaElement.prototype;
  const play = P.play;
  P.play = function () {
    mute(this);
    return play.apply(this, arguments);
  };
  for (const ev of ["play", "playing", "loadedmetadata", "volumechange"])
    document.addEventListener(ev, (e) => e.target instanceof HTMLMediaElement && mute(e.target), true);
};

const { chromium } = require(PLAYWRIGHT);
const browser = await chromium.launch({ channel: "chrome", headless: true, args: ["--mute-audio", "--autoplay-policy=user-gesture-required"] });
let png;
let box;
try {
  const ctx = await browser.newContext({ viewport: { width: 2400, height: 1200 }, deviceScaleFactor: job.scale });
  await ctx.addInitScript(MUTE);
  // local files only: nothing leaves the machine
  await ctx.route((url) => !url.href.startsWith("file:"), (r) => r.abort());
  const page = await ctx.newPage();
  const q = new URLSearchParams({ ground: job.ground, shot: pathToFileURL(tmp).href, statusbg: statusBg, statusfg: statusFg });
  await page.goto(`${pathToFileURL(path.join(HERE, "phone.html")).href}?${q}`, { waitUntil: "load" });
  await page.waitForSelector("body[data-ready]", { timeout: 15000 });
  if ((await page.getAttribute("body", "data-ready")) === "error") throw new Error("the screenshot did not load");
  box = await page.evaluate(() => {
    const m = document.getElementById("master").getBoundingClientRect();
    const p = document.getElementById("phone").getBoundingClientRect();
    return [(p.left - m.left) / m.width, (p.top - m.top) / m.height, (p.right - m.left) / m.width, (p.bottom - m.top) / m.height];
  });
  png = await page.locator("#master").screenshot({ type: "png" });
} finally {
  await browser.close();
  fs.rmSync(tmp, { force: true });
}

/* ———————— outputs ———————— */

const out = path.join(TO, job.out.replace(/^\//, ""));
const webp = await sharp(png).webp({ quality: 82, effort: 6 }).toBuffer();
const size = await sharp(webp).metadata();
if (!DRY) {
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, webp);
}
console.log(`[phone-mockup] ${DRY ? "would write" : "wrote"} ${job.out}: ${size.width} × ${size.height}, ${Math.round(webp.length / 1024)} KB`);
if (job.share) {
  // the share card: a centre crop of the 2:1 master (the phone whole, at 84% of the card's height)
  const W = 1200;
  const H = 630;
  const jpg = await sharp(png)
    .resize(Math.round((H * size.width) / size.height), H)
    .extract({ left: Math.round(((H * size.width) / size.height - W) / 2), top: 0, width: W, height: H })
    .jpeg({ quality: 84, mozjpeg: true, progressive: true })
    .toBuffer();
  if (jpg.length > 300 * 1024) throw new Error(`share card is ${Math.round(jpg.length / 1024)} KB (max 300)`);
  const shareOut = path.join(TO, job.share.replace(/^\//, ""));
  if (!DRY) {
    fs.mkdirSync(path.dirname(shareOut), { recursive: true });
    fs.writeFileSync(shareOut, jpg);
  }
  console.log(`[phone-mockup] ${DRY ? "would write" : "wrote"} ${job.share}: 1200 × 630, ${Math.round(jpg.length / 1024)} KB`);
}
// the keep box, rounded outwards to whole hundredths, and the box aspects it gives under cover
const keep = [Math.floor(box[0] * 100) / 100, Math.floor(box[1] * 100) / 100, Math.ceil(box[2] * 100) / 100, Math.ceil(box[3] * 100) / 100];
const R = size.width / size.height;
const u = Math.max(keep[2] - keep[0], 1 - 2 * keep[0], 2 * keep[2] - 1);
const v = Math.max(keep[3] - keep[1], 1 - 2 * keep[1], 2 * keep[3] - 1);
console.log(`[phone-mockup] phone box ${box.map((x) => x.toFixed(4)).join(", ")} -> keep [${keep.join(", ")}], fits ${(R * u).toFixed(2)} to ${(R / v).toFixed(2)} under cover`);
