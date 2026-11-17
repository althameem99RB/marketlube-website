/**
 * Two quiet links after a hero's buttons (founder, 18 Nov 2026: "i cant find all videos route, from ai
 * video page or so, can you add all videos route, alongside, whatsapp start a project all works"): the
 * whole portfolio (/work) on every service page and the services hub, and on the video pages every
 * video we have made (/videos: the AI films and the client edits on one page). Text links, not more
 * pills, so the phone's first screen keeps its room for the work beneath. They stay together on one
 * line when the row wraps.
 */
import { Button } from "@/components/ui/Button";

export function HeroMoreLinks({ videos = false }: { videos?: boolean }) {
  return (
    <span className="flex items-center gap-6 sm:ml-2">
      <Button href="/work" variant="link" size="lg" arrow>
        All works
      </Button>
      {videos && (
        <Button href="/videos" variant="link" size="lg" arrow>
          All videos
        </Button>
      )}
    </span>
  );
}
