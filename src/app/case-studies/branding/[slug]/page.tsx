/**
 * /case-studies/branding/[slug] — one brand identity study, told from the
 * brand book (8 sections): hero in the brand's colours → brief + idea →
 * logo → colour + type → system → applications → credits + next brand →
 * CTA. Every book page opens in one lightbox (flip through the book).
 * Honesty lives in src/content/brand-studies.ts: no results or dates, every
 * application captioned as a mockup, Welt International labelled as a
 * proposal and noindex.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BrandApplications } from "@/components/brand-studies/BrandApplications";
import { BrandColourType } from "@/components/brand-studies/BrandColourType";
import { BrandCredits } from "@/components/brand-studies/BrandCredits";
import { BrandHero } from "@/components/brand-studies/BrandHero";
import { BrandLogo } from "@/components/brand-studies/BrandLogo";
import { BrandStory } from "@/components/brand-studies/BrandStory";
import { BrandSystem } from "@/components/brand-studies/BrandSystem";
import { Lightbox } from "@/components/brand-studies/Lightbox";
import { CTABand } from "@/components/sections/CTABand";
import { JsonLd } from "@/components/seo/JsonLd";
import { brandStudies, brandStudyPath, coverOf, getBrandStudy, type BrandPage } from "@/content/brand-studies";
import { getService } from "@/content/services";
import { ORG_ID, SITE_URL, buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return brandStudies.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const b = getBrandStudy(slug);
  if (!b) return {};
  const cover = coverOf(b);
  const meta = buildMetadata({
    title: b.seo.title,
    description: b.seo.description,
    path: brandStudyPath(b.slug),
    noindex: b.noindex,
    type: "article",
  });
  // The share card: the cover as a 1200 × 630 JPEG (scripts/agent-tools/share-cards.mjs).
  // LinkedIn shows no WebP og:image and WhatsApp documents only JPEG and PNG.
  const img = {
    url: `${SITE_URL}/case-studies/og/branding/${b.slug}.jpg`,
    width: 1200,
    height: 630,
    alt: cover.caption,
    type: "image/jpeg",
  };
  meta.openGraph = { ...meta.openGraph, images: [img] };
  meta.twitter = { ...meta.twitter, images: [img] };
  return meta;
}

export default async function BrandStudyPage({ params }: Params) {
  const { slug } = await params;
  const b = getBrandStudy(slug);
  if (!b) notFound();

  const path = brandStudyPath(b.slug);
  const n = brandStudies.findIndex((x) => x.slug === b.slug);
  const next = brandStudies[(n + 1) % brandStudies.length];

  // One lightbox list for the whole page, in book order
  const book = b.pages.filter((p) => !p.hide);
  const at = (p: BrandPage) => book.indexOf(p);
  const cover = coverOf(b);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}${path}#work`,
    name: `${b.name}: ${b.kind.toLowerCase()}`,
    headline: b.seo.title,
    description: b.seo.description,
    url: `${SITE_URL}${path}`,
    genre: b.kind,
    ...(b.proposal ? { creativeWorkStatus: "Proposal" } : {}),
    creator: { "@id": ORG_ID },
    about: { "@type": "Brand", name: b.name },
    image: `${SITE_URL}${cover.src}`,
    ...(b.location ? { locationCreated: { "@type": "Place", name: b.location } } : {}),
    keywords: ["brand identity", b.industry.label, ...(b.location ? [b.location] : [])].join(", "),
    mentions: b.services
      .map((sv) => ({ name: getService(sv)?.name, path: `/services/${sv}` }))
      .filter((x) => x.name)
      .map((x) => ({ "@type": "Service", name: x.name, url: `${SITE_URL}${x.path}` })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <BrandHero b={b} at={at} />
      <BrandStory b={b} at={at} />
      <BrandLogo b={b} at={at} />
      <BrandColourType b={b} at={at} />
      <BrandSystem b={b} at={at} />
      <BrandApplications b={b} at={at} />
      <BrandCredits b={b} next={next} />
      <CTABand
        eyebrow="Your brand next"
        title={b.proposal ? "Want a direction like this for your brand?" : "Want a brand that works this hard?"}
        lead="Tell us what you sell and who has to trust it. We'll come back with the direction, the system and every place it has to work, from the sign to the social feed."
        hideClients={[b.name]}
      />
      <Lightbox
        label={`${b.name}: book pages`}
        items={book.map((p) => ({ src: p.src, width: p.width, height: p.height, caption: p.caption }))}
      />
    </>
  );
}
