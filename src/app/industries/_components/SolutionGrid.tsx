/**
 * Industry solutions — an editorial grid (hairline, service, title, body),
 * no cards or icon boxes. Each item names the service that delivers it and
 * links to that service page; a plain line of service links closes it.
 */
import { Fragment } from "react";
import Link from "@/components/ui/IntentLink";
import type { Industry } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { LinkedText } from "@/components/ui/LinkedText";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { serviceChip } from "@/app/industries/_components/industry-meta";
import { SectionIntro, TextLink } from "@/app/industries/_components/SectionIntro";
import { cn } from "@/lib/cn";

export function SolutionGrid({
  industry,
  lead,
}: {
  industry: Industry;
  lead: string;
}) {
  const items = industry.solutions;
  const chips = industry.services.map(serviceChip);
  if (!items.length && !chips.length) return null;

  return (
    <section className="bg-bg-2">
      <div className="container-x section-y">
        <SectionIntro
          label="The fix"
          title={
            <>
              What we do <span className="text-fg-3">about it.</span>
            </>
          }
          lead={lead}
        />

        {items.length > 0 && (
          // phones: a SwipeRail (one fix + a peek); from sm the same grid as before
          <Reveal y={16}>
            <SwipeRail
              label="What we do about it"
              grid={{ from: "sm", cols: 2, lgCols: items.length % 3 === 0 || items.length > 4 ? 3 : undefined }}
              listClassName={cn(
                "sm:gap-x-10 sm:gap-y-10 md:gap-y-14",
                !(items.length % 3 === 0 || items.length > 4) && "xl:grid-cols-4",
              )}
              itemClassName="flex"
            >
              {items.map((s) => {
                const chip = serviceChip(s.service);
                return (
                  <div key={s.title} className="flex w-full flex-col border-t border-line pt-5 max-sm:pt-2">
                    <Link
                      href={`/services/${s.service}`}
                      // 44 px on phones and on every touch screen (tablets, Fold open, landscape phones)
                      className="w-fit text-[0.8125rem] font-medium text-fg-3 underline-offset-4 transition-colors hover:text-fg hover:underline max-sm:inline-flex max-sm:min-h-11 max-sm:items-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    >
                      {chip.name}
                    </Link>
                    <h3 className="mt-3 text-[1.25rem] font-semibold leading-snug tracking-[-0.015em] text-fg max-sm:mt-1 pointer-coarse:mt-1">{s.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-2">
                      <LinkedText text={s.body} link={s.link} />
                    </p>
                  </div>
                );
              })}
            </SwipeRail>
          </Reveal>
        )}

        {chips.length > 0 && (
          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:mt-14 md:flex-row md:items-center md:justify-between">
            <p className="text-[0.9375rem] text-fg-2">
              <span className="text-fg-3">Services in this playbook: </span>
              {/* each name is one box with its dot (a name wraps inside only when it is wider than the line): no split names, no line opening on "·" */}
              {chips.map((c, i) => (
                <Fragment key={c.slug}>
                  {i > 0 && " "}
                  <span className="inline-block">
                    <Link
                      href={`/services/${c.slug}`}
                      className="font-medium text-fg underline-offset-4 transition-colors hover:underline max-md:inline-flex max-md:min-h-11 max-md:items-center pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    >
                      {c.name}
                    </Link>
                    {i < chips.length - 1 && <span className="text-fg-4"> ·</span>}
                  </span>
                </Fragment>
              ))}
            </p>
            <TextLink href="/services" className="shrink-0">
              All services
            </TextLink>
          </div>
        )}
      </div>
    </section>
  );
}
