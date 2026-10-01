/**
 * /contact ("Pick, then talk", Sep 2026). One section holds the crumbs,
 * the hero and the brief: a short display line that repeats the button
 * that brought the visitor here ("Start a project."), the keyword kicker
 * inside the same H1, a two-sentence answer capsule (who, where, since
 * when, the rupee promise) and, beside it, the direct lines (pills on
 * phones, hairline rows from md) with the office status. Under the hero,
 * the brief: four need blocks and one cream tile (ContactFormLazy, its
 * chunk stays off every other page). Then a compact "What happens next"
 * strip and the footer, which carries the address, hours, desk clocks and
 * every market link.
 * The hero paints without JS and is the LCP (the display line at 1440, the
 * capsule on phones: both transform-only, never faded from 0). No image in
 * the first viewport.
 * Schema: ContactPage in the /#website node, about the Organization, whose
 * mainEntity is the Calicut office (/#localbusiness, declared once in the
 * layout's site graph), plus BreadcrumbList via the crumbs.
 */
import { Suspense, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { DisplayTitle } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { LOCALBUSINESS_ID, ORG_ID, SITE_URL, WEBSITE_ID, buildMetadata } from "@/lib/seo";
import { site } from "@/content/site";
import { BriefShell } from "./_components/BriefParts";
import { ContactFormLazy } from "./_components/ContactFormLazy";
import { NextSteps } from "./_components/NextSteps";
import { OfficeStatus } from "./_components/OfficeStatus";

const TITLE = "Contact Marketlube: Calicut & the Gulf";
// Brand-navigational (SEO-KEYWORDS §1.1): the homepage owns "digital marketing agency calicut" (PRACTICES §2.1)
const DESCRIPTION =
  "Contact Marketlube, the growth partner in Calicut, Kerala. Send a brief, WhatsApp or call. We reply within one working day to India and GCC brands.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/contact" });

type Line = { label: string; value: string; href: string; aria: string; icon: (cls: string) => ReactNode; tone: string; newTab?: boolean };

const LINES: Line[] = [
  {
    label: "WhatsApp",
    value: site.phone,
    href: `${site.whatsapp}?text=${encodeURIComponent("Hi Marketlube, I'd like to start a project.")}`,
    aria: `WhatsApp ${site.phone} (opens in a new tab)`,
    icon: (cls) => <SocialIcon name="whatsapp" className={cls} />,
    tone: "#3cd282",
    newTab: true,
  },
  {
    label: "Call",
    value: site.phone,
    href: site.phoneHref,
    aria: `Call ${site.phone}`,
    icon: (cls) => <Phone aria-hidden className={cls} strokeWidth={2.25} />,
    tone: "#ffd23f",
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    aria: `Email ${site.email}`,
    icon: (cls) => <Mail aria-hidden className={cls} strokeWidth={2.25} />,
    tone: "#4cc9ff",
  },
];

const newTabProps = { target: "_blank", rel: "noopener noreferrer" } as const;

function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#webpage`,
    url: `${SITE_URL}/contact`,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    // the Calicut office (NAP, geo, hours, map) lives once in the site graph
    mainEntity: { "@id": LOCALBUSINESS_ID },
  };
}

const delay = (d: string) => ({ "--d": d }) as CSSProperties;

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLd()} />

      <section
        aria-labelledby="contact-h1"
        className="container-x pt-[calc(var(--nav-h)+1.25rem)] md:pt-[calc(var(--nav-h)+2rem)]"
      >
        <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} className="hero-fade" />

        <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_18rem] md:items-end md:gap-8 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="min-w-0">
            <h1 id="contact-h1" className="text-fg">
              {/* Phones get their own, larger size (display-l is 36 px at
                  390, the smallest headline on the site): 40 px at 320, 45
                  at 360, 48 at 390, 52 from 420; from md the shared
                  display-l scale. One line at every width. */}
              <DisplayTitle
                lines={["Start a project."]}
                className="mb-[calc(0.12em+0.75rem)] text-display-l max-md:text-[clamp(2.5rem,12.4vw,3.25rem)] md:mb-[calc(0.12em+1rem)]"
              />{" "}
              <span
                className="hero-lift block max-w-[28ch] text-h3 font-normal tracking-[-0.02em] text-fg-2"
                style={delay("0.2s")}
              >
                Contact Marketlube, growth partner in Calicut &amp; the Gulf
              </span>
            </h1>
            <p
              className="hero-lift mt-3.5 max-w-[52ch] text-[0.9375rem] leading-[1.55] text-fg-2 md:mt-4 md:text-lead lg:max-w-[64ch]"
              style={delay("0.3s")}
            >
              We&rsquo;re one team in Calicut, working across Kerala, India and the GCC since {site.founded}.{" "}
              <span className="text-fg">We grow, brand and build, and every rupee you spend has to earn its keep.</span>
            </p>
          </div>

          {/* Direct lines: pills on phones, hairline rows from md */}
          <div className="hero-fade min-w-0" style={delay("0.36s")} data-track-location="contact-hero">
            {/* under 360 px (Slide Over, 320 px phones) the pills tighten (13 px label, 6 px gaps) so
                "WhatsApp" and its icon fit the 109 px pill with room to spare */}
            <ul aria-label="Rather talk?" className="grid grid-cols-[1.3fr_1fr_1fr] gap-2 max-[359px]:gap-1.5 md:hidden">
              {LINES.map((l) => (
                <li key={l.label} className="min-w-0">
                  <a
                    href={l.href}
                    aria-label={l.aria}
                    {...(l.newTab ? newTabProps : {})}
                    className="flex h-11 items-center justify-center gap-2 rounded-pill border border-white/28 px-2 text-[0.9375rem] font-medium text-fg transition-[background-color,scale] duration-hover ease-hover hover:bg-white/6 focus-visible:rounded-pill! active:scale-[0.97] active:bg-white/6 max-[359px]:gap-1.5 max-[359px]:px-1 max-[359px]:text-[0.8125rem]"
                  >
                    <span
                      aria-hidden
                      className="grid size-5 shrink-0 place-items-center rounded-[5px] text-[#0b0d12]"
                      style={{ backgroundColor: l.tone }}
                    >
                      {l.icon("size-3")}
                    </span>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <p id="rather-talk" className="mb-2 text-[0.8125rem] text-fg-3">
                Rather talk?
              </p>
              <ul aria-labelledby="rather-talk" className="border-t border-line">
                {LINES.map((l) => (
                  <li key={l.label} className="border-b border-line">
                    <a
                      href={l.href}
                      {...(l.newTab ? newTabProps : {})}
                      className="group/line flex min-h-11 items-center gap-3 py-1.5"
                    >
                      <span
                        aria-hidden
                        className="grid size-6 shrink-0 place-items-center rounded-[6px] text-[#0b0d12]"
                        style={{ backgroundColor: l.tone }}
                      >
                        {l.icon("size-3.5")}
                      </span>
                      <span className="w-[4.5rem] shrink-0 text-[0.8125rem] text-fg-3">{l.label}</span>
                      <span className="tnum min-w-0 flex-1 whitespace-nowrap text-[0.9375rem] font-medium text-fg transition-colors duration-hover ease-hover group-hover/line:text-[#c6f432]">
                        {l.value}
                        {l.newTab && <span className="sr-only"> (opens in a new tab)</span>}
                      </span>
                      <ArrowRight
                        aria-hidden
                        className="hidden size-4 shrink-0 text-fg-4 transition-[color,translate] duration-hover-move ease-hover group-hover/line:translate-x-0.5 group-hover/line:text-fg lg:block"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-2.5">
              <OfficeStatus />
            </div>
          </div>
        </div>

        {/* The brief. Server-rendered wrapper, so the entrance plays once while
            the shell (a server-rendered, same-size copy) swaps for the form.
            A lift, never a fade: the form is on screen from the first frame.
            The real form streams in after the page and React's inline script
            swaps it for the shell, so without JavaScript only the inert shell
            shows: the noscript line (outside the Suspense) says so. */}
        <div id="brief" className="hero-lift mt-8 md:mt-7" style={delay("0.12s")}>
          <noscript>
            <p className="mb-4 max-w-[52ch] text-[0.9375rem] leading-[1.5] text-fg">
              This form needs JavaScript. WhatsApp or email us instead, using the links above.
            </p>
          </noscript>
          <Suspense fallback={<BriefShell />}>
            <ContactFormLazy />
          </Suspense>
        </div>
      </section>

      <NextSteps />
    </>
  );
}
