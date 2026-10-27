/**
 * Build-time width variants for local /public images (fix list item 5).
 *
 * next/image uses a custom loader (src/lib/image-loader.ts), so the /_next/image
 * optimiser is off and nothing resized local files: every srcset candidate was
 * the original (e.g. a 1170×2206 phone screenshot shown at 157 px wide).
 *
 * This script runs before every production build (npm "prebuild", which
 * Vercel's `npm run build` triggers) and writes, for each image under
 * public/<dir>/…:
 *
 *   public/_img/<w>/<same path>      w ∈ 256 · 480 · 640 · 828 · 960 · 1080 · 1280 · 2048
 *
 * only for widths SMALLER than the original, same format (webp → webp, png →
 * png), and only when the variant saves at least 15 % of the original's
 * bytes (a near-copy isn't worth the deploy space; the original is served).
 * The widths are the ones the loader can actually ask for: next/image
 * requests deviceSizes 640–2048 + imageSizes ≤ 480, mapped up to the next
 * variant (≤256 → 256, 384/480 → 480, 640 → 640, 750/828 → 828, 1080 →
 * 1080, 1200 → 1280, 1920/2048 → 2048), so a 2x screen gets close to twice
 * a picture's CSS width, never a coarse step above it (push-3 budget #10).
 * A 1600 step would never be requested.
 * Originals are kept. Widths that were skipped are served by a rewrite in
 * next.config.ts (/_img/<w>/<path> → /<path>, the original), so the loader
 * can map widths without knowing each file's size.
 *
 * Files at the public root (icons, logo.png, noise.png) are left alone.
 * public/_img is generated, never committed (it carries its own .gitignore).
 * Incremental: a variant newer than its source is not re-encoded.
 * Never fails the build: without sharp, or on any error, it logs a warning
 * and the rewrite serves originals (the pre-fix behaviour).
 *
 * Run by hand: node scripts/gen-image-variants.mjs
 */
import { mkdir, readdir, stat, unlink, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

/** Keep in sync with VARIANT_WIDTHS in src/lib/image-loader.ts */
// 256, not 320 (2 Oct 2026): next/image never asks for 320, so a 256 request (a phone tile)
// fetched a file with 1.56x the pixels it needed
export const WIDTHS = [256, 480, 640, 828, 960, 1080, 1280, 2048];
/** Keep a variant only when it is at most this share of the original bytes */
const MAX_SHARE = 0.85;
const QUALITY = 80;
const EXT = /\.(webp|png|jpe?g|avif)$/i;
/**
 * The capture run's 2x files (public/work/scroll/<slug>-desktop-2x.webp) are only ever served
 * whole, from a srcset entry at their own width (src/components/work-slider/site-layer.ts
 * withHi): a smaller variant of one would never be requested, so none is written
 */
const WHOLE_ONLY = /-2x(-[0-9a-f]{20})?\.webp$/i;
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC = join(ROOT, "public");
const OUT = join(PUBLIC, "_img");
const CONCURRENCY = 4;
// The concept builds' static demos (public/demos, 27 Oct 2026) ship their own srcset files and are never drawn by
// next/image, so their pictures get no variants
const SKIP_DIRS = new Set([join(PUBLIC, "demos")]);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (path === OUT || SKIP_DIRS.has(path)) continue;
      yield* walk(path);
    } else if (EXT.test(entry.name) && dir !== PUBLIC && !WHOLE_ONLY.test(entry.name)) {
      yield path;
    }
  }
}

async function mtime(path) {
  try {
    return (await stat(path)).mtimeMs;
  } catch {
    return 0;
  }
}

function encoder(pipeline, ext) {
  switch (ext) {
    case "webp":
      return pipeline.webp({ quality: QUALITY, effort: 4 });
    case "png":
      return pipeline.png({ compressionLevel: 9, adaptiveFiltering: true });
    case "avif":
      return pipeline.avif({ quality: 55, effort: 4 });
    default:
      return pipeline.jpeg({ quality: QUALITY, mozjpeg: true });
  }
}

async function main() {
  const started = Date.now();
  let sharp;
  try {
    sharp = (await import("sharp")).default;
  } catch {
    console.warn("[img-variants] sharp not available: skipped (originals will be served)");
    return;
  }
  sharp.cache(false);

  await mkdir(OUT, { recursive: true });
  // Generated output never goes into git (the rule sits inside the folder)
  await writeFile(join(OUT, ".gitignore"), "*\n");

  const files = [];
  for await (const f of walk(PUBLIC)) files.push(f);

  const stats = { images: 0, written: 0, fresh: 0, skippedLarger: 0, bytes: 0, errors: 0 };

  async function one(file) {
    const rel = relative(PUBLIC, file);
    const ext = file.match(EXT)[1].toLowerCase().replace("jpeg", "jpg");
    const srcTime = await mtime(file);
    const srcSize = (await stat(file)).size;
    let meta;
    try {
      meta = await sharp(file).metadata();
    } catch (err) {
      stats.errors++;
      console.warn(`[img-variants] unreadable ${rel}: ${err.message}`);
      return;
    }
    // Animated images keep their original (sharp would flatten them)
    if ((meta.pages ?? 1) > 1 || !meta.width) return;
    stats.images++;
    const width = meta.orientation >= 5 ? meta.height : meta.width;

    for (const w of WIDTHS) {
      if (w >= width) break;
      const out = join(OUT, String(w), rel);
      if ((await mtime(out)) >= srcTime) {
        stats.fresh++;
        stats.bytes += (await stat(out)).size;
        continue;
      }
      try {
        const buf = await encoder(sharp(file).rotate().resize({ width: w, withoutEnlargement: true }), ext).toBuffer();
        if (buf.length > srcSize * MAX_SHARE) {
          // Not worth it: the rewrite serves the original instead
          stats.skippedLarger++;
          await unlink(out).catch(() => {});
          continue;
        }
        await mkdir(dirname(out), { recursive: true });
        await writeFile(out, buf);
        stats.written++;
        stats.bytes += buf.length;
      } catch (err) {
        stats.errors++;
        console.warn(`[img-variants] ${rel} @${w}: ${err.message}`);
      }
    }
  }

  let next = 0;
  await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
      while (next < files.length) await one(files[next++]);
    }),
  );

  const mb = (stats.bytes / 1e6).toFixed(1);
  const secs = ((Date.now() - started) / 1000).toFixed(1);
  console.log(
    `[img-variants] ${stats.images} images → ${stats.written} written, ${stats.fresh} up to date, ` +
      `${stats.skippedLarger} skipped (<15 % saving), ${stats.errors} errors · ${mb} MB in public${sep}_img · ${secs}s`,
  );
}

main().catch((err) => {
  console.warn(`[img-variants] failed, originals will be served: ${err?.stack ?? err}`);
});
