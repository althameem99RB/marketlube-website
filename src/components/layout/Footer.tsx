/**
 * Footer — the site's contact directory, closed by the wordmark.
 * A: a display-size email, WhatsApp + phone as plain lines with small
 *    solid colour marks; beside it the Calicut head office, hours and the
 *    live Calicut / Dubai desk times.
 * B: the sitemap in plain columns (Grow · Brand · Build · Industries ·
 *    Markets, with "Software we build" under it · Company) — page names as
 *    anchors, no keyword stuffing. "Software we build" (SEO release 1,
 *    12 Oct 2026; docs/research/product-seo-pages-2026-10-11/plan.md 4.1.6):
 *    the product pages in the buyer's words and "All designs" to the hub,
 *    from the proposals registry (proposalNav). Three of those pages had no
 *    link from anywhere but the hub, and the hub none from the footer.
 * C: the growth-partner line, then "marketlube." across the full width —
 *    flat white type and the brand's gradient full stop. Static: no blend
 *    modes, no marquees, no glows.
 * D: legal bar. Its first row is the platform credit (the Xale platform
 *    release, 12 Oct 2026; docs/research/xale-platform-2026-10-12/links.md,
 *    the map's first row): "Every system we build runs on Xale, the CRM
 *    platform by Xale Private Limited. See the platform." on every route
 *    (Xale is a product of a separate company; "every system", since the
 *    websites, stores, brands and videos we make are not on it), with two
 *    followed links to xale.in (its home and /platform). They keep the referrer:
 *    rel="noopener" only, never noreferrer, nofollow or a UTM tag
 *    (src/lib/xale-links.ts; scripts/lib/xale-lint.mjs checks every page).
 * [data-site-footer] lets the WhatsApp button step aside over it.
 *
 * Phones (< 768, mobile plan §5.9) — same DOM, laid out shorter:
 *   say hello (email as a 44 px row, WhatsApp + phone side by side) →
 *   the sitemap as five tap-to-open rows (Services · Industries · Markets ·
 *   Software we build · Company; native <details name>, one open at a time — every link stays
 *   in the HTML) → head office + clocks → promise → a smaller wordmark →
 *   legal row. From md up the rows render open as the old plain columns
 *   (Disclosure openFrom="md"; FooterFoldFallback covers browsers without
 *   ::details-content).
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight, Phone } from "lucide-react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Disclosure } from "@/components/ui/Disclosure";
import { OfficeClocks } from "@/app/contact/_components/OfficeStatus";
import { site, pillars, type PillarKey } from "@/content/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";
import { cityPages } from "@/content/city-pages";
import { gccWebPages } from "@/content/gcc-web";
import { conceptBuilds } from "@/content/concept-builds";
import { PROPOSAL_NAV_TITLE, proposalNav } from "@/content/proposals";
import { cityPageIndexable, gccWebPageIndexable, industryIndexable, locationIndexable, serviceIndexable } from "@/lib/gates";
import { IS_LIVE } from "@/lib/env";
import { FooterFoldFallback } from "./FooterFoldFallback";
import { whatsappHref } from "@/lib/whatsapp";
import { XALE_HOME, XALE_PLATFORM, XALE_REL } from "@/lib/xale-links";

/** The logo's full stop as a flat gradient — same cut as the header's */
const DOT = "linear-gradient(135deg, #8bddff 0%, #4cc9ff 20%, #1f48ff 55%, #280cf2 85%)";

/** Pillar identity colours (header, home services) — a small square on phones */
const PILLAR_TONE: Record<PillarKey, string> = { grow: "#c6f432", brand: "#ff6b2c", build: "#4cc9ff" };

type FLink = { href: string; label: string };

/** 44 px targets on phones; from md mouse users get compact links, touch tablets keep 44 px */
const LEGAL_LINK =
  "flex min-h-11 min-w-11 items-center justify-center px-1.5 transition-colors hover:text-fg md:min-w-0 md:justify-start md:px-0 md:pointer-coarse:min-w-11";

/**
 * True when <Analytics> renders the consent banner: the live site with a
 * GA4 or Clarity ID set (same checks as src/components/analytics/Analytics.tsx).
 */
function consentBannerOn(): boolean {
  if (!IS_LIVE) return false;
  const ga4 = /^G-[A-Z0-9]{4,20}$/i.test(process.env.NEXT_PUBLIC_GA4_ID?.trim() ?? "");
  const clarity = /^[a-z0-9]{6,20}$/i.test(process.env.NEXT_PUBLIC_CLARITY_ID?.trim() ?? "");
  return ga4 || clarity;
}

/**
 * The platform credit's two links: quiet, underlined (never colour alone), and inline in their
 * sentence, so the 44 px rule's inline exception applies on phones (WCAG 2.5.8)
 */
const CREDIT_LINK =
  "text-fg-2 underline decoration-fg-4 underline-offset-4 transition-colors duration-150 hover:text-fg hover:decoration-fg";

const GROUP = "footer-links";
/**
 * From md up a group's title is a plain column heading, not its <summary>: a summary forced open
 * is still a Tab stop that toggles nothing and reads "collapsed" (the Services group's pattern).
 */
const TITLE_MD = "mb-4 hidden text-[0.8125rem] font-medium leading-normal text-fg md:block";

/** Brand names as the networks write them (screen-reader labels) */
const SOCIAL_LABEL = { instagram: "Instagram", linkedin: "LinkedIn", facebook: "Facebook" } as const;

export function Footer() {
  const year = 2026;
  const pillarKeys = Object.keys(pillars) as PillarKey[];
  // the software we design and build: each product page in the buyer's words, and the hub while it is indexable
  const software = proposalNav();

  return (
    <footer data-site-footer className="relative overflow-hidden border-t border-line bg-void">
      <div className="container-wide pt-10 md:pt-24">
        {/* Phones: say hello → sitemap → office. md: say hello → office →
            sitemap. lg: say hello | office, then the sitemap full width. */}
        <div className="grid lg:grid-cols-12 lg:gap-x-10">
          {/* A — say hello */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-[0.8125rem] font-medium text-fg-3">Say hello</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-2 inline-flex min-h-11 max-w-full items-center break-all text-[clamp(1.75rem,0.85rem+3.7vw,4.25rem)] font-semibold leading-[1.05] tracking-[-0.045em] text-fg transition-colors duration-150 hover:text-[#c6f432] sm:break-normal md:mt-4 md:inline-block md:min-h-0"
            >
              {site.email}
            </a>
            <p className="mt-3 max-w-[46ch] text-[0.9375rem] leading-relaxed text-fg-2 md:mt-6">
              Send a brief, an RFP, a deck or a half-formed idea. A strategist replies within one working day, in
              India and the GCC.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 md:mt-7">
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="group/ln inline-flex min-h-11 items-center gap-3 text-[0.9375rem] font-medium text-fg"
              >
                <span className="grid size-8 place-items-center rounded-[6px] bg-[#3cd282] text-[#0b0d12]">
                  <SocialIcon name="whatsapp" className="size-4" />
                </span>
                <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover/ln:decoration-fg-3">
                  WhatsApp
                </span>
              </a>
              <a href={site.phoneHref} className="group/ln inline-flex min-h-11 items-center gap-3 text-[0.9375rem] font-medium text-fg">
                <span className="grid size-8 place-items-center rounded-[6px] bg-[#ffd23f] text-[#0b0d12]">
                  <Phone aria-hidden className="size-4" strokeWidth={2} />
                </span>
                <span className="tnum underline decoration-transparent underline-offset-4 transition-colors group-hover/ln:decoration-fg-3">
                  {site.phone}
                </span>
              </a>
            </div>
          </div>

          {/* B — sitemap: tap-to-open rows on phones, plain columns from md (Services, then
              Industries · Markets · Company); one row of six from 1440, where every label fits on
              one line (at 1024 to 1439 six columns wrapped "Performance Marketing", "IT Support &
              Managed Services" and the like) */}
          <nav
            aria-label="Site"
            className="mt-7 border-t border-line md:row-start-3 md:mt-14 md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-12 md:py-14 lg:col-span-12 lg:row-start-2 min-[90rem]:grid-cols-[1fr_1fr_1.3fr_1.15fr_1.15fr_0.75fr]"
          >
            <Disclosure
              name={GROUP}
              openFrom="md"
              summary="Services"
              className="md:col-span-3 md:border-b-0"
              summaryClassName="md:hidden"
              contentClassName="grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-3 md:gap-x-6 md:gap-y-0 md:pb-0 min-[90rem]:grid-cols-[1fr_1fr_1.35fr]"
            >
              {pillarKeys.map((p) => (
                <div key={p} className={p === "build" ? "col-span-2 md:col-span-1" : undefined}>
                  <p className="mb-1 flex items-center gap-2 text-[0.75rem] font-medium text-fg-3 md:mb-4 md:block md:text-[0.8125rem] md:text-fg">
                    <span aria-hidden className="size-2 shrink-0 md:hidden" style={{ backgroundColor: PILLAR_TONE[p] }} />
                    {pillars[p].label}
                  </p>
                  <FooterList
                    cols={p === "build" ? 2 : 1}
                    links={services
                      .filter((sv) => sv.pillar === p && serviceIndexable(sv))
                      .map((sv) => ({ href: `/services/${sv.slug}`, label: sv.name }))}
                  />
                </div>
              ))}
            </Disclosure>
            <FooterGroup
              title="Industries"
              // only industries whose page passes its proof gate (gates.ts): never a noindex page
              links={industries
                .filter((i) => industryIndexable(i.slug))
                .slice(0, 8)
                .map((i) => ({ href: `/industries/${i.slug}`, label: i.name }))}
              more={{ href: "/industries", label: "All industries" }}
            />
            {/* one column from md: the markets, then the software we build under them (two rows of their own on phones) */}
            <div className="md:flex md:flex-col md:gap-10">
              <FooterGroup
                title="Markets"
                links={[
                  { href: "/", label: "Calicut (head office)" },
                  // market pages only while their gate holds (SpiderWorks plan 24b-2, D53k): Kochi, Qatar and Riyadh return by themselves
                  ...locations.filter(locationIndexable).map((l) => ({ href: `/${l.slug}`, label: l.city })),
                  // city-service pages (the Calicut web page), only while their proof gate holds
                  ...cityPages.filter(cityPageIndexable).map((c) => ({ href: `/${c.slug}`, label: c.navLabel })),
                ]}
              />
              {software.links.length > 0 && (
                <FooterGroup
                  title={PROPOSAL_NAV_TITLE}
                  // one column on phones too: "Construction ERP software" is too long for half a phone's width
                  cols={1}
                  links={software.links.map((l) => ({ href: l.href, label: l.label }))}
                  more={software.all && { href: software.all.href, label: software.all.label }}
                />
              )}
              {/* the Gulf country web pages behind their gate, then the concept builds' hub (27 Oct 2026) */}
              {gccWebPages.some(gccWebPageIndexable) && (
                <FooterGroup
                  title="Websites in the Gulf"
                  links={gccWebPages.filter(gccWebPageIndexable).map((g) => ({ href: `/${g.slug}`, label: g.countryShort }))}
                  more={conceptBuilds.length > 0 ? { href: "/projects", label: "Concept builds, live" } : undefined}
                />
              )}
            </div>
            <FooterGroup
              title="Company"
              links={[
                { href: "/work", label: "Work" },
                { href: "/case-studies", label: "Case studies" },
                { href: "/ai-videos", label: "AI videos" },
                // the client reels we edited (founder, 14 Nov 2026: a link to every video edit)
                { href: "/video-edits", label: "Video edits" },
                { href: "/about", label: "About" },
                // the paid hour with either co-founder or both (consultant release)
                { href: "/business-consultation", label: "Consultations" },
                // push 25: our IT starting prices, in rupees and the Gulf currencies
                { href: "/pricing", label: "Prices" },
                { href: "/blog", label: "Blog" },
                { href: "/careers", label: "Careers" },
                { href: "/contact", label: "Contact" },
              ]}
            />
          </nav>

          {/* Head office */}
          <div className="mt-7 min-w-0 md:row-start-2 md:mt-12 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-0 lg:pl-6 xl:pl-12">
            <p className="text-[0.8125rem] font-medium text-fg-3">Head office</p>
            <address className="mt-2 not-italic md:mt-4">
              {/* NAP exactly as site.address / the JSON-LD / the Business Profile (SEO-PRACTICES §6) */}
              <span className="block text-[1.0625rem] font-medium leading-snug text-fg">{site.address.street}</span>
              <span className="mt-1 block text-[0.9375rem] text-fg-2">
                {`${site.address.locality}, ${site.address.region} ${site.address.postalCode}`}
              </span>
            </address>
            <p className="mt-1.5 text-[0.875rem] text-fg-3 md:mt-3">Mon–Sat · 9:30 am to 6:30 pm IST</p>
            <a
              href={site.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/dir mt-1 inline-flex min-h-11 items-center gap-1.5 text-[0.875rem] font-medium text-fg transition-colors hover:text-[#c6f432] md:mt-2"
            >
              Get directions
              <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/dir:translate-x-0.5" />
            </a>
            <OfficeClocks className="mt-4 md:mt-6" />
          </div>
        </div>

        {/* C — the promise, then the wordmark */}
        <div className="mt-8 border-t border-line pt-6 md:mt-0 md:pt-10">
          <p className="max-w-[40ch] text-[clamp(1.125rem,0.95rem+0.8vw,1.625rem)] font-medium leading-snug tracking-[-0.02em] text-fg-2">
            Your growth partner in Kerala, India and the GCC.{" "}
            <span className="text-fg">Every rupee you spend with us has to earn its keep.</span>
          </p>
        </div>
        {/* phones: ~56% of the width (the full-bleed poster wordmark is desktop's) */}
        <div aria-hidden className="@container mt-5 w-[56%] select-none md:mt-10 md:w-auto">
          <p
            className="flex items-baseline whitespace-nowrap font-semibold leading-[0.8] tracking-[-0.06em] text-fg"
            style={{ fontSize: "calc(100cqw / 5.72)" }}
          >
            marketlube
            {/* .dot-lume: the same slow light loop as the header logo (globals.css) */}
            <span className="dot-lume">
              <span className="inline-block size-[0.24em] rounded-full" style={{ backgroundImage: DOT }} />
            </span>
          </p>
        </div>
      </div>

      {/* D — legal bar */}
      <div className="container-wide mt-7 flex flex-col gap-2 border-t border-line pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 text-[0.8125rem] text-fg-3 md:mt-10 md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-x-4 md:gap-y-1 md:py-6">
        {/* the platform credit: a row of its own above the legal row at every width (first on phones too).
            The lint reads [data-xale-credit] (xale-footer: exactly these two links, on every page). */}
        <p data-xale-credit="" className="text-pretty leading-relaxed md:basis-full md:pb-2">
          Every system we build runs on{" "}
          <a href={XALE_HOME} target="_blank" rel={XALE_REL} aria-label="Xale (opens in a new tab)" className={CREDIT_LINK}>
            Xale
          </a>
          , the CRM platform by Xale Private Limited.{" "}
          <a
            href={XALE_PLATFORM}
            target="_blank"
            rel={XALE_REL}
            aria-label="See the platform on xale.in (opens in a new tab)"
            className={CREDIT_LINK}
          >
            See the platform.
          </a>
        </p>
        {/* md: one line when it fits, else two clean rows (the © line, then icons + links) */}
        <p className="max-md:order-2 md:shrink-0 md:whitespace-nowrap">© {year} Marketlube · Made in Calicut, Kerala</p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:flex-nowrap md:gap-x-6">
          {/* -ml-3 at every width: the icons' 44 px hit boxes centre an 18 px glyph, so this lines
              the glyph up with the © line when the bar wraps to two rows (768); one line, it
              changes nothing (the group sits at the right end) */}
          <div className="-ml-3 flex items-center">
            {(["instagram", "linkedin", "facebook"] as const).map((sn) => (
              <a
                key={sn}
                href={site.social[sn]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Marketlube on ${SOCIAL_LABEL[sn]} (opens in a new tab)`}
                className="grid size-11 place-items-center text-fg-3 transition-colors duration-150 hover:text-fg"
              >
                <SocialIcon name={sn} className="size-[18px]" />
              </a>
            ))}
          </div>
          <nav aria-label="Legal" className="-ml-1.5 flex flex-wrap items-center gap-x-1 md:ml-0 md:flex-nowrap md:gap-x-6">
            {[
              { href: "/privacy-policy", label: "Privacy" },
              { href: "/terms", label: "Terms" },
              // how posts are written, sourced and corrected (E-E-A-T; PB-X-people)
              { href: "/editorial-policy", label: "Editorial policy" },
              { href: "/sitemap.xml", label: "Sitemap" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className={LEGAL_LINK}>
                {l.label}
              </Link>
            ))}
            {/* Re-opens the consent banner (AnalyticsClient's delegated [data-consent-open] listener).
                Only where the banner exists: the live site with an analytics ID set. */}
            {consentBannerOn() && (
              <button type="button" data-consent-open="" className={`${LEGAL_LINK} cursor-pointer`}>
                Cookie settings
              </button>
            )}
          </nav>
        </div>
      </div>
      <FooterFoldFallback />
    </footer>
  );
}

/** One sitemap group: a tap-to-open row on phones, a plain column from md */
function FooterGroup({ title, links, more, cols = 2 }: { title: string; links: FLink[]; more?: FLink; cols?: 1 | 2 }) {
  return (
    <Disclosure
      name={GROUP}
      openFrom="md"
      summary={title}
      className="md:border-b-0"
      summaryClassName="md:hidden"
      contentClassName="md:pb-0"
    >
      <p className={TITLE_MD}>{title}</p>
      <FooterList links={links} more={more} cols={cols} />
    </Disclosure>
  );
}

/**
 * Links: 44 px full-width rows on phones (thumb targets), compact 32 px rows
 * from md for mouse users; touch tablets (md+, coarse pointer) keep 44 px.
 */
function FooterList({ links, more, cols = 1 }: { links: FLink[]; more?: FLink; cols?: 1 | 2 }) {
  const row =
    "flex min-h-11 w-full items-center py-1 leading-snug md:inline-flex md:min-h-8 md:w-auto md:py-0.5 md:pointer-coarse:min-h-11 md:pointer-coarse:min-w-11";
  return (
    <ul
      className={
        (cols === 2 ? "grid grid-cols-2 gap-x-4" : "grid grid-cols-1") +
        " text-[0.9375rem] text-fg-3 md:flex md:flex-col md:gap-1"
      }
    >
      {links.map((l) => (
        <li key={l.href + l.label} className="min-w-0">
          <Link href={l.href} className={`${row} transition-colors duration-150 hover:text-fg`}>
            {l.label}
          </Link>
        </li>
      ))}
      {more && (
        <li className="min-w-0">
          <Link
            href={more.href}
            className={`${row} group/more gap-1.5 font-medium text-fg-2 transition-colors duration-150 hover:text-fg`}
          >
            {more.label}
            <ArrowRight aria-hidden className="size-3.5 shrink-0 transition-transform duration-200 group-hover/more:translate-x-0.5" />
          </Link>
        </li>
      )}
    </ul>
  );
}
