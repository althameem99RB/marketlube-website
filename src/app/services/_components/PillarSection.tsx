/**
 * One pillar on /services (v3). A chapter opener — a flat colour block with
 * the pillar word (lime "grow", tangerine "brand", cyan "build", as on the
 * home page) beside the pillar's keyword line and copy — then its services
 * as an editorial index: one hairline row per service with real work, the
 * name, the one-liner and what's included. Copes with any number of
 * services, so new ones in services.ts simply add a row.
 * Phones (mobile plan §6): the pillar word is a 3.5:1 colour band and the
 * services are list rows (96 px thumb · name · one-liner · includes) via
 * ServiceCard variant="row"; the includes run shows its first three items
 * and "+N more" (all in the HTML; the full list is on the service page).
 * From md up nothing changes.
 *
 * Each row's picture is the service's newest real work (its work feed's
 * first piece, src/lib/work-slides.ts: the fresh head rotates daily), a
 * still: a new project or study shows up here with no change. A service
 * with no real work (IT support) keeps looks.ts' cover. Under each row, a
 * strip of the service's next newest pieces and a "See all" tile to its
 * category (WorkStrip, founder, 18 Nov 2026).
 */
import type { CSSProperties, ReactNode } from "react";
import type { Service } from "@/content/types";
import { pillars, type PillarKey } from "@/content/site";
import { ServiceCard, SERVICE_ROW_SIZES } from "@/components/cards/ServiceCard";
import { Reveal } from "@/components/motion/Reveal";
import { PILLAR_COPY } from "./service-meta";
import { INK, TONES, lookFor } from "./looks";
import { PicFill, SlideFill, WordTile } from "./pic";
import { WorkStrip } from "./WorkStrip";
import { serviceSlides } from "@/lib/work-slides";
import css from "./pillar.module.css";

/**
 * The keyword line with its hyphenated words kept whole ("e-commerce" never
 * breaks as "e- / commerce"); the text itself is unchanged for search.
 */
function keepWords(line: string) {
  return line.split(/(\S*\w-\w\S*)/).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/** Pillar block colours — the same as the home services section */
export const PILLAR_BLOCK: Record<PillarKey, string> = {
  grow: "#c6f432",
  brand: "#ff6b2c",
  build: "#4cc9ff",
};

/** `after`: one line under the pillar's services (the build pillar's link to the software we design and build) */
export function PillarSection({ pillar, items, after }: { pillar: PillarKey; items: Service[]; after?: ReactNode }) {
  if (!items.length) return null;
  const copy = PILLAR_COPY[pillar];
  const p = pillars[pillar];

  return (
    <section
      id={pillar}
      aria-labelledby={`${pillar}-title`}
      className="container-x section-y-tight max-sm:scroll-mt-[calc(var(--nav-h)+3.5rem)] max-sm:pb-4 max-sm:pt-7"
    >
      <div className="grid gap-4 sm:gap-6 md:grid-cols-12 md:items-end md:gap-8">
        {/* 640–767 (Fold open, small tablets): a 3:1 band, not a 16:9 slab across the whole width */}
        <div className="relative aspect-[7/2] overflow-hidden rounded-[8px] sm:aspect-[3/1] sm:rounded-[10px] md:col-span-5 md:aspect-[4/3] lg:col-span-4 lg:aspect-[16/10]">
          <WordTile word={p.label.toLowerCase()} bg={PILLAR_BLOCK[pillar]} fg={INK} />
        </div>
        <Reveal className="min-w-0 md:col-span-7 lg:col-span-8 lg:pl-4">
          <p className="text-[0.9375rem] text-fg-3">{p.blurb}</p>
          <h2 id={`${pillar}-title`} className="mt-3 max-w-[22ch] text-h2 text-fg">
            <span className="sr-only">{p.label}: </span>
            {keepWords(copy.line)}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-fg-2 max-sm:mt-3 max-sm:text-[1rem] max-sm:leading-relaxed">{copy.body}</p>
        </Reveal>
      </div>

      <ul className="mt-4 border-b border-line sm:mt-8 md:mt-12">
        {items.map((service) => {
          const look = lookFor(service);
          const more = service.deliverables.length - 3;
          // the newest piece of this service's work (rotating daily) that suits a landscape thumbnail, else the look's cover
          const feed = serviceSlides(service.slug, { salt: `pillar:${service.slug}`, head: 3, max: 3, perClient: 1 });
          const lead = feed.find((x) => x.ratio >= 1) ?? feed[0];
          return (
            <li
              key={service.slug}
              className="border-t border-line"
              // no-break spaces: "· +3 more" stays one piece, glued to the item before it
              style={more > 0 ? ({ "--more": `"·\\00a0+${more}\\00a0more"` } as CSSProperties) : undefined}
            >
              <ServiceCard
                variant="row"
                // phones: "includes" flows as one dot-separated run of text (items may wrap mid-item), first 3 + "+N more"
                className={`${css.row} max-md:py-2.5 max-md:[&_li]:inline max-md:[&_li]:after:mr-1.5 max-md:[&_ul]:block max-md:[&_ul]:leading-[1.45]`}
                service={service}
                accent={TONES[look.tone]}
                visual={
                  lead ? (
                    <SlideFill slide={lead} sizes={SERVICE_ROW_SIZES} />
                  ) : (
                    <PicFill pic={look.cover} look={look} sizes={SERVICE_ROW_SIZES} decorative />
                  )
                }
              />
              {/* founder, 18 Nov 2026: every category's newest work, under its row (WorkStrip) */}
              <WorkStrip
                service={service}
                exclude={[lead?.src, !lead && (look.cover.kind === "motion" || look.cover.kind === "film") ? look.cover.id : undefined]}
                tone={TONES[look.tone]}
              />
            </li>
          );
        })}
      </ul>
      {after}
    </section>
  );
}
