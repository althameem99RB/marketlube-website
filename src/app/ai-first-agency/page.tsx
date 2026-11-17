/**
 * /ai-first-agency (founder, 27 Oct 2026: "plan ai first agency for uae companies ... create proper pages and
 * seo"; he chose the pillar upgrade plus this page, no city pages): Marketlube as an AI-first agency for
 * companies in the UAE and Kerala. Owns "ai first agency" with its UAE and Kerala forms (SEO-KEYWORDS §1.1);
 * the hiring intents stay with their service pages, which every block links to (AI video production, AI
 * automation, CRM and ERP, SEO, performance marketing). Not a city page (outside the 12-page ledger): one
 * page for both places, so no Dubai doorway.
 *
 * Sections: hero (crumbs, the poster line and the keyword kicker in one H1, the capsule, the facts) → what
 * an AI-first agency does differently (four principles) → what it can build (five blocks, each with
 * Marketlube's published work, labelled as its own page labels it, and its links) → running it from Kerala
 * for a UAE company → the five steps → the FAQ (FAQPage for the two informational answers only) → CTA.
 *
 * Every fact here is already published elsewhere on the site with the same label (consent register §3:
 * Tagus Global added 27 Oct 2026). Xale is said the way rule 8 says it: built by the team behind
 * Marketlube; we build on the Xale platform (reported by our team).
 *
 * Schema: Service (@id /ai-first-agency#service, from the Organization, no Offer) + BreadcrumbList via the
 * crumbs + FAQPage (informational answers only).
 */
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { FAQ } from "@/components/ui/FAQ";
import { LinkedText } from "@/components/ui/LinkedText";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { C, INK } from "@/components/sections/places/markets";
import { site } from "@/content/site";
import type { FAQ as FAQItem } from "@/content/types";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";

const PATH = "/ai-first-agency";
/* SEO-KEYWORDS §1.1, verbatim (55 with " | Marketlube") */
const TITLE = "AI-First Agency for UAE & Kerala Companies";
const DESCRIPTION =
  "AI-first agency in Kerala for UAE and Indian companies: AI films for ZAJEL and Tagus Global, AI agents and CRMs on Xale, by one team in Calicut. Let's talk.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** The capsule's first sentence is also the Service's description */
const CAPSULE_LEAD =
  "Marketlube is an AI-first agency in Calicut, Kerala, for companies in the UAE, the wider Gulf and India.";
const CAPSULE_REST =
  "We use AI in every part of the work, from research and ad films to the agents that answer your leads, and a person directs and checks every piece before it reaches your customers.";

const FACTS = [
  { label: "Team", value: `HiLITE Business Park, ${site.address.city}` },
  { label: "Works with", value: "The UAE, Saudi Arabia, Qatar and India" },
  { label: "Time", value: "The UAE is 1.5 hours behind India" },
  { label: "AI work", value: "Films, agents, CRMs, search, ads" },
  { label: "Checked by", value: "A person, before anything goes out" },
];

/* ———————————————— what an AI-first agency does differently ———————————————— */

const PRINCIPLES = [
  {
    title: "AI in every step",
    body: "Research, scripts, design options, films, reports and follow-ups all start with AI, so first drafts arrive in hours and there are more versions to test.",
  },
  {
    title: "People make the calls",
    body: "Strategy, the script, every frame and every message a customer sees are approved by a person. AI drafts; people decide what runs.",
  },
  {
    title: "Open about what's AI",
    body: "Every AI film on our showcase is labelled AI-made, our AI agents say they are an AI when they answer, and we follow each platform's disclosure rules.",
  },
  {
    title: "Built on a platform we know",
    body: "The agents and CRMs we build run on the Xale platform (reported by our team), so the automations, roles and reports underneath are already tested.",
  },
];

/* ———————————————— what it can build ———————————————— */

type Block = { title: string; line: string; proof: string; links: { text: string; href: string }[] };

const BLOCKS: Block[] = [
  {
    title: "AI video production",
    line: "Ad films, reels and brand films made with generative AI, written, directed and edited by our video team, cast and set for the market they run in.",
    proof:
      "Marketlube's work: ZAJEL's courier film for Dubai, Tailor on Wheels' Eid film for the UAE, and five films for Tagus Global, an international mover in Saudi Arabia, with a Saudi cast and the client's logo on every carton and truck.",
    links: [
      { text: "AI video production", href: "/services/ai-video-production" },
      { text: "Motion graphics", href: "/motion-graphics-company" },
      { text: "Watch the AI films", href: "/ai-videos" },
      { text: "How we made the Tagus films", href: "/blog/ai-video-production-process" },
    ],
  },
  {
    title: "AI agents and automation",
    line: "WhatsApp bots, AI voice agents and the workflows behind them, with a person taking over whenever a chat or a call needs one.",
    proof:
      "Marketlube's work: Xale CRM, built by the team behind Marketlube, whose Xale AI answers lead and follow-up questions in Malayalam or English, and whose 26 automation actions are retried and logged in plain English.",
    links: [
      { text: "AI automation", href: "/services/ai-automation" },
      { text: "AI implementation", href: "/ai-implementation" },
      { text: "The Xale case study", href: "/case-studies/xale" },
    ],
  },
  {
    title: "CRM and ERP with AI",
    line: "A CRM or an ERP shaped around your process, with AI that reads your own records back to you and a report behind every number.",
    proof:
      "Marketlube's work: Xale CRM, with 10,000+ new leads captured every month and 150+ user seats in its largest single workspace (Xale's platform figures, September 2026).",
    links: [
      { text: "CRM development", href: "/services/crm-development" },
      { text: "ERP development", href: "/services/erp-development" },
      { text: "AI in CRM", href: "/blog/ai-in-crm" },
    ],
  },
  {
    title: "SEO for AI search",
    line: "Pages that Google and AI assistants can read, quote and cite, with the AI traffic they bring measured in GA4.",
    proof:
      "How we do it is public: our guides to generative engine optimisation, to llms.txt and to tracking AI traffic in GA4 are the methods we use on client sites and on this one.",
    links: [
      { text: "SEO", href: "/services/seo" },
      { text: "Generative engine optimisation", href: "/blog/generative-engine-optimization-guide" },
      { text: "Track AI traffic in GA4", href: "/blog/track-ai-traffic-ga4" },
    ],
  },
  {
    title: "Ads with AI creative",
    line: "Meta and Google ads where AI makes the creative variations quickly, and people choose what runs and where the budget goes.",
    proof:
      "Marketlube's work in ads: Clarix Education, 1,466 lead-form enquiries at ₹262 each on the 87 ads that brought them in (Meta's count).",
    links: [
      { text: "Performance marketing", href: "/services/performance-marketing" },
      { text: "AI marketing agency", href: "/ai-marketing-agency" },
      { text: "The Clarix Education case study", href: "/case-studies/clarix" },
      // 18 Nov 2026 (Search Console: crawled, not indexed): more pages pointing at the explainer
      { text: "What an AI marketing agency does", href: "/blog/what-does-an-ai-marketing-agency-do" },
    ],
  },
  {
    title: "Corporate AI training",
    line: "A full-day, hands-on workshop where your employees bring the tasks they repeat every week and solve them with AI, live.",
    proof: "Led by Althameem Ali (Thameem), an AI consultant in Calicut and a co-founder of Marketlube and Xale, at your office in Kerala or the UAE, at ours, or online.",
    links: [
      { text: "Corporate AI training", href: "/corporate-ai-training" },
      { text: "How to train employees on AI", href: "/blog/how-to-train-employees-on-ai" },
      { text: "Thameem's page", href: "/people/althameem-ali" },
    ],
  },
];

/* ———————————————— the steps ———————————————— */

const STEPS = [
  "A brief and one number: what has to change, by when, and how we'll both know.",
  "A plan that says what AI does and what people do, scene by scene or step by step, for your approval.",
  "First versions fast: AI drafts, our team edits, you review on WhatsApp or a call.",
  "Checks before anything goes out: every frame, message and figure checked by a person, AI content labelled where the platform asks.",
  "Launch, then measure and improve, with the numbers shared every week.",
];

/* ———————————————— questions ———————————————— */

const FAQS: FAQItem[] = [
  {
    question: "What is an AI-first agency?",
    answer:
      "An agency that builds its work around AI tools from the start. Research, writing, design, video, automation and reporting use AI wherever it saves time or adds options, while people set the strategy and approve what goes out. That is different from an agency that adds one AI tool to the old way of working.",
    informational: true,
  },
  {
    question: "Does AI replace the people on my account?",
    answer:
      "No. AI takes the repetitive drafts and versions. Your account still has named people who plan the work, review every output and answer for the results.",
  },
  {
    question: "Is AI-made content labelled?",
    answer:
      "Every AI film on our showcase is labelled AI-made, our AI agents say they are an AI when they answer, and we follow each platform's rules on disclosing AI content wherever your ads and posts run. Our guide to AI video ads and a real shoot covers when a label is required.",
    link: { text: "Our guide to AI video ads and a real shoot", href: "/blog/ai-video-ads-vs-shoot" },
  },
  {
    question: "Can a team in Kerala work for a company in Dubai or Abu Dhabi?",
    answer:
      "Yes, online. Briefs, reviews and approvals happen over WhatsApp and video calls, files go to your shared drive, and the UAE is only an hour and a half behind India. We have no Gulf office.",
  },
  {
    question: "What does AI-first work cost?",
    answer:
      "It depends on the work: a film, a set of ads or a system is priced per brief, and many of our services have published starting prices. You get a written quote before anything starts.",
    link: { text: "published starting prices", href: "/pricing" },
  },
  {
    question: "Who owns the work and the data?",
    answer:
      "You own the films, designs and content we deliver. Your data stays in your accounts and your workspace, exportable at any time, and ad accounts, domains and websites stay in your company's name.",
  },
  {
    question: "How do you choose an AI-first agency?",
    answer:
      "Ask to see whole pieces of AI work, not highlights; who checks each output before it goes out; how AI content is labelled; who owns the files, prompts and data; and what happens when the AI gets something wrong. Any agency, us included, should answer all five in writing.",
    informational: true,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "AI-first agency services",
  serviceType: "AI video production, AI automation, CRM and ERP, SEO and performance marketing",
  description: `${CAPSULE_LEAD} ${CAPSULE_REST}`,
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "Qatar" },
    { "@type": "Country", name: "India" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Companies in the UAE, the Gulf and Kerala" },
};

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

export default function AiFirstAgencyPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* 1. Hero: the poster line and the keyword kicker in one H1, the capsule, the facts */}
      <PageHero
        crumbs={[{ name: "AI-first agency", path: PATH }]}
        eyebrow={`AI-first · ${site.address.city}`}
        title={["AI first.", "People in charge."]}
        size="l"
        actionsFirst
        kicker="AI-first agency for UAE and Kerala companies"
        summary={
          <p>
            {CAPSULE_LEAD} {CAPSULE_REST}
          </p>
        }
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Talk to us
            </Button>
            <Button href="/ai-videos" variant="glass" size="lg">
              Watch our AI films
            </Button>
          </>
        }
        aside={<Facts />}
      />

      {/* 2. What an AI-first agency does differently */}
      <section aria-label="What an AI-first agency does differently" className="container-x section-y">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">
          What does an AI-first agency do differently?
        </SplitHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-8 border-t border-line pt-8 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p) => (
            <li key={p.title}>
              <h3 className="text-h4 font-semibold text-fg">{p.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{p.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3. What it can build: Marketlube's published work behind each block */}
      <section aria-label="What an AI-first agency can build" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[20ch] text-display-l text-fg">
          What can an AI-first agency build for your company?
        </SplitHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-12 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {BLOCKS.map((b) => (
            <li key={b.title} className="flex flex-col border-t-2 border-[#c6f432] pt-5">
              <h3 className="text-h4 font-semibold text-fg">{b.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{b.line}</p>
              <p className="mt-4 text-[0.8125rem] leading-relaxed text-fg-3">
                <LinkedText text={b.proof} />
              </p>
              <ul className="mt-3">
                {b.links.map((l) => (
                  <li key={l.text} className="flex min-h-8 items-center text-[0.875rem] text-fg">
                    <Link href={l.href} className={`inline-flex min-h-8 items-center ${link}`}>
                      {l.text}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Running it from Kerala for a UAE company */}
      <section aria-label="Working with a Kerala team from the UAE" className="container-x section-y border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[18ch] text-display-l text-fg lg:col-span-5">
            Can a team in Kerala run AI projects for a UAE company?
          </SplitHeading>
          <div className="max-w-[62ch] space-y-5 text-lead text-fg-2 lg:col-span-7">
            <p>
              Yes, and most of our Gulf work already runs this way. The UAE is an hour and a half behind India, so a
              working morning in Dubai is a working morning in Calicut too. Briefs, reviews and approvals happen over
              WhatsApp and video calls, files sit in your shared drive, and every film or system is delivered in the
              formats and languages you need.
            </p>
            <p>
              We have no Gulf office and don&apos;t pretend to. What we have is a team in Calicut that has made AI films
              for ZAJEL in Dubai, Tailor on Wheels in the UAE and Tagus Global in Saudi Arabia, and that works with{" "}
              <Link href="/digital-marketing-agency-dubai" className={link}>
                brands in Dubai
              </Link>{" "}
              and{" "}
              <Link href="/digital-marketing-agency-gcc" className={link}>
                across the GCC
              </Link>{" "}
              every week. For Kerala companies the same team is down the road: see our{" "}
              <Link href="/digital-marketing-agency-kerala" className={link}>
                Kerala page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 5. How a project runs */}
      <section aria-label="How an AI-first project runs" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">
          How does an AI-first project run?
        </SplitHeading>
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
      </section>

      {/* 6. Questions (FAQPage for the two informational answers only) */}
      <section aria-label="Questions about AI-first work" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[16ch] text-display-l text-fg">
          Questions about AI-first work
        </SplitHeading>
        <div className="mt-10 md:mt-14 lg:grid lg:grid-cols-12 lg:gap-10">
          <FAQ items={FAQS} className="lg:col-span-8 lg:col-start-5" />
        </div>
      </section>

      <CTABand
        eyebrow="AI-first"
        title="Got a launch, a backlog or a new market?"
        lead="Tell us what has to change. We'll come back with what AI should do, what people should do and what it costs."
      />
    </>
  );
}

/** Hero aside: a flat cream block, the agency at a glance */
function Facts() {
  return (
    <aside aria-label="Marketlube at a glance" className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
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
