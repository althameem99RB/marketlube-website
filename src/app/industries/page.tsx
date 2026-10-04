/**
 * /industries — the industries hub. Poster "Industries." hero, then every
 * industry playbook as one editorial grid of flat colour blocks and
 * pictures (real Marketlube work where we have it; no project-count
 * badges), a solid "don't see yours?" block, the how-it-works
 * notes and the closing CTA.
 * Phones (mobile plan §5.5/§6): the hero carries the button pair and a
 * 3-tile strip of real work; the grid is a 2-column mini grid —
 * IndustryCard variant="mini" with its tile cropped to 3:2 (caption
 * underneath), so the 12 industries fit in under 2 screens; sm up is
 * unchanged apart from the hero buttons.
 * Schema: CollectionPage + ItemList + BreadcrumbList (seo-architecture §5.3).
 *
 * Every picture tile shows its industry's real work, newest first with a
 * fresh head rotating daily (industry-work.ts), and relays it: one tile
 * changing at a time every 3.4 s, a chip naming the client, the runtime
 * loading only when the grid nears the screen (RelayIsland). An industry
 * with no real work keeps its placeholder photo (uncaptioned) or its colour
 * block. The Pause sits at the end of the grid's header line.
 */
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/Icon";
import { HeroStrip, type StripTile } from "@/app/services/_components/HeroStrip";
import { slides } from "@/lib/work-slides";
import { CTABand } from "@/components/sections/CTABand";
import { IndustryCard } from "@/components/cards/IndustryCard";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { NotListedStrip } from "@/app/industries/_components/NotListedStrip";
import { HubApproach } from "@/app/industries/_components/HubApproach";
import { industryWork } from "@/app/industries/_components/industry-work";
import { industryLook } from "@/app/industries/_components/industry-look";
import { RelayIsland } from "@/components/work-slider/RelayIsland";
import { RelayFrame, StaticControl } from "@/components/work-slider/static";
import type { LayerSlide } from "@/components/work-slider/relay";
import ws from "@/components/work-slider/work-slider.classes";
import { industries } from "@/content/industries";
import type { Industry, IndustrySlug } from "@/content/types";
import { buildMetadata, collectionPageJsonLd } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";

const TITLE = "Industries We Market For: Kerala & the Gulf";
const DESCRIPTION =
  "Marketing playbooks for real estate, healthcare, education, hospitality, retail and more, built for brands in Kerala, across India and throughout the GCC.";

export const metadata = buildMetadata({
  title: TITLE,
  // " | Marketlube" template keeps it ≤ 60; fall back to absolute if edited longer
  absoluteTitle: TITLE.length > 47,
  description: DESCRIPTION,
  path: "/industries",
});

/**
 * lg mosaic: 12 columns, four rows, spans chosen so the colour blocks
 * (healthcare, jewellery, fashion, beauty) never touch each other:
 *   re 5 · hc 3 · ed 4 / rc 4 · ht 5 · jw 3 / rt 4 · ft 3 · ci 5 / au 5 · fm 4 · bw 3
 */
const LAYOUT: { slug: IndustrySlug; span: string }[] = [
  { slug: "real-estate", span: "lg:col-span-5" },
  { slug: "healthcare", span: "lg:col-span-3" },
  { slug: "education", span: "lg:col-span-4" },
  { slug: "restaurants-cafes", span: "lg:col-span-4" },
  { slug: "hotels-tourism", span: "lg:col-span-5" },
  { slug: "jewellery", span: "lg:col-span-3" },
  { slug: "retail-ecommerce", span: "lg:col-span-4" },
  { slug: "fashion-textiles", span: "lg:col-span-3" },
  { slug: "construction-interiors", span: "lg:col-span-5" },
  { slug: "automotive", span: "lg:col-span-5" },
  { slug: "fmcg-food-brands", span: "lg:col-span-4" },
  { slug: "beauty-wellness", span: "lg:col-span-3" },
];

function arranged(): { industry: Industry; span: string }[] {
  const placed = LAYOUT.flatMap(({ slug, span }) => {
    const industry = industries.find((i) => i.slug === slug);
    return industry ? [{ industry, span }] : [];
  });
  const rest = industries
    .filter((i) => !LAYOUT.some((l) => l.slug === i.slug))
    .map((industry) => ({ industry, span: "lg:col-span-4" }));
  return [...placed, ...rest];
}

/** The phone strip: the newest real work of real estate, education and food brands (the fresh head rotates daily) */
const STRIP: [IndustrySlug, StripTile][] = [
  ["real-estate", { kind: "media", id: "hilineLaptop" }],
  ["education", { kind: "media", id: "skymarkMobile" }],
  ["fmcg-food-brands", { kind: "media", id: "proteinJar" }],
];
function stripWork(): StripTile[] {
  return STRIP.map(([slug, fallback]) => {
    const [s] = slides({ industries: [slug] }, { salt: `hub-strip:${slug}`, head: 1, max: 1, perClient: 1 });
    return s ? { kind: "slide", src: s.src, alt: s.alt, focus: s.focus } : fallback;
  });
}

/** The grid's picture sizes (a tile's width at each layout) */
const TILE_SIZES = "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 46vw";

/** A picture tile's work: its relay (or its one still), chips at the top (the tile's name sits at its foot) */
function tileArt(a?: { i: number; slides: LayerSlide[] }) {
  if (!a) return undefined;
  return <RelayFrame i={a.i} slides={a.slides} sizes={TILE_SIZES} decorative className={ws.chipTop} />;
}

export default function IndustriesPage() {
  const list = arranged();
  // each picture tile's real work (tiles side by side never open on the same client); a relay
  // when there are two pieces or more, a still for one, the look's own picture for none
  const leads = new Set<string>();
  const cells: LayerSlide[][] = [];
  const art = new Map<string, { i: number; slides: LayerSlide[] }>();
  for (const { industry } of list) {
    if (industryLook(industry.slug).tile !== "picture") continue;
    const slides = industryWork(industry.slug, { salt: "hub", leads });
    if (!slides.length) continue;
    const i = slides.length > 1 ? cells.push(slides) - 1 : -1;
    art.set(industry.slug, { i, slides });
  }
  const moves = cells.length > 0;

  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: "Industries we market for",
          description: DESCRIPTION,
          path: "/industries",
          items: industries.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })),
        })}
      />

      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }]}
        eyebrow="Industry playbooks"
        title={["Industries."]}
        size="poster"
        kicker="Marketing playbooks for the industries that power Kerala & the Gulf"
        summary="Builders sell to NRIs in Dubai, clinics fill OP slots, colleges fill batches and cafés fill weeknights. Every industry buys differently. Pick yours to see the problems we plan around, the services we use and the work behind it."
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Start a project
            </Button>
            <Button href={whatsappHref("marketing for my industry")} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
              </span>
            </Button>
          </>
        }
        // the strip (children) is phones/small tablets only; md+ keeps the type-only hero
        className="pb-2 md:[&>div:last-child]:hidden"
      >
        {/* Phones (plan §5.5): real work from three industries (real estate, education, food), each its newest */}
        <HeroStrip tiles={stripWork()} />
      </PageHero>

      {/* The grid is its own section; the "Don't see yours?" block follows it (same spacing at every width) */}
      <section
        aria-labelledby="all-industries"
        className="container-x pt-8 sm:pt-12 md:pt-16"
        data-motion-group={moves ? "" : undefined}
      >
        {moves && <RelayIsland cells={cells} />}
        <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <h2 id="all-industries" className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-fg">
            All industries <span className="tnum ml-1.5 font-normal text-fg-3">{list.length}</span>
          </h2>
          <div className="flex items-center gap-5">
            <p className="text-[0.8125rem] text-fg-3">Kerala · India · GCC</p>
            {moves && <StaticControl label="the work in these industry tiles" />}
          </div>
        </div>

        {list.length > 0 && (
          <Reveal y={16}>
            <ul className="grid grid-cols-2 gap-x-2.5 gap-y-5 sm:gap-2 md:gap-2.5 lg:auto-rows-[clamp(15rem,19vw,19.5rem)] lg:grid-cols-12">
              {list.map(({ industry, span }) => (
                // phones: the mini card's square tile (colour block or picture) crops to 3:2
                <li
                  key={industry.slug}
                  className={`sm:aspect-[5/4] lg:aspect-auto max-sm:[&_[class*=aspect-square]]:aspect-[3/2] ${span}`}
                >
                  {/* count={0}: no "N projects" badge (a v3 tell); the work sits on each playbook page */}
                  <IndustryCard
                    industry={industry}
                    variant="mini"
                    count={0}
                    sizes={TILE_SIZES}
                    art={tileArt(art.get(industry.slug))}
                  />
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </section>

      <div className="container-x pb-[var(--space-section)]">
        <NotListedStrip />
      </div>

      <HubApproach count={list.length} />

      <CTABand
        eyebrow="Start with your industry"
        title="Your market. Our playbook."
        lead="Tell us who you sell to and where. A strategist replies within one working day, and after a short call your written plan (the channels, the budget and the first 90 days) follows within 48 hours."
      />
    </>
  );
}
