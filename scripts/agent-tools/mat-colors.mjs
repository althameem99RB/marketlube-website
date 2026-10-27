#!/usr/bin/env node
/**
 * mat-colors.mjs: the mats pictures are drawn whole on, sampled once per picture (crop fix, work plan
 * 2.5 rule 3).
 *
 * WHY
 *   Where a box would cut what a picture shows (a phone mockup in a wide /work tile), the tile draws the
 *   picture whole, centred, on a mat of its own edge colours (src/lib/fit.ts drawFor; the mat-x and mat-y
 *   utilities in globals.css). This script samples the four edges of every picture that can be drawn
 *   whole and writes them to src/lib/mat-colors.json; the pages hand them to the tiles as inline custom
 *   properties (src/lib/mats.ts). A picture with no entry keeps the tile's ink. It generalises
 *   nav-preview-colors.mjs (top and bottom, for the mega menu's 4:5 frame) to all four edges, with the
 *   same rule per edge (edge-colour.mjs).
 *
 * WHAT IT SAMPLES
 *   Every slide of the work library (src/lib/work-slides.ts library(), review mode), every picture of a
 *   real project (cover and gallery), every case study's cover and every brand study's cover page. The
 *   picture is the one a tile shows: local files from public/ resized to 640 px wide (Cloudinary went on
 *   17 Oct 2026; its old entries are dropped). Per edge: the outer 1% of rows or columns (2 at least).
 *
 * RUN (after adding work; under two minutes)
 *   node scripts/agent-tools/mat-colors.mjs           samples pictures with no entry, and local files that changed
 *   --all        re-sample every picture
 *   --check      no network, no writes: list pictures with no mat or a changed file; exit 1 if any
 *   --only <s>   only pictures whose src contains <s>
 *   --dry        sample and print, write nothing
 *
 * OUTPUT
 *   src/lib/mat-colors.json: mats[src] = "#left #right #top #bottom" ("-" for a transparent edge), keyed by
 *   the raw src the tiles hand next/image; files[src] = a short content hash for local pictures. Sorted
 *   keys, so a re-run with nothing new is a no-op diff.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { register } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { hex, stripColour } from "./edge-colour.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = path.join(ROOT, "src") + "/";
const OUT = path.join(SRC, "lib/mat-colors.json");

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f) => {
  const i = args.indexOf(f);
  return i >= 0 ? args[i + 1] : undefined;
};
const ALL = has("--all");
const CHECK = has("--check");
const DRY = has("--dry");
const ONLY = val("--only");

if (!process.features?.typescript && !process.execArgv.some((a) => a.includes("strip-types"))) {
  // Node 22 needs the flag to import the site's TypeScript; Node 23.6+ strips types by default
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", fileURLToPath(import.meta.url), ...args], {
    stdio: "inherit",
  });
  process.exit(r.status ?? 1);
}

// Review mode, so every picture the live build can show is covered (as nav-preview-colors.mjs)
delete process.env.VERCEL_ENV;

// The app resolves "@/..." to src/ and imports siblings without an extension (bundler resolution)
register(
  "data:text/javascript," +
    encodeURIComponent(`
      import fs from "node:fs";
      import { pathToFileURL, fileURLToPath } from "node:url";
      const SRC = ${JSON.stringify(SRC)};
      const find = (base) => [base + ".ts", base + ".tsx", base + "/index.ts", base].find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
      export async function resolve(s, c, next) {
        if (s.startsWith("@/")) {
          const hit = find(SRC + s.slice(2));
          if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
        }
        if (s.startsWith(".") && !/\\.[cm]?[jt]sx?$/.test(s) && c.parentURL?.startsWith("file:")) {
          const hit = find(fileURLToPath(new URL(s, c.parentURL)));
          if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
        }
        return next(s, c);
      }
    `),
);

const { library } = await import(pathToFileURL(SRC + "lib/work-slides.ts").href);
const { realProjects } = await import(pathToFileURL(SRC + "content/projects/real.ts").href);
const { media, cldSrc } = await import(pathToFileURL(SRC + "content/media.ts").href);
const { caseStudies } = await import(pathToFileURL(SRC + "content/case-studies.ts").href);
const { brandStudies, coverOf } = await import(pathToFileURL(SRC + "content/brand-studies.ts").href);
const { default: imageLoader } = await import(pathToFileURL(SRC + "lib/image-loader.ts").href);

/**
 * A picture as the tiles draw it: its /public file, a lost film's still among them (project-meta posterSrc), or
 * the colour block of a key that went with Cloudinary
 */
const mediaSrc = (key) => cldSrc(media[key]);
/** The dead cloud's files (src/lib/gone-media.ts): their old entries are dropped, nothing draws them again */
const GONE = "https://res.cloudinary.com/dihhxzfq3/";

const srcs = new Map(); // src → where it comes from (for the log)
const add = (src, from) => {
  if (src && !srcs.has(src) && !src.startsWith("https://images.unsplash.com/")) srcs.set(src, from);
};
for (const s of library()) add(s.src, s.id);
for (const p of realProjects) for (const a of [p.cover, ...p.gallery]) if (a.type === "media") add(mediaSrc(a.key), `p:${a.key}`);
for (const cs of caseStudies) add(cs.cover?.src, `c:${cs.slug}:cover`);
for (const b of brandStudies) add(coverOf(b)?.src, `b:${b.slug}:cover`);

let sharp;
try {
  sharp = (await import("sharp")).default;
  sharp.cache(false);
} catch {
  console.error("[mat-colors] sharp is not installed (it ships with next): nothing sampled");
  process.exit(1);
}

const localPath = (src) => path.join(ROOT, "public", decodeURIComponent(src.split("?")[0]));
const fileHash = (buf) => createHash("sha1").update(buf).digest("hex").slice(0, 10);

async function bytesOf(src) {
  if (src.startsWith("/")) {
    const buf = fs.readFileSync(localPath(src));
    return { buf, hash: fileHash(buf) };
  }
  // what a tile shows: the site loader's 640 px URL (Cloudinary f_auto,q_auto,w_640,c_limit)
  const url = imageLoader({ src, width: 640 });
  let err;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { accept: "image/webp,image/png,image/jpeg,*/*" } });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return { buf: Buffer.from(await res.arrayBuffer()) };
    } catch (e) {
      err = e;
    }
  }
  throw err;
}

async function sample(src) {
  const { buf, hash } = await bytesOf(src);
  const { data, info } = await sharp(buf)
    .rotate()
    .resize({ width: 640, withoutEnlargement: true })
    .toColourspace("srgb")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const W = info.width;
  const H = info.height;
  const rows = Math.max(2, Math.round(H * 0.01));
  const cols = Math.max(2, Math.round(W * 0.01));
  const edge = (rect) => {
    const e = stripColour(data, W, rect);
    return e.colour ? hex(e.colour) : "-";
  };
  const mat = [
    edge({ x0: 0, x1: cols, y0: 0, y1: H }),
    edge({ x0: W - cols, x1: W, y0: 0, y1: H }),
    edge({ x0: 0, x1: W, y0: 0, y1: rows }),
    edge({ x0: 0, x1: W, y0: H - rows, y1: H }),
  ].join(" ");
  return { hash, mat, size: `${W}x${H}` };
}

const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const mats = { ...(prev.mats ?? {}) };
const files = { ...(prev.files ?? {}) };
const pieces = [...srcs].filter(([src, from]) => !ONLY || src.includes(ONLY) || from.includes(ONLY));

const stale = (src) => {
  if (!(src in mats)) return "new";
  if (src.startsWith("/")) {
    try {
      if (files[src] !== fileHash(fs.readFileSync(localPath(src)))) return "file changed";
    } catch {
      return "file missing";
    }
  }
  return null;
};

console.log(`[mat-colors] ${srcs.size} pictures can be drawn whole`);
if (CHECK) {
  const bad = pieces.map(([src, from]) => [src, from, stale(src)]).filter(([, , why]) => why);
  for (const [src, from, why] of bad) console.log(`  ${why.padEnd(12)} ${from}  ${src}`);
  console.log(bad.length ? `[mat-colors] ${bad.length} to sample: run without --check` : "[mat-colors] every picture has its mat");
  process.exit(bad.length ? 1 : 0);
}

const todo = pieces.filter(([src]) => ALL || stale(src));
console.log(`[mat-colors] sampling ${todo.length}${ALL ? " (all)" : ""}`);
const failed = [];
const queue = [...todo];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let item = queue.shift(); item; item = queue.shift()) {
      const [src, from] = item;
      try {
        const r = await sample(src);
        mats[src] = r.mat;
        if (r.hash) files[src] = r.hash;
        else delete files[src];
        console.log(`  ${from.padEnd(34)} ${r.size.padEnd(8)} l r t b ${r.mat}`);
      } catch (e) {
        failed.push(src);
        console.log(`  FAILED ${from} ${src}: ${String(e?.message ?? e).slice(0, 160)}`);
      }
    }
  }),
);

for (const k of Object.keys(mats)) if (k.startsWith(GONE) && !srcs.has(k)) delete mats[k];
for (const k of Object.keys(files)) if (k.startsWith(GONE) && !srcs.has(k)) delete files[k];
const sorted = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
const out = {
  about:
    "Generated by scripts/agent-tools/mat-colors.mjs (do not edit by hand). A picture drawn whole sits on a mat of its own edge colours: left, right, top, bottom ('-' for a transparent edge). Keyed by the raw src the tiles hand next/image; files = content hashes of local pictures (stale check).",
  mats: sorted(mats),
  files: sorted(files),
};
if (DRY) console.log("[mat-colors] --dry: nothing written");
else {
  const next = JSON.stringify(out, null, 2) + "\n";
  const before = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (next !== before) fs.writeFileSync(OUT, next);
  console.log(`[mat-colors] ${next === before ? "unchanged" : "wrote"} ${path.relative(ROOT, OUT)}: ${Object.keys(mats).length} mats`);
}
if (failed.length) {
  console.log(`[mat-colors] ${failed.length} failed (network?): re-run to retry; they keep the tile's ink meanwhile`);
  process.exit(2);
}
