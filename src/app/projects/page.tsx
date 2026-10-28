/**
 * /projects: the concept builds' hub (founder, 27 Oct 2026: "live preview link from marketlube.in/projects").
 * Every card is a real, working website Marketlube designed and built for a FICTIONAL brand, grouped by market,
 * with its write-up (/projects/<slug>) and its live demo (/projects/<slug>/live, noindex). The page says plainly
 * that these are concept builds and points to /work for client work. Until 27 Oct 2026 "/projects" redirected to
 * /work (next.config.ts); the hub replaced that redirect.
 *
 * Schema: CollectionPage whose parts are the write-ups' CreativeWork @ids + BreadcrumbList via the crumbs.
 */
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { article, conceptBuilds, livePath, MARKET_IN, MARKET_NAMES, type ConceptMarket } from "@/content/concept-builds";
import { getGccWebPage } from "@/content/gcc-web";
import { industryWebPages } from "@/content/industry-web";
import { industryWebPageIndexable } from "@/lib/gates";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

const PATH = "/projects";
/* SEO-KEYWORDS §1.1 row for /projects, verbatim */
const TITLE = "Website Concept Builds for Gulf and Kerala Businesses";
const DESCRIPTION =
  "Live concept websites for fictional brands, from car rental to clinics, in the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman and Kerala. Open any on a phone.";

// noindex while there is nothing to show (it joins the sitemap with its first build: src/lib/indexable.ts)
export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, absoluteTitle: true, noindex: conceptBuilds.length === 0 });

const ORDER: ConceptMarket[] = ["uae", "ksa", "qatar", "kuwait", "bahrain", "oman", "kerala"];
const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";
/** A link on its own line: a 44 px tap height on phones (WCAG 2.5.8; the device audit flags anything smaller) */
const tapLink = `${link} inline-flex min-h-11 items-center`;

/** The market's web development page and its link text (a Gulf country page, or the Calicut page for Kerala) */
function marketPage(path: string | undefined, market: ConceptMarket): { href: string; text: string } | undefined {
  if (!path) return undefined;
  const gcc = getGccWebPage(path.replace(/^\//, ""));
  return { href: path, text: gcc?.navLabel ?? `Website development for Calicut and ${MARKET_IN[market]}` };
}

export default function ProjectsPage() {
  const groups = ORDER.map((m) => ({ market: m, items: conceptBuilds.filter((c) => c.market === m) })).filter((g) => g.items.length);
  // the industry website pages (28 Oct 2026): what we build for each industry, with these builds as its samples
  // in alphabetical order, reading down the columns
  const byIndustry = industryWebPages.filter(industryWebPageIndexable).sort((a, b) => a.navLabel.localeCompare(b.navLabel, "en-GB"));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}${PATH}#collection`,
    name: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    publisher: { "@id": ORG_ID },
    // each part declared here (the lint wants every @id on the page): the write-up's CreativeWork, labelled
    hasPart: conceptBuilds.map((c) => ({
      "@type": "CreativeWork",
      "@id": `${SITE_URL}/projects/${c.slug}#work`,
      name: `${c.brand}: ${article(c.kind)} ${c.kind} concept for ${c.city}`,
      genre: "Concept website",
      url: `${SITE_URL}/projects/${c.slug}`,
      creator: { "@id": ORG_ID },
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHero
        crumbs={[{ name: "Projects", path: PATH }]}
        eyebrow="Concept builds"
        title={["Websites we build,", "open and live."]}
        size="l"
        kicker="Website concept builds for Gulf and Kerala businesses"
        summary={
          <>
            <p>
              {conceptBuilds.length ? `${conceptBuilds.length} complete, working homepages` : "Complete, working homepages"} we
              designed and built for fictional brands across the Gulf and Kerala: car rental firms, colleges and schools,
              contractors, restaurants, clinics, resorts, shops and more. Open any of them live, on a desktop or a phone.
            </p>
            <p className="mt-4 text-[0.9375rem] text-fg-3">
              These are concept builds: the brands are fictional, made up to show the work, and none of them is a client.
              Our client work is on the{" "}
              <Link href="/work" className={link}>
                work page
              </Link>
              .
            </p>
          </>
        }
        // the first market section opens on a hairline: the same tight section space above it as below it, not the buttons' edge
        className="pb-(--space-section-tight)"
        actions={
          <>
            <Button href="/services/web-development" size="lg" arrow>
              Web development
            </Button>
            <Button href="/contact" variant="glass" size="lg">
              Plan your site
            </Button>
          </>
        }
      />

      {groups.map((g) => {
        const page = marketPage(g.items.find((c) => c.countryPage)?.countryPage, g.market);
        return (
          <section key={g.market} aria-label={`Concept builds for ${MARKET_IN[g.market]}`} className="container-x section-y border-t border-line">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              {/* the market in a side column, so a market with one build is not a full-width heading over one card */}
              <div className="lg:col-span-3">
                <SplitHeading className="text-h2 text-fg">{MARKET_NAMES[g.market]}</SplitHeading>
                {page && (
                  <p className="mt-1.5 text-[0.9375rem]">
                    <Link href={page.href} className={tapLink}>
                      {page.text}
                    </Link>
                  </p>
                )}
              </div>
              <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
                {g.items.map((c) => (
                  <li key={c.slug} className="flex min-w-0 flex-col">
                    <Link href={`/projects/${c.slug}`} className="group block">
                      <div className="overflow-hidden rounded-[10px] border border-line">
                        <Image
                          src={c.shots.cover.src}
                          width={c.shots.cover.width}
                          height={c.shots.cover.height}
                          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 45vw, 92vw"
                          alt={`The ${c.brand} homepage, ${article(c.kind)} ${c.kind} concept for ${c.city} (concept build by Marketlube; a fictional brand)`}
                          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      </div>
                      {/* a line only ever breaks between the parts, so it never starts with a separator */}
                      <p className="mt-4 text-[0.8125rem] text-fg-3">
                        <span className="whitespace-nowrap">Concept build ·</span> <span className="whitespace-nowrap">{c.industry} ·</span>{" "}
                        <span className="whitespace-nowrap">{c.city}</span>
                      </p>
                      <h3 className="mt-1 text-h4 font-semibold text-fg">{c.brand}</h3>
                      <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">{c.tagline}</p>
                    </Link>
                    <p className="mt-1.5 text-[0.875rem]">
                      <Link href={`/projects/${c.slug}`} className={tapLink}>
                        How we built it
                      </Link>
                      <span className="text-fg-4"> · </span>
                      <a href={livePath(c.slug)} target="_blank" rel="noopener" className={tapLink}>
                        Open the live site
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      {byIndustry.length > 0 && (
        <section aria-label="Websites by industry" className="container-x section-y border-t border-line">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-3">
              {/* one word: "By industry" left "By" alone in the narrow side column */}
              <SplitHeading className="text-h2 text-fg">Industries</SplitHeading>
              <p className="mt-3 max-w-[30ch] text-[0.9375rem] leading-relaxed text-fg-2">
                What each kind of business needs from its website, what we build for it and what it costs.
              </p>
            </div>
            <ul className="gap-x-8 self-start sm:columns-2 lg:col-span-9 xl:columns-3">
              {byIndustry.map((p) => (
                <li key={p.slug} className="break-inside-avoid text-[1.0625rem]">
                  <Link href={`/${p.slug}`} className={tapLink}>
                    {p.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-label="Why concept builds" className="container-x section-y border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[18ch] text-display-l text-fg lg:col-span-5">Why build sites for brands that don&apos;t exist?</SplitHeading>
          <div className="max-w-[62ch] space-y-5 text-lead text-fg-2 lg:col-span-7">
            <p>
              So you can try the craft for an industry and a market before we have a client in it: the layouts, the
              motion, the bookings and filters, and how each one works on a phone. Each brand is
              invented, its name checked against real businesses in that market, and every page of every demo says
              it is a concept build.
            </p>
            <p>
              Nothing here is a client result: there are no testimonials or ratings, every figure in a demo is part of
              the fiction, and the phone numbers, emails and forms in the demos go nowhere. When you want a site like one of these, we build it with your
              brand, your photographs and your team on the other end of every form.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Websites"
        title="Like one of these?"
        lead="Tell us about your business and your market. We'll plan the pages, the enquiries and the launch with you."
      />
    </>
  );
}
