/**
 * A brand study as a big editorial tile (hub): the brand's own colour as a
 * flat block with its kind and its name set huge, the cover page beside it,
 * then industry · location, the name and a one-line teaser. The whole tile
 * is one link. Hover (fine pointers) / focus: the block shifts to the brand's
 * second colour (150 ms), the cover zooms 1.03 (220 ms), the arrow nudges.
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { brandStudyPath, thumbOf, type BrandStudy } from "@/content/brand-studies";
import { cn } from "@/lib/cn";
import s from "./brand.module.css";

export function BrandTile({
  b,
  n = 0,
  wide = false,
  headingAs: H = "h2",
}: {
  b: BrandStudy;
  n?: number;
  /** the wider tile in its row (desktop): more room for the cover */
  wide?: boolean;
  headingAs?: "h2" | "h3";
}) {
  const thumb = thumbOf(b);
  // the kind already sits in the colour block
  const meta = [b.industry.label, b.location].filter(Boolean) as string[];

  return (
    <Link
      href={brandStudyPath(b.slug)}
      className={cn(s.rise, s.hover, "group block")}
      style={{ "--i": n, "--c": b.accent, "--k": b.ink, "--c2": b.accent2, "--k2": b.ink2 } as CSSProperties}
    >
      <span
        className={cn(
          "grid h-[clamp(9.5rem,38vw,15rem)] gap-2 md:h-[clamp(15rem,23vw,24rem)]",
          wide ? "grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : "grid-cols-[minmax(0,1fr)_minmax(0,1fr)]",
        )}
      >
        <span
          className={cn(s.shift, "@container flex min-w-0 flex-col justify-between overflow-hidden rounded-[10px] p-3.5 sm:p-5")}
        >
          <span className="text-[0.75rem] font-medium leading-snug opacity-75 sm:text-[0.8125rem]">{b.kind}</span>
          <span
            aria-hidden
            className="block whitespace-nowrap font-semibold leading-[0.88] tracking-[-0.055em]"
            style={{ fontSize: `${Math.min(46, 150 / Math.max(b.word.length, 2))}cqw` }}
          >
            {b.word}
          </span>
        </span>
        <span className="relative overflow-hidden rounded-[10px] bg-bg-2">
          <Image
            src={thumb.src}
            alt={`${b.name} brand book cover`}
            fill
            sizes={wide ? "(min-width: 1600px) 470px, (min-width: 768px) 30vw, 55vw" : "(min-width: 1600px) 390px, (min-width: 768px) 25vw, 50vw"}
            className={cn(s.zoom, "object-cover")}
            style={{ objectPosition: thumb.position }}
          />
        </span>
      </span>
      <span className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.8125rem] text-fg-3">
        <span aria-hidden className="size-2 shrink-0" style={{ background: b.accent2 }} />
        {meta.map((m, k) => (
          <span key={m} className="flex items-center gap-x-2">
            {k > 0 ? <span aria-hidden>·</span> : null}
            <span className={k === 0 ? "text-fg-2" : undefined}>{m}</span>
          </span>
        ))}
      </span>
      <H className="mt-2 flex items-center gap-2 text-h3 text-fg">
        <span className={s.name}>{b.name}</span>
        <ArrowRight aria-hidden className={cn(s.nudge, "size-5 shrink-0")} />
      </H>
      <span className="mt-1.5 block max-w-[52ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">{b.teaser}</span>
    </Link>
  );
}
