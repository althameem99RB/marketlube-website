/**
 * /services/[slug] — service detail, art direction v3 (natural, not AI),
 * ≤ 8 sections:
 * 1 hero — poster tagline + keyword kicker inside the H1, then a work wall
 *   of real creatives for this discipline with one flat colour word tile
 * 2 overview — hook statement, intro, targets on a cream block, tools
 * 3 what's included — hairline list beside a sticky real-work gallery
 * 4 process — full-bleed band in the service's colour
 * 5 proof — case study, tagged real work, industries (e-commerce: the
 *   "Stores we've built" showcase at #stores, then its industry links);
 *   5a, on the video and social pillars, the Calicut and Malabar clients
 *   (Service.localProof, SpiderWorks plan 24b-7 and 24b-8)
 * 6 related reading (only when posts exist; the blog's PostGrid: list rows
 *   on phones, the 2/3-column card grid from sm)
 * 7 FAQ + services that pair well
 * 8 CTA
 * Renders any service in services.ts (looks/meta fall back per pillar).
 * JSON-LD: Service (+ OfferCatalog of the deliverables), BreadcrumbList
 * (PageHero), FAQPage (FAQ). Push 25: a service with `priceIds` offers
 * each of those IT prices in INR and AED (src/lib/offers.ts), and one with
 * a hero `sample` shows its labelled sample screen in the art slot instead
 * of the work wall (src/components/art/SampleScreen.tsx).
 * A service with a published price (`pricing`: release 16, SaaS explainer
 * videos) gets the price line and a WhatsApp-first pair of buttons in the
 * hero, the #pricing block and two Offers (INR, AED) on its Service. SaaS
 * explainer videos also show their films first: the #videos showcase, then
 * #pricing, the usual sections and the proof as a row of links (as
 * e-commerce's #stores), with one VideoObject per film that plays in full.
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
import { HeroMoreLinks } from "@/components/sections/HeroMoreLinks";

/** The video services: their heroes link every video too (/videos), beside All works (founder, 18 Nov 2026) */
const VIDEO_SERVICES = new Set<string>(["video-production", "ai-video-production", "saas-explainer-videos"]);
import { lookFor } from "@/app/services/_components/looks";
import { ServiceOverview } from "@/app/services/_components/ServiceOverview";
import { Included } from "@/app/services/_components/Included";
import { ProcessBand } from "@/app/services/_components/ProcessBand";
import { ServiceWork } from "@/app/services/_components/ServiceWork";
import { LocalProof } from "@/app/services/_components/LocalProof";
import { ServiceFaq } from "@/app/services/_components/ServiceFaq";
import { EcommerceShowcase } from "@/components/showcase/EcommerceShowcase";
import { SaasVideoShowcase } from "@/components/showcase/SaasVideoShowcase";
import { PriceBlock, packTopic } from "@/app/services/_components/PriceBlock";
import { realStores } from "@/content/showcase/ecommerce";
import { saasVideos } from "@/content/showcase/saas-videos";
import { BrandStudiesStrip } from "@/components/brand-studies/BrandStudiesStrip";
import { brandStudies } from "@/content/brand-studies";
import { getService, services } from "@/content/services";
import { authors, pillars, site, type AuthorKey } from "@/content/site";
import type { Service, ServiceSlug } from "@/content/types";
import { postsForService } from "@/lib/blog";
import { buildMetadata, serviceJsonLd, serviceOffersJsonLd, SITE_URL } from "@/lib/seo";
import { serviceOffers } from "@/lib/offers";
import { SampleScreen } from "@/components/art/SampleScreen";
import { serviceVideoObjects } from "@/lib/video-objects";
import { aed, countWord, inr } from "@/lib/price";
import { serviceIndexable } from "@/lib/gates";
import { cn } from "@/lib/cn";
import { whatsappHref } from "@/lib/whatsapp";
import { inSentence } from "@/lib/lower";

type Params = { slug: string };

/**
 * The co-founder each service page introduces under its proof heading
 * (consultant spec §7.4: "Meet <name>, co-founder", to the person page):
 * Althameem Ali for search, AI, systems, software and the web; Fidal P for
 * marketing, social, brand, packaging and video.
 */
const SERVICE_PERSON: Partial<Record<ServiceSlug, AuthorKey>> = {
  seo: "althameem-ali",
  "ai-automation": "althameem-ali",
  "crm-development": "althameem-ali",
  "custom-software-development": "althameem-ali",
  "erp-development": "althameem-ali",
  "ecommerce-development": "althameem-ali",
  "web-development": "althameem-ali",
  "ui-ux-design": "althameem-ali",
  "it-support": "althameem-ali",
  "app-development": "althameem-ali",
  "performance-marketing": "fidal-p",
  "social-media-marketing": "fidal-p",
  branding: "fidal-p",
  "packaging-design": "fidal-p",
  "video-production": "fidal-p",
  "ai-video-production": "fidal-p",
  "saas-explainer-videos": "fidal-p",
};

function servicePerson(slug: string) {
  const key = SERVICE_PERSON[slug as ServiceSlug];
  const a = key ? authors[key] : undefined;
  return a?.page ? { href: a.url, label: `Meet ${a.name}, co-founder` } : undefined;
}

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
  const pricing = service.pricing;
  // the published "from" prices: the SaaS pack (seo.ts), then the IT price list's rows this page prints
  // (src/lib/offers.ts, from src/content/prices.ts: INR for India and AED for the UAE, as its cost FAQ says them)
  const offers = [
    ...(pricing
      ? serviceOffersJsonLd({
          path,
          offerName: `${pricing.name}: ${countWord(pricing.units)} ${inSentence(service.name)}`,
          pricing,
        })
      : []),
    ...serviceOffers(service),
  ];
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
    // the published "from" prices, the same numbers the page prints (the SaaS #pricing block, an IT cost FAQ)
    ...(offers.length ? { offers } : {}),
  };
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const pillar = pillars[service.pillar];
  const look = lookFor(service);
  const posts = postsForService(service.slug, 3);
  const pricing = service.pricing;
  const saas = service.slug === "saas-explainer-videos";
  // the Xale product films on the SaaS page (src/lib/video-objects.ts, which also feeds the video sitemap)
  const films = serviceVideoObjects(service.slug);

  return (
    <>
      <JsonLd data={films.length ? [serviceSchema(service), ...films] : serviceSchema(service)} />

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
        // a published price: from md too, the price line and the buttons come before the capsule (first laptop screen)
        actionsFirst={Boolean(pricing)}
        actions={
          pricing ? (
            // a published price: the price line in the first phone screen, then WhatsApp first with the pack message
            <>
              <p className="w-full text-pretty">
                <span className="block text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] font-semibold leading-tight tracking-[-0.02em] text-fg">
                  {cap(countWord(pricing.units))} {pricing.unitName} from {inr(pricing.from.inr)}
                </span>
                <span className="mt-1.5 block text-[0.9375rem] leading-snug text-fg-2">
                  From {aed(pricing.from.aed)} in the UAE and GCC. Lengths, formats and dates are agreed in your brief.
                </span>
              </p>
              <Button href={whatsappHref(packTopic(service, pricing))} size="lg" data-track-location="hero">
                <span className="flex items-center gap-2">
                  <SocialIcon name="whatsapp" className="size-4" /> Book the {pricing.units}-video pack
                </span>
              </Button>
              {saas ? (
                <Button href="#videos" variant="glass" size="lg">
                  Watch the {saasVideos.length} videos
                </Button>
              ) : (
                <Button href="/contact" variant="glass" size="lg" arrow>
                  Start a project
                </Button>
              )}
              <HeroMoreLinks videos={VIDEO_SERVICES.has(service.slug)} />
            </>
          ) : (
            <>
              <Button href="/contact" size="lg" arrow>
                Start a project
              </Button>
              <Button href={whatsappHref(inSentence(service.name))} variant="glass" size="lg">
                <span className="flex items-center gap-2">
                  <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
                </span>
              </Button>
              <HeroMoreLinks videos={VIDEO_SERVICES.has(service.slug)} />
            </>
          )
        }
      >
        {/* push 25: a labelled sample screen in the art slot (the ERP and app pages), else the work wall, whose
            chips and captions name other pages' work (the sibling-overlap lint leaves them out) */}
        {service.sample?.placement === "hero" ? (
          <div className="container-x hero-fade" style={{ "--d": "0.55s" } as CSSProperties}>
            <SampleScreen sample={service.sample} placement="hero" />
          </div>
        ) : (
          <div className="container-x hero-fade" style={{ "--d": "0.55s" } as CSSProperties} data-lint-template="">
            <HeroWall look={look} />
          </div>
        )}
      </PageHero>

      {/* SaaS explainer videos: the films first (proof before prose), then the price */}
      {saas && (
        <SaasVideoShowcase
          id="videos"
          priceLine={pricing ? `${cap(countWord(pricing.units))} like these start at ${inr(pricing.from.inr)}.` : undefined}
        />
      )}
      {pricing && <PriceBlock service={service} pricing={pricing} look={look} />}

      {/* 2 — Overview + targets + tools */}
      <ServiceOverview service={service} look={look} />

      {/* 3 — What's included */}
      <Included service={service} look={look} />

      {/* 4 — Process */}
      <ProcessBand steps={service.process} look={look} />

      {/* 5 — Proof + industries (e-commerce: the live stores showcase; SaaS videos: the showcase above) */}
      {service.slug === "ecommerce-development" ? (
        <>
          <EcommerceShowcase id="stores" />
          {/* every store card links its own project page (showcase patch); the row names the rest */}
          <ServiceWork
            service={service}
            linksOnly
            skipHrefs={realStores.flatMap((st) => (st.href ? [st.href] : []))}
            person={servicePerson(service.slug)}
          />
        </>
      ) : saas ? (
        <ServiceWork service={service} linksOnly person={servicePerson(service.slug)} />
      ) : (
        <ServiceWork service={service} person={servicePerson(service.slug)} />
      )}

      {/* 5a — Calicut and Malabar proof (video and social; SpiderWorks plan 24b-7, 24b-8) */}
      <LocalProof service={service} />

      {/* 5b — Brand identity studies (branding, and packaging when a study features it) */}
      {(service.slug === "branding" ||
        (service.slug === "packaging-design" && brandStudies.some((b) => b.services.includes("packaging-design")))) && (
        <BrandStudiesStrip />
      )}

      {/* 6 — Related reading (only when posts exist) */}
      {posts.length > 0 && (
        // the posts' own titles and descriptions: the sibling-overlap lint leaves them out
        <section aria-labelledby="reading-title" data-lint-template="" className="container-x section-y-tight">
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

      {/* 7 — FAQ + related services. SaaS explainer videos: on phones the questions after the sixth fold behind one
          "More questions" row (MOBILE-DESIGN-PLAN §3.3, a service page within 10.5 screens at 390; push 24b verify
          round 2 measured 10.65 with the price block folded). Fold, never delete: all nine stay in the HTML, and
          from sm the list shows as before. */}
      <ServiceFaq service={service} phoneFoldAfter={saas ? 6 : undefined} />

      {/* 8 — CTA (a published price: the pack's own WhatsApp message, line and brief form, as in the hero and #pricing) */}
      <CTABand
        title={saas ? "Let's show your product working." : CTA[service.pillar]}
        {...(pricing
          ? {
              lead: `${cap(countWord(pricing.units))} ${pricing.unitName} from ${inr(pricing.from.inr)}, or from ${aed(pricing.from.aed)} in the UAE and GCC, with lengths, formats and dates agreed in your brief. Tell us about your product and a strategist replies within one working day.`,
              whatsappTopic: packTopic(service, pricing),
              contactHref: `/contact?need=${service.pillar}`,
            }
          : {})}
      />
    </>
  );
}
