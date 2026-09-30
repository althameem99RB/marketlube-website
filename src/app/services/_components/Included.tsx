/**
 * "What's included" — the deliverables as an editorial list (hairline rows:
 * title left, full description right; nothing clamped) beside a sticky
 * column of real work for this discipline: one big picture and two small
 * ones, captioned. On phones the pictures follow the list.
 * Phones (mobile plan §6): each part is a fold-out row with its title
 * visible (native <details>, open from md up where the row reads exactly
 * as before) and the pictures run as one strip of three.
 */
import type { Service } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";
import { Disclosure } from "@/components/ui/Disclosure";
import { cn } from "@/lib/cn";
import { numberWord } from "./service-meta";
import type { Look } from "./looks";
import { Caption, PicFill } from "./pic";

/**
 * One big picture over two small ones. `strip`: below sm the three sit in
 * one row of equal tiles (captions from sm up) — the copy under the list.
 */
function Gallery({ look, className, strip = false }: { look: Look; className?: string; strip?: boolean }) {
  const [big, ...small] = look.gallery;
  return (
    <div className={cn("grid-cols-2 gap-x-3 gap-y-5", strip && "max-sm:grid-cols-3 max-sm:gap-x-2", className)}>
      <div className={cn("col-span-2", strip && "max-sm:col-span-1")}>
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden rounded-[10px] bg-surface-1",
            strip && "max-sm:aspect-[5/6] max-sm:rounded-[8px]",
          )}
        >
          <PicFill
            pic={big}
            look={look}
            sizes={strip ? "(min-width: 640px) 100vw, 32vw" : "(min-width: 1360px) 520px, (min-width: 1024px) 38vw, 100vw"}
          />
        </div>
        <Caption pic={big} className={cn("mt-2.5", strip && "max-sm:hidden")} />
      </div>
      {small.map((pic, i) => (
        <div key={i} className="min-w-0">
          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-[10px] bg-surface-1",
              strip && "max-sm:aspect-[5/6] max-sm:rounded-[8px]",
            )}
          >
            <PicFill
              pic={pic}
              look={look}
              sizes={strip ? "(min-width: 640px) 50vw, 32vw" : "(min-width: 1360px) 255px, (min-width: 1024px) 19vw, 50vw"}
            />
          </div>
          <Caption pic={pic} className={cn("mt-2.5", strip && "max-sm:hidden")} />
        </div>
      ))}
    </div>
  );
}

export function Included({ service, look }: { service: Service; look: Look }) {
  const items = service.deliverables;
  if (!items.length) return null;

  return (
    <section aria-labelledby="included-title" className="container-x section-y">
      <div className="grid gap-8 md:gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="min-w-0 lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)]">
            <h2 id="included-title" className="text-display-l text-fg">
              What&rsquo;s included
            </h2>
            <p className="mt-4 max-w-[40ch] text-lead text-fg-2">
              {numberWord(items.length)} parts, scoped to what you need and quoted before anything starts.
            </p>
            <Gallery look={look} className="mt-10 hidden lg:grid" />
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <Reveal as="ul" stagger={0.06} className="border-b border-line">
            {items.map((d) => (
              <li key={d.title} className="border-t border-line">
                <Disclosure
                  summary={d.title}
                  headingAs="h3"
                  openFrom="md"
                  name="included"
                  className="border-b-0 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-8 md:py-6"
                  summaryClassName="text-h4 font-semibold md:min-h-0 md:items-start md:py-0"
                  contentClassName="pb-5 md:pb-0"
                >
                  <p className="text-[1rem] leading-relaxed text-fg-2">{d.body}</p>
                </Disclosure>
              </li>
            ))}
          </Reveal>
          <Gallery look={look} strip className="mt-8 grid md:mt-10 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
