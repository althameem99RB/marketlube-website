/**
 * /terms — terms of use for marketlube.in. Same reading layout as the
 * privacy policy: 68ch prose, sticky contents rail on desktop, "short
 * version" block up top (flat cream, ink type). Covers website use only — client engagements run
 * under their own signed proposals. Address from site.address (the master
 * NAP). Schema: WebPage in the /#website node (+ BreadcrumbList).
 * Note: JSX drops a leading space on multi-line text after an inline tag
 * in this toolchain, so inline tags are followed by explicit {" "}.
 */
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Check } from "lucide-react";
import { DisplayTitle } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORG_ID, SITE_URL, WEBSITE_ID, buildMetadata, isoDate } from "@/lib/seo";
import { site } from "@/content/site";

const PATH = "/terms";
const TITLE = "Terms of Use";
const DESCRIPTION =
  "Terms of use for marketlube.in visitors in India, the UAE and the GCC, covering our content, portfolio and blog, contact-form enquiries, links and liability.";
// 1 Oct 2026: the client-material clause no longer claims written permission (CONSENT-REGISTER)
const UPDATED = { iso: "2026-10-01", label: "1 October 2026" };

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const SHORT_VERSION = [
  "Browse, share and link to anything here. Just don't copy our work or abuse the contact form.",
  "Nothing on this site is a binding offer. Projects run under a separate, signed proposal.",
  "Our blog is general guidance, not legal, tax or financial advice.",
];

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "about",
    title: "About these terms",
    body: (
      <p>
        These terms cover your use of marketlube.in (the &ldquo;site&rdquo;), run by Marketlube,{" "}
        {site.address.street}, {site.address.locality}, {site.address.region} {site.address.postalCode}, India
        (&ldquo;we&rdquo;, &ldquo;us&rdquo;). By using the site you agree to them. If you don&apos;t agree,
        please don&apos;t use it.
      </p>
    ),
  },
  {
    id: "using-the-site",
    title: "Using the site",
    body: (
      <>
        <p>You&apos;re welcome to browse, read and share the site. When you do, please don&apos;t:</p>
        <ul>
          <li>try to break, overload or get around the site&apos;s security;</li>
          <li>scrape or copy the site at a scale that burdens it, or to republish our content;</li>
          <li>send spam, malicious code or automated submissions through the contact form;</li>
          <li>pretend to be someone else, or send us information you have no right to share.</li>
        </ul>
        <p>We may block access from anyone who misuses the site.</p>
      </>
    ),
  },
  {
    id: "content",
    title: "Our content and your use of it",
    body: (
      <>
        <p>
          The text, design, code, graphics, video and case studies on this site belong to Marketlube, our clients
          or our licensors. Client names, logos and project media remain the property of their owners and are shown
          to describe work we did for them. If you own something shown here and want it changed or removed, email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
        <p>
          You may link to any page and quote short excerpts with credit to Marketlube. Please don&apos;t reproduce
          our work, present it as your own, or use our name or logo in a way that suggests we endorse you.
        </p>
      </>
    ),
  },
  {
    id: "portfolio",
    title: "Portfolio and results",
    body: (
      <>
        <p>
          Where an entry in our <Link href="/work">portfolio</Link>{" "}or elsewhere on the site is labelled a
          concept or illustrative project, its figures are illustrative planning numbers, not results for a real
          client.
        </p>
        <p>
          Results described for real client work are specific to that client, market and moment. They show what
          we&apos;ve done. They&apos;re not a promise of what any future campaign will achieve.
        </p>
      </>
    ),
  },
  {
    id: "guidance",
    title: "Blog and guidance",
    body: (
      <p>
        Articles on our <Link href="/blog">blog</Link>{" "}and budget ranges mentioned anywhere on the site are
        general information for planning. They aren&apos;t legal, tax, financial or other professional advice, and
        platform rules and prices change often, so check current information, or ask us, before you act on them.
      </p>
    ),
  },
  {
    id: "enquiries",
    title: "Enquiries, quotes and proposals",
    body: (
      <>
        <p>
          Sending a brief through the <Link href="/contact">contact form</Link>, email or WhatsApp doesn&apos;t
          create a contract, and neither does anything on this site. Prices, timelines and scopes mentioned on the
          site or in early conversations are indicative.
        </p>
        <p>
          Any engagement is governed by a written proposal or agreement accepted by both sides. If that agreement
          and these terms ever disagree, the agreement wins.
        </p>
      </>
    ),
  },
  {
    id: "links",
    title: "Links to other sites",
    body: (
      <p>
        The site links to services such as WhatsApp, Instagram, LinkedIn and Facebook, and to live client
        websites. We don&apos;t control those sites and aren&apos;t responsible for their content, availability or
        privacy practices.
      </p>
    ),
  },
  {
    id: "availability",
    title: "Availability and accuracy",
    body: (
      <p>
        We work to keep the site accurate and online, but we can&apos;t guarantee it will always be available,
        error-free or complete. We may change, pause or remove any part of it at any time without notice.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Liability",
    body: (
      <p>
        The site is provided &ldquo;as is&rdquo;. To the extent the law allows, Marketlube isn&apos;t liable for
        any indirect or consequential loss, including lost profits, revenue or data, arising from your use of
        the site or reliance on its content. Nothing in these terms limits any liability that can&apos;t be limited
        by law.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        How we handle personal data, including what you send through the contact form, is explained in our{" "}
        <Link href="/privacy-policy">privacy policy</Link>.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. The courts at Kozhikode (Calicut), Kerala have exclusive
        jurisdiction over any dispute about the site or these terms.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes and contact",
    body: (
      <>
        <p>
          We may update these terms from time to time; the date at the top of the page shows the latest version.
          Continuing to use the site after a change means you accept the updated terms.
        </p>
        <p>
          Questions? Email <a href={`mailto:${site.email}`}>{site.email}</a>{" "}or call{" "}
          <a href={site.phoneHref}>{site.phone}</a>.
        </p>
      </>
    ),
  },
];

function webPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}#webpage`,
    url: `${SITE_URL}${PATH}`,
    name: TITLE,
    description: DESCRIPTION,
    inLanguage: "en-IN",
    dateModified: isoDate(UPDATED.iso),
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
  };
}

const fade = (d: string) => ({ "--d": d }) as CSSProperties;

export default function TermsPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd()} />

      <section className="pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4.5rem)]">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <Breadcrumbs items={[{ name: "Terms of use", path: PATH }]} className="hero-fade mb-8 md:mb-10" />
            <p className="hero-fade mb-6 flex items-center gap-2.5 text-[0.8125rem] font-medium text-fg-2" style={fade("0.05s")}>
              <span aria-hidden className="size-2 shrink-0 bg-[#c6f432]" />
              Legal
            </p>
            <h1 className="text-fg">
              <DisplayTitle lines={["Terms."]} className="mb-[calc(0.14em_+_1.125rem)] text-display-xl" />{" "}
              <span
                className="hero-fade block max-w-[24ch] text-h3 font-normal tracking-[-0.02em] text-fg-2"
                style={fade("0.3s")}
              >
                Terms of use for the Marketlube website
              </span>
            </h1>
            <p className="hero-fade mt-6 text-[0.875rem] text-fg-3" style={fade("0.4s")}>
              Last updated <time dateTime={UPDATED.iso}>{UPDATED.label}</time>
            </p>
          </div>

          <aside
            className="hero-fade rounded-[12px] bg-[#f1ece2] p-6 text-[#0b0d12] sm:p-8"
            style={fade("0.45s")}
            aria-labelledby="short-version"
          >
            <h2 id="short-version" className="text-h4 font-semibold text-[#0b0d12]">
              The short version
            </h2>
            <ul className="mt-5 grid gap-4">
              {SHORT_VERSION.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 border-t border-[#0b0d12]/12 pt-4 text-[0.9375rem] leading-relaxed text-[#0b0d12]/80"
                >
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-[#0b0d12]" strokeWidth={2.5} />
                  {line}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <div className="container-x pb-[var(--space-section)] pt-12 md:pt-16">
        <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-20 lg:pt-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-[calc(var(--nav-h)+2rem)]">
              <p className="mb-5 text-[0.8125rem] font-medium text-fg-2">On this page</p>
              {/* touch screens that get the rail (iPads in landscape): 44 px rows, no gap */}
              <ol className="grid gap-1 border-l border-line pointer-coarse:gap-0">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px flex border-l border-transparent py-1.5 pl-4 text-[0.875rem] text-fg-3 transition-colors duration-150 hover:border-[#c6f432] hover:text-fg pointer-coarse:py-[0.8125rem]"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="prose prose-ml max-w-[68ch] [&>h2:first-child]:mt-0">
            {SECTIONS.map((s) => (
              <LegalSection key={s.id} id={s.id} title={s.title}>
                {s.body}
              </LegalSection>
            ))}
          </article>
        </div>
      </div>
    </>
  );
}

function LegalSection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <>
      <h2 id={id}>{title}</h2>
      {children}
    </>
  );
}
