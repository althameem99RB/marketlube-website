/**
 * Marketlube's own numbers (ownStats, content/stats.ts: site.ts's countable stats with the
 * projects number derived from the portfolio; never invented) as four
 * flat colour tiles in the language of the home hero wall: the figure set
 * big in ink, sized to its own tile (container query), the label under it.
 * No ornaments; the only motion is the counter settling once.
 *
 * Alignment: every figure sits on one shared baseline. The <dd> is a line
 * box sized for the row's biggest figure (its font-size is that figure's
 * size, line-height 1) and the counter is an inline box inside it, so a
 * longer, smaller figure (₹12Cr+) sits on the same baseline as 59+ instead
 * of hanging from the top. Line-height 1 plus a thin NumberFlow mask keep
 * the neighbouring digits of the rolling columns out of view (they showed
 * as grey arcs above 59+ and 96% at leading 0.86).
 */
import type { CSSProperties } from "react";
import { Counter } from "@/components/ui/Counter";
import type { SiteStat } from "@/content/site";
import { ownStats } from "@/content/stats";
import { cn } from "@/lib/cn";
import { C, INK } from "./markets";

type Stat = SiteStat;

const COLORS = [C.lime, C.cream, C.tangerine, C.cyan];

/** Rough advance widths (em) of Poppins SemiBold glyphs, tracking included */
const GLYPH: Record<string, number> = { "1": 0.45, "₹": 0.6, "+": 0.6, "%": 0.86, C: 0.7, r: 0.42 };
const emWidth = (text: string) => [...text].reduce((w, ch) => w + (GLYPH[ch] ?? 0.63) - 0.05, 0);

const figure = (stat: Stat) => `${"prefix" in stat ? stat.prefix : ""}${stat.value}${stat.suffix}`;
/** Figure size for a given em width: 80% of the tile, capped */
const sizeFor = (em: number) => `min(calc(80cqw / ${em.toFixed(2)}), 6.5rem)`;

function Tile({ stat, bg, rowEm }: { stat: Stat; bg: string; rowEm: number }) {
  const prefix = "prefix" in stat ? stat.prefix : "";
  const em = emWidth(figure(stat));
  return (
    <div
      // overflow-hidden: the rolling counter columns never widen the page mid-roll (a sideways pan on iOS)
      className="@container flex min-h-[9.5rem] flex-col justify-between gap-6 overflow-hidden rounded-[8px] p-4 sm:min-h-[11rem] sm:p-5 lg:min-h-[12.5rem] lg:p-6"
      style={{ backgroundColor: bg, color: INK }}
    >
      <dt className="order-last text-[0.8125rem] font-medium leading-snug text-[#0b0d12]/80 sm:text-[0.9375rem]">
        {stat.label}
      </dt>
      {/* the line box of the row's biggest figure; this figure sits on its baseline. The height is pinned to
          that line box: the counter is 0.12em taller until it settles (its mask), which grew each tile row by
          12 px and shifted the page when the roll ended (CLS on /about at 673 and 1366, 1 Oct) */}
      <dd
        className="h-[var(--row)] whitespace-nowrap font-semibold leading-none tracking-[-0.05em] [font-size:var(--row)]"
        style={{ "--row": sizeFor(rowEm), "--fs": sizeFor(em) } as CSSProperties}
      >
        {stat.value >= 1000 ? (
          // a year ("since 2022") is a date, not a count: plain text (a counter would roll it as "2,022")
          <span className="leading-none [font-size:var(--fs)]">
            {prefix}
            {stat.value}
            {stat.suffix}
          </span>
        ) : (
          <Counter
            className="leading-none [--number-flow-mask-height:0.06em] [font-size:var(--fs)]"
            value={stat.value}
            prefix={prefix}
            suffix={stat.suffix}
          />
        )}
      </dd>
    </div>
  );
}

export function OwnNumbers({ className }: { className?: string }) {
  const stats: readonly Stat[] = ownStats;
  if (!stats.length) return null;
  // the narrowest figure is set biggest: its size is the shared line box
  const rowEm = Math.min(...stats.map((s) => emWidth(figure(s))));
  return (
    <dl className={cn("grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4", className)}>
      {stats.map((s, i) => (
        <Tile key={s.label} stat={s} bg={COLORS[i % COLORS.length]} rowEm={rowEm} />
      ))}
    </dl>
  );
}
