/**
 * Home — AI videos teaser: a slim section (≈ 0.6 viewport on desktop,
 * < 0.8 on phones) pointing to /ai-videos. At xl the intro is a narrow
 * column beside one justified row of tiles (as many as fill ≈ one row);
 * below xl the intro sits on top; phones get a swipeable rail of up to six.
 * Real films newest first (a daily rotating fresh head, two per client at
 * most); sample slots stay labelled as samples. Renders nothing when
 * src/content/ai-videos.ts is empty.
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AiVideoPlayer } from "@/components/ai-videos/AiVideoPlayer";
import { AiVideoTile } from "@/components/ai-videos/AiVideoTile";
import { AI_VIDEO_RATIO, aiVideos, aiVideosLive, sortAiVideos, type AiVideo } from "@/content/ai-videos";
import { slides } from "@/lib/work-slides";
import s from "@/components/ai-videos/ai-videos.module.css";

/**
 * The films on show: the real ones newest first, at most two per client, a
 * fresh head rotating daily (src/lib/work-slides.ts), so a new film leads
 * with no change here. Sample slots only while no real film is live.
 */
function teaserFilms(): AiVideo[] {
  const byId = new Map(aiVideos.map((v) => [`f:${v.id}`, v]));
  const picked = slides({ crafts: ["aifilm"] }, { salt: "home:ai", head: 3, max: RAIL_MAX, perClient: 2 })
    .map((x) => byId.get(x.id))
    .filter((v): v is AiVideo => Boolean(v));
  return picked.length ? picked : sortAiVideos(aiVideos);
}

/** Desktop row: tiles until their aspect ratios add up to ≈ one row */
const ROW_RATIO = 3.2;
const ROW_MAX = 4;
const RAIL_MAX = 6;

/**
 * `tabbed`: the teaser is the second panel of the phone tabs (<VideoPair>):
 * below md it starts close to the tab bar and ends on the reels strip's
 * bottom gap, so both panels share one rhythm. md+ is unchanged.
 */
export function AiVideosTeaser({ tabbed = false }: { tabbed?: boolean }) {
  const list = teaserFilms();
  if (!list.length) return null;

  let sum = 0;
  let row = 0;
  while (row < list.length && row < ROW_MAX && sum < ROW_RATIO) sum += AI_VIDEO_RATIO[list[row++].format];
  const items = list.slice(0, Math.max(row, Math.min(list.length, RAIL_MAX)));

  return (
    <section
      aria-labelledby="ai-videos-title"
      className={`container-wide ${tabbed ? "max-md:pb-[var(--space-section)] max-md:pt-7 md:section-y-tight" : "section-y-tight"}`}
    >
      <div className={s.teaser}>
        <div className={s.teaserIntro}>
          <div>
            <h2 id="ai-videos-title" className="max-w-[16ch] text-balance text-h2 text-fg xl:text-[2.5rem]">
              Made with AI. <span className="text-fg-3">Directed by us.</span>
            </h2>
            <p className="mt-4 max-w-[38ch] text-pretty text-[1rem] leading-relaxed text-fg-2">
              Launch films, property walkthroughs and festive campaigns, made with AI and directed by our team in
              Calicut.
            </p>
          </div>
          <Link href="/ai-videos" className={s.teaserLink}>
            {aiVideosLive ? "See all AI videos" : "See what we make"}
            <ArrowRight aria-hidden strokeWidth={1.75} />
          </Link>
        </div>

        <AiVideoPlayer className={s.rail}>
          {items.map((v, i) => (
            <AiVideoTile key={v.id} v={v} layout="rail" brief={false} extra={i >= row} index={i} />
          ))}
        </AiVideoPlayer>
      </div>
    </section>
  );
}
