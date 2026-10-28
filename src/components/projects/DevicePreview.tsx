"use client";

/**
 * The live preview of a concept build (27 Oct 2026): its demo at /projects/<slug>/live in a desktop frame
 * (rendered at 1440 px wide and scaled to the column) and a phone frame (390 x 844, scaled), both real,
 * scrollable same-origin iframes that load only as they near the viewport. The demo carries its own
 * "Concept build by Marketlube" bar, so the label shows inside both frames too.
 * Below md the page is a single column a thumb scrolls, so no frame may catch that scroll: the phone frame comes first
 * behind a "tap to try it" cover (a tap hands it the scroll), and the desktop frame is a still of the homepage that
 * opens the live site (a 1440 px page at a quarter scale is unreadable there, and its hidden frame never loads).
 */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const DESKTOP = { w: 1440, h: 900 };
const PHONE = { w: 390, h: 844 };

function useScale(base: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / base));
    ro.observe(el);
    return () => ro.disconnect();
  }, [base]);
  return { ref, scale };
}

export function DevicePreview({
  src,
  brand,
  cover,
  host = "marketlube.in",
}: {
  src: string;
  brand: string;
  /** the desktop homepage still, shown in place of the desktop frame below md */
  cover?: { src: string; width: number; height: number };
  host?: string;
}) {
  const desk = useScale(DESKTOP.w);
  const phone = useScale(PHONE.w);
  const [live, setLive] = useState(false);
  return (
    <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      <figure className="min-w-0 lg:col-span-8">
        <div className="overflow-hidden rounded-[10px] border border-line-2 bg-surface-1">
          <div className="flex h-9 min-w-0 items-center gap-2 border-b border-line px-3" aria-hidden>
            <span className="size-2.5 rounded-full bg-fg-4" />
            <span className="size-2.5 rounded-full bg-fg-4" />
            <span className="size-2.5 rounded-full bg-fg-4" />
            <span className="ml-3 min-w-0 truncate rounded-[6px] bg-bg-2 px-3 py-1 text-[0.75rem] text-fg-3">
              {host}
              {src}
            </span>
          </div>
          {cover && (
            <a href={src} target="_blank" rel="noopener" className="block md:hidden" aria-label={`Open the live ${brand} concept build in a new tab`}>
              <Image
                src={cover.src}
                width={cover.width}
                height={cover.height}
                sizes="92vw"
                alt={`The ${brand} homepage on a desktop screen (concept build by Marketlube; ${brand} is a fictional brand)`}
                className="h-auto w-full"
              />
            </a>
          )}
          <div ref={desk.ref} className={cn("relative w-full", cover && "max-md:hidden")} style={{ aspectRatio: `${DESKTOP.w} / ${DESKTOP.h}` }}>
            {desk.scale > 0 && (
              <iframe
                src={src}
                title={`Live preview of the ${brand} concept build on a desktop screen`}
                loading="lazy"
                className="absolute left-0 top-0 origin-top-left border-0 bg-white"
                style={{ width: DESKTOP.w, height: DESKTOP.h, transform: `scale(${desk.scale})` }}
              />
            )}
          </div>
        </div>
        <figcaption className="mt-3 text-[0.8125rem] text-fg-3">
          Desktop, 1440 px wide.{" "}
          <span className={cn(cover && "max-md:hidden")}>Scroll inside the frame to move through the live homepage.</span>
          {cover && <span className="md:hidden">Tap the picture to open the live site.</span>}
        </figcaption>
      </figure>

      <figure className="mx-auto w-full max-w-[260px] max-lg:order-first sm:max-w-[300px] lg:col-span-4 lg:mr-0 lg:max-w-[320px]">
        <div className="rounded-[34px] border border-line-3 bg-surface-1 p-2.5">
          <div
            ref={phone.ref}
            className="relative w-full overflow-hidden rounded-[26px] bg-white"
            style={{ aspectRatio: `${PHONE.w} / ${PHONE.h}` }}
          >
            {phone.scale > 0 && (
              <iframe
                src={src}
                title={`Live preview of the ${brand} concept build on a phone screen`}
                loading="lazy"
                className="absolute left-0 top-0 origin-top-left border-0 bg-white"
                style={{ width: PHONE.w, height: PHONE.h, transform: `scale(${phone.scale})` }}
              />
            )}
            {!live && (
              <button
                type="button"
                onClick={() => setLive(true)}
                className="absolute inset-0 flex items-end justify-center pb-5 md:hidden"
              >
                <span className="rounded-full bg-white px-4 py-2 text-[0.8125rem] font-semibold text-[#0b0d12]">Tap to try it</span>
              </button>
            )}
          </div>
        </div>
        {/* left-aligned at the frame's width, like the desktop caption (the figure is the frame's width) */}
        <figcaption className="mt-3 text-[0.8125rem] text-fg-3">Phone, 390 px wide. Live and scrollable.</figcaption>
      </figure>
    </div>
  );
}
