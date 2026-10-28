/**
 * /projects/<slug>: a concept build's write-up (founder, 27 Oct 2026). One page per concept in
 * src/content/concept-builds.ts: a real, working website Marketlube designed and built for a FICTIONAL brand.
 * The page says so in its title, hero, honesty line, alt text, share card and schema; the demo itself
 * (/projects/<slug>/live, public/demos/<slug>/) is noindex and carries the kit's label bar on every page.
 *
 * Sections: hero (crumbs, the brand, the keyword kicker in the H1, the honesty line, open-live and talk-to-us,
 * the facts) → the live homepage in a desktop frame and a phone frame → the design decisions → what the
 * homepage includes and the features → full-page screenshots (desktop and phone) → palette, type and stack →
 * the country page and services links → other concept builds → CTA.
 *
 * Schema: CreativeWork (genre "Concept website", creator the Organization, about the industry; never a
 * client, Review, rating or LocalBusiness) + BreadcrumbList via the crumbs.
 */
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/ui/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { DevicePreview } from "@/components/projects/DevicePreview";
import { C, INK } from "@/components/sections/places/markets";
import { article, conceptBuilds, getConceptBuild, livePath, MARKET_IN, type ConceptBuild } from "@/content/concept-builds";
import { industryWebPages } from "@/content/industry-web";
import { industryWebPageIndexable } from "@/lib/gates";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return conceptBuilds.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getConceptBuild((await params).slug);
  if (!c) return {};
  const path = `/projects/${c.slug}`;
  const long = c.title.length + " | Marketlube".length > 60;
  return buildMetadata({ title: c.title, description: c.description, path, absoluteTitle: long, type: "article" });
}

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";
/** A label inside a sentence: "Car rental websites" → "car rental websites"; "Ayurveda websites" keeps its capital */
const inSentence = (label: string) => (/^Ayurveda\b/.test(label) ? label : label.charAt(0).toLowerCase() + label.slice(1));

/** Related industries share a group, so a Doha fit-out build sits with the Jeddah and Muscat construction builds */
const GROUP: Record<string, string> = {
  "Car rental": "car rental",
  College: "education",
  School: "education",
  "Training institute": "education",
  "Coaching academy": "education",
  Construction: "building",
  "Fit-out and contracting": "building",
  "Home builder": "building",
};
const groupOf = (c: ConceptBuild) => GROUP[c.industry] ?? c.industry;

/**
 * Three other builds: the same industry group first, then the builds that follow this one in the hub's order
 * (wrapping round), so every write-up gets two to four links from the others instead of the first UAE builds taking them all.
 */
function othersFor(c: ConceptBuild): ConceptBuild[] {
  const at = conceptBuilds.findIndex((o) => o.slug === c.slug);
  const n = conceptBuilds.length;
  return conceptBuilds
    .map((o, i) => ({ o, near: Number(groupOf(o) === groupOf(c)), step: (i - at + n) % n }))
    .filter((x) => x.o.slug !== c.slug)
    .sort((a, b) => b.near - a.near || a.step - b.step)
    .slice(0, 3)
    .map((x) => x.o);
}

export default async function ConceptBuildPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getConceptBuild((await params).slug);
  if (!c) notFound();
  const path = `/projects/${c.slug}`;
  const live = livePath(c.slug);
  const where = `${c.city}, ${c.country}`;
  const others = othersFor(c);
  // the industry website page that shows this build as a sample (28 Oct 2026), while it is indexable
  const industryPage = industryWebPages.find((p) => p.concepts.includes(c.slug) && industryWebPageIndexable(p));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${SITE_URL}${path}#work`,
    name: `${c.brand}: ${article(c.kind)} ${c.kind} concept for ${c.city}`,
    genre: "Concept website",
    description: c.summary,
    url: `${SITE_URL}${path}`,
    image: `${SITE_URL}${c.shots.cover.src}`,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    dateCreated: c.added,
    inLanguage: c.languages.map((l) => (/arabic/i.test(l) ? "ar" : /malayalam/i.test(l) ? "ml" : "en")).filter((v, i, a) => a.indexOf(v) === i),
    about: { "@type": "Thing", name: `${c.industry} websites in ${where}` },
    keywords: [c.kind, `${c.kind} ${c.city}`, "website development", "concept build"].join(", "),
    isAccessibleForFree: true,
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. Hero */}
      <PageHero
        crumbs={[
          { name: "Projects", path: "/projects" },
          { name: c.brand, path },
        ]}
        eyebrow={`Concept build · ${c.city}`}
        title={[c.brand]}
        size="l"
        actionsFirst
        kicker={c.kicker}
        summary={
          <>
            <p>{c.summary}</p>
            <p className="mt-4 text-[0.9375rem] text-fg-3">
              A concept build: {c.brand} is a fictional brand we created to show how we design and build {article(c.kind)} {c.kind} for{" "}
              {c.city}. It is not a client and not a real company; our client work is on the{" "}
              <Link href="/work" className={link}>
                work page
              </Link>
              .
            </p>
          </>
        }
        actions={
          <>
            <Button href={live} size="lg" arrow target="_blank" rel="noopener">
              Open the live site
            </Button>
            <Button href="/contact" variant="glass" size="lg">
              Plan a site like this
            </Button>
          </>
        }
        aside={<Facts c={c} />}
      />

      {/* 2. The live homepage, desktop and phone */}
      <section aria-label={`The ${c.brand} homepage, live`} className="container-x section-y">
        <SplitHeading className="max-w-[20ch] text-display-l text-fg">The complete homepage, live</SplitHeading>
        <p className="mt-5 max-w-[62ch] text-lead text-fg-2">
          Both frames run the real site. Scroll inside them, try the {c.features[0] ? c.features[0].toLowerCase() : "interactions"}, or{" "}
          <a href={live} target="_blank" rel="noopener" className={link}>
            open it in a new tab
          </a>
          {c.extraPages?.length ? (
            <>
              {" "}
              ({c.extraPages.map((p, i) => (
                <span key={p.href}>
                  {i > 0 ? ", " : ""}
                  <a href={p.href} target="_blank" rel="noopener" className={link}>
                    {p.label}
                  </a>
                </span>
              ))}
              )
            </>
          ) : null}
          .
        </p>
        <div className="mt-10 md:mt-14">
          <DevicePreview src={live} brand={c.brand} cover={c.shots.cover} />
        </div>
      </section>

      {/* 3. Design decisions */}
      <section aria-label="Design decisions" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[20ch] text-display-l text-fg">
          {`How we designed ${article(c.kind)} ${c.kind} for ${c.city}`}
        </SplitHeading>
        <ul className="mt-10 grid gap-x-10 gap-y-8 border-t border-line pt-8 md:mt-14 md:grid-cols-2">
          {c.decisions.map((d) => (
            <li key={d.title}>
              <h3 className="text-h4 font-semibold text-fg">{d.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{d.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. What the homepage includes, and the features */}
      <section aria-label="What the homepage includes" className="container-x section-y border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-h2 font-semibold text-fg">What the homepage includes</h2>
            <ol className="mt-6 border-t border-line">
              {c.sections.map((s, i) => (
                <li key={s} className="flex gap-4 border-b border-line py-3 text-[0.9375rem] text-fg-2">
                  <span aria-hidden className="tnum w-6 shrink-0 text-fg-4">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-6">
            <h2 className="text-h2 font-semibold text-fg">Features and interactions</h2>
            <ul className="mt-6 border-t border-line">
              {c.features.map((f) => (
                <li key={f} className="border-b border-line py-3 text-[0.9375rem] text-fg-2">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Full-page screenshots */}
      <section aria-label="Full-page screenshots" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[20ch] text-display-l text-fg">The whole page, top to bottom</SplitHeading>
        <div className="mt-10 grid items-start gap-8 md:mt-14 md:grid-cols-12">
          <figure className="md:col-span-8">
            <div
              className="max-h-[50vh] overflow-hidden rounded-[10px] border border-line-2 md:max-h-[78vh] md:overflow-y-auto"
              tabIndex={0}
              aria-label={`Full desktop screenshot of the ${c.brand} concept build`}
            >
              <Image
                src={c.shots.desktop.src}
                width={c.shots.desktop.width}
                height={c.shots.desktop.height}
                sizes="(min-width: 1024px) 760px, 92vw"
                alt={`Full-page screenshot of the ${c.brand} homepage on a desktop screen (concept build by Marketlube; ${c.brand} is a fictional brand)`}
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-[0.8125rem] text-fg-3">
              Desktop at 1440 px, the full homepage. <span className="max-md:hidden">Scroll the picture, or </span>
              <a href={c.shots.desktop.src} target="_blank" rel="noopener" className={link}>
                open the full screenshot
              </a>
              .
            </figcaption>
          </figure>
          <figure className="md:col-span-4">
            <div
              className="mx-auto max-h-[50vh] max-w-[320px] overflow-hidden rounded-[18px] border border-line-2 md:max-h-[78vh] md:overflow-y-auto"
              tabIndex={0}
              aria-label={`Full phone screenshot of the ${c.brand} concept build`}
            >
              <Image
                src={c.shots.mobile.src}
                width={c.shots.mobile.width}
                height={c.shots.mobile.height}
                sizes="320px"
                alt={`Full-page screenshot of the ${c.brand} homepage on a phone (concept build by Marketlube; ${c.brand} is a fictional brand)`}
                className="h-auto w-full"
              />
            </div>
            {/* left-aligned at the phone shot's width, like every other caption on the page */}
            <figcaption className="mx-auto mt-3 max-w-[320px] text-[0.8125rem] text-fg-3">
              Phone at 390 px, the full homepage.{" "}
              <a href={c.shots.mobile.src} target="_blank" rel="noopener" className={link}>
                Open the full screenshot
              </a>
              .
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 6. Palette, type and stack */}
      <section aria-label="Palette, type and stack" className="container-x section-y border-t border-line">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-h2 font-semibold text-fg">Palette and type</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {c.palette.map((p) => (
                <li key={p.hex} className="flex items-center gap-3 rounded-[8px] border border-line px-3 py-2 text-[0.8125rem] text-fg-2">
                  <span aria-hidden className="size-6 rounded-[4px] border border-line-2" style={{ backgroundColor: p.hex }} />
                  {p.name} <span className="tnum text-fg-3">{p.hex}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] text-fg-2">Type: {c.fonts.join(", ")}.</p>
            <p className="mt-2 text-[0.9375rem] text-fg-2">Languages: {c.languages.join(", ")}.</p>
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-h2 font-semibold text-fg">How it is built</h2>
            <ul className="mt-6 border-t border-line">
              {c.stack.map((s) => (
                <li key={s} className="border-b border-line py-3 text-[0.9375rem] text-fg-2">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. For your business */}
      <section aria-label="A site like this for your business" className="container-x section-y border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[18ch] text-display-l text-fg lg:col-span-5">
            {`Need ${article(c.kind)} ${c.kind} like this?`}
          </SplitHeading>
          <div className="max-w-[62ch] space-y-5 text-lead text-fg-2 lg:col-span-7">
            <p>
              We design and build sites like this one for real businesses, with your brand, your photographs, your
              prices and the forms wired to your team. See{" "}
              {industryPage ? (
                <>
                  <Link href={`/${industryPage.slug}`} className={link}>
                    {`what goes into ${inSentence(industryPage.navLabel)}`}
                  </Link>
                  ,{" "}
                </>
              ) : null}
              our{" "}
              <Link href="/services/web-development" className={link}>
                web development service
              </Link>
              , our{" "}
              <Link href="/pricing" className={link}>
                website prices
              </Link>
              {c.countryPage ? (
                <>
                  {" "}
                  and how we work with businesses in{" "}
                  <Link href={c.countryPage} className={link}>
                    {c.market === "kerala" ? "Calicut and Kerala" : MARKET_IN[c.market]}
                  </Link>
                </>
              ) : null}
              , or browse{" "}
              <Link href="/projects" className={link}>
                every concept build
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {c.faqs?.length ? (
        <section aria-label="Questions" className="container-x section-y border-t border-line">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
            <SplitHeading className="max-w-[14ch] text-h2 text-fg lg:col-span-4">Questions</SplitHeading>
            <FAQ items={c.faqs} className="lg:col-span-8" />
          </div>
        </section>
      ) : null}

      {/* 8. Other concept builds */}
      {others.length > 0 && (
        <section aria-label="Other concept builds" className="container-x section-y border-t border-line">
          <h2 className="text-h2 font-semibold text-fg">More concept builds</h2>
          <ul className="mt-8 grid gap-8 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/projects/${o.slug}`} className="group block">
                  <div className="overflow-hidden rounded-[10px] border border-line">
                    <Image
                      src={o.shots.cover.src}
                      width={o.shots.cover.width}
                      height={o.shots.cover.height}
                      sizes="(min-width: 768px) 30vw, 92vw"
                      alt={`The ${o.brand} concept build homepage (a fictional brand)`}
                      className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                  <p className="mt-3 text-[0.8125rem] text-fg-3">
                    Concept build · {o.industry} · {o.city}
                  </p>
                  <p className="text-h4 font-semibold text-fg">{o.brand}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CTABand
        eyebrow="Websites"
        title="Want yours built like this?"
        lead="Tell us about your business. We'll plan the pages, the bookings or enquiries, and the launch."
      />
    </>
  );
}

function Facts({ c }: { c: ConceptBuild }) {
  const rows = [
    { label: "Status", value: "Concept build, not client work" },
    { label: "Industry", value: c.industry },
    { label: "Market", value: `${c.city}, ${c.country}` },
    { label: "Languages", value: c.languages.join(" and ") },
    { label: "Built by", value: "Marketlube, Calicut" },
  ];
  return (
    <aside aria-label={`${c.brand} at a glance`} className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
      <p className="text-[0.8125rem] font-semibold">At a glance</p>
      <dl className="mt-5 border-t border-[#0b0d12]/20">
        {rows.map((f) => (
          <div key={f.label} className="flex min-h-12 items-baseline justify-between gap-4 border-b border-[#0b0d12]/20 py-3">
            <dt className="shrink-0 whitespace-nowrap text-[0.8125rem] text-[#0b0d12]/70">{f.label}</dt>
            <dd className="text-right text-[1rem] font-semibold leading-snug tracking-[-0.01em] text-balance">{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
