/**
 * One AI video: an aspect-true media box + an editorial caption.
 *
 * - Sample slot (no `src`): a flat colour block in the category colour with
 *   a small "Sample · AI film coming soon" label and one big lowercase word,
 *   like the hero's word tiles. Not interactive.
 * - Film (`src`): poster first (next/image), a muted preload="none" <video>
 *   that <AiVideoPlayer> plays on hover / when centred (a short preview, no
 *   sound), and a full-tile link that opens the whole film, with its sound,
 *   in the site-wide film viewer (`film`, film-link.ts; the films of the
 *   block are one set, `set`, a swipe apart). "Watch the full film" in the
 *   caption opens it too. Without JS either link opens the MP4 in a tab.
 *
 * Server component; the player and filter find tiles by data attributes.
 * The industry credit links its page only while that page passes its gate
 * (SpiderWorks plan 24b-2, D53k): a held-out industry is plain text.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { Play } from "lucide-react";
import {
  AI_VIDEO_RATIO,
  aiVideoCategories,
  formatLength,
  isLiveAiVideo,
  type AiVideo,
  type AiVideoFormat,
} from "@/content/ai-videos";
import { getIndustry } from "@/content/industries";
import { industryIndexable } from "@/lib/gates";
import { filmLink, type FilmLinkProps } from "@/components/film/film-link";
import { aiFilm } from "@/components/film/film-items";
import { cn } from "@/lib/cn";
import { posterFor, previewSrc } from "./media";
import s from "./ai-videos.module.css";

/**
 * Rendered width of each sample word in em (Poppins 600, −0.06em tracking),
 * measured in Chrome (2026-09-29). Unknown words fall back to a safe overestimate.
 */
const WORD_EM: Record<string, number> = {
  launch: 3.19,
  tour: 1.86,
  how: 1.97,
  festive: 2.97,
  ugc: 1.77,
  film: 1.71,
  eid: 1.4,
  onam: 2.79,
  villa: 1.82,
};
const wordEm = (w: string) => WORD_EM[w] ?? Math.max(w.length, 2) * 0.64;

/** The big word + its size/lift hints (words with a descender sit higher) */
function Word({ word }: { word: string }) {
  return (
    <span
      aria-hidden
      className={s.slotWord}
      data-desc={/[gjpqy]/.test(word) || undefined}
      style={{ "--em": wordEm(word) } as CSSProperties}
    >
      {word}
    </span>
  );
}

/** next/image `sizes` per layout and format */
const SIZES: Record<"grid" | "rail", Record<AiVideoFormat, string>> = {
  grid: {
    "9:16": "(min-width: 768px) 240px, 40vw",
    "3:4": "(min-width: 768px) 300px, 40vw",
    "1:1": "(min-width: 768px) 420px, 40vw",
    "16:9": "(min-width: 768px) 720px, 92vw",
  },
  rail: {
    "9:16": "(min-width: 768px) 200px, 170px",
    "3:4": "(min-width: 768px) 260px, 220px",
    "1:1": "(min-width: 768px) 360px, 78vw",
    "16:9": "(min-width: 768px) 640px, 78vw",
  },
};

export function AiVideoTile({
  v,
  set,
  layout = "grid",
  extra = false,
  brief = true,
  index = 0,
}: {
  v: AiVideo;
  /** the film viewer's set: every tile of the block, a swipe apart */
  set: string;
  /** position in its block (entrance stagger) */
  index?: number;
  layout?: "grid" | "rail";
  /** rail only: hidden from md up (the desktop row holds fewer tiles) */
  extra?: boolean;
  /** show the one-line brief under the title */
  brief?: boolean;
}) {
  const cat = aiVideoCategories[v.category];
  const live = isLiveAiVideo(v);
  const industry = live && v.industry ? getIndustry(v.industry) : undefined;
  const film = live ? aiFilm(v) : undefined;
  const link = film ? filmLink(film, set) : undefined;
  const length = v.length ? formatLength(v.length) : undefined;

  return (
    <figure
      className={s.item}
      data-cat={v.category}
      data-format={v.format}
      data-extra={extra || undefined}
      style={{ "--r": AI_VIDEO_RATIO[v.format], "--bg": cat.bg, "--fg": cat.fg, "--i": index } as CSSProperties}
    >
      {v.src ? <Film v={v} sizes={SIZES[layout][v.format]} link={link} length={length} /> : <Slot v={v} />}

      <figcaption className={s.caption}>
        <h3 className={s.title}>{v.title}</h3>
        {brief && <p className={s.brief}>{v.brief}</p>}
        {/* Each item carries its own "·" (CSS) and never breaks inside; the
            list sits one separator-width left of a clipped box, so whichever
            item starts a line has its "·" clipped: no dangling separators. */}
        <p className={s.meta}>
          <span className={s.metaList}>
            <span className={s.metaItem}>
              <span aria-hidden className={s.dot} />
              {cat.label}
            </span>
            <span className={s.metaItem}>{v.format}</span>
            {live && (v.client || v.concept) && (
              <span className={cn(s.metaItem, s.metaStrong)}>{v.client ? `For ${v.client}` : "Marketlube concept"}</span>
            )}
            {industry && (
              <span className={s.metaItem}>
                {industryIndexable(industry.slug) ? (
                  <Link href={`/industries/${industry.slug}`} className={s.metaLink}>
                    {industry.name}
                  </Link>
                ) : (
                  industry.name
                )}
              </span>
            )}
          </span>
        </p>
        {live && v.tools?.length ? <p className={s.tools}>Made with {v.tools.join(", ")}</p> : null}
        {link && (
          <a {...link} className={s.fullLink}>
            <span className={s.fullLabel}>Watch the full film</span>
            <span className={s.fullTail}>
              {length ? <span className={s.fullLength}>{length}</span> : null}
              <Play aria-hidden className={s.fullIcon} fill="currentColor" strokeWidth={0} />
            </span>
            <span className="sr-only">(with sound)</span>
          </a>
        )}
      </figcaption>
    </figure>
  );
}

/** Flat colour sample slot: small label, one big word sized to the box */
function Slot({ v }: { v: AiVideo }) {
  const word = (v.word ?? aiVideoCategories[v.category].word).toLowerCase();
  return (
    <div className={s.media}>
      <div className={s.slot}>
        <p className={s.slotLabel}>{v.placeholder ? "Sample · AI film coming soon" : "Film coming soon"}</p>
        <Word word={word} />
      </div>
    </div>
  );
}

/** Poster + muted preview, driven by <AiVideoPlayer>; the whole tile opens the film (`link`) */
function Film({ v, sizes, link, length }: { v: AiVideo; sizes: string; link?: FilmLinkProps; length?: string }) {
  const poster = posterFor(v);
  const word = (v.word ?? aiVideoCategories[v.category].word).toLowerCase();
  return (
    <div className={cn(s.media, s.film)} data-aiv-film>
      <span className={s.zoom}>
        {poster ? (
          <Image src={poster.src} alt="" fill sizes={sizes} unoptimized={poster.raw} className={s.cover} />
        ) : (
          <span className={s.slot}>
            <Word word={word} />
          </span>
        )}
        <video
          className={cn(s.cover, s.video)}
          src={previewSrc(v)}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden
          tabIndex={-1}
        />
      </span>
      {link && (
        <a {...link} className={s.toggle} aria-label={`Watch ${v.title}${length ? `, ${length}` : ""}, with sound`}>
          <span aria-hidden className={s.chip}>
            <Play fill="currentColor" strokeWidth={0} />
          </span>
        </a>
      )}
    </div>
  );
}
