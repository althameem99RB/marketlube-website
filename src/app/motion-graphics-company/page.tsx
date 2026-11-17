/**
 * /motion-graphics-company (founder, 27 Oct 2026: "website development agency, motion videos creation agency ...
 * rank us everywhere"; docs/research/growth-keywords-2026-10-27/plan.md): motion videos for brands in India and
 * the UAE. Owns "motion graphics company kerala" (taken from the video pillar's Motion graphics H3, which now links
 * here) with motion graphics agency, motion video creation agency, motion graphics video company, 2D animation
 * video company and logo animation (SEO-KEYWORDS §1.1). Software and app explainers stay with
 * /services/saas-explainer-videos; shoots with /services/video-production; generated scenes with
 * /services/ai-video-production. No "3D animation" head (skip list §3): Bosq's 3D product films are proof only.
 *
 * Proof only as already published: Bosq's three 3D product films (its case study), the product explainers on the
 * SaaS explainer page, the narrated product tours on our software proposals, the captioned reels for Zealous
 * Learning. No fee printed (non-IT, D37).
 *
 * Schema: Service (@id /motion-graphics-company#service, from the Organization, no Offer) + BreadcrumbList via the
 * crumbs + FAQPage (informational answers only).
 */
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { CTABand } from "@/components/sections/CTABand";
import { Button } from "@/components/ui/Button";
import { HeroMoreLinks } from "@/components/sections/HeroMoreLinks";
import { FAQ } from "@/components/ui/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { C, INK } from "@/components/sections/places/markets";
import { site } from "@/content/site";
import type { FAQ as FAQItem } from "@/content/types";
import { buildMetadata, ORG_ID, SITE_URL } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";

const PATH = "/motion-graphics-company";
/* SEO-KEYWORDS §1.1, verbatim (52 with " | Marketlube") */
const TITLE = "Motion Graphics Company in Kerala & UAE";
const DESCRIPTION =
  "Motion graphics company in Calicut, Kerala, for India and the UAE: explainers, logo animation, product walkthroughs and ad motion videos, made in-house.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** The capsule's first sentence is also the Service's description */
const CAPSULE_LEAD =
  "Marketlube is a motion graphics company in Calicut, Kerala, making motion videos for brands in India, the UAE and the Gulf.";
const CAPSULE_REST =
  "Explainers, logo animations, product and app walkthroughs, ad motion graphics and kinetic captions for reels: our team writes, designs, animates and voices every film in-house, and cuts each one for the formats it will run in.";

const FACTS = [
  { label: "Made", value: "Written, designed and animated in-house" },
  { label: "Styles", value: "2D, kinetic type, 3D product" },
  { label: "Formats", value: "9:16, 1:1 and 16:9 from every film" },
  { label: "Voice", value: "English, other languages on request" },
  { label: "Team", value: `HiLITE Business Park, ${site.address.city}` },
];

/* ———————————————— what we make ———————————————— */

const MAKE = [
  { title: "Explainer videos", body: "A service, a process or a product explained in 60 to 90 seconds, scripted around the one question buyers ask first." },
  { title: "Logo animation", body: "Your logo brought to life for the start and end of every film, reel and ad, in vertical and wide versions." },
  { title: "Product and app walkthroughs", body: "A product's features or an app's screens shown working, step by step, with captions that read on mute." },
  { title: "Ad motion graphics", body: "Short 6 to 15 second motion ads for Meta, YouTube and Google, with hook variants ready to test." },
  { title: "Kinetic type and captions", body: "Animated titles and word-by-word captions that make talking-head reels and interviews work without sound." },
  { title: "3D product films", body: "A product turned, opened and shown in detail where a shoot can't reach, rendered from its real design." },
];

/* ———————————————— proof ———————————————— */

const PROOF = [
  {
    title: "Bosq: 3D product films",
    body: "Three vertical 3D product films for Bosq's office chairs, each playing in full with sound on the case study.",
    link: { text: "The Bosq case study", href: "/case-studies/bosq" },
  },
  {
    title: "Product explainers for software",
    body: "Motion films made from software products' own screens: tours, feature explainers and hook ads.",
    link: { text: "SaaS explainer videos", href: "/services/saas-explainer-videos" },
  },
  {
    title: "Narrated product tours",
    body: "Narrated tours of the ready software products on our proposals, from first screen to last, with a voice-over and captions.",
    link: { text: "The proposals", href: "/proposals" },
  },
  {
    title: "Captioned reels",
    body: "Word-by-word captions and animated titles on the presenter reels we made for Zealous Learning.",
    link: { text: "The Zealous Learning case study", href: "/case-studies/zealous-learning" },
  },
];

/* ———————————————— how it's made ———————————————— */

const STEPS = [
  "Brief and script: the audience, the one message, the length and where it will run.",
  "Style frames: the look, colours and type locked on a few frames before anything moves.",
  "Voice: a human or AI voice-over, chosen with you, and the music licensed for your use.",
  "Animation and sound design, with one structured round of feedback.",
  "Delivery in every format you need, with subtitles and the project files.",
];

/* ———————————————— questions ———————————————— */

const FAQS: FAQItem[] = [
  {
    question: "What is motion graphics?",
    answer:
      "Animated graphic design: type, shapes, icons, illustrations and screens set in motion to explain or sell something. It's different from live-action video, which films real people and places, and from AI video, which generates realistic scenes.",
    informational: true,
  },
  {
    question: "How long should an explainer video be?",
    answer:
      "Long enough to answer one question well. Explainers for a website or a sales deck usually run 60 to 90 seconds; motion ads for social feeds are 6 to 15 seconds, with the message in the first three.",
    informational: true,
  },
  {
    question: "How much does a motion graphics video cost?",
    answer:
      "It depends on the length, the style (2D, kinetic type or 3D), the script and voice, and the rounds of changes. Our guide to motion graphics prices in India sets out what drives the number; you get a written quote before we start.",
    link: { text: "Our guide to motion graphics prices in India", href: "/blog/motion-graphics-price-india" },
  },
  {
    question: "Motion graphics or AI video: which do I need?",
    answer:
      "Motion graphics when you're explaining something: a process, a product, numbers or screens. AI video when you need realistic scenes, people or places that would be slow or costly to film. Many campaigns use both, and our AI video team makes the second.",
    link: { text: "our AI video team", href: "/services/ai-video-production" },
  },
  {
    question: "Do you make motion videos for UAE and Gulf brands?",
    answer:
      "Yes, from Calicut, with reviews over WhatsApp and video calls. English is our default, with other languages on request, and every film comes in the formats your Gulf channels use.",
  },
  {
    question: "Who owns the finished videos?",
    answer:
      "You own the final films we deliver and get the project files. Music and fonts are licensed for the platforms and period agreed in the brief.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Motion graphics",
  serviceType: "Motion graphics and explainer video production",
  description: `${CAPSULE_LEAD} ${CAPSULE_REST}`,
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Brands in India, the UAE and the Gulf" },
};

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

export default function MotionGraphicsCompanyPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* 1. Hero: the poster line and the keyword kicker in one H1, the capsule, the facts */}
      <PageHero
        crumbs={[{ name: "Motion graphics", path: PATH }]}
        eyebrow={`Motion graphics · ${site.address.city}`}
        title={["Motion that", "explains."]}
        size="l"
        actionsFirst
        kicker="Motion graphics company in Kerala for India and the UAE"
        summary={
          <p>
            {CAPSULE_LEAD} {CAPSULE_REST}
          </p>
        }
        actions={
          <>
            <Button href="/contact" size="lg" arrow>
              Brief a motion video
            </Button>
            <Button href={whatsappHref("a motion graphics video")} variant="glass" size="lg">
              Message us on WhatsApp
            </Button>
            <HeroMoreLinks videos />
          </>
        }
        aside={<Facts />}
      />

      {/* 2. What we make */}
      <section aria-label="Motion videos we make" className="container-x section-y">
        <SplitHeading className="max-w-[20ch] text-display-l text-fg">Which motion videos can we make for you?</SplitHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {MAKE.map((m) => (
            <li key={m.title} className="border-t-2 border-[#c6f432] pt-5">
              <h3 className="text-h4 font-semibold text-fg">{m.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{m.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[62ch] text-[0.9375rem] leading-relaxed text-fg-3">
          Explaining software or an app from its own screens? That has its own page:{" "}
          <Link href="/services/saas-explainer-videos" className={link}>
            SaaS explainer videos
          </Link>
          . Need a shoot instead? See{" "}
          <Link href="/services/video-production" className={link}>
            video production
          </Link>
          , and the reels we have cut from clients&apos; own shoots on{" "}
          <Link href="/video-edits" className={link}>
            video edits
          </Link>
          .
        </p>
      </section>

      {/* 3. Proof */}
      <section aria-label="Motion work you can watch" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">Which motion work can you watch?</SplitHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {PROOF.map((p) => (
            <li key={p.title} className="flex flex-col border-t border-line pt-5">
              <h3 className="text-h4 font-semibold text-fg">{p.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{p.body}</p>
              <Link href={p.link.href} className={`mt-4 inline-flex min-h-8 items-center text-[0.875rem] ${link}`}>
                {p.link.text}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. How a motion video gets made */}
      <section aria-label="How a motion video gets made" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">How does a motion video get made?</SplitHeading>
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

      {/* 5. Questions (FAQPage for the two informational answers only) */}
      <section aria-label="Questions about motion graphics" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[16ch] text-display-l text-fg">Questions about motion graphics</SplitHeading>
        <div className="mt-10 md:mt-14 lg:grid lg:grid-cols-12 lg:gap-10">
          <FAQ items={FAQS} className="lg:col-span-8 lg:col-start-5" />
        </div>
      </section>

      <CTABand
        eyebrow="Motion graphics"
        title="What needs explaining?"
        lead="Tell us the product and where the video will run. We'll come back with a script outline, a style frame and a quote."
      />
    </>
  );
}

/** Hero aside: a flat cream block, the work at a glance */
function Facts() {
  return (
    <aside aria-label="Motion graphics at a glance" className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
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
