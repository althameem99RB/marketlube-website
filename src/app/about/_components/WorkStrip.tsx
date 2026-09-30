/**
 * About hero film strip — a slow marquee of real Marketlube work (all
 * media from Marketlube's own Cloudinary library, src/content/media.ts)
 * interleaved with flat signal-colour "craft" tiles, the same language as
 * the home work wall. Every tile is a frame + a small caption under it
 * (client · craft), small radius, no glass, no shadows. Media keep their
 * true aspect at a fixed height; two 3D product films keep it moving
 * (InViewVideo plays one at a time). Marquee handles pause-on-hover, the
 * pause button and the aria-hidden duplicate track; reduced motion → a
 * swipeable static row.
 */
import { Marquee } from "@/components/ui/Marquee";
import { Media } from "@/components/ui/Media";
import { C, INK } from "@/components/sections/places/markets";
import { media, type MediaKey } from "@/content/media";

type Tile =
  | { kind: "media"; id: MediaKey; client: string; craft: string }
  | { kind: "word"; word: string; note: string; bg: string };

const TILES: Tile[] = [
  { kind: "media", id: "kursiiHero", client: "Kursii", craft: "Brand identity" },
  { kind: "word", word: "strategy.", note: "Positioning · media plans", bg: C.lime },
  { kind: "media", id: "proteinJar", client: "Proteinuts", craft: "Packaging" },
  { kind: "media", id: "hilineLaptop", client: "Hiline", craft: "Website" },
  { kind: "word", word: "film.", note: "Reels · product films", bg: C.coral },
  { kind: "media", id: "evergreenFilmStudio", client: "Evergreen", craft: "3D product film" },
  { kind: "media", id: "teaHero", client: "Tea Today", craft: "Brand identity" },
  { kind: "word", word: "code.", note: "Websites · CRMs · apps", bg: C.cyan },
  { kind: "media", id: "accoundingsDash", client: "Branch Accounts CRM", craft: "Dashboard UI" },
  { kind: "media", id: "motoSignage", client: "Moto Craze", craft: "Signage" },
  { kind: "word", word: "design.", note: "Identity · packaging · UI", bg: C.sun },
  { kind: "media", id: "evergreenFeed", client: "Evergreen", craft: "Social" },
  { kind: "media", id: "bosqFilmLime", client: "Bosq", craft: "3D product film" },
  { kind: "word", word: "growth.", note: "Meta · Google · SEO", bg: C.green },
  { kind: "media", id: "skymarkLaptop", client: "Skymark", craft: "Website" },
];

// phones: a ≤ 180 px strip (mobile plan §5.5), so the hero ends sooner
const FRAME = "relative h-[176px] overflow-hidden rounded-[8px] sm:h-[280px] lg:h-[340px]";

export function WorkStrip({ className }: { className?: string }) {
  return (
    <Marquee duration={90} label="Selected Marketlube work" className={className} itemClassName="items-start py-2">
      {TILES.map((t) => {
        if (t.kind === "word") {
          return (
            <figure key={t.word} aria-hidden className="mr-2 shrink-0 sm:mr-3">
              <div
                className={`${FRAME} flex aspect-square items-end p-4 sm:aspect-[4/5] sm:p-5 md:p-6`}
                style={{ backgroundColor: t.bg, color: INK }}
              >
                <span className="text-[clamp(1.875rem,1.6rem+2vw,3.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
                  {t.word}
                </span>
              </div>
              <figcaption className="mt-2.5 w-0 min-w-full text-[0.8125rem] leading-snug text-fg-3">{t.note}</figcaption>
            </figure>
          );
        }
        const item = media[t.id];
        return (
          <figure key={t.id} className="group/tile mr-2 shrink-0 sm:mr-3">
            <div
              className={`${FRAME} bg-surface-1`}
              style={{ aspectRatio: String(Math.min(Math.max(item.ratio, 0.62), 1.45)) }}
            >
              <Media
                id={t.id}
                sizes="(min-width: 1024px) 500px, 320px"
                className="transition-transform duration-hover-move ease-hover group-hover/tile:scale-[1.03]"
              />
            </div>
            <figcaption className="mt-2.5 w-0 min-w-full text-[0.8125rem] leading-snug">
              <span className="font-medium text-fg">{t.client}</span>
              <span className="text-fg-3"> · {t.craft}</span>
            </figcaption>
          </figure>
        );
      })}
    </Marquee>
  );
}
