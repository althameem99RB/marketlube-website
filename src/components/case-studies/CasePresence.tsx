/**
 * ZAJEL — "strong UAE presence", told honestly (docs/research/zajel.md §4):
 * clients, language, hours and travel, not an office. A flat time-zone tile
 * beside two real UAE/GCC projects, then the engagement's status line.
 */
import Link from "@/components/ui/IntentLink";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Media } from "@/components/ui/Media";
import type { CaseStudy } from "@/content/case-studies";
import { cn } from "@/lib/cn";
import { Marker } from "./CaseChapters";
import { InView } from "./InView";
import s from "./case.module.css";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export function CasePresence({ cs, presence }: { cs: CaseStudy; presence: NonNullable<CaseStudy["presence"]> }) {
  return (
    <section
      id="presence"
      aria-labelledby="presence-title"
      // phones: lays out and loads as it nears the screen on the first load (CvDefer)
      className="cv-defer container-wide section-y scroll-mt-[calc(var(--nav-h)+1rem)]"
      style={{ "--cv-h": "90rem" } as CSSProperties}
    >
      <InView className={cn(s.reveal, "grid gap-12 lg:grid-cols-12 lg:gap-12")}>
        <div className={cn(s.rise, "lg:col-span-5")}>
          <Marker color={cs.color}>Our UAE presence</Marker>
          <h2 id="presence-title" className="mt-5 max-w-[12ch] text-balance text-display-l text-fg">
            {presence.title}
          </h2>
          <p className="mt-6 max-w-[56ch] text-pretty text-[1.0625rem] leading-relaxed text-fg-2">{presence.body}</p>
          <ul className="mt-7 border-t border-line">
            {presence.points.map((pt) => (
              <li key={pt} className="flex gap-3 border-b border-line py-3 text-[0.9375rem] leading-snug text-fg-2">
                <span aria-hidden className="mt-[0.6em] h-[2px] w-3 shrink-0" style={{ background: cs.color }} />
                {pt}
              </li>
            ))}
          </ul>
          <Link
            href="/digital-marketing-agency-dubai"
            className={cn(s.hover, "mt-7 inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-fg")}
          >
            <span className={s.name}>How we work with UAE brands</span>
            <ArrowRight aria-hidden className={cn(s.nudge, "size-4")} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-2.5 lg:col-span-7 lg:grid-cols-3 lg:self-center">
          <div
            className={cn(s.rise, "@container col-span-2 flex aspect-[2/1] flex-col justify-between rounded-[10px] p-4 sm:p-5 lg:col-span-1 lg:aspect-[3/4]")}
            style={{ background: "#4cc9ff", color: "#0b0d12", ...i(1) }}
          >
            <p className="max-w-[18ch] text-[0.8125rem] font-medium leading-snug opacity-75">
              Calicut runs 90 minutes ahead of Dubai
            </p>
            <p className="whitespace-nowrap text-[clamp(2.5rem,26cqw,6rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
              +1:30
            </p>
          </div>
          {presence.work.map((w, n) => (
            <Link key={w.href} href={w.href} className={cn(s.rise, s.hover, "group block")} style={i(n + 2)}>
              <span className="relative block aspect-[3/4] overflow-hidden rounded-[10px] bg-bg-2">
                <Media id={w.media} sizes="(min-width: 1024px) 18vw, 50vw" className={s.zoom} />
              </span>
              <span className="mt-3 block text-[0.9375rem] font-medium text-fg">
                <span className={s.name}>{w.title}</span>
              </span>
              <span className="mt-1 block text-[0.8125rem] leading-snug text-fg-3">{w.line}</span>
            </Link>
          ))}
        </div>
      </InView>

      <InView className={cn(s.reveal, "mt-14 border-t border-line pt-6 md:mt-20")}>
        <p className={cn(s.rise, "grid gap-2 text-[0.9375rem] leading-relaxed text-fg-2 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8")}>
          <span className="flex items-center gap-2.5 font-medium text-fg">
            <span aria-hidden className="size-2.5 shrink-0" style={{ background: cs.color }} />
            {cs.status}
          </span>
          {/* its own status line when the proof block already shows the proof note */}
          <span className="max-w-[72ch] text-pretty">{presence.note ?? cs.proofNote}</span>
        </p>
      </InView>
    </section>
  );
}
