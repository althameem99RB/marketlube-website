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
import { CvDefer } from "@/components/case-studies/CvDefer";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudies, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { isCaseStudyLinkable } from "@/components/case-studies/linkable";
import { getService } from "@/content/services";
import { SITE_URL, articleJsonLd, buildMetadata, caseStudySoftwareLd } from "@/lib/seo";
import { caseStudyVideoObjects } from "@/lib/video-objects";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

/**
 * A real capture or a frame from our own film, never a stock photo, may be
 * the share image. `share` replaces the hero when the hero isn't ours to
 * show (VONA's hero is vonasod.com, VONA's own site; Hiline's and Big Deals'
 * are the clients' own reels).
 */
const heroImage = (cs: CaseStudy) =>
  cs.share ? `${SITE_URL}${cs.share.src}` : cs.hero.kind === "photo" ? undefined : `${SITE_URL}${cs.hero.src}`;

/**
 * The share card: the same hero, cropped to 1200 × 630 as a JPEG
 * (public/case-studies/og/<slug>.jpg, made with sharp from the hero at its
 * own crop position), or the study's own `share` card. LinkedIn's and
 * WhatsApp's scrapers are where WebP cards most often come out blank, and
 * the founder shares these pages there. A new study with a real hero needs
 * its JPEG made the same way (scripts/agent-tools/share-cards.mjs --crop).
 */
const shareImage = (cs: CaseStudy) =>
  cs.share
    ? `${SITE_URL}${cs.share.src}`
    : cs.hero.kind === "photo"
      ? undefined
      : `${SITE_URL}/case-studies/og/${cs.slug}.jpg`;

/**
 * The client as a full JSON-LD node (VONA: EducationalOrganization) when the
 * content gives one: only facts the client publishes, never ratings or
 * offers. The @id sits on our page, so it never claims to be the client's
 * own entity id.
 */
function clientNode(cs: CaseStudy, path: string): Record<string, unknown> | undefined {
  const e = cs.entity;
  if (!e) return undefined;
  return {
    "@type": e.type,
    "@id": `${SITE_URL}${path}#client`,
    name: cs.org,
    ...(e.legalName ? { legalName: e.legalName } : {}),
    ...(e.alternateName?.length ? { alternateName: e.alternateName } : {}),
    // the client's own site (Big Deals: bigdeals.pro), even when the page links its Instagram
    url: e.url ?? cs.url,
    ...(e.slogan ? { slogan: e.slogan } : {}),
    ...(e.sameAs?.length ? { sameAs: e.sameAs } : {}),
    ...(e.address
      ? {
          address: {
            "@type": "PostalAddress",
            ...(e.address.street ? { streetAddress: e.address.street } : {}),
            addressLocality: e.address.locality,
            addressRegion: e.address.region,
            ...(e.address.postalCode ? { postalCode: e.address.postalCode } : {}),
            addressCountry: e.address.country,
          },
        }
      : {}),
    ...(e.founders?.length ? { founder: e.founders.map((name) => ({ "@type": "Organization", name })) } : {}),
    ...(e.foundingDate ? { foundingDate: e.foundingDate } : {}),
    ...(e.parent ? { parentOrganization: { "@type": "Organization", name: e.parent } } : {}),
  };
}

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
  const image = shareImage(cs);
  if (image) {
    const img = { url: image, width: 1200, height: 630, alt: cs.share?.alt ?? cs.hero.alt, type: "image/jpeg" };
    meta.openGraph = { ...meta.openGraph, images: [img] };
    meta.twitter = { ...meta.twitter, images: [img] };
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

  // whole films (Bosq) as VideoObjects: src/lib/video-objects.ts, which also feeds the video sitemap
  const films = caseStudyVideoObjects(cs, path);
  // The product (Xale): its entity lives on xale.in, so the Article only points at it (`about`: the reference,
  // by the @id xale.in declares) and the page emits no SoftwareApplication of its own for it. A product with
  // another home keeps its full node (src/lib/seo.ts caseStudySoftwareLd)
  const product = caseStudySoftwareLd({ software: cs.software, url: cs.url, description: cs.oneLiner, image });
  const jsonLd: object[] = [
    {
      ...articleJsonLd({
        headline: `${cs.name}: ${cs.tagline}`,
        description: cs.seo.description,
        path,
        datePublished: cs.published,
        dateModified: cs.modified,
        aboutName: cs.org,
        about: product.about ?? clientNode(cs, path),
        mentionServices: cs.services
          .map((s) => ({ name: getService(s)?.name ?? "", path: `/services/${s}` }))
          .filter((s) => s.name),
      }),
      ...(image ? { image } : {}),
      ...(films.length ? { video: films.map((f) => ({ "@id": f["@id"] })) } : {}),
    },
    ...films,
  ];
  if (product.node) jsonLd.push(product.node);

  return (
    <>
      <JsonLd data={jsonLd} />
      {/* phones, first load: the story blocks and the sections after it render as they near the screen */}
      <CvDefer />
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
      {/* the page's own client never shows in its closing card; ReelsBuddy never shows in any (CTABand, SITEWIDE_HIDDEN).
          A study may send its buyers elsewhere (Xale: xale.in first, the platform chapter second, no Marketlube
          promise line or asking tile; cta.href, label, secondaryHref, secondaryLabel, handoff in case-studies.ts). */}
      <CTABand
        eyebrow={cs.cta.eyebrow}
        title={cs.cta.title}
        lead={cs.cta.lead}
        href={cs.cta.href}
        label={cs.cta.label}
        secondaryHref={cs.cta.secondaryHref}
        secondaryLabel={cs.cta.secondaryLabel}
        handoff={cs.cta.handoff}
        hideClients={[...new Set([cs.name, cs.org])]}
      />
    </>
  );
}
