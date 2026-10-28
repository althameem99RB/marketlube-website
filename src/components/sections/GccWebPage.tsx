/**
 * The Gulf country web development page (founder, 27 Oct 2026), from src/content/gcc-web/: one country per page,
 * built from the same pieces as the Calicut web page (CityPage.tsx), cut for a market we serve remotely.
 *   1 hero: tagline + the keyword kicker inside the H1, the answer capsule, the country at a glance; under it a
 *     wall of the work for this country (real work captioned with its client; concept builds captioned
 *     "Concept build", never as clients)
 *   2 the buyer's question (H2) and the intro
 *   3 what a business website there needs (payments, data law, VAT and e-invoicing, domains, language), sourced
 *   4 the places inside the country (Dubai, Abu Dhabi, Sharjah ...), one note each
 *   5 the concept builds for this country (labelled), then any real work (case studies)
 *   6 prices from src/content/prices.ts, with the tax and quote note
 *   7 the process band, in the web pillar's colour
 *   8 why us
 *   9 FAQ beside the team block (Calicut: the one NAP, hours, WhatsApp)
 *  10 sources, dated
 *  11 CTA
 * Schema: Service (areaServed the Country and its places, provider the Organization), BreadcrumbList (PageHero),
 * FAQPage (informational answers only, FAQ). Never LocalBusiness: there is no office in the Gulf.
 */
import Image from "next/image";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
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
import { C, INK } from "@/components/sections/places/markets";
import { getGccWebPage, type GccSource, type GccWebPage } from "@/content/gcc-web";
import { article, conceptBuilds, livePath, type ConceptBuild } from "@/content/concept-builds";
import { getService } from "@/content/services";
import { getCaseStudy } from "@/content/case-studies";
import { getPrice, type PriceId } from "@/content/prices";
import { figureIn, fromIn } from "@/lib/price";
import { site } from "@/content/site";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { gccWebPageIndexable } from "@/lib/gates";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

/* ———————————————————————— Metadata and schema ———————————————————————— */

export function gccWebPageMetadata(slug: string): Metadata {
  const page = getGccWebPage(slug);
  if (!page) return {};
  return {
    ...buildMetadata({
      title: page.title,
      absoluteTitle: page.title.length > 47,
      description: page.metaDescription,
      path: `/${page.slug}`,
      noindex: !gccWebPageIndexable(page),
    }),
    keywords: [page.keyword],
  };
}

function serviceJsonLd(page: GccWebPage) {
  const url = `${SITE_URL}/${page.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.title,
    alternateName: page.keyword,
    serviceType: "Website design and development",
    description: page.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "Country", name: page.country },
      ...page.places.map((p) => ({ "@type": "City", name: p, containedInPlace: { "@type": "Country", name: page.country } })),
    ],
  };
}

/* ———————————————————————— Helpers ———————————————————————— */

const WORD: Pic = { kind: "word" };

/** The concept builds this page names, in its order (a slug with no build yet is skipped) */
function conceptsOf(page: GccWebPage) {
  return page.concepts.flatMap((s) => conceptBuilds.find((c) => c.slug === s) ?? []);
}

/**
 * The wall, built only from this country's own pictures (never the generic web-development wall, whose Kerala
 * clients would sit under a Gulf headline): real work first (captioned with the client), then concept builds
 * (captioned "Concept build"). With one picture, the second tile is the same build further down its homepage. The
 * phone tile shows a build not already in the first two tiles where there is one, else the first build.
 */
function gccLook(page: GccWebPage, base: Look): Look {
  const real: Pic[] = (page.work ?? []).map((w) => ({
    kind: "file",
    src: w.image.src,
    alt: w.image.alt,
    client: getCaseStudy(w.caseStudy)?.name ?? w.caseStudy,
    what: "website we designed and built",
    // a wide screenshot in the 5:6 phone tile keeps its left-hand headline
    position: "0% 0%",
  }));
  const concepts = conceptsOf(page);
  const cover = (c: ConceptBuild): Pic => ({
    kind: "file",
    src: c.shots.cover.src,
    alt: `The ${c.brand} homepage on a desktop screen, a concept build by Marketlube (${c.brand} is a fictional brand)`,
    client: "Concept build",
    what: `${c.brand}, ${article(c.kind)} ${c.kind} for ${c.city}`,
    position: "0% 0%",
  });
  const lower = (c: ConceptBuild): Pic => ({
    kind: "file",
    src: c.shots.desktop.src,
    alt: `Part of the ${c.brand} homepage below its first screen, on a desktop, a concept build by Marketlube (${c.brand} is a fictional brand)`,
    client: "Concept build",
    what: `${c.brand}, further down the homepage`,
    position: "50% 10%",
  });
  const phone = (c: ConceptBuild): Pic => ({
    kind: "file",
    src: c.shots.mobileTop.src,
    alt: `The ${c.brand} homepage on a phone, a concept build by Marketlube (${c.brand} is a fictional brand)`,
    client: "Concept build",
    what: `${c.brand} on a phone`,
    position: "50% 0%",
  });
  const pics = [...real, ...concepts.map(cover)];
  if (pics.length < 2 && concepts[0]) pics.push(lower(concepts[0]));
  const shown = new Set(pics.slice(0, 2).map((p) => (p.kind === "file" ? p.src : "")));
  const tallFrom = concepts.find((c) => !shown.has(c.shots.cover.src)) ?? concepts[0];
  // no page reaches this without a concept build (the gate asks for something to open), so the fallback is a guard only
  const wall: Look["wall"] = pics.length >= 2 && tallFrom ? [pics[0], pics[1], WORD, phone(tallFrom)] : base.wall;
  return { ...base, word: page.countryShort.toLowerCase(), wall, slug: undefined, name: page.navLabel };
}

/** "Client · what" for the wall's phone-strip line (the tiles carry no caption below sm) */
function wallLabel(pic: Pic): string | undefined {
  if (pic.kind !== "file") return undefined;
  return `${pic.client} · ${pic.what}`;
}

/** The country inside a sentence ("in the UAE", "in Qatar") */
const countryIn = (page: GccWebPage) => (page.countryShort === "UAE" ? "the UAE" : page.countryShort);

/** "a, b and c" */
const listOf = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/** A price in the page's currency; KWD, BHD and OMR fall back to the Gulf figure in AED where a row sets no dinars */
function priceOf(id: PriceId, currency: GccWebPage["currency"]) {
  const c = figureIn(id, currency) === undefined ? "AED" : currency;
  return { text: `from ${fromIn(id, c)}`, currency: c };
}

/** Every source on the page, once, in order of first use */
function sourcesOf(page: GccWebPage): GccSource[] {
  const seen = new Set<string>();
  return [...page.needs.flatMap((n) => (n.source ? [n.source] : [])), ...page.sources].filter((s) => {
    if (seen.has(s.url)) return false;
    seen.add(s.url);
    return true;
  });
}

const LINK =
  "group/lk inline-flex min-h-11 items-center gap-1.5 text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";
const INLINE = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

/* ———————————————————————— Template ———————————————————————— */

export function GccWebPageView({ page }: { page: GccWebPage }) {
  const service = getService("web-development");
  const base = service ? lookFor(service) : undefined;
  const look = base ? gccLook(page, base) : undefined;
  const concepts = conceptsOf(page);
  const paragraphs = page.intro.split(/\n\n+/).filter(Boolean);
  const topic = `a website (${page.navLabel.replace(/^Website development for /i, "")})`;
  const sources = sourcesOf(page);
  const work = (page.work ?? []).filter((w) => getCaseStudy(w.caseStudy));

  return (
    <>
      <JsonLd data={serviceJsonLd(page)} />

      {/* 1: hero */}
      <PageHero
        crumbs={[
          { name: "Services", path: "/services" },
          { name: "Web development", path: "/services/web-development" },
          { name: page.countryShort, path: `/${page.slug}` },
        ]}
        eyebrow={page.eyebrow}
        title={page.tagline}
        size="l"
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
        aside={<Facts page={page} />}
      >
        {look && (
          <div className="container-x hero-fade" style={{ "--d": "0.55s" } as CSSProperties}>
            <HeroWall look={look} />
            {/* below sm the wall's tiles carry no caption and its last tile folds away: say what the first two are */}
            <p className="mt-3 text-[0.8125rem] leading-snug text-fg-3 sm:hidden">
              {look.wall
                .slice(0, 2)
                .map(wallLabel)
                .filter(Boolean)
                .join(" / ")}
            </p>
          </div>
        )}
      </PageHero>

      {/* 2: the buyer's question and the intro */}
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
      </section>

      {/* 3: what a website there needs, sourced */}
      <section className="border-t border-line">
        <div className="container-x section-y">
          <SplitHeading className="max-w-[22ch] text-display-l text-fg">{page.needsTitle}</SplitHeading>
          <Reveal as="ul" stagger={0.05} className="mt-10 grid gap-x-10 gap-y-8 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
            {page.needs.map((n) => (
              <li key={n.title} className="border-t border-line-2 pt-5">
                <h3 className="text-[1.1875rem] font-semibold tracking-[-0.015em] text-fg">{n.title}</h3>
                <p className="mt-2.5 max-w-[60ch] text-[0.9375rem] leading-relaxed text-fg-2">{n.body}</p>
                {n.source && (
                  <p className="mt-2 text-[0.8125rem] text-fg-3">
                    Source:{" "}
                    <a href={n.source.url} target="_blank" rel="noopener noreferrer" className={INLINE}>
                      {n.source.name}
                    </a>
                    , read {n.source.read}
                  </p>
                )}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4: the places */}
      {page.placeNotes.length > 0 && (
        <section className="bg-bg-2">
          <div className="container-x section-y">
            <SplitHeading className="max-w-[22ch] text-display-l text-fg">{page.placesTitle}</SplitHeading>
            <Reveal stagger={0.06} className="mt-8 grid gap-x-10 max-md:border-t max-md:border-line-2 md:mt-14 md:grid-cols-3 md:gap-y-8">
              {page.placeNotes.map((l) => (
                <Disclosure
                  key={l.place}
                  summary={l.place}
                  headingAs="h3"
                  openFrom="md"
                  name={`${page.slug}-places`}
                  className="border-line-2 md:border-b-0 md:border-t md:pt-5"
                  summaryClassName="text-[1.125rem] font-semibold tracking-[-0.02em] md:min-h-0 md:py-0 md:text-[1.3125rem]"
                  contentClassName="md:pb-0 md:pt-2.5"
                >
                  <p className="max-w-[60ch] text-[0.9375rem] leading-relaxed text-fg-2">{l.body}</p>
                </Disclosure>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* 5: concept builds for this country (labelled), then real work */}
      {(concepts.length > 0 || work.length > 0) && (
        <section id="work" className="border-t border-line">
          <div className="container-x section-y">
            <SplitHeading className="max-w-[22ch] text-display-l text-fg">{page.conceptsTitle}</SplitHeading>
            {concepts.length > 0 && (
              <>
                <p className="mt-5 max-w-[62ch] leading-relaxed text-fg-2">
                  {`Concept builds are working homepages we designed and built for fictional brands. For ${countryIn(page)}: ${listOf(
                    concepts.map((c) => `${c.brand}, ${article(c.kind)} ${c.kind} for ${c.city}`),
                  )}. None of them is a client, and every page of every demo says so. `}
                  <Link href="/projects" className={INLINE}>
                    See every concept build
                  </Link>
                  .
                </p>
                {concepts.length === 1 ? (
                  <Reveal className="mt-8 md:mt-12">
                    <ConceptFeature c={concepts[0]} />
                  </Reveal>
                ) : (
                  <Reveal as="ul" stagger={0.06} className={cn("mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 md:mt-12", conceptGrid(concepts.length).cols)}>
                    {concepts.map((c) => (
                      <li key={c.slug} className="min-w-0">
                        <ConceptCard c={c} sizes={conceptGrid(concepts.length).sizes} />
                      </li>
                    ))}
                  </Reveal>
                )}
              </>
            )}
            {work.length > 0 && (
              <div className="mt-14 border-t border-line pt-8">
                <h3 className="text-h3 font-semibold text-fg">{page.workTitle ?? "Client work"}</h3>
                <ul className={cn("mt-6 grid gap-x-5 gap-y-10", work.length > 1 && "sm:grid-cols-2")}>
                  {work.map((w) => {
                    const cs = getCaseStudy(w.caseStudy)!;
                    const one = work.length === 1;
                    return (
                      <li key={w.caseStudy} className="min-w-0">
                        <Link href={`/case-studies/${cs.slug}`} className={cn("group block", one && "md:grid md:grid-cols-12 md:items-center md:gap-x-10")}>
                          <div className={cn("relative isolate aspect-[16/10] overflow-hidden rounded-[8px] bg-surface-1", one && "md:col-span-7")}>
                            <Image
                              src={w.image.src}
                              alt={w.image.alt}
                              fill
                              sizes={one ? "(min-width: 768px) 56vw, 100vw" : "(min-width: 640px) 46vw, 100vw"}
                              className="object-cover object-top"
                            />
                          </div>
                          <div className={cn(one && "md:col-span-5")}>
                            <h4 className="mt-4 text-[1.25rem] font-semibold tracking-[-0.02em] text-fg md:mt-0">{cs.name}</h4>
                            <p className="mt-1.5 max-w-[58ch] text-[0.9375rem] leading-relaxed text-fg-2">{w.line}</p>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 6: prices */}
      {page.prices.length > 0 && (
        <section className="border-t border-line">
          <div className="container-x section-y">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <SplitHeading className="max-w-[18ch] text-h2 text-fg lg:col-span-5">{page.pricesTitle}</SplitHeading>
              <div className="lg:col-span-7">
                <ul className="border-t border-line">
                  {page.prices.map((id) => {
                    const p = getPrice(id);
                    const v = priceOf(id, page.currency);
                    return (
                      <li key={id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4">
                        <span>
                          <span className="block text-[1.0625rem] font-semibold text-fg">{p.name}</span>
                          <span className="block text-[0.875rem] text-fg-3">
                            {p.detail ?? p.scope} · {p.timeline}
                          </span>
                        </span>
                        <span className="tnum text-[1.0625rem] font-semibold text-fg">{v.text}</span>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-5 max-w-[62ch] text-[0.9375rem] leading-relaxed text-fg-2">{page.priceNote}</p>
                <p className="mt-3">
                  <Link href="/pricing" className={cn(LINK, "text-[0.9375rem] font-medium")}>
                    {/* the pricing page prints AED, QAR, SAR and INR, not dinars or rials */}
                    {figureIn(page.prices[0], page.currency) !== undefined && ["KWD", "BHD", "OMR"].includes(page.currency)
                      ? "All our prices, in AED, QAR, SAR and INR"
                      : "Every price on one page"}
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/lk:translate-x-0.5" />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7: process */}
      {look && <ProcessBand steps={page.process} look={look} />}

      {/* 8: why us */}
      {page.whyUs.length > 0 && (
        <section className="bg-bg-2">
          <div className="container-x section-y">
            <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <SplitHeading className="max-w-[16ch] text-h2 text-fg">{page.whyTitle}</SplitHeading>
              </div>
              <Reveal as="ul" stagger={0.06} className="grid gap-x-10 max-sm:border-b max-sm:border-line-2 sm:grid-cols-2 sm:gap-y-8 lg:col-span-8 lg:pt-2">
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

      {/* 9: FAQ beside the team */}
      <section className="border-t border-line">
        <div className="container-x section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:col-span-4 lg:self-start">
              <SplitHeading className="max-w-[14ch] text-h2 text-fg">{`${page.navLabel}, answered.`}</SplitHeading>
              <Team topic={topic} />
            </div>
            {page.faqs.length > 0 && (
              <div className="lg:col-span-8">
                <FAQ items={page.faqs} />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 10: sources */}
      {sources.length > 0 && (
        <section aria-label="Sources" className="border-t border-line">
          <div className="container-x py-12 md:py-16">
            <h2 className="text-[1rem] font-semibold text-fg">Sources</h2>
            <ol className="mt-4 grid gap-x-10 gap-y-2 text-[0.8125rem] leading-relaxed text-fg-3 md:grid-cols-2">
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className={INLINE}>
                    {s.name}
                  </a>
                  , read {s.read}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 11: CTA */}
      <CTABand
        eyebrow={page.navLabel}
        title="Let's build your website."
        lead={`Tell us what the site has to do and who it's for. A strategist replies within one working day, on WhatsApp or a call in ${page.places[0]} hours.`}
        whatsappTopic={topic}
        contactHref="/contact?need=build"
      />
    </>
  );
}

/* ———————————————————————— Pieces ———————————————————————— */

function Facts({ page }: { page: GccWebPage }) {
  return (
    <aside aria-label={`Websites in ${page.countryShort} at a glance`} className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
      <p className="text-[0.8125rem] font-semibold">At a glance</p>
      <dl className="mt-5 border-t border-[#0b0d12]/20">
        {page.facts.map((f) => (
          <div key={f.label} className={FACT_ROW}>
            <dt className={FACT_LABEL}>{f.label}</dt>
            <dd className={FACT_VALUE}>{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/**
 * The "At a glance" rows, shared with the industry pages (IndustryWebPage.tsx): on phones the label sits above its value,
 * both left-aligned at the panel's full width; from sm a 9rem label column with the value beside it. Values are
 * balanced, so a two-line value splits evenly and never leaves one word on its own line.
 */
export const FACT_ROW = "grid gap-1 border-b border-[#0b0d12]/20 py-3 sm:min-h-12 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-5";
export const FACT_LABEL = "text-[0.8125rem] leading-snug text-[#0b0d12]/70 text-balance";
export const FACT_VALUE = "text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-balance";

/**
 * The concept-card grid by count, so no row is left one card short: 2 → two columns, 4 → 2 x 2, 3 → three, 5 or more →
 * three (the last row short); with `sizes` to match the column the card sits in
 */
export function conceptGrid(n: number): { cols: string | undefined; sizes: string } {
  const three = n === 3 || n >= 5;
  return {
    cols: three ? "lg:grid-cols-3" : undefined,
    sizes: three ? "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" : "(min-width: 640px) 46vw, 100vw",
  };
}

/** One concept build in a grid of two or three columns (`sizes` from conceptGrid) */
export function ConceptCard({ c, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw" }: { c: ConceptBuild; sizes?: string }) {
  // a wrapped name keeps its arrow after the last word: the last word and the arrow never part
  const cut = c.brand.lastIndexOf(" ");
  return (
    <>
      <Link href={`/projects/${c.slug}`} className="group block">
        <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[8px] bg-surface-1">
          <Image
            src={c.shots.cover.src}
            alt={`The ${c.brand} homepage, ${article(c.kind)} ${c.kind} concept for ${c.city} (concept build by Marketlube; a fictional brand)`}
            fill
            sizes={sizes}
            className="object-cover object-top transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
          />
        </div>
        <p className="mt-4 text-[0.8125rem] text-fg-3">
          Concept build · {c.industry} · {c.city}
        </p>
        <h3 className="mt-1 text-balance text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432]">
          {cut > 0 ? `${c.brand.slice(0, cut)} ` : null}
          <span className="whitespace-nowrap">
            {c.brand.slice(cut + 1)}
            <ArrowRight aria-hidden strokeWidth={2} className="ml-1.5 inline-block size-4 align-[-0.125em] text-fg-3" />
          </span>
        </h3>
      </Link>
      <p className="mt-0.5 text-[0.875rem]">
        <a href={livePath(c.slug)} target="_blank" rel="noopener" className={cn(INLINE, "inline-flex min-h-11 items-center")}>
          Open the live site
        </a>
      </p>
    </>
  );
}

/** A page's only concept build, large: the picture beside its summary, not one card in a third of the row */
export function ConceptFeature({ c }: { c: ConceptBuild }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:items-center md:gap-10">
      <Link href={`/projects/${c.slug}`} className="group block min-w-0 md:col-span-7">
        <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[8px] bg-surface-1">
          <Image
            src={c.shots.cover.src}
            alt={`The ${c.brand} homepage, ${article(c.kind)} ${c.kind} concept for ${c.city} (concept build by Marketlube; a fictional brand)`}
            fill
            sizes="(min-width: 768px) 56vw, 100vw"
            className="object-cover object-top transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
          />
        </div>
      </Link>
      <div className="min-w-0 md:col-span-5">
        <p className="text-[0.8125rem] text-fg-3">
          Concept build · {c.industry} · {c.city}
        </p>
        <h3 className="mt-1 text-h3 font-semibold text-fg">
          <Link href={`/projects/${c.slug}`} className="transition-colors duration-hover ease-hover hover:text-[#c6f432]">
            {c.brand}
          </Link>
        </h3>
        <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{c.summary}</p>
        <p className="mt-4 flex flex-wrap gap-x-6 text-[0.9375rem]">
          <Link href={`/projects/${c.slug}`} className={cn(LINK, "font-medium")}>
            How we built it
          </Link>
          <a href={livePath(c.slug)} target="_blank" rel="noopener" className={cn(LINK, "font-medium")}>
            Open the live site
          </a>
        </p>
      </div>
    </div>
  );
}

/** The team: where it is (the one NAP), its hours, and WhatsApp; no Gulf address, because there is none */
function Team({ topic }: { topic: string }) {
  return (
    <div className="mt-8 border-t border-line pt-5">
      <p className="text-[0.875rem] text-fg-3">The team is in Calicut, India</p>
      <address className="mt-2.5 not-italic">
        <span className="block text-[1.0625rem] font-medium leading-snug text-fg">{site.address.street}</span>
        <span className="mt-1 block text-[0.9375rem] text-fg-2">{`${site.address.locality}, ${site.address.region} ${site.address.postalCode}`}</span>
      </address>
      <p className="mt-1.5 text-[0.875rem] text-fg-3">{officeHours()}</p>
      <ul className="mt-2 flex flex-wrap gap-x-6">
        <li>
          <a href={whatsappHref(topic)} target="_blank" rel="noopener noreferrer" className={cn(LINK, "text-[0.9375rem] font-medium")}>
            WhatsApp
          </a>
        </li>
        <li>
          <Link href="/contact?need=build" className={cn(LINK, "text-[0.9375rem] font-medium")}>
            Book a call
          </Link>
        </li>
      </ul>
    </div>
  );
}
