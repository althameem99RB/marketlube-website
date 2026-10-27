/**
 * Vertical ad creatives inside a case-study chapter (first used for VONA's
 * Meta ads). Two parts, both server-rendered, driven by one <ReelPlayer>
 * that the chapter wraps around them:
 * - ReelMat: the lead pair, big, on the chapter's flat colour mat, with
 *   captions in the mat's ink.
 * - ReelStrip: the other cuts as a small four-up row (lg: title and note on
 *   the left, tiles on the right); on phones a native snap rail (two tiles
 *   and a peek, progress bar).
 * Every tile: an aspect-true 9:16 box, the poster through next/image
 * (lazy), a muted <video preload="none"> that fades in only once it is
 * really playing, and a full-tile link (44 px+, keyboard and touch) that
 * opens the film in the film viewer: the whole film with its sound when we
 * have it (Bosq's `full`, a Skymark reel's original, the ZAJEL AI film),
 * else the cut itself, which the viewer says has no sound. Every film on
 * the page is one set (FILM_SET), a swipe apart. Then a caption in real
 * text. Nothing here is ever the LCP element, and there is no VideoObject
 * for a cut (SEO-PRACTICES §3; Bosq's whole films carry theirs, page.tsx).
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { Play } from "lucide-react";
import type { CaseChapter, CaseReel } from "@/content/case-studies";
import { filmLink } from "@/components/film/film-link";
import { caseReelFilm } from "@/components/film/film-items";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";
import { isGone } from "@/lib/gone-media";
import { FullFilm } from "./FullFilm";
import s from "./reels.module.css";

/** Every film on a case study is one set in the viewer */
const FILM_SET = "case-study";

type Reels = NonNullable<CaseChapter["reels"]>;
type Films = NonNullable<CaseChapter["films"]>;

/** 22 → "0:22", 75 → "1:15" */
const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, "0")}`;

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** Phones: edge-to-edge snap rail (SwipeRail's recipe); md up: a plain grid */
const RAIL =
  "no-scrollbar max-md:flex max-md:gap-3 max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:-ml-[var(--pad-l)] max-md:-mr-[var(--pad-r)] max-md:pl-[var(--pad-l)] max-md:pr-[var(--pad-r)] max-md:scroll-pl-[var(--pad-l)] max-md:scroll-pr-[var(--pad-r)]";

/**
 * One tile. Exported for the SaaS explainer videos showcase (components/
 * showcase/SaasVideoShowcase.tsx), which plays the Xale product films with
 * the same tile: its films join the service page's viewer set (`set`), its
 * phones keep the poster (`phonePreview={false}`: the preview's only source
 * is for 768 px and up, so a phone loads no video until a press opens the
 * whole film) and its tiles carry no "Watch the full film" line (`fullLink`),
 * the whole tile being that link.
 */
export function ReelTile({
  r,
  who,
  sizes,
  heading,
  onMat = false,
  set = FILM_SET,
  phonePreview = true,
  fullLink = true,
  className,
  style,
}: {
  r: CaseReel;
  /** the case study's client, first in the viewer's line */
  who: string;
  sizes: string;
  heading: "h3" | "h4";
  /** captions sit on the colour mat and take its ink */
  onMat?: boolean;
  /** the film viewer set the tile's film joins (default: the case study's one set) */
  set?: string;
  /** false: no preview below 768 px (the poster stays; a press opens the whole film) */
  phonePreview?: boolean;
  /** false: no "Watch the full film" line under the caption */
  fullLink?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const H = heading;
  // a reel whose file went with Cloudinary (src/lib/gone-media.ts): its poster block, no preview, nothing to watch
  const gone = isGone(r.src);
  const film = gone ? undefined : caseReelFilm(r, who);
  const link = film ? filmLink(film, set) : undefined;
  // phones: the lighter cut when there is one; none at all when phonePreview is off; else the preview itself
  const wideOnly = !phonePreview && !r.phone;
  return (
    <figure data-reel className={cn(s.reel, className)} style={style}>
      <div className={s.media} style={{ aspectRatio: `${r.width} / ${r.height}` }}>
        <Image src={r.poster} alt={r.alt} fill sizes={sizes} className={s.cover} />
        {gone ? null : (
        <video
          className={cn(s.cover, s.video)}
          src={r.phone || wideOnly ? undefined : r.src}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden
          tabIndex={-1}
        >
          {/* phones get the lighter cut; a browser that ignores `media` takes the first, the full preview */}
          {r.phone ? (
            <>
              <source src={r.src} type="video/mp4" media="(min-width: 48rem)" />
              <source src={r.phone} type="video/mp4" />
            </>
          ) : wideOnly ? (
            <source src={r.src} type="video/mp4" media="(min-width: 48rem)" />
          ) : null}
        </video>
        )}
        {link && film ? (
        <a {...link} className={s.toggle} aria-label={`Watch ${r.title}${film.sound === false ? "" : ", with sound"}`}>
          <span aria-hidden className={s.chip}>
            <Play fill="currentColor" strokeWidth={0} />
          </span>
        </a>
        ) : null}
      </div>
      <figcaption className={cn(s.caption, onMat && s.onMat)}>
        <H className={s.title}>{r.title}</H>
        <p className={s.line}>{r.caption}</p>
        <p className={s.meta}>{r.meta.replace(/(\d)-second/g, "$1\u2011second")}</p>
        {r.full && fullLink && link ? <FullFilm link={link} title={r.title} length={clock(r.full.seconds)} /> : null}
      </figcaption>
    </figure>
  );
}

/** The lead pair on the chapter's colour mat */
export function ReelMat({ reels, who, color, ink }: { reels: Reels; who: string; color: string; ink: string }) {
  return (
    <div className="rounded-[12px] p-[clamp(0.75rem,2.6vw,2.25rem)]" style={{ background: color, color: ink }}>
      <div className="grid grid-cols-2 gap-x-[clamp(0.625rem,1.8vw,1.5rem)] gap-y-6">
        {reels.lead.map((r) => (
          <ReelTile
            key={r.src}
            r={r}
            who={who}
            heading="h3"
            onMat
            sizes="(min-width: 1600px) 360px, (min-width: 1024px) 26vw, 44vw"
          />
        ))}
      </div>
    </div>
  );
}

/** The other cuts: a titled four-up row (phones: a swipe rail) */
export function ReelStrip({ reels, who, id, color }: { reels: Reels; who: string; id: string; color: string }) {
  const more = reels.more ?? [];
  if (!more.length) return null;
  const listId = `${id}-more`;
  const label = reels.moreTitle ?? "More cuts";
  // grid-cols-1 = minmax(0, 1fr): below lg the one column may shrink under the edge-to-edge rail's
  // min-content width (about 368 px), so a 344 or 360 px phone never scrolls sideways
  return (
    <div className="grid grid-cols-1 gap-5 border-t border-line pt-6 md:gap-8 md:pt-10 lg:grid-cols-12 lg:gap-12">
      <div className="min-w-0 lg:col-span-4">
        <p className="flex items-center gap-2.5 text-[0.875rem] font-medium text-fg-3">
          <span aria-hidden className="size-2.5 shrink-0" style={{ background: color }} />
          {reels.moreMarker ?? `${more.length} more cuts`}
        </p>
        <h3 className="mt-4 text-balance text-h3 text-fg">{label}</h3>
        {reels.moreLead ? (
          <p className="mt-3 max-w-[40ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{reels.moreLead}</p>
        ) : null}
        {reels.note ? (
          <p className="mt-4 max-w-[44ch] text-pretty text-[0.8125rem] leading-snug text-fg-3 max-lg:hidden">
            {reels.note}
          </p>
        ) : null}
      </div>
      <div className="relative min-w-0 lg:col-span-8">
        <div
          id={listId}
          data-rail-track=""
          aria-label={label}
          className={cn(RAIL, "relative md:grid md:gap-x-4", more.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4")}
        >
          {more.map((r, n) => (
            <ReelTile
              key={r.src}
              r={r}
              who={who}
              heading="h4"
              sizes="(min-width: 1600px) 220px, (min-width: 1024px) 15vw, (min-width: 768px) 22vw, 42vw"
              className="max-md:w-[42%] max-md:shrink-0 max-md:snap-start"
              style={i(n)}
            />
          ))}
        </div>
        <SwipeRailControls
          count={more.length}
          listId={listId}
          label={label}
          progress
          counter
          arrows={false}
          estimate={0.5}
          className="md:hidden"
        />
      </div>
      {reels.note ? (
        <p className="max-w-[60ch] text-pretty text-[0.8125rem] leading-snug text-fg-3 lg:hidden">{reels.note}</p>
      ) : null}
    </div>
  );
}

/**
 * One muted landscape preview on the chapter's colour mat (Skymark's conclave
 * film, the ZAJEL AI film), its caption in the mat's ink. The chapter wraps
 * it in its own ReelPlayer: plays in view, pauses off screen, never on its
 * own under reduced motion or Save-Data. A press opens the whole film in the
 * viewer. A preview on the page: no VideoObject.
 */
export function ClipMat({ clip, who, color, ink }: { clip: CaseReel; who: string; color: string; ink: string }) {
  return (
    <div className="rounded-[12px] p-[clamp(0.75rem,2.6vw,2.25rem)]" style={{ background: color, color: ink }}>
      <ReelTile r={clip} who={who} heading="h3" onMat sizes="(min-width: 1600px) 820px, (min-width: 1024px) 52vw, 92vw" />
    </div>
  );
}

/**
 * Whole films (Bosq's chairs): the set across the chapter's colour mat, three
 * to a row from md, each with its full film (sound on) a tap away. Phones: the
 * mat runs edge to edge and the films ride a snap rail, one and a peek, with
 * progress and a counter under it (ReelPlayer plays one at a time there).
 */
export function FilmMat({ films, who, id, color, ink }: { films: Films; who: string; id: string; color: string; ink: string }) {
  const listId = `${id}-films`;
  const label = "The films";
  return (
    <div className="relative">
      <div
        className="rounded-[12px] p-[clamp(0.75rem,2.6vw,2.25rem)] max-md:-ml-[var(--pad-l)] max-md:-mr-[var(--pad-r)] max-md:rounded-none max-md:px-0 max-md:py-5"
        style={{ background: color, color: ink, "--film-mat": color } as CSSProperties}
      >
        <div
          id={listId}
          data-rail-track=""
          aria-label={label}
          className={cn(
            "no-scrollbar relative max-md:flex max-md:gap-3 max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:px-[var(--pad-l)] max-md:scroll-pl-[var(--pad-l)]",
            "md:mx-auto md:grid md:max-w-[72rem] md:grid-cols-3 md:gap-x-[clamp(0.75rem,2vw,2rem)]",
          )}
        >
          {films.items.map((r, n) => (
            <ReelTile
              key={r.src}
              r={r}
              who={who}
              heading="h3"
              onMat
              sizes="(min-width: 1280px) 360px, (min-width: 768px) 30vw, 76vw"
              className="max-md:w-[76%] max-md:shrink-0 max-md:snap-start"
              style={i(n)}
            />
          ))}
        </div>
      </div>
      <SwipeRailControls
        count={films.items.length}
        listId={listId}
        label={label}
        progress
        counter
        arrows={false}
        estimate={0.8}
        className="md:hidden"
      />
    </div>
  );
}
