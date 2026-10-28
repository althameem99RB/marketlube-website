#!/usr/bin/env node
/**
 * The concept builds' write-up pictures (27 Oct 2026). For each slug: one fresh capture of its demo
 * (demo-shot.mjs, through the heavy wrapper, muted), then the pictures the write-up, the hub, the Gulf pages
 * and the share card use, in public/concept-builds/<slug>/:
 *   cover.webp + cover.jpg  the top of the desktop page, 1440 x 900 (cards, hero walls; the JPEG feeds next/og)
 *   desktop.(webp|jpg)      the whole desktop page at 1440 wide (JPEG when taller than WebP allows)
 *   mobile.(webp|jpg)       the whole phone page
 *   mobile-top.webp         the top of the phone page (the hero walls' tall tiles)
 * and writes src/content/concept-builds/shots.json (paths and sizes) for src/content/concept-builds.ts.
 *
 * Usage (from the repo root): PLAYWRIGHT_DIR=<dir> node scripts/agent-tools/concept-shots.mjs <slug> [slug ...]
 * Captures run one at a time; each waits for a heavy slot.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SCRATCH = process.env.SHOT_SCRATCH || path.join(os.tmpdir(), "concept-shots");
const MANIFEST = path.join(REPO, "src/content/concept-builds/shots.json");
const slugs = process.argv.slice(2);
if (!slugs.length) {
  console.error("usage: concept-shots.mjs <slug> [slug ...]");
  process.exit(1);
}
const WEBP_MAX = 16383;
const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};

async function write(src, out, { width, jpgOnly = false } = {}) {
  let img = sharp(src);
  if (width) img = img.resize({ width, withoutEnlargement: true });
  const buf = await img.toBuffer();
  const meta = await sharp(buf).metadata();
  const tall = meta.height > WEBP_MAX;
  const file = `${out}.${tall || jpgOnly ? "jpg" : "webp"}`;
  if (tall || jpgOnly) await sharp(buf).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  else await sharp(buf).webp({ quality: 80, effort: 5 }).toFile(file);
  return { file, width: meta.width, height: meta.height };
}

const pub = (f) => "/" + path.relative(path.join(REPO, "public"), f).split(path.sep).join("/");

for (const slug of slugs) {
  const shotDir = path.join(SCRATCH, slug);
  fs.mkdirSync(shotDir, { recursive: true });
  console.log(`capturing ${slug} ...`);
  execFileSync(path.join(REPO, "scripts/agent-tools/heavy"), ["node", path.join(REPO, "scripts/agent-tools/demo-shot.mjs"), slug, shotDir], {
    stdio: "inherit",
    env: { ...process.env, DEMO_SHOT_FINAL: "1" },
  });
  const out = path.join(REPO, "public/concept-builds", slug);
  fs.mkdirSync(out, { recursive: true });
  const cover = await write(path.join(shotDir, "desktop-top.jpg"), path.join(out, "cover"));
  const coverJpg = await write(path.join(shotDir, "desktop-top.jpg"), path.join(out, "cover"), { jpgOnly: true });
  const desktop = await write(path.join(shotDir, "desktop.jpg"), path.join(out, "desktop"), { width: 1440 });
  const mobile = await write(path.join(shotDir, "mobile.jpg"), path.join(out, "mobile"), { width: 780 });
  const mobileTop = await write(path.join(shotDir, "mobile-top.jpg"), path.join(out, "mobile-top"), { width: 780 });
  // re-read the manifest just before writing, so two capture runs in parallel never drop each other's entries
  const fresh = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
  Object.assign(manifest, fresh);
  manifest[slug] = {
    cover: { src: pub(cover.file), width: cover.width, height: cover.height },
    coverJpg: pub(coverJpg.file),
    desktop: { src: pub(desktop.file), width: desktop.width, height: desktop.height },
    mobile: { src: pub(mobile.file), width: mobile.width, height: mobile.height },
    mobileTop: { src: pub(mobileTop.file), width: mobileTop.width, height: mobileTop.height },
  };
  fs.mkdirSync(path.dirname(MANIFEST), { recursive: true });
  fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + "\n");
  console.log(`  ${slug}: cover ${cover.width}x${cover.height}, desktop ${desktop.width}x${desktop.height}, mobile ${mobile.width}x${mobile.height}`);
}
