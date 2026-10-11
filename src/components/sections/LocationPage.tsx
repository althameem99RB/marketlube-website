/**
 * Market (location) landing template. Every /digital-marketing-agency-*
 * route renders this from src/content/locations.ts (copy) plus
 * places/markets.ts (look). v3 "natural, not AI": real photographs of the
 * place (Unsplash placeholders, captioned by place), flat signal-colour
 * blocks with ink type, and real Marketlube work — no line-art, glows,
 * glass cards, numbering or mock dashboards. 8 sections:
 *   1 hero: tagline + keyword H1, then a wall — the place, the local time,
 *     the languages its buyers read (in their own scripts), one real project
 *   2 the market: intro, a colour block + photo, the local notes
 *   3 why us: growth-partner reasons (the company numbers stay on home
 *     and /about: "2022" or "14 services" says nothing about a market)
 *   4 services (real creatives) + an industries index
 *   5 proof: real projects only (+ the ZAJEL engagement on UAE pages, and
 *     published Gulf brand studies on Gulf pages, e.g. Tagus Global on
 *     Riyadh). The heading claims the place only when every
 *     project shown is from it; otherwise "Work for Gulf brands." or
 *     "Recent work from the team." (PRACTICES §1.2, §1.3)
 *   6 FAQ + areas served
 *   7 sibling markets as photo tiles
 *   8 CTA
 * Phones (mobile plan §6, fold never delete — every word and link stays in
 * the server HTML): the wall is one swipeable strip of tiles at least
 * 180 px tall (as tall as the tallest tile's copy); the market
 * copy shows two paragraphs and folds the rest into "Read the full … brief"
 * (the first local note stays visible, the others are title rows); the
 * reasons are title rows; services are list rows; the proof is one
 * SwipeRail with the ZAJEL engagement first; the index links are 44 px
 * rows. From sm/lg up (per block) the desktop layout is unchanged.
 * Schema: Service (areaServed State / City / Country, provider → the
 * layout graph's /#organization) + BreadcrumbList + FAQPage. The Calicut
 * office is the layout's /#localbusiness node, never repeated here, and no
 * Gulf page ever carries an address (SEO-PRACTICES §5.4, §6.4).
 *
 * Also exports `officeHours` (alias `studioHours`, kept for older
 * imports) and `locationMetadata` for the route files, llms.txt and the
 * locations sitemap.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { Location, Market, Project } from "@/content/types";
import { CTABand } from "@/components/sections/CTABand";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/ui/FAQ";
import { Media } from "@/components/ui/Media";
import { SocialIcon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { LinkedText } from "@/components/ui/LinkedText";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Art } from "@/components/art/Art";
import { NameBlock } from "@/components/art/NameBlock";
import { JsonLd } from "@/components/seo/JsonLd";
import { getLocation, locations } from "@/content/locations";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { projects, projectYear } from "@/content/projects";
import { site } from "@/content/site";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { brandStudyIndexable, industryIndexable, locationIndexable } from "@/lib/gates";
import { brandStudies, brandStudyPath, coverOf, type BrandStudy } from "@/content/brand-studies";
import { media } from "@/content/media";
import { projectHref } from "@/app/work/_components/project-meta";
import { ZAJEL_LINKABLE } from "@/components/case-studies/linkable";
import { CaseLoop } from "@/components/case-studies/CaseLoop";
import { getCaseStudy } from "@/content/case-studies";
import { cn } from "@/lib/cn";
import { Clock, OpenStatus } from "@/components/sections/places/LiveClock";
import { RelayGroup } from "@/components/work-slider/RelayGroup";
import { RelayCell } from "@/components/work-slider/RelayCell";
import { MotionControl } from "@/components/work-slider/MotionGroup";
import type { LayerSlide } from "@/components/work-slider/relay";
import { freshLead, library, serviceSlides, toClient } from "@/lib/work-slides";
import { RelayIsland } from "@/components/work-slider/RelayIsland";
import { RelayFrame, StaticControl } from "@/components/work-slider/static";
import { LivePause, LiveSlot } from "@/components/work-slider/LiveStill";
import { LiveStillIsland } from "@/components/work-slider/LiveStillIsland";
import { liveImage, type LiveStill } from "@/lib/live-stills";
import { PhotoTile } from "@/components/sections/places/PhotoTile";
import {
  C,
  INK,
  hqCard,
  identities,
  serviceArt,
  type MarketIdentity,
  type Photo,
} from "@/components/sections/places/markets";
import { whatsappHref } from "@/lib/whatsapp";

/* ———————————————————————— Copy helpers ———————————————————————— */

/** "GCC" → "the GCC" mid-sentence; city names stay bare */
function placeName(city: string) {
  return /^(GCC|UAE|Gulf|Middle East)\b/i.test(city) ? `the ${city}` : city;
}
function cap(s: string) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/**
 * Phones: how many intro paragraphs stay open before "Read the full … brief"
 * — the first two while they fit ~600 characters, else just the first (so
 * "decoded" stays within ~1.3 screens at 390). lg up shows them all; the
 * rest is folded, never removed.
 */
function visibleParagraphs(paragraphs: string[], budget = 600) {
  let n = 0;
  let used = 0;
  for (const p of paragraphs) {
    if (n >= 2 || (n > 0 && used + p.length > budget)) break;
    used += p.length;
    n++;
  }
  return Math.max(1, n);
}

/** Tagline → hero lines, one per sentence ("Loud city." / "Clear brand.") */
function heroLines(tagline: string): string[] {
  const sentences = tagline.trim().split(/(?<=[.!?])\s+/).filter(Boolean);
  return sentences.length ? sentences : [tagline];
}

/** "Mo-Sa 09:30-18:30" → "Mon–Sat · 9:30 am to 6:30 pm" */
export function officeHours(hours: string = site.hours) {
  const DAYS: Record<string, string> = { Mo: "Mon", Tu: "Tue", We: "Wed", Th: "Thu", Fr: "Fri", Sa: "Sat", Su: "Sun" };
  const m = hours.match(/^(\w\w)-(\w\w)\s+(\d\d):(\d\d)-(\d\d):(\d\d)$/);
  if (!m) return hours;
  const t = (h: string, min: string) => {
    const n = +h;
    return `${n % 12 || 12}:${min} ${n < 12 ? "am" : "pm"}`;
  };
  return `${DAYS[m[1]] ?? m[1]}–${DAYS[m[2]] ?? m[2]} · ${t(m[3], m[4])} to ${t(m[5], m[6])}`;
}
/** @deprecated older name, kept so existing imports keep working */
export const studioHours = officeHours;

/** Office open/close in minutes after midnight IST (from site.hours) */
function officeWindow() {
  const m = site.hours.match(/(\d\d):(\d\d)-(\d\d):(\d\d)/);
  return m ? [+m[1] * 60 + +m[2], +m[3] * 60 + +m[4]] : [570, 1110];
}
/** Minutes ahead of UTC */
const TZ_OFFSET: Record<string, number> = {
  "Asia/Kolkata": 330,
  "Asia/Dubai": 240,
  "Asia/Muscat": 240,
  "Asia/Riyadh": 180,
  "Asia/Qatar": 180,
  "Asia/Bahrain": 180,
  "Asia/Kuwait": 180,
};
const fmtMin = (min: number) => {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};
/** Whole hours without ":00" ("7 am", "9:30 am"), for the tight six-clock tile */
const fmtMinShort = (min: number) => fmtMin(min).replace(":00 ", " ");
/** Time gap in words: 90 → "90 minutes", 150 → "2½ hours", 60 → "1 hour" */
function fmtGap(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!m) return `${h} ${h === 1 ? "hour" : "hours"}`;
  if (min < 120) return `${min} minutes`;
  if (m === 30) return `${h}½ hours`;
  return `${h} hours ${m} minutes`;
}

/* ———————————————————————— Data helpers ———————————————————————— */

const GULF_MARKETS = ["uae", "ksa", "qatar", "oman", "bahrain", "kuwait"] as const;
type GulfMarket = (typeof GULF_MARKETS)[number];
const isGulf = (m: Market): m is GulfMarket => (GULF_MARKETS as readonly string[]).includes(m);

const COUNTRY_NAME: Record<GulfMarket, string> = {
  uae: "United Arab Emirates",
  ksa: "Saudi Arabia",
  qatar: "Qatar",
  oman: "Oman",
  bahrain: "Bahrain",
  kuwait: "Kuwait",
};

/** The money a client spends in this market, for the growth-partner line */
function moneyWord(loc: Location) {
  const m = loc.markets;
  if (m.length > 1 && m.every(isGulf)) return "dirham and riyal";
  if (m.includes("uae")) return "dirham";
  if (m.includes("ksa") || m.includes("qatar") || m.includes("oman")) return "riyal";
  return "rupee";
}

/** When a project went on the site (its `added` day, else its year): newest first */
const addedOf = (p: Project) => p.added ?? `${p.year}-07-01`;
const byNewest = (a: Project, b: Project) => addedOf(b).localeCompare(addedOf(a));

/**
 * Proof for a market: REAL Marketlube projects only (concept tiles are
 * generated mock-ups — not shown here). Gulf pages also pull real Gulf
 * work from sibling markets. Projects from the page's own city lead, then
 * this market's, then the borrowed ones, each newest first (a sort that
 * keeps the content order among equals), so new work shows up here on its
 * own (founder, 30 Sep 2026); city pages that share a pool rotate the
 * oldest work so each page leads differently.
 *
 * The region page (Kerala; SpiderWorks plan 24a-3, 10 Oct 2026) leads with
 * the clients who have a published case study: a project tied to a "Client"
 * case study through `caseStudy`, or through `story` (one part of a study,
 * which keeps its /work page), one card per client, newest first, then the
 * rest as above. Our own products (Xale, ReelsBuddy: kind "Product") never
 * lead a "Kerala brands" rail. Never add `caseStudy` to a project to get it
 * here: that takes away its /work page (one intent, one URL).
 *
 * Never a project flagged `ownStake` (SpiderWorks plan 24b-3, D53d): Xale's
 * /work row and The Healthy Sugar Company (our co-founder is a small partner)
 * stay off every location page's rail, so HSC left the Kochi rail in push 24b.
 */
function proofProjects(loc: Location): Project[] {
  const gulfPage = loc.markets.some(isGulf);
  const city = loc.city.toLowerCase();
  const pool = projects.filter((p) => p.real && !p.ownStake && (loc.markets.includes(p.market) || (gulfPage && isGulf(p.market))));
  const local = pool.filter((p) => loc.markets.includes(p.market));
  const here = local.filter((p) => p.location.toLowerCase().includes(city)).sort(byNewest);
  let rest = [...local.filter((p) => !here.includes(p)).sort(byNewest), ...pool.filter((p) => !local.includes(p)).sort(byNewest)];
  const cityPage = loc.city !== loc.region && !gulfPage;
  if (cityPage && rest.length) {
    // the rotation moves only the oldest work (all added on one day): newer work keeps its lead
    const oldest = addedOf(rest[rest.length - 1]);
    const newer = rest.filter((p) => addedOf(p) !== oldest);
    const old = rest.filter((p) => addedOf(p) === oldest);
    const shift = 4 % Math.max(1, old.length);
    rest = [...newer, ...old.slice(shift), ...old.slice(0, shift)];
  }
  const ordered = [...here, ...rest];
  if (loc.city === loc.region && !gulfPage) {
    const clients = new Set<string>();
    const lead = [...local].sort(byNewest).filter((p) => {
      const study = p.caseStudy ?? p.story;
      if (!study || getCaseStudy(study)?.kind !== "Client" || clients.has(study)) return false;
      clients.add(study);
      return true;
    });
    return [...lead, ...ordered.filter((p) => !lead.includes(p))].slice(0, 6);
  }
  return ordered.slice(0, 6);
}

/**
 * Gulf brand work that isn't a /work project: published brand studies whose
 * credits link to this market page (Tagus Global → Riyadh), and on the
 * region page every study linked to a Gulf market page. They lead the proof
 * rail (the page's own market first), before the borrowed Gulf projects.
 */
function marketStudies(loc: Location): BrandStudy[] {
  if (!loc.markets.some(isGulf)) return [];
  const own = `/${loc.slug}`;
  const region = loc.markets.length > 1;
  const gulfPages = new Set(locations.filter((l) => l.markets.some(isGulf)).map((l) => `/${l.slug}`));
  return brandStudies.filter(
    (b) => brandStudyIndexable(b) && b.market && (b.market.href === own || (region && gulfPages.has(b.market.href))),
  );
}

/**
 * Robots follow the one proof gate (@/lib/gates, SEO-BUILD-BRIEF A8): a
 * page marked `gate: "local-proof"` stays noindex until ≥3 real projects
 * with a verified client location in that city or market exist. The
 * second argument is ignored — it only keeps older `{ wave }` callers
 * compiling while they move to the gate.
 */
export function locationMetadata(slug: string, _legacy?: { wave?: 1 | 2 }): Metadata {
  const loc = getLocation(slug);
  if (!loc) return {};
  // Keyword part > 47 chars would overflow the " | Marketlube" template
  const absolute = loc.title.length > 47;
  const withBrand = `${loc.title} | ${site.name}`;
  return buildMetadata({
    title: absolute && withBrand.length <= 60 ? withBrand : loc.title,
    absoluteTitle: absolute,
    description: loc.metaDescription,
    path: `/${loc.slug}`,
    noindex: !locationIndexable(loc),
  });
}

/* ———————————————————————— JSON-LD ———————————————————————— */

function areaServed(loc: Location) {
  const gulf = loc.markets.filter(isGulf);
  if (gulf.length) return gulf.map((m) => ({ "@type": "Country", name: COUNTRY_NAME[m] }));
  const country = { "@type": "Country", name: loc.country };
  if (loc.city === loc.region) return { "@type": "State", name: loc.region, containedInPlace: country };
  return {
    "@type": "City",
    name: loc.city,
    containedInPlace: { "@type": "State", name: loc.region, containedInPlace: country },
  };
}

function locationServiceJsonLd(loc: Location) {
  const url = `${SITE_URL}/${loc.slug}`;
  const offers = loc.services.flatMap((slug) => {
    const s = getService(slug);
    return s
      ? [{ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${SITE_URL}/services/${s.slug}` } }]
      : [];
  });
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: loc.title,
    serviceType: "Digital marketing",
    description: loc.metaDescription,
    url,
    provider: { "@id": ORG_ID },
    areaServed: areaServed(loc),
    ...(offers.length
      ? { hasOfferCatalog: { "@type": "OfferCatalog", name: `Marketing services in ${placeName(loc.city)}`, itemListElement: offers } }
      : {}),
  };
}

/* ———————————————————————— Template ———————————————————————— */

const FALLBACK: MarketIdentity = identities["digital-marketing-agency-kerala"];

/** ZAJEL's case study: its colour and its cover (the new website we built, poster + scroll loop) for the UAE proof rail */
const ZAJEL = getCaseStudy("zajel");

const d = (delay: string) => ({ "--d": delay }) as CSSProperties;

/** An in-body link on the first note's colour block: ink, like the text around it */
const INK_LINK = "font-medium text-[#0b0d12] underline decoration-[#0b0d12]/40 underline-offset-4 transition-colors duration-hover hover:decoration-[#0b0d12]";

/**
 * Pages whose local blocks ARE the engagement model (working hours, permits,
 * AED bands) and so carry them as H2s, not H3s under "… decoded." — the
 * Dubai hub, sole owner of the India-bridge intent (SEO-BUILD-BRIEF A12,
 * SEO-KEYWORDS §1.5). The look is unchanged; only the heading level moves.
 */
const ENGAGEMENT_H2 = new Set(["digital-marketing-agency-dubai"]);

export function LocationPage({ location: loc }: { location: Location }) {
  const id = identities[loc.slug] ?? FALLBACK;
  const place = placeName(loc.city);
  const Place = cap(place);
  const adj = loc.city; // "Kerala brands", "GCC brands"
  const gulfPage = loc.markets.some(isGulf);
  const uaePage = loc.markets.includes("uae");
  const services = loc.services.flatMap((s) => getService(s) ?? []);
  // each service's real work, this market's first (the rest fills in), one picture never in two cards,
  // and cards side by side never opening on the same client
  const used = new Set<string>();
  const leads = new Set<string>();
  const serviceWork = new Map(
    services.map((svc) => {
      const list = freshLead(
        serviceSlides(svc.slug, { salt: `loc:${loc.slug}:${svc.slug}`, head: 1, max: 6, perClient: 3 }, used, gulfPage ? "gulf" : "india"),
        leads,
      );
      list.forEach((x) => used.add(x.id));
      return [svc.slug, list.map((x) => toClient(x, { alt: false, href: false, ratio: false }))] as const;
    }),
  );
  // "Industries we know here" links only industry pages with proof (a gated industry is noindex)
  const industries = loc.industries.filter((i) => industryIndexable(i)).flatMap((i) => getIndustry(i) ?? []);
  const studies = marketStudies(loc);
  const proof = proofProjects(loc).slice(0, Math.max(0, 6 - studies.length));
  // ZAJEL (UAE, ongoing): only where the site may link it (live: with written permission)
  const zajel = uaePage && ZAJEL_LINKABLE;
  // the proof rail: cards relay their own pictures; ZAJEL's new website scrolls over its still
  const rail = proofLayout(proof, studies);
  const zLive = zajel && ZAJEL ? liveImage(ZAJEL.cover) : undefined;
  const relays = rail.cells.length > 0;
  // "Work for Dubai brands." only when every project shown is from Dubai (a city page: from the city
  // itself); Gulf pages that borrow sibling-market work say "Gulf", other pages say what it is
  const cityPage = loc.city !== loc.region && !gulfPage;
  const allHere = proof.every(
    (p) => loc.markets.includes(p.market) && (!cityPage || p.location.toLowerCase().includes(loc.city.toLowerCase())),
  );
  const workTitle = allHere ? `Work for ${adj} brands.` : gulfPage ? "Work for Gulf brands." : "Recent work from the team.";
  const paragraphs = loc.intro.split(/\n\n+/).filter(Boolean);
  const shown = visibleParagraphs(paragraphs);
  const [firstNote, ...otherNotes] = loc.local;
  const NoteHeading = ENGAGEMENT_H2.has(loc.slug) ? "h2" : "h3";
  const whatsapp = whatsappHref(`marketing in ${place}`);

  const siblings: Sibling[] = [
    ...(loc.hasOffice ? [] : [{ kind: "color" as const, name: hqCard.name, line: hqCard.line, path: hqCard.path, color: hqCard.color }]),
    // only market pages that pass their gate (SpiderWorks plan 24b-2, D53k): a page held out of Google is never
    // a sibling tile, and returns by itself the day it passes
    ...locations
      .filter((l) => l.slug !== loc.slug && locationIndexable(l))
      .map((l) => {
        const o = identities[l.slug] ?? FALLBACK;
        return { kind: "photo" as const, name: l.city, line: o.postcard, path: `/${l.slug}`, photo: o.photo };
      }),
  ];
  // Keep the row even: the HQ page gets a "talk to us" block in the gap
  if (siblings.length % 3 !== 0) {
    siblings.push({
      kind: "color",
      name: "Somewhere else?",
      line: "We work across India and the GCC. Tell us where you sell.",
      path: "/contact",
      color: C.lime,
    });
  }

  return (
    <>
      {/* The office itself is the layout graph's /#localbusiness; this page only adds its Service */}
      <JsonLd data={locationServiceJsonLd(loc)} />

      {/* 1 — Hero: tagline + keyword H1, then the wall */}
      <PageHero
        crumbs={[{ name: loc.city, path: `/${loc.slug}` }]}
        eyebrow={loc.hasOffice ? `${loc.city} · head office in Calicut` : `${loc.city} · served from Calicut, Kerala`}
        title={heroLines(loc.tagline)}
        kicker={loc.h1}
        summary={<p>{loc.summary}</p>}
        // lg+: the actions show right under the H1 and the answer capsule follows them (visual order only;
        // phones already read H1 → actions → strip → summary), so the two-line tagline, kicker and buttons
        // end above the fold on 1366 × 768 and 1280 × 800 laptops without narrowing the title column
        className="lg:[&_div:has(>h1)]:flex lg:[&_div:has(>h1)]:flex-col lg:[&_h1+div+div]:order-2 lg:[&_h1+div]:order-3"
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Book a free strategy call
            </Button>
            <Button href={whatsapp} variant="glass" size="lg">
              <span className="flex items-center gap-2">
                <SocialIcon name="whatsapp" className="size-4" /> WhatsApp us
              </span>
            </Button>
          </>
        }
      >
        <HeroWall id={id} />
      </PageHero>

      {/* 2 — The market: intro, colour block + photo, local notes */}
      {(paragraphs.length > 0 || loc.local.length > 0) && (
        <section className="container-x section-y">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <SplitHeading className="max-w-[11ch] text-display-l text-fg lg:col-span-5">{`${Place}, decoded.`}</SplitHeading>
            {paragraphs.length > 0 && (
              <Reveal className="flex flex-col gap-5 lg:col-span-7 lg:pt-3">
                {paragraphs.slice(0, shown).map((p, i) => (
                  <Para key={i} first={i === 0}>
                    {p}
                  </Para>
                ))}
                {paragraphs.length > shown && (
                  <Disclosure
                    variant="more"
                    summary={`Read the full ${loc.city} brief`}
                    summaryOpen="Show less"
                    openFrom="lg"
                    className="-mt-2 lg:mt-0"
                    summaryClassName="supports-[selector(::details-content)]:lg:hidden"
                    contentClassName="flex flex-col gap-5 pt-2 lg:pt-0"
                  >
                    {paragraphs.slice(shown).map((p, i) => (
                      <Para key={i}>{p}</Para>
                    ))}
                  </Disclosure>
                )}
              </Reveal>
            )}
          </div>

          {firstNote && (
            <Reveal stagger={0.06} className="mt-8 grid gap-2 sm:mt-12 sm:gap-3 md:mt-16 lg:grid-cols-12">
              <article
                className="flex flex-col justify-end rounded-[8px] p-6 md:p-8 lg:col-span-5"
                style={{ backgroundColor: id.color, color: INK }}
              >
                <NoteHeading className="max-w-[18ch] text-balance text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                  {/* last two words together: no lone "monsoon" */}
                  {firstNote.title.replace(/ (\S+)$/, "\u00a0$1")}
                </NoteHeading>
                <p className="mt-4 max-w-[52ch] text-[0.9375rem] leading-relaxed text-[#0b0d12]/80">
                  <LinkedText text={firstNote.body} link={firstNote.link} className={INK_LINK} />
                </p>
              </article>
              <PhotoTile
                photo={id.photo2}
                className="max-sm:hidden sm:aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]"
                sizes="(min-width: 1360px) 760px, (min-width: 1024px) 56vw, 100vw"
              />
            </Reveal>
          )}

          {otherNotes.length > 0 && (
            <Reveal
              stagger={0.06}
              className="mt-6 grid gap-x-10 max-md:border-t max-md:border-line-2 md:mt-12 md:grid-cols-2 md:gap-y-8"
            >
              {otherNotes.map((l) => (
                <Disclosure
                  key={l.title}
                  summary={l.title}
                  headingAs={NoteHeading}
                  openFrom="md"
                  name={`${loc.slug}-notes`}
                  className="border-line-2 md:border-b-0 md:border-t md:pt-5"
                  summaryClassName="text-[1.125rem] font-semibold tracking-[-0.02em] md:min-h-0 md:py-0 md:text-[1.375rem]"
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
      )}

      {/* 3 — Why us: growth-partner reasons (the company-wide numbers live on home and /about, not on every market) */}
      {loc.whyUs.length > 0 && (
        <section className="bg-bg-2">
          <div className="container-x section-y">
            <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <SplitHeading className="max-w-[12ch] text-display-l text-fg">{`Why ${adj} brands pick us.`}</SplitHeading>
                <Reveal>
                  <p className="mt-6 max-w-[40ch] leading-relaxed text-fg-2">
                    We work as a growth partner, not a supplier: one Calicut team for strategy, creative, media and
                    software, with every {moneyWord(loc)} you spend planned against the number that matters to you,
                    whether that's enquiries, sales or cost per lead.
                  </p>
                </Reveal>
              </div>
              <Reveal
                as="ul"
                stagger={0.06}
                className="grid gap-x-10 max-sm:border-b max-sm:border-line-2 sm:grid-cols-2 sm:gap-y-8 lg:col-span-8 lg:pt-2"
              >
                {loc.whyUs.map((w) => (
                  <li key={w.title} className="border-t border-line-2 sm:pt-5">
                    <Disclosure
                      summary={w.title}
                      headingAs="h3"
                      openFrom="sm"
                      name={`${loc.slug}-why`}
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

      {/* 4 — Services (real creatives) + industries index */}
      {(services.length > 0 || industries.length > 0) && (
        <section className="container-x section-y">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
            <SplitHeading className="max-w-[14ch] text-display-l text-fg lg:col-span-7">{`What we run in ${place}.`}</SplitHeading>
            <p className="max-w-[44ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
              The mix {adj} brands ask us for most: strategy, creative, media and software from one Calicut team. The
              pictures are real Marketlube work.{" "}
              <TextLink href="/services">All services</TextLink>
            </p>
          </div>
          {services.length > 0 && (
            <RelayGroup>
            <div className="mt-4 flex justify-end max-md:hidden">
              <MotionControl label="the work in these services" />
            </div>
            {/* Phones: the first SERVICES_OPEN rows show; the rest fold behind an "All N services" row
                (CSS :has on the closed <details>; the links stay in the HTML, sm+ shows every card).
                Even one extra row folds: the 56 px row is shorter than a service row. From md each
                picture relays that service's work, one card changing at a time (one Pause above). */}
            <div className="max-sm:[&:has(>details:not([open]))_[data-fold]]:hidden">
              <Reveal
                as="ul"
                stagger={0.05}
                className={cn(
                  "mt-6 grid gap-x-3 max-sm:border-b max-sm:border-line sm:mt-10 sm:grid-cols-2 sm:gap-y-10 md:mt-12 lg:grid-cols-3",
                  // three services: one row of three from sm, no hole at 640–1023
                  services.length === 3 && "sm:grid-cols-3",
                  // four (Dubai) or eight (Kerala): rows of four from lg, so no card sits alone on the last row
                  services.length % 4 === 0 && "lg:grid-cols-4",
                )}
              >
                {services.map((svc, i) => (
                  <ServiceItem
                    key={svc.slug}
                    slug={svc.slug}
                    name={svc.name}
                    short={svc.short}
                    gulf={gulfPage}
                    fold={i >= SERVICES_OPEN}
                    work={serviceWork.get(svc.slug)}
                  />
                ))}
              </Reveal>
              {services.length > SERVICES_OPEN && (
                <Disclosure
                  summary={`All ${services.length} services`}
                  summaryOpen="Show fewer"
                  className="sm:hidden"
                  contentClassName="hidden"
                >
                  {null}
                </Disclosure>
              )}
            </div>
            </RelayGroup>
          )}
          {industries.length > 0 && (
            <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 max-sm:gap-1 max-sm:border-t-0 max-sm:pt-0 sm:mt-12 md:mt-16 lg:flex-row lg:items-baseline lg:gap-10">
              <p className="shrink-0 text-[0.875rem] text-fg-3">Industries we know here</p>
              <ul className="flex flex-wrap items-center">
                {industries.map((ind, i) => (
                  <li key={ind.slug} className="flex items-center">
                    <Link
                      href={`/industries/${ind.slug}`}
                      className="inline-flex min-h-11 items-center text-[clamp(1.0625rem,0.95rem+0.55vw,1.5rem)] font-medium tracking-[-0.02em] text-fg transition-colors duration-hover ease-hover hover:text-[#c6f432] focus-visible:text-[#c6f432] max-sm:text-[0.9375rem]"
                    >
                      {ind.name}
                    </Link>
                    {i < industries.length - 1 && (
                      <span aria-hidden className="px-2.5 text-[1.25rem] text-fg-4 max-sm:px-2 max-sm:text-[1.0625rem] md:px-3.5">
                        /
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* 5 — Proof: real work only (+ the ZAJEL engagement on UAE pages, where it may be linked) */}
      {(proof.length > 0 || studies.length > 0 || zajel) && (
        <section id="work" className="border-t border-line" data-motion-group={relays || zLive ? "" : undefined}>
          {relays && <RelayIsland cells={rail.cells} />}
          {zLive && <LiveStillIsland />}
          <div className="container-x section-y">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
              <SplitHeading className="max-w-[13ch] text-display-l text-fg lg:col-span-7">{workTitle}</SplitHeading>
              <p className="max-w-[46ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
                {gulfPage
                  ? `Real Marketlube projects for Gulf brands, covering ${studies.length ? "brand guidelines, " : ""}bilingual identities, packaging and social${zajel ? ", plus our ongoing work for ZAJEL, a Dubai courier" : ""}.`
                  : allHere
                    ? `Real Marketlube projects for brands selling in ${place}.`
                    : `Real Marketlube projects for brands across ${loc.region}, from the same Calicut team.`}{" "}
                <TextLink href="/work">All work</TextLink>
                {relays ? (
                  <>
                    {" "}
                    <StaticControl label="the work in this section" className="ml-1 align-middle" />
                  </>
                ) : zLive ? (
                  <>
                    {" "}
                    <LivePause label="the ZAJEL website" className="ml-1 align-middle" />
                  </>
                ) : null}
              </p>
            </div>
            <ProofRail layout={rail} zajel={zajel} zLive={zLive} label={workTitle.replace(/\.$/, "")} />
          </div>
        </section>
      )}

      {/* 6 — FAQ + areas served */}
      {(loc.faqs.length > 0 || loc.areas.length > 0) && (
        <section className="border-t border-line">
          <div className="container-x section-y">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:col-span-4 lg:self-start">
                <SplitHeading className="max-w-[12ch] text-h2 text-fg">{`${cap(adj)} marketing, answered.`}</SplitHeading>
                {loc.areas.length > 0 && (
                  <Reveal className="mt-8 border-t border-line pt-5">
                    <p className="text-[0.875rem] text-fg-3">Areas we cover</p>
                    <p className="mt-2.5 max-w-[40ch] text-[1rem] leading-relaxed text-fg-2">{loc.areas.join(" · ")}</p>
                  </Reveal>
                )}
              </div>
              {loc.faqs.length > 0 && (
                <div className="lg:col-span-8">
                  <FAQ items={loc.faqs} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 7 — Sibling markets */}
      {siblings.length > 0 && (
        <section className="container-x section-y-tight">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2 className="text-h2 text-fg">
              Same team. <span className="text-fg-3">Other shores.</span>
            </h2>
            <p className="max-w-[42ch] text-[0.9375rem] leading-relaxed text-fg-2">
              One Calicut team runs every market below, each with its own calendar, language and rules.
            </p>
          </div>
          <Reveal as="ul" stagger={0.04} className="mt-8 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
            {siblings.map((s) => (
              <li key={s.path + s.name}>
                <SiblingTile s={s} />
              </li>
            ))}
          </Reveal>
        </section>
      )}

      {/* 8 — CTA */}
      <CTABand
        eyebrow={`Marketing in ${place}`}
        title={`Let's grow in ${place}.`}
        lead={`Tell us what you sell, who buys it and what a customer is worth. A strategist replies within one working day, and after a short call your plan for ${place} follows in writing within 48 hours. Or just say hi on WhatsApp.`}
      />
    </>
  );
}

/* ———————————————————————— Pieces ———————————————————————— */

/** Market copy paragraph — the first one is the lead */
function Para({ first = false, children }: { first?: boolean; children: ReactNode }) {
  return <p className={cn("max-w-[62ch]", first ? "text-lead text-fg" : "leading-relaxed text-fg-2")}>{children}</p>;
}

/** Inline index link; on phones its own 44 px row under the sentence */
function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      // 44 px tall on phones and on every touch screen (tablets, Fold open, landscape phones)
      className="group/tl inline-flex items-center gap-1 whitespace-nowrap font-medium text-fg underline decoration-white/25 underline-offset-4 transition-colors duration-hover ease-hover hover:text-[#c6f432] hover:decoration-[#c6f432] max-sm:mt-1 max-sm:flex max-sm:min-h-11 max-sm:w-fit pointer-coarse:min-h-11"
    >
      {children}
      <ArrowRight
        aria-hidden
        strokeWidth={2}
        className="size-3.5 transition-transform duration-hover-move ease-hover group-hover/tl:translate-x-0.5"
      />
    </Link>
  );
}

/**
 * Hero wall: the place | local time | real work (tall) | languages.
 * Phones: one swipeable strip (the next tile peeking in), every tile at
 * least 180 px and as tall as the tallest, so no tile cuts its own copy
 * (the GCC clock tile needs ~205 px); sm: the 2-column wall; lg: the
 * 12-column wall.
 */
const STRIP_TILE = "max-sm:min-h-[180px] max-sm:shrink-0 max-sm:snap-start";

function HeroWall({ id }: { id: MarketIdentity }) {
  const multi = id.clocks.length > 1;
  return (
    <div className="container-x">
      <div
        aria-label="The market at a glance"
        role="group"
        className="no-scrollbar -ml-[var(--pad-l)] -mr-[var(--pad-r)] flex snap-x snap-mandatory gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain pl-[var(--pad-l)] pr-[var(--pad-r)] scroll-pl-[var(--pad-l)] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-3 sm:overflow-visible sm:px-0 lg:grid-cols-12 lg:grid-rows-[repeat(2,clamp(12.5rem,19vw,17rem))]"
      >
        <PhotoTile
          photo={id.photo}
          sizes="(min-width: 1360px) 660px, (min-width: 1024px) 49vw, (min-width: 640px) 100vw, 58vw"
          className={cn(
            "hero-fade sm:col-span-2 sm:aspect-[16/9] lg:col-span-6 lg:row-span-2 lg:aspect-auto",
            STRIP_TILE,
            "max-sm:w-[58%]",
          )}
          style={d("0.12s")}
        />
        <TimeTile
          id={id}
          className={cn(
            "hero-fade lg:col-span-3",
            multi ? "sm:col-span-2 max-sm:w-[80%]" : "sm:aspect-square lg:aspect-auto max-sm:w-[52%]",
            STRIP_TILE,
          )}
        />
        <WorkTile
          work={id.work}
          className={cn("hero-fade sm:aspect-square lg:col-span-3 lg:row-span-2 lg:aspect-auto max-sm:w-[42%]", STRIP_TILE)}
        />
        <ScriptsTile
          id={id}
          className={cn(
            "hero-fade lg:col-span-3",
            multi ? "sm:aspect-square lg:aspect-auto max-sm:w-[46%]" : "sm:col-span-2 max-sm:w-[56%]",
            STRIP_TILE,
          )}
        />
      </div>
    </div>
  );
}

/** Flat colour tile with the market's local time and our working day in it */
function TimeTile({ id, className }: { id: MarketIdentity; className?: string }) {
  const [open, close] = officeWindow();
  const main = id.clocks[0];
  const shift = TZ_OFFSET["Asia/Kolkata"] - (TZ_OFFSET[main.tz] ?? 330);
  const india = shift === 0;

  if (id.clocks.length > 1) {
    // AST = 150 min behind IST, GST = 90
    return (
      <div className={cn("flex flex-col justify-between gap-4 rounded-[8px] p-4 max-sm:gap-2 max-sm:p-3.5 sm:p-5 lg:p-6", className)} style={{ ...d("0.2s"), backgroundColor: id.color, color: INK }}>
        <p className="text-[0.8125rem] font-medium">The Gulf, right now</p>
        <ul className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-3 sm:gap-y-1.5 lg:grid-cols-2">
          {/* phones: the first three cities in one column (the other three share their two zones, named in
              "Our day" below; all six from sm up). 1024–1279: the tile is narrow, so each time sits under its city */}
          {id.clocks.map((c, i) => (
            <li
              key={c.city}
              className={cn(
                // phones: the time leads ("1:42 am  Dubai") so it shows in the tile's first peek, before a swipe
                "flex items-baseline justify-between gap-2 border-b border-[#0b0d12]/15 pb-1.5 max-sm:flex-row-reverse max-sm:justify-end max-sm:gap-3 max-sm:pb-1 lg:flex-col lg:items-start lg:gap-0.5 xl:flex-row xl:items-baseline xl:gap-2",
                i >= 3 && "max-sm:hidden",
              )}
            >
              <span className="text-[0.8125rem] leading-snug">{c.city}</span>
              <Clock tz={c.tz} ampm className="text-[0.9375rem] font-semibold max-sm:whitespace-nowrap" suffixClassName="text-[0.75rem] font-medium sm:text-[0.6875rem]" />
            </li>
          ))}
        </ul>
        <p className="text-[0.8125rem] leading-snug text-[#0b0d12]/80">
          Our day: {fmtMinShort(open - 150)} to {fmtMinShort(close - 150)} AST, {fmtMinShort(open - 90)} to{" "}
          {fmtMinShort(close - 90)} GST
        </p>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col justify-between gap-3 rounded-[8px] p-4 sm:p-5 lg:p-6", className)} style={{ ...d("0.2s"), backgroundColor: id.color, color: INK }}>
      <p className="text-[0.8125rem] font-medium">
        {main.city} · {main.zone}
      </p>
      <p className="font-semibold leading-none tracking-[-0.05em]">
        <Clock
          tz={main.tz}
          ampm
          className="text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] max-sm:text-[1.875rem]"
          suffixClassName="text-[0.35em] font-medium tracking-normal max-sm:text-[0.75rem]"
        />
      </p>
      <p className="text-[0.8125rem] leading-snug text-[#0b0d12]/80">
        {india ? (
          <>
            <OpenStatus dotClassName="ring-2 ring-[#0b0d12]/70" className="font-medium text-[#0b0d12]" />
            <span className="mt-0.5 block">{officeHours()}</span>
          </>
        ) : (
          <>
            Calicut is {fmtGap(shift)} ahead. Our working day here: {fmtMin(open - shift)} to {fmtMin(close - shift)}.
          </>
        )}
      </p>
    </div>
  );
}

/** One real piece of Marketlube work, labelled as ours */
function WorkTile({ work, className }: { work: MarketIdentity["work"]; className?: string }) {
  return (
    <Link
      href={work.href}
      className={cn("group relative isolate block overflow-hidden rounded-[8px] bg-surface-1", className)}
      style={d("0.28s")}
    >
      <Media
        id={work.id}
        sizes="(min-width: 1360px) 330px, (min-width: 1024px) 25vw, 50vw"
        className="transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
      />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
      <span className="absolute left-3 top-3 rounded-[4px] bg-white px-2 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-[#0b0d12] sm:left-4 sm:top-4">
        Our work
      </span>
      <span className="absolute inset-x-3 bottom-3 text-[0.75rem] leading-snug text-white sm:inset-x-4 sm:bottom-4 sm:text-[0.8125rem]">
        <span className="block font-medium">{work.client}</span>
        <span className="text-white/75">{work.craft}</span>
      </span>
    </Link>
  );
}

/** The languages the market's buyers read, each set in its own script (not a claim that we write them: PENDING #22) */
function ScriptsTile({ id, className }: { id: MarketIdentity; className?: string }) {
  return (
    <div
      className={cn("flex min-h-0 flex-col justify-between gap-4 overflow-hidden rounded-[8px] p-4 sm:p-5 lg:p-6", className)}
      style={{ ...d("0.34s"), backgroundColor: id.color2, color: INK }}
    >
      <p className="text-[0.8125rem] font-medium">Your buyers read</p>
      {/* 1024–1279 the tile is 3 of 12 columns in a ~200 px row: four scripts (Dubai) set smaller and tighter fit it */}
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(1.375rem,1.1rem+1.1vw,2.125rem)] font-semibold leading-[1.15] tracking-[-0.02em] lg:max-xl:gap-y-0 lg:max-xl:text-[1.25rem] lg:max-xl:leading-[1.1]">
        {id.scripts.map((s, i) => (
          <span key={s.text} className="inline-flex items-baseline gap-x-3">
            <span lang={s.lang} dir={s.dir}>
              {s.text}
            </span>
            {i < id.scripts.length - 1 && (
              <span aria-hidden className="font-normal opacity-35">
                /
              </span>
            )}
          </span>
        ))}
      </p>
    </div>
  );
}

/** Phones: service rows shown in "What we run" before the "All N services" row */
const SERVICES_OPEN = 4;

function ServiceItem({
  slug,
  name,
  short,
  gulf,
  fold = false,
  work = [],
}: {
  slug: keyof typeof serviceArt;
  name: string;
  short: string;
  gulf: boolean;
  /** phones: hidden while the "All N services" row is closed */
  fold?: boolean;
  /** this service's real work (this market's first): relays from md, its first piece still on phones */
  work?: LayerSlide[];
}) {
  const art = serviceArt[slug];
  const key = gulf ? art.gulf : art.india;
  const sizes = "(min-width: 1360px) 440px, (min-width: 1024px) 32vw, (min-width: 640px) 50vw, 88px";
  return (
    <li data-fold={fold ? "" : undefined} className="max-sm:border-t max-sm:border-line">
      <Link
        href={`/services/${slug}`}
        className="group block max-sm:grid max-sm:grid-cols-[5rem_minmax(0,1fr)] max-sm:gap-x-4 max-sm:py-3"
      >
        <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[8px] bg-surface-1 max-sm:row-span-2 max-sm:aspect-square max-sm:self-start max-sm:rounded-[6px]">
          {work.length ? (
            <span className="absolute inset-0 block transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]">
              <RelayCell slides={work} sizes={sizes} from="md" chip decorative className="max-md:[&_[data-chip]]:hidden!" />
            </span>
          ) : key ? (
            <Media
              id={key}
              sizes={sizes}
              className="transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
            />
          ) : (
            <div aria-hidden className="absolute inset-0 flex items-end p-5 max-sm:p-2.5 md:p-6" style={{ backgroundColor: art.color, color: INK }}>
              <span className="text-[clamp(2.75rem,2rem+3vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] max-sm:text-[1rem] max-sm:tracking-[-0.03em]">
                {art.word ?? name}
              </span>
            </div>
          )}
        </div>
        <h3 className="mt-4 flex items-center gap-1.5 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432] max-sm:mt-0 max-sm:text-[1.0625rem]">
          {name}
          <ArrowRight
            aria-hidden
            strokeWidth={2}
            className="size-4 shrink-0 text-fg-3 transition-[color,transform] duration-hover-move ease-hover group-hover:translate-x-0.5 group-hover:text-[#c6f432]"
          />
        </h3>
        <p className="mt-1.5 max-w-[46ch] text-[0.9375rem] leading-relaxed text-fg-2 max-sm:col-start-2 max-sm:mt-1 max-sm:leading-normal">
          {short}
        </p>
      </Link>
    </li>
  );
}

/** ZAJEL — the ongoing UAE engagement (scope reported by our team; ZAJEL's own green) */
function ZajelCard() {
  return (
    <Link
      href="/case-studies/zajel"
      className="group flex w-full flex-col justify-between gap-10 rounded-[8px] p-6 max-sm:gap-6 max-sm:p-5 md:p-8"
      style={{ backgroundColor: ZAJEL?.color ?? C.tangerine, color: INK }}
    >
      <p className="text-[0.8125rem] font-semibold">Ongoing · Dubai</p>
      <div>
        <h3 className="text-[clamp(1.75rem,1.3rem+1.5vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] max-sm:text-[1.5rem]">
          ZAJEL Courier Services
        </h3>
        <p className="mt-3 max-w-[46ch] text-[0.9375rem] leading-relaxed text-[#0b0d12]/80">
          A Dubai courier since 2008. We designed its Dubai Customs portal and its app, designed and built its new
          website, now live at zajel.com, and made its AI brand film, and we look after its SEO and IT support.
        </p>
        <span className="mt-6 inline-flex items-center gap-1.5 font-medium underline decoration-[#0b0d12]/35 underline-offset-4 transition-colors duration-hover ease-hover group-hover:decoration-[#0b0d12] max-sm:mt-3">
          Read the case study
          <ArrowRight
            aria-hidden
            strokeWidth={2}
            className="size-4 transition-transform duration-hover-move ease-hover group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </Link>
  );
}

/** Column spans (lg, 12 cols) that keep every row full */
function proofSpans(n: number): number[] {
  const table: Record<number, number[]> = {
    1: [12],
    2: [7, 5],
    3: [4, 4, 4],
    4: [7, 5, 5, 7],
    5: [7, 5, 4, 4, 4],
    6: [7, 5, 5, 7, 6, 6],
  };
  return table[n] ?? Array.from({ length: n }, () => 4);
}
const SPAN: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

/* SwipeRail's list classes (components/ui/SwipeRail), hand-rolled here
   because the desktop grid gives each item its own column span */
const RAIL =
  "no-scrollbar flex snap-x snap-mandatory gap-[var(--rail-gap)] overflow-x-auto overflow-y-hidden overscroll-x-contain -ml-[var(--pad-l)] -mr-[var(--pad-r)] pl-[var(--pad-l)] pr-[var(--pad-r)] scroll-pl-[var(--pad-l)] scroll-pr-[var(--pad-r)] focus-visible:rounded-[4px]! focus-visible:shadow-none! focus-visible:outline-offset-[-2px]! sm:mx-0 sm:grid sm:overflow-visible sm:px-0";
const RAIL_ITEM = "w-[calc(100%-3.5rem)] shrink-0 snap-start sm:w-auto";

/**
 * Proof — phones: one SwipeRail (the ZAJEL engagement first, marked
 * ongoing; then the real projects) with the shared progress bar.
 * sm: the ZAJEL block (card over the new ZAJEL website's scroll) and a
 * 2-column grid; lg: card 5 · site 7, then the 12-column project rows.
 */
/** One card in the proof rail: a real project or a brand study */
type ProofCard = {
  key: string;
  href: string;
  title: string;
  tagline: string;
  meta: string;
  /** the cover source is smaller than a wide card needs at 2x (see lowRes) */
  lowRes: boolean;
  art: (sizes: string) => ReactNode;
  /** the card's own pictures to relay, cover first (empty: the cover stays), for a wide slot or not */
  pieces: (wide: boolean) => LayerSlide[];
};

/** At most this many pictures relay in one proof card */
const CARD_MAX = 5;

/** The old portfolio exports' paths (see lowRes): soft in a wide slot */
const SOFT = /\/(?:1-\d\d|tea\d)_/;

/**
 * A project card's pictures: its cover, then its gallery, as the work library has them (real
 * work only, never an excluded key); none in a wide slot that would show soft. A reel cover keeps
 * playing (no relay); the card's title always names what shows.
 */
function projectPieces(p: Project, wide: boolean): LayerSlide[] {
  if (p.cover.type !== "media" || media[p.cover.key].kind !== "image") return [];
  const byKey = new Map(library().flatMap((x) => (x.mediaKey ? [[x.mediaKey, x] as const] : [])));
  const list = [p.cover, ...p.gallery].flatMap((a) => {
    if (a.type !== "media") return [];
    const x = byKey.get(a.key);
    return x && !(wide && SOFT.test(media[a.key].path)) ? [x] : [];
  });
  if (list[0]?.mediaKey !== p.cover.key || list.length < 2) return [];
  return list.slice(0, CARD_MAX).map((x, i) => toClient(x, { href: false, ratio: false, alt: i === 0 }));
}

/** A brand study card's pictures: its cover page (as before), then its application pages */
function studyPieces(b: BrandStudy): LayerSlide[] {
  const pages = library().filter((x) => x.id.startsWith(`b:${b.slug}:`));
  if (!pages.length) return [];
  const cover = coverOf(b);
  return [
    { src: cover.src, label: b.name, alt: `${b.name}: ${b.kind.toLowerCase()} we designed, cover page`, focus: b.thumbPosition },
    ...pages.slice(0, CARD_MAX - 1).map((x) => toClient(x, { href: false, ratio: false, alt: false })),
  ];
}

/**
 * The old portfolio exports (the "1-NN" series at 660 px and Tea Today's
 * tea1–tea8 at 808 px, Cloudinary, checked 1 Oct 2026) go soft in a card
 * wider than ~5 of 12 columns on a 2x screen, so they never take a wide slot.
 */
function lowRes(art: Project["cover"]): boolean {
  return art.type === "media" && /\/(?:1-\d\d|tea\d)_/.test(media[art.key].path);
}

function proofCards(items: Project[], studies: BrandStudy[]): ProofCard[] {
  return [
    ...studies.map((b) => {
      const cover = coverOf(b);
      return {
        key: `study:${b.slug}`,
        href: brandStudyPath(b.slug),
        title: b.name,
        tagline: b.teaser,
        meta: [b.location, b.kind].filter(Boolean).join(" · "),
        lowRes: false,
        art: (sizes: string) => (
          <Image
            src={cover.src}
            alt={`${b.name}: ${b.kind.toLowerCase()} we designed, cover page`}
            fill
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: b.thumbPosition ?? "50% 50%" }}
          />
        ),
        pieces: () => studyPieces(b),
      };
    }),
    ...items.map((p) => ({
      key: p.slug,
      href: projectHref(p),
      title: p.title,
      tagline: p.tagline,
      meta: [p.location, projectYear(p)].filter(Boolean).join(" · "),
      lowRes: lowRes(p.cover),
      // pictures of the client's own site (not our build) never stand for the project: a flat block in its accent does
      art: (sizes: string) =>
        p.clientSitePictures ? (
          <NameBlock name={p.title} color={p.accent} label={p.clientSitePictures.label} />
        ) : (
          <Art art={p.cover} sizes={sizes} />
        ),
      pieces: (wide: boolean) => projectPieces(p, wide),
    })),
  ];
}

/** The proof rail's cards, their column spans and the relay cells (built once, for the section's island) */
type ProofLayout = { cards: ProofCard[]; spans: number[]; cells: LayerSlide[][]; relayAt: Map<string, number> };

function proofLayout(items: Project[], studies: BrandStudy[]): ProofLayout {
  const cards = proofCards(items, studies);
  const spans = proofSpans(cards.length);
  // a low-resolution cover never takes a wide slot: it swaps with the next sharp card in a narrower one
  for (let i = 0; i < cards.length; i++) {
    if (spans[i] < 7 || !cards[i].lowRes) continue;
    const j = cards.findIndex((c, k) => k > i && !c.lowRes && spans[k] < 7);
    if (j > i) [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  // each card with more than one picture of its own relays them (one card changing at a time)
  const cells: LayerSlide[][] = [];
  const relayAt = new Map<string, number>();
  cards.forEach((c, i) => {
    const list = c.pieces(spans[i] >= 7);
    if (list.length < 2) return;
    relayAt.set(c.key, cells.length);
    cells.push(list);
  });
  return { cards, spans, cells, relayAt };
}

function ProofRail({
  layout,
  zajel,
  zLive,
  label,
}: {
  layout: ProofLayout;
  zajel: boolean;
  /** the new ZAJEL website alive over its still (src/lib/live-stills.ts), where it may be linked */
  zLive?: LiveStill;
  label: string;
}) {
  const { cards, spans, cells, relayAt } = layout;
  const listId = "market-work-list";
  const count = cards.length + (zajel ? 1 : 0);
  if (!count) return null;
  return (
    <div className="relative mt-8 sm:mt-10 md:mt-12">
      <ul
        id={listId}
        data-rail-track=""
        aria-label={label}
        tabIndex={0}
        className={cn(RAIL, "relative sm:grid-cols-2 sm:gap-x-3 sm:gap-y-10 lg:grid-cols-12")}
      >
        {zajel && (
          <>
            <li className={cn(RAIL_ITEM, "flex sm:col-span-2 lg:col-span-5 lg:mb-2")}>
              <ZajelCard />
            </li>
            {/* real ZAJEL work: the new website we built, its poster then its scroll loop in view; folded away on phones */}
            {ZAJEL ? (
              <li className="max-sm:hidden sm:col-span-2 sm:-mt-7 md:mb-2 lg:col-span-7 lg:mt-0">
                <figure className="relative isolate aspect-[16/10] overflow-hidden rounded-[8px] bg-surface-1 lg:aspect-auto lg:h-full lg:min-h-[400px]">
                  <Image
                    src={ZAJEL.cover.src}
                    alt={ZAJEL.cover.alt}
                    fill
                    sizes="(min-width: 1360px) 760px, (min-width: 1024px) 56vw, 100vw"
                    className="object-cover"
                    // left top: a narrower crop (768) keeps the site's logo, which sits top left
                    style={{ objectPosition: "left top" }}
                  />
                  {zLive ? (
                    // the site we built scrolling over its own still (one group with the rail's relays, one Pause)
                    <LiveSlot live={zLive} sizes="(min-width: 1360px) 760px, (min-width: 1024px) 56vw, 100vw" />
                  ) : ZAJEL.cover.loop ? (
                    <CaseLoop
                      src={ZAJEL.cover.loop}
                      className="absolute inset-0 size-full object-cover"
                      style={{ objectPosition: "left top" }}
                    />
                  ) : null}
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
                  <figcaption className="absolute inset-x-3 bottom-3 text-[0.75rem] font-medium leading-snug text-white sm:inset-x-4 sm:bottom-4 sm:text-[0.8125rem]">
                    The ZAJEL website we designed and built, now live at zajel.com
                  </figcaption>
                </figure>
              </li>
            ) : null}
          </>
        )}
        {cards.map((c, i) => (
          <li
            key={c.key}
            className={cn(RAIL_ITEM, SPAN[spans[i]] ?? "lg:col-span-4", cards.length % 2 === 1 && i === 0 && "sm:col-span-2")}
          >
            <Link href={c.href} className="group block">
              <div className="relative isolate aspect-[4/3] overflow-hidden rounded-[8px] bg-surface-1 lg:aspect-auto lg:h-[clamp(240px,26vw,400px)]">
                <div className="absolute inset-0 transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]">
                  {(() => {
                    const sizes =
                      spans[i] >= 7
                        ? "(min-width: 1024px) 58vw, (min-width: 640px) 100vw, 82vw"
                        : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 82vw";
                    const k = relayAt.get(c.key);
                    // the title below names the work, so no chip; a card's pictures are all its own
                    return k != null ? <RelayFrame i={k} slides={cells[k]} sizes={sizes} chip={false} /> : c.art(sizes);
                  })()}
                </div>
              </div>
              <h3 className="mt-4 flex items-center gap-1.5 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-fg transition-colors duration-hover ease-hover group-hover:text-[#c6f432] max-sm:mt-3 max-sm:text-[1.125rem]">
                {c.title}
                <ArrowRight
                  aria-hidden
                  strokeWidth={2}
                  className="size-4 shrink-0 text-fg-3 transition-[color,transform] duration-hover-move ease-hover group-hover:translate-x-0.5 group-hover:text-[#c6f432]"
                />
              </h3>
              <p className="mt-1.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{c.tagline}</p>
              <p className="mt-2 text-[0.8125rem] text-fg-3">{c.meta}</p>
            </Link>
          </li>
        ))}
      </ul>
      {count > 1 && (
        <SwipeRailControls
          count={count}
          listId={listId}
          label={label}
          progress
          counter={false}
          arrows
          estimate={Math.min(1, 1.2 / count)}
          className="sm:hidden"
        />
      )}
    </div>
  );
}

type Sibling =
  | { kind: "photo"; name: string; line: string; path: string; photo: Photo }
  | { kind: "color"; name: string; line: string; path: string; color: string };

function SiblingTile({ s }: { s: Sibling }) {
  if (s.kind === "color") {
    const light = s.color === C.indigo;
    return (
      <Link
        href={s.path}
        className="group flex aspect-[4/5] flex-col justify-between rounded-[8px] p-4 sm:aspect-[4/3] sm:p-5 lg:p-6"
        style={{ backgroundColor: s.color, color: light ? "#fff" : INK }}
      >
        <ArrowRight
          aria-hidden
          strokeWidth={2}
          className="size-5 self-end transition-transform duration-hover-move ease-hover group-hover:translate-x-0.5"
        />
        <span>
          <span className="block text-[clamp(1.375rem,1.1rem+1.2vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
            {s.name}
          </span>
          <span className={cn("mt-1.5 block text-[0.8125rem] leading-snug sm:text-[0.9375rem]", light ? "text-white/80" : "text-[#0b0d12]/75")}>
            {s.line}
          </span>
        </span>
      </Link>
    );
  }
  return (
    <Link href={s.path} className="group relative isolate block aspect-[4/5] overflow-hidden rounded-[8px] bg-surface-1 sm:aspect-[4/3]">
      <Image
        src={s.photo.src}
        alt={s.photo.alt}
        fill
        sizes="(min-width: 1360px) 440px, (min-width: 1024px) 32vw, 50vw"
        className="object-cover transition-transform duration-hover-move ease-hover group-hover:scale-[1.03]"
        style={{ objectPosition: s.photo.pos ?? "50% 50%" }}
      />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/75 to-transparent" />
      <span className="absolute inset-x-4 bottom-4 text-white sm:inset-x-5 sm:bottom-5">
        <span className="block text-[clamp(1.375rem,1.1rem+1.2vw,2.25rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
          {s.name}
        </span>
        <span className="mt-1 block text-[0.8125rem] leading-snug text-white/80 sm:text-[0.9375rem]">{s.line}</span>
      </span>
    </Link>
  );
}
