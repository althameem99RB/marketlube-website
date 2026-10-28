/**
 * The industry website page (founder, 28 Oct 2026), from src/content/industry-web/: the website counterpart of the
 * software proposals, one industry per page, built from the same pieces as the Gulf country pages (GccWebPage.tsx).
 *   1 hero: tagline + the keyword kicker inside the H1, the answer capsule, at a glance; under it a wall of the work
 *     for this industry (real work captioned with its client; concept builds captioned "Concept build")
 *   2 the buyer's question (H2) and the intro
 *   3 what the business needs (a short headline, then why), the feature we build for each and what you get (the
 *     proposals' needs; what you get folds away on phones), sourced
 *   4 samples: the concept builds for this industry (labelled, live, with the link to every concept build), then any
 *     real client work (one item large, in its own ratio)
 *   5 the site map we usually build
 *   6 what changes in the Gulf and in Kerala, sourced (the grid follows the count: 4 notes sit 2 x 2)
 *   7 prices from src/content/prices.ts in every currency the row sets, one layout for every row, with the tax and
 *     quote note (and one line on AED for Kuwait, Bahrain and Oman where only some rows print dinars)
 *   8 what is included and what is not
 *   9 the process band, in the web pillar's colour
 *  10 FAQ beside the team block (Calicut: the one NAP, hours, WhatsApp)
 *  11 further reading, then the sources, dated
 *  12 CTA
 * Schema: Service (serviceType website design for the industry, areaServed India and the six Gulf countries, provider
 * the Organization), BreadcrumbList (PageHero), FAQPage (informational answers only, FAQ). Never Product, Review or ratings.
 */
import Image from "next/image";
import type { Metadata } from "next";
import { Fragment, type CSSProperties } from "react";
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { officeHours } from "@/components/sections/LocationPage";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/Icon";
import { FAQ } from "@/components/ui/FAQ";
import { Disclosure } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { HeroWall } from "@/app/services/_components/HeroWall";
import { ProcessBand } from "@/app/services/_components/ProcessBand";
import { lookFor, type Look, type Pic } from "@/app/services/_components/looks";
import { C, INK } from "@/components/sections/places/markets";
import { ConceptCard, ConceptFeature, conceptGrid, FACT_LABEL, FACT_ROW, FACT_VALUE } from "@/components/sections/GccWebPage";
import { getIndustryWebPage, industryWord, type IndustryWebPage } from "@/content/industry-web";
import type { GccSource } from "@/content/gcc-web";
import { article, conceptBuilds, type ConceptBuild } from "@/content/concept-builds";
import { getService } from "@/content/services";
import { getCaseStudy } from "@/content/case-studies";
import { getPrice, type PriceId } from "@/content/prices";
import { marketsFor, marketsLine } from "@/lib/price";
import { site } from "@/content/site";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { industryWebPageIndexable } from "@/lib/gates";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

/* ———————————————————————— Metadata and schema ———————————————————————— */

export function industryWebPageMetadata(slug: string): Metadata {
  const page = getIndustryWebPage(slug);
  if (!page) return {};
  return {
    ...buildMetadata({
      title: page.title,
      absoluteTitle: page.title.length > 47,
      description: page.metaDescription,
      path: `/${page.slug}`,
      noindex: !industryWebPageIndexable(page),
    }),
    keywords: [page.keyword],
  };
}

const AREAS = ["India", "United Arab Emirates", "Saudi Arabia", "Qatar", "Kuwait", "Bahrain", "Oman"];

function serviceJsonLd(page: IndustryWebPage) {
  const url = `${SITE_URL}/${page.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: page.title,
    alternateName: page.keyword,
    serviceType: `Website design and development for ${inSentence(page.industry)}`,
    description: page.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    areaServed: AREAS.map((name) => ({ "@type": "Country", name })),
  };
}

/* ———————————————————————— Helpers ———————————————————————— */

const WORD: Pic = { kind: "word" };

/** A name inside a sentence: "Car rental" → "car rental"; "Ayurveda and wellness centres" keeps its capital */
const inSentence = (s: string) => (/^Ayurveda\b/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));

function conceptsOf(page: IndustryWebPage) {
  return page.concepts.flatMap((s) => conceptBuilds.find((c) => c.slug === s) ?? []);
}

type FilePic = Extract<Pic, { kind: "file" }>;

/** A wall tile and what it shows, for the phone caption: real work names its client, a concept build its brand */
type Tile = { pic: FilePic; name: string; concept: boolean };

/**
 * The wall, built only from this industry's own pictures (never the generic web-development wall, whose clients are in
 * other industries): real work first (captioned with its client; work whose case study does not resolve is left out, as
 * in the samples section), then concept builds (captioned "Concept build"). With one picture, the second tile is the
 * same build further down its homepage. The tall tile shows a build not already in the first two where there is one,
 * else the first build; a page with real work and no concept build fills it from its real pictures.
 */
function industryLook(page: IndustryWebPage, base: Look): { look: Look; caption?: string } {
  const real: Tile[] = (page.work ?? []).flatMap((w) => {
    const cs = getCaseStudy(w.caseStudy);
    if (!cs) return [];
    const pic: FilePic = {
      kind: "file",
      src: w.image.src,
      alt: w.image.alt,
      client: cs.name,
      what: "website we designed and built",
      // a wide screenshot in the 5:6 phone tile keeps its left-hand headline, unless the content sets its own crop
      position: w.image.position ?? "0% 0%",
    };
    return [{ pic, name: cs.name, concept: false }];
  });
  const concepts = conceptsOf(page);
  const cover = (c: ConceptBuild): Tile => ({
    pic: {
      kind: "file",
      src: c.shots.cover.src,
      alt: `The ${c.brand} homepage on a desktop screen, a concept build by Marketlube (${c.brand} is a fictional brand)`,
      client: "Concept build",
      what: `${c.brand}, ${article(c.kind)} ${c.kind} for ${c.city}`,
      position: "0% 0%",
    },
    name: c.brand,
    concept: true,
  });
  const lower = (c: ConceptBuild): Tile => ({
    pic: {
      kind: "file",
      src: c.shots.desktop.src,
      alt: `Part of the ${c.brand} homepage below its first screen, a concept build by Marketlube (${c.brand} is a fictional brand)`,
      client: "Concept build",
      what: `${c.brand}, further down the homepage`,
      position: "50% 10%",
    },
    name: c.brand,
    concept: true,
  });
  const phone = (c: ConceptBuild): FilePic => ({
    kind: "file",
    src: c.shots.mobileTop.src,
    alt: `The ${c.brand} homepage on a phone, a concept build by Marketlube (${c.brand} is a fictional brand)`,
    client: "Concept build",
    what: `${c.brand} on a phone`,
    position: "50% 0%",
  });
  const tiles = [...real, ...concepts.map(cover)];
  let tall: FilePic | undefined;
  if (concepts.length > 0) {
    if (tiles.length < 2) tiles.push(lower(concepts[0]));
    const shown = new Set(tiles.slice(0, 2).map((t) => t.pic.src));
    tall = phone(concepts.find((c) => !shown.has(c.shots.cover.src)) ?? concepts[0]);
  } else if (real.length > 0) {
    // real work alone: one picture fills the second tile again, cropped lower down
    if (tiles.length < 2) tiles.push({ ...real[0], pic: { ...real[0].pic, position: "50% 40%" } });
    tall = (real[2] ?? real[0]).pic;
  }
  const fits = tiles.length >= 2 && tall;
  const wall: Look["wall"] = fits ? [tiles[0].pic, tiles[1].pic, WORD, tall!] : base.wall;
  return {
    look: { ...base, word: industryWord(page), wall, slug: undefined, name: page.navLabel },
    caption: fits ? wallCaption(tiles[0], tiles[1]) : undefined,
  };
}

/**
 * One line under the wall on phones (the tiles carry no caption below sm and the tall tile folds away): what the first
 * two tiles are, each name once. The specific line where it fits a 360 px phone (about 42 characters), else the plain one
 */
function wallCaption(a: Tile, b: Tile): string {
  const fit = (...lines: string[]) => lines.find((l) => l.length <= 42) ?? lines[lines.length - 1];
  if (a.name === b.name)
    return a.concept ? fit(`${a.name}, a concept build`, "A concept build for a fictional brand") : fit(`${a.name}, a website we built`, "A website we built for a client");
  if (a.concept && b.concept) return fit(`Concept builds: ${a.name} and ${b.name}`, "Two concept builds for fictional brands");
  if (!a.concept && !b.concept) return fit(`Client work: ${a.name} and ${b.name}`, "Two websites we built for clients");
  const client = a.concept ? b : a;
  const concept = a.concept ? a : b;
  return a.concept
    ? fit(`${concept.name} (concept build), then ${client.name}`, "A concept build, then client work")
    : fit(`${client.name}, then ${concept.name} (concept build)`, "Client work, then a concept build");
}

/** "a, b and c" */
const listOf = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);

/**
 * A row's figures, one currency group to a span that never breaks inside ("OMR or BHD 1,500" stays whole), the " ·"
 * kept at the end of the group before it, so no line starts with a separator. The text is marketsLine's, unchanged
 */
function PriceFigures({ id }: { id: PriceId }) {
  const parts = marketsLine(id).split(" · ");
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          <span className="whitespace-nowrap">
            {i === 0 ? "from " : ""}
            {part}
            {i < parts.length - 1 ? " ·" : ""}
          </span>
          {i < parts.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

const hasDinar = (id: PriceId) => marketsFor(id).some((c) => c === "KWD" || c === "OMR" || c === "BHD");

/** ", read 28 Oct 2026", kept on one line */
const ReadOn = ({ date }: { date: string }) => <span className="whitespace-nowrap">, read {date}</span>;

function sourcesOf(page: IndustryWebPage): GccSource[] {
  const seen = new Set<string>();
  return [
    ...page.needs.flatMap((n) => (n.source ? [n.source] : [])),
    ...page.markets.flatMap((m) => (m.source ? [m.source] : [])),
    ...page.sources,
  ].filter((s) => {
    if (seen.has(s.url)) return false;
    seen.add(s.url);
    return true;
  });
}

const LINK =
  "group/lk inline-flex min-h-11 items-center gap-1.5 text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:text-blue-300 hover:decoration-blue-300";
const INLINE = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";
/** A left-column heading that stays in view beside a long list from lg (the site map, the prices, the FAQ) */
const STICKY = "lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start";

/* ———————————————————————— Template ———————————————————————— */

export function IndustryWebPageView({ page }: { page: IndustryWebPage }) {
  const service = getService("web-development");
  const base = service ? lookFor(service) : undefined;
  const wallOf = base ? industryLook(page, base) : undefined;
  const look = wallOf?.look;
  const concepts = conceptsOf(page);
  const grid = conceptGrid(concepts.length);
  // some rows print dinars and some do not: say once how the others are quoted in Kuwait, Bahrain and Oman
  const mixedDinar = page.prices.some(hasDinar) && !page.prices.every(hasDinar);
  const paragraphs = page.intro.split(/\n\n+/).filter(Boolean);
  const topic = `a website for ${inSentence(page.industry)}`;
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
          { name: page.navLabel, path: `/${page.slug}` },
        ]}
        eyebrow={page.eyebrow}
        title={page.tagline}
        kicker={page.h1}
        size="l"
        wideTitle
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
            {/* below sm the wall's tiles carry no caption and its last tile folds away: say what the first two are, in one line */}
            {wallOf?.caption && <p className="mt-3 text-[0.8125rem] leading-snug text-fg-2 sm:hidden">{wallOf.caption}</p>}
          </div>
        )}
      </PageHero>

      {/* 2: intro */}
      <section className="container-x section-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="text-balance text-display-l text-fg lg:col-span-5 lg:max-w-[16ch]">{page.introTitle}</SplitHeading>
          <Reveal className="flex flex-col gap-5 lg:col-span-7 lg:pt-3">
            {/* one measure in rem for the lead and the body, so the column has one right edge */}
            {paragraphs.map((p, i) => (
              <p key={i} className={cn("max-w-[38rem]", i === 0 ? "text-lead text-fg" : "leading-relaxed text-fg-2")}>
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3: needs, features and what you get */}
      <section className="border-t border-line">
        <div className="container-x section-y">
          <SplitHeading className="text-balance text-display-l text-fg lg:max-w-[22ch]">{page.needsTitle}</SplitHeading>
          <Reveal as="ul" stagger={0.05} className="mt-10 grid gap-x-10 gap-y-8 md:mt-14 md:grid-cols-2 md:gap-y-10">
            {page.needs.map((n) => (
              <li key={n.need} className="border-t border-line-2 pt-5">
                {/* a short headline; the reasoning, rule or citation behind it is body text under it */}
                <h3 className="text-balance text-[1.1875rem] font-semibold leading-snug tracking-[-0.015em] text-fg">{n.need}</h3>
                {n.why && <p className="mt-2 max-w-[62ch] text-[0.9375rem] leading-relaxed text-fg-2">{n.why}</p>}
                <p className={cn(n.why ? "mt-3" : "mt-2", "max-w-[62ch] text-[0.9375rem] leading-relaxed text-fg-2")}>
                  <span className="font-semibold text-fg">What we build: </span>
                  {n.feature}
                </p>
                {/* phones: what you get folds away under its count, so eight needs do not run 5,000 px; open from md */}
                <Disclosure variant="more" openFrom="md" summary={`What you get (${n.youGet.length})`} summaryOpen="Show less" className="mt-1 md:mt-0" contentClassName="pt-0">
                  <ul className="mt-2 space-y-1.5 text-[0.9375rem] leading-relaxed text-fg-2 md:mt-3">
                    {n.youGet.map((g) => (
                      <li key={g} className="flex gap-2.5 text-pretty">
                        <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[#c6f432]" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </Disclosure>
                {n.source && (
                  <p className="mt-2.5 text-pretty text-[0.8125rem] text-fg-3">
                    Source:{" "}
                    <a href={n.source.url} target="_blank" rel="noopener noreferrer" className={INLINE}>
                      {n.source.name}
                    </a>
                    <ReadOn date={n.source.read} />
                  </p>
                )}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4: samples (concept builds, labelled) and real work */}
      {(concepts.length > 0 || work.length > 0) && (
        <section id="samples" className="bg-bg-2">
          <div className="container-x section-y">
            <SplitHeading className="text-balance text-display-l text-fg lg:max-w-[22ch]">{page.samplesTitle}</SplitHeading>
            {concepts.length > 0 && (
              <>
                <p className="mt-5 max-w-[62ch] leading-relaxed text-fg-2">
                  {/* the sentence is the same on every sister page bar the names: left out of the overlap checks; the link is not */}
                  <span data-lint-template="">
                    {concepts.length === 1
                      ? `${concepts[0].brand} is a concept build: a working homepage we designed and built for a fictional brand, so you can try the layout and its tools on your phone before we build yours. It is not a client.`
                      : `${listOf(concepts.map((c) => c.brand))} are concept builds: working homepages we designed and built for fictional brands, so you can try the layouts and their tools on your phone before we build yours. ${
                          concepts.length === 2 ? "Neither is a client." : "None of them is a client."
                        }`}
                  </span>{" "}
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
                  <Reveal as="ul" stagger={0.06} className={cn("mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 md:mt-12", grid.cols)}>
                    {concepts.map((c) => (
                      <li key={c.slug} className="min-w-0">
                        <ConceptCard c={c} sizes={grid.sizes} />
                      </li>
                    ))}
                  </Reveal>
                )}
              </>
            )}
            {work.length > 0 && (
              <div className="mt-14 border-t border-line pt-8">
                <h3 className="text-balance text-h3 font-semibold text-fg">{page.workTitle ?? "Client work in this industry"}</h3>
                {work.length === 1 ? (
                  <WorkFeature w={work[0]} />
                ) : (
                  <ul className="mt-6 grid gap-x-5 gap-y-10 sm:grid-cols-2">
                    {work.map((w) => {
                      const cs = getCaseStudy(w.caseStudy)!;
                      return (
                        <li key={w.caseStudy} className="min-w-0">
                          <Link href={`/case-studies/${cs.slug}`} className="group block">
                            <div className="relative isolate aspect-[16/10] overflow-hidden rounded-[8px] bg-surface-1">
                              <Image
                                src={w.image.src}
                                alt={w.image.alt}
                                fill
                                sizes="(min-width: 640px) 46vw, 100vw"
                                className="object-cover"
                                style={{ objectPosition: w.image.position ?? "50% 0%" }}
                              />
                            </div>
                            <h4 className="mt-4 text-[1.25rem] font-semibold tracking-[-0.02em] text-fg">{cs.name}</h4>
                            <p className="mt-1.5 max-w-[58ch] text-[0.9375rem] leading-relaxed text-fg-2">{w.line}</p>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 5: the site map */}
      <section className="border-t border-line">
        <div className="container-x section-y">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <SplitHeading className={cn(STICKY, "text-balance text-h2 text-fg lg:col-span-4 lg:max-w-[16ch]")}>{page.pagesTitle}</SplitHeading>
            <ol className="border-t border-line lg:col-span-8">
              {page.pages.map((p, i) => (
                <li key={p.name} className="flex gap-4 border-b border-line py-4">
                  <span aria-hidden className="tnum w-7 shrink-0 text-[0.875rem] text-fg-4">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-balance text-[1.0625rem] font-semibold text-fg">{p.name}</span>
                    <span className="mt-1 block max-w-[64ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{p.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6: markets */}
      {page.markets.length > 0 && (
        <section className="border-t border-line">
          <div className="container-x section-y">
            <SplitHeading className="text-balance text-display-l text-fg lg:max-w-[22ch]">{page.marketsTitle}</SplitHeading>
            {/* by count, so no row is left with one card: 4 → 2 x 2, 3 or 5 and more → three columns */}
            <Reveal
              as="ul"
              stagger={0.05}
              className={cn("mt-10 grid gap-x-10 gap-y-8 md:mt-14 md:grid-cols-2", page.markets.length === 3 || page.markets.length >= 5 ? "lg:grid-cols-3" : "lg:gap-x-16")}
            >
              {page.markets.map((m) => (
                <li key={m.market} className="border-t border-line-2 pt-5">
                  <h3 className="text-balance text-[1.1875rem] font-semibold leading-snug tracking-[-0.015em] text-fg">{m.market}</h3>
                  <p className="mt-2.5 max-w-[60ch] text-[0.9375rem] leading-relaxed text-fg-2">{m.body}</p>
                  {m.source && (
                    <p className="mt-2 text-pretty text-[0.8125rem] text-fg-3">
                      Source:{" "}
                      <a href={m.source.url} target="_blank" rel="noopener noreferrer" className={INLINE}>
                        {m.source.name}
                      </a>
                      <ReadOn date={m.source.read} />
                    </p>
                  )}
                </li>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* 7: prices, then 8: included */}
      <section className="border-t border-line">
        <div className="container-x section-y">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <SplitHeading className={cn(STICKY, "text-balance text-h2 text-fg lg:col-span-4 lg:max-w-[16ch]")}>{page.pricesTitle}</SplitHeading>
            <div className="lg:col-span-8">
              {/* the rows print the same figures on every sister page: left out of the sibling overlap and unique-facts checks.
                  One layout for every row: the name, the detail and timeline, then the figures under them, left-aligned */}
              <ul data-lint-template="" className="border-t border-line">
                {page.prices.map((id) => {
                  const p = getPrice(id);
                  return (
                    <li key={id} className="border-b border-line py-4">
                      <span className="block text-[1.0625rem] font-semibold text-fg">{p.name}</span>
                      <span className="block text-pretty text-[0.875rem] text-fg-3">
                        {p.detail ?? p.scope} · {p.timeline}
                      </span>
                      <span className="tnum mt-1.5 block text-[1rem] font-semibold leading-snug text-fg">
                        <PriceFigures id={id} />
                      </span>
                    </li>
                  );
                })}
              </ul>
              {mixedDinar && (
                <p data-lint-template="" className="mt-3 text-[0.875rem] leading-relaxed text-fg-3">
                  Rows without a KWD, OMR or BHD figure are quoted in AED for Kuwait, Bahrain and Oman.
                </p>
              )}
              <p className="mt-5 max-w-[62ch] text-[0.9375rem] leading-relaxed text-fg-2">{page.priceNote}</p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-[1.0625rem] font-semibold text-fg">What the build includes</h3>
                  <ul className="mt-3 space-y-1.5 text-[0.9375rem] leading-relaxed text-fg-2">
                    {page.included.map((x) => (
                      <li key={x} className="flex gap-2.5 text-pretty">
                        <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[#c6f432]" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-[1.0625rem] font-semibold text-fg">Not included</h3>
                  <ul className="mt-3 space-y-1.5 text-[0.9375rem] leading-relaxed text-fg-2">
                    {page.notIncluded.map((x) => (
                      <li key={x} className="flex gap-2.5 text-pretty">
                        <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-fg-4" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p data-lint-template="" className="mt-6">
                <Link href="/pricing" className={cn(LINK, "text-[0.9375rem] font-medium")}>
                  {/* names no currencies: the rows above print dinars and rials the pricing page does not */}
                  See every price we publish
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/lk:translate-x-0.5" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9: process */}
      {look && <ProcessBand steps={page.process} look={look} />}

      {/* 10: FAQ beside the team */}
      <section className="border-t border-line">
        <div className="container-x section-y">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className={cn(STICKY, "lg:col-span-4")}>
              <SplitHeading className="text-balance text-h2 text-fg lg:max-w-[14ch]">{`${page.navLabel}, answered.`}</SplitHeading>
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

      {/* 11: further reading and sources */}
      {(page.related.length > 0 || sources.length > 0) && (
        <section aria-label="Further reading and sources" className="border-t border-line">
          <div className="container-x grid gap-10 py-12 md:grid-cols-2 md:py-16">
            {page.related.length > 0 && (
              <div>
                <h2 className="text-[1rem] font-semibold text-fg">Further reading</h2>
                <ul className="mt-2 text-[0.9375rem]">
                  {page.related.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href} className={cn(INLINE, "inline-flex min-h-11 items-center")}>
                        {r.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {sources.length > 0 && (
              <div>
                <h2 className="text-[1rem] font-semibold text-fg">Sources</h2>
                <ol className="mt-4 space-y-1.5 text-pretty text-[0.8125rem] leading-relaxed text-fg-3">
                  {sources.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className={INLINE}>
                        {s.name}
                      </a>
                      <ReadOn date={s.read} />
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 12: CTA */}
      <CTABand
        eyebrow={page.navLabel}
        title="Let's build your website."
        lead={`Tell us what the site has to do and who it is for. A strategist replies within one working day, from our team in ${site.address.city}.`}
        whatsappTopic={topic}
        contactHref="/contact?need=build"
      />
    </>
  );
}

/* ———————————————————————— Pieces ———————————————————————— */

function Facts({ page }: { page: IndustryWebPage }) {
  return (
    <aside aria-label={`${page.navLabel} at a glance`} className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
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
 * A page's only piece of real work, large: the picture beside its line (as GccWebPage's one-item layout and
 * ConceptFeature), in the picture's own ratio so nothing of the client's screen is cut; a portrait picture keeps the
 * 16:10 frame with its own crop
 */
function WorkFeature({ w }: { w: NonNullable<IndustryWebPage["work"]>[number] }) {
  const cs = getCaseStudy(w.caseStudy)!;
  const wide = w.image.width / w.image.height >= 1.2;
  return (
    <Link href={`/case-studies/${cs.slug}`} className="group mt-6 grid gap-6 md:grid-cols-12 md:items-center md:gap-10">
      <div
        className={cn("relative isolate min-w-0 overflow-hidden rounded-[8px] bg-surface-1 md:col-span-7", !wide && "aspect-[16/10]")}
        style={wide ? { aspectRatio: `${w.image.width} / ${w.image.height}` } : undefined}
      >
        <Image
          src={w.image.src}
          alt={w.image.alt}
          fill
          sizes="(min-width: 768px) 56vw, 100vw"
          className="object-cover"
          style={{ objectPosition: w.image.position ?? "50% 0%" }}
        />
      </div>
      <div className="min-w-0 md:col-span-5">
        <h4 className="text-balance text-h3 font-semibold text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432]">{cs.name}</h4>
        <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{w.line}</p>
      </div>
    </Link>
  );
}

function Team({ topic }: { topic: string }) {
  return (
    <div data-lint-template="" className="mt-8 border-t border-line pt-5">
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
