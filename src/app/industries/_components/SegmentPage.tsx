/**
 * A buyer page under an industry (push 23, spec §1 and §4.6), from
 * src/content/industries/segments.ts: /industries/education/
 * study-abroad-consultancies first. Its own section set, not the industry
 * template with a new noun (SEO-PRACTICES §2.3):
 *   1 hero: the tagline and the keyword kicker inside the H1, the answer
 *     capsule, the audience line (the first link back to the hub), the
 *     primary button and WhatsApp, and the hero still at its own ratio
 *   2 the content's sections in order, each under its own question (H2):
 *     prose, the services grid (each item linking the service page that
 *     delivers it) and the proof (one card per client, in the client's own
 *     colour, every figure with its label; then the Xale line). Phones: the
 *     services and the proof cards are SwipeRails (one item and a peek),
 *     and a card's paragraph shows its first sentence with the rest behind
 *     "Read more" (LedeFold, open and inline from lg), as does the Xale line:
 *     push 23 round 1, the stacked cards made #proof 3.1 screens at 390 x 844
 *     (MOBILE-DESIGN-PLAN §3.3: proof content ≤ 2.0). A prose section shows
 *     its first paragraph (the answer) on phones and folds the rest behind
 *     "Read more" when it runs past about three lines (LedeFold's rule), open
 *     from md: the page was 14 screens on a phone against 10.5 to 11.5 for an
 *     inner page (§3.3, §5.2: fold, never delete; the words and links stay in
 *     the HTML)
 *   3 the reading list (src/content/reading.ts `segments`)
 *   4 the FAQ, under the content's own heading
 *   5 the closing line back to the hub, then the CTA
 * Every section has its own id with room for the fixed nav, so a section's
 * address can be shared.
 *
 * SEO lint: the content H2s are counted by the h2-family check; template
 * headings (the FAQ's, the reading list's, the CTA's) carry
 * data-lint-h2="skip", and the reading list and the CTA band carry
 * data-lint-template (the overlap check leaves them out).
 * Schema, one graph per block: Service (`@id` url#service, the buyer as a
 * BusinessAudience, the state it serves in India, an OfferCatalog of the
 * services grid, no prices), ItemList of the case studies on the proof
 * cards, BreadcrumbList (PageHero), FAQPage (informational answers only,
 * <FAQ>). No Review, AggregateRating, Course or VideoObject (stills only).
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import type { Industry, IndustrySegment, SegmentProof, SegmentSection } from "@/content/types";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { Disclosure } from "@/components/ui/Disclosure";
import { SocialIcon } from "@/components/ui/Icon";
import { FAQ } from "@/components/ui/FAQ";
import { isHeldHref, LinkedText, MultiLinkedText } from "@/components/ui/LinkedText";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { Reveal } from "@/components/motion/Reveal";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { LedeFold, LEDE_MIN_REST } from "@/components/case-studies/LedeFold";
import { ReadingList } from "@/app/industries/_components/ReadingList";
import { heroLines, heroSize, sentenceName, serviceChip } from "@/app/industries/_components/industry-meta";
import { getCaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { segmentPath } from "@/content/industries/segments";
import { site } from "@/content/site";
import { postsForSegment } from "@/lib/blog";
import { linksByParagraph } from "@/lib/linked-text";
import { ORG_ID, SITE_URL } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

/* ———————————————————————— Schema ———————————————————————— */

/** Service: the page's offer to its buyer, with the services grid as an OfferCatalog (no prices) */
export function segmentServiceJsonLd(seg: IndustrySegment) {
  const url = `${SITE_URL}${segmentPath(seg)}`;
  const items = seg.sections.flatMap((s) => (s.kind === "services" ? s.items : []));
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: seg.title,
    serviceType: seg.schema.serviceType,
    description: seg.summary,
    url,
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": "State",
      name: seg.schema.state,
      containedInPlace: { "@type": "Country", name: "India" },
    },
    audience: { "@type": "BusinessAudience", audienceType: seg.schema.audienceType },
    ...(items.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${seg.name}: what we run`,
            itemListElement: items.map((it) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: it.title,
                ...(getService(it.service) ? { url: `${SITE_URL}/services/${it.service}` } : {}),
              },
            })),
          },
        }
      : {}),
  };
}

/** ItemList of the case studies the proof cards show, in their order */
export function segmentCasesJsonLd(seg: IndustrySegment) {
  const cases = seg.proof.flatMap((p) => getCaseStudy(p.caseStudy) ?? []);
  if (!cases.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Case studies for ${seg.name.toLowerCase()} by ${site.name}`,
    itemListElement: cases.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      url: `${SITE_URL}/case-studies/${c.slug}`,
    })),
  };
}

/* ———————————————————————— Template ———————————————————————— */

/** Shareable section ids land under the fixed nav */
const ANCHOR = "scroll-mt-[calc(var(--nav-h)+1rem)]";
const LIST_LINK =
  "group/lk inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-line-3 underline-offset-[5px] transition-colors duration-hover ease-hover hover:decoration-fg";

export function SegmentPage({ segment: seg, industry }: { segment: IndustrySegment; industry: Industry }) {
  const path = segmentPath(seg);
  const cases = segmentCasesJsonLd(seg);
  const posts = postsForSegment(seg.industry, seg.slug, 4);

  return (
    <>
      <JsonLd data={cases ? [segmentServiceJsonLd(seg), cases] : segmentServiceJsonLd(seg)} />

      {/* 1 — Hero */}
      <PageHero
        crumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${industry.slug}` },
          { name: seg.name, path },
        ]}
        eyebrow={`${sentenceName(industry.name)} marketing · ${seg.name}`}
        title={heroLines(seg.tagline)}
        size={heroSize(seg.tagline)}
        kicker={seg.h1}
        summary={
          <>
            <p>{seg.summary}</p>
            <p className="mt-5 text-[1rem] leading-relaxed text-fg-3">
              <LinkedText text={seg.audience.text} link={seg.audience.link} />
            </p>
          </>
        }
        actions={
          <>
            <Button href={seg.primaryCta.href} size="lg" arrow>
              {seg.primaryCta.text}
            </Button>
            <Button href={whatsappHref(seg.primaryCta.whatsapp)} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
              </span>
            </Button>
          </>
        }
      >
        {/* the still at its own ratio: three reel frames side by side never crop to one */}
        <figure className="container-x hero-fade" style={{ "--d": "0.45s" } as CSSProperties}>
          <div className="overflow-hidden rounded-[6px] bg-[#141925]">
            <Image
              src={seg.hero.src}
              alt={seg.hero.alt}
              width={seg.hero.width}
              height={seg.hero.height}
              priority
              sizes="(min-width: 1360px) 1280px, 100vw"
              className="h-auto w-full"
              style={seg.hero.position ? { objectPosition: seg.hero.position } : undefined}
            />
          </div>
          <figcaption className="mt-2 text-[0.75rem] leading-snug text-fg-3 md:text-right">{seg.hero.caption}</figcaption>
        </figure>
      </PageHero>

      {/* 2 — The content's sections, in order */}
      {seg.sections.map((s) => (
        <Section key={s.id} section={s} seg={seg} />
      ))}

      {/* 3 — Reading (skipped when empty) */}
      <ReadingList title={seg.reading.title} posts={posts} />

      {/* 4 — FAQ */}
      {seg.faqs.length > 0 && (
        <section id="faq" className={cn("container-x section-y border-t border-line", ANCHOR)}>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
              <SplitHeading lintSkip className="max-w-[14ch] text-h2 text-fg">
                {seg.faqTitle}
              </SplitHeading>
            </div>
            <FAQ items={seg.faqs} />
          </div>
        </section>
      )}

      {/* 5 — The closing line, back to the hub, then the CTA */}
      <div className="container-x">
        <p className="max-w-[62ch] border-t border-line pt-8 text-lead text-fg-2 md:pt-10">
          <LinkedText text={seg.closing.text} link={seg.closing.link} />
        </p>
      </div>
      <CTABand eyebrow={seg.cta.eyebrow} title={seg.cta.title} lead={seg.cta.lead} whatsappTopic={seg.primaryCta.whatsapp} />
    </>
  );
}

/* ———————————————————————— Sections ———————————————————————— */

function Section({ section: s, seg }: { section: SegmentSection; seg: IndustrySegment }) {
  if (s.kind === "services") {
    return (
      <section id={s.id} className={cn("bg-bg-2", ANCHOR)}>
        <div className="container-x section-y">
          <div className="mb-8 grid gap-6 sm:mb-10 md:mb-14 lg:grid-cols-12 lg:gap-10">
            <SplitHeading className="max-w-[20ch] text-h2 text-fg lg:col-span-6">{s.h2}</SplitHeading>
            <Reveal className="lg:col-span-6 lg:pt-2">
              <p className="max-w-[56ch] text-lead text-fg-2">{s.lead}</p>
            </Reveal>
          </div>
          {/* phones: a SwipeRail (one item and a peek); from sm a grid, as the industry page's fixes */}
          <Reveal y={16}>
            <SwipeRail
              label={`${seg.name}: what we run`}
              grid={{ from: "sm", cols: 2, lgCols: 3 }}
              listClassName="sm:gap-x-10 sm:gap-y-10 md:gap-y-14"
              itemClassName="flex"
            >
              {s.items.map((it) => {
                const chip = serviceChip(it.service);
                return (
                  <div key={it.title} className="flex w-full flex-col border-t border-line pt-5 max-sm:pt-2">
                    <Link
                      href={`/services/${it.service}`}
                      className="w-fit text-[0.8125rem] font-medium text-fg-3 underline-offset-4 transition-colors hover:text-fg hover:underline max-sm:inline-flex max-sm:min-h-11 max-sm:items-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    >
                      {chip.name}
                    </Link>
                    <h3 className="mt-3 text-[1.25rem] font-semibold leading-snug tracking-[-0.015em] text-fg max-sm:mt-1 pointer-coarse:mt-1">
                      {it.title}
                    </h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">
                      <LinkedText text={it.body} link={it.link} />
                    </p>
                  </div>
                );
              })}
            </SwipeRail>
          </Reveal>
        </div>
      </section>
    );
  }

  if (s.kind === "proof") {
    return (
      <section id={s.id} className={cn("container-x section-y border-t border-line", ANCHOR)}>
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[20ch] text-h2 text-fg lg:col-span-6">{s.h2}</SplitHeading>
          <Reveal className="lg:col-span-6 lg:pt-2">
            <p className="max-w-[56ch] text-lead text-fg-2">{s.intro}</p>
          </Reveal>
        </div>
        {/* phones: a SwipeRail (one card and a peek, as the services grid above); from sm stacked, from lg two up */}
        <Reveal y={16} className="mt-8 sm:mt-10 md:mt-14">
          <SwipeRail
            label={`Case studies for ${seg.name.toLowerCase()}`}
            grid={{ from: "sm", cols: 1, lgCols: 2 }}
            listClassName="sm:gap-x-5 sm:gap-y-12 lg:gap-x-8"
            itemClassName="flex min-w-0"
          >
            {seg.proof.map((p) => (
              <ProofCard key={p.caseStudy} proof={p} />
            ))}
          </SwipeRail>
        </Reveal>
        {seg.xale && (
          <div className="mt-12 grid gap-4 border-t border-line pt-6 md:mt-16 lg:grid-cols-12 lg:gap-10">
            {/* below lg its first sentence, the rest behind "Read more" (LedeFold); a <div>: a <details> can't sit in a <p> */}
            <div className="max-w-[70ch] text-pretty leading-relaxed text-fg-2 lg:col-span-8">
              <LedeFold text={seg.xale.text} />
            </div>
            <ul className="flex flex-wrap gap-x-6 lg:col-span-4 lg:justify-end">
              {seg.xale.links.map((l) => (
                <li key={l.text}>
                  <ListLink href={l.href}>{l.text}</ListLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    );
  }

  // prose: the question beside its paragraphs, each paragraph carrying the links whose words it holds. Phones: the
  // first paragraph (the answer) in view and the rest behind "Read more" when it runs past about three lines
  // (LedeFold's rule); md up, every paragraph open as before
  const links = linksByParagraph(s.body, s.links);
  const para = (text: string, i: number) => (
    <p key={i} className={cn("max-w-[62ch]", i === 0 ? "text-lead text-fg" : "leading-relaxed text-fg-2")}>
      <MultiLinkedText text={text} links={links[i]} />
    </p>
  );
  const [first, ...rest] = s.body;
  const fold = rest.join(" ").length > LEDE_MIN_REST;
  return (
    <section id={s.id} className={cn("container-x section-y border-t border-line", ANCHOR)}>
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <SplitHeading className="max-w-[18ch] text-h2 text-fg lg:col-span-5">{s.h2}</SplitHeading>
        <Reveal className="flex flex-col gap-5 lg:col-span-7 lg:pt-2">
          {para(first, 0)}
          {fold ? (
            <Disclosure
              variant="more"
              openFrom="md"
              summary="Read more"
              summaryOpen="Show less"
              className="-mt-2 md:mt-0"
              contentClassName="flex flex-col gap-5 md:pt-0"
            >
              {rest.map((text, i) => para(text, i + 1))}
            </Disclosure>
          ) : (
            rest.map((text, i) => para(text, i + 1))
          )}
        </Reveal>
      </div>
    </section>
  );
}

/**
 * One client's proof: a flat block in the client's own colour with its name, the body, each figure with its label and
 * source, then the links. Below lg the body shows its first sentence and folds the rest (LedeFold: a <div>, since a
 * <details> can't sit in a <p>); every figure stays in view with its label.
 */
function ProofCard({ proof: p }: { proof: SegmentProof }) {
  const cs = getCaseStudy(p.caseStudy);
  if (!cs) throw new Error(`a buyer page's proof card names "${p.caseStudy}", which is not a case study in src/content/case-studies.ts`);
  return (
    <article className="flex h-full w-full flex-col">
      <div className="flex min-h-[9rem] flex-col justify-between gap-6 rounded-[6px] p-5 md:min-h-[11rem] md:p-7" style={{ backgroundColor: cs.color, color: cs.ink }}>
        <p className="text-[0.8125rem] font-medium opacity-80">{p.eyebrow}</p>
        <h3 className="text-[clamp(1.75rem,1.35rem+1.5vw,2.5rem)] font-semibold leading-[1] tracking-[-0.04em]">{cs.name}</h3>
      </div>
      <div className="mt-5 max-w-[62ch] text-pretty leading-relaxed text-fg-2">
        <LedeFold text={p.body} />
      </div>
      <ul className="mt-6 grid gap-x-6 gap-y-5 border-t border-line pt-5 sm:grid-cols-3">
        {p.stats.map((st) => (
          <li key={st.label} className="min-w-0">
            <p className="tnum text-[clamp(1.75rem,1.4rem+1.2vw,2.25rem)] font-semibold leading-none tracking-[-0.04em] text-fg">{st.value}</p>
            <p className="mt-2 text-[0.9375rem] leading-snug text-fg-2">{st.label}</p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug text-fg-3">{st.source}</p>
          </li>
        ))}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-x-6">
        {p.links.map((l) => (
          <li key={l.text}>
            <ListLink href={l.href}>{l.text}</ListLink>
          </li>
        ))}
      </ul>
    </article>
  );
}

/**
 * A link in a list under a card: another site opens in a new tab; a post or buyer page that isn't open yet
 * stays plain text (the lists are keyed by label: a key rides in the RSC payload, a held post's URL must not)
 */
function ListLink({ href, children }: { href: string; children: string }) {
  if (isHeldHref(href)) return <span className="inline-flex min-h-11 items-center text-[0.9375rem] text-fg-2">{children}</span>;
  // the words and the arrow in one line box, so a label that wraps (a proof card in the phone rail is 298 px wide)
  // keeps its arrow after the last word, not out at the card's edge
  const label = (
    <span>
      {children}
      <ArrowRight
        aria-hidden
        className="ml-1.5 inline size-4 align-[-0.2em] transition-transform duration-200 group-hover/lk:translate-x-0.5"
      />
    </span>
  );
  if (/^https?:\/\//.test(href))
    return (
      <a href={href} target="_blank" rel="noopener" className={LIST_LINK}>
        {label}
      </a>
    );
  return (
    <Link href={href} className={LIST_LINK}>
      {label}
    </Link>
  );
}
