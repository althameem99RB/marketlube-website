/**
 * BrandStudiesStrip — a compact band listing the brand identity studies
 * (accent block + name, the cover beneath) linking to each study and to the
 * hub. For /services/branding and /case-studies (mounted by their owners).
 *
 *   <BrandStudiesStrip />
 *   <BrandStudiesStrip title="Brand books we designed" exclude="damascas" />
 *
 * Desktop: one row (5–6 cards, ≈ 0.6 viewport). Tablet: 3 up. Phones: a
 * SwipeRail, two cards + a peek, with a progress bar. Hover (fine pointer) /
 * focus: the block shifts to the brand's second colour (150 ms), the cover
 * zooms 1.03 (220 ms). Server component; no client JS beyond SwipeRail's.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { brandStudies, brandStudyPath, thumbOf } from "@/content/brand-studies";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";
import s from "./brand.module.css";

export function BrandStudiesStrip({
  exclude,
  // "designed", not "built": the set includes the Welt International proposal (its tile says "Brand proposal")
  title = "Brand identities we've designed",
  className,
}: {
  /** slug of a study to leave out (e.g. the one on screen) */
  exclude?: string;
  title?: string;
  className?: string;
}) {
  const items = brandStudies.filter((b) => b.slug !== exclude);
  if (!items.length) return null;

  return (
    <section aria-labelledby="brand-strip-title" className={cn("container-wide section-y-tight", className)}>
      <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-line pt-8">
        <div className={s.rise}>
          <p className="flex items-center gap-2.5 text-[0.875rem] font-medium text-fg-3">
            <span aria-hidden className="size-2.5 shrink-0 bg-[#ff6b2c]" />
            Brand identity case studies
          </p>
          <h2 id="brand-strip-title" className="mt-3 max-w-[22ch] text-balance text-h2 text-fg">
            {title}
          </h2>
        </div>
        <Link
          href="/case-studies/branding"
          className={cn(
            s.rise,
            "group inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-medium text-fg underline decoration-white/25 underline-offset-[0.3em] transition-colors duration-150 hover:decoration-white",
          )}
          style={{ "--i": 1 } as CSSProperties}
        >
          See all {brandStudies.length} brand studies
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>

      <SwipeRail
        label="Brand identity case studies"
        item="half"
        grid={{ from: "md", cols: 3 }}
        className="mt-6 md:mt-8"
        listClassName={cn("md:gap-x-2.5 md:gap-y-8", items.length === 6 ? "lg:grid-cols-6" : "lg:grid-cols-5")}
      >
        {items.map((b) => {
          const thumb = thumbOf(b);
          return (
            <Link
              key={b.slug}
              href={brandStudyPath(b.slug)}
              className={cn(s.hover, "group block")}
              style={{ "--c": b.accent, "--k": b.ink, "--c2": b.accent2, "--k2": b.ink2 } as CSSProperties}
            >
              <span
                className={cn(s.shift, "@container flex aspect-[5/4] flex-col justify-between rounded-t-[10px] p-3 sm:p-3.5")}
              >
                <span className="text-[0.75rem] font-medium leading-snug opacity-75">{b.kind}</span>
                <span
                  aria-hidden
                  className="block whitespace-nowrap font-semibold leading-[0.88] tracking-[-0.055em]"
                  style={{ fontSize: `${Math.min(44, 150 / Math.max(b.word.length, 2))}cqw` }}
                >
                  {b.word}
                </span>
              </span>
              <span className="relative block aspect-[16/10] overflow-hidden rounded-b-[10px] bg-bg-2">
                <Image
                  src={thumb.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 31vw, 44vw"
                  className={cn(s.zoom, "object-cover")}
                  style={{ objectPosition: thumb.position }}
                />
              </span>
              <span className="mt-3 block text-[0.9375rem] font-medium leading-snug text-fg">
                <span className={s.name}>{b.name}</span>
              </span>
              <span className="mt-0.5 block text-[0.8125rem] leading-snug text-fg-3">{b.industry.label}</span>
            </Link>
          );
        })}
      </SwipeRail>
    </section>
  );
}
