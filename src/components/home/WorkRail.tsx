/**
 * Selected work on the pinned horizontal rail: real projects with a /work
 * page and the brand studies (case studies have their own section), newest
 * first, the first three always fresh, the rest rotating daily
 * (src/lib/work-slides.ts cards(); `featured` is a small boost, not a
 * filter), so new work surfaces with no change here. The real image big, a
 * small radius, a plain caption underneath: title, one-line tagline,
 * category and place. The run ends on a flat lime "all work" tile. Cards are
 * server-rendered links; <RailScroller> only adds motion. Hover: image
 * zoom 1.03 + title underline (about 200 ms).
 *
 * A website we built comes alive on its card (founder, 30 Sep 2026: "make
 * these creatives move animated, like website scrolling"): a card whose
 * project has a site capture (the stores today: Furnixr, The Healthy Sugar
 * Company) scrolls that site's own page over its still once the page has
 * loaded (LiveLayer; the still stays the poster and the alt text). One
 * SiteScrollGroup relay for the rail: one site scrolls at a time, the card
 * most in view (the one the rail has brought to the middle); the card under
 * the pointer or keyboard focus scrolls its site at once, whoever's turn it
 * is, and rests at the end of the page until let go (founder, 2 Oct 2026:
 * "furnixr website when hovered is not scrolling on its own"); still under
 * reduced motion; its Pause sits beside the rail's arrows. No hover zoom on
 * a living card (it would rescale the page).
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import { RailScroller } from "@/components/home/RailScroller";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { LiveControl, LiveLayer } from "@/components/case-studies/LiveLayer";
import { MotionGroup } from "@/components/work-slider/MotionGroup";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";
import { projectsStat } from "@/content/stats";
import { captureFor, cards, siteProps, type ClientSite, type WorkCard } from "@/lib/work-slides";
import { unpackSrc } from "@/components/work-slider/pack";
import { cn } from "@/lib/cn";

/*
 * Card width. Desktop: the 4:3 image is as tall as the pinned viewport
 * allows (100svh minus header, caption, controls and padding ≈ 470px),
 * capped at 46vw. The end tile is 4:5 at the same height (0.6 × width).
 */
const CARD_W = "w-[calc(100vw-5.5rem)] sm:w-[58vw] lg:w-[min(46vw,calc((100svh-470px)*4/3))]";
const END_W = "w-[calc((100vw-5.5rem)*0.6)] sm:w-[34.8vw] lg:w-[calc(min(46vw,calc((100svh-470px)*4/3))*0.6)]";
const SIZES = "(min-width: 1024px) 46vw, (min-width: 640px) 58vw, 82vw";
/**
 * The living page's width: on a 16:10 desktop the card is held to the
 * viewport's height (573 px at 1440 x 900, about 40vw), so a Retina screen
 * takes the 1200 px capture rather than its 1920 px file
 */
const LIVE_SIZES = "(min-width: 1024px) 40vw, (min-width: 640px) 58vw, 82vw";

function RailCard({ card, live }: { card: WorkCard; live?: ClientSite }) {
  return (
    <li className={`rail-card ${CARD_W} shrink-0 snap-start`}>
      <Link href={card.href} className="group block [outline-offset:6px]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-surface-1">
          <div
            className={cn(
              "absolute inset-0",
              !live && "transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]",
            )}
          >
            <Image
              src={unpackSrc(card.image.src)}
              alt={card.image.alt ?? ""}
              fill
              sizes={SIZES}
              className="object-cover"
              style={card.image.focus ? { objectPosition: card.image.focus } : undefined}
            />
          </div>
          {/* the site's own page scrolling over its still, after load (decorative: the still keeps the alt) */}
          {live && <LiveLayer site={live} sizes={LIVE_SIZES} />}
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.55vw,1.625rem)] font-semibold tracking-[-0.025em] text-fg decoration-[1.5px] underline-offset-[5px] group-hover:underline group-focus-visible:underline">
            {card.title}
          </h3>
          <p className="text-[0.8125rem] text-fg-3">{card.meta}</p>
        </div>
        <p className="mt-1.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{card.line}</p>
      </Link>
    </li>
  );
}

function EndTile() {
  const projects = projectsStat;
  return (
    <li className={`rail-card ${END_W} shrink-0 snap-start`}>
      <Link
        href="/work"
        className="group @container flex aspect-[4/5] flex-col justify-between rounded-[8px] bg-[#c6f432] p-4 text-[#0b0d12] transition-colors duration-150 [outline-offset:6px] hover:bg-[#d6ff5c] sm:p-5 lg:p-6"
      >
        {/* "26 portfolio projects", the site-wide number and label (content/stats.ts; the legacy "59+ projects delivered" with SHOW_LEGACY_STATS) */}
        <span className="text-[0.875rem] font-medium leading-snug text-[#0b0d12]/80">
          {projects.value}
          {projects.suffix} {projects.label.toLowerCase()}
        </span>
        <span className="flex items-end justify-between gap-3">
          <span className="text-[30cqw] font-semibold leading-[0.84] tracking-[-0.06em]">
            all
            <br />
            work
          </span>
          <ArrowRight
            aria-hidden
            className="mb-1 size-7 shrink-0 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
            strokeWidth={2}
          />
        </span>
      </Link>
    </li>
  );
}

/** A card's living page: its project's site capture (captureFor applies the ZAJEL and hold gates) */
function liveFor(card: WorkCard): ClientSite | undefined {
  if (!card.href.startsWith("/work/")) return undefined;
  const cap = captureFor({ project: card.href.slice("/work/".length) });
  return cap ? siteProps(cap, "desktop") : undefined;
}

export function WorkRail() {
  const list = cards({ salt: "rail", max: 8, head: 3 });
  if (!list.length) return null;
  const live = new Map(list.map((c) => [c.id, liveFor(c)]));
  const anyLive = list.some((c) => live.get(c.id));

  const rail = (
    <RailScroller
      count={list.length + 1}
      header={
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <SplitHeading className="max-w-[14ch] text-display-l text-fg md:max-w-none">Proof, not promises.</SplitHeading>
          <p className="max-w-[34ch] text-[0.9375rem] leading-relaxed text-fg-3 md:pb-2 md:text-right">
            Real client work: brands, websites, CRMs and packaging from Kerala to the Gulf.
          </p>
        </div>
      }
      control={anyLive ? <LiveControl /> : undefined}
    >
      {list.map((c) => (
        <RailCard key={c.id} card={c} live={live.get(c.id)} />
      ))}
      <EndTile />
    </RailScroller>
  );
  // one group: the Pause holds every living card, and one site scrolls at a time
  return anyLive ? (
    <MotionGroup>
      <SiteScrollGroup mode="relay">{rail}</SiteScrollGroup>
    </MotionGroup>
  ) : (
    rail
  );
}
