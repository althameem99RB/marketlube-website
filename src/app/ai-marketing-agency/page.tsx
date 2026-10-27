/**
 * /ai-marketing-agency (founder, 27 Oct 2026: "ai based marketing agency, ai marketing ... campaigns management
 * with ai ... rank us first"; docs/research/growth-keywords-2026-10-27/plan.md): Marketlube as an AI marketing
 * agency for brands in India and the UAE. Owns "ai marketing agency" with its based / powered / services forms and
 * Kerala, India and UAE variants (SEO-KEYWORDS §1.1). The home page keeps "ai digital marketing agency in calicut"
 * and the Kerala market page "... in kerala"; /ai-first-agency keeps the company-wide AI positioning (agents,
 * CRMs, training). Every block links down to its hiring page.
 *
 * Proof only as already published: Clarix Education's Meta figures (Meta's count; consent register §8), the AI
 * films for ZAJEL, Tailor on Wheels and Tagus Global, the rankings on Thameem's page (query, engine, date) and
 * TasHeel Moral Academy's follower count (public count, dated). No fee printed (non-IT, D37).
 *
 * Schema: Service (@id /ai-marketing-agency#service, from the Organization, no Offer) + BreadcrumbList via the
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

const PATH = "/ai-marketing-agency";
/* SEO-KEYWORDS §1.1, verbatim (48 with " | Marketlube") */
const TITLE = "AI Marketing Agency in Kerala & UAE";
const DESCRIPTION =
  "AI marketing agency in Kerala for India and the UAE: ads with AI creative, AI films, SEO for AI search and content, run by a team in Calicut. Let's talk.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** The capsule's first sentence is also the Service's description */
const CAPSULE_LEAD =
  "Marketlube is an AI marketing agency in Calicut, Kerala, for brands in India, the UAE and the Gulf.";
const CAPSULE_REST =
  "We run your ads, video, content and search with AI in every step, from the creative variations and AI films to the pages AI assistants quote, while people own the strategy, the budget and every word your customers see.";

const FACTS = [
  { label: "Ads on", value: "Meta and Google" },
  { label: "AI films for", value: "ZAJEL, Tailor on Wheels, Tagus Global" },
  { label: "Search", value: "Google and the AI assistants" },
  { label: "Reported against", value: "One agreed number" },
  { label: "Team", value: `HiLITE Business Park, ${site.address.city}` },
];

/* ———————————————— what it does ———————————————— */

type Block = { title: string; line: string; proof: string; links: { text: string; href: string }[] };

const BLOCKS: Block[] = [
  {
    title: "Campaigns run with AI",
    line: "Meta and Google campaigns where the platforms' AI finds the buyers and makes the variations, and people own the offer, the budget, the exclusions and the checks.",
    proof:
      "Marketlube's work in ads: Clarix Education, 1,466 lead-form enquiries at ₹262 each on the 87 ads that brought them in (Meta's count).",
    links: [
      { text: "Performance marketing", href: "/services/performance-marketing" },
      { text: "How we run campaigns with AI", href: "/blog/ai-campaign-management" },
      { text: "Google AI Max, explained", href: "/blog/google-ai-max-search-campaigns" },
    ],
  },
  {
    title: "AI films and creative",
    line: "Ad films, reels and product films made with generative AI, so every campaign has enough fresh creative to test, each labelled AI-made.",
    proof:
      "Marketlube's work: AI films for ZAJEL in Dubai, Tailor on Wheels in the UAE and three for Tagus Global in Saudi Arabia, all playing in full on our AI videos page.",
    links: [
      { text: "AI video production", href: "/services/ai-video-production" },
      { text: "Watch the AI films", href: "/ai-videos" },
      { text: "What an AI video costs", href: "/blog/ai-video-cost" },
    ],
  },
  {
    title: "SEO for Google and AI search",
    line: "Pages that rank on Google and that ChatGPT, Gemini and Google's AI Overviews can read, quote and cite, with the AI traffic measured.",
    proof:
      "Marketlube's work: ReelsBuddy first on Google for “best reel creation agency in kerala” and named first in Google's AI Overview; Clarix Education second for “best bca colleges in kerala” (both seen on Google from Kerala, 2 Oct 2026).",
    links: [
      { text: "SEO", href: "/services/seo" },
      { text: "Generative engine optimisation", href: "/blog/generative-engine-optimization-guide" },
    ],
  },
  {
    title: "Social media and content",
    line: "Posts, reels and captions drafted with AI in your brand's voice, planned around what your buyers search and save, and approved by a person.",
    proof:
      "Marketlube's work: TasHeel Moral Academy, 39,064 Instagram followers on 29 Sep 2026 (public count), from about 300 at the start (reported by our team).",
    links: [
      { text: "Social media marketing", href: "/services/social-media-marketing" },
      { text: "The TasHeel case study", href: "/case-studies/tasheel-moral-academy" },
    ],
  },
  {
    title: "Motion and explainer videos",
    line: "Logo animations, explainers and ad motion graphics that work on mute, for every placement a campaign runs in.",
    proof: "Our motion work: 3D product films for Bosq's office chairs and product explainers for software brands, written, designed and animated by our team.",
    links: [
      { text: "Motion graphics", href: "/motion-graphics-company" },
      { text: "The Bosq case study", href: "/case-studies/bosq" },
    ],
  },
  {
    title: "New AI channels, tested carefully",
    line: "Ads inside AI assistants, such as ChatGPT's in India, tried with a small budget and a clear test before any real money moves.",
    proof: "How we weigh them is public: our guide to ChatGPT ads in India sets out the costs, the setup and who should wait.",
    links: [
      { text: "ChatGPT ads in India", href: "/blog/chatgpt-ads-india" },
      { text: "What an AI marketing agency does", href: "/blog/what-does-an-ai-marketing-agency-do" },
    ],
  },
];

/* ———————————————— how it differs ———————————————— */

const DIFFERENCES = [
  {
    title: "AI in the workflow, not just the drafts",
    body: "Research, creative variations, video, bidding, search pages and reports all use AI where it helps, set up and checked by the people who answer for the results.",
  },
  {
    title: "People own the decisions",
    body: "The offer, the budget, who sees your ads and every word published stay with a person. AI suggests; people decide.",
  },
  {
    title: "One number, reported honestly",
    body: "Every engagement is planned and reported against one agreed number, such as enquiries, sales or cost per lead, with forecasts called estimates.",
  },
  {
    title: "Labels where they belong",
    body: "AI films on our showcase are labelled AI-made, and we follow each platform's disclosure rules wherever your ads run.",
  },
];

/* ———————————————— the start ———————————————— */

const STEPS = [
  "A call about the number that has to move: enquiries, sales or cost per lead, and by when.",
  "An audit of your ads, site, search and content, with where AI would help first.",
  "A plan and a written quote: channels, creative, budget, and what AI does and what people do.",
  "Launch, with the first creative tests and the tracking in place.",
  "Weekly reports against the agreed number, and the next tests.",
];

/* ———————————————— questions ———————————————— */

const FAQS: FAQItem[] = [
  {
    question: "What is an AI marketing agency?",
    answer:
      "An agency that builds AI into the marketing work itself: research, creative variations, AI video, bidding and targeting on the ad platforms, search pages written for Google and AI assistants, and reporting. People still set the strategy, own the budget and approve what's published. Using ChatGPT for captions doesn't make an agency an AI marketing agency.",
    informational: true,
  },
  {
    question: "Which AI tools do you use?",
    answer:
      "The ad platforms' own AI (Meta's Advantage+, Google's AI Max and Performance Max), ChatGPT, Claude and Gemini for research and drafts, and Higgsfield, Kling and Nano Banana Pro for AI video. We pick per task and never let a tool publish without a person checking.",
  },
  {
    question: "Will AI replace our marketing team?",
    answer:
      "No. It takes over the repetitive work: variations, first drafts, resizing, summaries. Your team, and ours, keep the decisions about offers, budgets, audiences and the brand.",
  },
  {
    question: "Do you work with brands in Dubai and the UAE?",
    answer:
      "Yes, online from Calicut. Our AI films include work for ZAJEL in Dubai, Tailor on Wheels in the UAE and Tagus Global in Saudi Arabia. We have no Gulf office.",
  },
  {
    question: "What does it cost?",
    answer:
      "It depends on the channels, the creative and the ad budget. You get a written quote after the audit, before anything starts, and your ad spend goes to the platforms, separate from our fee.",
  },
  {
    question: "Is AI-made content labelled?",
    answer:
      "Every AI film on our showcase is labelled AI-made, and we follow Meta's, Google's and YouTube's rules on disclosing realistic AI content wherever your ads run.",
  },
  {
    question: "How do you choose an AI marketing agency?",
    answer:
      "Ask to see live campaigns and whole films, not a showreel; who checks what AI makes before it runs; how results are reported and against which number; who owns the ad accounts, files and data; and which tasks are automated and which stay with people. Get the answers in writing.",
    informational: true,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "AI marketing",
  serviceType: "AI marketing: campaigns, AI video, SEO for AI search and content",
  description: `${CAPSULE_LEAD} ${CAPSULE_REST}`,
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Saudi Arabia" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Brands in India, the UAE and the Gulf" },
};

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

export default function AiMarketingAgencyPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* 1. Hero: the poster line and the keyword kicker in one H1, the capsule, the facts */}
      <PageHero
        crumbs={[{ name: "AI marketing agency", path: PATH }]}
        eyebrow={`AI marketing · ${site.address.city}`}
        title={["Marketing,", "multiplied by AI."]}
        size="l"
        actionsFirst
        kicker="AI marketing agency in Kerala for India and the UAE"
        summary={
          <p>
            {CAPSULE_LEAD} {CAPSULE_REST}
          </p>
        }
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Plan your campaign
            </Button>
            <Button href={whatsappHref("AI marketing for my brand")} variant="glass" size="lg">
              Message us on WhatsApp
            </Button>
          </>
        }
        aside={<Facts />}
      />

      {/* 2. What it does, with Marketlube's published work behind each block */}
      <section aria-label="What an AI marketing agency does for your brand" className="container-x section-y">
        <SplitHeading className="max-w-[20ch] text-display-l text-fg">What does an AI marketing agency do for your brand?</SplitHeading>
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

      {/* 3. How it differs from an agency that uses ChatGPT */}
      <section aria-label="How an AI marketing agency differs" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[22ch] text-display-l text-fg">How is that different from an agency that uses ChatGPT?</SplitHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-8 border-t border-line pt-8 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {DIFFERENCES.map((d) => (
            <li key={d.title}>
              <h3 className="text-h4 font-semibold text-fg">{d.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{d.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. India and the UAE */}
      <section aria-label="AI marketing for brands in India and the UAE" className="container-x section-y border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[16ch] text-display-l text-fg lg:col-span-5">Who do we work with?</SplitHeading>
          <div className="max-w-[62ch] space-y-5 text-lead text-fg-2 lg:col-span-7">
            <p>
              Brands in Kerala and across India, and brands in the UAE and the wider Gulf that sell to the same buyers:
              courier and logistics firms, education, real estate, retail and hospitality among them. Everything runs
              from our team in Calicut, with reviews over WhatsApp and video calls.
            </p>
            <p>
              Read more about our work in{" "}
              <Link href="/digital-marketing-agency-kerala" className={link}>
                Kerala
              </Link>
              ,{" "}
              <Link href="/digital-marketing-agency-dubai" className={link}>
                Dubai
              </Link>{" "}
              and{" "}
              <Link href="/digital-marketing-agency-gcc" className={link}>
                the GCC
              </Link>
              , or, if AI is going into the whole company and not just the marketing, see our{" "}
              <Link href="/ai-first-agency" className={link}>
                AI-first agency
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>

      {/* 5. How we start */}
      <section aria-label="How we start" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[16ch] text-display-l text-fg">How do we start?</SplitHeading>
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
      <section aria-label="Questions about AI marketing" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[16ch] text-display-l text-fg">Questions about AI marketing</SplitHeading>
        <div className="mt-10 md:mt-14 lg:grid lg:grid-cols-12 lg:gap-10">
          <FAQ items={FAQS} className="lg:col-span-8 lg:col-start-5" />
        </div>
      </section>

      <CTABand
        eyebrow="AI marketing"
        title="Which number has to move?"
        lead="Tell us, and we'll come back with where AI would help first, what it costs and how we'd report it."
      />
    </>
  );
}

/** Hero aside: a flat cream block, the agency at a glance */
function Facts() {
  return (
    <aside aria-label="AI marketing at a glance" className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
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
