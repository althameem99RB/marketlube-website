/**
 * About — the founders, then the five crafts under one roof.
 * Founders (SEO-BUILD-BRIEF A3, PRACTICES §4): the two co-founders from the
 * site.ts author registry as a plain v3 hairline list — initials on a flat
 * colour square (no photos until real ones are supplied), name, job title,
 * "known as" when the registry has it; no invented bios. A founder with a
 * person page (`page: true`) links to it (/people/{key}); each row keeps
 * the author key as its id, so old /about#{key} links still land on it.
 * Crafts: no invented names, head-counts
 * or team photos. Image-led and plain: each craft shows real Marketlube
 * work (Kursii identity, a Bosq 3D product film, the Hiline site, the
 * campaign dashboard) or, for Strategy, a natural placeholder photograph
 * captioned by subject + credit. Name, one line and what it owns sit
 * below as text. A flat lime band recruits for /careers.
 * Phones (< 640): the crafts become a swipe rail (SwipeRail: snap, a peek
 * of the next craft, progress bar) with 3:2 frames; from sm up the rail is
 * the same 2-col / 12-col grid as before (slots set by position, SLOTS).
 */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Media } from "@/components/ui/Media";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { PhotoTile } from "@/components/sections/places/PhotoTile";
import { C, INK, type Photo } from "@/components/sections/places/markets";
import type { MediaKey } from "@/content/media";
import { cn } from "@/lib/cn";
import { disciplines, type Discipline } from "./disciplines";

// Unsplash: airfocus — placeholder, replace with a real photo of a planning session
const PLANNING: Photo = {
  src: "https://images.unsplash.com/photo-1590402494587-44b71d7772f6",
  alt: "Two people planning a project on a wall of sticky notes",
  place: "Planning on the wall",
  credit: "airfocus",
  pos: "50% 40%",
};

const ROW1 = "lg:h-[clamp(280px,30vw,460px)]";
const ROW2 = "lg:h-[clamp(220px,21vw,320px)]";

const LOOK: Record<string, { media?: MediaKey; photo?: Photo; frame: string; sizes: string }> = {
  Design: {
    media: "kursiiHero",
    frame: cn("aspect-[3/2] sm:aspect-[16/10] lg:aspect-auto", ROW1),
    sizes: "(min-width: 1360px) 880px, (min-width: 1024px) 66vw, (min-width: 640px) 100vw, 82vw",
  },
  Video: {
    media: "bosqFilmLime",
    // sm–md: 4:3 like Engineering beside it in the 2-col grid (4:5 left ~180 px empty under it)
    frame: cn("aspect-[3/2] sm:aspect-[4/3] lg:aspect-auto", ROW1),
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw",
  },
  Engineering: {
    media: "hilineLaptop",
    frame: cn("aspect-[3/2] sm:aspect-[4/3] lg:aspect-auto", ROW2),
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw",
  },
  Performance: {
    media: "performanceDash",
    frame: cn("aspect-[3/2] sm:aspect-[4/3] lg:aspect-auto", ROW2),
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw",
  },
  Strategy: {
    photo: PLANNING,
    frame: cn("aspect-[3/2] sm:aspect-[4/3] lg:aspect-auto", ROW2),
    sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw",
  },
};
const ORDER = ["Design", "Video", "Engineering", "Performance", "Strategy"];

/** Grid slots by position (Design leads wide; the rest are thirds) — only from sm up */
const SLOTS = "sm:[&>li:first-child]:col-span-2 lg:[&>li]:col-span-4 lg:[&>li:first-child]:col-span-8";

const FALLBACK = {
  frame: cn("aspect-[3/2] sm:aspect-[4/3] lg:aspect-auto", ROW2),
  sizes: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 82vw",
};

function Craft({ d }: { d: Discipline }) {
  const look = LOOK[d.name] ?? FALLBACK;
  return (
    <Link href={d.service ? `/services/${d.service}` : "/services"} className="group block">
        {look.photo ? (
          <PhotoTile photo={look.photo} zoom className={look.frame} sizes={look.sizes} />
        ) : (
          <div className={cn("relative isolate overflow-hidden rounded-[8px] bg-surface-1", look.frame)}>
            {look.media && (
              <Media
                id={look.media}
                sizes={look.sizes}
                className="transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
              />
            )}
          </div>
        )}
        <h3 className="mt-4 flex items-center gap-1.5 text-[1.375rem] font-semibold leading-snug tracking-[-0.02em] text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432]">
          {d.name}
          <ArrowUpRight
            aria-hidden
            strokeWidth={2}
            className="size-4 shrink-0 text-fg-3 transition-[color,transform] duration-hover-move ease-hover group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c6f432]"
          />
        </h3>
        <p className="mt-1.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{d.body}</p>
        <p className="mt-2 text-[0.8125rem] text-fg-3">{d.owns.join(" · ")}</p>
    </Link>
  );
}

export type Founder = { key: string; name: string; alternateName?: string; jobTitle: string; href?: string };

/** Flat squares for the founders' initials (white on indigo, ink on sun) */
const FOUNDER_TONES = [
  { bg: C.indigo, fg: "#ffffff" },
  { bg: C.sun, fg: INK },
];

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function Founders({ founders }: { founders: Founder[] }) {
  if (!founders.length) return null;
  return (
    <div id="founders" className="mt-8 grid scroll-mt-28 gap-3 sm:mt-12 lg:grid-cols-12 lg:gap-10">
      <p className="text-[0.875rem] font-medium text-fg-3 lg:col-span-3 lg:pt-6">Founded by</p>
      <ul className="grid border-t border-line-2 sm:grid-cols-2 sm:gap-x-10 lg:col-span-9">
        {founders.map((f, i) => {
          const tone = FOUNDER_TONES[i % FOUNDER_TONES.length];
          const inner = (
            <>
              <span
                aria-hidden
                className="grid size-12 shrink-0 place-items-center rounded-[6px] text-[1rem] font-semibold"
                style={{ backgroundColor: tone.bg, color: tone.fg }}
              >
                {initialsOf(f.name)}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-1.5 text-[clamp(1.375rem,1.15rem+0.8vw,1.875rem)] font-semibold leading-tight tracking-[-0.025em] text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432]">
                  {f.name}
                  {f.href && (
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={2}
                      className="size-4 shrink-0 text-fg-3 transition-[color,transform] duration-hover-move ease-hover group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c6f432]"
                    />
                  )}
                </span>
                <span className="mt-1 block text-[0.9375rem] text-fg-3">
                  {f.jobTitle}
                  {f.alternateName ? ` · known as ${f.alternateName}` : ""}
                </span>
              </span>
            </>
          );
          return (
            <li key={f.key} id={f.key} className="scroll-mt-28 border-b border-line-2">
              {f.href ? (
                <Link href={f.href} className="group flex min-h-20 items-center gap-4 py-5">
                  {inner}
                </Link>
              ) : (
                <div className="flex min-h-20 items-center gap-4 py-5">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Crew({ founders = [] }: { founders?: Founder[] }) {
  const list = [...disciplines].sort((x, y) => ORDER.indexOf(x.name) - ORDER.indexOf(y.name));
  return (
    <section className="container-x section-y border-t border-line">
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
        <SplitHeading className="max-w-[12ch] text-display-l text-fg lg:col-span-6">
          Five crafts. <span className="text-fg-3">One team.</span>
        </SplitHeading>
        <p className="max-w-[46ch] leading-relaxed text-fg-2 max-sm:text-[0.9375rem] lg:col-span-6 lg:justify-self-end">
          The people who plan your campaign sit beside the people who design, film, build and buy media for it, so
          nothing gets lost between agencies. Four of the five pictures are real Marketlube work.
        </p>
      </div>

      <Founders founders={founders} />

      <Reveal className="mt-6 sm:mt-10 md:mt-12">
        <SwipeRail
          label="Five crafts at Marketlube"
          grid={{ from: "sm", cols: 2 }}
          listClassName={cn("sm:gap-x-3 sm:gap-y-10 lg:grid-cols-12", SLOTS)}
        >
          {list.map((d) => (
            <Craft key={d.name} d={d} />
          ))}
        </SwipeRail>
      </Reveal>

      <Reveal className="mt-6 sm:mt-12 md:mt-16">
        <Link
          href="/careers"
          className="group flex flex-col gap-5 rounded-[8px] p-5 sm:gap-8 sm:p-6 md:flex-row md:items-end md:justify-between md:p-8"
          style={{ backgroundColor: C.lime, color: INK }}
        >
          <div>
            <p className="text-[0.8125rem] font-semibold">Careers</p>
            <p className="mt-4 max-w-[18ch] text-[clamp(1.75rem,1.3rem+1.4vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.035em] sm:mt-6">
              Want a seat in the room?
            </p>
            <p className="mt-3 max-w-[48ch] text-[0.9375rem] leading-relaxed text-[#0b0d12]/75">
              We&apos;re always glad to meet people who care about craft and numbers in equal measure.
            </p>
          </div>
          <span className="inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start rounded-pill bg-[#0b0d12] px-5 text-[0.9375rem] font-medium text-white transition-colors duration-hover ease-hover group-hover:bg-[#1c2030] md:self-auto">
            Careers at Marketlube
            <ArrowUpRight
              aria-hidden
              strokeWidth={2}
              className="size-4 transition-transform duration-hover-move ease-hover group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
