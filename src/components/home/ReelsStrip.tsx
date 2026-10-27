/**
 * Reels strip — real vertical work from the media library (two are 3D
 * product films, Bosq's and Evergreen's, so the copy says "made", not "shot"), shown as
 * plain 9:16 frames with a one-line caption, with two flat colour word
 * tiles in the run (the hero wall's language). No phone chrome, no fake
 * app UI, no glow. Only ONE reel decodes at a time (<ReelsPlayer>): it
 * plays through the visible reels in turn and hovering one plays it at
 * once. Posters everywhere else. Desktop: the row drifts with scroll;
 * phones: a swipeable snap rail. A press on a reel opens it whole, with its
 * sound, in the film viewer (a cream chip marks it; the strip's reels are
 * one set).
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight, Play } from "lucide-react";
import { DriftRow } from "@/components/home/DriftRow";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ReelsPlayer } from "@/components/home/extra/ReelsPlayer";
import { media, cldPoster, cldVideo, hasFilm, type MediaKey } from "@/content/media";
import { slides } from "@/lib/work-slides";
import { filmLink } from "@/components/film/film-link";
import { mediaFilm } from "@/components/film/film-items";

type Item =
  | { kind: "reel"; id: MediaKey; brand: string; what: string }
  | { kind: "word"; word: string; note: string; bg: string };

/**
 * Short captions for the reels: the named client plus what the reel is,
 * and the unnamed Brand Reels by their subject (never a client name we
 * don't have). A reel missing here is captioned from the data ("Client · reel").
 */
const CAPTION: Partial<Record<MediaKey, [brand: string, what: string]>> = {
  reelSkymarkAustria: ["Skymark", "Study abroad"],
  reelSkymarkIreland: ["Skymark", "Study in Ireland"],
  reelSkymarkScience: ["Skymark", "Science explainer"],
  reelSkymarkEdit: ["Skymark", "Edit breakdown"],
  reelPortrait: ["Skymark", "Conclave promo"],
  bosqFilmRed: ["Bosq", "3D product film"],
  bosqFilmLime: ["Bosq", "3D product film"],
  bosqFilmGrey: ["Bosq", "3D product film"],
  evergreenFilmStudio: ["Evergreen", "3D product film"],
  reelStreet: ["Fashion", "Streetwear edit"],
  reelHills: ["Travel", "Tea hills"],
  reelVillage: ["Story", "Village home"],
  // no reelFamily: it is a Willmount reel that shows a baby's face, off every page (media.ts, 30 Sep content audit)
};

const WORDS: Item[] = [
  { kind: "word", word: "reels", note: "Instagram & Facebook", bg: "#ff5b4a" },
  { kind: "word", word: "shorts", note: "YouTube & WhatsApp status", bg: "#ffd23f" },
];

/**
 * The run: up to eight vertical reels from the work library (real projects'
 * reels and 3D product films, newest first, a fresh head rotating daily:
 * src/lib/work-slides.ts), with the two word tiles at positions 3 and 7.
 * The player still plays each reel's own film (the slide keeps its media key).
 */
function items(): Item[] {
  const reels = slides(
    { crafts: ["video", "film3d"], ratio: (r) => r < 1, video: true },
    { salt: "home:reels", head: 3, max: 8, perClient: 3 },
  ).map((x): Item => {
      const key = x.mediaKey!;
      const [brand, what] = CAPTION[key] ?? [x.client ?? "Reel", x.client ? "reel" : "short-form video"];
      return { kind: "reel", id: key, brand, what };
    });
  const out = [...reels];
  out.splice(Math.min(2, out.length), 0, WORDS[0]);
  out.splice(Math.min(6, out.length), 0, WORDS[1]);
  return out;
}

/** The reel's link into the film viewer: the whole frame, a cream chip in its corner */
function ReelLink({ id, brand, what }: { id: MediaKey; brand: string; what: string }) {
  const film = mediaFilm(id);
  if (!film) return null;
  return (
    <a
      {...filmLink(film, "home-reels")}
      aria-label={`Watch ${brand}, ${what}${film.sound === false ? "" : ", with sound"}`}
      className="absolute inset-0 z-[1] p-2.5 [-webkit-tap-highlight-color:transparent]"
    >
      <span
        aria-hidden
        className="grid size-7 place-items-center rounded-[4px] bg-[#f1ece2] text-[#0b0d12] transition-colors duration-hover group-hover:bg-[#c6f432]"
      >
        <Play className="size-3 translate-x-px" fill="currentColor" strokeWidth={0} />
      </span>
    </a>
  );
}

/** One reel's width; word tiles are 4/3 of it at 3:4, so every frame shares a height */
const REEL_W = "w-[46vw] sm:w-[30vw] lg:w-[216px]";
const WORD_W = "w-[61.33vw] sm:w-[40vw] lg:w-[288px]";

const link =
  "group inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg transition-colors duration-150 hover:text-[#ff5b4a]";

/**
 * `tabbed`: the strip is the panel the phone tabs open on (<VideoPair>,
 * "Showreel · Reels · AI films"), which already sit a section's gap below
 * the previous section, so the heading starts closer to the tab bar below
 * md. md+ is unchanged.
 */
export function ReelsStrip({ tabbed = false }: { tabbed?: boolean }) {
  return (
    <section aria-label="Reels and short-form video" className="relative overflow-hidden bg-bg-2">
      <div className={`container-x ${tabbed ? "pt-7 md:pt-[var(--space-section)]" : "pt-[var(--space-section)]"}`}>
        <SplitHeading className="max-w-[16ch] text-h2 text-fg">
          Made for the feed. Made in-house.
        </SplitHeading>
        <div className="mt-4 flex flex-col gap-x-10 gap-y-2 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[52ch] leading-relaxed text-fg-2">
            Vertical video for Instagram, YouTube Shorts and WhatsApp status, scripted, shot or rendered in 3D, and
            edited by the same team that runs your ads.
          </p>
          <div className="flex shrink-0 flex-wrap gap-x-6">
            <Link href="/services/video-production" className={link}>
              Video production
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link href="/services/social-media-marketing" className={link}>
              Social media
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      <ReelsPlayer>
        <DriftRow
          label="Reels we've made"
          className="scroll-pl-[max(var(--gutter),calc((100vw-var(--container))/2+var(--gutter)))] pb-[var(--space-section)] pt-8 md:pt-10"
          listClassName="items-start gap-2 px-[max(var(--gutter),calc((100vw-var(--container))/2+var(--gutter)))] sm:gap-3"
        >
          {items().map((it) =>
            it.kind === "word" ? (
              <li key={it.word} aria-hidden className={`${WORD_W} shrink-0 snap-start`}>
                <div
                  className="@container flex aspect-[3/4] flex-col justify-between rounded-[8px] p-4 text-[#0b0d12] lg:p-5"
                  style={{ backgroundColor: it.bg }}
                >
                  <span className="text-[0.8125rem] font-medium leading-snug text-[#0b0d12]/80">{it.note}</span>
                  <span className="text-[30cqw] font-semibold leading-[0.8] tracking-[-0.06em]">{it.word}</span>
                </div>
              </li>
            ) : (
              <li key={it.id} className={`group ${REEL_W} shrink-0 snap-start`}>
                <figure>
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[8px] bg-surface-1">
                    <ReelLink id={it.id} brand={it.brand} what={it.what} />
                    {/* The poster is a lazy <img> under the video, not the video's
                        poster attribute: a <video poster> is fetched at page load
                        wherever it sits (9 reels, ~185 KB on a phone before any
                        scroll). The video stays transparent until it has a frame. */}
                    {/* eslint-disable-next-line @next/next/no-img-element -- the poster at a fixed width (cldPoster sizes it through the site's loader) */}
                    <img
                      src={cldPoster(media[it.id], 432)}
                      alt={hasFilm(media[it.id]) ? "" : media[it.id].alt}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 size-full object-cover transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
                    />
                    {/* a lost film's still (media.ts filmStill) has no video: the player never picks it */}
                    {hasFilm(media[it.id]) ? (
                      <video
                        data-reel
                        data-src={cldVideo(media[it.id], 432)}
                        muted
                        playsInline
                        preload="none"
                        aria-label={media[it.id].alt}
                        className="absolute inset-0 size-full object-cover transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]"
                      />
                    ) : null}
                    {/* progress: only on the playing reel; scaleX written at ~4 Hz by ReelsPlayer */}
                    <span
                      aria-hidden
                      className="absolute inset-x-3 bottom-3 h-[2px] overflow-hidden rounded-full bg-white/25 opacity-0 transition-opacity duration-200 group-data-[playing]:opacity-100"
                    >
                      {/* transform inline: Tailwind's scale-* uses the separate `scale` property */}
                      <span
                        data-scrub
                        style={{ transform: "scaleX(0)" }}
                        className="absolute inset-0 origin-left bg-white transition-transform duration-300 ease-linear"
                      />
                    </span>
                  </div>
                  <figcaption className="mt-2.5 text-[0.8125rem] leading-snug">
                    <span className="font-medium text-fg">{it.brand}</span>
                    <span className="text-fg-3"> · {it.what}</span>
                  </figcaption>
                </figure>
              </li>
            ),
          )}
        </DriftRow>
      </ReelsPlayer>
    </section>
  );
}
