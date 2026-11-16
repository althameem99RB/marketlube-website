/**
 * The video pages as one portfolio (founder, 14 Nov 2026: "we dont have view
 * all button ... to view all video as in like a portfolio link"): /videos
 * (every film and reel on one page, the link to share), /ai-videos and
 * /video-edits.
 *
 * <VideoPagesNav>: one row of pills under each page's intro, each with its
 * count (from sm up), the page you are on filled and marked aria-current.
 * "Motion videos" (founder, 16 Nov 2026: "sortable under motion videos") has
 * no page of its own: its pill opens /videos at the motion gallery.
 * <ViewAllVideos>: the band after a showcase's films (inside its gallery
 * section, AiVideoGallery `footer`): a solid "View all N videos" pill to
 * /videos and a plain link to the other showcase.
 * Every count is read from the content (live films only), never typed.
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { aiVideos, isLiveAiVideo } from "@/content/ai-videos";
import { motionVideos } from "@/content/motion-videos";
import { videoEdits } from "@/content/video-edits";
import { cn } from "@/lib/cn";

export const VIDEOS_PATH = "/videos";

/** The motion gallery's heading on /videos (its pill's anchor) */
export const MOTION_ID = "videos-motion";

/** Live films on each showcase, and on /videos (all of them) */
export function videoCounts() {
  const ai = aiVideos.filter(isLiveAiVideo).length;
  const edits = videoEdits.filter(isLiveAiVideo).length;
  const motion = motionVideos.filter(isLiveAiVideo).length;
  return { all: ai + edits + motion, ai, edits, motion };
}

type VideoPage = "all" | "ai" | "edits" | "motion";

const PAGES: { key: VideoPage; href: string; label: string }[] = [
  { key: "all", href: VIDEOS_PATH, label: "All videos" },
  { key: "ai", href: "/ai-videos", label: "AI films" },
  { key: "edits", href: "/video-edits", label: "Video edits" },
  { key: "motion", href: `${VIDEOS_PATH}#${MOTION_ID}`, label: "Motion videos" },
];

const pill =
  "inline-flex h-11 items-center gap-2 rounded-pill px-4 text-[0.875rem] font-medium transition-[background-color,color,border-color] duration-hover ease-hover sm:px-5 sm:text-[0.9375rem]";

export function VideoPagesNav({ current, className }: { current: VideoPage; className?: string }) {
  const n = videoCounts();
  return (
    <nav aria-label="Our videos" className={className}>
      <ul className="flex flex-wrap gap-2">
        {PAGES.map((p) => {
          const on = p.key === current;
          return (
            <li key={p.key}>
              <Link
                href={p.href}
                aria-current={on ? "page" : undefined}
                className={cn(pill, on ? "bg-fg text-bg" : "border border-line-3 text-fg hover:border-fg")}
              >
                {p.label}
                <span className="tnum hidden text-[0.8125rem] opacity-60 sm:inline">{n[p.key]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

const link =
  "group/vl -my-2 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg md:min-h-0";

export function ViewAllVideos({ from }: { from: "ai" | "edits" }) {
  const n = videoCounts();
  const other =
    from === "ai"
      ? { href: "/video-edits", label: `The ${n.edits} reels we edited` }
      : { href: "/ai-videos", label: `The ${n.ai} films we made with AI` };
  return (
    <div className="flex flex-col gap-5 border-t border-line pt-6 md:flex-row md:items-center md:justify-between lg:pt-8">
      <p className="max-w-[46ch] text-balance text-h4 text-fg">Every film and reel we&apos;ve made, on one page.</p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <Button href={VIDEOS_PATH} variant="lime" size="lg" arrow>
          View all <span className="tnum">{n.all}</span> videos
        </Button>
        <Link href={other.href} className={link}>
          <span className="underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover group-hover/vl:decoration-fg">
            {other.label}
          </span>
          <ArrowRight
            aria-hidden
            className="size-3.5 transition-transform duration-hover-move ease-hover group-hover/vl:translate-x-1"
          />
        </Link>
      </div>
    </div>
  );
}
