/**
 * Home — the video pair: the reels strip, then the "Made with AI" teaser.
 * md and up: two sections one after the other, exactly as before.
 * Phones: one block with Segmented tabs "Reels · AI films" (mobile plan
 * §5.3; the QA gate's page-length fix). Both panels are server-rendered
 * and the inactive one stays in the HTML (hidden="until-found", so
 * find-in-page still reaches it); nothing is fetched on tap. A folded
 * panel has no layout, so its player sees it as off screen and never
 * plays: the page keeps to one playing video.
 * Until a real AI film is live the reels strip stands alone (no tabs).
 */
import { Segmented } from "@/components/ui/Segmented";
import { ReelsStrip } from "@/components/home/ReelsStrip";
import { AiVideosTeaser } from "@/components/home/AiVideosTeaser";
import { aiVideosLive } from "@/content/ai-videos";

export function VideoPair() {
  if (!aiVideosLive) return <ReelsStrip />;
  return (
    <Segmented
      label="Short-form video"
      tabs={[
        { id: "reels", label: "Reels" },
        { id: "ai-films", label: "AI films" },
      ]}
      from="md"
      className="max-md:bg-bg-2 max-md:pt-[var(--space-section-tight)]"
      tablistClassName="ml-[var(--pad-l)] mr-[var(--pad-r)]"
    >
      <ReelsStrip tabbed />
      <AiVideosTeaser tabbed />
    </Segmented>
  );
}
