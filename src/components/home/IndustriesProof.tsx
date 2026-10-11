/**
 * Industries + a client quote — one editorial grid in the language of the
 * hero's work wall: flat signal-colour blocks (industry name set big in
 * ink) mixed with pictures of real Marketlube work.
 *
 * The picture tiles relay their industry's real work, newest first (the
 * founder, 30 Sep 2026: "automatically slider type", "newer and lot more
 * contents"; docs/progress/work-slider-spec.md 2.5 and 3.3): each tile is fed
 * from src/lib/work-slides.ts (its industry's pieces, the fresh head rotating
 * daily, every client before any repeats, as the mega menu's industry
 * sliders), so a new real project, brand study or case study joins its
 * industry's tile with no change here. One RelayIsland group for the section:
 * one tile changes at a time (3.4 s apart), only tiles in view, held on
 * hover and focus, still under reduced motion, a Pause in the header. A
 * picture tile whose industry has no real work yet keeps its look
 * (industry-look.ts: the only place a placeholder photo may show, never
 * captioned as ours); the colour blocks stay colour blocks.
 *
 * Only industries whose page passes its proof gate get a tile (SpiderWorks
 * plan 24b-2, D53k, D73; SEO-PRACTICES §5.2): eight since push 24b, and the
 * "All N industries" link counts them. A held industry returns by itself the
 * day it passes, at the end of the order, so the grid needs re-laying then
 * (push 26 does it for logistics, K28).
 *
 * xl: a 4 × 4 grid — the heading sits in the grid (top-left, 2 × 2), the
 *     eight tiles fill the middle, the quote closes it (bottom-right,
 *     2 × 2), so the whole section stays about one viewport tall. With no
 *     quote (the live site until consented quotes exist — BRIEF A1) a flat
 *     lime block to the case studies takes that slot, so the grid has no hole.
 * md–xl: heading, a 4-column grid (two full rows), then the quote (nothing
 *     without one: the grid is already full).
 * < md: heading, a swipe rail (scroll-snap), then the quote; the relay
 *     slides up there, so it never competes with the swipe.
 * Server Component — Reveal, TestimonialFade and the relay's tiny island
 * hydrate (the relay runtime loads only when the section is a screen away).
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { TestimonialFade, type SlimTestimonial } from "@/components/home/TestimonialFade";
import { RelayIsland } from "@/components/work-slider/RelayIsland";
import { RelayFrame, StaticControl } from "@/components/work-slider/static";
import type { LayerSlide } from "@/components/work-slider/relay";
import ws from "@/components/work-slider/work-slider.classes";
import { industryLook } from "@/app/industries/_components/industry-look";
import { industries } from "@/content/industries";
import { industryIndexable } from "@/lib/gates";
import { testimonialNote, testimonials } from "@/content/testimonials";
import { freshLead, navPick, slides, toClient, today } from "@/lib/work-slides";
import type { Industry, IndustrySlug } from "@/content/types";

/**
 * Reading order = xl grid order: row 1 re·ed and row 2 ht·rc beside the
 * heading, row 3 rt·au and row 4 fm·ci beside the quote (or its lime block).
 * Every tile is a picture since push 24b: the four colour blocks (healthcare,
 * jewellery, fashion and textiles, beauty and wellness) were exactly the four
 * industries held out of Google, which leave the grid (24b-2). Before, this
 * order kept the colour blocks from touching (re·hc·ed / jw·ht·rc / rt·ft·au /
 * bw·fm·ci on five columns). A returning industry sorts last until re-laid.
 */
const ORDER: IndustrySlug[] = [
  "real-estate",
  "education",
  "hotels-tourism",
  "restaurants-cafes",
  "retail-ecommerce",
  "automotive",
  "fmcg-food-brands",
  "construction-interiors",
];

function ordered(list: Industry[]): Industry[] {
  const rank = (s: IndustrySlug) => {
    const k = ORDER.indexOf(s);
    return k < 0 ? ORDER.length : k;
  };
  return [...list].sort((a, b) => rank(a.slug) - rank(b.slug));
}

/** Pieces a tile relays, at most */
const PER_TILE = 6;
/** As IndustryCard's tile (4 columns from md, the phones' 74vw rail card) */
const TILE_SIZES = "(min-width: 768px) 25vw, 80vw";
/**
 * Shapes a tile (4:5 on tablets to about 5:4) crops well: portrait films and
 * ads up to wide website shots; never a phone-page screenshot (a stripe of
 * small text) or a banner. Only when that leaves fewer than two pieces does a
 * tile take every shape its industry has.
 */
const fits = (r: number) => r >= 0.5 && r <= 1.9;

/**
 * Each picture tile's work, as plain relay props: its industry's real pieces
 * newest first with the fresh head rotating daily (salt `ind:<slug>`), at
 * most three per client, then every client before any repeats (navPick, the
 * rule of the mega menu's industry sliders) up to PER_TILE. Tiles never open
 * on the same client (freshLead). Decorative pictures: the tile's link names
 * the industry and the chip names the client, so no alt text in the props.
 */
function tileFeeds(list: Industry[]): Map<IndustrySlug, LayerSlide[]> {
  const day = today();
  const leads = new Set<string>();
  const out = new Map<IndustrySlug, LayerSlide[]>();
  for (const ind of list) {
    if (industryLook(ind.slug).tile !== "picture") continue;
    const opts = { salt: `ind:${ind.slug}`, head: 1, max: 99, perClient: 3 };
    let feed = slides({ industries: [ind.slug], ratio: fits }, opts, day);
    if (feed.length < 2) feed = slides({ industries: [ind.slug] }, opts, day);
    const pick = freshLead(navPick(feed, PER_TILE, day), leads, day);
    if (pick.length) out.set(ind.slug, pick.map((x) => toClient(x, { alt: false, href: false, ratio: false })));
  }
  return out;
}

export function IndustriesProof() {
  const quotes: SlimTestimonial[] = testimonials.map(({ quote, role, company }) => ({ quote, role, company }));
  // only industries whose page may be indexed (24b-2): a held-out page is never a tile
  const list = ordered(industries.filter((i) => industryIndexable(i.slug)));
  if (!list.length) return null;
  const feeds = tileFeeds(list);
  // the island's cells, in the order the tiles take their index (data-relay-i)
  const cells: LayerSlide[][] = [];
  const index = new Map<IndustrySlug, number>();
  for (const ind of list) {
    const pieces = feeds.get(ind.slug);
    if (pieces) index.set(ind.slug, cells.push(pieces) - 1);
  }
  const moving = cells.some((c) => c.length > 1);

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="bg-bg-2"
      style={{ "--row": "clamp(11rem, 14.4vw, 15.5rem)" } as CSSProperties}
      data-motion-group=""
    >
      {/* whenever a tile relays its work: the island also loads every tile's first picture (deferred
          until the section is a screen away), so it renders even when no tile has a second piece */}
      {cells.length > 0 && <RelayIsland cells={cells} />}
      <div className="container-x section-y xl:py-[clamp(4rem,6vw,6rem)]">
        <Reveal
          y={16}
          className="grid gap-y-7 md:gap-y-10 xl:grid-cols-4 xl:grid-rows-[repeat(4,var(--row))] xl:gap-x-3 xl:gap-y-3"
        >
          <header className="flex flex-col xl:col-span-2 xl:row-span-2 xl:pr-12">
            <p className="text-[0.8125rem] font-medium text-fg-3">Industries</p>
            <h2
              id="industries-title"
              className="mt-4 max-w-[15ch] text-[clamp(2.125rem,1.3rem+2.5vw,3.5rem)] font-semibold leading-[1] tracking-[-0.045em] text-fg"
            >
              Fluent in your industry. <span className="text-fg-3">And your buyers.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-[0.9375rem] leading-relaxed text-fg-2 md:text-[1rem]">
              A Calicut realtor selling to NRIs, a Trivandrum school filling admissions and a Dubai courier going digital
              each have their own seasons, rules and buying rhythm. We plan around them.
            </p>
            {/* the way on, and the Pause for the tiles' moving work beside it (WCAG 2.2.2) */}
            <div className="mt-5 flex items-center justify-between gap-6 xl:mt-auto">
              <Link
                href="/industries"
                className="group inline-flex min-h-11 w-fit items-center gap-2 text-[0.9375rem] font-medium text-fg"
              >
                <span className="border-b border-white/25 pb-0.5 transition-colors duration-150 group-hover:border-white">
                  All {list.length} industries
                </span>
                <ArrowRight
                  aria-hidden
                  strokeWidth={2}
                  className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
                />
              </Link>
              {moving && <StaticControl label="the work in the industry tiles" />}
            </div>
          </header>

          <ul
            aria-label="Industries we work in"
            className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2.5 overflow-x-auto overflow-y-hidden overscroll-x-contain px-[var(--gutter)] [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-4 md:gap-3 md:overflow-visible md:px-0 xl:contents [&::-webkit-scrollbar]:hidden"
          >
            {list.map((industry) => {
              const pieces = feeds.get(industry.slug);
              const i = index.get(industry.slug);
              return (
                <li
                  key={industry.slug}
                  className="aspect-[5/4] w-[74vw] max-w-[20rem] shrink-0 snap-start sm:aspect-[4/5] md:w-auto md:max-w-none lg:aspect-square xl:aspect-auto"
                >
                  {/* count={0}: no "N projects" badge (a v3 tell); the tile is the name, the line and the picture.
                      A picture tile with real work relays it (`art`: IndustryCard keeps the scrim made for any
                      picture and zooms whichever piece shows); the chips sit at the top, the name at the foot.
                      Below lg the pieces slide up: the phones' tiles are a sideways swipe rail. */}
                  <IndustryCard
                    industry={industry}
                    count={0}
                    art={
                      pieces && i != null ? (
                        <RelayFrame
                          i={i}
                          slides={pieces}
                          sizes={TILE_SIZES}
                          direction="left"
                          narrow="up"
                          decorative
                          defer
                          className={ws.chipTop}
                        />
                      ) : undefined
                    }
                  />
                </li>
              );
            })}
          </ul>

          {quotes.length > 0 ? (
            <div className="xl:col-span-2 xl:col-start-3 xl:row-span-2 xl:row-start-3 xl:pl-8 xl:pt-3">
              <TestimonialFade items={quotes} note={testimonialNote} />
            </div>
          ) : (
            // xl only: fills the quote's 2 × 2 slot (below xl the tile grid is already full)
            <Link
              href="/case-studies"
              className="group @container hidden flex-col justify-between rounded-media bg-[#c6f432] p-6 text-[#0b0d12] transition-colors duration-150 [outline-offset:4px] hover:bg-[#d6ff5c] xl:col-span-2 xl:col-start-3 xl:row-span-2 xl:row-start-3 xl:flex 2xl:p-8"
            >
              <span className="max-w-[30ch] text-[0.9375rem] font-medium leading-snug text-[#0b0d12]/80">
                Case studies: CRMs, websites and search, from Kerala to the UAE.
              </span>
              <span className="flex items-end justify-between gap-4">
                <span className="text-[13cqw] font-semibold leading-[0.88] tracking-[-0.055em]">
                  See the
                  <br />
                  work
                </span>
                <ArrowRight
                  aria-hidden
                  strokeWidth={2}
                  className="mb-1 size-8 shrink-0 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
                />
              </span>
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
