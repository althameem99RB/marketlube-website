/**
 * The logo: the text sits in a sticky left column (desktop) while the pages
 * run on the right. The first logo page is set large and "drawn" in: a
 * hairline in the brand's second colour sweeps across, then the page wipes
 * in left to right (clip-path, once). Construction and variant pages follow
 * as mixed-ratio rows.
 */
import type { CSSProperties } from "react";
import type { BrandPage, BrandStudy } from "@/content/brand-studies";
import { cn } from "@/lib/cn";
import { BookPage } from "./BookPage";
import { Marker, Prose, Rows } from "./bits";
import { Reveal } from "./Reveal";
import s from "./brand.module.css";

export function BrandLogo({ b, at }: { b: BrandStudy; at: (p: BrandPage) => number }) {
  const pages = b.pages.filter((p) => (p.role === "logo" || p.role === "construction") && !p.hide);
  const [main, ...rest] = pages;

  return (
    <section aria-labelledby="logo-title" className="container-wide section-y border-t border-line">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-4">
          <div className={cn(s.rise, "lg:sticky lg:top-[calc(var(--nav-h)+2rem)]")}>
            <Marker color={b.accent2}>Logo</Marker>
            <h2 id="logo-title" className="mt-4 max-w-[14ch] text-balance text-h2 text-fg">
              {b.proposal ? "The proposed mark" : "The mark"}
            </h2>
            <Prose paras={b.logo} className="mt-6" />
          </div>
        </Reveal>

        <div className="min-w-0 lg:col-span-8">
          {main ? (
            <Reveal>
              <span aria-hidden className={cn(s.rule, "mb-3 block h-[2px] w-full")} style={{ background: b.accent2 }} />
              <BookPage
                page={main}
                index={at(main)}
                enter="wipe"
                sizes="(min-width: 1600px) 1040px, (min-width: 1024px) 64vw, 100vw"
              />
            </Reveal>
          ) : null}
          {rest.length ? (
            <Rows
              className="mt-8 md:mt-10"
              pattern={rest.length <= 3 ? [3] : [2]}
              items={rest.map((p, n) => ({
                key: p.src,
                ar: p.width / p.height,
                node: (
                  <BookPage
                    page={p}
                    index={at(p)}
                    style={{ "--i": n } as CSSProperties}
                    captionClassName="max-md:hidden"
                    sizes={`(min-width: 1024px) ${rest.length > 2 ? 22 : 32}vw, ${rest.length > 1 ? 50 : 100}vw`}
                  />
                ),
              }))}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
