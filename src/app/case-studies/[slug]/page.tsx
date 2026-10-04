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
import { ORG_ID, SITE_URL, articleJsonLd, buildMetadata, isoDate } from "@/lib/seo";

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

/** seconds → ISO 8601 duration (22 → "PT22S", 75 → "PT1M15S") */
const isoDuration = (sec: number) => {
  const m = Math.floor(sec / 60);
  const r = Math.round(sec % 60);
  return `PT${m ? `${m}M` : ""}${r || !m ? `${r}S` : ""}`;
};

/**
 * VideoObject for each whole film that plays on the page (chapter `films`
 * with `full`: Bosq). Muted previews and ad cuts never get one (PRACTICES
 * §3): only a film a visitor can watch in full, with its real length and
 * first public upload date. The page's Article lists them as its `video`.
 */
function filmNodes(cs: CaseStudy, path: string): Record<string, unknown>[] {
  return cs.chapters
    .flatMap((c) => c.films?.items ?? [])
    .flatMap((r, n) =>
      r.full
        ? [
            {
              "@context": "https://schema.org",
              "@type": "VideoObject",
              "@id": `${SITE_URL}${path}#film-${n + 1}`,
              name: `${cs.name}: ${r.title}`,
              description: r.caption,
              thumbnailUrl: `${SITE_URL}${r.poster}`,
              contentUrl: r.full.src,
              uploadDate: isoDate(r.full.uploadDate),
              duration: isoDuration(r.full.seconds),
              width: r.full.width,
              height: r.full.height,
              creator: { "@id": ORG_ID },
              ...(cs.entity ? { about: { "@id": `${SITE_URL}${path}#client` } } : {}),
              inLanguage: "en-IN",
            },
          ]
        : [],
    );
}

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

  const films = filmNodes(cs, path);
  const jsonLd: object[] = [
    {
      ...articleJsonLd({
        headline: `${cs.name}: ${cs.tagline}`,
        description: cs.seo.description,
        path,
        datePublished: cs.published,
        dateModified: cs.modified,
        aboutName: cs.org,
        about: clientNode(cs, path),
        mentionServices: cs.services
          .map((s) => ({ name: getService(s)?.name ?? "", path: `/services/${s}` }))
          .filter((s) => s.name),
      }),
      ...(image ? { image } : {}),
      ...(films.length ? { video: films.map((f) => ({ "@id": f["@id"] })) } : {}),
    },
    ...films,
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
      {/* the page's own client never shows in its closing card; ReelsBuddy never shows in any (CTABand, SITEWIDE_HIDDEN) */}
      <CTABand
        eyebrow={cs.cta.eyebrow}
        title={cs.cta.title}
        lead={cs.cta.lead}
        hideClients={[...new Set([cs.name, cs.org])]}
      />
    </>
  );
}
