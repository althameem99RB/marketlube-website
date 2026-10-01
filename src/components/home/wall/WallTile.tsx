/**
 * One tile of the home work wall (Server Component). Three nested layers
 * so nothing fights over `transform`:
 *   slot  — position/width from the layout (CSS vars; shuffle transitions)
 *   lens  — pointer lens scale/tilt (written by WallStage, on-stage tiles only)
 *   face  — first-paint entrance keyframes, clip + radius, content, veil
 * The veil (`dim`) is a pre-rendered overlay: dimming is its opacity only.
 * Links stay out of the tab order: the wall is a visual index of work that
 * is linked properly (and accessibly) further down the page.
 */
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { media, cldPoster, cldSrc, cldVideo } from "@/content/media";
import type { WallTileData } from "@/content/wall";
import type { WallBox } from "./layout";
import { WallReel } from "./WallReel";
import styles from "./wall.module.css";

/** Relative luminance of a #rrggbb colour (WCAG) */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Resting veil opacity: bright grounds (cream, lime, sun) sink further
 * than navy/ink ones so the wall rests at an even, low glow — and flares
 * to true colour under the pointer.
 */
function restDim(tile: WallTileData): number {
  if (tile.kind === "media") return +((tile.dim ?? 0.6) * 0.82).toFixed(2);
  return +(0.34 + 0.3 * Math.sqrt(luminance(tile.bg))).toFixed(2);
}

export function WallTile({
  tile,
  box,
  delay,
  eager,
}: {
  tile: WallTileData;
  box: WallBox;
  /** entrance delay, ms */
  delay: number;
  /** in the first view → load immediately */
  eager: boolean;
}) {
  const kind = tile.kind === "word" ? (tile.href === "/contact" ? "contact" : "service") : "work";
  return (
    <Link
      href={tile.href}
      prefetch={false}
      tabIndex={-1}
      draggable={false}
      data-tile
      data-title={tile.title}
      data-cat={tile.cat}
      data-kind={kind}
      className={styles.tile}
      style={
        {
          "--x": box.x.toFixed(4),
          "--y": box.y.toFixed(4),
          "--w": box.w.toFixed(4),
          "--rest": restDim(tile),
        } as CSSProperties
      }
    >
      <div data-lens className={styles.lens}>
        <div data-face className={styles.face} style={{ "--d": `${delay}ms` } as CSSProperties}>
          {tile.kind === "word" ? <WordFace tile={tile} /> : <MediaFace tile={tile} w={box.w} eager={eager} />}
          <span data-dim aria-hidden className={styles.dim} />
          <span aria-hidden className={styles.rim} />
        </div>
      </div>
    </Link>
  );
}

function WordFace({ tile }: { tile: Extract<WallTileData, { kind: "word" }> }) {
  // Short words fill the tile top to bottom — no room for the caption
  const fill = Math.min(0.96, (0.88 * tile.a) / tile.em);
  return (
    <div
      className={styles.word}
      style={{ background: tile.bg, color: tile.fg, "--em": tile.em } as CSSProperties}
    >
      {fill < 0.62 && (
        <span className={styles.wordCap}>
          <span>{tile.cat}</span>
          <span aria-hidden>↗</span>
        </span>
      )}
      <span className={styles.wordText} style={{ bottom: wordBottom(tile.word) }}>
        {tile.word}
      </span>
    </div>
  );
}

/**
 * Poppins descenders hang about 0.27em below the baseline, so words with
 * one (packaging, design, branding, marketing, growth, apps, ui/ux) sit
 * higher than the CSS default (0.05em) or the tile edge slices their tails.
 * Same rule as PageHero's word tiles.
 */
const wordBottom = (w: string) => (/[gjpqy,/]/.test(w) ? "0.14em" : undefined);

/** Poster / reel widths offered to the browser (and to WallReel) */
const REEL_WIDTHS = [240, 360, 540, 720];

/**
 * Rendered width of an object-cover face, as a `sizes` list. Row height
 * (--rh) runs ~130px on phones, ~200px on small laptops, ~225px at
 * 1440×900 and caps at 290px; a landscape asset in a narrow tile renders
 * wider than its slot (it's height-bound), hence max(w, ratio).
 * Phones get 2/3 of the real width (row ≈ 94 instead of 140): a 3× phone
 * then takes about a 2×-density file, a difference nobody sees on a
 * dimmed, drifting wall, and the hero's images before the first scroll
 * drop from about 1.4 MB to well under the 900 KB budget (mobile plan §7).
 */
const PHONE_DENSITY = 0.67;
function faceSizes(w: number, ratio: number): string {
  const k = Math.max(w, ratio);
  const px = (rh: number) => `${Math.ceil(k * rh)}px`;
  return `(max-width: 767px) ${px(140 * PHONE_DENSITY)}, (max-width: 1439px) ${px(200)}, (max-width: 1919px) ${px(240)}, ${px(290)}`;
}

function MediaFace({
  tile,
  w,
  eager,
}: {
  tile: Extract<WallTileData, { kind: "media" }>;
  w: number;
  eager: boolean;
}) {
  const item = media[tile.media];
  const sizes = faceSizes(w, item.ratio);
  if (item.kind === "video") {
    // Reels rest on their first frame: a lazy poster at ≈ rendered width ×
    // DPR. WallReel joins the site-wide playback budget (≤2 play at once);
    // the rest never download a byte of video.
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary poster srcset; next/image can't take a loader fn from a Server Component */}
        <img
          src={cldPoster(item, 360)}
          srcSet={REEL_WIDTHS.map((px) => `${cldPoster(item, px)} ${px}w`).join(", ")}
          sizes={sizes}
          alt={item.alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className="absolute inset-0 size-full object-cover"
        />
        <WallReel
          sources={REEL_WIDTHS.map((px) => ({ w: px, url: cldVideo(item, px) }))}
          ratio={item.ratio}
          label={item.alt}
        />
      </>
    );
  }
  return (
    <Image
      src={cldSrc(item)}
      alt={item.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      draggable={false}
      className="object-cover"
    />
  );
}
