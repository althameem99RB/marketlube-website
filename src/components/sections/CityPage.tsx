/**
 * City-service page template (SEO-BUILD-BRIEF A13, SEO-KEYWORDS §1.3): one
 * service in one city, at the root (/web-design-company-calicut), from
 * src/content/city-pages.ts. The market pages' pattern (content file, a thin
 * route file, one template, a share card, the locations sitemap behind a
 * proof gate), cut for one service: v3 "natural, not AI", real captures of
 * the sites we made for clients here, flat colour blocks, editorial type.
 *   1 hero: tagline + the keyword kicker inside the H1, the answer capsule,
 *     a curated wall of the local sites we made (each captioned with its
 *     client and what we did; the city as the colour tile's word)
 *   2 the buyer's question (H2), the intro and three local notes (H3)
 *   3 proof: the local case studies, each card the client's place as its
 *     case study prints it, what we did and one line, linking the case
 *     study; then the pillar link and the industries (indexable only)
 *   4 the process band, in the pillar's colour
 *   5 why us
 *   6 FAQ beside the office: the one NAP, hours, map, call and WhatsApp
 *   7 CTA
 * Phones: the notes and the reasons are title rows (Disclosure, open from
 * md), the proof cards stack; every word and link stays in the server HTML.
 * Schema: Service (areaServed the City in its State and Country, provider
 * the layout graph's /#organization), BreadcrumbList (PageHero), FAQPage
 * (informational answers only, FAQ). The office itself is the layout's
 * /#localbusiness node, never repeated here.
 * Robots and the sitemap follow one gate (gates.ts cityPageIndexable): below
 * three counted local proofs the page renders noindex.
 */
import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import type { CityPage, CityProof, Industry } from "@/content/types";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { officeHours } from "@/components/sections/LocationPage";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/Icon";
import { FAQ } from "@/components/ui/FAQ";
import { Disclosure } from "@/components/ui/Disclosure";
import { LinkedText } from "@/components/ui/LinkedText";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroWall } from "@/app/services/_components/HeroWall";
import { ProcessBand } from "@/app/services/_components/ProcessBand";
import { lookFor, type Look, type Pic } from "@/app/services/_components/looks";
import { getCityPage } from "@/content/city-pages";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { getCaseStudy } from "@/content/case-studies";
import { site } from "@/content/site";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { cityPageIndexable, cityPageProof, industryIndexable } from "@/lib/gates";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

/* ———————————————————————— Metadata and schema ———————————————————————— */

/** Robots follow the page's proof gate; the title takes " | Marketlube" while it fits (≤ 47) */
export function cityPageMetadata(slug: string): Metadata {
  const page = getCityPage(slug);
  if (!page) return {};
  return {
    ...buildMetadata({
      title: page.title,
      absoluteTitle: page.title.length > 47,
      description: page.metaDescription,
      path: `/${page.slug}`,
      noindex: !cityPageIndexable(page),
    }),
    keywords: [page.keyword],
  };
}

function cityServiceJsonLd(page: CityPage, serviceName: string) {
  const url = `${SITE_URL}/${page.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.title,
    alternateName: page.keyword,
    serviceType: serviceName,
    description: page.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    // the official name first, as the office's NAP writes it ("Kozhikode"), the everyday one as its alternate
    areaServed: {
      "@type": "City",
      name: page.cityAlt ?? page.city,
      ...(page.cityAlt ? { alternateName: page.city } : {}),
      containedInPlace: { "@type": "State", name: page.region, containedInPlace: { "@type": "Country", name: page.country } },
    },
  };
}

/* ———————————————————————— The hero wall ———————————————————————— */

const WORD: Pic = { kind: "word" };

/**
 * The hero wall per page, wide · square · tall · tall (HeroWall's slots): the
 * local sites we made, each captioned "Client · what we did" in the case
 * study's own words. A page without one shows its pillar's wall.
 */
const WALLS: Record<string, Look["wall"]> = {
  "web-design-company-calicut": [
    {
      kind: "file",
      src: "/case-studies/luxart/luxart-site-home-1440.webp",
      alt: "Luxart Builders website home page on desktop: Premium Housing at not so premium pricing",
      client: "Luxart Builders",
      what: "website we designed and built",
      position: "0% 0%",
    },
    {
      kind: "file",
      src: "/case-studies/hiline/hiline-first-site-laptop-square.webp",
      alt: "Hiline's first website on a laptop, from our portfolio: Your Dream Place over a white villa at dusk",
      client: "Hiline Developers",
      what: "first website we designed and built",
      position: "50% 50%",
    },
    WORD,
    {
      kind: "file",
      src: "/case-studies/skymark/site-home-mobile.webp",
      alt: "The skymark.in home page on a phone: Your trusted study abroad partner",
      client: "Skymark Education",
      what: "website we designed, on a phone",
      position: "50% 0%",
    },
  ],
};

/** The pillar's look with this page's wall and the city as the tile word; no feed (the curated wall, captioned) */
function cityLook(page: CityPage, base: Look): Look {
  return { ...base, word: page.city.toLowerCase(), wall: WALLS[page.slug] ?? base.wall, slug: undefined, name: page.navLabel };
}

/* ———————————————————————— Template ———————————————————————— */

const LINK =
  "group/lk inline-flex min-h-11 items-center gap-1.5 text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";

export function CityServicePage({ page }: { page: CityPage }) {
  const service = getService(page.service);
  const base = service ? lookFor(service) : undefined;
  const look = service && base ? cityLook(page, base) : undefined;
  // only the rows the gate counts are shown as local proof: a row that stops counting leaves the page too
  const proof = cityPageProof(page);
  const industries = page.industries.filter((i) => industryIndexable(i)).flatMap((i) => getIndustry(i) ?? []);
  const paragraphs = page.intro.split(/\n\n+/).filter(Boolean);
  const topic = `a website (${page.navLabel.replace(/^Web design in /i, "")})`;

  return (
    <>
      {service && <JsonLd data={cityServiceJsonLd(page, service.name)} />}

      {/* 1 — Hero: tagline + keyword H1, then the local sites we made */}
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          ...(service ? [{ name: service.name, path: `/services/${service.slug}` }] : []),
          { name: page.city, path: `/${page.slug}` },
        ]}
        eyebrow={page.eyebrow}
        title={page.tagline}
        kicker={page.h1}
        summary={<p>{page.summary}</p>}
        actions={
          <>
            <Button href="/contact?need=build" size="lg" arrow>
              Start a project
            </Button>
            <Button href={whatsappHref(topic)} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
              </span>
            </Button>
          </>
        }
      >
        {look && (
          <div className="container-x hero-fade" style={{ "--d": "0.55s" } as CSSProperties}>
            <HeroWall look={look} />
          </div>
        )}
      </PageHero>

      {/* 2 — The buyer's question, the intro and the local notes */}
      <section className="container-x section-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[16ch] text-display-l text-fg lg:col-span-5">{page.introTitle}</SplitHeading>
          <Reveal className="flex flex-col gap-5 lg:col-span-7 lg:pt-3">
            {paragraphs.map((p, i) => (
              <p key={i} className={cn("max-w-[62ch]", i === 0 ? "text-lead text-fg" : "leading-relaxed text-fg-2")}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>
        {page.local.length > 0 && (
          <Reveal
            stagger={0.06}
            className="mt-8 grid gap-x-10 max-md:border-t max-md:border-line-2 md:mt-14 md:grid-cols-3 md:gap-y-8"
          >
            {page.local.map((l) => (
              <Disclosure
                key={l.title}
                summary={l.title}
                headingAs="h3"
                openFrom="md"
                name={`${page.slug}-notes`}
                className="border-line-2 md:border-b-0 md:border-t md:pt-5"
                summaryClassName="text-[1.125rem] font-semibold tracking-[-0.02em] md:min-h-0 md:py-0 md:text-[1.3125rem]"
                contentClassName="md:pb-0 md:pt-2.5"
              >
                <p className="max-w-[60ch] text-[0.9375rem] leading-relaxed text-fg-2">
                  <LinkedText text={l.body} link={l.link} />
                </p>
              </Disclosure>
            ))}
          </Reveal>
        )}
      </section>

      {/* 3 — Proof: the local case studies, as their pages publish them */}
      {proof.length > 0 && (
        <section id="work" className="border-t border-line">
          <div className="container-x section-y">
            <SplitHeading className="max-w-[22ch] text-display-l text-fg">{page.proofTitle}</SplitHeading>
            <Reveal as="ul" stagger={0.06} className="mt-8 grid gap-x-3 gap-y-10 sm:mt-10 sm:grid-cols-2 md:mt-12 md:gap-x-5">
              {proof.map((row) => (
                <li key={row.caseStudy} className="min-w-0">
                  <ProofCard row={row} />
                </li>
              ))}
            </Reveal>
            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 md:mt-14 lg:flex-row lg:items-baseline lg:justify-between lg:gap-10">
              <p className="max-w-[60ch] leading-relaxed text-fg-2">
                <LinkedText text={page.proofMore.body} link={page.proofMore.link} />
              </p>
              {industries.length > 0 && (
                <div className="shrink-0">
                  <p className="text-[0.875rem] text-fg-3">Industries we build for here</p>
                  <ul className="mt-1 flex flex-wrap gap-x-6">
                    {industries.map((ind: Industry) => (
                      <li key={ind.slug}>
                        <Link href={`/industries/${ind.slug}`} className={cn(LINK, "text-[1rem]")}>
                          {ind.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4 — How a project runs here, in the pillar's colour */}
      {look && <ProcessBand steps={page.process} look={look} />}

      {/* 5 — Why a team in this city */}
      {page.whyUs.length > 0 && (
        <section className="bg-bg-2">
          <div className="container-x section-y">
            <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <SplitHeading className="max-w-[14ch] text-display-l text-fg">{page.whyTitle}</SplitHeading>
                <Reveal>
                  <p className="mt-6 max-w-[40ch] leading-relaxed text-fg-2">
                    We work as a growth partner, not a supplier: the site is planned against the enquiries it has to
                    bring in, by the same Calicut team that runs the marketing around it.
                  </p>
                </Reveal>
              </div>
              <Reveal
                as="ul"
                stagger={0.06}
                className="grid gap-x-10 max-sm:border-b max-sm:border-line-2 sm:grid-cols-2 sm:gap-y-8 lg:col-span-8 lg:pt-2"
              >
                {page.whyUs.map((w) => (
                  <li key={w.title} className="border-t border-line-2 sm:pt-5">
                    <Disclosure
                      summary={w.title}
                      headingAs="h3"
                      openFrom="sm"
                      name={`${page.slug}-why`}
                      className="border-b-0"
                      summaryClassName="text-[1.125rem] font-semibold tracking-[-0.015em] sm:min-h-0 sm:py-0 sm:text-[1.1875rem] md:text-[1.3125rem]"
                      contentClassName="sm:pb-0 sm:pt-2"
                    >
                      <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">
                        <LinkedText text={w.body} link={w.link} />
                      </p>
                    </Disclosure>
                  </li>
                ))}
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 6 — FAQ beside the office */}
      <section className="border-t border-line">
        <div className="container-x section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:col-span-4 lg:self-start">
              <SplitHeading className="max-w-[14ch] text-h2 text-fg">{`${page.navLabel}, answered.`}</SplitHeading>
              <Office topic={topic} />
            </div>
            {page.faqs.length > 0 && (
              <div className="lg:col-span-8">
                <FAQ items={page.faqs} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 7 — CTA */}
      <CTABand
        eyebrow={page.navLabel}
        title="Let's build your website."
        lead={`Tell us what the site has to do and who it's for. A strategist replies within one working day, and you're welcome to meet the team at our office at HiLITE Business Park before anything is signed.`}
        whatsappTopic={topic}
        contactHref="/contact?need=build"
      />
    </>
  );
}

/* ———————————————————————— Pieces ———————————————————————— */

/** One local case study: its website, the client's place and what we did, as the case study publishes them */
function ProofCard({ row }: { row: CityProof }) {
  const cs = getCaseStudy(row.caseStudy);
  if (!cs) return null;
  return (
    <Link href={`/case-studies/${cs.slug}`} className="group block">
      <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[8px] bg-surface-1">
        <Image
          src={row.image.src}
          alt={row.image.alt}
          fill
          sizes="(min-width: 1360px) 640px, (min-width: 640px) 48vw, 100vw"
          className="object-cover transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
          style={{ objectPosition: row.image.position ?? "50% 0%" }}
        />
      </div>
      <p className="mt-4 text-[0.8125rem] leading-snug text-fg-3 max-sm:mt-3">
        {row.place}
        {" ·"} {row.work}
      </p>
      <h3 className="mt-1.5 flex items-center gap-1.5 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432] max-sm:text-[1.125rem]">
        {cs.name}
        <ArrowRight
          aria-hidden
          strokeWidth={2}
          className="size-4 shrink-0 text-fg-3 transition-[color,transform] duration-hover-move ease-hover group-hover:translate-x-0.5 group-hover:text-[#c6f432]"
        />
      </h3>
      <p className="mt-1.5 max-w-[58ch] text-[0.9375rem] leading-relaxed text-fg-2">{row.line}</p>
    </Link>
  );
}

/** The office: the one NAP string's parts (as the footer prints them), hours, map, call and WhatsApp */
function Office({ topic }: { topic: string }) {
  return (
    <div className="mt-8 border-t border-line pt-5">
      <p className="text-[0.875rem] text-fg-3">Visit the team</p>
      <address className="mt-2.5 not-italic">
        {/* NAP exactly as site.address / the JSON-LD / the Business Profile (SEO-PRACTICES §6) */}
        <span className="block text-[1.0625rem] font-medium leading-snug text-fg">{site.address.street}</span>
        <span className="mt-1 block text-[0.9375rem] text-fg-2">
          {`${site.address.locality}, ${site.address.region} ${site.address.postalCode}`}
        </span>
      </address>
      <p className="mt-1.5 text-[0.875rem] text-fg-3">{officeHours()}</p>
      <ul className="mt-2 flex flex-wrap gap-x-6">
        <li>
          <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className={cn(LINK, "text-[0.9375rem] font-medium")}>
            Get directions
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/lk:translate-x-0.5" />
          </a>
        </li>
        <li>
          <a href={site.phoneHref} className={cn(LINK, "tnum text-[0.9375rem] font-medium")}>
            {site.phone}
          </a>
        </li>
        <li>
          <a href={whatsappHref(topic)} target="_blank" rel="noopener noreferrer" className={cn(LINK, "text-[0.9375rem] font-medium")}>
            WhatsApp
          </a>
        </li>
      </ul>
    </div>
  );
}
