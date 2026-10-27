/**
 * /corporate-ai-training (founder, 27 Oct 2026: "get corporate ai first training, get your employees kickstarted
 * on ai, solve their problems real time, book a real session, whatsapp redirection button, ai training for
 * corporates ... build and rank pages"): a full-day, hands-on workshop where a company's employees solve their
 * own tasks with AI. His answers the same day: Thameem alone leads every session; a full-day workshop with a
 * written plan after; at the client's office in Kerala or the UAE, our Calicut office, or online. The fee is
 * shared on WhatsApp, never printed (non-IT fees stay off the site, D37).
 *
 * SEO (SEO-KEYWORDS §1.1): owns "corporate ai training", "ai training for corporates", "ai training for
 * employees" and their UAE and Kerala forms; one page for both places (no city pages). Implementation intents
 * belong to /ai-implementation, builds to /services/ai-automation; both are linked.
 *
 * Sections: hero (the poster line and the keyword kicker in one H1, the capsule, the WhatsApp booking button,
 * the facts) → the day → what each role can do after it → who leads it → on-site in the UAE → booking (steps
 * and the WhatsApp button again) → FAQ (FAQPage for the two informational answers) → CTA.
 *
 * Schema: Service (@id /corporate-ai-training#service, from the Organization, no Offer) + BreadcrumbList via the
 * crumbs + FAQPage (informational answers only). No rating, no Course (no fixed dates or prices to give it).
 */
import Link from "next/link";
import { MessageCircle } from "lucide-react";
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

const PATH = "/corporate-ai-training";
/* SEO-KEYWORDS §1.1, verbatim (50 with " | Marketlube") */
const TITLE = "Corporate AI Training in UAE & Kerala";
const DESCRIPTION =
  "Corporate AI training in the UAE and Kerala: a full-day workshop where your employees solve their own tasks with AI, led by Althameem Ali. Book on WhatsApp.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: PATH });

/** The WhatsApp booking link: opens a chat with our number, the first message typed in */
const BOOK = whatsappHref("a corporate AI training session for my team");

/** The capsule's first sentence is also the Service's description */
const CAPSULE_LEAD =
  "Marketlube runs corporate AI training for companies in the UAE and Kerala: a full-day, hands-on, AI-first training day where your employees bring the tasks they do every week and solve them with AI, live.";
const CAPSULE_REST =
  "Every session is led by Althameem Ali (Thameem), Marketlube's co-founder and an AI consultant in Calicut, and every team leaves with a written plan for what to hand to AI next.";

const FACTS = [
  { label: "Format", value: "A full-day, hands-on workshop" },
  { label: "Led by", value: "Althameem Ali (Thameem)" },
  { label: "Where", value: "Your office in Kerala or the UAE, ours, or online" },
  { label: "Bring", value: "The tasks your team repeats every week" },
  { label: "After", value: "A written plan for each team" },
  { label: "Fee", value: "Shared on WhatsApp" },
];

/* ———————————————— the day ———————————————— */

const DAY = [
  {
    title: "What AI is good at, and what it isn't",
    body: "How today's AI assistants work, where they are reliable and where they make things up, and your company's rules on what never goes into a public AI tool.",
  },
  {
    title: "Your real tasks, solved live",
    body: "Each team brings the work it repeats: replies, reports, proposals and quotes, spreadsheets, social posts, meeting notes. We solve them together on the screen, then everyone does it on their own laptop.",
  },
  {
    title: "Prompts and templates you keep",
    body: "The prompts that worked become a shared library for each team, written in your company's words, so what the team learns stays after the trainer leaves.",
  },
  {
    title: "A plan for Monday",
    body: "The day closes with each team's next tasks for AI, who checks the output and what stays with a person. The written plan follows the session.",
  },
];

/* ———————————————— by role ———————————————— */

const ROLES = [
  { title: "Sales", body: "Follow-ups and proposals drafted in minutes, calls summarised, and every meeting prepared from the client's own website and documents." },
  { title: "Marketing", body: "First drafts of posts, ad variations and briefs, checked against your brand's voice before anything is published." },
  { title: "HR and admin", body: "Job descriptions, policies, letters and replies, in the languages your team writes in, with a person signing off." },
  { title: "Accounts and operations", body: "Spreadsheets cleaned and explained, formulas written, and long reports turned into what changed and what needs a decision." },
  { title: "Managers and owners", body: "Faster research, long documents turned into decisions, and a clear view of which tasks to hand to AI and which to keep." },
];

/* ———————————————— booking ———————————————— */

const STEPS = [
  "Press “Book on WhatsApp”: WhatsApp opens with a message to us, ready to send.",
  "Tell us your team's size, the roles in the room and the tasks that take the most time.",
  "Within one working day we reply with dates, the fee and what to bring.",
  "The day itself, at your office in Kerala or the UAE, at ours in Calicut, or online.",
  "After the session, the written plan for each team.",
];

/* ———————————————— questions ———————————————— */

const FAQS: FAQItem[] = [
  {
    question: "What is corporate AI training?",
    answer:
      "Training that teaches a company's employees to use AI tools in their own work: writing, research, analysis, customer replies and routine tasks, under the company's rules on data and checking. Good corporate AI training is hands-on and built on the employees' real tasks, not a lecture about AI.",
    informational: true,
  },
  {
    question: "Which AI tools do you train on?",
    answer:
      "The ones your company allows, usually ChatGPT, Claude, Gemini or Microsoft Copilot, plus the AI inside tools you already use, such as your CRM or Google Workspace. We don't sell any of them, so the advice on which to use is our own.",
  },
  {
    question: "Do employees need technical skills?",
    answer:
      "No. If they can write an email and use a spreadsheet, they can follow the day. Technical staff get deeper exercises on the same tasks.",
  },
  {
    question: "Can the training happen at our office in Dubai or Abu Dhabi?",
    answer:
      "Yes. Thameem runs the day at your office anywhere in Kerala or the UAE, at our office in Calicut, or online for teams spread across the Gulf. For the UAE, travel is planned with you when you book.",
  },
  {
    question: "How many people can join one session?",
    answer:
      "We plan the day around your team. Smaller groups get more hands-on time, so larger companies usually book one day per department or role.",
  },
  {
    question: "What does it cost?",
    answer:
      "It depends on the number of people, the place and the number of days. We share the fee on WhatsApp when you book, with travel included for sessions in the UAE.",
  },
  {
    question: "Is our data safe during the training?",
    answer:
      "The exercises use sample or approved data, and the first thing the day covers is what must never go into a public AI tool: customer data, passwords, contracts and anything confidential.",
  },
  {
    question: "Can you build what the training shows us we need?",
    answer:
      "Yes. When the day finds work worth automating, our team builds it and connects it to your tools. That's our AI implementation work, and the training makes sure your people use and check it.",
    link: { text: "our AI implementation work", href: "/ai-implementation" },
  },
  {
    question: "How do you choose a corporate AI training provider?",
    answer:
      "Ask whether the training uses your employees' real tasks, who exactly leads it, whether people practise on their own laptops, what the team keeps afterwards (prompts, templates, a plan), and what it teaches about data and checking AI's work. Slides about AI are a talk, not training.",
    informational: true,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Corporate AI training",
  serviceType: "Corporate AI training workshop",
  description: `${CAPSULE_LEAD} ${CAPSULE_REST}`,
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": ORG_ID },
  areaServed: [
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "India" },
  ],
  audience: { "@type": "BusinessAudience", audienceType: "Companies and their employees in the UAE and Kerala" },
};

const link = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

export default function CorporateAiTrainingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />

      {/* 1. Hero: the poster line and the keyword kicker in one H1, the capsule, the WhatsApp booking, the facts */}
      <PageHero
        crumbs={[{ name: "Corporate AI training", path: PATH }]}
        eyebrow={`AI training · ${site.address.city}`}
        title={["Your team,", "AI-ready in a day."]}
        size="l"
        actionsFirst
        kicker="Corporate AI training for companies in the UAE and Kerala"
        summary={
          <p>
            {CAPSULE_LEAD} {CAPSULE_REST}
          </p>
        }
        actions={
          <>
            <Button href={BOOK} size="lg" arrow>
              Book a session on WhatsApp
            </Button>
            <Button href="/ai-implementation" variant="glass" size="lg">
              AI implementation
            </Button>
          </>
        }
        aside={<Facts />}
      />

      {/* 2. The day */}
      <section aria-label="What happens in a corporate AI training day" className="container-x section-y">
        <SplitHeading className="max-w-[20ch] text-display-l text-fg">What happens in a corporate AI training day?</SplitHeading>
        <ol className="mt-10 grid gap-x-8 gap-y-8 border-t border-line pt-8 md:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {DAY.map((d, i) => (
            <li key={d.title}>
              <span aria-hidden className="tnum text-h3 font-semibold leading-none text-[#c6f432]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-h4 font-semibold text-fg">{d.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{d.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-[62ch] text-[0.9375rem] leading-relaxed text-fg-3">
          The whole plan, with how to pick the tasks and the rules to agree before the day, is in our guide to{" "}
          <Link href="/blog/how-to-train-employees-on-ai" className={link}>
            how to train employees on AI
          </Link>
          .
        </p>
      </section>

      {/* 3. What each role can do after it */}
      <section aria-label="What your employees can do after the training" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">What can your employees do after one day?</SplitHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-10 md:mt-14 md:grid-cols-2 lg:grid-cols-5">
          {ROLES.map((r) => (
            <li key={r.title} className="border-t-2 border-[#c6f432] pt-5">
              <h3 className="text-h4 font-semibold text-fg">{r.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-2">{r.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Who leads it */}
      <section aria-label="Who leads the training" className="container-x section-y border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[14ch] text-display-l text-fg lg:col-span-5">Who leads the training?</SplitHeading>
          <div className="max-w-[62ch] space-y-5 text-lead text-fg-2 lg:col-span-7">
            <p>
              Every session is led by Althameem Ali, known as Thameem, an AI consultant in Calicut, Kerala, and a
              co-founder of Marketlube and Xale. He spends his days on the question this training answers: where AI
              saves real hours in a company, and what has to stay with a person.
            </p>
            <p className="text-[0.9375rem] text-fg-3">
              <LinkedText
                text="Marketlube's work, on a product our team built: Xale AI, which answers by chat or a live voice call in Malayalam or English from a team's own CRM data, as xale.in describes it."
                link={{ text: "Xale AI", href: "https://www.xale.in/ai-crm" }}
              />
            </p>
            <p>
              <Link href="/people/althameem-ali" className={link}>
                See Thameem&apos;s page
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* 5. On-site in the UAE */}
      <section aria-label="Corporate AI training in the UAE" className="container-x section-y border-t border-line">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <SplitHeading className="max-w-[16ch] text-display-l text-fg lg:col-span-5">Can you train our team in the UAE?</SplitHeading>
          <div className="max-w-[62ch] space-y-5 text-lead text-fg-2 lg:col-span-7">
            <p>
              Yes. Thameem comes to your office in Dubai, Abu Dhabi or anywhere in the UAE, just as he does across
              Kerala, and runs the full day with your team in the room. Teams spread across the Gulf can join online.
              Travel is planned with you when you book, and the fee you get on WhatsApp includes it.
            </p>
            <p>
              Companies in Kerala can also come to us, at HiLITE Business Park in Calicut. Either way, the day is built
              on your own work, so nothing generic gets taught. If your company is starting with AI across the
              business, see{" "}
              <Link href="/ai-first-agency" className={link}>
                what we build as an AI-first agency
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 6. Booking: the steps and the WhatsApp button */}
      <section id="book" aria-label="Book a corporate AI training session" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[16ch] text-display-l text-fg">How do you book a real session?</SplitHeading>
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
        <div className="mt-10 flex flex-wrap items-center gap-4 md:mt-12">
          <a
            href={BOOK}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-14 items-center gap-3 rounded-full bg-[#25d366] px-7 text-[1.0625rem] font-semibold text-[#0b0d12] transition-transform duration-hover hover:-translate-y-0.5"
          >
            <MessageCircle aria-hidden className="size-5" />
            Book on WhatsApp
          </a>
          <p className="text-[0.9375rem] text-fg-3">
            Prefer email? Write to{" "}
            <a href={`mailto:${site.email}`} className={link}>
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>

      {/* 7. Questions (FAQPage for the two informational answers only) */}
      <section aria-label="Questions about corporate AI training" className="container-x section-y border-t border-line">
        <SplitHeading className="max-w-[18ch] text-display-l text-fg">Questions about corporate AI training</SplitHeading>
        <div className="mt-10 md:mt-14 lg:grid lg:grid-cols-12 lg:gap-10">
          <FAQ items={FAQS} className="lg:col-span-8 lg:col-start-5" />
        </div>
      </section>

      <CTABand
        eyebrow="Corporate AI training"
        title="Ready to get your team started on AI?"
        lead="Tell us the team and the tasks that eat their week. We'll come back with dates and the fee on WhatsApp."
      />
    </>
  );
}

/** Hero aside: a flat cream block, the day at a glance */
function Facts() {
  return (
    <aside aria-label="The training at a glance" className="rounded-[8px] p-6 md:p-7" style={{ backgroundColor: C.cream, color: INK }}>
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
