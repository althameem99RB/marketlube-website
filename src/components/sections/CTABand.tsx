"use client";

/**
 * Closing CTA — one per page, directly above the footer. A flat cream
 * block with ink type: the headline, the lead, one solid ink button plus
 * WhatsApp and email as plain lines, and the promise — every rupee you
 * spend with us has to earn its keep. Beside it (below on phones) a small
 * wall of real work: a Bosq 3D film, the Tea Today cup and an indigo "hi"
 * tile, like the home hero's word tiles.
 *
 * Motion is one short entrance (opacity/transform, 0.6s) armed by an
 * IntersectionObserver; the reel plays only while on screen. No-JS and
 * reduced-motion users get the finished block. Same props as before.
 *
 * Phones (< 640): the wall is one row of three square tiles (≈ 3:1), the
 * reel shows its poster until it's ≥ 50% on screen and stays on the poster
 * under Save-Data (InViewVideo). WhatsApp and email are 44 px rows; while
 * the band is ≥ 20% on screen the floating WhatsApp button steps aside
 * ([data-cta-band], layout/WhatsAppPill).
 */
import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { Button } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { InViewVideo } from "@/components/ui/InViewVideo";
import { media, cldSrc } from "@/content/media";
import { site } from "@/content/site";

const CSS = `
.cta-in{transition:opacity .6s var(--ease-out-quint),transform .6s var(--ease-out-quint);transition-delay:calc(var(--i,0)*70ms)}
[data-cta][data-armed]:not([data-on]) .cta-in{opacity:0;transform:translate3d(0,18px,0)}
.cta-zoom{transition:transform .25s var(--ease-out-quint)}
.cta-tile:hover .cta-zoom{transform:scale(1.03)}
`;

export function CTABand({
  title = "Let's make it impossible to ignore.",
  lead = "Tell us where you want to be in 12 months. We'll show you the plan, the numbers and the team within 48 hours.",
  eyebrow = "Start a project",
}: {
  title?: string;
  lead?: string;
  eyebrow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let first = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (first) {
          first = false;
          // Arm (hide) only while the band is still below the fold. If it is
          // already on screen or scrolled past when this hydrates (slow
          // phones, fast scrollers), it stays put — never blanked.
          if (!e.isIntersecting && e.boundingClientRect.top > 0) el.setAttribute("data-armed", "");
          else io.disconnect();
          return;
        }
        if (!e.isIntersecting) return;
        el.setAttribute("data-on", "");
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const i = (n: number) => ({ "--i": n }) as CSSProperties;

  return (
    <section className="container-wide section-y">
      <style>{CSS}</style>
      <div
        ref={ref}
        data-cta
        data-cta-band
        className="grid overflow-hidden rounded-panel bg-[#f1ece2] text-[#0b0d12] lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
      >
        {/* Copy */}
        <div className="flex flex-col px-6 pb-8 pt-9 sm:px-10 sm:pb-10 sm:pt-12 lg:px-14 lg:pb-12 lg:pt-16 xl:px-16">
          <p className="cta-in flex items-center gap-2.5 text-[0.8125rem] font-medium text-[#0b0d12]/65" style={i(0)}>
            <span aria-hidden className="size-2 bg-[#280cf2]" />
            {eyebrow}
          </p>
          <h2
            className="cta-in mt-5 max-w-[14ch] text-balance text-[clamp(2.25rem,1.4rem+3.4vw,4.5rem)] font-semibold leading-[1] tracking-[-0.045em]"
            style={i(1)}
          >
            {title}
          </h2>
          <p className="cta-in mt-6 max-w-[46ch] text-pretty text-lead text-[#0b0d12]/72" style={i(2)}>
            {lead}
          </p>
          <div className="cta-in mt-9 flex flex-wrap items-center gap-x-7 gap-y-3" style={i(3)}>
            <Button href="/contact" variant="ink" size="lg" arrow>
              Start a project
            </Button>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group/wa inline-flex min-h-11 items-center gap-2.5 text-[0.9375rem] font-medium"
            >
              <span className="grid size-7 place-items-center rounded-[6px] bg-[#3cd282]">
                <SocialIcon name="whatsapp" className="size-3.5" />
              </span>
              <span className="underline decoration-[#0b0d12]/0 underline-offset-4 transition-colors group-hover/wa:decoration-[#0b0d12]/40">
                WhatsApp
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-11 items-center text-[0.9375rem] font-medium underline decoration-[#0b0d12]/25 underline-offset-4 transition-colors hover:decoration-[#0b0d12]"
            >
              {site.email}
            </a>
          </div>
          <div aria-hidden className="min-h-10 flex-1" />
          <p className="cta-in border-t border-[#0b0d12]/12 pt-5 text-[0.9375rem] font-medium leading-snug" style={i(4)}>
            Every rupee you spend with us has to earn its keep.
          </p>
        </div>

        {/* A small wall of real work */}
        <div
          aria-hidden
          className="cta-in grid grid-cols-3 gap-2 p-2 pt-0 sm:gap-2.5 sm:p-2.5 sm:pt-0 lg:grid-cols-2 lg:grid-rows-2 lg:pt-2.5"
          style={i(2)}
        >
          <div className="cta-tile relative aspect-square overflow-hidden rounded-media sm:aspect-[3/4] bg-[#e4ddd0] lg:row-span-2 lg:aspect-auto">
            <div className="cta-zoom absolute inset-0">
              <InViewVideo id="bosqFilmLime" className="absolute inset-0 size-full object-cover" width={360} />
            </div>
            <span className="absolute bottom-2.5 left-2.5 rounded-[4px] bg-[#0b0d12]/70 px-2 py-1 text-[0.6875rem] font-medium leading-none text-white">
              Bosq · 3D film
            </span>
          </div>
          <div className="cta-tile relative aspect-square overflow-hidden rounded-media sm:aspect-[3/4] bg-[#ff6b2c] lg:aspect-auto">
            <div className="cta-zoom absolute inset-0">
              <Image
                src={cldSrc(media.teaCup)}
                alt=""
                fill
                sizes="(min-width: 1024px) 22vw, 33vw"
                className="object-cover"
              />
            </div>
            <span className="absolute bottom-2.5 left-2.5 rounded-[4px] bg-[#0b0d12]/70 px-2 py-1 text-[0.6875rem] font-medium leading-none text-white">
              Tea Today
            </span>
          </div>
          <div className="cta-tile @container relative aspect-square overflow-hidden rounded-media sm:aspect-[3/4] bg-[#280cf2] text-white lg:aspect-auto">
            <span className="cta-zoom absolute bottom-[0.02em] left-[7cqw] block origin-bottom-left text-[70cqw] font-semibold leading-none tracking-[-0.06em]">
              hi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

