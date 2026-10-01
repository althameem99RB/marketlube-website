/**
 * Industries + a client quote — one editorial grid in the language of the
 * hero's work wall: flat signal-colour blocks (industry name set big in
 * ink) mixed with pictures (real Marketlube work where the vertical has
 * it, natural placeholder photos where it doesn't — see industry-look.ts).
 *
 * xl: a 5 × 4 grid — the heading sits in the grid (top-left, 2 × 2), the
 *     twelve tiles fill the middle, the quote closes it (bottom-right,
 *     2 × 2), so the whole section stays about one viewport tall. With no
 *     quote (the live site until consented quotes exist — BRIEF A1) a flat
 *     lime block to the case studies takes that slot, so the grid has no hole.
 * md–xl: heading, a 3 / 4-column grid, then the quote (nothing without one:
 *     the grid is already full).
 * < md: heading, a swipe rail (scroll-snap), then the quote.
 * Server Component — only Reveal and TestimonialFade hydrate.
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { TestimonialFade, type SlimTestimonial } from "@/components/home/TestimonialFade";
import { industries } from "@/content/industries";
import { testimonialNote, testimonials } from "@/content/testimonials";
import type { Industry, IndustrySlug } from "@/content/types";

/**
 * Reading order = xl grid order, chosen so colour blocks never touch each
 * other (nor the lime block that stands in for the quote, bottom-right):
 * row 1 re·hc·ed, row 2 jw·ht·rc, row 3 rt·ft·au, row 4 bw·fm·ci.
 */
const ORDER: IndustrySlug[] = [
  "real-estate",
  "healthcare",
  "education",
  "jewellery",
  "hotels-tourism",
  "restaurants-cafes",
  "retail-ecommerce",
  "fashion-textiles",
  "automotive",
  "beauty-wellness",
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

export function IndustriesProof() {
  const quotes: SlimTestimonial[] = testimonials.map(({ quote, role, company }) => ({ quote, role, company }));
  if (!industries.length) return null;
  const list = ordered(industries);

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="bg-bg-2"
      style={{ "--row": "clamp(11rem, 14.4vw, 15.5rem)" } as CSSProperties}
    >
      <div className="container-x section-y xl:py-[clamp(4rem,6vw,6rem)]">
        <Reveal
          y={16}
          className="grid gap-y-7 md:gap-y-10 xl:grid-cols-5 xl:grid-rows-[repeat(4,var(--row))] xl:gap-x-3 xl:gap-y-3"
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
            <Link
              href="/industries"
              className="group mt-5 inline-flex min-h-11 w-fit items-center gap-2 text-[0.9375rem] font-medium text-fg xl:mt-auto"
            >
              <span className="border-b border-white/25 pb-0.5 transition-colors duration-150 group-hover:border-white">
                All {industries.length} industries
              </span>
              <ArrowRight
                aria-hidden
                strokeWidth={2}
                className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
              />
            </Link>
          </header>

          <ul
            aria-label="Industries we work in"
            className="-mx-[var(--gutter)] flex snap-x snap-mandatory scroll-px-[var(--gutter)] gap-2.5 overflow-x-auto overscroll-x-contain px-[var(--gutter)] [scrollbar-width:none] md:mx-0 md:grid md:snap-none md:grid-cols-3 md:gap-3 md:overflow-visible md:px-0 lg:grid-cols-4 xl:contents [&::-webkit-scrollbar]:hidden"
          >
            {list.map((industry) => (
              <li
                key={industry.slug}
                className="aspect-[5/4] w-[74vw] max-w-[20rem] shrink-0 snap-start sm:aspect-[4/5] md:w-auto md:max-w-none lg:aspect-square xl:aspect-auto"
              >
                {/* count={0}: no "N projects" badge (a v3 tell); the tile is the name, the line and the picture */}
                <IndustryCard industry={industry} count={0} />
              </li>
            ))}
          </ul>

          {quotes.length > 0 ? (
            <div className="xl:col-span-2 xl:col-start-4 xl:row-span-2 xl:row-start-3 xl:pl-8 xl:pt-3">
              <TestimonialFade items={quotes} note={testimonialNote} />
            </div>
          ) : (
            // xl only: fills the quote's 2 × 2 slot (below xl the tile grid is already full)
            <Link
              href="/case-studies"
              className="group @container hidden flex-col justify-between rounded-media bg-[#c6f432] p-6 text-[#0b0d12] transition-colors duration-150 [outline-offset:4px] hover:bg-[#d6ff5c] xl:col-span-2 xl:col-start-4 xl:row-span-2 xl:row-start-3 xl:flex 2xl:p-8"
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
