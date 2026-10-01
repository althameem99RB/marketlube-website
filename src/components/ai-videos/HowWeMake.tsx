/**
 * /ai-videos — "How we make them": an editorial strip, not a numbered
 * diagram. A hairline header (H2 + lead: the process, then where a real
 * shoot still wins over AI), then four columns split by
 * hairlines (2×2 on tablets, stacked on phones). The order is semantic
 * (<ol>), not decorative: no big numbers, no circles, no icons.
 *
 * Phones (< md): each step is a tap-to-open row (Disclosure, h3 kept, text
 * still in the HTML) so the strip fits the 1.3-screen budget. From md up the
 * rows are always open and read exactly as before.
 */
import Link from "@/components/ui/IntentLink";
import { Disclosure } from "@/components/ui/Disclosure";

const LINK = "text-fg underline decoration-fg-4 underline-offset-4 transition-colors duration-hover hover:decoration-fg";

const STEPS = [
  {
    title: "Brief and script",
    text: "We start from the offer, the audience and the platform, then write the script and shot list. Whatever has to be exact, like your product, logo, prices or floor plan, is agreed first.",
  },
  {
    title: "Style frames first",
    text: "You approve stills and a rough animatic before the film is made, so the look is settled while changes are still cheap.",
  },
  {
    title: "Generate and direct",
    text: "Shots are generated and regenerated until they match the script. We check product details, on-screen text and hands frame by frame, and fix or cut anything that doesn't hold up.",
  },
  {
    title: "Edit, sound, versions",
    text: "Cut, graded and mixed like any film, then delivered in 9:16, 1:1 and 16:9 with language and offer versions, and labelled as AI wherever a platform asks for it.",
  },
];

export function HowWeMake() {
  return (
    <section aria-labelledby="ai-how" className="container-wide section-y">
      <div className="grid gap-4 border-t border-line pt-8 lg:grid-cols-12 lg:gap-12">
        <h2 id="ai-how" className="max-w-[14ch] text-h2 text-fg lg:col-span-6">
          How we make them
        </h2>
        {/* the second paragraph moved here from the page intro (where a real shoot still wins), so the
            films start sooner on the page; it sits by the process it qualifies */}
        <div className="max-w-[52ch] space-y-4 text-pretty text-[1.0625rem] leading-relaxed text-fg-2 lg:col-span-6 lg:self-end">
          <p>
            Every film starts as a script and ends in an edit. AI renders the shots in between; our team decides
            what goes in, what gets redone and what ships. Scope, consent and FAQs are on our{" "}
            <Link href="/services/ai-video-production" className={LINK}>
              AI video production
            </Link>{" "}
            service page.
          </p>
          <p>
            A real shoot still wins when people need to trust what they see: your team, real customers, food,
            testimonials and finished spaces. We&apos;ll tell you which one your brief needs, and our{" "}
            <Link href="/services/video-production" className={LINK}>
              video production team
            </Link>{" "}
            shoots the rest. And some products are best rendered in 3D, like the{" "}
            <Link href="/case-studies/bosq" className={LINK}>
              chair films we made for Bosq
            </Link>
            .
          </p>
        </div>
      </div>

      <ol className="mt-8 grid gap-x-10 max-md:border-b max-md:border-line md:mt-10 md:grid-cols-2 md:gap-y-8 lg:mt-14 lg:grid-cols-4 lg:gap-x-0">
        {STEPS.map((step) => (
          <li
            key={step.title}
            className="border-t border-line md:pt-5 lg:border-l lg:border-t-0 lg:px-7 lg:pt-1 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
          >
            <span aria-hidden className="block size-2.5 bg-[#c6f432] max-md:hidden" />
            <Disclosure
              summary={step.title}
              headingAs="h3"
              openFrom="md"
              name="ai-how"
              className="border-b-0"
              summaryClassName="text-[1.1875rem] font-semibold leading-snug tracking-[-0.015em] md:mt-4 md:min-h-0 md:py-0"
              contentClassName="pb-5 md:pb-0 md:pt-2"
            >
              <p className="max-w-[40ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{step.text}</p>
            </Disclosure>
          </li>
        ))}
      </ol>
    </section>
  );
}
