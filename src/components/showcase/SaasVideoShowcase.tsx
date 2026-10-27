/**
 * #videos on /services/saas-explainer-videos: the 13 short motion videos
 * we made for Xale CRM (content/showcase/saas-videos.ts), proof before the
 * price (mobile plan rule 2). One flat green mat (Xale's own mint, ink
 * type), each film a ReelTile from the case-study reels: its poster, a
 * muted preview that plays in view, and a full-tile link that opens the
 * whole film, with sound and captions, in the site-wide film viewer. Every
 * film joins the service page's one viewer set (SERVICE_FILMS), so the hero
 * wall's films and these walk together and none shows twice.
 *
 * Phones and tablets (< 1024 px): a snap rail, one film and a peek (two and
 * a peek from 768 px), with progress and a counter. Phones load no preview
 * at all (the tile's only preview source is for 768 px and up): the poster
 * stays, and a press opens the film, so a full scroll costs no video bytes
 * (MOBILE-DESIGN-PLAN budget). From 1024 px: a 5 × 2 grid of the 4:5 films,
 * then the three 4:3 films (colleges, academies, schools) as one row, at most two
 * previews playing at once, in view only; nothing plays on its own under
 * reduced motion or Save-Data (ReelPlayer).
 *
 * The films carry VideoObject markup on this page only (the service page
 * builds it from the same list); the Xale case study plays some of them as
 * reels, with none.
 */
import type { CSSProperties } from "react";
import { ReelTile } from "@/components/case-studies/CaseReels";
import { ReelPlayer } from "@/components/case-studies/ReelPlayer";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { SAAS_VIDEO_CLIENT, isWideFilm, saasVideos } from "@/content/showcase/saas-videos";
import { SERVICE_FILMS } from "@/app/services/_components/pic";
import { TONES } from "@/app/services/_components/looks";
import { cn } from "@/lib/cn";

const MAT = TONES.green;
const SIZES = "(min-width: 1280px) 220px, (min-width: 1024px) 18vw, (min-width: 768px) 38vw, 76vw";
/** A 4:3 film: a third of the row from 1024 px */
const WIDE_SIZES = "(min-width: 1280px) 380px, (min-width: 1024px) 30vw, (min-width: 768px) 38vw, 76vw";
const LIST_ID = "saas-videos-list";
const LABEL = "The 13 videos we made for Xale CRM";

export function SaasVideoShowcase({ id = "videos", priceLine }: { id?: string; priceLine?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="container-x section-y">
      <div className="grid gap-4 md:gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
        <h2 id={`${id}-title`} className="max-w-[18ch] text-balance text-display-l text-fg lg:col-span-6">
          What do our SaaS explainer videos look like?
        </h2>
        <div className="lg:col-span-6">
          <p className="max-w-[56ch] text-pretty text-lead text-fg-2">
            Thirteen we made for Xale CRM, the AI-powered CRM for study abroad teams, colleges and academies, built by
            the team behind Marketlube: 10,000+ new leads captured every month and 150+ user seats in its largest single workspace
            (Xale&apos;s platform figures, September 2026). Tap any video to watch it in full, with sound.
          </p>
          {priceLine ? <p className="mt-3 text-[0.9375rem] font-medium text-fg">{priceLine}</p> : null}
        </div>
      </div>

      <ReelPlayer className="relative mt-8 md:mt-12">
        <div
          className="rounded-[12px] p-[clamp(0.75rem,2.6vw,2.25rem)] max-lg:-ml-[var(--pad-l)] max-lg:-mr-[var(--pad-r)] max-lg:rounded-none max-lg:px-0 max-lg:py-5"
          style={{ background: MAT.c, color: MAT.ink, "--film-mat": MAT.c } as CSSProperties}
        >
          <div
            id={LIST_ID}
            data-rail-track=""
            aria-label={LABEL}
            className={cn(
              "no-scrollbar relative max-lg:flex max-lg:gap-3 max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto max-lg:overflow-y-hidden max-lg:overscroll-x-contain max-lg:px-[var(--pad-l)] max-lg:scroll-pl-[var(--pad-l)]",
              "lg:mx-auto lg:grid lg:max-w-[76rem] lg:grid-cols-15 lg:gap-x-[clamp(0.75rem,1.4vw,1.5rem)] lg:gap-y-10",
            )}
          >
            {saasVideos.map((v, n) => (
              <ReelTile
                key={v.id}
                r={v}
                who={SAAS_VIDEO_CLIENT}
                heading="h3"
                onMat
                set={SERVICE_FILMS}
                phonePreview={false}
                fullLink={false}
                sizes={isWideFilm(v) ? WIDE_SIZES : SIZES}
                className={cn(
                  "max-lg:w-[76%] max-lg:shrink-0 max-lg:snap-start md:max-lg:w-[38%]",
                  isWideFilm(v) ? "lg:col-span-5" : "lg:col-span-3",
                )}
                style={{ "--i": n } as CSSProperties}
              />
            ))}
          </div>
        </div>
        <SwipeRailControls
          count={saasVideos.length}
          listId={LIST_ID}
          label={LABEL}
          progress
          counter
          arrows={false}
          estimate={0.8}
          className="lg:hidden"
        />
      </ReelPlayer>

      <p className="mt-4 max-w-[70ch] text-pretty text-[0.8125rem] leading-snug text-fg-3">
        Made by Marketlube for Xale CRM. Names and numbers on screen are demo data, and figures inside the videos are
        Xale&apos;s own.
      </p>
    </section>
  );
}
