/**
 * /case-studies index: a group title, then 2-up editorial entries — the real
 * capture beside a flat colour word tile (like the home work wall), then
 * status, name, one-liner and the services in plain text. Whole entry is one
 * link; hover = 1.03 image zoom + name underline + arrow nudge (≤ 220 ms).
 * Phones (< 768): each group is a SwipeRail (one entry + the next peeking,
 * progress + counter) right under its title, the lead after it; every
 * entry stays in the list and in the HTML. md
 * up: the 2-up grid. An odd-sized group opens with one feature entry
 * across the full width (lg: big capture left, text right), so the 2-up rows
 * below always close even (five client stories = 1 + 2 + 2, no orphan).
 *
 * A cover that shows a website we built (`live`, H19) comes alive after
 * load: the site's own page scrolls over the still (LiveLayer; the still
 * stays the poster), one card at a time per list (a relay group), paused
 * while the card is hovered or focused, with the list's quiet Pause under
 * its lead. No hover zoom on a living cover (it would rescale the page).
 * The pairing is liveImage()'s (src/lib/live-stills.ts), as on every other
 * placement of a cover: a cover's own `live`, or a still known to show one
 * page of a site we captured (Clarix's card is its BCA guide, which only
 * that map pairs, so the hub left it still beside a scrolling DiYES).
 */
import Image from "next/image";
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { MotionGroup } from "@/components/work-slider/MotionGroup";
import { SiteScrollGroup } from "@/components/work-slider/SiteScrollGroup";
import type { ClientSite } from "@/lib/work-slides";
import { liveImage } from "@/lib/live-stills";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { cn } from "@/lib/cn";
import { Marker } from "./CaseChapters";
import { CaseLoop } from "./CaseLoop";
import { InView } from "./InView";
import { LiveControl, LiveLayer } from "./LiveLayer";
import s from "./case.module.css";

export function CaseList({
  label,
  title,
  lead,
  color,
  items,
  id,
}: {
  label: string;
  title: string;
  lead: string;
  color: string;
  items: CaseStudy[];
  id: string;
}) {
  // odd count: the first story runs full width so the 2-up rows close even
  const feature = items.length > 2 && items.length % 2 === 1;
  // living covers (liveImage resolves through captureFor / pageCapture, which apply the ZAJEL and hold gates)
  const live = new Map<string, ClientSite>();
  for (const cs of items) {
    const l = liveImage(cs.cover);
    if (l) live.set(cs.slug, l.site);
  }
  const rail = (
    <SwipeRail
      label={title}
      counter
      grid={{ from: "md", cols: 2 }}
      listClassName={cn("md:gap-x-2.5 md:gap-y-14", feature && "md:[&>li:first-child]:col-span-2")}
    >
      {items.map((cs, n) => (
        <Entry key={cs.slug} cs={cs} n={n} feature={feature && n === 0} live={live.get(cs.slug)} />
      ))}
    </SwipeRail>
  );
  // Phones: the title, then the stories, then the lead (proof before prose: the first card's
  // picture reaches the first screen). md up: title and lead, then the stories, as before. The
  // DOM keeps title, lead, stories; only the phone order moves (grid `order`).
  const body = (
    <section aria-labelledby={id} className="container-wide section-y-tight">
      <div className="grid grid-cols-1 border-t border-line pt-8 lg:grid-cols-12 lg:gap-x-12">
        <InView className={cn(s.reveal, "min-w-0 lg:col-span-6")}>
          <div className={s.rise}>
            <Marker color={color}>{label}</Marker>
            <h2 id={id} className="mt-4 max-w-[18ch] text-balance text-h2 text-fg">
              {title}
            </h2>
          </div>
        </InView>
        <InView className={cn(s.reveal, "mt-4 min-w-0 max-md:order-last max-md:mt-6 lg:col-span-6 lg:mt-0 lg:self-end")}>
          <div className={cn(s.rise, "flex flex-col")}>
            <p className="max-w-[52ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2">{lead}</p>
            {/* the living covers' Pause: its row is reserved, so nothing moves when it appears after
                load (phones: right under the stories it pauses, above the lead) */}
            {live.size ? (
              <div className="mt-3 flex h-5 items-center max-md:order-first max-md:mb-4 max-md:mt-0">
                <LiveControl />
              </div>
            ) : null}
          </div>
        </InView>
        <InView className={cn(s.reveal, "mt-8 min-w-0 md:mt-10 lg:col-span-12")}>
          {live.size ? <SiteScrollGroup mode="relay">{rail}</SiteScrollGroup> : rail}
        </InView>
      </div>
    </section>
  );
  return live.size ? <MotionGroup>{body}</MotionGroup> : body;
}

function Entry({ cs, n, feature = false, live }: { cs: CaseStudy; n: number; feature?: boolean; live?: ClientSite }) {
  const big = cs.word.big;
  const services = cs.services.map((sv) => getService(sv)?.name).filter(Boolean);
  const sizes = feature
    ? "(min-width: 1600px) 780px, (min-width: 1024px) 46vw, (min-width: 768px) 66vw, 64vw"
    : "(min-width: 1600px) 520px, (min-width: 768px) 32vw, 64vw";

  return (
    <Link
      href={`/case-studies/${cs.slug}`}
      className={cn(
        s.rise,
        s.hover,
        "group block",
        // lg up: capture across 8 columns, the text beside it on the baseline (md: stacked, full width)
        feature && "lg:grid lg:grid-cols-12 lg:items-end lg:gap-x-12",
      )}
      style={{ "--i": n } as CSSProperties}
    >
      {/* phones: the word tile takes 40% so a caption's longest word ("admissions") fits at 344 px */}
      <span
        className={cn(
          "grid h-[clamp(14rem,26vw,25rem)] grid-cols-[minmax(0,1fr)_40%] gap-2 sm:grid-cols-[minmax(0,1fr)_34%]",
          feature && "md:h-[clamp(18rem,30vw,28rem)] lg:col-span-8 lg:grid-cols-[minmax(0,1fr)_30%]",
        )}
      >
        <span className="relative overflow-hidden rounded-[10px] bg-bg-2">
          <Image
            src={cs.cover.src}
            alt={cs.cover.alt}
            fill
            sizes={sizes}
            className={cn(!live && s.zoom, "object-cover")}
            style={{ objectPosition: cs.cover.position ?? (cs.cover.kind === "photo" ? "center" : "left top") }}
          />
          {live ? (
            // a website we built, scrolling over its still after load (no zoom: it would rescale the page)
            <LiveLayer site={live} sizes={sizes} />
          ) : cs.cover.loop ? (
            // ZAJEL: the new website scrolling over its poster, after load and in view only (CaseLoop)
            <CaseLoop
              src={cs.cover.loop}
              minWidth={cs.cover.loopMinWidth}
              className={cn(s.zoom, "absolute inset-0 size-full object-cover")}
              style={{ objectPosition: cs.cover.position ?? "left top" }}
            />
          ) : null}
        </span>
        <span
          className="@container flex flex-col justify-between overflow-hidden rounded-[10px] p-3 sm:p-4"
          style={{ background: cs.color, color: cs.ink }}
        >
          <span className="text-[0.75rem] font-medium leading-snug opacity-75 sm:text-[0.8125rem]">{cs.word.small}</span>
          <span
            aria-hidden
            className="block whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.05em]"
            style={{ fontSize: `${Math.min(40, 118 / Math.max(big.length, 2))}cqw` }}
          >
            {big}
          </span>
        </span>
      </span>
      <span className={cn("block", feature && "lg:col-span-4 lg:pb-1")}>
        <span className={cn("mt-5 flex flex-wrap items-center gap-x-2 text-[0.8125rem] text-fg-3", feature && "lg:mt-0")}>
          <span aria-hidden className="size-2 shrink-0" style={{ background: cs.color }} />
          <span className="text-fg-2">{cs.status}</span>
          <span aria-hidden>·</span>
          {cs.industry.label}
        </span>
        <h3 className={cn("mt-2 flex items-center gap-2 text-h3 text-fg", feature && "lg:mt-3")}>
          <span className={s.name}>{cs.name}</span>
          <ArrowRight aria-hidden className={cn(s.nudge, "size-5 shrink-0")} />
        </h3>
        <span className="mt-2 block max-w-[54ch] text-pretty text-[0.9375rem] leading-relaxed text-fg-2">
          {cs.oneLiner}
        </span>
        <span className="mt-3 block text-[0.8125rem] leading-snug text-fg-3">{services.join(" · ")}</span>
      </span>
    </Link>
  );
}
