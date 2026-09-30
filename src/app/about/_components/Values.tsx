/**
 * About — principles. An editorial list: the statement on the left, each
 * value as a hairline row (title | body) on the right. No cards, no
 * numerals, no spotlight; adapts to however many values company.ts has.
 * Phones: the same rows, set tighter (15 px body, 20 px rows) so the
 * section stays under 1.2 screens; every word stays on the page.
 */
import type { Step } from "@/content/types";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";

export function Values({ values }: { values: Step[] }) {
  if (!values.length) return null;

  return (
    <section className="bg-bg-2">
      <div className="container-x section-y">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <SplitHeading className="max-w-[12ch] text-display-l text-fg">
              Principles we <span className="text-fg-3">don&apos;t bend.</span>
            </SplitHeading>
            <Reveal>
              <p className="mt-4 max-w-[40ch] leading-relaxed text-fg-2 sm:mt-6">
                The rules every brief, budget and deadline at Marketlube runs on, whether it&apos;s a logo or a lead
                engine.
              </p>
            </Reveal>
          </div>
          <Reveal as="ul" stagger={0.06} className="lg:col-span-7">
            {values.map((v) => (
              <li
                key={v.title}
                className="grid gap-1.5 border-t border-line-2 py-5 last:border-b sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-8 sm:py-6 md:py-7"
              >
                <h3 className="text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em] text-fg sm:text-[1.3125rem] md:text-[1.5rem]">
                  {v.title}
                </h3>
                <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2 sm:text-base">{v.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
