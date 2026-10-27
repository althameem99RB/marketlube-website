#!/usr/bin/env node
/**
 * Concept-build images (27 Oct 2026): turns one generated picture into responsive WebP files for a demo.
 *
 * Usage (from the repo root):
 *   node scripts/agent-tools/demo-images.mjs <in.png|jpg|webp> <outdir> <name> [--widths 640,1024,1600,2400] [--avif]
 *     [--quality 78] [--crop x,y,w,h]
 * Writes <outdir>/<name>-<w>.webp for each width up to the source width (never upscales), and with --avif the
 * same as .avif. Prints JSON: name, width, height, ratio, files, srcset (absolute /demos/... paths when the outdir
 * is under public/), a 24 px blurred LQIP data URI for placeholders, and the bytes written.
 * Light work (sharp); safe to run without the heavy wrapper.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const argv = process.argv.slice(2);
const [input, outdir, name] = argv;
if (!input || !outdir || !name) {
  console.error("usage: demo-images.mjs <in> <outdir> <name> [--widths 640,1024,1600,2400] [--avif] [--quality 78] [--crop x,y,w,h]");
  process.exit(1);
}
const opt = (k, d) => {
  const i = argv.indexOf(k);
  return i > -1 ? argv[i + 1] : d;
};
const widths = String(opt("--widths", "640,1024,1600,2400")).split(",").map((n) => parseInt(n, 10)).filter(Boolean);
const quality = parseInt(opt("--quality", "78"), 10);
const avif = argv.includes("--avif");
const crop = opt("--crop", "");

fs.mkdirSync(outdir, { recursive: true });
let base = sharp(input, { failOn: "none" }).rotate();
if (crop) {
  const [left, top, width, height] = crop.split(",").map((n) => parseInt(n, 10));
  base = base.extract({ left, top, width, height });
}
const buf = await base.toBuffer();
const meta = await sharp(buf).metadata();
const W = meta.width, H = meta.height;
const use = [...new Set(widths.map((w) => Math.min(w, W)))].sort((a, b) => a - b);
const pub = path.resolve("public");
const absOut = path.resolve(outdir);
const urlOf = (f) => (absOut.startsWith(pub) ? "/" + path.relative(pub, f).split(path.sep).join("/") : f);

const files = [];
let bytes = 0;
for (const w of use) {
  const f = path.join(absOut, `${name}-${w}.webp`);
  await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality, effort: 5 }).toFile(f);
  const s = fs.statSync(f).size;
  bytes += s;
  files.push({ file: urlOf(f), width: w, height: Math.round((w * H) / W), bytes: s });
  if (avif) {
    const fa = path.join(absOut, `${name}-${w}.avif`);
    await sharp(buf).resize({ width: w, withoutEnlargement: true }).avif({ quality: Math.max(40, quality - 26), effort: 4 }).toFile(fa);
    const sa = fs.statSync(fa).size;
    bytes += sa;
    files.push({ file: urlOf(fa), width: w, height: Math.round((w * H) / W), bytes: sa });
  }
}
const lqip = await sharp(buf).resize({ width: 24 }).blur(1.2).webp({ quality: 40 }).toBuffer();
const webp = files.filter((f) => f.file.endsWith(".webp"));
console.log(JSON.stringify({
  name, width: W, height: H, ratio: +(W / H).toFixed(4),
  files,
  srcset: webp.map((f) => `${f.file} ${f.width}w`).join(", "),
  avifSrcset: avif ? files.filter((f) => f.file.endsWith(".avif")).map((f) => `${f.file} ${f.width}w`).join(", ") : undefined,
  lqip: `data:image/webp;base64,${lqip.toString("base64")}`,
  bytes,
}, null, 1));
