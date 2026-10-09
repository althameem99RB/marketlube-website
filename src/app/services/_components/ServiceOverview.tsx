/**
 * Overview — the intro's hook sentence as a big statement (left), the rest
 * of the intro as reading copy (right). Then the three service targets on
 * one flat cream block (sun when the service's own colour is cream): big
 * figures split by ink hairlines, labelled as targets and benchmarks —
 * never client results. Then the tools we run it on, as plain text.
 * Phones (mobile plan §6): the statement + first paragraph stay visible and
 * the rest folds into a "Read more" row (open, with no row, from lg up);
 * the targets become three compact figure-and-label rows; the tools run
 * as one dot-separated line. Nothing is removed from the HTML.
 */
import type { Service } from "@/content/types";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { splitIntro } from "./service-meta";
import { TONES, type Look } from "./looks";

/**
 * One target: stacked figure over label from md up. Below md each target is
 * a row of the list's two-column subgrid (figure | label), so every label
 * starts at the same x, however long the figure beside it ("2.5 seconds").
 * 768–1023 the three columns are narrow: the figure steps down to 36 px so a
 * long word ("1 codebase", "Role-based") stays inside its column.
 */
const STAT =
  "flex flex-col-reverse justify-end gap-3 px-6 py-7 md:px-8 md:py-9 max-md:col-span-2 max-md:grid max-md:grid-cols-subgrid max-md:items-baseline max-md:gap-x-4 max-md:py-3.5 max-sm:py-3";

/**
 * A short last word ("deal.") never sits alone: it's bound to the word
 * before it in a nowrap span (SplitText turns &nbsp; into a space, a span
 * survives the split). Long last words already fill most of a line.
 */
function Hook({ text }: { text: string }) {
  const m = /^(.*\s)(\S+\s\S{1,6})$/s.exec(text);
  if (!m || m[2].length > 14) return <>{text}</>;
  return (
    <>
      {m[1]}
      <span className="whitespace-nowrap">{m[2]}</span>
    </>
  );
}

export function ServiceOverview({ service, look }: { service: Service; look: Look }) {
  const { hook, paragraphs } = splitIntro(service.intro);
  const statement = hook || service.short;
  const outcomes = service.outcomes.slice(0, 3);
  const panel = look.tone === "cream" ? TONES.sun : TONES.cream;
  const [lead, ...more] = paragraphs;
  const body = (p: string, i: number) => (
    <p key={i} className={i === 0 ? "text-lead text-fg" : "max-w-[62ch] text-[1.0625rem] leading-[1.75] text-fg-2"}>
      {p}
    </p>
  );

  return (
    <section aria-label="Overview" className="container-x section-y">
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <SplitHeading as="h2" className="max-w-[20ch] text-pretty text-h2 text-fg">
            <Hook text={statement} />
          </SplitHeading>
        </div>
        {paragraphs.length > 0 && (
          <Reveal stagger={0.08} className="flex flex-col gap-6 max-lg:gap-4 lg:col-span-7 lg:pt-2">
            {body(lead, 0)}
            {more.length > 0 && (
              <Disclosure
                variant="more"
                summary="Read more"
                summaryOpen="Show less"
                openFrom="lg"
                summaryClassName="supports-[selector(::details-content)]:lg:hidden"
                contentClassName="flex flex-col gap-6 pt-2 lg:pt-0"
              >
                {more.map((p, i) => body(p, i + 1))}
              </Disclosure>
            )}
          </Reveal>
        )}
      </div>

      {outcomes.length > 0 && (
        <Reveal className="mt-8 sm:mt-12 md:mt-16">
          <div className="rounded-[10px]" style={{ background: panel.c, color: panel.ink }}>
            <div
              data-lint-template=""
              className="flex flex-col gap-1 border-b border-[color-mix(in_srgb,currentColor_16%,transparent)] px-6 py-4 sm:py-5 md:flex-row md:items-baseline md:justify-between md:gap-8 md:px-8"
            >
              <h3 className="text-[1.0625rem] font-semibold tracking-[-0.01em]">What we hold ourselves to</h3>
              <p className="text-[0.8125rem] leading-snug opacity-70">
                Service targets and planning benchmarks, not claims about any client&rsquo;s results.
              </p>
            </div>
            <dl className="grid max-md:grid-cols-[max-content_minmax(0,1fr)] max-md:gap-x-4 max-md:py-1 md:grid-cols-3">
              {outcomes.map((stat, i) => (
                <div
                  key={stat.label}
                  className={
                    i > 0
                      ? `${STAT} border-t border-[color-mix(in_srgb,currentColor_16%,transparent)] md:border-t-0 md:border-l`
                      : STAT
                  }
                >
                  <dt className="max-w-[24ch] text-[1rem] leading-snug opacity-75 max-md:min-w-0 max-md:text-[0.9375rem]">
                    {stat.label}
                  </dt>
                  <dd className="text-[clamp(2.5rem,1.9rem+2.2vw,4rem)] font-semibold leading-none tracking-[-0.045em] md:max-lg:text-[2.25rem] max-md:order-first max-md:whitespace-nowrap max-md:text-[1.625rem] max-md:leading-[1.1]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      )}

      {service.tools.length > 0 && (
        <div className="mt-8 grid gap-3 sm:mt-10 md:grid-cols-12 md:gap-8">
          <h3 className="text-[0.9375rem] text-fg-3 md:col-span-3">Tools we run it on</h3>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[1rem] text-fg-2 max-sm:gap-x-0 max-sm:gap-y-0 max-sm:leading-relaxed md:col-span-9">
            {service.tools.map((t) => (
              <li key={t} className="max-sm:after:mx-2 max-sm:after:text-fg-4 max-sm:after:content-['·'] max-sm:last:after:content-none">
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
