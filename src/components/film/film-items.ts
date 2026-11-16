/**
 * Builders that turn the site's content into films for the viewer
 * (film-link.ts, FilmViewer.tsx): the AI films (their self-hosted whole
 * film, labelled AI-made), our own films on Cloudinary (the original upload,
 * with its sound), our films in /public (the brand film, the Onam reel), the
 * work feed's films and the case-study reels (the whole film when we have
 * it, else the muted cut itself, which the viewer says has no sound). Names and
 * lines come from the content, never invented: the Cloudinary films are
 * named as the reels strip and the case studies caption them.
 * Server components only: it reads the content modules.
 */
import { aiVideoCategories, aiVideos, FILM_SIZE, isLiveAiVideo, type AiVideo } from "@/content/ai-videos";
import { cldFilm, cldPoster, hasFilm, media, type MediaKey } from "@/content/media";
import type { CaseReel } from "@/content/case-studies";
import type { Film } from "@/content/films";
import { SAAS_VIDEO_CLIENT, type SaasVideo } from "@/content/showcase/saas-videos";
import type { WorkSlide } from "@/lib/work-slides";
import type { FilmItem } from "./film-link";

/** The label every AI film carries in the viewer */
export const AI_MADE = "AI-made";

/** An AI film, whole and with its sound (undefined until it has its viewer copy) */
export function aiFilm(v: AiVideo): FilmItem | undefined {
  if (!v.film || !isLiveAiVideo(v)) return undefined;
  const who = v.client ? `For ${v.client}` : v.concept ? "Marketlube concept" : undefined;
  return {
    id: v.id,
    title: v.title,
    line: [who, aiVideoCategories[v.category].label].filter(Boolean).join(" · "),
    // an edit of the client's own shoot, or motion graphics we animated, is not AI-made: no label (video-edits.ts, motion-videos.ts)
    ...(v.edit || v.motion ? {} : { ai: AI_MADE }),
    src: v.film,
    poster: v.poster,
    ...FILM_SIZE[v.format],
    seconds: v.length,
  };
}

export function aiFilmById(id: string): FilmItem | undefined {
  const v = aiVideos.find((x) => x.id === id);
  return v ? aiFilm(v) : undefined;
}

/**
 * How the viewer names our Cloudinary films: the case studies' titles where
 * they have one (Bosq, Skymark), else the reels strip's caption and the
 * file's own description (media.ts). A film missing here never opens (its
 * page keeps its muted loop). `cut`: only the film's first seconds may be
 * shown, and the viewer names it "12-second cut".
 */
const MEDIA_FILMS: Partial<Record<MediaKey, { title: string; line: string; sound?: false; cut?: number }>> = {
  bosqFilmRed: { title: "Red mesh task chair", line: "Bosq · 3D product film" },
  bosqFilmLime: { title: "Lime mesh high-back", line: "Bosq · 3D product film" },
  bosqFilmGrey: { title: "Grey mesh high-back", line: "Bosq · 3D product film" },
  evergreenFilmStudio: { title: "Black mesh office chair", line: "Evergreen · 3D product film" },
  proteinReel: { title: "Peanuts in slow motion", line: "Proteinuts · Product film" },
  reelSkymarkAustria: { title: "Free education in Austria", line: "Skymark · Destination reel" },
  reelSkymarkIreland: { title: "Studying in Ireland", line: "Skymark · Destination reel" },
  reelSkymarkScience: { title: "Physics, Chemistry, Maths", line: "Skymark · Course reel" },
  reelSkymarkEdit: { title: "Before and after", line: "Skymark · Edit breakdown" },
  reelPortrait: { title: "Abroad Edu Conclave 2024", line: "Skymark · Event promo" },
  reelEvent: { title: "The conclave film", line: "Skymark · Event film" },
  // its sound track is silent (measured 3 Oct 2026: -91 dB), so the viewer says it has no sound
  reelStreet: { title: "Streetwear edit", line: "Fashion reel", sound: false },
  reelVillage: { title: "A village home", line: "Story reel" },
  reelHills: { title: "Tea hills in the mist", line: "Travel reel" },
  // no reelFestival: children's faces show unblurred in the whole film (a toddler at 18.8 to 19.6 s, a boy at
  // 52.5 s) and, in profile, even in its first 12 s (a small girl at the flag, 3.6 to 4.1 s); it ends on Klaan
  // Fitness's card with phone numbers. Off the viewer until an edit blurs every child (docs/research/ai-videos.md)
  // no reelFamily: it shows a baby's face and is off every page (media.ts)
};

/** "reelSkymarkAustria" → "reel-skymark-austria" */
const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();

/**
 * One of our own films, whole and with its sound (undefined for an image, an unnamed film or a film whose file
 * is lost: its file went with Cloudinary, src/lib/gone-media.ts, and a still stands in its place, media.ts
 * filmStill; nothing offers to play it)
 */
export function mediaFilm(key: MediaKey): FilmItem | undefined {
  const item = media[key];
  const name = MEDIA_FILMS[key];
  if (!hasFilm(item) || !name) return undefined;
  const f = cldFilm(item, name.cut);
  return {
    id: kebab(key),
    title: name.title,
    line: name.cut ? `${name.line} · ${name.cut}-second cut` : name.line,
    src: f.src,
    poster: cldPoster(item, item.ratio < 1 ? 720 : 1280),
    width: f.width,
    height: f.height,
    ...(name.cut ? { seconds: name.cut } : {}),
    ...(name.sound === false ? { sound: false } : {}),
  };
}

/**
 * One of our own films in /public (films.ts: the brand film, the Onam reel)
 * for the viewer: the full-size encode, the phone cut below 768 px when it
 * has one, and its captions.
 */
export function siteFilm(f: Film, name: { title: string; line?: string; ai?: string }): FilmItem {
  return {
    id: f.id,
    ...name,
    src: f.wide.src,
    poster: f.wide.poster,
    width: f.wide.width,
    height: f.wide.height,
    seconds: f.seconds,
    ...(f.narrow ? { phone: { src: f.narrow.src, width: f.narrow.width, height: f.narrow.height, poster: f.narrow.poster } } : {}),
    ...(f.captions ? { captions: f.captions } : {}),
  };
}

/**
 * One of the Xale product films (content/showcase/saas-videos.ts), whole and
 * with its sound and captions: the same item on every page that plays it
 * (the SaaS explainer videos showcase, the hero walls, the Xale case study),
 * so its ?film= id never changes. No AI label: designed motion graphics.
 */
export function saasFilm(v: SaasVideo): FilmItem {
  return caseReelFilm(v, SAAS_VIDEO_CLIENT);
}

/** The film a piece of the work feed opens (src/lib/work-slides.ts): an AI film, or one of our Cloudinary films */
export function slideFilm(s: Pick<WorkSlide, "id" | "mediaKey">): FilmItem | undefined {
  if (s.id.startsWith("f:")) return aiFilmById(s.id.slice(2));
  return s.mediaKey ? mediaFilm(s.mediaKey) : undefined;
}

/** "“Free education in Austria”" → "free-education-in-austria" */
export const filmSlug = (s: string) =>
  s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * A case-study reel for the viewer: Bosq's whole film (`full`), else the
 * whole film it was cut from (`watch`: a Skymark reel's original, the ZAJEL
 * AI film), else the muted cut itself, marked as having no sound and named
 * as a cut ("10-second cut") when its meta doesn't already say so. `who`
 * is the case study's client, first in the viewer's line.
 */
export function caseReelFilm(r: CaseReel, who: string): FilmItem {
  const base = { id: r.id ?? filmSlug(r.title), title: r.title, poster: r.poster };
  if (r.full) {
    return {
      ...base,
      line: `${who} · ${r.meta}`,
      src: r.full.src,
      width: r.full.width,
      height: r.full.height,
      seconds: r.full.seconds,
      ...(r.full.captions ? { captions: r.full.captions } : {}),
    };
  }
  const w = r.watch;
  if (w) {
    return {
      ...base,
      line: `${who} · ${w.line ?? r.meta}`,
      ...(w.ai ? { ai: AI_MADE } : {}),
      src: w.src,
      width: w.width,
      height: w.height,
      ...(w.seconds ? { seconds: w.seconds } : {}),
    };
  }
  const cut = /\b(cut|preview)\b/i.test(r.meta) ? "" : ` · ${r.seconds ? `${r.seconds}-second cut` : "muted preview"}`;
  return {
    ...base,
    line: `${who} · ${r.meta}${cut}`,
    src: r.src,
    width: r.width,
    height: r.height,
    sound: false,
    ...(r.seconds ? { seconds: r.seconds } : {}),
  };
}
