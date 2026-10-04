/**
 * Home — the video block: the showreel, the reels strip, then the "Made
 * with AI" teaser.
 * md and up: three sections one after the other, exactly as before (the
 * showreel's desktop scene still holds for a viewport, then the reels).
 * Phones: one block with Segmented tabs "Showreel · Reels · AI films"
 * (mobile plan §5.3; the home length step recorded in PENDING: every film
 * kept, about one screen less). The tabs follow the desktop order, so the
 * DOM and the reading order are the same at every width; Reels opens
 * first because the swipeable vertical reels are the phone's native
 * format and their links include the showreel's "Video production". All
 * panels are server-rendered and the inactive ones stay in the HTML
 * (hidden="until-found", so find-in-page still reaches them); nothing is
 * fetched on tap. A folded panel has no layout, so its player sees it as
 * off screen and never plays: the page keeps to one playing video.
 * Until a real AI film is live the tabs are Showreel · Reels.
 * Every film in the block opens whole, with its sound, in the film viewer:
 * the showreel's three (built here, on the server, from SHOWREEL), each
 * reel, each AI film.
 */
import { Segmented } from "@/components/ui/Segmented";
import { ShowreelScene } from "@/components/home/ShowreelScene";
import { SHOWREEL } from "@/components/home/showreel-films";
import { mediaFilm } from "@/components/film/film-items";
import { ReelsStrip } from "@/components/home/ReelsStrip";
import { AiVideosTeaser } from "@/components/home/AiVideosTeaser";
import { aiVideosLive } from "@/content/ai-videos";

/** Phones open on the reels (index in the tabs below) */
const FIRST_TAB = 1;

export function VideoPair() {
  return (
    <Segmented
      label="Films and reels"
      tabs={[
        { id: "showreel", label: "Showreel" },
        { id: "reels", label: "Reels" },
        ...(aiVideosLive ? [{ id: "ai-films", label: "AI films" }] : []),
      ]}
      from="md"
      defaultIndex={FIRST_TAB}
      className="max-md:bg-bg-2 max-md:pt-[var(--space-section-tight)]"
      tablistClassName="ml-[var(--pad-l)] mr-[var(--pad-r)]"
    >
      <ShowreelScene tabbed films={SHOWREEL.map((f) => mediaFilm(f.id) ?? null)} />
      <ReelsStrip tabbed />
      {aiVideosLive && <AiVideosTeaser tabbed />}
    </Segmented>
  );
}
