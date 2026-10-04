/**
 * Industry hero media — a flat signal-colour block (the industry name set
 * big, the markets and the services the playbook runs on) beside one
 * picture: real Marketlube work where the vertical has it, a natural
 * placeholder photo where it doesn't. The caption under the picture says
 * which ("Our work: …" / "Illustrative photo"). Static and LCP-safe: no
 * scroll-scrubbed clip, only the shared CSS hero fade.
 * Phones (mobile plan §5.5): one ~190 px strip — the colour block beside
 * the picture, caption underneath; the block's services line folds away
 * there (the same links run under "What we do about it").
 */
import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import type { Industry } from "@/content/types";
import { industryLook, pictureCaption } from "@/app/industries/_components/industry-look";
import { serviceChip } from "@/app/industries/_components/industry-meta";

export function IndustryCover({ industry }: { industry: Industry }) {
  const look = industryLook(industry.slug);
  const services = industry.services.map((s) => serviceChip(s).name);
  const p = look.picture;

  return (
    <figure className="container-x">
      <div
        className="hero-fade grid gap-1.5 max-sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
        style={{ "--d": "0.45s" } as CSSProperties}
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] bg-[#141925] max-sm:col-start-2 max-sm:row-start-1 max-sm:aspect-auto max-sm:h-[11.75rem] md:col-start-2 md:row-start-1 md:aspect-[16/10]">
          <Image
            src={p.src}
            alt={p.alt}
            fill
            priority
            sizes="(min-width: 1360px) 860px, (min-width: 768px) 64vw, (min-width: 640px) 100vw, 46vw"
            className="object-cover"
            style={{ objectPosition: p.focus }}
          />
        </div>
        <figcaption className="mb-2 text-[0.75rem] text-fg-3 max-sm:col-span-2 max-sm:row-start-2 max-sm:mb-0 max-sm:mt-1 max-sm:text-right md:col-start-2 md:row-start-2 md:mb-0 md:mt-1 md:text-right">
          {pictureCaption(p)}
        </figcaption>
        <div
          className="@container flex min-h-[15rem] flex-col justify-between gap-10 rounded-[6px] p-5 max-sm:col-start-1 max-sm:row-start-1 max-sm:h-[11.75rem] max-sm:min-h-0 max-sm:gap-3 max-sm:p-4 md:col-start-1 md:row-start-1 md:min-h-0 md:p-7 lg:p-8"
          style={{ backgroundColor: look.bg, color: look.fg }}
        >
          <p className="text-[0.8125rem] font-medium opacity-75">Playbook · Kerala, India &amp; the GCC</p>
          <div>
            <p className="text-[clamp(1.75rem,12cqw,4rem)] font-semibold leading-[0.95] tracking-[-0.05em] max-sm:text-[13cqw] max-sm:tracking-[-0.04em]">
              {industry.name}
            </p>
            {services.length > 0 && (
              <p className="mt-4 max-w-[32ch] text-[0.875rem] leading-snug opacity-80 max-sm:hidden">
                {/* whole names only (a name wraps inside only when wider than the line), each dot on the line of the name before it */}
                {services.map((name, i) => (
                  <Fragment key={name}>
                    {i > 0 && " "}
                    <span className="inline-block">
                      {name}
                      {i < services.length - 1 && " ·"}
                    </span>
                  </Fragment>
                ))}
              </p>
            )}
          </div>
        </div>
      </div>
    </figure>
  );
}
