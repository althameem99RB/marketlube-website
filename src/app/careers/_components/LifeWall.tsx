/**
 * Careers hero wall — the home-wall language: a natural photograph of the
 * work (Unsplash placeholders captioned by subject + credit, never as
 * Marketlube's own team), a flat lime block, one real piece of Marketlube
 * work (a Kursii product reel, labelled as ours; InViewVideo, poster
 * first) and a film-set photograph. Static grid; the only motion is the
 * hero's CSS fade, the reel and a quick hover zoom on the work tile.
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { Media } from "@/components/ui/Media";
import { PhotoTile } from "@/components/sections/places/PhotoTile";
import { C, INK, type Photo } from "@/components/sections/places/markets";
import { cn } from "@/lib/cn";

// Unsplash: Nirmal Rajendharkumar — placeholder, replace with a real photo of the team at work
const DESK: Photo = {
  src: "https://images.unsplash.com/photo-1574852859542-1b41217a7815",
  alt: "A designer in headphones sketching layouts on paper at a desk",
  place: "Sketching before pixels",
  credit: "Nirmal Rajendharkumar",
  pos: "50% 40%",
};

// Unsplash: Voyage Pro — placeholder, replace with a real photo from a Marketlube shoot
const SET: Photo = {
  src: "https://images.unsplash.com/photo-1654723011680-0e037c2a4f18",
  alt: "A film set with a camera on a rig, a monitor and soft lights",
  place: "On a film set",
  credit: "Voyage Pro",
  pos: "50% 45%",
};

const d = (delay: string) => ({ "--d": delay }) as CSSProperties;

export function LifeWall() {
  return (
    <div className="container-x">
      <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-12 lg:grid-rows-[repeat(2,clamp(12.5rem,19vw,17rem))]">
        <PhotoTile
          photo={DESK}
          sizes="(min-width: 1360px) 660px, (min-width: 1024px) 49vw, 100vw"
          className="hero-fade col-span-2 aspect-[4/3] sm:aspect-[16/9] lg:col-span-6 lg:row-span-2 lg:aspect-auto"
          style={d("0.12s")}
        />

        <div
          className="hero-fade flex aspect-square flex-col justify-between gap-4 rounded-[8px] p-4 sm:p-5 lg:col-span-3 lg:aspect-auto lg:p-6"
          style={{ ...d("0.2s"), backgroundColor: C.lime, color: INK }}
        >
          <p className="text-[0.8125rem] font-medium">From week one</p>
          <p className="max-w-[11ch] text-[clamp(1.375rem,1.05rem+1.3vw,2.25rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Real briefs, not mock-ups.
          </p>
        </div>

        <Link
          href="/work/kursii-product-films"
          className={cn(
            "hero-fade group relative isolate block aspect-square overflow-hidden rounded-[8px] bg-surface-1",
            "lg:col-span-3 lg:row-span-2 lg:aspect-auto",
          )}
          style={d("0.28s")}
        >
          <Media
            id="kursiiReelRed"
            sizes="(min-width: 1360px) 330px, (min-width: 1024px) 25vw, 50vw"
            className="transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
          />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
          <span className="absolute left-3 top-3 rounded-[4px] bg-white px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[#0b0d12] sm:left-4 sm:top-4">
            Our work
          </span>
          <span className="absolute inset-x-3 bottom-3 text-[0.75rem] leading-snug text-white sm:inset-x-4 sm:bottom-4 sm:text-[0.8125rem]">
            <span className="block font-medium">Kursii</span>
            <span className="text-white/75">Product reel</span>
          </span>
        </Link>

        <PhotoTile
          photo={SET}
          sizes="(min-width: 1360px) 330px, (min-width: 1024px) 25vw, 100vw"
          className="hero-fade col-span-2 aspect-[16/9] lg:col-span-3 lg:aspect-auto"
          style={d("0.34s")}
        />
      </div>
    </div>
  );
}
