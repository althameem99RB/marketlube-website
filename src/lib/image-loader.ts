/**
 * Global next/image loader (next.config.ts → images.loaderFile).
 * Cloudinary sources get format/quality/width transforms at the CDN edge.
 *
 * Local /public images (production): mapped to the build-time width variant
 * at or above the requested width, /_img/<w>/<path>, which
 * scripts/gen-image-variants.mjs writes before every `npm run build`. A width
 * with no variant (the original is narrower, or the variant wasn't lighter)
 * is rewritten to the original by next.config.ts, so every URL resolves.
 * Dev keeps the plain original (the dev server never runs the prebuild).
 */

import { blockSrc, isGone } from "./gone-media";

/**
 * Keep in sync with WIDTHS in scripts/gen-image-variants.mjs. 256, not 320: next/image never
 * asks for 320 (its widths are imageSizes ... 256, 384, 480 and deviceSizes), so every request
 * up to 256 (a phone tile, a thumb) got a file 1.56x the pixels it asked for (2 Oct 2026)
 */
const VARIANT_WIDTHS = [256, 480, 640, 828, 960, 1080, 1280, 2048];
/** Local raster files inside a public sub-folder (root icons/noise excluded) */
const LOCAL_VARIANT = /^\/(?!_img\/|_next\/)[^?#]+\/[^/?#]+\.(?:webp|png|jpe?g|avif)$/i;

export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  // the dead Cloudinary cloud (gone-media.ts): its flat colour block, never a request
  if (isGone(src)) return blockSrc(src);
  if (src.startsWith("https://res.cloudinary.com/")) {
    const q = quality ? `q_${quality}` : "q_auto";
    return src.replace("/upload/", `/upload/f_auto,${q},w_${width},c_limit/`);
  }
  // Placeholder photography (Unsplash's imgix CDN resizes + serves AVIF/WebP)
  if (src.startsWith("https://images.unsplash.com/")) {
    const base = src.split("?")[0];
    return `${base}?auto=format&fit=max&w=${width}&q=${quality ?? 70}`;
  }
  if (process.env.NODE_ENV === "production" && LOCAL_VARIANT.test(src)) {
    const w = VARIANT_WIDTHS.find((v) => v >= width);
    return w ? `/_img/${w}${src}` : src;
  }
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}
