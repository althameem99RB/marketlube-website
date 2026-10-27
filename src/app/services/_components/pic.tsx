/**
 * Renders one `Pic` from looks.ts filling a sized, relative parent:
 * real work (image, or a reel that only plays in view), a still frame of a
 * reel, a real screenshot, a real AI film (poster, optionally its muted
 * preview in view), an Unsplash placeholder or the flat colour tile with
 * the service's craft word. `Caption` prints "Client · what" for real work
 * only; placeholders never get a client caption. `picFilm` is the whole
 * film a picture opens in the film viewer (a film, a reel or a reel's
 * still), for the tile that wraps it (HeroWall, Included).
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { media, cldSrc, hasFilm, isGoneItem, type MediaKey } from "@/content/media";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { posterFor, previewSrc } from "@/components/ai-videos/media";
import { aiVideos } from "@/content/ai-videos";
import { TONES, type Look, type Pic } from "./looks";
import { FilmVideo } from "./FilmVideo";
import { cn } from "@/lib/cn";
import type { WorkSlide } from "@/lib/work-slides";
import type { FilmItem } from "@/components/film/film-link";
import { aiFilmById, mediaFilm, saasFilm } from "@/components/film/film-items";
import { saasVideo } from "@/content/showcase/saas-videos";

/** The film viewer's set on a service page: every film tile on it, in page order */
export const SERVICE_FILMS = "service";

/** The whole film a picture opens in the film viewer: an AI film, one of our films (a reel or its still) or a Xale product film */
export function picFilm(pic: Pic): FilmItem | undefined {
  if (pic.kind === "film") return aiFilmById(pic.id);
  if (pic.kind === "media" || pic.kind === "still") return mediaFilm(pic.id);
  if (pic.kind === "motion") return saasFilm(saasVideo(pic.id));
  return undefined;
}

/**
 * A reel as a still for <Image src> (the global loader sizes it): a lost film's still in /public (media.ts
 * filmStill), else its flat colour block (a key that went with Cloudinary, src/lib/gone-media.ts)
 */
function stillSrc(id: MediaKey): string {
  return cldSrc(media[id]);
}

/* Poppins 600 advance widths (em), for sizing a word to its tile */
const ADV: Record<string, number> = {
  a: 0.59, b: 0.63, c: 0.55, d: 0.63, e: 0.58, f: 0.36, g: 0.63, h: 0.62, i: 0.27, j: 0.27, k: 0.56, l: 0.27, m: 0.94,
  n: 0.62, o: 0.61, p: 0.63, q: 0.63, r: 0.39, s: 0.5, t: 0.38, u: 0.62, v: 0.55, w: 0.81, x: 0.54, y: 0.55, z: 0.5,
  "/": 0.38, " ": 0.27,
};
const wordEm = (w: string) => [...w].reduce((sum, ch) => sum + (ADV[ch] ?? 0.62), 0);

/** Flat colour block with one big lowercase word, bottom-left (hero-wall style) */
export function WordTile({ word, bg, fg, className }: { word: string; bg: string; fg: string; className?: string }) {
  const em = Math.max(wordEm(word), 1.2);
  return (
    <span
      aria-hidden
      className={cn("absolute inset-0 block overflow-hidden", className)}
      style={{ background: bg, color: fg, containerType: "size" } as CSSProperties}
    >
      <span
        className="absolute left-[6cqw] whitespace-nowrap font-semibold leading-none tracking-[-0.06em]"
        style={{
          fontSize: `min(56cqh, ${(86 / em).toFixed(2)}cqw)`,
          bottom: /[gjpqy]/.test(word) ? "0.16em" : "0.06em",
        }}
      >
        {word}
      </span>
    </span>
  );
}

export function PicFill({
  pic,
  look,
  sizes,
  decorative = false,
  videoWidth = 540,
  className,
}: {
  pic: Pic;
  look: Look;
  sizes: string;
  /** Inside a link whose text already names it: alt="" */
  decorative?: boolean;
  videoWidth?: number;
  className?: string;
}) {
  const fill = cn("absolute inset-0 size-full object-cover", className);
  switch (pic.kind) {
    case "word": {
      const t = TONES[look.tone];
      return <WordTile word={look.word} bg={t.c} fg={t.ink} className={className} />;
    }
    case "media": {
      const item = media[pic.id];
      if (hasFilm(item)) return <InViewVideo id={pic.id} width={videoWidth} className={fill} />;
      return (
        <Image
          src={cldSrc(item)}
          alt={decorative || isGoneItem(item) ? "" : item.alt}
          fill
          sizes={sizes}
          className={fill}
          style={pic.position ? { objectPosition: pic.position } : undefined}
        />
      );
    }
    case "still":
      return (
        <Image
          src={stillSrc(pic.id)}
          // a lost film's still is a picture of its own, not a frame of the film: its alt as it is
          alt={decorative || isGoneItem(media[pic.id]) ? "" : media[pic.id].still ? media[pic.id].alt : `${media[pic.id].alt} (still)`}
          fill
          sizes={sizes}
          className={fill}
          style={pic.position ? { objectPosition: pic.position } : undefined}
        />
      );
    case "film": {
      const v = aiVideos.find((f) => f.id === pic.id);
      const poster = v && posterFor(v);
      const t = TONES[look.tone];
      if (!v || !poster) return <WordTile word={look.word} bg={t.c} fg={t.ink} className={className} />;
      const pos = pic.position ? { objectPosition: pic.position } : undefined;
      const src = pic.play ? previewSrc(v) : undefined;
      return (
        <>
          <Image
            src={poster.src}
            alt={decorative ? "" : `${v.title}, an AI film${v.client ? ` for ${v.client}` : ""} (still)`}
            fill
            sizes={sizes}
            unoptimized={poster.raw}
            className={fill}
            style={pos}
          />
          {src && <FilmVideo src={src} className={fill} style={pos} />}
        </>
      );
    }
    case "motion": {
      const v = saasVideo(pic.id);
      return (
        <Image
          src={v.poster}
          alt={decorative ? "" : `${v.alt} (still from ${v.title}, a product film for Xale CRM)`}
          fill
          sizes={sizes}
          className={fill}
          style={pic.position ? { objectPosition: pic.position } : undefined}
        />
      );
    }
    case "file":
    case "photo":
      return (
        <Image
          src={pic.src}
          alt={decorative ? "" : pic.alt}
          fill
          sizes={sizes}
          className={fill}
          style={pic.position ? { objectPosition: pic.position } : undefined}
        />
      );
  }
}

/**
 * One piece of this service's real work from the feed (src/lib/work-slides.ts), still, filling
 * a sized, relative parent: the /services rows' thumbnails. Decorative by default (the row is a
 * link that names the service).
 */
export function SlideFill({
  slide,
  sizes,
  decorative = true,
  className,
}: {
  slide: Pick<WorkSlide, "src" | "alt" | "focus">;
  sizes: string;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={slide.src}
      alt={decorative ? "" : slide.alt}
      fill
      sizes={sizes}
      className={cn("absolute inset-0 size-full object-cover", className)}
      style={slide.focus ? { objectPosition: slide.focus } : undefined}
    />
  );
}

/** "Client · what" under real work; nothing under placeholders or colour tiles */
export function Caption({ pic, className }: { pic: Pic; className?: string }) {
  if (pic.kind === "word" || pic.kind === "photo") return null;
  const { client, what } = pic;
  return (
    <p className={cn("text-[0.8125rem] leading-snug text-fg-3", className)}>
      {client ? (
        // a no-break space before the dot: a wrapped caption never opens its second line on "·"
        <>
          <span className="text-fg-2">{client}</span>{"\u00a0·"} {what}
        </>
      ) : (
        what.charAt(0).toUpperCase() + what.slice(1)
      )}
    </p>
  );
}
