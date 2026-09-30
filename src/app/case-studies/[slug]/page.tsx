/**
 * /case-studies/[slug] — one long-form story (≤ 7 sections):
 * hero (crumbs + H1 + work wall) → used by (products with `usedBy`, e.g.
 * Xale) → chapters → internal tools (ReelsBuddy)
 * → proof (rankings + counts) → UAE presence (ZAJEL) → delivered + credits
 * → CTA. Honesty lives in the content file: checked vs reported rankings,
 * sourced + dated counts, ZAJEL noindex until the client signs off.
 * Below lg a sticky chapter chip rail (ChapterRail) runs from the story to
 * the credits; it takes no space in the flow (mobile plan §6).
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseChapters, chapterId } from "@/components/case-studies/CaseChapters";
import { ChapterRail, type ChapterLink } from "@/components/case-studies/ChapterRail";
import { CaseCredits } from "@/components/case-studies/CaseCredits";
import { CaseHero } from "@/components/case-studies/CaseHero";
import { CasePresence } from "@/components/case-studies/CasePresence";
import { CaseProof } from "@/components/case-studies/CaseProof";
import { CaseTools } from "@/components/case-studies/CaseTools";
import { CaseUsedBy } from "@/components/case-studies/CaseUsedBy";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { getService } from "@/content/services";
import { SITE_URL, articleJsonLd, buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

const heroImage = (cs: CaseStudy) =>
  cs.hero.kind === "screenshot" ? `${SITE_URL}${cs.hero.src}` : undefined;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  const meta = buildMetadata({
    title: cs.seo.title,
    description: cs.seo.description,
    path: `/case-studies/${cs.slug}`,
    noindex: cs.noindex,
    type: "article",
  });
  const image = heroImage(cs);
  if (image) {
    const img = { url: image, width: cs.hero.width, height: cs.hero.height, alt: cs.hero.alt };
    meta.openGraph = { ...meta.openGraph, images: [img] };
    meta.twitter = { ...meta.twitter, images: [image] };
  }
  return meta;
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const path = `/case-studies/${cs.slug}`;
  // "Next story": the following story the site may link to (live: ZAJEL is skipped until permitted)
  const at = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = [...caseStudies.slice(at + 1), ...caseStudies.slice(0, at)].find((c) => isCaseStudyLinkable(c.slug)) ?? cs;
  const hasProof = cs.rankings.length > 0 || !!cs.stats?.length;
  const image = heroImage(cs);

  // Phone chapter rail: the story's chapters, then the sections after it
  const rail: ChapterLink[] = [
    ...cs.chapters.map((c) => ({ id: chapterId(c), label: c.eyebrow })),
    ...(cs.tools ? [{ id: "tools", label: cs.tools.nav ?? "Tools" }] : []),
    ...(hasProof ? [{ id: "proof", label: "Proof" }] : []),
    ...(cs.presence ? [{ id: "presence", label: "UAE presence" }] : []),
    { id: "credits", label: cs.features ? (/inside/i.test(cs.features.title) ? "Inside" : "Delivered") : "Credits" },
  ];

  const jsonLd: object[] = [
    {
      ...articleJsonLd({
        headline: `${cs.name}: ${cs.tagline}`,
        description: cs.seo.description,
        path,
        datePublished: cs.published,
        dateModified: cs.modified,
        aboutName: cs.org,
        mentionServices: cs.services
          .map((s) => ({ name: getService(s)?.name ?? "", path: `/services/${s}` }))
          .filter((s) => s.name),
      }),
      ...(image ? { image } : {}),
    },
  ];
  if (cs.software) {
    // Describes the product as published on its own site — no offers or ratings
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: cs.software.name,
      applicationCategory: cs.software.category,
      operatingSystem: cs.software.os,
      url: cs.url,
      description: cs.oneLiner,
      publisher: { "@type": "Organization", name: cs.software.publisher },
      ...(image ? { image } : {}),
    });
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <CaseHero cs={cs} hasProof={hasProof} />
      {cs.usedBy?.length ? <CaseUsedBy cs={cs} orgs={cs.usedBy} /> : null}
      <div className="relative">
        <ChapterRail items={rail} label={`${cs.name}: chapters`} />
        <CaseChapters cs={cs} />
        {cs.tools ? <CaseTools cs={cs} tools={cs.tools} /> : null}
        <CaseProof cs={cs} />
        {cs.presence ? <CasePresence cs={cs} presence={cs.presence} /> : null}
        <CaseCredits cs={cs} next={next} />
      </div>
      <CTABand eyebrow={cs.cta.eyebrow} title={cs.cta.title} lead={cs.cta.lead} />
    </>
  );
}
