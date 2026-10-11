/**
 * Credits + what's next: the services behind the study (→ /services/<slug>),
 * the sector (→ /industries/<slug>) and market page where the book states a
 * place, a related case study (Clarix's website + SEO), then the next brand
 * study as an image-led teaser and a link back to all of them. A market page
 * held out of Google is never linked: its place shows as plain text
 * (SpiderWorks plan 24b-2, D53k; Tagus Global's Saudi Arabia while the Riyadh
 * page is held), and the link returns by itself the day the page passes.
 * Phones: every link is a ≥ 44 px row.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { brandStudyPath, thumbOf, type BrandStudy } from "@/content/brand-studies";
import { getService } from "@/content/services";
import { cn } from "@/lib/cn";
import { isHeldPost } from "@/lib/blog";
import { locationPathLinkable } from "@/lib/held-links";
import { industryIndexable } from "@/lib/gates";
import { Reveal } from "./Reveal";
import s from "./brand.module.css";

const LINK =
  "underline decoration-white/25 underline-offset-[0.25em] transition-colors duration-150 hover:text-fg hover:decoration-white";
const ROW = "inline-flex min-h-11 items-center";

export function BrandCredits({ b, next }: { b: BrandStudy; next: BrandStudy }) {
  const services = b.services
    .map((slug) => ({ slug, name: getService(slug)?.name }))
    .filter((x): x is { slug: BrandStudy["services"][number]; name: string } => !!x.name);
  const thumb = thumbOf(next);
  // no place in the book → no Location cell (Sector takes the row)
  const hasPlace = !!(b.proposal || b.market || b.location);

  return (
    <section aria-labelledby="credits-title" className={cn(s.sectionRule, "container-wide section-y")}>
      <h2 id="credits-title" className="sr-only">
        Credits
      </h2>
      <Reveal className="grid gap-10 md:gap-12 lg:grid-cols-12">
        <dl className={cn(s.rise, "grid grid-cols-2 content-start gap-x-4 sm:gap-x-8 lg:col-span-7")}>
          <div className="col-span-2 border-b border-line py-3 md:py-4">
            <dt className="text-[0.8125rem] text-fg-3">Services on this {b.proposal ? "proposal" : "brand"}</dt>
            <dd className="mt-1 flex flex-wrap gap-x-6 text-[1.0625rem] text-fg-2">
              {services.map((sv) => (
                <Link key={sv.slug} href={`/services/${sv.slug}`} className={cn(LINK, ROW)}>
                  {sv.name}
                </Link>
              ))}
            </dd>
          </div>
          <div className={cn("min-w-0 border-b border-line py-3 md:py-4", !hasPlace && "col-span-2")}>
            <dt className="text-[0.8125rem] text-fg-3">Sector</dt>
            <dd className="mt-1 text-[1.0625rem] text-fg-2">
              {/* the industry page only while it passes its gate (24b-2's rule; push 26 holds logistics this way) */}
              {b.industry.slug && industryIndexable(b.industry.slug) ? (
                <Link href={`/industries/${b.industry.slug}`} className={cn(LINK, ROW)}>
                  {b.industry.label}
                </Link>
              ) : (
                <span className={ROW}>{b.industry.label}</span>
              )}
            </dd>
          </div>
          {hasPlace ? (
            <div className="min-w-0 border-b border-line py-3 md:py-4">
              <dt className="text-[0.8125rem] text-fg-3">{b.proposal ? "Status" : "Location"}</dt>
              <dd className="mt-1 text-[1.0625rem] text-fg-2">
                {b.proposal ? (
                  <span className={ROW}>Proposal</span>
                ) : b.market && locationPathLinkable(b.market.href) ? (
                  <Link href={b.market.href} className={cn(LINK, ROW)}>
                    {b.location ?? b.market.label}
                  </Link>
                ) : (
                  <span className={ROW}>{b.location ?? b.market?.label}</span>
                )}
              </dd>
            </div>
          ) : null}
          {/* a related link to a blog post that is not public yet stays out until its day (isHeldPost) */}
          {b.related && !isHeldPost(b.related.href) ? (
            <div className="col-span-2 border-b border-line py-3 md:py-4">
              <dt className="text-[0.8125rem] text-fg-3">{b.related.text}</dt>
              <dd className="mt-1 text-[1.0625rem] text-fg-2">
                <Link href={b.related.href} className={cn(LINK, ROW, "gap-1.5")}>
                  {b.related.label}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </dd>
            </div>
          ) : null}
          <div className="col-span-2 py-3 md:py-4">
            <Link href="/case-studies/branding" className={cn(LINK, ROW, "gap-1.5 text-[1.0625rem] text-fg-2")}>
              All brand identity case studies
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </dl>

        <Link
          href={brandStudyPath(next.slug)}
          className={cn(s.rise, s.hover, "group grid grid-cols-[minmax(0,1fr)_46%] gap-2 self-start lg:col-span-5")}
          style={{ "--i": 1, "--c": next.accent, "--k": next.ink, "--c2": next.accent2, "--k2": next.ink2 } as CSSProperties}
        >
          <span
            className={cn(s.shift, "@container flex min-h-[12rem] flex-col justify-between rounded-[10px] p-5 sm:p-6")}
          >
            <span className="text-[0.8125rem] font-medium opacity-75">Next brand study</span>
            <span>
              {/* sized to the tile too (cqw), so a long word ("Damascas", after Welt) stays inside it at every width */}
              <span
                className="block font-semibold leading-[0.95] tracking-[-0.045em]"
                style={{
                  fontSize: `min(clamp(1.75rem, 1.2rem + 1.8vw, 2.75rem), ${Math.min(44, 150 / Math.max(next.word.length, 2))}cqw)`,
                }}
              >
                <span className={s.name}>{next.word}</span>
              </span>
              <span className="mt-2 flex items-center gap-1.5 text-[0.875rem] font-medium">
                {next.kind}
                <ArrowRight aria-hidden className={cn(s.nudge, "size-4")} />
              </span>
            </span>
          </span>
          <span className="relative overflow-hidden rounded-[10px] bg-bg-2">
            <Image
              src={thumb.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 18vw, 44vw"
              className={cn(s.zoom, "object-cover")}
              style={{ objectPosition: thumb.position }}
            />
          </span>
        </Link>
      </Reveal>
    </section>
  );
}
