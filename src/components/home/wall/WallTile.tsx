/**
 * One card of the home work wall, rendered by WallStage (server-rendered
 * with the page, then re-rendered only when a shuffle deals it a new piece).
 * Three nested layers so nothing fights over `transform`:
 *   slot  — position from the layout (CSS vars; shuffle transitions), a
 *           width fixed for the card's life
 *   lens  — pointer lens scale/tilt (written by the engine, on-stage tiles only)
 *   face  — first-paint entrance keyframes, clip + radius, content, veil
 * The veil (`dim`) is a pre-rendered overlay: dimming is its opacity only.
 * A site we built carries an empty `[data-site]` layer: the engine puts the
 * site's living capture in it on hover and scrolls the page.
 * Links stay out of the tab order: the wall is a visual index of work that
 * is linked properly (and accessibly) further down the page. The hover
 * label's words come from the deck (engine.ts), not from the markup.
 */
import { memo, type CSSProperties } from "react";
import { preload } from "react-dom";
import Link from "next/link";
import type { WallCard, WallPiece, WallWord } from "@/content/wall";
import { reelSources } from "./cld";
import { isGone } from "@/lib/gone-media";
import { faceImg, shapeWidth } from "./face";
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
 * than navy/ink ones so the wall rests at an even, low glow, and flares
 * to true colour under the pointer.
 */
export function restDim(word: WallWord | undefined, piece: WallPiece | undefined): number {
  if (piece) return +(piece.d * 0.82).toFixed(2);
  return word ? +(0.34 + 0.3 * Math.sqrt(luminance(word.bg))).toFixed(2) : 0.5;
}

/** Laptops and up: the first card's picture is the first view's largest paint (phones: the copy is) */
const LEAD_MEDIA = "(min-width: 768px)";

export const WallTile = memo(function WallTile({
  card,
  piece,
  box,
  delay,
  eager,
  defer = false,
  lead = false,
  live,
}: {
  card: WallCard;
  /** media cards: the piece dealt to it */
  piece?: WallPiece;
  /** first-paint place (shuffles then move the card through its CSS vars) */
  box: WallBox;
  /** entrance delay, ms */
  delay: number;
  /** load at once: a piece a shuffle decoded ahead; the first view loads as the page lays it out (lazy, in view) */
  eager: boolean;
  /** first paint on a phone: the picture waits for the first scroll or the first deal (layout.ts isDeferred) */
  defer?: boolean;
  /**
   * the first card dealt: on laptops no fade in its entrance and its picture preloaded from the
   * head, so it is the first view's largest paint; on phones it waits for the first frame like the
   * rest of the wall (lazy: a hidden lazy picture is never fetched)
   */
  lead?: boolean;
  /** this card's film may play (the engine keeps it to the playback and data budget) */
  live: boolean;
}) {
  const word = card.word;
  const href = word ? word.href : piece!.href;
  return (
    <Link
      href={href}
      prefetch={false}
      tabIndex={-1}
      draggable={false}
      data-tile=""
      data-defer={defer ? "" : undefined}
      className={styles.tile}
      style={
        {
          "--x": box.x.toFixed(4),
          "--y": box.y.toFixed(4),
          "--w": card.a.toFixed(4),
          "--rest": restDim(word, piece),
        } as CSSProperties
      }
    >
      <div data-lens="" className={styles.lens}>
        <div
          data-face=""
          data-lead={lead ? "" : undefined}
          // phones: the card fades in once its picture is in (WorkWall's boot script lifts it)
          data-wait={word ? undefined : ""}
          suppressHydrationWarning // the boot script lifts data-wait before hydration on purpose (dev: no mismatch error)
          className={styles.face}
          style={{ "--d": `${delay}ms` } as CSSProperties}
        >
          {word ? (
            <WordFace word={word} a={card.a} />
          ) : (
            <MediaFace key={piece!.id} piece={piece!} w={shapeWidth(card.q)} eager={eager} lead={lead} live={live} />
          )}
          {piece?.l && <span key={`site:${piece.id}`} data-site="" aria-hidden className={styles.site} />}
          <span data-dim="" aria-hidden className={styles.dim} />
          <span aria-hidden className={styles.rim} />
        </div>
      </div>
    </Link>
  );
});

function WordFace({ word, a }: { word: WallWord; a: number }) {
  // Short words fill the tile top to bottom: no room for the caption
  const fill = Math.min(0.96, (0.88 * a) / word.em);
  return (
    <div className={styles.word} style={{ background: word.bg, color: word.fg, "--em": word.em } as CSSProperties}>
      {fill < 0.62 && (
        <span className={styles.wordCap}>
          <span>{word.c}</span>
          <span aria-hidden>↗</span>
        </span>
      )}
      <span className={styles.wordText} style={{ bottom: wordBottom(word.word) }}>
        {word.word}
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

function MediaFace({ piece, w, eager, lead, live }: { piece: WallPiece; w: number; eager: boolean; lead: boolean; live: boolean }) {
  const img = faceImg(piece, w, eager ? "eager" : "lazy");
  // laptops: the first card's picture starts from the page's head (a media-scoped preload, so a
  // phone never fetches it early). Server render only: by the time the page runs, it is loading.
  if (lead && typeof window === "undefined" && !img.src.startsWith("data:")) preload(img.src, { as: "image", imageSrcSet: img.srcSet, imageSizes: img.sizes, media: LEAD_MEDIA });
  return (
    <>
      {/* a film rests on its first frame (the reel takes this picture's own file as its poster) */}
      {/* eslint-disable-next-line @next/next/no-img-element -- getImageProps: next/image's files, one srcset entry per file (face.ts) */}
      <img
        {...img}
        alt={img.src.startsWith("data:") ? "" : piece.alt}
        draggable={false}
        className={styles.img}
        style={piece.f ? { objectPosition: piece.f } : undefined}
      />
      {piece.v && !isGone(piece.v) && <WallReel sources={reelSources(piece.v)} ratio={piece.r} label={piece.alt} live={live} />}
    </>
  );
}
