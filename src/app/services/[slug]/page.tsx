/**
 * /services/[slug] — service detail, art direction v3 (natural, not AI),
 * ≤ 8 sections:
 * 1 hero — poster tagline + keyword kicker inside the H1, then a work wall
 *   of real creatives for this discipline with one flat colour word tile
 * 2 overview — hook statement, intro, targets on a cream block, tools
 * 3 what's included — hairline list beside a sticky real-work gallery
 * 4 process — full-bleed band in the service's colour
 * 5 proof — case study, tagged real work, industries (e-commerce: the
 *   "Stores we've built" showcase at #stores, then its industry links)
 * 6 related reading (only when posts exist; the blog's PostGrid: list rows
 *   on phones, the 2/3-column card grid from sm)
 * 7 FAQ + services that pair well
 * 8 CTA
 * Renders any service in services.ts (looks/meta fall back per pillar).
 * JSON-LD: Service (+ OfferCatalog of the deliverables), BreadcrumbList
 * (PageHero), FAQPage (FAQ).
 */
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "@/components/ui/IntentLink";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/Icon";
import { PostGrid } from "@/app/blog/_components/PostGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroWall } from "@/app/services/_components/HeroWall";
import { lookFor } from "@/app/services/_components/looks";
import { ServiceOverview } from "@/app/services/_components/ServiceOverview";
import { Included } from "@/app/services/_components/Included";
import { ProcessBand } from "@/app/services/_components/ProcessBand";
import { ServiceWork } from "@/app/services/_components/ServiceWork";
import { ServiceFaq } from "@/app/services/_components/ServiceFaq";
import { EcommerceShowcase } from "@/components/showcase/EcommerceShowcase";
import { realStores } from "@/content/showcase/ecommerce";
import { BrandStudiesStrip } from "@/components/brand-studies/BrandStudiesStrip";
import { brandStudies } from "@/content/brand-studies";
import { getService, services } from "@/content/services";
import { pillars, site } from "@/content/site";
import type { Service } from "@/content/types";
import { postsForService } from "@/lib/blog";
import { buildMetadata, serviceJsonLd, SITE_URL } from "@/lib/seo";
import { serviceIndexable } from "@/lib/gates";
import { cn } from "@/lib/cn";
import { whatsappHref } from "@/lib/whatsapp";
import { inSentence } from "@/lib/lower";

type Params = { slug: string };

// true, not false: the publish tick revalidates this page (revalidatePath), and a self-hosted server
// answers 404 for a revalidated path of a dynamicParams = false route (NoFallbackError). Unknown slugs
// still 404 through notFound() below.
export const dynamicParams = true;
// hourly: the related reading picks up a scheduled post on its day (src/lib/publish.ts)
export const revalidate = 3600;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    ...buildMetadata({
      title: service.title,
      description: service.metaDescription,
      path: `/services/${service.slug}`,
      // keyword part > 47ch would push the suffixed title past 60
      absoluteTitle: service.title.length > 47,
      // gated pillars (app development) render but stay noindex until their proof exists (BRIEF A11)
      noindex: !serviceIndexable(service),
    }),
    keywords: [service.keyword],
  };
}

const CTA: Record<Service["pillar"], string> = {
  grow: "Let's grow what works.",
  brand: "Let's build the brand.",
  build: "Let's build it right.",
};

function serviceSchema(service: Service) {
  const path = `/services/${service.slug}`;
  return {
    ...serviceJsonLd({ name: service.name, description: service.summary, path }),
    "@id": `${SITE_URL}${path}#service`,
    alternateName: service.keyword,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${service.name}: what's included`,
      itemListElement: service.deliverables.map((d) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: d.title, description: d.body },
      })),
    },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const pillar = pillars[service.pillar];
  const look = lookFor(service);
  const posts = postsForService(service.slug, 3);

  return (
    <>
      <JsonLd data={serviceSchema(service)} />

      {/* 1 — Hero + work wall */}
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        eyebrow={`${pillar.label} · ${look.blurb ?? pillar.blurb}`}
        title={[service.tagline]}
        kicker={service.h1}
        size="poster"
        summary={<p>{service.summary}</p>}
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Start a project
            </Button>
            <Button href={whatsappHref(inSentence(service.name))} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
              </span>
            </Button>
          </>
        }
      >
        <div className="container-x hero-fade" style={{ "--d": "0.55s" } as CSSProperties}>
          <HeroWall look={look} />
        </div>
      </PageHero>

      {/* 2 — Overview + targets + tools */}
      <ServiceOverview service={service} look={look} />

      {/* 3 — What's included */}
      <Included service={service} look={look} />

      {/* 4 — Process */}
      <ProcessBand steps={service.process} look={look} />

      {/* 5 — Proof + industries (e-commerce: the live stores showcase) */}
      {service.slug === "ecommerce-development" ? (
        <>
          <EcommerceShowcase id="stores" />
          {/* every store card links its own project page (showcase patch); the row names the rest */}
          <ServiceWork service={service} linksOnly skipHrefs={realStores.flatMap((st) => (st.href ? [st.href] : []))} />
        </>
      ) : (
        <ServiceWork
          service={service}
          // the person page is linked from /services/seo (BRIEF A3); no expertise claim until rankingProof
          person={service.slug === "seo" ? { href: "/people/althameem-ali", label: "Meet Althameem Ali, co-founder" } : undefined}
        />
      )}

      {/* 5b — Brand identity studies (branding, and packaging when a study features it) */}
      {(service.slug === "branding" ||
        (service.slug === "packaging-design" && brandStudies.some((b) => b.services.includes("packaging-design")))) && (
        <BrandStudiesStrip />
      )}

      {/* 6 — Related reading (only when posts exist) */}
      {posts.length > 0 && (
        <section aria-labelledby="reading-title" className="container-x section-y-tight">
          <div className="flex flex-col gap-4 border-t border-line pt-8 md:flex-row md:items-baseline md:justify-between md:gap-10">
            <h2 id="reading-title" className="text-h2 text-fg">
              Read this <span className="text-fg-3">before you brief us.</span>
            </h2>
            <Link
              href="/blog"
              className="group/rr inline-flex min-h-11 shrink-0 items-center gap-2 text-[1rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300"
            >
              All articles
              <span aria-hidden className="inline-block transition-transform duration-hover-move ease-hover group-hover/rr:translate-x-1">
                →
              </span>
            </Link>
          </div>
          {/* One DOM, the blog's own list (as on an article's "Keep reading"): phones get
              compact rows (copy left, an 88 px cover right, a hairline under each), so all
              the titles show at once; from sm the same 2/3-column card grid as before
              (one post: a single card, two: two columns at lg). */}
          <PostGrid
            posts={posts}
            className={cn(
              "mt-6 sm:mt-8 md:mt-10",
              posts.length === 1 && "max-w-[640px] sm:grid-cols-1 lg:grid-cols-1",
              posts.length === 2 && "lg:grid-cols-2",
            )}
          />
        </section>
      )}

      {/* 7 — FAQ + related services */}
      <ServiceFaq service={service} />

      {/* 8 — CTA */}
      <CTABand title={CTA[service.pillar]} />
    </>
  );
}
