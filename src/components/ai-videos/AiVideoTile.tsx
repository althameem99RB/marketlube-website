/**
 * One AI video: an aspect-true media box + an editorial caption.
 *
 * - Sample slot (no `src`): a flat colour block in the category colour with
 *   a small "Sample · AI film coming soon" label and one big lowercase word,
 *   like the hero's word tiles. Not interactive.
 * - Film (`src`): poster first (next/image), a muted preload="none" <video>
 *   that <AiVideoPlayer> plays on hover / when centred, and a full-tile
 *   toggle button for touch, keyboard and reduced-motion users. With `full`,
 *   the caption links the whole film with sound (new tab).
 *
 * Server component; the player and filter find tiles by data attributes.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import {
  AI_VIDEO_RATIO,
  aiVideoCategories,
  formatLength,
  isLiveAiVideo,
  type AiVideo,
  type AiVideoFormat,
} from "@/content/ai-videos";
import { getIndustry } from "@/content/industries";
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
  layout = "grid",
  extra = false,
  brief = true,
  index = 0,
}: {
  v: AiVideo;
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

  return (
    <figure
      className={s.item}
      data-cat={v.category}
      data-format={v.format}
      data-extra={extra || undefined}
      style={{ "--r": AI_VIDEO_RATIO[v.format], "--bg": cat.bg, "--fg": cat.fg, "--i": index } as CSSProperties}
    >
      {v.src ? <Film v={v} sizes={SIZES[layout][v.format]} /> : <Slot v={v} />}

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
                <Link href={`/industries/${industry.slug}`} className={s.metaLink}>
                  {industry.name}
                </Link>
              </span>
            )}
          </span>
        </p>
        {live && v.tools?.length ? <p className={s.tools}>Made with {v.tools.join(", ")}</p> : null}
        {live && v.full && (
          <a href={v.full} target="_blank" rel="noopener noreferrer" className={s.fullLink}>
            <span className={s.fullLabel}>Watch the full film</span>
            <span className={s.fullTail}>
              {v.length ? <span className={s.fullLength}>{formatLength(v.length)}</span> : null}
              <ArrowUpRight aria-hidden className={s.fullIcon} strokeWidth={2} />
            </span>
            <span className="sr-only">(with sound, opens in a new tab)</span>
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

/** Poster + muted preview, driven by <AiVideoPlayer> */
function Film({ v, sizes }: { v: AiVideo; sizes: string }) {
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
      <button type="button" className={s.toggle} aria-pressed="false" aria-label={`Play preview: ${v.title}`}>
        <span aria-hidden className={s.chip}>
          <Play className={s.iconPlay} fill="currentColor" strokeWidth={0} />
          <Pause className={s.iconPause} fill="currentColor" strokeWidth={0} />
        </span>
      </button>
    </div>
  );
}
