/**
 * Pictures and films we cannot serve. Marketlube's Cloudinary cloud
 * (dihhxzfq3) was disabled on 17 Oct 2026 and every file on it answers 401
 * (docs/MEDIA-RECOVERY.md lists the originals we still need). Until they are
 * back in /public (media.ts local()), each of those pictures draws as a flat
 * colour block from the signal palette (founder, 18 Oct 2026: "use color
 * blocks as a replacing factor for images"; Art direction v3's solid colour
 * blocks), and each film rests on its block with no play or watch control.
 * Nothing is requested from the dead cloud.
 *
 * A block is an SVG data URL with no size of its own, so it fills whatever
 * box draws it (object-cover or object-contain alike) and next/image passes
 * it through untouched. Its colour is fixed per file (a hash of the file's
 * name), so a picture keeps its colour on every page and its film's poster
 * matches it. Client-safe and tiny: no media table.
 */

export const GONE_ORIGIN = "https://res.cloudinary.com/dihhxzfq3/";

/** The signal palette (docs/BUILD-GUIDE.md, Art direction v3) */
export const BLOCK_COLOURS = ["#280cf2", "#c6f432", "#ff5b4a", "#4cc9ff", "#ffd23f", "#3cd282", "#ff6b2c", "#f1ece2"] as const;

/** Marks a block's SVG, so isGone() knows a block from any other data URL */
const MARK = "gone-block";

/** The file's name without its extension: the same for a film, its poster and every transform of either */
const fileOf = (src: string) => (src.split(/[?#]/)[0].split("/").pop() ?? src).replace(/\.\w+$/, "");

/** A Cloudinary URL, a bare Cloudinary path ("v1738053037/kursii1_hae9o9.png") or a block drawn for one */
export function isGone(src: string | null | undefined): boolean {
  if (!src) return false;
  if (src.startsWith(GONE_ORIGIN)) return true;
  if (/^v\d{6,}\//.test(src)) return true;
  return src.startsWith("data:image/svg+xml") && src.includes(MARK);
}

/** The block's colour for a file: fixed per file name (FNV-1a) */
export function blockColour(src: string): string {
  let h = 2166136261;
  for (const ch of fileOf(src)) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return BLOCK_COLOURS[(h >>> 0) % BLOCK_COLOURS.length];
}

/**
 * The block as an image URL, for any src or path isGone() accepts. It names its file (the id), so two
 * pictures that share a colour are still two URLs (the work slider and the wall drop a repeated src)
 */
export function blockSrc(src: string): string {
  const id = fileOf(src).replace(/[^\w-]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" class="${MARK}" id="${id}"><rect width="100%" height="100%" fill="${blockColour(src)}"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
