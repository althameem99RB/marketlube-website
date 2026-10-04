/**
 * /case-studies/branding — the brand identity hub. H1 with the keyword, a
 * short honest intro, then each brand book as a big editorial tile (the
 * brand's own colour block + name, the cover page) in 7/5 → 5/7 rows.
 * Phones (< 768): the same list as a native swipe rail (one tile + the
 * next peeking, progress + counter; SwipeRail's recipe, hand-rolled for
 * the 12-column spans and the per-tile Reveal). CollectionPage JSON-LD lists the indexable studies (the Welt proposal is
 * noindex, so it's left out of the list but still shown and linked).
 */
import Link from "@/components/ui/IntentLink";
import { BrandTile } from "@/components/brand-studies/BrandTile";
import { Reveal } from "@/components/brand-studies/Reveal";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { brandStudies, brandStudyPath } from "@/content/brand-studies";
import { buildMetadata, collectionPageJsonLd, SITE_URL } from "@/lib/seo";
import { cn } from "@/lib/cn";

const TITLE = "Brand identity case studies: Kerala & Gulf";
const DESCRIPTION =
  "Brand identity case studies by Marketlube: logos, palettes, type and full systems for a Kozhikode restaurant, a Wayanad resort, a Saudi group and more.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/case-studies/branding" });

// a child openGraph object drops the root opengraph-image: share four of the studies' covers,
// 2 × 2 in one 1200 × 630 JPEG (scripts/agent-tools/share-cards.mjs; LinkedIn shows no WebP og:image)
const ogImage = {
  url: `${SITE_URL}/case-studies/og/branding.jpg`,
  width: 1200,
  height: 630,
  alt: `Brand identity work by Marketlube for ${brandStudies
    .filter((b) => !b.proposal)
    .slice(0, 4)
    .map((b) => b.name)
    .join(", ")
    .replace(/, ([^,]*)$/, " and $1")}`,
  type: "image/jpeg",
};
metadata.openGraph = { ...metadata.openGraph, images: [ogImage] };
metadata.twitter = { ...metadata.twitter, images: [ogImage] };

export default function BrandingStudiesPage() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: "Marketlube brand identity case studies",
          description: DESCRIPTION,
          path: "/case-studies/branding",
          items: brandStudies.filter((b) => !b.noindex).map((b) => ({ name: b.name, path: brandStudyPath(b.slug) })),
        })}
      />

      <section className="pt-[calc(var(--nav-h)+1.75rem)] md:pt-[calc(var(--nav-h)+2.75rem)]">
        <div className="container-wide">
          <Breadcrumbs
            items={[
              { name: "Case studies", path: "/case-studies" },
              { name: "Branding", path: "/case-studies/branding" },
            ]}
          />
          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h1 className="lg:col-span-8">
              {/* the space between the two blocks never shows; it keeps the H1's text "studies. Logos", not "studies.Logos" */}
              <span className="block max-w-[14ch] text-balance text-display-xl text-fg">Brand identity case studies.</span>{" "}
              <span className="mt-4 block max-w-[30ch] text-balance text-h3 font-medium text-fg-2">
                Logos, colour, type and whole systems for brands in Kerala, India and the Gulf
              </span>
            </h1>
            <p className="max-w-[46ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-4">
              Six brand books from our{" "}
              <Link
                href="/services/branding"
                className="underline decoration-white/30 underline-offset-[0.25em] transition-colors duration-150 hover:text-fg hover:decoration-white"
              >
                branding
              </Link>{" "}
              team, shown page by page. The applications are the books&apos; own mockups, and one is a proposal,
              marked as one.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Brand studies" className="container-wide pb-[clamp(1.5rem,3vw,3rem)] pt-[clamp(2.5rem,5vw,4.5rem)]">
        {/* one Reveal per tile: the grid's top is on screen at hydration, so a
            single wrapper would never arm and the tiles below it would pop in */}
        <div className="relative">
          <ul
            id="brand-studies-list"
            data-rail-track=""
            aria-label="Brand studies"
            tabIndex={0}
            className={cn(
              "relative gap-x-2.5 md:grid md:grid-cols-12 md:gap-y-16",
              // phones: a snap rail running through the page gutter, sideways only (ui/SwipeRail)
              "no-scrollbar max-md:-ml-[var(--pad-l)] max-md:-mr-[var(--pad-r)] max-md:flex max-md:items-start max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:pl-[var(--pad-l)] max-md:pr-[var(--pad-r)] max-md:scroll-pl-[var(--pad-l)] max-md:scroll-pr-[var(--pad-r)]",
              "focus-visible:rounded-[4px]! focus-visible:shadow-none! focus-visible:outline-offset-[-2px]!",
            )}
          >
            {brandStudies.map((b, n) => {
              const row = Math.floor(n / 2);
              const wide = (n % 2 === 0) === (row % 2 === 0);
              return (
                <Reveal
                  key={b.slug}
                  as="li"
                  className={cn(
                    "min-w-0 max-md:w-[calc(100%-3.5rem)] max-md:shrink-0 max-md:snap-start",
                    wide ? "md:col-span-7" : "md:col-span-5",
                  )}
                >
                  <BrandTile b={b} n={n % 2} wide={wide} />
                </Reveal>
              );
            })}
          </ul>
          <SwipeRailControls
            count={brandStudies.length}
            listId="brand-studies-list"
            label="Brand studies"
            progress
            counter
            arrows={false}
            estimate={Math.min(1, 1.2 / brandStudies.length)}
            className="md:hidden"
          />
        </div>
      </section>

      <CTABand
        eyebrow="Your brand next"
        title="Want a brand people remember?"
        lead="Tell us what you sell and who has to trust it. We'll come back with a direction, the system around it and every place it has to work."
      />
    </>
  );
}
