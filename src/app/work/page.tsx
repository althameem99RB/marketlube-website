/**
 * /work — the portfolio. A short editorial hero, then the client-side
 * explorer (flat sticky filters, Grid / Index) with the four deep dives
 * between client work and the concept lab, the services behind the work,
 * and the closing CTA. Canonical is always /work: the
 * ?type=&industry=&view= states are UI only (service pages are the
 * indexable category pages).
 */
import Link from "@/components/ui/IntentLink";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { WorkExplorer, type ExplorerItem } from "@/app/work/_components/WorkExplorer";
import { WorkHero } from "@/app/work/_components/WorkHero";
import { DeepDives } from "@/app/work/_components/DeepDives";
import { TileArt } from "@/app/work/_components/TileArt";
import { LiveSlot } from "@/components/work-slider/LiveStill";
import { liveProject } from "@/lib/live-stills";
import {
  CATEGORY_SERVICE,
  categoryColor,
  hasServicePage,
  industryName,
  inkOn,
  orderProjects,
  projectHref,
  serviceName,
  tileShape,
  toTileData,
} from "@/app/work/_components/project-meta";
import { isFiller, packArchive } from "@/app/work/_components/archive-layout";
import { projectIndustry, projects } from "@/content/projects";
import { projectCategories } from "@/content/site";
import { projectsStat } from "@/content/stats";
import type { IndustrySlug } from "@/content/types";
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

export default function WorkPage() {
  const ordered = orderProjects(projects);
  const real = ordered.filter((p) => p.real);

  // Image sizes follow each tile's slot in the default (unfiltered) layout,
  // floored at a third of the row so a filtered re-flow never looks soft.
  const layout = new Map<string, { span: number; half: boolean }>();
  for (const kind of ["real", "concept"] as const) {
    const list = ordered
      .filter((p) => p.real === (kind === "real"))
      .map((p) => ({ slug: p.slug, shape: tileShape(p.cover) }));
    packArchive(list, kind, true).forEach((pl) => {
      if (!isFiller(pl)) layout.set(pl.item.slug, { span: pl.span, half: pl.cell.startsWith("col-span-1") });
    });
  }

  // Slim client payload: tile text + the server-rendered cover
  const items: ExplorerItem[] = ordered.map((p, i) => {
    const l = layout.get(p.slug);
    const cols = Math.max(l?.span ?? 4, 4);
    const sizes = `(min-width: 1400px) ${Math.round((cols / 12) * 1360)}px, (min-width: 1024px) ${Math.round((cols / 12) * 100)}vw, (min-width: 768px) 50vw, ${l?.half ? 50 : 100}vw`;
    // a website we built (the stores, Xale's and Clarix's ranking pages, the Skymark design): alive over its cover
    const live = liveProject(p);
    return {
      ...toTileData(p),
      categories: p.categories.length ? p.categories : [p.category],
      industry: projectIndustry(p) ?? "",
      industryLabel: projectIndustry(p) ? industryName(projectIndustry(p)!) : "",
      art: <TileArt project={p} priority={i < 2} sizes={sizes} />,
      ...(live ? { live: <LiveSlot live={live} sizes={sizes} /> } : {}),
    };
  });

  const categories = projectCategories.map(({ slug, label }) => {
    const color = categoryColor(slug);
    return { slug, label, color, ink: inkOn(color) };
  });
  const industries = INDUSTRY_ORDER.map((slug) => ({ slug, label: industryName(slug) }));

  // Hero facts read from client work only (concept years/markets are illustrative)
  const industryCount = new Set(real.map((p) => projectIndustry(p)).filter(Boolean)).size;
  const marketCount = new Set(real.map((p) => p.market)).size;

  // Services behind the work — disciplines with projects AND a live service page
  const services = projectCategories
    .map((c) => ({
      slug: c.slug,
      service: CATEGORY_SERVICE[c.slug],
      color: categoryColor(c.slug),
      count: ordered.filter((p) => p.categories.includes(c.slug)).length,
    }))
    .filter((c) => c.count > 0 && hasServicePage(c.service))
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
            // Real work only — placeholder concepts are noindex
            items: real.map((p) => ({ name: p.title, path: projectHref(p) })),
          }),
        ]}
      />

      <WorkHero
        // the site-wide projects number (content/stats.ts): every real project in the grid below, the
        // "Real work" count, including the three whose story lives on a case study (Bosq, Clarix, Xale).
        // Home, /about and llms.txt print the same figure; the SEO lint fails the build if they drift.
        projects={projectsStat}
        conceptCount={ordered.length - real.length}
        industryCount={industryCount}
        marketCount={marketCount}
      />

      <section aria-labelledby="work-list" className="pb-[var(--space-section)]">
        <h2 id="work-list" className="sr-only">
          All projects
        </h2>
        <WorkExplorer items={items} categories={categories} industries={industries} interlude={<DeepDives />} />
      </section>

      {services.length > 0 && (
        <section aria-labelledby="work-services" className="border-t border-line">
          <div className="container-x section-y grid gap-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 id="work-services" className="max-w-[12ch] text-h2 text-fg">
                The services behind the work
              </h2>
              <p className="mt-4 max-w-[34ch] text-fg-2">
                Every project here maps to a service we run. Pick one to see how we run it.
              </p>
            </div>
            {/* phones: each service is a ≥ 48 px row (9 px padding around the 30 px line) */}
            <ul className="flex flex-wrap content-start gap-x-7 gap-y-2 md:gap-y-3 lg:col-span-8 lg:pt-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.service}`}
                    className="group/sv inline-flex min-h-12 items-baseline gap-2.5 py-[0.5625rem] text-[clamp(1.5rem,1.1rem+1.7vw,2.625rem)] font-medium leading-tight tracking-[-0.03em] text-fg md:min-h-0 md:py-1"
                  >
                    <span aria-hidden className="size-[0.42em] shrink-0 self-center" style={{ background: s.color }} />
                    <span className="underline decoration-transparent decoration-2 underline-offset-[0.14em] transition-[text-decoration-color] duration-hover ease-hover group-hover/sv:decoration-fg/80">
                      {serviceName(s.service)}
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
