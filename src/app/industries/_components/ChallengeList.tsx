/**
 * Industry pains — plain editorial rows (title | body) under hairlines,
 * beside a sticky header on desktop. No numerals, no cards. A body may
 * carry one in-body link (the Step's `link`).
 */
import type { Step } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { LinkedText } from "@/components/ui/LinkedText";
import { SectionIntro } from "@/app/industries/_components/SectionIntro";

export function ChallengeList({
  title,
  lead,
  items,
}: {
  title: string;
  lead: string;
  items: Step[];
}) {
  if (!items.length) return null;
  return (
    <section id="challenges" className="container-x section-y">
      <div className="grid gap-4 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-[calc(var(--nav-h)+2.5rem)] lg:self-start">
          <SectionIntro label="The problem" title={title} lead={lead} className="mb-6 lg:mb-0" />
        </div>

        <Reveal as="ul" stagger={0.06} y={16} className="border-t border-line">
          {items.map((c) => (
            <li key={c.title}>
              {/* phones: a fold-out row, title visible; md up: the two-column row as before */}
              <Disclosure
                summary={c.title}
                headingAs="h3"
                openFrom="md"
                name="challenges"
                className="md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-10 md:py-8"
                summaryClassName="text-h4 font-semibold md:min-h-0 md:items-start md:py-0"
                contentClassName="pb-5 md:pb-0"
              >
                <p className="max-w-[52ch] leading-relaxed text-fg-2">
                  <LinkedText text={c.body} link={c.link} />
                </p>
              </Disclosure>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
