/**
 * /work hero — editorial and short, so the work itself shows above the
 * fold: one poster word with the keyword line inside the same H1, a plain
 * summary and three facts: the site-wide projects number (the "Real work"
 * grid's cards: projects, case studies, brand books and the AI films page)
 * and the industries and markets read from those cards. Crumbs on top
 * like every inner page (they also emit the BreadcrumbList JSON-LD).
 * CSS-only word rise (LCP-safe), no glows, no panels.
 */
import Link from "@/components/ui/IntentLink";
import { HeroTitle } from "@/components/motion/HeroTitle";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { SiteStat } from "@/content/site";
import { conceptBuilds } from "@/content/concept-builds";

export function WorkHero({
  projects,
  conceptCount,
  industryCount,
  marketCount,
}: {
  /** the site-wide projects number and label (content/stats.ts projectsStat): every card in the "Real work" grid below */
  projects: SiteStat;
  conceptCount: number;
  industryCount: number;
  /** markets the client work shipped in (read from the "Real work" cards only) */
  marketCount: number;
}) {
  // Facts come from real work only: concept projects never count. The projects figure is the one home,
  // /about and llms.txt print ("Portfolio projects": the grid's "Real work", our own Xale among them,
  // so not "client projects")
  const facts = [
    { label: projects.label, value: `${projects.prefix ?? ""}${projects.value}${projects.suffix}` },
    { label: "Industries", value: String(industryCount) },
    { label: "Markets", value: String(marketCount) },
  ];

  return (
    <section className="pb-8 pt-[calc(var(--nav-h)+1.75rem)] md:pb-12 md:pt-[calc(var(--nav-h)+2.75rem)]">
      <div className="container-x">
        <Breadcrumbs items={[{ name: "Work", path: "/work" }]} className="hero-fade" />
      </div>
      <div className="container-x mt-6 grid gap-8 md:mt-10 lg:grid-cols-12 lg:items-end lg:gap-8">
        <h1 className="text-fg lg:col-span-7">
          <HeroTitle as="span" lines={["Work."]} className="block text-poster" />{" "}
          {/* a real space between the blocks (never shown): the H1 reads "Work. Marketlube's…", not "Work.Marketlube's" */}
          <span
            className="hero-fade mt-3 block max-w-[24ch] text-h3 font-normal tracking-[-0.02em] text-fg-2 md:mt-5"
            style={{ ["--d" as string]: "0.2s" }}
          >
            Marketlube&rsquo;s portfolio of websites, CRMs, brands &amp; campaigns
          </span>
        </h1>

        <div className="hero-fade lg:col-span-5 lg:pb-3" style={{ ["--d" as string]: "0.3s" }}>
          <p className="max-w-[46ch] text-lead text-fg-2">
            Brand identities, websites, packaging, social and film for businesses in Kerala, India and the Gulf. Every
            piece had one job: make the money behind it earn its keep.
          </p>
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-4">
            {facts.map((f) => (
              // a two-line label on phones ("Portfolio / projects") keeps the three figures on one line
              <div key={f.label} className="flex flex-col justify-between">
                <dt className="text-[0.8125rem] text-fg-3">{f.label}</dt>
                <dd className="tnum mt-1 text-[1.375rem] font-medium tracking-[-0.02em] text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
          {conceptCount > 0 && (
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-fg-3">
              Plus {conceptCount} concept projects, clearly marked.{" "}
              <Link
                href="/case-studies"
                className="text-fg-2 underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:text-fg hover:decoration-fg/60"
              >
                Read the case studies
              </Link>
            </p>
          )}
          {/* the concept builds (27 Oct 2026): websites for fictional brands, on their own page, never mixed into this grid */}
          {conceptBuilds.length > 0 && (
            <p className="mt-4 text-[0.8125rem] leading-relaxed text-fg-3">
              Websites we built for fictional brands, to show the craft by industry, are on{" "}
              <Link
                href="/projects"
                className="text-fg-2 underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:text-fg hover:decoration-fg/60"
              >
                our concept builds page
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
