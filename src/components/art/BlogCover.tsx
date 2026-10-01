/**
 * Blog cover — a flat editorial composition per post, in the language of
 * the home work wall: solid signal-colour tiles carrying one big word,
 * butted against real Marketlube work or natural (Unsplash placeholder)
 * photography. Which post gets what: components/blog/covers/config.ts.
 *   <BlogCover slug? seed? title? category? hero? sizes? priority? decorative? className? />
 * Fills its relative, sized parent (the parent owns aspect + radius).
 * Resolves the post from `slug` / `seed` (the slug) or the exact `title`.
 * Server Component, no JS and no looping motion — the card around it owns
 * the hover zoom. `cover` / `animate` are accepted for older callers.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { BlogCategory, BlogFrontmatter } from "@/content/types";
import { getAllPosts } from "@/lib/blog";
import { cn } from "@/lib/cn";
import { INK } from "@/components/blog/topics";
import { coverFor, type CoverDef, type Photo, type Word } from "@/components/blog/covers/config";
import s from "@/components/blog/cover.module.css";

type Cover = BlogFrontmatter["cover"];

export function BlogCover({
  seed,
  slug,
  title,
  category,
  hero = false,
  sizes = "(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 92vw",
  priority = false,
  decorative = true,
  className,
}: {
  /** Legacy hue pair — accepted, unused (the cover comes from the post) */
  cover?: Cover;
  /** The post slug (older callers pass it as `seed`) */
  seed?: string;
  slug?: string;
  /** Used to find the post when no slug is passed */
  title?: string;
  category?: BlogCategory;
  /** Legacy — covers no longer animate */
  animate?: "hover" | "always" | "off";
  /** Article masthead (wide 21:9 frame): colour tiles take a slimmer share */
  hero?: boolean;
  /** next/image sizes for the whole cover; photo tiles scale it by their share */
  sizes?: string;
  priority?: boolean;
  /** Cards: the cover is decoration (the card has the title). Article masthead: false → real alt text */
  decorative?: boolean;
  className?: string;
}) {
  const key = slug ?? seed;
  const post = key
    ? getAllPosts().find((p) => p.slug === key)
    : title
      ? getAllPosts().find((p) => p.title === title)
      : undefined;
  const def = coverFor(post?.slug ?? key, category ?? post?.category);
  const img = { sizes, priority, decorative };

  return (
    <div data-cover aria-hidden={decorative || undefined} className={cn(s.root, className)} style={columns(def, hero)}>
      <Tiles def={def} hero={hero} img={img} />
    </div>
  );
}

type ImgOpts = { sizes: string; priority: boolean; decorative: boolean };

/** Share of the cover width taken by a split's colour tile */
function tileShare(def: Extract<CoverDef, { kind: "split" }>, hero: boolean) {
  return (def.share ?? 0.42) * (hero ? 0.82 : 1);
}

function columns(def: CoverDef, hero: boolean): CSSProperties | undefined {
  if (def.kind !== "split") return undefined;
  const t = tileShare(def, hero);
  const cols = def.side === "right" ? `${1 - t}fr ${t}fr` : `${t}fr ${1 - t}fr`;
  return { gridTemplateColumns: cols };
}

function Tiles({ def, hero, img }: { def: CoverDef; hero: boolean; img: ImgOpts }) {
  switch (def.kind) {
    case "photo":
      return <PhotoTile photo={def.photo} share={1} img={img} />;
    case "type":
      return <WordTile tile={def.tile} share={1} />;
    case "versus": {
      // one size for both words so their baselines line up
      const [a, b] = [wordSize(def.a.word), wordSize(def.b.word)];
      const size = { widest: Math.max(a.widest, b.widest), lines: Math.max(a.lines, b.lines) };
      return (
        <>
          <WordTile tile={def.a} share={0.5} fit={size} />
          <WordTile tile={def.b} share={0.5} fit={size} />
        </>
      );
    }
    case "pair":
      return (
        <>
          <PhotoTile photo={def.a} share={0.5} img={img} />
          <PhotoTile photo={def.b} share={0.5} img={{ ...img, priority: false }} />
        </>
      );
    case "split": {
      const t = tileShare(def, hero);
      const word = <WordTile key="w" tile={def.tile} share={t} />;
      const photo = <PhotoTile key="p" photo={def.photo} share={1 - t} img={img} />;
      return def.side === "right" ? [photo, word] : [word, photo];
    }
  }
}

function PhotoTile({ photo, share, img }: { photo: Photo; share: number; img: ImgOpts }) {
  return (
    <div className={s.tile}>
      <Image
        src={photo.src}
        alt={img.decorative ? "" : photo.alt}
        fill
        sizes={scaleSizes(img.sizes, share)}
        preload={img.priority}
        loading={img.priority ? "eager" : "lazy"}
        fetchPriority={img.priority ? "high" : undefined}
        className={s.photo}
        style={photo.pos ? { objectPosition: photo.pos } : undefined}
      />
    </div>
  );
}

/** A big word's widest line (em) and its line count */
type WordFit = { widest: number; lines: number };

function wordSize(word: string): WordFit {
  const lines = word.split("\n");
  return { widest: Math.max(...lines.map(emWidth)), lines: lines.length };
}

/**
 * Big-word size for a tile: the widest line fills ~92% of the tile's inner
 * width, capped by the cover's height (54cqh shared by the lines). The tile
 * is its share of the cover less its share of the 3 px gap; the side padding
 * is the real one (--word-pad, .word in cover.module.css) or the 3.25cqw a
 * side the covers were drawn with, whichever is larger: large covers keep
 * today's size, and small ones (10 px padding on an 88 px phone thumbnail)
 * no longer slice the last letter.
 */
function fontSize(share: number, { widest, lines }: WordFit) {
  const tile = share >= 0.99 ? "100cqw" : `${(100 * share).toFixed(2)}cqw - ${(3 * share).toFixed(2)}px`;
  const inner = `${tile} - max(6.5cqw, 2 * var(--word-pad))`;
  return `min(calc((${inner}) * 0.92 / ${widest.toFixed(3)}), ${(54 / lines).toFixed(2)}cqh)`;
}

function WordTile({ tile, share, fit }: { tile: Word; share: number; /** shared size (versus) */ fit?: WordFit }) {
  return (
    <div aria-hidden className={cn(s.tile, s.word)} style={{ background: tile.bg, color: tile.fg ?? INK }}>
      <span className={s.label}>{tile.label}</span>
      <span className={s.big} style={{ fontSize: fontSize(share, fit ?? wordSize(tile.word)) }}>
        {tile.word}
      </span>
    </div>
  );
}

/** Poppins 600 advance widths in em (measured from the TTF), a–z A–Z 0–9 */
const ADV: Record<string, number> = {
  a: 0.678, b: 0.678, c: 0.602, d: 0.678, e: 0.617, f: 0.345, g: 0.678, h: 0.661, i: 0.278, j: 0.278, k: 0.584,
  l: 0.278, m: 1.048, n: 0.661, o: 0.638, p: 0.678, q: 0.678, r: 0.404, s: 0.545, t: 0.388, u: 0.661, v: 0.599,
  w: 0.844, x: 0.54, y: 0.605, z: 0.483, A: 0.716, B: 0.643, C: 0.768, D: 0.717, E: 0.532, F: 0.53, G: 0.768,
  H: 0.717, I: 0.278, J: 0.57, K: 0.663, L: 0.459, M: 0.899, N: 0.735, O: 0.785, P: 0.608, Q: 0.787, R: 0.641,
  S: 0.609, T: 0.577, U: 0.697, V: 0.711, W: 1.024, X: 0.686, Y: 0.636, Z: 0.576, "0": 0.646, "1": 0.362,
  "2": 0.574, "3": 0.599, "4": 0.661, "5": 0.644, "6": 0.64, "7": 0.548, "8": 0.643, "9": 0.626, " ": 0.238,
};

/** Rendered width of a line in em: advances + the -0.055em tracking per glyph */
function emWidth(line: string) {
  let w = 0;
  for (const ch of line) w += (ADV[ch] ?? 0.66) - 0.055;
  return Math.max(w, 0.5);
}

/** Scale the length at the end of each `sizes` entry by the tile's share of the cover */
function scaleSizes(sizes: string, share: number) {
  if (share >= 0.99) return sizes;
  return sizes
    .split(",")
    .map((part) =>
      part.replace(/(\d+(?:\.\d+)?)(vw|px)\s*$/, (_, n: string, unit: string) => `${Math.ceil(Number(n) * share)}${unit}`),
    )
    .join(",");
}

/** Does this post's cover include real Marketlube work? */
export { hasBespokeCover } from "@/components/blog/covers/config";
