/**
 * /work — the portfolio. A short editorial hero, then the client-side
 * explorer (flat sticky filters, Grid / Index) over every portfolio entry
 * (src/lib/portfolio.ts: projects, case studies, brand books and the AI
 * films page, one card per page), the brand proposal in its own row, one
 * line linking the three hubs, the concept lab on the review copy, the
 * services behind the work, and the closing CTA. Canonical is always /work:
 * the ?type=&industry=&view= states are UI only (service pages are the
 * indexable category pages).
 */
import Link from "@/components/ui/IntentLink";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { WorkExplorer, type ExplorerItem } from "@/app/work/_components/WorkExplorer";
import { WorkHero } from "@/app/work/_components/WorkHero";
import { EntryArt } from "@/app/work/_components/EntryArt";
import { LiveSlot } from "@/components/work-slider/LiveStill";
import { categoryColor, industryName, inkOn, serviceName, toTileData } from "@/app/work/_components/project-meta";
import { isFiller, packArchive, shapeOfFit, type TileShape } from "@/app/work/_components/archive-layout";
import { projects } from "@/content/projects";
import { projectCategories } from "@/content/site";
import { services } from "@/content/services";
import { projectsStat } from "@/content/stats";
import type { IndustrySlug, ProjectCategory } from "@/content/types";
import { conceptEntries, countedEntries, proposalEntries, SERVICE_CHIP, type FilmsCount, type PortfolioEntry } from "@/lib/portfolio";
import { entryArt, type Picture } from "@/lib/portfolio-art";
import { drawnWidthIn, type Boxes } from "@/lib/fit";
import { buildMetadata, collectionPageJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Marketlube's portfolio: websites, CRMs, brand identities, packaging and campaigns for businesses in Kerala, India and the Gulf. Filter by service or industry.";

export const metadata = buildMetadata({
  title: "Portfolio: Websites, CRMs, Branding & Campaigns",
  description: DESCRIPTION,
  path: "/work",
});

const INDUSTRY_ORDER: IndustrySlug[] = [
  "real-estate",
  "healthcare",
  "education",
  "restaurants-cafes",
  "hotels-tourism",
  "retail-ecommerce",
  "jewellery",
  "construction-interiors",
  "automotive",
  "fashion-textiles",
  "fmcg-food-brands",
  "beauty-wellness",
];

/** "A, B, C and D" */
const list = (names: string[]) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : (names[0] ?? ""));

/**
 * The films card's third line: whose films they are, every number counted from ai-videos.ts (D7), so every
 * film the caption counts is accounted for ("14 of them for …, and one concept of ours")
 */
function filmsLine(f: FilmsCount): string {
  const ours = f.concepts ? `, and ${f.concepts === 1 ? "one concept" : `${f.concepts} concepts`} of ours` : "";
  return `${f.forClients} of them for ${list(f.clients)}${ours}.`;
}

/** A card's name in the CollectionPage list */
const ldName = (e: PortfolioEntry) =>
  e.kind === "case" ? `${e.title} case study` : e.kind === "brand" ? `${e.title} ${e.label.toLowerCase()}` : e.title;

/** The grid shape a card's picture asks for (a word tile or a mockup takes any box: square) */
function shapeOf(e: PortfolioEntry, pic: Picture): TileShape {
  const own: TileShape =
    e.kind === "project"
      ? toTileData(projects.find((p) => p.slug === e.slug)!).shape
      : !pic.ratio
        ? "square"
        : pic.ratio < 0.8
          ? "tall"
          : pic.ratio >= 1.25
            ? "wide"
            : "square";
  return shapeOfFit(pic.fit, own);
}

/** The tile text a card carries (ProjectTile's data), by kind */
function tileText(e: PortfolioEntry) {
  const color = categoryColor(e.primary);
  const base = { slug: e.id, href: e.href, title: e.title, categorySlug: e.primary, color, real: e.real };
  if (e.kind === "project") {
    const t = toTileData(projects.find((p) => p.slug === e.slug)!);
    return { ...t, slug: e.id };
  }
  if (e.kind === "films" && e.films)
    return { ...base, category: `${e.label} · ${e.films.total} films`, line: filmsLine(e.films), shape: "wide" as TileShape };
  // a case study's caption names the chosen chip on the client (WorkExplorer); a brand book its kind
  return { ...base, category: e.label, shape: "wide" as TileShape };
}

export default function WorkPage() {
  const counted = countedEntries();
  const proposals = proposalEntries();
  const concepts = conceptEntries();
  const entries = [...counted, ...proposals, ...concepts];
  const arts = new Map(entries.map((e) => [e.id, entryArt(e)]));
  const pictureOf = (e: PortfolioEntry, chip: string) => (chip && arts.get(e.id)!.for[chip as ProjectCategory]) || arts.get(e.id)!.all;

  // Every state's layout is packed here too (All and each chip, with the pictures that chip shows), so each
  // picture's `sizes` follows its own slot, floored at a third of the row so another re-flow never looks
  // soft, and widened where cover draws it wider than its box (fit.ts drawnWidth).
  const chips = projectCategories.map((c) => c.slug).filter((c) => entries.some((e) => e.chips.includes(c)));
  const slots = new Map<string, { span: number; half: boolean; mdFull: boolean; boxes: Boxes }>();
  for (const chip of ["", ...chips]) {
    const keep = (e: PortfolioEntry) => !chip || e.chips.includes(chip as ProjectCategory);
    for (const [list, kind] of [
      [counted, "real"],
      [proposals, "proposal"],
      [concepts, "concept"],
    ] as const) {
      const pieces = list.filter(keep).map((e) => {
        const pic = pictureOf(e, chip);
        return { id: e.id, shape: shapeOf(e, pic), fit: pic.fit, width: pic.width };
      });
      for (const pl of packArchive(pieces, kind, true))
        if (!isFiller(pl))
          slots.set(`${chip}|${pl.item.id}`, {
            span: pl.span,
            half: pl.cell.startsWith("col-span-1"),
            mdFull: pl.cell.includes("md:col-span-12"),
            boxes: pl.boxes,
          });
    }
  }
  const sizesFor = (e: PortfolioEntry, chip: string, pic: Picture) => {
    const l = slots.get(`${chip}|${e.id}`) ?? slots.get(`|${e.id}`);
    const cols = Math.max(l?.span ?? 4, 4);
    const wide = (t: keyof Boxes) => (pic.ratio && l ? drawnWidthIn(pic.ratio, pic.fit, l.boxes[t]) : 1);
    const md = (l?.mdFull ? 100 : 50) * wide("md");
    return `(min-width: 1400px) ${Math.round((cols / 12) * 1360 * wide("lg"))}px, (min-width: 1024px) ${Math.round((cols / 12) * 100 * wide("lg"))}vw, (min-width: 768px) ${Math.round(md)}vw, ${Math.round((l?.half ? 50 : 100) * wide("base"))}vw`;
  };

  // Slim client payload: tile text + the server-rendered pictures (the cover, and a case study's picture per chip)
  const items: ExplorerItem[] = entries.map((e, i) => {
    const art = arts.get(e.id)!;
    const all = art.all;
    const allSizes = sizesFor(e, "", all);
    const per = Object.entries(art.for) as [ProjectCategory, Picture][];
    const sized = per.map(([c, pic]) => [c, pic, sizesFor(e, c, pic)] as const);
    return {
      ...tileText(e),
      shape: shapeOf(e, all),
      kind: e.kind,
      categories: e.chips,
      industry: e.industry ?? "",
      industryLabel: e.industry ? industryName(e.industry) : "",
      counted: e.counted,
      ...(e.proposal ? { proposal: true } : {}),
      art: <EntryArt art={all.art} sizes={allSizes} priority={i < 2} />,
      // a website we built: alive over its own still
      ...(all.live ? { live: <LiveSlot live={all.live} sizes={allSizes} /> } : {}),
      fit: all.fit,
      ...(all.mat ? { mat: all.mat } : {}),
      ...(all.width ? { width: all.width } : {}),
      ...(sized.length
        ? {
            artFor: Object.fromEntries(sized.map(([c, pic, sizes]) => [c, <EntryArt key={c} art={pic.art} sizes={sizes} />])),
            liveFor: Object.fromEntries(sized.filter(([, pic]) => pic.live).map(([c, pic, sizes]) => [c, <LiveSlot key={c} live={pic.live!} sizes={sizes} />])),
            fitFor: Object.fromEntries(sized.map(([c, pic]) => [c, pic.fit])),
            matFor: Object.fromEntries(sized.filter(([, pic]) => pic.mat).map(([c, pic]) => [c, pic.mat!])),
            shapeFor: Object.fromEntries(sized.map(([c, pic]) => [c, shapeOf(e, pic)])),
            widthFor: Object.fromEntries(sized.filter(([, pic]) => pic.width).map(([c, pic]) => [c, pic.width!])),
          }
        : {}),
    };
  });

  const categories = projectCategories.map(({ slug, label }) => {
    const color = categoryColor(slug);
    return { slug, label, color, ink: inkOn(color) };
  });
  const industries = INDUSTRY_ORDER.map((slug) => ({ slug, label: industryName(slug) }));

  // Hero facts read from the "Real work" cards only (concept years and markets are illustrative)
  const industryCount = new Set(counted.map((e) => e.industry).filter(Boolean)).size;
  const marketCount = new Set(counted.flatMap((e) => e.markets)).size;

  // Services behind the work: every open service page with work in the grid, by the work's own services and chips
  const serviceRows = services
    .filter((s) => s.indexable !== false)
    .map((s) => ({
      slug: s.slug,
      color: SERVICE_CHIP[s.slug] ? categoryColor(SERVICE_CHIP[s.slug]!) : "#f1ece2",
      // by the chip too where the service has one, so a row never disagrees with its chip (D3: Clarix's branding is its book's)
      count: counted.filter((e) => e.services.includes(s.slug) && (!SERVICE_CHIP[s.slug] || e.chips.includes(SERVICE_CHIP[s.slug]!))).length,
    }))
    .filter((s) => s.count > 0)
    .sort((a, b) => b.count - a.count);

  return (
    <>
      {/* BreadcrumbList JSON-LD comes with the hero's visible crumbs */}
      <JsonLd
        data={[
          collectionPageJsonLd({
            name: "Marketlube portfolio",
            description: DESCRIPTION,
            path: "/work",
            // the "Real work" cards, in grid order: never a concept or the brand proposal (both noindex)
            items: counted.map((e) => ({ name: ldName(e), path: e.href })),
          }),
        ]}
      />

      <WorkHero
        // the site-wide projects number (content/stats.ts): every card in the "Real work" grid below, each a
        // page of real work. Home, /about and llms.txt print the same figure; the SEO lint fails the build if
        // they drift, and recounts it from the data
        projects={projectsStat}
        conceptCount={concepts.length}
        industryCount={industryCount}
        marketCount={marketCount}
      />

      <section aria-labelledby="work-list" className="pb-[var(--space-section)]">
        <h2 id="work-list" className="sr-only">
          All projects
        </h2>
        <WorkExplorer items={items} categories={categories} industries={industries} />
      </section>

      {serviceRows.length > 0 && (
        <section aria-labelledby="work-services" className="border-t border-line">
          <div className="container-x section-y grid gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 id="work-services" className="max-w-[12ch] text-h2 text-fg">
                The services behind the work
              </h2>
              <p className="mt-4 max-w-[34ch] text-fg-2">
                Every piece of work here maps to a service we run. Pick one to see how we run it.
              </p>
            </div>
            {/* phones: each service is a ≥ 48 px row (9 px padding around the 30 px line) */}
            <ul className="flex flex-wrap content-start gap-x-7 gap-y-2 md:gap-y-3 lg:col-span-8 lg:pt-1">
              {serviceRows.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group/sv inline-flex min-h-12 items-baseline gap-2.5 py-[0.5625rem] text-[clamp(1.5rem,1.1rem+1.7vw,2.625rem)] font-medium leading-tight tracking-[-0.03em] text-fg md:min-h-0 md:py-1"
                  >
                    <span aria-hidden className="size-[0.42em] shrink-0 self-center" style={{ background: s.color }} />
                    <span className="underline decoration-transparent decoration-2 underline-offset-[0.14em] transition-[text-decoration-color] duration-hover ease-hover group-hover/sv:decoration-fg/80">
                      {serviceName(s.slug)}
                    </span>
                    <span className="tnum text-[0.8125rem] font-normal tracking-normal text-fg-3">{s.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTABand
        title="Your project could be next."
        lead="Tell us what you're building: a brand, a website, a CRM or a campaign. A strategist replies within one working day, and after a short call the plan and the quote follow in writing within 48 hours."
      />
    </>
  );
}
