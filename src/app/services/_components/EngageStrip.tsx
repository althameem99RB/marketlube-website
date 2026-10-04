/**
 * /services — "Three ways to work with us": the engagement models as three
 * flat colour blocks (cream · lime · cyan) with ink type — name, cadence,
 * what it is, and the services it usually suits as plain links. No icons,
 * glass or numbering; one colour per block.
 * Phones: a SwipeRail (one block + a peek of the next, progress bar); from
 * md up the same three-column grid as before.
 */
import Link from "@/components/ui/IntentLink";
import { Reveal } from "@/components/motion/Reveal";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { services } from "@/content/services";
import { ENGAGE, numberWord } from "./service-meta";
import { INK } from "./looks";

const FILLS = ["#f1ece2", "#c6f432", "#4cc9ff"];

export function EngageStrip() {
  return (
    <section aria-labelledby="engage-title" className="container-x section-y">
      <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-16">
        <h2 id="engage-title" className="max-w-[14ch] text-display-l text-fg lg:col-span-7">
          {numberWord(ENGAGE.length)} ways to work with us.
        </h2>
        <p className="max-w-[46ch] text-lead text-fg-2 lg:col-span-5 lg:pb-2">
          Flat fees and written scopes, agreed before anything starts. Every rupee you spend with us has to earn its
          keep.
        </p>
      </div>

      <Reveal className="mt-8 md:mt-14">
        <SwipeRail label="Ways to work with us" grid={{ from: "md", cols: 3 }} listClassName="md:gap-4" itemClassName="flex">
        {ENGAGE.map((e, i) => {
          const best = e.bestFor
            .map((slug) => services.find((s) => s.slug === slug))
            .filter((s): s is (typeof services)[number] => Boolean(s));
          return (
            <div
              key={e.name}
              className="flex w-full flex-col rounded-[10px] p-5 sm:p-6 md:p-7 lg:p-8"
              style={{ background: FILLS[i % FILLS.length], color: INK }}
            >
              <p className="text-[0.875rem] font-medium opacity-70">{e.cadence}</p>
              <h3 className="mt-2 text-[clamp(2.25rem,1.6rem+2.2vw,3.5rem)] font-semibold leading-none tracking-[-0.04em]">
                {e.name}
              </h3>
              <p className="mt-5 text-[1rem] leading-relaxed opacity-85">{e.body}</p>
              {best.length > 0 && (
                <div className="mt-auto pt-6 sm:pt-8">
                  <p className="text-[0.8125rem] font-medium opacity-70">Usually for</p>
                  <ul className="mt-1">
                    {best.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="group/el inline-flex min-h-11 items-center gap-1.5 text-[1rem] font-medium underline decoration-[color-mix(in_srgb,currentColor_35%,transparent)] decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-hover ease-hover hover:decoration-current"
                        >
                          {s.name}
                          <span
                            aria-hidden
                            className="inline-block transition-transform duration-hover-move ease-hover group-hover/el:translate-x-1"
                          >
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
        </SwipeRail>
      </Reveal>
    </section>
  );
}
