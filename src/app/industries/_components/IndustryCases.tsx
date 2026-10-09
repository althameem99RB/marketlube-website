/**
 * Case studies for one industry (e.g. Xale CRM + Clarix on education) —
 * shown first in the page's "work" section, before the project grid. Brand
 * studies filed under the industry (Damascas on restaurants, Ynad Mount
 * Resort on hotels) and the AI films credited to its brands join them as
 * the same kind of entry (see caseEntry / brandEntry / filmEntry).
 * Same editorial language as IndustryWork: the real capture beside a flat
 * colour word tile in the case study's own colour, then a plain caption
 * (label, name, one line). Whole entry is one link. Hovers settle in
 * ≤ 250 ms: capture zoom 1.03, name colour shift, arrow nudge.
 * An odd count of three or more opens with one entry
 * across both columns, its word tile kept to the half-grid tile's width,
 * so the 2-up rows below close even (no orphan in the last row).
 * A cover that shows a website we built (Xale, Clarix's guide, DiYES'
 * admissions page, Luxart, Yesjay; src/lib/live-stills.ts) carries a
 * LiveSlot: the site's own page scrolls over the still after load, one at a
 * time across the page's work section (its group and Pause: the industry
 * page). The still stays the poster.
 * An AI film entry opens its film, whole and with its sound, in the film
 * viewer right here (its link carries the film; without JS it goes to the
 * film on /ai-videos, ?film=<id>).
 * Server Component; the entrance is the shared Reveal stagger.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { brandStudyPath, coverOf, type BrandStudy } from "@/content/brand-studies";
import type { AiVideo } from "@/content/ai-videos";
import { posterFor } from "@/components/ai-videos/media";
import { filmLink, type FilmItem } from "@/components/film/film-link";
import { aiFilm } from "@/components/film/film-items";
import { Reveal } from "@/components/motion/Reveal";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { LiveSlot } from "@/components/work-slider/LiveStill";
import { liveImage, type LiveStill } from "@/lib/live-stills";
import { caseKindLabel } from "@/components/case-studies/kind-label";
import { cn } from "@/lib/cn";

/** Fewer characters → bigger type, in container units of the word tile */
const fit = (big: string) => `${Math.min(34, 96 / Math.max(big.length, 2))}cqw`;

/** One entry: a case study, a brand study or a credited AI film */
export type CaseEntry = {
  key: string;
  href: string;
  name: string;
  oneLiner: string;
  label: string;
  cover: { src: string; alt: string; position: string; unoptimized?: boolean };
  color: string;
  ink: string;
  word: { big: string; small: string };
  /** The website on the cover, alive over it (a case study's site; live-stills.ts applies the gates) */
  live?: LiveStill;
  /** An AI film entry: the film it opens in the film viewer, and the link's accessible name */
  film?: { item: FilmItem; label: string };
};

export function caseEntry(cs: CaseStudy): CaseEntry {
  // push 25: the house rule's words for our own builds, never "Our own product" (kind-label.ts)
  const who = caseKindLabel(cs);
  const live = liveImage(cs.cover);
  return {
    ...(live ? { live } : {}),
    key: `case:${cs.slug}`,
    href: `/case-studies/${cs.slug}`,
    name: cs.name,
    oneLiner: cs.oneLiner,
    label: `Case study · ${who}${cs.status === "In progress" ? " · In progress" : ""}`,
    cover: {
      src: cs.cover.src,
      alt: cs.cover.alt,
      position: cs.cover.position ?? (cs.cover.kind === "photo" ? "center" : "left top"),
    },
    color: cs.color,
    ink: cs.ink,
    word: cs.word,
  };
}

export function brandEntry(b: BrandStudy): CaseEntry {
  const cover = coverOf(b);
  return {
    key: `brand:${b.slug}`,
    href: brandStudyPath(b.slug),
    name: b.name,
    oneLiner: b.oneLiner,
    label: `Brand study · ${b.kind}`,
    cover: { src: cover.src, alt: `${b.name} ${b.kind.toLowerCase()}, cover page`, position: b.thumbPosition ?? "center" },
    color: b.accent,
    ink: b.ink,
    word: { big: b.word, small: b.kind },
  };
}

/** A real AI film credited to a brand in this industry (its poster; the film opens in the viewer, or on /ai-videos without JS) */
export function filmEntry(v: AiVideo, color: string, ink: string): CaseEntry | null {
  const poster = posterFor(v);
  if (!poster || !v.client) return null;
  const film = aiFilm(v);
  return {
    ...(film ? { film: { item: film, label: `Watch ${v.title}, an AI film for ${v.client}, with sound` } } : {}),
    key: `film:${v.id}`,
    href: film ? `/ai-videos?film=${v.id}` : "/ai-videos#ai-films",
    name: v.title,
    oneLiner: `${v.brief} An AI film we made for ${v.client}.`,
    label: `AI film · ${v.client}`,
    cover: { src: poster.src, alt: `${v.title}, an AI film for ${v.client} (still)`, position: "center", unoptimized: poster.raw },
    color,
    ink,
    word: { big: "AI", small: `film for ${v.client}` },
  };
}

export function IndustryCases({ entries }: { entries: CaseEntry[] }) {
  const cases = entries;
  if (!cases.length) return null;
  const feature = cases.length > 2 && cases.length % 2 === 1;

  return (
    // below md: a SwipeRail (one case study + a peek); md up: two columns as before
    <Reveal y={16} className="mb-6 border-b border-line pb-6 sm:mb-12 sm:pb-12 md:mb-16 md:pb-16">
      <SwipeRail
        label="Case studies"
        grid={{ from: "md", cols: 2 }}
        listClassName={cn("md:gap-x-3 md:gap-y-10", feature && "md:[&>li:first-child]:col-span-2")}
      >
      {cases.map((cs, n) => {
        const sizes =
          feature && n === 0
            ? "(min-width: 1360px) 1000px, (min-width: 768px) 78vw, 52vw"
            : "(min-width: 1360px) 420px, (min-width: 768px) 30vw, 52vw";
        const card = "group block rounded-[6px] outline-offset-4 focus-visible:outline-2 focus-visible:outline-white";
        const body = (
          <>
            <div
              className={cn(
                // phones: the picture (16:9) over a full-width strip of figure + label, so the label never
                // runs to six lines beside a squeezed figure
                "grid h-[clamp(13rem,24vw,22rem)] grid-cols-[minmax(0,1fr)_36%] gap-2 max-sm:h-auto max-sm:grid-cols-1",
                feature && n === 0 && "md:grid-cols-[minmax(0,1fr)_calc(18%-0.25rem)]",
              )}
            >
              <div className="relative overflow-hidden rounded-[6px] bg-[#141925] max-sm:aspect-[16/9]">
                <Image
                  src={cs.cover.src}
                  alt={cs.cover.alt}
                  unoptimized={cs.cover.unoptimized}
                  fill
                  sizes={sizes}
                  className="object-cover transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
                  // the wide feature crop shows the middle of the capture (its headline), not a strip off the top
                  style={{ objectPosition: feature && n === 0 ? "center" : cs.cover.position }}
                />
                {/* the site itself, scrolling over its still after load (no zoom: it would rescale the page) */}
                {cs.live && <LiveSlot live={cs.live} sizes={sizes} />}
              </div>
              <div
                className="@container flex flex-col justify-between overflow-hidden rounded-[6px] p-3.5 max-sm:flex-row-reverse max-sm:items-center max-sm:justify-end max-sm:gap-3.5 sm:p-4"
                style={{ backgroundColor: cs.color, color: cs.ink }}
              >
                <p className="text-[0.8125rem] font-medium leading-snug opacity-75 max-sm:min-w-0">{cs.word.small}</p>
                <p
                  className="font-semibold leading-[0.9] tracking-[-0.05em] max-sm:shrink-0 max-sm:text-[1.75rem]!"
                  style={{ fontSize: fit(cs.word.big) } as CSSProperties}
                >
                  {cs.word.big}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[0.8125rem] text-fg-3 max-sm:mt-3">{cs.label}</p>
            <div className="mt-1 flex items-center gap-2">
              <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.015em] text-fg transition-colors duration-150 group-hover:text-blue-300">
                {cs.name}
              </h3>
              <ArrowRight
                aria-hidden
                strokeWidth={2}
                className="size-4 shrink-0 text-fg transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1 group-focus-visible:translate-x-1"
              />
            </div>
            <p className="mt-1 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{cs.oneLiner}</p>
          </>
        );
        // an AI film: the film opens here, in the viewer (its page on /ai-videos without JS)
        if (cs.film) {
          const film = filmLink(cs.film.item, "industry-films");
          return (
            <a
              key={cs.key}
              href={cs.href}
              data-film-open={film["data-film-open"]}
              data-film-set={film["data-film-set"]}
              aria-label={cs.film.label}
              className={card}
            >
              {body}
            </a>
          );
        }
        return (
          <Link key={cs.key} href={cs.href} className={card}>
            {body}
          </Link>
        );
      })}
      </SwipeRail>
    </Reveal>
  );
}
