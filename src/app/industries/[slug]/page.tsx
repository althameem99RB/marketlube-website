/**
 * /industries/[slug] — one industry playbook (≤ 8 sections):
 * hero + colour block / picture cover → challenges → solutions (+ service
 * links) → the buyer blocks, where the industry has them (push 23:
 * education's "Which kinds of institutions do you market?", with the card
 * to its study abroad page) → playbook steps + targets band (industry
 * colour) → work in this industry (its case studies first, e.g. Xale +
 * Clarix on education) → related reading → FAQ (+ neighbouring industries,
 * markets) → CTA.
 * Schema: Service (serviceType "<Industry> marketing", BusinessAudience)
 * + ItemList of real projects + BreadcrumbList + FAQPage.
 */
import Link from "@/components/ui/IntentLink";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/ui/FAQ";
import { SocialIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { IndustryCover } from "@/app/industries/_components/IndustryCover";
import { ChallengeList } from "@/app/industries/_components/ChallengeList";
import { SolutionGrid } from "@/app/industries/_components/SolutionGrid";
import { BuyerSections } from "@/app/industries/_components/BuyerSections";
import { PlaybookTimeline } from "@/app/industries/_components/PlaybookTimeline";
import { Benchmarks } from "@/app/industries/_components/Benchmarks";
import { ReadingList } from "@/app/industries/_components/ReadingList";
import { IndustryWork } from "@/app/industries/_components/IndustryWork";
import { IndustryCases, brandEntry, caseEntry, filmEntry } from "@/app/industries/_components/IndustryCases";
import { SectionIntro, TextLink } from "@/app/industries/_components/SectionIntro";
import { LivePause } from "@/components/work-slider/LiveStill";
import { LiveStillIsland } from "@/components/work-slider/LiveStillIsland";
import { liveProject } from "@/lib/live-stills";
import { industryLook } from "@/app/industries/_components/industry-look";
import {
  brandsLabel,
  heroLines,
  heroSize,
  industryProjects,
  industryProjectsJsonLd,
  industryServiceJsonLd,
  isIndexable,
  lowerName,
  marketLinks,
  neighbourIndustries,
  numberWord,
  sentenceName,
} from "@/app/industries/_components/industry-meta";
import { getIndustry, industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import { brandStudies } from "@/content/brand-studies";
import { aiVideos, isLiveAiVideo } from "@/content/ai-videos";
import { brandStudyIndexable } from "@/lib/gates";
import { authors, site, type AuthorKey } from "@/content/site";
import type { IndustrySlug } from "@/content/types";
import { postsForIndustry } from "@/lib/blog";
import { buildMetadata } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import { inSentence } from "@/lib/lower";

/**
 * The co-founder an industry page introduces under its work links (consultant
 * spec §7.5): Fidal P for real estate, education and FMCG (its primary is
 * "fmcg branding agency kerala", and branding and packaging are his),
 * Althameem Ali for retail and e-commerce.
 */
const INDUSTRY_PERSON: Partial<Record<IndustrySlug, AuthorKey>> = {
  "real-estate": "fidal-p",
  education: "fidal-p",
  "fmcg-food-brands": "fidal-p",
  "retail-ecommerce": "althameem-ali",
};

// true, not false: the publish tick revalidates this page (revalidatePath), and a self-hosted server
// answers 404 for a revalidated path of a dynamicParams = false route (NoFallbackError). Unknown slugs
// still 404 through notFound() below.
export const dynamicParams = true;
// hourly: the reading list picks up a scheduled post on its day (src/lib/publish.ts)
export const revalidate = 3600;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  // Titles > 47 chars would overflow with the " | Marketlube" suffix
  const absolute = industry.title.length > 47;
  const withBrand = `${industry.title} | ${site.name}`;
  return buildMetadata({
    title: absolute && withBrand.length <= 60 ? withBrand : industry.title,
    absoluteTitle: absolute,
    description: industry.metaDescription,
    path: `/industries/${industry.slug}`,
    noindex: !isIndexable(industry.slug),
  });
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const lower = lowerName(industry.name);
  const brands = brandsLabel(industry.name);
  const projects = industryProjects(industry.slug).slice(0, 6);
  const realCount = projects.filter((p) => p.real).length;
  const hasConcepts = realCount < projects.length;
  const cases = caseStudies.filter((c) => c.industry.slug === industry.slug);
  const look = industryLook(industry.slug);
  // our brand work in the industry too: published brand studies (not one a case study here already
  // tells) and real AI films credited to its brands, newest first, one per brand, two at most
  const studies = brandStudies.filter(
    (b) =>
      brandStudyIndexable(b) &&
      b.industry.slug === industry.slug &&
      !cases.some((c) => b.name.toLowerCase().startsWith(c.name.toLowerCase())),
  );
  const filmBrands = new Set<string>();
  const films = [...aiVideos]
    .filter((v) => isLiveAiVideo(v) && v.industry === industry.slug && v.client && !v.concept)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .filter((v) => (filmBrands.has(v.client!) ? false : (filmBrands.add(v.client!), true)))
    .slice(0, 2);
  const entries = [
    ...cases.map(caseEntry),
    ...studies.map(brandEntry),
    ...films.flatMap((v) => filmEntry(v, look.bg, look.fg) ?? []),
  ];
  const hasProof = realCount > 0 || entries.length > 0;
  // websites we built among the covers: they scroll over their stills, one at a time, under one Pause
  const living = entries.some((e) => e.live) || projects.some((p) => liveProject(p));
  const posts = postsForIndustry(industry.slug, 3);
  const personKey = INDUSTRY_PERSON[industry.slug];
  const person = personKey && authors[personKey].page
    ? { href: authors[personKey].url, label: `Meet ${authors[personKey].name}, co-founder` }
    : undefined;
  // a gated (noindex) industry page isn't linked as a neighbour
  const neighbours = neighbourIndustries(industry.slug).filter((n) => isIndexable(n.slug));
  const markets = marketLinks();
  const projectList = industryProjectsJsonLd(industry, projects);

  return (
    <>
      <JsonLd data={projectList ? [industryServiceJsonLd(industry), projectList] : industryServiceJsonLd(industry)} />

      {/* 1 — Hero */}
      <PageHero
        crumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
        ]}
        eyebrow={`${sentenceName(industry.name)} marketing · Kerala & the Gulf`}
        title={heroLines(industry.tagline)}
        size={heroSize(industry.tagline)}
        kicker={industry.h1}
        summary={industry.summary}
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              {lower.length <= 14 ? `Get your ${lower} plan` : "Get your playbook"}
            </Button>
            {hasProof ? (
              <Button href="#work" variant="glass" size="lg">
                See the work
              </Button>
            ) : (
              <Button href={whatsappHref(`marketing for ${inSentence(industry.name)}`)} variant="glass" size="lg">
                <span className="flex items-center gap-2">
                  <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
                </span>
              </Button>
            )}
          </>
        }
      >
        <IndustryCover industry={industry} />
      </PageHero>

      {/* 2 — Challenges */}
      <ChallengeList
        title={`Where ${lower} marketing leaks.`}
        lead={`${numberWord(industry.challenges.length)} problems we plan around before a single rupee or dirham goes into media.`}
        items={industry.challenges}
      />

      {/* 3 — Solutions + service chips */}
      <SolutionGrid
        industry={industry}
        lead={`Each fix maps to a service we run in-house in Calicut for ${brands} in Kerala, across India and in the GCC.`}
      />

      {/* 3a — The kinds of buyer, one block each (only industries that have them) */}
      {industry.buyerSections && <BuyerSections sections={industry.buyerSections} colour={{ bg: look.bg, fg: look.fg }} />}

      {/* 4 — Playbook + benchmark targets */}
      {(industry.playbook.length > 0 || industry.benchmarks.length > 0) && (
        <section className="border-y border-line">
          <div className="container-x section-y">
            <SectionIntro
              label="The playbook"
              title={
                <>
                  {industry.playbook.length > 1 ? `${numberWord(industry.playbook.length)} steps.` : "One plan."}{" "}
                  <span className="whitespace-nowrap text-fg-3">No guesswork.</span>
                </>
              }
              lead={`How a ${lower} engagement runs, from the first brief to revenue you can trace back to a campaign.`}
            />
            <PlaybookTimeline
              steps={industry.playbook.map(({ title, body }) => ({ title, body }))}
              colour={look.bg}
            />
            <Benchmarks stats={industry.benchmarks} name={lower} bg={look.bg} fg={look.fg} />
          </div>
        </section>
      )}

      {/* 5 — Work in this industry (hidden when empty): case studies first,
          then projects. Only real work is called "Proof"; a vertical with
          concepts only says so plainly. */}
      {(projects.length > 0 || entries.length > 0) && (
        <section id="work" className="container-x section-y" data-live-group={living ? "" : undefined}>
          <SectionIntro
            label={hasProof ? "Proof" : "Concepts"}
            title={
              hasProof ? (
                <>
                  {sentenceName(industry.name)} <span className="text-fg-3">work.</span>
                </>
              ) : (
                <>
                  The direction <span className="text-fg-3">we&apos;d take.</span>
                </>
              )
            }
            lead={
              !hasProof
                ? `We haven't published ${lower} client work yet. These concept pieces, each marked "Concept", are ideas for the category, not client results.`
                : entries.length > 0
                  ? hasConcepts
                    ? `Case studies and real Marketlube projects come first; pieces marked "Concept" show the direction we'd take.`
                    : `Case studies and real Marketlube projects for ${brands}.`
                  : hasConcepts
                    ? `Real Marketlube projects come first; pieces marked "Concept" show the direction we'd take.`
                    : `Real Marketlube projects for ${brands}.`
            }
          >
            {/* the living sites' Pause sits on the link's row, at its end (its width reserved from the first paint) */}
            <div className="mt-4 flex items-center justify-between gap-6">
              <TextLink href={`/work?industry=${industry.slug}`}>
                {realCount > 0 ? `All ${lower} work` : "See all our work"}
              </TextLink>
              {living && <LivePause label={`the ${lower} site previews`} />}
            </div>
            {person && <TextLink href={person.href}>{person.label}</TextLink>}
          </SectionIntro>
          <IndustryCases entries={entries} />
          <IndustryWork projects={projects} colour={look.bg} colourInk={look.fg} />
          {living && <LiveStillIsland />}
        </section>
      )}

      {/* 6 — Related reading (skipped when empty) */}
      <ReadingList title={`Reading for ${lower} teams.`} posts={posts} />

      {/* 7 — FAQ + neighbouring industries + markets */}
      {industry.faqs.length > 0 && (
        <section className="container-x section-y border-t border-line">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
              <SectionIntro label="FAQ" title={`${sentenceName(industry.name)} marketing, answered.`} className="mb-0 md:mb-0" />

              {(neighbours.length > 0 || markets.length > 0) && (
                <Reveal delay={0.1} className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
                  {neighbours.length > 0 && (
                    <div>
                      <p className="mb-3 text-[0.8125rem] font-medium text-fg-3">Neighbouring industries</p>
                      <ul className="border-t border-line">
                        {neighbours.map((n) => (
                          <li key={n.slug}>
                            <Link
                              href={`/industries/${n.slug}`}
                              className="group flex min-h-14 items-center gap-3 border-b border-line py-3 [outline-offset:-2px]"
                            >
                              <span
                                aria-hidden
                                className="size-2.5 shrink-0 rounded-[2px]"
                                style={{ backgroundColor: industryLook(n.slug).bg }}
                              />
                              <span className="flex-1 font-medium text-fg">{n.name} marketing</span>
                              <ArrowRight
                                aria-hidden
                                strokeWidth={1.75}
                                className="size-4 shrink-0 text-fg-3 transition-[color,transform] duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1 group-hover:text-fg"
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {markets.length > 0 && (
                    <div>
                      <p className="mb-3 text-[0.8125rem] font-medium text-fg-3">Markets we run it in</p>
                      <ul className="flex flex-wrap gap-x-5">
                        {markets.map((m) => (
                          <li key={m.name}>
                            {m.held ? (
                              // held out of Google (24b-2): the market as plain text, no link
                              <span className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-fg-2">{m.name}</span>
                            ) : (
                              <Link
                                href={m.path}
                                className="inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] font-medium text-fg underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-white"
                              >
                                {m.name}
                              </Link>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Reveal>
              )}
            </div>
            <FAQ items={industry.faqs} />
          </div>
        </section>
      )}

      {/* 8 — CTA */}
      <CTABand
        eyebrow={`${sentenceName(industry.name)} marketing`}
        title={`Let's talk ${lower}.`}
        lead="Tell us about your project, your market and your numbers. A strategist replies within one working day, and after a short call your plan, built on this playbook, follows in writing within 48 hours."
      />
    </>
  );
}
