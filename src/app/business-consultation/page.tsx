/**
 * /business-consultation (consultant release, spec §4): the one booking
 * URL for the paid hour with Marketlube's co-founders, Fidal P and
 * Althameem Ali (Thameem), online or at the Calicut office, with a written
 * action plan within 24 hours; free for Marketlube clients. The fee is
 * shared on WhatsApp, never printed.
 *
 * SEO (SEO-KEYWORDS §1.1, P3): owns the firm-intent "business consultant /
 * consultation [place]" family; the person pages keep the expert and
 * consultant terms. Much of the head term is careers and accountancy, so
 * the scope line under the capsule sends tax, GST, registration, licences
 * and legal questions elsewhere. Not a city page (outside the 12-page
 * ledger). Title and H1 kicker name the same place (Calicut, Kerala).
 *
 * Five sections: hero (crumbs, the poster line and the keyword kicker in
 * one H1, the capsule and scope line, the cream facts) → what a
 * consultation can cover (six topic blocks, each with Marketlube's work
 * and its labels, its links and who you meet) → who you will meet (both
 * co-founders, the combined session, the Google rating) → how it works
 * (#book: the steps, then the shared consultation form) → the FAQ (pitch,
 * no markup).
 *
 * Xale as the platform (12 Oct 2026, docs/research/xale-platform-2026-10-12/
 * links.md): the "Making the business systematic" block says what we build
 * on, "systems on Xale", labelled as our team's report, with the page's one
 * link to xale.in (its platform page, a new tab).
 *
 * The Healthy Sugar Company's figures appear only in the e-commerce block,
 * in the consent register's wording, with the partner disclosure beside
 * them (seo-lint hsc-disclosure, hsc-wording).
 *
 * Schema: Service (@id /business-consultation#service, from the
 * Organization, no Offer) + BreadcrumbList via the crumbs. No FAQPage, no
 * rating. Posts the topic blocks link that aren't public yet are plain
 * text until their day (CopyLink; the publish tick re-renders this page,
 * COPY_PATHS); hourly otherwise.
 */
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { CopyLink } from "@/components/ui/CopyLink";
import { FAQ } from "@/components/ui/FAQ";
import { LinkedText } from "@/components/ui/LinkedText";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { C, INK } from "@/components/sections/places/markets";
import { ConsultSection, RatingLine } from "@/components/consult/ConsultSection";
import { OWNER_LOOK } from "@/components/consult/ConsultShell";
import type { Owner } from "@/components/consult/consult";
import { brandStudies } from "@/content/brand-studies";
import { authors, site } from "@/content/site";
import type { FAQ as FAQItem } from "@/content/types";
import { brandStudyIndexable } from "@/lib/gates";
import { countWord } from "@/lib/price";
import { buildMetadata, consultationServiceJsonLd } from "@/lib/seo";

const PATH = "/business-consultation";
const TITLE = "Business Consultant in Calicut, Kerala";
const DESCRIPTION =
  "Business consultant in Calicut, Kerala: one paid hour with Marketlube's co-founders on marketing, systems and AI, and a written action plan in 24 hours.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

// hourly: a topic block's post link appears on the post's day (CopyLink; the publish tick also re-renders it)
export const revalidate = 3600;

/** The capsule's first sentence is also the Service's description */
const CAPSULE_LEAD =
  "Marketlube's co-founders, Fidal P and Althameem Ali, advise owners in Kerala, the rest of India and the Gulf on growing a business: marketing and ads, brand, sales and lead follow-up, making the business systematic with CRM, ERP and AI, and e-commerce.";
const CAPSULE_REST = `A consultation is one paid hour, online or at our office in HiLITE Business Park, ${site.address.city}, with a written action plan within 24 hours. It's free for Marketlube clients.`;
const SCOPE =
  "We advise on growth and systems. For tax, GST, company registration, licences or legal questions you need a chartered accountant or a lawyer, and we'll tell you when you do.";

const FACTS = [
  { label: "Length", value: "One hour" },
  { label: "Where", value: `Online, or HiLITE Business Park, ${site.address.city}` },
  { label: "After", value: "A written action plan within 24 hours" },
  { label: "Fee", value: "Shared on WhatsApp; free for clients" },
  { label: "With", value: `${authors["fidal-p"].name}, ${authors["althameem-ali"].name} or both` },
];

/* ———————————————— what a consultation can cover ———————————————— */

type Block = {
  title: string;
  owner: Owner;
  line: string;
  proof: string;
  /** One link inside the proof line, on the first of its words (LinkedText; another site opens in a new tab) */
  proofLink?: { text: string; href: string };
  links: { text: string; href: string }[];
  with: string;
};

/** The Healthy Sugar Company: the consent register's wording, then the partner disclosure (spec §1 rule 7) */
const HSC_PROOF =
  "Marketlube's work: The Healthy Sugar Company. In 30 days on its first store, which our team built on Shopify, it sold 1,000+ units of its 100 g Healthy Sugar powder, while spending about ₹3,000 a day on ads (both reported by our team). We don't divide one by the other: both figures are approximate, and we can't say how many of the units came from the ads. Althameem Ali, Marketlube's co-founder, is a small partner in The Healthy Sugar Company.";

const BLOCKS: Block[] = [
  {
    title: "Marketing and ads",
    owner: "fidal",
    line: "Your plan, your channels and the one number that shows whether the money works: ad accounts audited, budgets set, creatives planned.",
    proof:
      "Marketlube's work: Clarix Education, 1,466 lead-form enquiries at ₹262 each on the 87 ads that brought them in (Meta's count); VONA School of Design, 50+ admissions in a 45-day sprint on ₹1.5 lakh of ads (reported by our team).",
    links: [
      { text: "Performance marketing", href: "/services/performance-marketing" },
      { text: "The Clarix Education case study", href: "/case-studies/clarix" },
      { text: "The VONA case study", href: "/case-studies/vona-school-of-design" },
    ],
    with: "Fidal P",
  },
  {
    title: "Brand and packaging",
    owner: "fidal",
    line: "A new identity, a refresh or a range of packs: what to change, what it costs and in what order.",
    // counted from the public brand studies, as on /people/fidal-p (five on 8 Oct 2026; the Welt proposal never counts)
    proof: `Marketlube's work: ${countWord(brandStudies.filter(brandStudyIndexable).length)} brand studies from Kerala and the Gulf, and packs for Proteinuts and Tea Today.`,
    links: [
      { text: "Branding", href: "/services/branding" },
      { text: "Packaging design", href: "/services/packaging-design" },
      { text: "The brand studies", href: "/case-studies/branding" },
    ],
    with: "Fidal P",
  },
  {
    title: "Sales and lead follow-up",
    owner: "both",
    line: "Where enquiries go missing between the ad, the call and the sale, and the routine that stops it.",
    proof:
      "Marketlube's work: Xale CRM, built by the team behind Marketlube, with 10,000+ new leads captured every month and 150+ user seats in its largest single workspace (Xale's platform figures, September 2026).",
    links: [
      { text: "CRM development", href: "/services/crm-development" },
      { text: "Turning enquiries into admissions", href: "/blog/convert-enquiries-into-admissions" },
      { text: "The Xale case study", href: "/case-studies/xale" },
    ],
    with: "both",
  },
  {
    title: "Making the business systematic",
    owner: "althameem",
    line: "One way of working for the whole team: what goes into a CRM or ERP, what to automate and where AI saves real hours.",
    // Xale platform release: the closing sentence, the founder's claim with its label (narrative.md 6), and its link.
    // Xale is named as Xale CRM, the product our team built, and as the CRM platform by Xale Private Limited: never as
    // a product or a platform of our own
    proof:
      "Marketlube's work: the ERP our team built for ReelsBuddy, our video brand (5,408 leads and 423 production cards on its dashboards, 28 Sep 2026), and Xale AI, as xale.in describes it, on Xale CRM, the product our team built. We build systems on Xale, the CRM platform by Xale Private Limited (reported by our team).",
    proofLink: { text: "systems on Xale", href: "https://www.xale.in/platform" },
    links: [
      { text: "Custom software and ERP", href: "/services/custom-software-development" },
      { text: "AI automation", href: "/services/ai-automation" },
      { text: "The ReelsBuddy case study", href: "/case-studies/reelsbuddy" },
    ],
    with: "Althameem Ali",
  },
  {
    title: "E-commerce growth",
    owner: "both",
    line: "The product page, the checkout, the creatives and the budget, and where the sales leak between them.",
    proof: HSC_PROOF,
    links: [
      { text: "E-commerce development", href: "/services/ecommerce-development" },
      { text: "The Healthy Sugar Company", href: "/work/healthy-sugar-company-ecommerce" },
      { text: "How to sell FMCG products online", href: "/blog/how-to-sell-fmcg-products-online" },
    ],
    with: "both",
  },
  {
    title: "Scaling",
    owner: "althameem",
    line: "Which limit stops you now (demand, delivery, people or cash), and what to fix first.",
    proof:
      "Marketlube's work: ReelsBuddy, 3,000+ videos so far (reported by our team, October 2026), on a fixed public menu; TasHeel Moral Academy, strategy and business setup (reported by our team) and 39,064 Instagram followers on 29 Sep 2026 (public count), from about 300 at the start (reported).",
    links: [
      { text: "How to scale a service business", href: "/blog/how-to-scale-a-service-business" },
      { text: "How to scale a small business", href: "/blog/how-to-scale-a-small-business" },
      { text: "The TasHeel case study", href: "/case-studies/tasheel-moral-academy" },
    ],
    with: "Althameem Ali",
  },
];

/* ———————————————— who you will meet ———————————————— */

/** "Digital marketing consultant in Kerala · Co-founder, Marketlube": the registry's consulting title, then the job title */
const roleLine = (key: "fidal-p" | "althameem-ali") => {
  const a = authors[key];
  return a.consultTitle ? `${a.consultTitle} · ${a.jobTitle}` : a.jobTitle;
};

const PEOPLE = [
  {
    key: "fidal-p",
    owner: "fidal" as Owner,
    name: authors["fidal-p"].name,
    role: roleLine("fidal-p"),
    scope: "Marketing, Meta and Google ads, social media, creatives and brand.",
    cta: "See Fidal's page",
  },
  {
    key: "althameem-ali",
    owner: "althameem" as Owner,
    name: `${authors["althameem-ali"].name} (${authors["althameem-ali"].alternateName})`,
    role: roleLine("althameem-ali"),
    scope: "Making the business systematic with CRM, ERP and AI; SEO and AI search; scaling and e-commerce.",
    cta: "See Thameem's page",
  },
] as const;

const COMBINED =
  "When your topics span both, such as the ads that bring the leads and the CRM that follows them up, the hour becomes a combined session with Fidal and Thameem together. Sales and e-commerce growth usually need both. Not sure who you need? Tick Not sure yet, and we'll suggest who you meet.";

/* ———————————————— how it works ———————————————— */

const STEPS = [
  "Tick your topics. The form shows who you'll meet.",
  "Press “Book on WhatsApp”: WhatsApp opens with your answers typed in, and you press send there.",
  "Within one working day, we reply with the fee and a few times. Marketlube clients consult free.",
  `The session: one hour, online or at HiLITE Business Park, ${site.address.city}.`,
  "Within 24 hours of the session, your written action plan: the steps to implement in your business.",
];

/* ———————————————— questions ———————————————— */

const FAQS: FAQItem[] = [
  {
    question: "What does it cost?",
    answer: "It's a paid one-hour session. We share the fee and a few times on WhatsApp when you book.",
  },
  {
    question: "Is it free for clients?",
    answer: "Yes. If Marketlube already works with you, tick “I'm a Marketlube client” and the hour is free.",
  },
  {
    question: "What do I get after the session?",
    answer:
      "Within 24 hours of the session, a written action plan with the steps to implement in your business. It's yours to use with your own team, with us or with anyone else.",
  },
  {
    question: "Online or in person?",
    answer: `Either: online, or at our office in HiLITE Business Park, ${site.address.city}.`,
  },
  {
    question: "What should I bring?",
    answer:
      "Your last three months' numbers if you have them (sales, enquiries, ad reports) and the questions you most want answered. Please never send passwords or ad account logins.",
  },
  {
    question: "How is this different from the free project call?",
    answer:
      "The free 30-minute call on our contact page is about a project you'd like us to do. A consultation is advice on your business, whoever does the work.",
    link: { text: "contact page", href: "/contact" },
  },
  {
    question: "Do you advise on tax, registration or legal matters?",
    answer:
      "No. For GST, company registration, licences or legal questions you need a chartered accountant or a lawyer, and we'll tell you when you do.",
  },
  {
    question: "Can you do the work afterwards?",
    answer: "Yes, if you want us to, and the session puts you under no obligation.",
  },
  {
    question: "Do you work with Gulf businesses?",
    answer: "Yes, online. We work with brands in the UAE, Qatar and Saudi Arabia from Calicut, and we have no Gulf office.",
  },
  {
    question: "How do you choose a business consultant in Kerala?",
    answer:
      "Nobody publishes an independent ranking. Ask what the advice is built on (dated results you can check), who you'll actually meet, and what you get in writing afterwards.",
  },
];

export default function BusinessConsultationPage() {
  return (
    <>
      <JsonLd data={consultationServiceJsonLd(CAPSULE_LEAD)} />

      {/* 1. Hero: the poster line and the keyword kicker in one H1, the capsule and scope line, the facts */}
      <PageHero
        crumbs={[{ name: "Business consultation", path: PATH }]}
        eyebrow={`Consultations · ${site.address.city}`}
        title={["Book a consultation."]}
        size="l"
        actionsFirst
        kicker="Business consultant in Calicut, Kerala, for growing businesses"
        summary={
          <>
            <p>
              {CAPSULE_LEAD} {CAPSULE_REST}
            </p>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-fg-3">{SCOPE}</p>
          </>
        }
        actions={
          <>
            <Button href="#book" size="lg" arrow>
              Book a consultation
            </Button>
            <Button href="/contact" variant="glass" size="lg">
              Talk about a project
            </Button>
          </>
        }
        aside={<Facts />}
      />

      {/* 2. What a consultation can cover: six blocks, each with Marketlube's work behind it */}
      <section aria-label="What can a consultation cover" className="container-x section-y">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
          <SplitHeading className="max-w-[14ch] text-display-l text-fg lg:col-span-7">
            What can a consultation cover?
          </SplitHeading>
          <p className="max-w-[48ch] leading-relaxed text-fg-2 lg:col-span-5 lg:justify-self-end">
            Tick your topics in the form, and they decide who you meet. Each area has Marketlube&apos;s work behind it,
            with the labels our case studies use.
          </p>
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-12 md:mt-14 md:grid-cols-2 xl:grid-cols-3">
          {BLOCKS.map((b) => (
            <TopicBlock key={b.title} block={b} />
          ))}
        </ul>
      </section>

      {/* 3. Who you will meet: the two co-founders, the combined session, the rating */}
      <section aria-label="Who will you meet" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[14ch] text-display-l text-fg">Who will you meet?</SplitHeading>
        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5">
          {PEOPLE.map((p) => (
            <PersonCard key={p.key} person={p} />
          ))}
        </ul>
        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-12 lg:gap-10">
          <h3 className="text-h3 text-fg lg:col-span-5">Both co-founders in one session</h3>
          <div className="lg:col-span-7">
            <p className="max-w-[60ch] text-lead text-fg-2">{COMBINED}</p>
            <RatingLine className="mt-6" />
          </div>
        </div>
      </section>

      {/* 4. How it works (#book): the steps, then the form, the project-call line and the direct rows */}
      <ConsultSection
        id="book"
        heading="How does a consultation work?"
        whatsappAbout="a consultation"
        formLabel="Book a consultation"
        rating={false}
        before={<Steps />}
      />

      {/* 5. Questions (pitch, so no FAQPage markup) */}
      <section aria-label="Questions about consultations" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[16ch] text-display-l text-fg">Questions about consultations</SplitHeading>
        <div className="mt-10 md:mt-14 lg:grid lg:grid-cols-12 lg:gap-10">
          <FAQ items={FAQS} schema={false} className="lg:col-span-8 lg:col-start-5" />
        </div>
      </section>
    </>
  );
}

/** Hero aside: a flat cream block, the session at a glance */
function Facts() {
  return (
    <aside aria-label="The consultation at a glance" className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
      <p className="text-[0.8125rem] font-semibold">At a glance</p>
      <dl className="mt-5 border-t border-[#0b0d12]/20">
        {FACTS.map((f) => (
          <div key={f.label} className="flex min-h-12 items-baseline justify-between gap-4 border-b border-[#0b0d12]/20 py-3">
            <dt className="text-[0.8125rem] text-[#0b0d12]/70">{f.label}</dt>
            <dd className="text-right text-[1rem] font-semibold leading-snug tracking-[-0.01em]">{f.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

/** One area: its owner's colour on the top edge, the line, Marketlube's work (muted), its links and who you meet */
function TopicBlock({ block }: { block: Block }) {
  const look = OWNER_LOOK[block.owner];
  return (
    <li className="flex flex-col border-t-2 pt-5" style={{ borderColor: look.fill }}>
      <h3 className="text-h4 font-semibold text-fg">{block.title}</h3>
      <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{block.line}</p>
      <p className="mt-4 text-[0.8125rem] leading-relaxed text-fg-3">
        <LinkedText text={block.proof} link={block.proofLink} />
      </p>
      <ul className="mt-3">
        {/* keyed by the words, never the href: React keys ride in the RSC payload, and a scheduled post's URL
            must not appear before its day (seo-lint "scheduled") */}
        {block.links.map((l) => (
          <li key={l.text} className="flex min-h-8 items-center text-[0.875rem] text-fg">
            <CopyLink
              href={l.href}
              className="inline-flex min-h-8 items-center text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg"
            >
              {l.text}
            </CopyLink>
          </li>
        ))}
      </ul>
      <p className="mt-auto flex items-center gap-2 pt-5 text-[0.8125rem] text-fg-2">
        <span aria-hidden className="size-2.5 shrink-0" style={{ backgroundColor: look.fill }} />
        With: {block.with}
      </p>
    </li>
  );
}

/** A co-founder as a solid block in the colour their topics carry in the form (lime Fidal, cyan Thameem) */
function PersonCard({ person }: { person: (typeof PEOPLE)[number] }) {
  const look = OWNER_LOOK[person.owner];
  const initials = authors[person.key].initials;
  return (
    <li className="flex flex-col rounded-[8px] p-6 md:rounded-[10px] md:p-8" style={{ backgroundColor: look.fill, color: look.ink }}>
      <div className="flex items-center gap-4">
        <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-[#0b0d12] text-[1.125rem] font-semibold" style={{ color: look.fill }}>
          {initials}
        </span>
        <h3 className="text-h3">{person.name}</h3>
      </div>
      <p className="mt-5 text-[0.9375rem] font-medium leading-snug">{person.role}</p>
      <p className="mt-2 max-w-[44ch] text-[1rem] leading-relaxed opacity-85">{person.scope}</p>
      <Link
        href={`/people/${person.key}`}
        className="group/p mt-6 inline-flex min-h-11 items-center gap-1.5 self-start text-[0.9375rem] font-medium underline decoration-current/35 underline-offset-4 hover:decoration-current"
      >
        {person.cta}
        <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover/p:translate-x-0.5" />
      </Link>
    </li>
  );
}

/** The five steps, numbered (an ordered list) */
function Steps(): ReactNode {
  return (
    <ol className="mt-10 grid gap-x-8 gap-y-6 border-t border-line pt-8 md:mt-14 md:grid-cols-2 lg:grid-cols-5 lg:gap-x-6">
      {STEPS.map((step, i) => (
        <li key={step} className="flex gap-4 lg:flex-col lg:gap-3">
          <span aria-hidden className="tnum text-h3 font-semibold leading-none text-[#c6f432]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="text-[0.9375rem] leading-relaxed text-fg-2">{step}</p>
        </li>
      ))}
    </ol>
  );
}
