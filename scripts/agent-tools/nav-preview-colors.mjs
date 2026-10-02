#!/usr/bin/env node
/**
 * nav-preview-colors.mjs: the mega menu's mat colours, sampled once per picture.
 *
 * WHY
 *   The desktop mega menu shows each item's work in a 4:5 frame (MegaMenu.tsx). A landscape
 *   piece (a brand page at 1.56, a site still at 1.6) shows whole there instead of losing its
 *   words to a crop, so the frame keeps a band above and below it. This script samples each
 *   such picture's own top and bottom edge colour with sharp and writes them to
 *   src/components/layout/nav-preview-colors.json. /nav-previews.json
 *   (src/app/nav-previews.json/route.ts) attaches them to the slides it serves, and the menu
 *   paints the bands in them: a style value, nothing computed in the browser. A piece with no
 *   entry keeps the frame's own colour, as before.
 *
 * WHAT IT SAMPLES
 *   Every slide of the work library (src/lib/work-slides.ts library(), review mode, so every
 *   project the live build can show is covered) whose rounded ratio is over WHOLE_OVER
 *   (src/components/layout/navTypes.ts): the pieces the frame shows whole. The picture is the
 *   one the menu shows: Cloudinary at w_640 (fetched), local files from public/ resized to
 *   640 px wide. Per edge: the outer 1% of rows (2 at least). The mat is the colour that
 *   continues the most of that edge: among the strip's six busiest colours and its average, the
 *   one with the least total difference from the strip's pixels, each pixel counting at most
 *   CAP (past that a colour simply does not match). A solid edge (a page's paper, a site's
 *   header bar) gets exactly its colour, so the band reads as more of the same paper; a split
 *   edge gets its larger part (a teal wall beside a tan card: teal); a busy photo edge gets the
 *   tone nearest most of it, never a muddy mix of everything (checked by eye on 16 busy pieces,
 *   1 Oct 2026). Transparent edges are skipped (the frame shows through). Top and bottom
 *   closer than 2 (CIEDE2000) are stored as one colour.
 *
 * RUN (after adding work, the way scripts/capture-sites.mjs is run; under a minute)
 *   node --experimental-strip-types scripts/agent-tools/nav-preview-colors.mjs
 *       samples pieces with no entry, and local pictures whose file changed; keeps the rest
 *   --all        re-sample every piece
 *   --check      no network, no writes: list pieces with no colour or a changed file; exit 1 if any
 *   --only <s>   only slides whose id or src contains <s> (with --all to force a re-sample)
 *   --dry        sample and print, write nothing
 *
 * OUTPUT
 *   src/components/layout/nav-preview-colors.json, keyed by the slide's packed src (the string
 *   /nav-previews.json carries): colors[src] = "#rrggbb" or "#rrggbb #rrggbb" (top, bottom),
 *   "" when both edges are transparent (the frame's colour shows); files[src] = a short
 *   content hash for local pictures (stale check). Sorted keys, so a
 *   re-run with nothing new is a no-op diff. Entries for pieces that left the library are
 *   kept (cheap, and the piece may come back); --prune drops them.
 */
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { register } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SRC = path.join(ROOT, "src") + "/";
const OUT = path.join(SRC, "components/layout/nav-preview-colors.json");

const args = process.argv.slice(2);
const has = (f) => args.includes(f);
const val = (f) => {
  const i = args.indexOf(f);
  return i >= 0 ? args[i + 1] : undefined;
};
const ALL = has("--all");
const CHECK = has("--check");
const DRY = has("--dry");
const PRUNE = has("--prune");
const ONLY = val("--only");

if (!process.features?.typescript && !process.execArgv.some((a) => a.includes("strip-types"))) {
  // Node 22 needs the flag to import the site's TypeScript; Node 23.6+ strips types by default
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", fileURLToPath(import.meta.url), ...args], {
    stdio: "inherit",
  });
  process.exit(r.status ?? 1);
}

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
const { WHOLE_OVER } = await import(pathToFileURL(SRC + "components/layout/navTypes.ts").href);
const { packSrc } = await import(pathToFileURL(SRC + "components/work-slider/pack.ts").href);
const { default: imageLoader } = await import(pathToFileURL(SRC + "lib/image-loader.ts").href);

/* ———————— colour helpers (sRGB 0-255) ———————— */

const toLin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toSrgb = (l) => 255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - 0.055);
const hex = (c) => "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");

function lab([r, g, b]) {
  const R = toLin(r), G = toLin(g), B = toLin(b);
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const x = f((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047);
  const y = f(0.2126 * R + 0.7152 * G + 0.0722 * B);
  const z = f((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

/** CIEDE2000 colour difference (about 1 = just noticeable side by side) */
function deltaE([r1, g1, b1], [r2, g2, b2]) {
  const [L1, a1, B1] = lab([r1, g1, b1]);
  const [L2, a2, B2] = lab([r2, g2, b2]);
  const rad = Math.PI / 180;
  const Cm = (Math.hypot(a1, B1) + Math.hypot(a2, B2)) / 2;
  const G = 0.5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const p1 = (1 + G) * a1, p2 = (1 + G) * a2;
  const C1 = Math.hypot(p1, B1), C2 = Math.hypot(p2, B2);
  const hue = (x, y) => ((Math.atan2(y, x) / rad) + 360) % 360;
  const h1 = hue(p1, B1), h2 = hue(p2, B2);
  let dh = C1 * C2 === 0 ? 0 : h2 - h1;
  if (dh > 180) dh -= 360;
  else if (dh < -180) dh += 360;
  const dH = 2 * Math.sqrt(C1 * C2) * Math.sin((dh / 2) * rad);
  const Lm = (L1 + L2) / 2, Cpm = (C1 + C2) / 2;
  let hm = h1 + h2;
  if (C1 * C2 !== 0) hm = Math.abs(h1 - h2) > 180 ? (h1 + h2 + (h1 + h2 < 360 ? 360 : -360)) / 2 : (h1 + h2) / 2;
  const T = 1 - 0.17 * Math.cos((hm - 30) * rad) + 0.24 * Math.cos(2 * hm * rad) + 0.32 * Math.cos((3 * hm + 6) * rad) - 0.2 * Math.cos((4 * hm - 63) * rad);
  const SL = 1 + (0.015 * (Lm - 50) ** 2) / Math.sqrt(20 + (Lm - 50) ** 2);
  const SC = 1 + 0.045 * Cpm;
  const SH = 1 + 0.015 * Cpm * T;
  const RT = -2 * Math.sqrt(Cpm ** 7 / (Cpm ** 7 + 25 ** 7)) * Math.sin(60 * Math.exp(-(((hm - 275) / 25) ** 2)) * rad);
  return Math.sqrt(((L2 - L1) / SL) ** 2 + ((C2 - C1) / SC) ** 2 + (dH / SH) ** 2 + RT * ((C2 - C1) / SC) * (dH / SH));
}

/* ———————— sampling ———————— */

/** A pixel counts its difference from a candidate (CIE76) up to this: past it, the colour does not match */
const CAP = 25;
/** "Continues" a pixel: within this difference (the share printed in the log) */
const MATCH = 10;
/** How many of the strip's busiest colours compete (plus its average) */
const CANDIDATES = 6;
/** Top and bottom closer than this are stored as one colour */
const SAME = 2;

const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** Average in linear light (sRGB in, sRGB out) */
function mean(list) {
  const s = [0, 0, 0];
  for (const p of list) for (let c = 0; c < 3; c++) s[c] += toLin(p[c]);
  return s.map((v) => toSrgb(v / list.length));
}

/**
 * The mat colour for rows [y0, y1) of an RGBA buffer: the candidate (the strip's busiest colours,
 * 16 levels a channel with their neighbours, and its average) with the least total capped
 * difference from the strip's pixels. `share`: how much of the edge it continues.
 * null when the strip is mostly transparent.
 */
function edgeColour(data, width, y0, y1) {
  const px = [];
  for (let y = y0; y < y1; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      if (data[i + 3] >= 128) px.push([data[i], data[i + 1], data[i + 2]]);
    }
  const total = (y1 - y0) * width;
  if (px.length < total * 0.5) return { colour: null, share: 0, transparent: true };
  const q = (v) => v >> 4;
  const counts = new Map();
  for (const [r, g, b] of px) {
    const k = (q(r) << 8) | (q(g) << 4) | q(b);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const busiest = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, CANDIDATES);
  const candidates = busiest.map(([k]) => {
    // the bucket with its neighbours: a colour sitting on a bucket edge stays one colour
    const [r0, g0, b0] = [k >> 8, (k >> 4) & 15, k & 15];
    return mean(px.filter(([r, g, b]) => Math.abs(q(r) - r0) <= 1 && Math.abs(q(g) - g0) <= 1 && Math.abs(q(b) - b0) <= 1));
  });
  candidates.push(mean(px));
  const labs = px.map(lab);
  let colour = candidates[0];
  let best = Infinity;
  for (const c of candidates) {
    const lc = lab(c);
    let loss = 0;
    for (const l of labs) loss += Math.min(dist(l, lc), CAP);
    if (loss < best) (best = loss), (colour = c);
  }
  const lc = lab(colour);
  const share = labs.filter((l) => dist(l, lc) <= MATCH).length / labs.length;
  return { colour, share };
}

let sharp;
try {
  sharp = (await import("sharp")).default;
  sharp.cache(false);
} catch {
  console.error("[nav-colors] sharp is not installed (it ships with next): nothing sampled");
  process.exit(1);
}

const localPath = (src) => path.join(ROOT, "public", decodeURIComponent(src.split("?")[0]));
const fileHash = (buf) => createHash("sha1").update(buf).digest("hex").slice(0, 10);

async function bytesOf(src) {
  if (src.startsWith("/")) {
    const buf = fs.readFileSync(localPath(src));
    return { buf, hash: fileHash(buf) };
  }
  // what the menu shows: the site loader's 640 px URL (Cloudinary f_auto,q_auto,w_640,c_limit)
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
  const rows = Math.max(2, Math.round(info.height * 0.01));
  const top = edgeColour(data, info.width, 0, rows);
  const bottom = edgeColour(data, info.width, info.height - rows, info.height);
  return { hash, top, bottom, size: `${info.width}x${info.height}` };
}

/* ———————— run ———————— */

const round2 = (r) => Math.round(r * 100) / 100;
const lib = library();
const pieces = lib
  .filter((s) => round2(s.ratio) > WHOLE_OVER)
  .filter((s) => !ONLY || s.id.includes(ONLY) || s.src.includes(ONLY))
  .map((s) => ({ id: s.id, src: s.src, key: packSrc(s.src), ratio: round2(s.ratio) }));

const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, "utf8")) : {};
const colors = { ...(prev.colors ?? {}) };
const files = { ...(prev.files ?? {}) };

const stale = (p) => {
  if (!(p.key in colors) && !(p.key in files)) return "new";
  if (p.src.startsWith("/")) {
    try {
      if (files[p.key] !== fileHash(fs.readFileSync(localPath(p.src)))) return "file changed";
    } catch {
      return "file missing";
    }
  }
  return null;
};

console.log(`[nav-colors] library ${lib.length} slides; ${pieces.length} show whole in the 4:5 frame (ratio over ${WHOLE_OVER})`);

if (CHECK) {
  const bad = pieces.map((p) => [p, stale(p)]).filter(([, why]) => why);
  for (const [p, why] of bad) console.log(`  ${why.padEnd(12)} ${p.id}  ${p.src}`);
  console.log(bad.length ? `[nav-colors] ${bad.length} to sample: run without --check` : "[nav-colors] every piece has its colour");
  process.exit(bad.length ? 1 : 0);
}

const todo = pieces.filter((p) => ALL || stale(p));
console.log(`[nav-colors] sampling ${todo.length}${ALL ? " (all)" : ""}`);
const failed = [];
const queue = [...todo];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    for (let p = queue.shift(); p; p = queue.shift()) {
      try {
        const r = await sample(p.src);
        const t = r.top.colour, b = r.bottom.colour;
        let value = null;
        if (t && b) value = deltaE(t, b) < SAME ? hex(t.map((v, i) => (v + b[i]) / 2)) : `${hex(t)} ${hex(b)}`;
        else if (t || b) value = hex(t ?? b);
        // "": both edges transparent, the frame's own colour shows (stored, so it is not re-sampled)
        colors[p.key] = value ?? "";
        if (r.hash) files[p.key] = r.hash;
        else delete files[p.key];
        const pct = (e) => (e.transparent ? "clear" : `${Math.round(e.share * 100)}%`);
        console.log(
          `  ${p.id.padEnd(34)} ${String(p.ratio).padEnd(5)} ${r.size.padEnd(8)} top ${t ? hex(t) : "none   "} (${pct(r.top)})  bottom ${b ? hex(b) : "none   "} (${pct(r.bottom)})  -> ${value ?? "frame colour"}`,
        );
      } catch (e) {
        failed.push(p);
        console.log(`  FAILED ${p.id} ${p.src}: ${String(e?.message ?? e).slice(0, 160)}`);
      }
    }
  }),
);

if (PRUNE) {
  const keep = new Set(lib.filter((s) => round2(s.ratio) > WHOLE_OVER).map((s) => packSrc(s.src)));
  for (const k of Object.keys(colors)) if (!keep.has(k)) delete colors[k];
  for (const k of Object.keys(files)) if (!keep.has(k)) delete files[k];
}

const sorted = (o) => Object.fromEntries(Object.keys(o).sort().map((k) => [k, o[k]]));
const out = {
  about:
    "Generated by scripts/agent-tools/nav-preview-colors.mjs (do not edit by hand). The mega menu paints the bands above and below a landscape piece in these: its own top and bottom edge colours. Keyed by the slide's packed src; files = content hashes of local pictures (stale check).",
  colors: sorted(colors),
  files: sorted(files),
};
if (DRY) console.log("[nav-colors] --dry: nothing written");
else {
  const next = JSON.stringify(out, null, 2) + "\n";
  const before = fs.existsSync(OUT) ? fs.readFileSync(OUT, "utf8") : "";
  if (next !== before) fs.writeFileSync(OUT, next);
  console.log(`[nav-colors] ${next === before ? "unchanged" : "wrote"} ${path.relative(ROOT, OUT)}: ${Object.keys(colors).length} colours`);
}
if (failed.length) {
  console.log(`[nav-colors] ${failed.length} failed (network?): re-run to retry; they keep the frame colour meanwhile`);
  process.exit(2);
}
