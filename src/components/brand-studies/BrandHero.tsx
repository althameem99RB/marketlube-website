/**
 * Brand study hero, set in the brand's own colours: crumbs, the name huge
 * (one server-rendered H1 with the keyword line), the cover page uncovering
 * with a CSS clip-path reveal on load (never JS-gated: LCP-safe), then the
 * one-liner and a quiet fact list.
 *
 * Phones (< 768): proof before prose. The same DOM reorders (flex order,
 * wrappers go display: contents): H1 → cover → one-liner → facts.
 */
import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { brandStudyPath, coverOf, type BrandPage, type BrandStudy } from "@/content/brand-studies";
import { cn } from "@/lib/cn";
import s from "./brand.module.css";

/** Fit the name to the width: fewer letters → bigger type, capped at 12rem, and at 26% of the
 *  screen's height, so a phone in landscape (852 x 393) gets about 102 px, not 146 px that fill
 *  the first screen (r2-D-3; laptops and portrait phones are unchanged: 26vh is over 12rem there) */
export const wordSize = (word: string, max = 30) =>
  `min(${Math.min(max, 88 / (0.64 * Math.max(word.length, 2))).toFixed(2)}vw, 12rem, 26vh)`;

export function BrandHero({ b, at }: { b: BrandStudy; at: (p: BrandPage) => number }) {
  const cover = coverOf(b);
  const facts = [
    { label: "Kind", value: b.kind },
    { label: "Sector", value: b.industry.label },
    ...(b.location ? [{ label: "Location", value: b.location }] : []),
  ];

  return (
    <section
      className="relative overflow-hidden pb-12 pt-[calc(var(--nav-h)+1.75rem)] md:pb-20 md:pt-[calc(var(--nav-h)+2.75rem)]"
      style={{ background: b.accent, color: b.ink }}
    >
      <div className="container-wide max-md:flex max-md:flex-col">
        <Breadcrumbs
          className="text-current opacity-80 [&_[aria-current]]:text-current"
          items={[
            { name: "Case studies", path: "/case-studies" },
            { name: "Branding", path: "/case-studies/branding" },
            { name: b.name, path: brandStudyPath(b.slug) },
          ]}
        />

        <p className="mt-8 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.875rem] font-medium max-md:order-1 md:mt-10">
          <span aria-hidden className="size-2.5 shrink-0" style={{ background: b.accent2 }} />
          <span>{b.kind}</span>
          <span aria-hidden className="opacity-60">·</span>
          <span className="opacity-80">{b.industry.label}</span>
          {b.location ? (
            <>
              <span aria-hidden className="opacity-60">·</span>
              <span className="opacity-80">{b.location}</span>
            </>
          ) : null}
        </p>

        <h1 className="mt-4 max-md:order-2">
          <span
            className={cn(
              s.heroWord,
              "block font-semibold leading-[0.86] tracking-[-0.055em]",
              // tight leading lets g/j/p/q/y hang into the kicker: give descenders room
              /[gjpqy]/.test(b.word) && "pb-[0.16em]",
            )}
            style={{ fontSize: wordSize(b.word) }}
          >
            {b.word}
          </span>{" "}
          {/* a real space between the blocks (never shown): the H1 reads "Damascas Restaurant brand…", not "DamascasRestaurant" */}
          <span className="mt-4 block max-w-[26ch] text-balance text-h3 font-medium opacity-90 md:mt-5">
            {b.kicker}
          </span>
        </h1>

        <div className="mt-10 grid gap-8 max-md:contents md:mt-14 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col gap-8 max-md:contents lg:col-span-4 lg:justify-between">
            <div className="max-md:order-4 max-md:mt-6">
              <p className="max-w-[46ch] text-pretty text-[1.0625rem] leading-relaxed opacity-90 md:text-lead">
                {b.oneLiner}
              </p>
              {b.proposal ? (
                <p
                  className="mt-5 inline-block rounded-[4px] px-3 py-2 text-[0.875rem] font-medium leading-snug"
                  style={{ background: b.accent2, color: b.ink2 }}
                >
                  A brand proposal: a creative direction we presented, not a launched brand.
                </p>
              ) : null}
            </div>
            <dl className="border-t border-current/20 max-md:order-5 max-md:mt-6 max-md:grid max-md:grid-cols-2 max-md:gap-x-4">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="min-w-0 border-b border-current/20 py-3 md:grid md:grid-cols-[6.5rem_1fr] md:gap-4"
                >
                  <dt className="text-[0.8125rem] opacity-70">{f.label}</dt>
                  <dd className="text-[0.9375rem] leading-snug max-md:mt-1">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <figure className="max-md:order-3 max-md:mt-7 lg:col-span-8">
            <a
              href={cover.src}
              data-bs-lb={at(cover)}
              className={cn(s.heroClip, s.hover, "relative block overflow-hidden rounded-[10px] bg-black/20")}
              style={{ aspectRatio: `${cover.width}/${cover.height}` }}
            >
              <span className={cn(s.heroImg, "absolute inset-0 block")}>
                <span className={cn(s.zoom, "absolute inset-0 block")}>
                  <Image
                    src={cover.src}
                    alt={cover.caption}
                    fill
                    preload
                    sizes="(min-width: 1600px) 1040px, (min-width: 1024px) 64vw, 100vw"
                    className="object-cover"
                  />
                </span>
              </span>
            </a>
            <figcaption className="mt-3 text-pretty text-[0.8125rem] leading-snug opacity-75">{cover.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
