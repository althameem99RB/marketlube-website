/**
 * Hub hero strip (/services, /industries): mobile plan §5.5. One row of
 * three tiles right under the hero buttons, the v3 word-tile wall in
 * miniature: a flat colour tile with one lowercase word, and real
 * Marketlube work (alt text names the client work; no placeholders, so no
 * captions are needed). 5:6 tiles on phones (about 135 px tall at 390),
 * 3:2 from sm, so the strip never passes 180 px.
 *
 * Phones and small tablets only. The hubs keep their desktop hero, so the
 * page hides PageHero's `children` slot from md up:
 *   <PageHero className="md:[&>div:last-child]:hidden" …><HeroStrip … /></PageHero>
 * The images are lazy, so a hidden strip never downloads on desktop.
 *
 * A `slide` tile is a piece from the work feed (src/lib/work-slides.ts):
 * the hubs pass their newest real work (the fresh head rotates daily), so
 * the strip never stays on the same old pictures (founder, 30 Sep 2026).
 */
import type { CSSProperties } from "react";
import Image from "next/image";
import { Media } from "@/components/ui/Media";
import type { MediaKey } from "@/content/media";
import { WordTile } from "./pic";

export type StripTile =
  | { kind: "word"; word: string; bg: string; fg: string }
  | { kind: "media"; id: MediaKey }
  /** a piece of real work from the feed (its own alt text and crop) */
  | { kind: "slide"; src: string; alt: string; focus?: string };

const SIZES = "(min-width: 640px) 32vw, 31vw";

export function HeroStrip({ tiles }: { tiles: StripTile[] }) {
  return (
    <div className="container-x hero-fade" style={{ "--d": "0.5s" } as CSSProperties}>
      <ul className="grid grid-cols-3 gap-2">
        {tiles.map((t, i) => (
          <li
            key={i}
            aria-hidden={t.kind === "word" || undefined}
            className="relative aspect-[5/6] overflow-hidden rounded-[8px] bg-surface-1 sm:aspect-[3/2]"
          >
            {t.kind === "word" ? (
              <WordTile word={t.word} bg={t.bg} fg={t.fg} />
            ) : t.kind === "slide" ? (
              <Image
                src={t.src}
                alt={t.alt}
                fill
                sizes={SIZES}
                className="absolute inset-0 size-full object-cover"
                style={t.focus ? { objectPosition: t.focus } : undefined}
              />
            ) : (
              <Media id={t.id} sizes={SIZES} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
