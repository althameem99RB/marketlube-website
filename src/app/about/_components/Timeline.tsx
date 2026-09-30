"use client";

/**
 * About — timeline. A plain hairline draws itself as the section scrolls
 * (scrubbed, no pin): horizontal on desktop, vertical on phones. Each
 * milestone's marker fills and its copy brightens as the line reaches it.
 * Flat lime marker + line, no glow, no gradient type. All copy is SSR
 * text; only transform/opacity animate. Reduced motion / no JS: drawn and
 * lit.
 * Phones (< 640): the years become a swipe rail (snap, a peek of the next
 * year, the shared rail progress bar) on one static hairline, all lit —
 * no scrub. 640–1023 keeps the vertical drawn line; ≥ 1024 as before.
 */
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export interface Milestone {
  year: string;
  title: string;
  body: string;
}

export function Timeline({ items }: { items: Milestone[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(
        { desktop: `(min-width: 1024px) and ${MOTION_OK}`, mobile: `(min-width: 640px) and (max-width: 1023.98px) and ${MOTION_OK}` },
        (ctx) => {
          const desktop = ctx.conditions?.desktop;
          const line = el.querySelector<HTMLElement>(desktop ? "[data-line-x]" : "[data-line-y]");
          const steps = gsap.utils.toArray<HTMLElement>("[data-step]", el);
          if (!line || !steps.length) return;
          const n = steps.length;
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: desktop ? "top 72%" : "top 80%",
              end: desktop ? "bottom 55%" : "bottom 60%",
              scrub: 0.6,
            },
          });
          tl.fromTo(line, desktop ? { scaleX: 0 } : { scaleY: 0 }, { ...(desktop ? { scaleX: 1 } : { scaleY: 1 }), duration: 1 }, 0);
          steps.forEach((step, i) => {
            const at = n === 1 ? 0.2 : (i / (n - 1)) * 0.9;
            const dot = step.querySelector("[data-dot]");
            const copy = step.querySelector("[data-copy]");
            if (dot) tl.fromTo(dot, { scale: 0 }, { scale: 1, duration: 0.06, ease: "power2.out" }, at);
            if (copy) tl.fromTo(copy, { opacity: 0.3, y: 8 }, { opacity: 1, y: 0, duration: 0.1, ease: "power2.out" }, at);
          });
        },
      );
    },
    { scope: ref },
  );

  if (!items.length) return null;

  return (
    <section className="container-x section-y">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <SplitHeading className="text-h2 text-fg">
          Short history. <span className="text-fg-3">Fast miles.</span>
        </SplitHeading>
        <p className="text-[0.875rem] text-fg-3">Calicut, {site.founded} → today</p>
      </div>

      <div className="relative mt-8 sm:mt-10 md:mt-14">
      <ol
        ref={ref}
        id="timeline-years"
        data-rail-track=""
        aria-label="Marketlube milestones by year"
        className={cn(
          "relative grid gap-10 sm:pl-8 lg:grid-flow-col lg:auto-cols-fr lg:gap-8 lg:pl-0 lg:pt-10",
          // phones: a native swipe rail that runs to the screen edge
          "max-sm:no-scrollbar max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:gap-0 max-sm:overflow-x-auto max-sm:overscroll-x-contain",
          "max-sm:-ml-[var(--pad-l)] max-sm:-mr-[var(--pad-r)] max-sm:scroll-pl-[var(--pad-l)] max-sm:pl-[var(--pad-l)] max-sm:pr-[var(--pad-r)]",
        )}
      >
        {/* rails: static track + drawn progress (vertical 640–1023, horizontal ≥ lg; phones draw it per item) */}
        <span aria-hidden className="absolute bottom-2 left-[5px] top-2 hidden w-px bg-line-2 sm:block lg:hidden" />
        <span aria-hidden data-line-y className="absolute bottom-2 left-[5px] top-2 hidden w-px origin-top bg-[#c6f432] sm:block lg:hidden" />
        <span aria-hidden className="absolute inset-x-0 top-[5px] hidden h-px bg-line-2 lg:block" />
        <span aria-hidden data-line-x className="absolute inset-x-0 top-[5px] hidden h-px origin-left bg-[#c6f432] lg:block" />

        {items.map((m) => (
          <li
            key={`${m.year}-${m.title}`}
            data-step
            className={cn(
              "relative min-w-0",
              // phones: 72% wide cards on one hairline (it runs on through the gap)
              "max-sm:w-[72%] max-sm:shrink-0 max-sm:snap-start max-sm:pr-5 max-sm:pt-8",
              "max-sm:before:absolute max-sm:before:left-0 max-sm:before:right-0 max-sm:before:top-[5px] max-sm:before:h-px max-sm:before:bg-line-2",
            )}
          >
            {/* marker: an outlined square that fills lime when reached */}
            <span aria-hidden className="absolute -left-8 top-1.5 z-[1] size-[11px] border border-line-3 bg-bg max-sm:left-0 max-sm:top-0 lg:-top-10 lg:left-0">
              <span data-dot className="absolute inset-[-1px] bg-[#c6f432]" />
            </span>
            <div data-copy>
              <p className="tnum text-[clamp(2rem,1.6rem+2.4vw,3.75rem)] font-semibold leading-none tracking-[-0.05em] text-fg">
                {m.year}
              </p>
              <h3 className="mt-3 text-h4 font-semibold text-fg sm:mt-4">{m.title}</h3>
              <p className="mt-2 max-w-[36ch] text-[0.9375rem] leading-relaxed text-fg-2">{m.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <SwipeRailControls
        count={items.length}
        listId="timeline-years"
        label="Milestones"
        progress
        counter={false}
        arrows={false}
        estimate={Math.min(1, 1.3 / items.length)}
        className="sm:hidden"
      />
      </div>
    </section>
  );
}
