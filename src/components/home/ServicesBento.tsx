/**
 * Home services — "<N> disciplines. One team." (art direction v3); N is
 * spelled out from services.length, so adding a service updates the heading.
 * An editorial bento per pillar: a flat colour block carries the pillar word
 * (lime "grow", tangerine "brand", cyan "build", like the hero's word
 * tiles), followed by one tile per service — real Marketlube work, one reel,
 * a colour block where a picture wouldn't be honest — with a caption under
 * each (name, one line, the real client shown). Every service tile is a
 * link to /services/[slug]; captions wrap, never truncate.
 *
 * xl (≥1280, 12 cols)  Grow   [grow 2][Performance 4][Social 3][SEO 3]
 *                      Brand  [brand 2][Branding 4][Packaging 2][Video 2][AI video 2]
 *                      Build  [build 2][Web 5][E-commerce 5]
 *                             [UI/UX 3][CRM 4][Portals 5]
 *                             [App 4][IT support 5][Strategy call 3]
 * md–lg (6 cols)       [word 2][feature 4] then pairs of 3 (brand: three 2s)
 * phones (2 cols)      Grow · Brand · Build tabs (<Segmented from="md">), one
 *                      band at a time: pairs of square tiles; AI video
 *                      (brand's odd one out) and the call-to-action span
 *                      both columns; "All N services" closes the section.
 *                      Inactive bands stay in the HTML (hidden="until-found").
 * The brand block leads its band (not trailing) so the two colour words
 * "ai video" and "brand" never sit side by side and read as one phrase.
 */
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceVisual, WordBlock, WORD_EM, serviceCredit } from "@/components/home/ServiceVisual";
import { ServicesPlayer } from "@/components/home/services/ServicesPlayer";
import { Segmented } from "@/components/ui/Segmented";
import { services } from "@/content/services";
import { pillars, type PillarKey } from "@/content/site";
import type { ServiceSlug } from "@/content/types";
import { numberWord } from "@/components/home/format";
import { cn } from "@/lib/cn";
import s from "@/components/home/services/editorial.module.css";

/** numberWord stops at twelve; the teens keep the heading spelled out */
const TEENS = ["Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
const countWord = (n: number) => numberWord(n) || TEENS[n - 13] || "";

/** Pillar block colours (ink on signal); the colour is also the hover-arrow accent */
const PILLAR: Record<PillarKey, { bg: string; fg: string; span: string }> = {
  grow: { bg: "#c6f432", fg: "#0b0d12", span: "md:col-span-2" },
  brand: { bg: "#ff6b2c", fg: "#0b0d12", span: "md:col-span-2" },
  build: { bg: "#4cc9ff", fg: "#0b0d12", span: "md:col-span-2" },
};

/**
 * Column spans: md–lg on 6 columns, xl on 12 (literal classes for Tailwind).
 * `media` adds classes to the picture box (the phone-wide AI video banner).
 */
const SPAN: Record<ServiceSlug, { cls: string; md: number; xl: number; media?: string }> = {
  "performance-marketing": { cls: "md:col-span-4 xl:col-span-4", md: 4, xl: 4 },
  "social-media-marketing": { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  seo: { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  branding: { cls: "md:col-span-4 xl:col-span-4", md: 4, xl: 4 },
  "packaging-design": { cls: "md:col-span-2 xl:col-span-2", md: 2, xl: 2 },
  "video-production": { cls: "md:col-span-2 xl:col-span-2", md: 2, xl: 2 },
  "ai-video-production": {
    cls: "col-span-2 md:col-span-2 xl:col-span-2",
    md: 2,
    xl: 2,
    // a 2:1 banner on phones instead of a full-width square (beats the module's aspect-ratio: 1)
    media: "max-md:aspect-[2/1]!",
  },
  "web-development": { cls: "md:col-span-4 xl:col-span-5", md: 4, xl: 5 },
  "ecommerce-development": { cls: "md:col-span-3 xl:col-span-5", md: 3, xl: 5 },
  "ui-ux-design": { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  "crm-development": { cls: "md:col-span-3 xl:col-span-4", md: 3, xl: 4 },
  "custom-software-development": { cls: "md:col-span-3 xl:col-span-5", md: 3, xl: 5 },
  "app-development": { cls: "md:col-span-3 xl:col-span-4", md: 3, xl: 4 },
  "it-support": { cls: "md:col-span-3 xl:col-span-5", md: 3, xl: 5 },
};
const XL_COL = 92; // (1280 − 11 × 16) / 12

/** next/image `sizes` from the tile's column spans */
function sizesFor(slug: ServiceSlug) {
  const { md, xl } = SPAN[slug];
  return `(min-width: 1280px) ${xl * XL_COL + (xl - 1) * 16}px, (min-width: 768px) ${Math.round((md / 6) * 92)}vw, 46vw`;
}

const delay = (k: number) => ({ "--d": `${k * 60}ms` }) as CSSProperties;

export function ServicesBento() {
  const keys = Object.keys(pillars) as PillarKey[];
  const bands = keys
    .map((key) => ({ key, items: services.filter((sv) => sv.pillar === key) }))
    .filter((b) => b.items.length);
  const word = services.length > 3 ? countWord(services.length) : "";

  return (
    <ServicesPlayer
      labelledBy="services-title"
      className={cn(s.root, "bg-[linear-gradient(180deg,var(--color-bg)_0%,var(--color-bg-2)_18%,var(--color-bg-2)_100%)]")}
    >
      <div className="container-x section-y">
        {/* ——— Header ——— */}
        <div className={s.headTop}>
          <p className={s.kicker}>What we do</p>
          <Link href="/services" className={s.allLink}>
            All services
            <ArrowRight aria-hidden strokeWidth={1.75} />
          </Link>
        </div>
        <div className="mb-[var(--space-head)]">
          <SplitHeading as="h2" className="max-w-[20ch] text-display-l text-fg">
            <span id="services-title">
              {word ? `${word} disciplines.` : "Every discipline."} <span className="text-fg-3">One team.</span>
            </span>
          </SplitHeading>
          <Reveal delay={0.1} className="mt-6 lg:ml-[50%] lg:mt-8 lg:pl-2">
            <p className="max-w-[44ch] text-lead text-fg-2">
              Strategy, creative and engineering from one growth partner in Calicut. Nothing gets lost between
              agencies, and every rupee you spend has to earn its keep.
            </p>
          </Reveal>
        </div>

        {/* ——— Pillar bands (tabs on phones, all three from md) ——— */}
        <Segmented
          label="Services by pillar"
          tabs={bands.map((b) => ({ id: b.key, label: pillars[b.key].label, tone: PILLAR[b.key].bg }))}
          from="md"
          tablistClassName={s.tabs}
          panelsClassName={s.bands}
        >
        {bands.map((b, bi) => {
          const p = PILLAR[b.key];
          const last = bi === bands.length - 1;
          return (
            <div
              key={b.key}
              id={`services-${b.key}`}
              className={s.band}
              style={{ "--accent": p.bg } as CSSProperties}
            >
              <div className={s.grid}>
                {/* Pillar block — the band's heading */}
                <div data-sb-cell className={cn(s.cell, p.span)} style={delay(0)}>
                  <div className={s.media}>
                    <WordBlock
                      as="h3"
                      word={pillars[b.key].label}
                      em={WORD_EM[b.key]}
                      bg={p.bg}
                      fg={p.fg}
                    />
                  </div>
                  <div className={s.caption}>
                    <p className={s.pillarBlurb}>{pillars[b.key].blurb}</p>
                  </div>
                </div>

                {b.items.map((sv, k) => {
                  const credit = serviceCredit(sv.slug);
                  return (
                    <Link
                      key={sv.slug}
                      href={`/services/${sv.slug}`}
                      data-sb-cell
                      className={cn(s.cell, SPAN[sv.slug].cls)}
                      style={delay(k + 1)}
                    >
                      <span aria-hidden className={cn(s.media, SPAN[sv.slug].media)}>
                        <ServiceVisual slug={sv.slug} sizes={sizesFor(sv.slug)} />
                      </span>
                      <div className={s.caption}>
                        <h4 className={s.title}>
                          {sv.name}
                          {"\u00a0"}
                          <span aria-hidden className={s.arrow}>
                            →
                          </span>
                        </h4>
                        <p className={s.desc}>{sv.short}</p>
                        {credit && <p className={s.credit}>{credit}</p>}
                      </div>
                    </Link>
                  );
                })}

                {/* Closing call to action, the last tile of the last band */}
                {last && (
                  <Link href="/contact" data-sb-cell className={s.cta} style={delay(b.items.length + 1)}>
                    <div className={s.ctaBox}>
                      <div>
                        <p className={s.ctaTitle}>Not sure where to start?</p>
                        <p className={s.ctaText}>
                          We review your ads, website and funnel, then recommend the two or three services that
                          will move revenue first.
                        </p>
                      </div>
                      <span className={s.ctaLink}>
                        Book a strategy call
                        <ArrowRight aria-hidden strokeWidth={2} />
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          );
        })}
        </Segmented>

        {/* Phones: the way on to every service, after the one band in view */}
        <Link href="/services" className={cn(s.allLink, s.allLinkEnd)}>
          All {services.length} services
          <ArrowRight aria-hidden strokeWidth={1.75} />
        </Link>
      </div>
    </ServicesPlayer>
  );
}
