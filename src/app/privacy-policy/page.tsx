/**
 * /privacy-policy — plain-English privacy notice. Readable 68ch prose with
 * a sticky contents rail on desktop and a "short version" block up top (flat cream, ink type).
 * Covers the contact form, the consultation form (consultant release: it
 * always hands off to WhatsApp, so its passages print in both modes below),
 * the optional lead register, Google Analytics 4
 * and Microsoft Clarity behind the consent banner (withdrawal via "Cookie
 * settings"), the legal basis (consent under India's DPDP Act 2023 and the
 * UAE PDPL) and retention (SEO-BUILD-BRIEF A7). Address from site.address,
 * the master NAP. Schema: WebPage in the /#website node (+ BreadcrumbList).
 * How the form's brief reaches us follows site.contact.mode (`WA` below):
 *  · "whatsapp" (since 2 Oct 2026): nothing goes to our server; the
 *    visitor's WhatsApp (Meta) carries the brief, with a "Page:" path, and
 *    "Prefer email?" opens their own email app;
 *  · "email": our server forwards it through Resend, with the session's
 *    source data (UTM tags, click IDs, referrer, landing page) and a
 *    register row; the in-memory IP rate limit applies.
 * Switching the mode switches those passages; bump UPDATED when it ships.
 * UPDATED is the real date of the last change — bump it with every edit.
 * JSX drops a leading space on multi-line text after an inline tag in this
 * toolchain — hence the explicit {" "}.
 */
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Check } from "lucide-react";
import { DisplayTitle } from "@/components/sections/PageHero";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORG_ID, SITE_URL, WEBSITE_ID, buildMetadata, isoDate } from "@/lib/seo";
import { site } from "@/content/site";

const PATH = "/privacy-policy";
const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Marketlube collects, uses and protects personal data from our website and contact form under India's DPDP Act 2023 and the UAE PDPL, in plain English.";
const UPDATED = { iso: "2026-10-09", label: "9 October 2026" };
/** The contact form hands the brief to WhatsApp (site.contact.mode): see the header */
const WA = site.contact.mode === "whatsapp";

/**
 * How a consultation request reaches us. The consultation form always hands
 * off to WhatsApp, whatever the contact form does, so this prints in both
 * modes; only its opening follows the contact form's (the same way, or not).
 */
const CONSULT_DELIVERY = (() => {
  const rest =
    "nothing you type goes to our server. Your browser opens WhatsApp with your answers typed in, and they reach us only when you press send there; “Prefer email?” opens your own email app instead. Marketlube's team reads them to arrange the session.";
  return { same: `The consultation form works the same way: ${rest}`, different: `The consultation form is different: ${rest}` };
})();

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

const SHORT_VERSION = [
  "We only collect what you choose to send us through the contact form, email or WhatsApp, and use it to reply.",
  "Analytics (Google Analytics 4 and Microsoft Clarity) run only if you accept them, and you can change your mind any time.",
  "We never sell your data, and we don't add you to newsletters or sales sequences.",
  `Ask to see, correct or delete your data at any time: ${site.email}.`,
];

const SECTIONS: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    body: (
      <>
        <p>
          Marketlube is a digital marketing agency based at {site.address.street}, {site.address.locality},{" "}
          {site.address.region} {site.address.postalCode}, India. We run this website, marketlube.in.
        </p>
        <p>
          For the personal data described here, Marketlube decides why and how it is processed. That makes us the{" "}
          <strong>data fiduciary</strong>{" "}under India&apos;s Digital Personal Data Protection Act, 2023 and the{" "}
          <strong>controller</strong>{" "}under the UAE Personal Data Protection Law. You can reach us about anything in
          this policy at <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </>
    ),
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    body: (
      <>
        <p>
          <strong>What you send us.</strong>{" "}When you use the <Link href="/contact">contact form</Link>{" "}we receive
          your name, a WhatsApp number or an email address (or both), what you need help with and your message. We
          use the number&apos;s country code or the ending of the email address to guess which market you&apos;re in,
          so the right strategist replies. If you email or WhatsApp us, we receive whatever you include in those
          messages.
        </p>
        {WA ? (
          <p>
            <strong>Where your visit came from.</strong>{" "}Your brief also names a page of this site you visited
            before the contact page (its address only), so we know what you were reading. Your browser keeps where
            your visit started (the campaign tags in the link you arrived on, such as UTM parameters and ad click IDs,
            the website that referred you and the first page you landed on) in session storage only until you close
            the tab. Of that, only the first page&apos;s address, without any tags, can go into your brief; the
            campaign tags and the referring website never do. We never use it to profile you.
          </p>
        ) : (
          <p>
            <strong>Where your visit came from.</strong>{" "}When you send the form, it also carries where your visit
            started: the campaign tags in the link you arrived on (UTM parameters and ad click IDs such as gclid or
            fbclid), the website that referred you, the first page you landed on and the page you sent the form from.
            Your browser holds this in session storage only until you close the tab. We keep it with your enquiry so
            we can see which channels bring real enquiries and spend our own marketing budget where it works. We
            never use it to profile you.
          </p>
        )}
        {/* After both contact-form paragraphs, so "Your brief" and "the form" above stay the contact form's */}
        <p>
          <strong>Consultation requests.</strong>{" "}When you use the consultation form on a co-founder&apos;s page
          or on <Link href="/business-consultation">our consultation page</Link>, we receive what you choose to send:
          the topics you tick, your brand or business name, how old the business is, your website or Instagram
          (optional), whether you use a CRM or ERP and which, your team size, whether you&apos;d like to meet online
          or at our office, whether you&apos;re a Marketlube client, your name and your note, with the address of the
          page you send it from.
        </p>
        <p>
          <strong>Technical data.</strong>{" "}
          {WA
            ? null
            : "To stop spam, the IP address behind each form submission is held briefly in server memory and is never written to a database. "}
          Like every website, our hosting provider keeps standard server logs (IP address, browser type, pages
          requested, time) for security and troubleshooting.
        </p>
        <p>
          <strong>Analytics data.</strong>{" "}Only if you accept analytics cookies: how the site is used, and
          recordings of how pages are scrolled and clicked. See <a href="#cookies">cookies and analytics</a>{" "}below.
        </p>
        <p>
          We don&apos;t ask for sensitive data. Please don&apos;t send passwords, payment card details, health
          records or government ID numbers through the form.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    title: "How we use it",
    body: (
      <>
        <ul>
          <li>To reply to your enquiry, set up a discovery call and prepare a proposal.</li>
          <li>To arrange and prepare your consultation, and to send you the written action plan afterwards.</li>
          <li>If we work together, to run the engagement: agreements, invoices and project communication.</li>
          <li>To keep the site secure and filter out spam and abuse.</li>
          <li>To understand, in aggregate, which pages are useful so we can improve them.</li>
        </ul>
        <p>
          Under India&apos;s Digital Personal Data Protection Act, 2023 and the UAE Personal Data Protection Law, we
          process enquiry data, including where your visit came from, on the basis of the{" "}
          <strong>consent</strong>{" "}you give when you send it, and analytics data on the basis of the consent you
          give in our cookie banner. You can withdraw either consent at any time, as easily as you gave it.
          Security logs are processed for legitimate uses the law allows, and client data under our{" "}
          <strong>contract</strong>{" "}with you.
        </p>
        <p>
          We don&apos;t sell or rent personal data, and we don&apos;t use it for automated decisions or advertising
          profiles.
        </p>
      </>
    ),
  },
  {
    id: "email-delivery",
    title: "How form submissions reach us",
    body: WA ? (
      <>
        <p>
          When you send the contact form, nothing you typed goes to our server. Your browser opens WhatsApp with your
          brief typed in, and it reaches us only when you press send there. WhatsApp (Meta) delivers that message under
          its own{" "}
          <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>
          , and shows us the number and profile name of the WhatsApp account you send it from. If you choose
          &ldquo;Prefer email?&rdquo; instead, your own email app opens with the same brief, addressed to{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>, and it reaches us when you send it.
        </p>
        <p>
          Once it arrives, your brief sits in our business WhatsApp or our inbox, which only the people handling new
          enquiries can access.
        </p>
        <p>{CONSULT_DELIVERY.same}</p>
        <p>
          <strong>Lead register.</strong>{" "}We may also log each enquiry as one row in a lead register, with the
          details of your brief, so no enquiry slips through. The register is a spreadsheet in our own business
          account (for example Google Sheets) and follows the same access limits and retention as our WhatsApp and
          inbox.
        </p>
      </>
    ) : (
      <>
        <p>
          When you submit the contact form, our server checks it and forwards it to our team inbox as an email
          using <strong>Resend</strong>{" "}(Resend, Inc.), a transactional email service. Resend processes the message
          only to deliver it and keeps delivery logs for a limited period under its own{" "}
          <a href="https://resend.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>
          .
        </p>
        <p>
          Resend operates from the United States, so the contents of your form are transferred outside India and
          the UAE for delivery. Once delivered, the email sits in our business inbox, which only the people
          handling new enquiries can access.
        </p>
        <p>{CONSULT_DELIVERY.different}</p>
        <p>
          <strong>Lead register.</strong>{" "}We may also log each enquiry as one row in a lead register, with
          the same details as the email, so no enquiry slips through. The register is a spreadsheet in our own
          business account (for example Google Sheets) and follows the same access limits and retention as the inbox.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and analytics",
    body: (
      <>
        <p>
          <strong>Essential.</strong>{" "}The site works without cookies. Fonts are served from our own domain, so your
          browser doesn&apos;t contact a font service when you visit. We remember your cookie choice in your
          browser so the banner doesn&apos;t ask again on every page, and keep the session&apos;s source details
          (above) in session storage for the contact form.
        </p>
        <p>
          <strong>Analytics (only with your consent).</strong>{" "}We use two services, and neither loads until you
          choose &ldquo;Accept&rdquo; in our cookie banner. If you decline or ignore the banner, they don&apos;t
          load at all.
        </p>
        <ul>
          <li>
            <strong>Google Analytics 4</strong>{" "}(Google LLC) counts visits, shows which pages are read and where
            visitors come from, and records when{" "}
            {WA ? "the contact form opens WhatsApp" : "a brief is sent"}
            {" "}or a WhatsApp, call or email link is clicked, and when the consultation form opens WhatsApp, with the
            topics, business age, team size and other choices ticked (never your name, brand, website or note). It
            sets cookies that don&apos;t identify you by name,
            and we don&apos;t use it for advertising profiles.
          </li>
          <li>
            <strong>Microsoft Clarity</strong>{" "}(Microsoft Corporation) shows heatmaps and session replays so we
            can fix what confuses people. Replays are anonymous recordings of how pages are scrolled and clicked. Text you
            type into forms is masked, so it is never recorded.
          </li>
        </ul>
        <p>
          <strong>Changing your mind.</strong>{" "}Choose &ldquo;Cookie settings&rdquo; at the foot of any page to
          withdraw or give consent at any time; withdrawing stops the analytics from then on. The legal basis for
          analytics is your consent, under India&apos;s Digital Personal Data Protection Act, 2023 and the UAE
          Personal Data Protection Law. Google and Microsoft may process this data outside India and the UAE,
          including in the United States.
        </p>
        <p>
          <strong>Media.</strong>{" "}Images and video are delivered through Cloudinary&apos;s content delivery
          network, and some photographs load directly from Unsplash (images.unsplash.com); both receive standard
          request data such as your IP address in order to serve the files.
        </p>
        <p>
          You can block or delete cookies in your browser settings at any time, and the site will keep working.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share it with",
    body: (
      <>
        <p>We share personal data only with service providers who help us run the site and reply to you:</p>
        <ul>
          <li>our website hosting provider;</li>
          <li>
            {WA
              ? "WhatsApp (Meta), which carries the brief you send from the contact form and the requests from the consultation form;"
              : "Resend, for delivering form submissions by email, and WhatsApp (Meta), which carries the requests from the consultation form;"}
          </li>
          <li>our business email provider, and our spreadsheet provider if the lead register is switched on;</li>
          <li>Google (Analytics 4) and Microsoft (Clarity), only if you accept analytics cookies;</li>
          <li>Cloudinary and Unsplash, which deliver the site&apos;s images, video and photographs.</li>
        </ul>
        <p>
          Each receives only what it needs to do its job. We may also disclose data if the law requires it, or to
          protect our rights and the safety of others. Links to WhatsApp, Instagram, LinkedIn and Facebook take you
          to those services, which follow their own privacy policies.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <ul>
        <li>
          <strong>Enquiries that don&apos;t become projects</strong>{" "}(including their source details and any lead
          register row): up to 24 months, so we have context if you come back. After that we delete them.
        </li>
        <li>
          <strong>Analytics:</strong>{" "}Google Analytics event data for no more than 14 months; Clarity recordings
          and heatmaps for the limited periods Microsoft sets for the service. We don&apos;t link either to your name
          or your enquiry.
        </li>
        <li>
          <strong>Client records:</strong>{" "}for the length of the engagement, and afterwards for as long as Indian
          tax and accounting law requires.
        </li>
        <li>
          <strong>Server logs and anti-spam data:</strong>{" "}short rolling periods. The in-memory IP list clears
          within an hour.
        </li>
      </ul>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    body: (
      <>
        <p>
          <strong>In India</strong>, under the Digital Personal Data Protection Act, 2023, you can ask for a summary
          of the personal data we hold about you and how we use it, ask us to correct, complete, update or erase
          it, withdraw consent, have a grievance addressed, and nominate someone to exercise these rights for you if
          you can&apos;t. If you&apos;re not satisfied with how we handle a grievance, you can complain to the Data
          Protection Board of India.
        </p>
        <p>
          <strong>In the UAE</strong>, under Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data,
          you can ask to access your data, have it corrected or erased, restrict or object to its processing,
          receive it in a portable format, and withdraw consent.
        </p>
        <p>
          <strong>Everywhere else</strong>, we honour the same requests.
        </p>
        <p>
          To make a request, email <a href={`mailto:${site.email}`}>{site.email}</a>{" "}with &ldquo;Privacy
          request&rdquo; in the subject. We may ask you to confirm your identity first, and we aim to respond
          within 30 days.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Keeping it safe",
    body: (
      <p>
        The site runs over HTTPS,{WA ? "" : " every submission is validated on our server,"} and access to enquiries
        is limited to the people who need it. No system is perfectly secure, so if you think something is wrong, tell
        us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>{" "}and we&apos;ll look into it straight away.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This site is meant for businesses and isn&apos;t directed at anyone under 18. We don&apos;t knowingly
        collect personal data from children; if you believe a child has sent us their details, contact us and
        we&apos;ll delete them.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        When we update this policy we change the date at the top of the page. If a change affects how we use data
        you&apos;ve already given us, we&apos;ll say so clearly on this page before it takes effect.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and grievances",
    body: (
      <>
        <p>Questions, requests and grievances about your personal data go to:</p>
        <p>
          <strong>Marketlube</strong>
          <br />
          {site.address.street}, {site.address.locality}, {site.address.region}{" "}
          {site.address.postalCode}, India
          <br />
          Email: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          Phone: <a href={site.phoneHref}>{site.phone}</a>
        </p>
        <p>
          See also our <Link href="/terms">terms of use</Link>.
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

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd()} />

      <section className="pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4.5rem)]">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <Breadcrumbs items={[{ name: "Privacy policy", path: PATH }]} className="hero-fade mb-8 md:mb-10" />
            <p className="hero-fade mb-6 flex items-center gap-2.5 text-[0.8125rem] font-medium text-fg-2" style={fade("0.05s")}>
              <span aria-hidden className="size-2 shrink-0 bg-[#c6f432]" />
              Legal
            </p>
            <h1 className="text-fg">
              <DisplayTitle lines={["Privacy."]} className="mb-[calc(0.14em_+_1.125rem)] text-display-xl" />{" "}
              <span
                className="hero-fade block max-w-[24ch] text-h3 font-normal tracking-[-0.02em] text-fg-2"
                style={fade("0.3s")}
              >
                Marketlube privacy policy: what we collect, and why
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
