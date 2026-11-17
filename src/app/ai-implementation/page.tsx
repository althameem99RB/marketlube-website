/**
 * /ai-implementation (founder, 27 Oct 2026: "ai implementation for companies in uae and kerala, rank on these
 * keywords as well ... build and rank pages"): putting AI to work inside a company, one workflow at a time:
 * audit, choose, pilot, connect, train, measure. One page for both places (no city pages).
 *
 * SEO (SEO-KEYWORDS §1.1): owns "ai implementation" with its services, company, business, UAE and Kerala forms.
 * The build intents stay with /services/ai-automation (the hiring page, with its published prices), the
 * training intents with /corporate-ai-training, the positioning with /ai-first-agency; all three are linked.
 * Timelines are the price list's own (content/prices.ts: ai-workflow, ai-whatsapp, ai-assistant); no price is
 * printed here, so the price-consistency lint has nothing to drift from.
 *
 * Proof only as already published: Xale AI and Xale's reports as xale.in and /services/ai-automation describe
 * them (rule 8 wording), DiYES International's enquiry routing, the AI films for ZAJEL, Tailor on Wheels and
 * Tagus Global.
 *
 * Schema: Service (@id /ai-implementation#service, from the Organization, no Offer) + BreadcrumbList via the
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
import { whatsappHref } from "@/lib/whatsapp";

const PATH = "/ai-implementation";
/* SEO-KEYWORDS §1.1, verbatim (59 with " | Marketlube") */
const TITLE = "AI Implementation for Companies in UAE & Kerala";
const DESCRIPTION =
  "AI implementation for companies in the UAE and Kerala: an audit, one workflow live in weeks, your team trained, then the next. Built on Xale, from Calicut.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** The capsule's first sentence is also the Service's description */
const CAPSULE_LEAD =
  "Marketlube implements AI for companies in the UAE and Kerala: we find the work AI should take on, put one workflow live, train the people who use it, then move to the next.";
const CAPSULE_REST =
  "The agents and automations we build run on the Xale platform (reported by our team), and a person approves anything AI writes for your customers.";

const FACTS = [
  { label: "Starts with", value: "An audit of one team's work" },
  { label: "First workflow", value: "1 to 2 weeks (our price list)" },
  { label: "Built on", value: "The Xale platform" },
  { label: "Your team", value: "A full-day AI training workshop" },
  { label: "Where", value: "Kerala and the UAE, on-site or online" },
];

/* ———————————————— the steps ———————————————— */

const STEPS = [
  { title: "Audit", body: "We sit with one team and list the work it repeats, how long each task takes and what a mistake costs." },
  { title: "Choose", body: "Which tasks AI should do, which tools your company allows, and the rules for your data, all in writing." },
  { title: "Pilot", body: "One workflow built and running on real work, with every step logged and an approval screen where it matters." },
  { title: "Connect", body: "Into the tools you already use: your CRM, ERP, WhatsApp Business, email and spreadsheets." },
  { title: "Train", body: "A full-day workshop, so the people who use it trust it, check it and know what stays with them." },
  { title: "Measure, then the next", body: "Hours saved and mistakes caught, reported, then the next workflow on the list." },
];

/* ———————————————— where it pays off ———————————————— */

type Block = { title: string; line: string; proof: string; proofLink?: { text: string; href: string }; links: { text: string; href: string }[] };

const BLOCKS: Block[] = [
  {
    title: "Customer replies",
    line: "WhatsApp and email replies drafted or sent by AI on the official WhatsApp Business API, with a person taking over whenever a chat needs one.",
    proof: "Our builds: WhatsApp chatbots with hand-over to a person, and updates Xale sends by itself, such as a student messaged on WhatsApp and email when a counsellor marks an offer letter received.",
    links: [
      { text: "AI automation", href: "/services/ai-automation" },
      { text: "WhatsApp AI chatbots for business", href: "/blog/whatsapp-ai-chatbot-business" },
    ],
  },
  {
    title: "Leads and follow-up",
    line: "Every enquiry from your ads, forms and WhatsApp in one place with its campaign, scored and followed up on time.",
    proof: "Marketlube's work: the admissions page we built for DiYES International sends each enquiry to the school's CRM, tagged with its campaign and grade.",
    links: [
      { text: "CRM development", href: "/services/crm-development" },
      { text: "AI lead scoring", href: "/blog/ai-lead-scoring" },
    ],
  },
  {
    title: "Answers from your own data",
    line: "Your team asks the records in plain words, by chat or voice, and gets the number, the list or the chart, with the filters shown.",
    proof: "Marketlube's work, on a product our team built: Xale AI, which answers by chat or a live voice call in Malayalam or English from a team's own CRM data, as xale.in describes it.",
    proofLink: { text: "Xale AI", href: "https://www.xale.in/ai-crm" },
    links: [
      { text: "The Xale case study", href: "/case-studies/xale" },
      { text: "LLM integration", href: "/blog/llm-integration-guide" },
    ],
  },
  {
    title: "Reports and documents",
    line: "Day summaries, reports, proposals and quotes drafted from your own data, every figure one tap from the records behind it.",
    proof: "Marketlube's work: Xale's reports open the exact leads behind every figure, and Xale AI reads them back on request.",
    links: [
      { text: "ERP development", href: "/services/erp-development" },
      { text: "AI in ERP", href: "/blog/ai-in-erp" },
    ],
  },
  {
    title: "Content and video",
    line: "Ad films, reels and product films made with generative AI, written and edited by people, where a shoot would be slow or costly.",
    proof: "Marketlube's work: AI films for ZAJEL in Dubai, Tailor on Wheels in the UAE and Tagus Global in Saudi Arabia, each labelled AI-made.",
    links: [
      { text: "AI video production", href: "/services/ai-video-production" },
      { text: "Watch the AI films", href: "/ai-videos" },
    ],
  },
  {
    title: "Your team's daily work",
    line: "The tasks no system will ever cover, done faster by people who know how to use AI well and safely.",
    proof: "Our training: a full-day workshop on your employees' real tasks, led by Althameem Ali, at your office in Kerala or the UAE.",
    links: [
      { text: "Corporate AI training", href: "/corporate-ai-training" },
      // 18 Nov 2026 (Search Console): the one-day plan had a single content page linking it
      { text: "How to train employees on AI", href: "/blog/how-to-train-employees-on-ai" },
    ],
  },
];

/* ———————————————— questions ———————————————— */

const FAQS: FAQItem[] = [
  {
    question: "What is AI implementation?",
    answer:
      "Putting AI to work inside a company's real processes: choosing the tasks, connecting AI to the tools and data the company already uses, adding checks and approvals, and training the people who work with it. Buying an AI tool is not the same thing, and on its own it rarely changes how the work gets done.",
    informational: true,
  },
  {
    question: "How long does AI implementation take?",
    answer:
      "One workflow at a time. On our price list, a logged workflow takes 1 to 2 weeks, a WhatsApp chatbot 2 to 3 weeks and an assistant on your own data 4 to 6 weeks. A company-wide rollout is a series of those, one team at a time, with the dates in the written plan.",
  },
  {
    question: "What does AI implementation cost?",
    answer:
      "Our price list publishes starting prices for each kind of build, in rupees and dirhams. The audit tells you which builds you need, and you get a written quote before anything starts.",
    link: { text: "Our price list", href: "/pricing" },
  },
  {
    question: "Do we need our own AI or data team?",
    answer:
      "No. You need the people who do the work today and someone who can approve changes. We bring the build, the connections to your tools and the training.",
  },
  {
    question: "Can you implement AI for a company in Dubai or Abu Dhabi?",
    answer:
      "Yes. The audit and the training happen at your office in the UAE or online, the build runs from our team in Calicut, and reviews happen over WhatsApp and calls. We have no Gulf office.",
  },
  {
    question: "Is our data safe?",
    answer:
      "When data is sensitive we build on a test copy first, each person sees only what they may see, and a person approves anything AI writes for your customers. Your data and your configuration are yours, exportable any time.",
  },
  {
    question: "Will AI replace our staff?",
    answer:
      "It takes over the repetitive steps: copying, drafting, summarising and chasing. People keep the judgement, the relationships and the final say, and the training shows them where that line is.",
  },
  {
    question: "How do you choose an AI implementation partner?",
    answer:
      "Ask to see a workflow running with its logs, not a demo; who approves what the AI writes for your customers; where your data lives and who can export it; what happens when the AI is wrong; and who trains your team. Ask for the answers in writing.",
    informational: true,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "AI implementation",
  serviceType: "AI implementation and adoption for companies",
  description: `${CAPSULE_LEAD} ${CAPSULE_REST}`,
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "India" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Companies in the UAE and Kerala" },
};

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

export default function AiImplementationPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* 1. Hero: the poster line and the keyword kicker in one H1, the capsule, the facts */}
      <PageHero
        crumbs={[{ name: "AI implementation", path: PATH }]}
        eyebrow={`AI implementation · ${site.address.city}`}
        title={["AI your team", "actually uses."]}
        size="l"
        actionsFirst
        kicker="AI implementation for companies in the UAE and Kerala"
        summary={
          <p>
            {CAPSULE_LEAD} {CAPSULE_REST}
          </p>
        }
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Plan your first workflow
            </Button>
            <Button href={whatsappHref("AI implementation for my company")} variant="glass" size="lg">
              Message us on WhatsApp
            </Button>
          </>
        }
        aside={<Facts />}
      />

      {/* 2. What it includes: the six steps */}
      <section aria-label="What AI implementation includes" className="container-x section-y">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">What does AI implementation include?</SplitHeading>
        <ol className="mt-10 grid gap-x-8 gap-y-8 border-t border-line pt-8 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span aria-hidden className="tnum text-h3 font-semibold leading-none text-[#c6f432]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-h4 font-semibold text-fg">{step.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">
                  {step.title === "Train" ? (
                    <>
                      A full-day{" "}
                      <Link href="/corporate-ai-training" className={link}>
                        corporate AI training
                      </Link>{" "}
                      workshop, so the people who use it trust it, check it and know what stays with them.
                    </>
                  ) : (
                    step.body
                  )}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 3. Where it pays off first, with Marketlube's published work behind each */}
      <section aria-label="Where AI pays off first in a company" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">Where does AI pay off first in a company?</SplitHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-12 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {BLOCKS.map((b) => (
            <li key={b.title} className="flex flex-col border-t-2 border-[#c6f432] pt-5">
              <h3 className="text-h4 font-semibold text-fg">{b.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{b.line}</p>
              <p className="mt-4 text-[0.8125rem] leading-relaxed text-fg-3">
                <LinkedText text={b.proof} link={b.proofLink} />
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

      {/* 4. UAE and Kerala */}
      <section aria-label="AI implementation in the UAE and Kerala" className="container-x section-y border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[18ch] text-display-l text-fg lg:col-span-5">
            How does it work for a company in the UAE or Kerala?
          </SplitHeading>
          <div className="max-w-[62ch] space-y-5 text-lead text-fg-2 lg:col-span-7">
            <p>
              The audit and the training happen where your team works: at your office in Kerala or the UAE, or online.
              The building happens in Calicut, and you review each step over WhatsApp and video calls. The UAE is an
              hour and a half behind India, so the working day overlaps.
            </p>
            <p>
              Most companies start with the one workflow that costs their team the most time each day, prove it there,
              and then move team by team. That keeps the risk small and the results easy to see. For the wider picture
              of what we build with AI, from films to CRMs, see our{" "}
              <Link href="/ai-first-agency" className={link}>
                AI-first agency
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Questions (FAQPage for the two informational answers only) */}
      <section aria-label="Questions about AI implementation" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">Questions about AI implementation</SplitHeading>
        <div className="mt-10 md:mt-14 lg:grid lg:grid-cols-12 lg:gap-10">
          <FAQ items={FAQS} className="lg:col-span-8 lg:col-start-5" />
        </div>
      </section>

      <CTABand
        eyebrow="AI implementation"
        title="Which task costs your team the most time?"
        lead="Tell us, and we'll come back with how AI would take it on, what it costs and when it could go live."
      />
    </>
  );
}

/** Hero aside: a flat cream block, the work at a glance */
function Facts() {
  return (
    <aside aria-label="AI implementation at a glance" className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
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
