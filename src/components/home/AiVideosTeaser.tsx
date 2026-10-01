/**
 * Home — AI videos teaser: a slim section (≈ 0.6 viewport on desktop,
 * < 0.8 on phones) pointing to /ai-videos. At xl the intro is a narrow
 * column beside one justified row of tiles (as many as fill ≈ one row
 * while no caption column drops under 150 px, see TILE_MIN); below xl the
 * intro sits on top; phones get a swipeable rail of up to six.
 * Real films newest first (a daily rotating fresh head, two per client at
 * most); sample slots stay labelled as samples. Renders nothing when
 * src/content/ai-videos.ts is empty.
 */
import Link from "@/components/ui/IntentLink";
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
  const picked = slides({ crafts: ["aifilm"] }, { salt: "home:ai", head: 3, max: RAIL_MAX + 1, perClient: 2 })
    .map((x) => byId.get(x.id))
    .filter((v): v is AiVideo => v !== undefined && credited(v))
    .slice(0, RAIL_MAX);
  return picked.length ? picked : sortAiVideos(aiVideos);
}

/**
 * Credited films only under "Made with AI. Directed by us.": the one film with
 * no client (the lounge chair) may be a 3D render, not an AI film (PENDING
 * #18, docs/research/bosq.md open question 2), so the home doesn't call it AI
 * until the founder says what it is. The live build drops it everywhere
 * (`hold` in src/content/ai-videos.ts); the review copy's /ai-videos keeps
 * it, uncredited.
 */
const credited = (v: AiVideo) => Boolean(v.client);

/** Desktop row: tiles until their aspect ratios add up to ≈ one row */
const ROW_RATIO = 3.2;
const ROW_MAX = 4;
const RAIL_MAX = 6;

/**
 * No caption column under TILE_MIN px. The md+ row is justified, so its
 * narrowest tile is (rail − gaps) × that tile's ratio ÷ the row's ratio sum:
 * 16:9 + 3:4 + 9:16 + 16:9 left the 9:16 at 77–118 px from 768 to 1920 and
 * cut "For Ynad Mount Resort" and "Watch the full film" (1 Oct audit). A row
 * is kept only while every tile stays ≥ TILE_MIN on a rail of RAIL_WIDE (the
 * rail is 957 px at 1024, 912 px at 1440); on a narrower rail (714 px at 768,
 * 832 px at 1280 where the intro moves beside it) the tiles past a shorter
 * row that fits RAIL_NARROW hide (container query on the rail, NARROW_HIDE).
 */
const TILE_MIN = 150;
const TILE_GAP = 16; // .rail gap from md
const RAIL_NARROW = 712;
const RAIL_WIDE = 864; // = the 54rem in NARROW_HIDE
const railNeeds = (films: AiVideo[]) => {
  const r = films.map((v) => AI_VIDEO_RATIO[v.format]);
  return TILE_GAP * (r.length - 1) + (r.reduce((a, b) => a + b, 0) * TILE_MIN) / Math.min(...r);
};
/** md+: while the rail is under 54rem, only the first `narrow` tiles show (full class strings for Tailwind) */
const NARROW_HIDE: Record<number, string> = {
  1: "md:@max-[54rem]:[&>:nth-child(n+2)]:hidden",
  2: "md:@max-[54rem]:[&>:nth-child(n+3)]:hidden",
  3: "md:@max-[54rem]:[&>:nth-child(n+4)]:hidden",
};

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
  while (
    row < list.length &&
    row < ROW_MAX &&
    sum < ROW_RATIO &&
    (row === 0 || railNeeds(list.slice(0, row + 1)) <= RAIL_WIDE)
  )
    sum += AI_VIDEO_RATIO[list[row++].format];
  let narrow = row;
  while (narrow > 1 && railNeeds(list.slice(0, narrow)) > RAIL_NARROW) narrow--;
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
              Brand films, product films and festive campaigns, made with AI and directed by our team in Calicut.
            </p>
          </div>
          <Link href="/ai-videos" className={s.teaserLink}>
            {aiVideosLive ? "See all AI videos" : "See what we make"}
            <ArrowRight aria-hidden strokeWidth={1.75} />
          </Link>
        </div>

        <AiVideoPlayer className={narrow < row ? `${s.rail} md:@container ${NARROW_HIDE[narrow]}` : s.rail}>
          {items.map((v, i) => (
            <AiVideoTile key={v.id} v={v} layout="rail" brief={false} extra={i >= row} index={i} />
          ))}
        </AiVideoPlayer>
      </div>
    </section>
  );
}
