/**
 * Brief + idea, editorial two-column. Left: the brief in plain prose. Right:
 * the brand's own line set big in a flat block of its second colour, then
 * the idea. A "story" page (Welt's key visual) runs wide underneath.
 * Phones: first paragraph of each shows; the rest folds behind "Read more"
 * (native <details>, open from md up, still in the HTML).
 */
import type { CSSProperties } from "react";
import type { BrandPage, BrandStudy } from "@/content/brand-studies";
import { cn } from "@/lib/cn";
import { BookPage } from "./BookPage";
import { Marker, Prose } from "./bits";
import { Reveal } from "./Reveal";
import s from "./brand.module.css";

export function BrandStory({ b, at }: { b: BrandStudy; at: (p: BrandPage) => number }) {
  const story = b.pages.filter((p) => p.role === "story" && !p.hide);

  return (
    <section aria-labelledby="brief-title" className="container-wide section-y">
      <Reveal className="grid gap-12 lg:grid-cols-12 lg:gap-12">
        <div className={cn(s.rise, "lg:col-span-5")}>
          <Marker color={b.accent2}>{b.proposal ? "The brief, as read from the proposal" : "The brief"}</Marker>
          <h2 id="brief-title" className="mt-4 max-w-[16ch] text-balance text-h2 text-fg">
            What {b.word} needed
          </h2>
          <Prose paras={b.brief} className="mt-6" />
        </div>

        <div className={cn(s.rise, "lg:col-span-7")} style={{ "--i": 1 } as CSSProperties}>
          <div
            className="@container flex min-h-[13rem] flex-col justify-between gap-10 rounded-[10px] p-5 sm:p-7 md:min-h-[18rem] md:p-9"
            style={{ background: b.accent2, color: b.ink2 }}
          >
            <h2 className="text-[0.875rem] font-medium opacity-90">The idea</h2>
            <p className="max-w-[18ch] text-balance font-semibold leading-[0.98] tracking-[-0.04em] [font-size:clamp(2rem,1.2rem+5cqw,4.25rem)]">
              {b.line}
            </p>
          </div>
          <Prose paras={b.idea} className="mt-7" />
        </div>
      </Reveal>

      {story.length ? (
        <Reveal className="mt-12 md:mt-16">
          {story.map((p) => (
            <BookPage
              key={p.src}
              page={p}
              index={at(p)}
              enter="unveil"
              sizes="(min-width: 1600px) 1520px, 94vw"
            />
          ))}
        </Reveal>
      ) : null}
    </section>
  );
}
