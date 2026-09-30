/**
 * Industries hub — "one engine, many playbooks": what stays the same in
 * every vertical and what changes. Sticky headline on the left, four
 * plain hairline notes on the right (no icon boxes, no glow).
 * Server-rendered copy for the hub's word count; no numbers, so nothing
 * to substantiate.
 * Phones (mobile plan §6): the four notes are fold-out rows with their
 * titles visible (native <details>, open from sm up exactly as before).
 */
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { numberWord } from "@/app/industries/_components/industry-meta";

const POINTS = [
  {
    title: "Buying cycle first",
    body: "A flat in Kochi, an IELTS batch and a Friday dinner are bought on very different clocks. We map how your buyer decides, and how long it takes, before choosing a single channel.",
  },
  {
    title: "Channels by market",
    body: "Kerala buyers ask on WhatsApp, Gulf audiences scroll on Gulf time, and NRI buyers need both. Each playbook sets channels, language and timing per market.",
  },
  {
    title: "Rules and seasons built in",
    body: "Compliance and seasonality are planned in, not bolted on. That covers RERA numbers on property ads, advertising limits for clinics and the calendars for Onam, wedding season and Ramadan.",
  },
  {
    title: "Measured to revenue",
    body: "Every playbook ends in the same place: cost per lead, cost per sale and a CRM that shows which campaign actually closed the deal.",
  },
] as const;

export function HubApproach({ count }: { count: number }) {
  return (
    <section className="border-t border-line bg-bg-2">
      <div className="container-x section-y grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
          <p className="text-[0.8125rem] font-medium text-fg-3">How the playbooks work</p>
          {/* "Twelve playbooks." stays one line (it was a lone "playbooks." at 13ch) */}
          <SplitHeading className="mt-4 max-w-[18ch] text-h2 text-fg">
            One engine.{" "}
            <span className="whitespace-nowrap text-fg-3">{count > 1 ? `${numberWord(count)} playbooks.` : "Your playbook."}</span>
          </SplitHeading>
          <Reveal delay={0.12}>
            <p className="mt-5 max-w-[46ch] text-[1rem] leading-relaxed text-fg-2 md:text-[1.0625rem]">
              The team, the tracking and the reporting stay the same. What changes by industry is who buys,
              how long they take, which rules apply and which season moves the money.
            </p>
          </Reveal>
        </div>

        <Reveal as="ul" stagger={0.06} y={16} className="grid gap-x-10 max-sm:border-b max-sm:border-line sm:grid-cols-2">
          {POINTS.map((p) => (
            <li key={p.title} className="border-t border-line sm:py-6 md:py-8">
              <Disclosure
                summary={p.title}
                headingAs="h3"
                openFrom="sm"
                name="hub-approach"
                className="border-b-0"
                summaryClassName="text-h4 font-semibold sm:min-h-0 sm:py-0"
                contentClassName="pb-5 sm:pb-0 sm:pt-2"
              >
                <p className="text-[0.9375rem] leading-relaxed text-fg-2">{p.body}</p>
              </Disclosure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
