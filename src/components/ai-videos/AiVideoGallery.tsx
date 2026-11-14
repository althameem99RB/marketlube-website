/**
 * /ai-videos — the films: a hairline header (H2 + a note on how the
 * previews play, or an honest note while the grid holds only sample slots),
 * the category filter, then every entry as an aspect-true tile (playlist on
 * phones, justified rows from md up).
 *
 * Each film opens whole, with its sound, in the film viewer, the grid's
 * films one set (a film the filter hides drops out of it; the phone fold
 * does not hide any from the viewer).
 * Phones (< md) show the first PHONE_SHOWN films; a "Show all N films"
 * fold-out row (native <details>, zero JS) sits after them and the tiles
 * that follow it stay hidden until it opens. Every tile is still in the
 * server HTML and still a direct child of the grid, so the justified rows
 * from md up (where the row is display: none) don't change. The filter
 * opens the row when it narrows the list.
 *
 * A client campaign (`campaign` on its films, e.g. Tagus Global's five, or
 * Selvi's modern Deepavali film) shows first, as its own justified row with a
 * short heading: any mix of formats fills one row, so the grid below keeps its
 * curated rows; a row's height is capped, so a one-film campaign stays tile
 * sized. The filter and the phone fold work on the grid's films only.
 *
 * `footer` closes the section (the "View all videos" band on /ai-videos and
 * /video-edits, a link to the full showcase on /videos).
 */
import { Fragment, type ReactNode } from "react";
import { Disclosure } from "@/components/ui/Disclosure";
import { aiVideoCampaigns, aiVideoCategoriesIn, sortAiVideos, type AiVideo, type AiVideoCampaign } from "@/content/ai-videos";
import { AiVideoFilter } from "./AiVideoFilter";
import { AiVideoPlayer } from "./AiVideoPlayer";
import { AiVideoTile } from "./AiVideoTile";
import s from "./ai-videos.module.css";

const GRID_ID = "ai-video-grid";
/** films shown on phones before the fold-out row (only folds when ≥ 3 would
 *  hide). Four keeps the gallery inside the plan's 2-screen budget at 390
 *  (4 → 1.85 screens, 5 → 2.18, 8 → 3.21) and still shows all three formats. */
const PHONE_SHOWN = 4;

export function AiVideoGallery({
  videos,
  samplesOnly,
  heading,
  note,
  set = "ai-videos",
  gridId = GRID_ID,
  headingId = "ai-films",
  footer,
}: {
  videos: AiVideo[];
  samplesOnly: boolean;
  /** the H2 (default: the AI films' wording) */
  heading?: string;
  /** the note beside it (default: the AI films' wording) */
  note?: string;
  /** the film viewer's set for every tile */
  set?: string;
  /** the grid's id (the filter's target) */
  gridId?: string;
  /** the H2's id (unique per page: /videos holds two galleries) */
  headingId?: string;
  /** a band after the films (the "View all videos" row, VideoPages.tsx) */
  footer?: ReactNode;
}) {
  const all = sortAiVideos(videos);
  const campaigns = (Object.keys(aiVideoCampaigns) as AiVideoCampaign[])
    .map((key) => ({ key, films: all.filter((v) => v.campaign === key) }))
    .filter((c) => c.films.length > 0);
  const list = all.filter((v) => !v.campaign);
  const categories = aiVideoCategoriesIn(list);
  const foldAt = list.length >= PHONE_SHOWN + 3 ? PHONE_SHOWN : -1;

  return (
    <section aria-labelledby={headingId} className="container-wide section-y-tight">
      <div className="grid gap-3 border-t border-line pt-6 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-8">
        <h2 id={headingId} className="text-h2 text-fg lg:col-span-7">
          {heading ?? (samplesOnly ? "Films we make with AI" : "Films we've made with AI")}
        </h2>
        <p className="max-w-[46ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-3 lg:col-span-5">
          {note ??
            (samplesOnly
            ? "These are sample slots for now: each shows a kind of film we make. Our first AI films go up here soon, and only real, finished work will replace them."
            : "Every film here was made with AI and finished by our team. Previews play muted and short; open any film to watch it in full, with sound.")}
        </p>
      </div>

      {campaigns.map(({ key, films }) => (
        <div key={key} className="mt-8 lg:mt-10">
          <h3 className="text-h4 text-fg">{aiVideoCampaigns[key].title}</h3>
          <p className="mt-2 max-w-[62ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-3">{aiVideoCampaigns[key].lead}</p>
          <AiVideoPlayer id={`ai-campaign-${key}`} className={`${s.campaign} mt-5 lg:mt-6`}>
            {films.map((v, i) => (
              <AiVideoTile key={v.id} v={v} set={set} index={i} />
            ))}
          </AiVideoPlayer>
        </div>
      ))}

      {list.length === 0 ? (
        <p className="mt-8 text-lead text-fg-2">Our first AI films go up here soon.</p>
      ) : (
        <>
          {categories.length > 1 && (
            <div className="mt-5 lg:mt-6">
              <AiVideoFilter target={gridId} categories={categories} total={list.length} />
            </div>
          )}
          <AiVideoPlayer id={gridId} className={`${s.grid} mt-6 lg:mt-8`}>
            {list.map((v, i) => (
              <Fragment key={v.id}>
                {i === foldAt && (
                  <Disclosure
                    summary={
                      <>
                        Show all <span className="tnum">{list.length}</span> films
                      </>
                    }
                    summaryOpen="Show fewer films"
                    className={`${s.fold} border-y border-line`}
                    contentClassName="hidden"
                  >
                    {null}
                  </Disclosure>
                )}
                <AiVideoTile v={v} set={set} index={i} />
              </Fragment>
            ))}
          </AiVideoPlayer>
        </>
      )}

      {footer && <div className="mt-12 lg:mt-16">{footer}</div>}
    </section>
  );
}

