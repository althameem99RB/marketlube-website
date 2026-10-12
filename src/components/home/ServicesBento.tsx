/**
 * Home services — "<N> disciplines. One team." (art direction v3); N is
 * spelled out from the service pages that pass their gate (serviceIndexable;
 * push 24b, 24b-2), so adding a service updates the heading.
 * An editorial bento per pillar: a flat colour block carries the pillar word
 * (lime "grow", tangerine "brand", cyan "build", like the hero's word
 * tiles), followed by one tile per service with a caption under each (name,
 * one line). Tiles with real work relay it, newest first, one tile of the
 * section changing at a time, a chip naming each client; Web and E-commerce
 * show the sites we built scrolling; a colour block stays where a picture
 * wouldn't be honest (docs/progress/work-slider-spec.md 4.4). Every service
 * tile is a link to /services/[slug]; captions wrap, never truncate.
 *
 * xl (≥1280, 12 cols)  Grow   [grow 2][Performance 4][Social 3][SEO 3]
 *                      Brand  [brand 2][Branding 2][Packaging 2][Video 2][AI video 2][SaaS videos 2]
 *                      Build  [build 2][Web 5][E-commerce 5]
 *                             [UI/UX 3][CRM 4][Portals 5]
 *                             [AI automation 3][App 3][IT support 3][Strategy call 3]
 * md–lg (6 cols)       [word 2][feature 4] then pairs of 3 (build: CRM,
 *                      Portals and AI automation as three 2s)
 * phones (2 cols)      Grow · Brand · Build tabs (<Segmented from="md">), one
 *                      band at a time: pairs of square tiles; AI automation
 *                      (build's odd one out, a 2:1 banner) and the
 *                      call-to-action span both columns; "All N services"
 *                      closes the section. Inactive bands stay in the HTML
 *                      (hidden="until-found").
 * Release 16 (4 Oct 2026) added SaaS explainer videos to Brand (six 2-column
 * tiles at xl, pairs of 3 from md, AI video no longer a phone banner) and AI
 * automation to Build.
 * The brand block leads its band (not trailing) so the two colour words
 * "ai video" and "brand" never sit side by side and read as one phrase.
 *
 * Xale as the platform (12 Oct 2026, docs/research/xale-platform-2026-10-12/
 * links.md "Home"): the CRM tile is still, Xale CRM's dashboard, and its
 * credit links xale.in/platform. A link never sits inside a link, so that
 * one tile is a block whose title carries the link to the service page,
 * stretched over the whole tile (editorial.module.css .tile, .tileLink),
 * with the credit's own link above it; every other tile is one link, as
 * before.
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceVisual, WordBlock, WORD_EM, serviceCredit, serviceCreditHref, type TileFeed } from "@/components/home/ServiceVisual";
import { ServicesPlayer } from "@/components/home/services/ServicesPlayer";
import { MotionControl } from "@/components/work-slider/MotionGroup";
import { FRESH_DAYS, daysBetween, freshLead, serviceSlides, siteProps, sites, slides, toClient, today, type WorkSlide } from "@/lib/work-slides";
import { Segmented } from "@/components/ui/Segmented";
import { services } from "@/content/services";
import { proposalHubIndexable } from "@/content/proposals";
import { serviceIndexable } from "@/lib/gates";
import { pillars, type PillarKey } from "@/content/site";
import type { ServiceSlug } from "@/content/types";
import { numberWord } from "@/components/home/format";
import { cn } from "@/lib/cn";
import { outsideLinkProps } from "@/lib/xale-links";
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

type Span = { cls: string; md: number; xl: number; media?: string };

/**
 * Column spans: md–lg on 6 columns, xl on 12 (literal classes for Tailwind).
 * `media` adds classes to the picture box (the phone-wide AI video banner).
 * Build's spans are for its eight services; with the ERP page (push 25)
 * BUILD_NINE takes over (spanOf), so the band's rows close in either state.
 */
const SPAN: Record<ServiceSlug, Span> = {
  "performance-marketing": { cls: "md:col-span-4 xl:col-span-4", md: 4, xl: 4 },
  "social-media-marketing": { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  seo: { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  branding: { cls: "md:col-span-4 xl:col-span-2", md: 4, xl: 2 },
  "packaging-design": { cls: "md:col-span-3 xl:col-span-2", md: 3, xl: 2 },
  "video-production": { cls: "md:col-span-3 xl:col-span-2", md: 3, xl: 2 },
  "ai-video-production": { cls: "md:col-span-3 xl:col-span-2", md: 3, xl: 2 },
  "saas-explainer-videos": { cls: "md:col-span-3 xl:col-span-2", md: 3, xl: 2 },
  "web-development": { cls: "md:col-span-4 xl:col-span-5", md: 4, xl: 5 },
  "ecommerce-development": { cls: "md:col-span-3 xl:col-span-5", md: 3, xl: 5 },
  "ui-ux-design": { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  "crm-development": { cls: "md:col-span-2 xl:col-span-4", md: 2, xl: 4 },
  "custom-software-development": { cls: "md:col-span-2 xl:col-span-5", md: 2, xl: 5 },
  "ai-automation": {
    cls: "col-span-2 md:col-span-2 xl:col-span-3",
    md: 2,
    xl: 3,
    // build's odd one out on phones: a 2:1 banner instead of a full-width square (beats the module's aspect-ratio: 1)
    media: "max-md:aspect-[2/1]!",
  },
  "app-development": { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  "it-support": { cls: "md:col-span-3 xl:col-span-3", md: 3, xl: 3 },
  // only while services.ts lists it, under BUILD_NINE's spans
  "erp-development": { cls: "md:col-span-2 xl:col-span-3", md: 2, xl: 3 },
};

/**
 * Build with the ERP page (push 25): nine services, so its rows close at every width:
 * xl [pillar 2 · web 5 · store 5] [ui/ux 3 · crm 3 · software 3 · erp 3] [ai 3 · app 3 · it 3 · the call to action 3];
 * md [pillar 2 · web 4] [store 3 · ui/ux 3] [crm 2 · software 2 · erp 2] [ai 2 · app 2 · it 2], then the call to action;
 * phones two across, ten cells (AI automation needs no 2:1 banner to close the band).
 */
const BUILD_NINE: Partial<Record<ServiceSlug, Span>> = {
  "crm-development": { cls: "md:col-span-2 xl:col-span-3", md: 2, xl: 3 },
  "custom-software-development": { cls: "md:col-span-2 xl:col-span-3", md: 2, xl: 3 },
  "erp-development": { cls: "md:col-span-2 xl:col-span-3", md: 2, xl: 3 },
  "ai-automation": { cls: "md:col-span-2 xl:col-span-3", md: 2, xl: 3 },
  "app-development": { cls: "md:col-span-2 xl:col-span-3", md: 2, xl: 3 },
  "it-support": { cls: "md:col-span-2 xl:col-span-3", md: 2, xl: 3 },
};
/** The service pages that may be indexed (SpiderWorks plan 24b-2, D53k): only these get a tile and the count (all 17 today) */
const LISTED = services.filter(serviceIndexable);
const HAS_ERP = LISTED.some((sv) => sv.slug === "erp-development");
const spanOf = (slug: ServiceSlug): Span => (HAS_ERP ? BUILD_NINE[slug] : undefined) ?? SPAN[slug];
const XL_COL = 92; // (1280 − 11 × 16) / 12

/** next/image `sizes` from the tile's column spans */
function sizesFor(slug: ServiceSlug) {
  const { md, xl } = spanOf(slug);
  return `(min-width: 1280px) ${xl * XL_COL + (xl - 1) * 16}px, (min-width: 768px) ${Math.round((md / 6) * 92)}vw, 46vw`;
}

const delay = (k: number) => ({ "--d": `${k * 60}ms` }) as CSSProperties;

/**
 * Tiles that relay their service's real work (the rest stay still: word anchors, the app placeholder, and since the
 * Xale platform release the CRM tile, which shows Xale CRM alone: ServiceVisual SERVICE_LOOK)
 */
const RELAY: ServiceSlug[] = [
  "performance-marketing",
  "social-media-marketing",
  "branding",
  "packaging-design",
  "video-production",
  "ai-video-production",
  "custom-software-development",
];

/**
 * Each tile's work, newest first with a fresh head (docs/progress/work-slider-spec.md 4.4).
 * One section-wide `used` set, so a picture never shows in two tiles (Branding before
 * Packaging: they share brand mockups), and per band the tiles side by side open on
 * different clients. Decorative in the tile (its link names the service), so no alt
 * text in the props.
 */
function bentoFeeds(): Partial<Record<ServiceSlug, TileFeed>> {
  const used = new Set<string>();
  const leads = new Map<PillarKey, Set<string>>();
  const pic = { alt: false, href: false, ratio: false } as const;
  const out: Partial<Record<ServiceSlug, TileFeed>> = {};
  const day = today();
  const lists = RELAY.map((slug) => {
    // every real film may show on the AI video tile, the uncredited lounge chair too (no film is held back, 1 Oct 2026)
    const list = serviceSlides(slug, { salt: `bento:${slug}`, head: 1, max: 8, perClient: 3 }, used, undefined, day);
    list.forEach((x) => used.add(x.id));
    return { slug, list };
  });
  // leads per band, never old work over a fresh lead: the tile with the fewest fresh clients chooses first
  // (Packaging's only new piece is Ynad's, so Branding beside it opens on another new client)
  const choice = (l: WorkSlide[]) => new Set(l.filter((x) => daysBetween(x.added, day) <= FRESH_DAYS).map((x) => x.client)).size;
  for (const t of [...lists].sort((a, b) => choice(a.list) - choice(b.list))) {
    const pillar = services.find((x) => x.slug === t.slug)?.pillar ?? "grow";
    if (!leads.has(pillar)) leads.set(pillar, new Set());
    t.list = freshLead(t.list, leads.get(pillar)!, day);
  }
  for (const { slug, list } of lists) if (list.length >= 2) out[slug] = { slides: list.map((x) => toClient(x, pic)) };
  const living = (kind: "website" | "store", slug: ServiceSlug, craft: "website" | "store") => {
    const caps = sites({ kind, salt: `bento:${slug}`, max: 6 });
    const stills = slides({ crafts: [craft] }, { salt: `bento:${slug}`, head: 1, max: 8, perClient: 3 });
    if (caps.length) out[slug] = { sites: caps.map((c) => siteProps(c, "desktop")), stills: stills.map((x) => toClient(x, pic)) };
    else if (stills.length >= 2) out[slug] = { slides: stills.map((x) => toClient(x, pic)) };
  };
  living("website", "web-development", "website");
  living("store", "ecommerce-development", "store");
  return out;
}

export function ServicesBento() {
  const keys = Object.keys(pillars) as PillarKey[];
  const bands = keys
    .map((key) => ({ key, items: services.filter((sv) => sv.pillar === key && serviceIndexable(sv)) }))
    .filter((b) => b.items.length);
  const word = LISTED.length > 3 ? countWord(LISTED.length) : "";
  const feeds = bentoFeeds();

  return (
    <ServicesPlayer
      labelledBy="services-title"
      className={cn(s.root, "bg-[linear-gradient(180deg,var(--color-bg)_0%,var(--color-bg-2)_18%,var(--color-bg-2)_100%)]")}
    >
      <div className="container-x section-y">
        {/* ——— Header ——— */}
        <div className={s.headTop}>
          <p className={s.kicker}>What we do</p>
          <div className="flex items-center gap-6">
            <MotionControl label="the work in these services" />
            <Link href="/services" className={s.allLink}>
              All services
              <ArrowRight aria-hidden strokeWidth={1.75} />
            </Link>
          </div>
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
                    {/* SEO release 1 (docs/research/product-seo-pages-2026-10-11/plan.md 4.1.6): one line where the
                        software services are listed, to the designs we have scoped and priced (only while that page
                        is indexable: PRACTICES 5.2) */}
                    {b.key === "build" && proposalHubIndexable() && (
                      <Link href="/proposals" className={cn(s.allLink, "mt-1")}>
                        Software we build
                        <ArrowRight aria-hidden strokeWidth={1.75} />
                      </Link>
                    )}
                  </div>
                </div>

                {b.items.map((sv, k) => {
                  const feed = feeds[sv.slug];
                  const credit = serviceCredit(sv.slug, Boolean(feed));
                  const creditHref = serviceCreditHref(sv.slug, Boolean(feed));
                  // a tile whose credit is itself a link (the CRM tile's, to xale.in): a block, the title's link
                  // stretched over it, and the credit's link above that (no link inside a link)
                  if (credit && creditHref)
                    return (
                      <div key={sv.slug} data-sb-cell className={cn(s.cell, s.tile, spanOf(sv.slug).cls)} style={delay(k + 1)}>
                        <span aria-hidden className={cn(s.media, spanOf(sv.slug).media)}>
                          <ServiceVisual slug={sv.slug} sizes={sizesFor(sv.slug)} feed={feed} />
                        </span>
                        <div className={s.caption}>
                          <h4 className={s.title}>
                            <Link href={`/services/${sv.slug}`} className={s.tileLink}>
                              {sv.name}
                              {"\u00a0"}
                              <span aria-hidden className={s.arrow}>
                                →
                              </span>
                            </Link>
                          </h4>
                          <p className={s.desc}>{sv.short}</p>
                          <p className={s.credit}>
                            <a href={creditHref} {...outsideLinkProps(creditHref)} className={s.creditLink}>
                              {credit}
                              <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                          </p>
                        </div>
                      </div>
                    );
                  return (
                    <Link
                      key={sv.slug}
                      href={`/services/${sv.slug}`}
                      data-sb-cell
                      className={cn(s.cell, spanOf(sv.slug).cls)}
                      style={delay(k + 1)}
                    >
                      <span aria-hidden className={cn(s.media, spanOf(sv.slug).media)}>
                        <ServiceVisual slug={sv.slug} sizes={sizesFor(sv.slug)} feed={feed} />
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

        {/* After the bands: a second Pause beside the lowest moving tiles (the living sites),
            on phones beside "All N services"; it shares the section's store with the one above */}
        <div className={s.endRow}>
          {/* Phones: the way on to every service, after the one band in view */}
          <Link href="/services" className={cn(s.allLink, s.allLinkEnd)}>
            All {LISTED.length} services
            <ArrowRight aria-hidden strokeWidth={1.75} />
          </Link>
          <MotionControl label="the work in these services" className={s.endCtrl} />
        </div>
      </div>
    </ServicesPlayer>
  );
}
