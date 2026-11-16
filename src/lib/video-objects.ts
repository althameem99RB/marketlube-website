/**
 * VideoObject nodes, built ONCE for both places that state them: each page's
 * JSON-LD and the video sitemap (/sitemap-videos.xml, src/lib/sitemap.ts
 * videoUrlset), so a film's title, description, thumbnail, file, length and
 * date are the same values in both (Search Console showed no video reports
 * on 7 Oct 2026 and the site had no video sitemap).
 *
 * Only a whole film a visitor can watch in full on the page gets one
 * (PRACTICES §3): never a muted preview, an ad cut or a texture loop.
 *   /ai-videos                        every live AI film (content/ai-videos.ts)
 *   /services/saas-explainer-videos   the Xale product films (content/showcase/saas-videos.ts)
 *   /case-studies/<slug>              chapter films with a `full` copy (Bosq)
 *   /proposals/<slug>                 the proposal's product tour (a whole narrated
 *                                     film with captions, FilmPlayer; src/app/proposals/_lib/proposal-seo.ts)
 * A new page with VideoObject markup builds it here and joins videoPages().
 */
import "server-only";
import { posterFor } from "@/components/ai-videos/media";
import { aiVideos, FILM_SIZE, isLiveAiVideo, type AiVideo, type AiVideoCategory } from "@/content/ai-videos";
import { videoEdits } from "@/content/video-edits";
import { caseStudies, type CaseStudy } from "@/content/case-studies";
import { services } from "@/content/services";
import { saasVideos } from "@/content/showcase/saas-videos";
import { proposalPath, proposals } from "@/content/proposals";
import { proposalVideoObject } from "@/app/proposals/_lib/proposal-seo";
import { isIndexablePath } from "@/lib/indexable";
import { hostedVideoJsonLd, isoDate, ORG_ID, SITE_URL } from "@/lib/seo";

/** The VideoObject fields the video sitemap reads (every builder below sets them) */
export interface VideoObjectNode {
  "@id": string;
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl?: string;
  embedUrl?: string;
  uploadDate: string;
  duration?: string;
  [key: string]: unknown;
}

/* ———————————————— /ai-videos ———————————————— */

/** VideoObject markup on /ai-videos on or off (its video sitemap entry follows it) */
const AI_FULL_FILMS_ON_PAGE = true;

const AI_PATH = "/ai-videos";
/** the client reels we edited from their own shoots (founder, 12 Nov 2026) */
export const VIDEO_EDITS_PATH = "/video-edits";

const absAi = (url: string) => (url.startsWith("/") ? `${SITE_URL}${url}` : url);

/** seconds → ISO 8601 duration (32 → "PT32S", 75 → "PT1M15S") */
const aiIsoDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `PT${m ? `${m}M` : ""}${s || !m ? `${s}S` : ""}`;
};

/** What each kind of film is called in its description ("An AI-made brand film by Marketlube…") */
const KIND: Record<AiVideoCategory, string> = {
  festive: "festive film",
  "product-film": "product film",
  "brand-film": "brand film",
  "scroll-stopper": "scroll-stopper",
  "real-estate": "real-estate walkthrough",
  explainer: "explainer",
  "reel-edit": "reel edit",
  motion: "motion video",
};

/**
 * VideoObject for each real film that plays in full on /ai-videos, with what
 * Google's video markup asks for: name, description, thumbnailUrl,
 * uploadDate with a time zone, contentUrl and duration. contentUrl is the
 * whole film the viewer plays (`film`, self-hosted, with its sound), its
 * duration and size the file's own (measured 4 Oct 2026); uploadDate is
 * the film's real date (ai-videos.ts `date`). No embedUrl: the ?film= link
 * opens the page itself, and Google's embedUrl must be a player, never the
 * page a video sits on. Each description says the film is AI-made, as the
 * viewer's label does. A muted preview or a film without its whole copy
 * gets none (PRACTICES §3).
 */
export function aiVideoObjects(list: AiVideo[] = aiVideos, path: string = AI_PATH): VideoObjectNode[] {
  if (!AI_FULL_FILMS_ON_PAGE) return [];
  return list.filter(isLiveAiVideo).flatMap((v) => {
    const poster = posterFor(v);
    if (!poster || !v.film || !v.length || !v.date) return [];
    return [
      {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "@id": `${SITE_URL}${path}#film-${v.id}`,
        name: v.title,
        // an edit of the client's own shoot says so, motion graphics say they were animated; every other film here is AI-made
        description: v.edit
          ? `${v.brief} A ${KIND[v.category]} by Marketlube${v.client ? ` for ${v.client}` : ""}, cut from the client's own shoot.`
          : v.motion
            ? `${v.brief} A ${KIND[v.category]} animated by Marketlube${v.client ? ` for ${v.client}` : ""}.`
            : `${v.brief} An AI-made ${KIND[v.category]} by Marketlube${v.client ? ` for ${v.client}` : ""}.`,
        thumbnailUrl: absAi(poster.src),
        contentUrl: absAi(v.film),
        uploadDate: isoDate(v.date),
        duration: aiIsoDuration(v.length),
        ...FILM_SIZE[v.format],
        creator: { "@id": ORG_ID },
      },
    ];
  });
}

/* ———————————————— /services/[slug] ———————————————— */

/** The Xale product films that play in full on the SaaS explainer videos page (VideoObject on that page only) */
export function serviceVideoObjects(slug: string): VideoObjectNode[] {
  if (slug !== "saas-explainer-videos") return [];
  const path = `/services/${slug}`;
  return saasVideos.map((v) =>
    hostedVideoJsonLd({
      path,
      id: v.id,
      name: v.title,
      description: v.description,
      thumbnailUrl: v.thumb,
      contentUrl: v.full.src,
      uploadDate: v.full.uploadDate,
      seconds: v.full.seconds,
      width: v.full.width,
      height: v.full.height,
    }),
  );
}

/* ———————————————— /case-studies/[slug] ———————————————— */

/** seconds → ISO 8601 duration (22 → "PT22S", 75 → "PT1M15S") */
const caseIsoDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const r = Math.round(sec % 60);
  return `PT${m ? `${m}M` : ""}${r || !m ? `${r}S` : ""}`;
};

/**
 * VideoObject for each whole film that plays on a case study (chapter
 * `films` with `full`: Bosq). Muted previews and ad cuts never get one
 * (PRACTICES §3): only a film a visitor can watch in full, with its real
 * length and first public upload date. The page's Article lists them as
 * its `video`.
 */
export function caseStudyVideoObjects(cs: CaseStudy, path: string): VideoObjectNode[] {
  return cs.chapters
    .flatMap((c) => c.films?.items ?? [])
    .flatMap((r, n) =>
      r.full
        ? [
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "@id": `${SITE_URL}${path}#film-${n + 1}`,
              name: `${cs.name}: ${r.title}`,
              description: r.caption,
              thumbnailUrl: `${SITE_URL}${r.poster}`,
              contentUrl: r.full.src,
              uploadDate: isoDate(r.full.uploadDate),
              duration: caseIsoDuration(r.full.seconds),
              width: r.full.width,
              height: r.full.height,
              creator: { "@id": ORG_ID },
              ...(cs.entity ? { about: { "@id": `${SITE_URL}${path}#client` } } : {}),
              inLanguage: "en-IN",
            },
          ]
        : [],
    );
}

/* ———————————————— every page with films ———————————————— */

export interface VideoPage {
  /** route path */
  path: string;
  /** the page's VideoObjects, in the order its JSON-LD states them */
  videos: VideoObjectNode[];
}

/** Every page whose JSON-LD carries VideoObjects, indexable or not */
export function videoPages(): VideoPage[] {
  return [
    { path: AI_PATH, videos: aiVideoObjects() },
    { path: VIDEO_EDITS_PATH, videos: aiVideoObjects(videoEdits, VIDEO_EDITS_PATH) },
    ...services.map((s) => ({ path: `/services/${s.slug}`, videos: serviceVideoObjects(s.slug) })),
    ...caseStudies.map((cs) => {
      const path = `/case-studies/${cs.slug}`;
      return { path, videos: caseStudyVideoObjects(cs, path) };
    }),
    // each proposal's tour, the same node its page states (undefined without a readable date: no entry)
    ...proposals.map((p) => {
      const tour = proposalVideoObject(p);
      return { path: proposalPath(p.slug), videos: tour ? [tour] : [] };
    }),
  ].filter((p) => p.videos.length > 0);
}

/** The video sitemap's pages: only those in the indexable-URL registry (a gated page is in no sitemap) */
export function videoSitemapPages(): VideoPage[] {
  return videoPages().filter((p) => isIndexablePath(p.path));
}
