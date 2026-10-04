/**
 * ReelsBuddy's internal platform — four real (redacted) screens, each on a
 * flat colour tile with the capture bleeding off the bottom-right corner,
 * set in an asymmetric 7/5 · 5/7 grid. The module copy sits on the colour in
 * ink; the screen links to the full-size capture. No stats here: the counts
 * live in the proof block with their source and date.
 *
 * Phones (< 768): the four tiles become a swipe rail (peek of the next
 * tile + progress bar, SwipeRail's controls) and a tap on a screen opens it
 * full-screen to pan and zoom (ZoomShot). md up: the grid, unchanged.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { CaseStudy, CaseTool } from "@/content/case-studies";
import { cn } from "@/lib/cn";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { Marker, inkOn } from "./CaseChapters";
import { InView } from "./InView";
import { ZoomShot } from "./ZoomShot";
import s from "./case.module.css";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

/** Below md the grid is a native snap rail running edge to edge (SwipeRail's recipe) */
const RAIL =
  "no-scrollbar max-md:flex max-md:snap-x max-md:snap-mandatory max-md:overflow-x-auto max-md:overflow-y-hidden max-md:overscroll-x-contain max-md:-ml-[var(--pad-l)] max-md:-mr-[var(--pad-r)] max-md:pl-[var(--pad-l)] max-md:pr-[var(--pad-r)] max-md:scroll-pl-[var(--pad-l)] max-md:scroll-pr-[var(--pad-r)]";
const RAIL_ITEM = "max-md:w-[calc(100%-3.5rem)] max-md:shrink-0 max-md:snap-start";

export function CaseTools({ cs, tools }: { cs: CaseStudy; tools: NonNullable<CaseStudy["tools"]> }) {
  return (
    <section
      id="tools"
      aria-labelledby="tools-title"
      // phones: lays out and loads as it nears the screen on the first load (CvDefer)
      className="cv-defer container-wide section-y scroll-mt-[calc(var(--nav-h)+1rem)]"
      style={{ "--cv-h": "76rem" } as CSSProperties}
    >
      <InView className={cn(s.reveal, "grid gap-6 lg:grid-cols-12 lg:gap-12")}>
        <div className={cn(s.rise, "lg:col-span-7")}>
          <Marker color={cs.color}>{tools.eyebrow ?? "Internal tools"}</Marker>
          <h2 id="tools-title" className="mt-5 max-w-[15ch] text-balance text-display-l text-fg">
            {tools.title}
          </h2>
        </div>
        <div className={cn(s.rise, "lg:col-span-5 lg:self-end")} style={{ "--i": 1 } as CSSProperties}>
          <p className="max-w-[56ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2">{tools.intro}</p>
          <p className="mt-4 text-[0.8125rem] leading-snug text-fg-3">{tools.note}</p>
        </div>
      </InView>

      <div className="relative mt-10 md:mt-16">
        <InView
          id="tools-list"
          attrs={{ "data-rail-track": "", "aria-label": `${cs.name}: the internal tools` }}
          className={cn(s.reveal, RAIL, "relative grid gap-2.5 md:grid-cols-2 lg:grid-cols-12")}
        >
          {tools.items.map((t, n) => (
            <Tool key={t.module} t={t} n={n} className={cn(SPANS[n % SPANS.length], RAIL_ITEM)} />
          ))}
        </InView>
        <SwipeRailControls
          count={tools.items.length}
          listId="tools-list"
          label={tools.eyebrow ?? "Internal tools"}
          progress
          counter
          arrows={false}
          estimate={Math.min(1, 1.2 / tools.items.length)}
          className="md:hidden"
        />
      </div>
    </section>
  );
}

function Tool({ t, n, className }: { t: CaseTool; n: number; className: string }) {
  const ink = inkOn(t.color);
  const wide = n === 0 || n === 3;

  return (
    <article
      className={cn(s.rise, s.tile, className)}
      style={{ background: t.color, color: ink, "--i": n } as CSSProperties}
    >
      <div className="px-[clamp(1.25rem,3vw,2.5rem)] pb-7 pt-[clamp(1.5rem,3vw,2.5rem)]">
        <p className="flex items-center gap-2 text-[0.8125rem] font-semibold">
          <span aria-hidden className="size-2 shrink-0 bg-current" />
          {t.module}
        </p>
        <h3 className="mt-4 max-w-[22ch] text-balance text-[clamp(1.375rem,1.05rem+1.1vw,2.125rem)] font-semibold leading-[1.08] tracking-[-0.035em]">
          {t.title}
        </h3>
        <p className="mt-3 max-w-[54ch] text-pretty text-[0.9375rem] leading-relaxed opacity-80">{t.body}</p>
        <p className="mt-4 text-[0.8125rem] font-medium leading-snug opacity-70">{t.points.join(" · ")}</p>
      </div>
      <ZoomShot image={t.image} className={s.shot} label={`Open the full ${t.module} screen`}>
        <span className={s.bleed}>
          <Image
            src={t.image.src}
            alt={t.image.alt}
            width={t.image.width}
            height={t.image.height}
            sizes={
              wide
                ? "(min-width: 1600px) 1100px, (min-width: 1024px) 68vw, (min-width: 768px) 75vw, 150vw"
                : "(min-width: 1600px) 780px, (min-width: 1024px) 48vw, (min-width: 768px) 75vw, 150vw"
            }
            className="block h-auto w-full rounded-tl-[8px]"
          />
        </span>
      </ZoomShot>
    </article>
  );
}
