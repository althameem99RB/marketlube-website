/**
 * SwipeRail (Server Component + a tiny client leaf for progress/arrows).
 * A horizontal rail of cards that scrolls natively — zero JS to scroll, no
 * scroll hijack. Mobile plan §5.1.
 *
 *   <SwipeRail label="Selected work" item="wide" counter grid={{ from: "md", cols: 3 }}>
 *     {projects.map((p) => <ProjectCard key={p.slug} project={p} variant="rail" />)}
 *   </SwipeRail>
 *
 * Props
 *   label        accessible name of the list (required; also names the arrows)
 *   children     one rail item per child (arrays are flattened; a Fragment
 *                counts as one item, so map straight into the rail)
 *   item         item width on phones — "wide" (default): one card + ≥ 48 px
 *                of the next · "half": two cards + a peek (reels, minis) ·
 *                "auto": the item's own width (chips, logos). Wider screens
 *                show more per view (wide ≈ 1.8 at sm, 2.7 at lg).
 *   grid         { from: "sm" | "md" | "lg", cols: 1 | 2 | 3 | 4, lgCols? } —
 *                from that width the list becomes a plain CSS grid and the
 *                controls go, so desktop layouts stay as they are (cols 1:
 *                stacked, e.g. a rail on phones only). Add grid gaps with
 *                listClassName (e.g. "md:gap-x-5 md:gap-y-12").
 *   progress     2 px progress bar under the rail (default true)
 *   counter      "03 / 08" next to it, tabular numbers (default false)
 *   arrows       44 px prev/next buttons, fine pointers only (default true);
 *                on touch the peek + progress bar are the swipe cue
 *   bleed        rail runs to the screen edge through the page gutter
 *                (default true — put it inside container-x)
 *   as           wrapper element: "div" (default — sits inside a section
 *                that already has a heading) or "section" (a labelled region)
 *   className · listClassName · itemClassName · controlsClassName
 *
 * Behaviour: scroll-snap (x mandatory) with scroll-padding = the gutter,
 * overflow-y: hidden (3 Oct 2026: overflow-x: auto makes the y axis a
 * scroller too, and with any room there, the cards' 18 px entrance rise or a
 * fraction of a pixel, a phone gives a vertical swipe that starts on the
 * rail to the rail instead of the page, which then sticks; the clip is the
 * same, and grid mode's overflow-visible still wins from its breakpoint),
 * overscroll-behavior-x: contain (the page never scrolls sideways), hidden
 * scrollbar. The list is focusable (tabIndex 0, arrow keys scroll it) while
 * it actually overflows; every item's links stay in the Tab order. The
 * progress bar is aria-hidden — the list is the accessible structure. The
 * client leaf reads scrollLeft once per animation frame while the rail is
 * being scrolled (passive listener) and writes a transform; sizes are
 * measured by a ResizeObserver, never per frame. No autoplay.
 */
import { Children, useId, type ReactNode } from "react";
import { SwipeRailControls } from "@/components/ui/SwipeRailControls";
import { cn } from "@/lib/cn";

type From = "sm" | "md" | "lg";
type Cols = 1 | 2 | 3 | 4;

/** Item widths per breakpoint. The peek of the next card is ≥ 48 px at 360–430. */
const WIDTH = {
  wide: { base: "w-[calc(100%-3.5rem)]", sm: "sm:w-[calc(55%-1rem)]", lg: "lg:w-[calc(37%-1rem)]" },
  half: { base: "w-[calc(50%-1.75rem)]", sm: "sm:w-[calc(33.333%-1.5rem)]", lg: "lg:w-[calc(25%-1.5rem)]" },
  auto: { base: "w-auto", sm: "", lg: "" },
} as const;

/** Rough share of the rail in view, for the progress thumb before measuring */
const IN_VIEW = { wide: 1.2, half: 2.3, auto: 2 } as const;

const GRID: Record<From, { list: string; item: string; hide: string; cols: Record<Cols, string> }> = {
  sm: {
    list: "sm:grid sm:overflow-visible sm:ml-0 sm:mr-0 sm:pl-0 sm:pr-0",
    item: "sm:w-auto",
    hide: "sm:hidden",
    cols: { 1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3", 4: "sm:grid-cols-4" },
  },
  md: {
    list: "md:grid md:overflow-visible md:ml-0 md:mr-0 md:pl-0 md:pr-0",
    item: "md:w-auto",
    hide: "md:hidden",
    cols: { 1: "md:grid-cols-1", 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "md:grid-cols-4" },
  },
  lg: {
    list: "lg:grid lg:overflow-visible lg:ml-0 lg:mr-0 lg:pl-0 lg:pr-0",
    item: "lg:w-auto",
    hide: "lg:hidden",
    cols: { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" },
  },
};
const LG_COLS: Record<Cols, string> = { 1: "lg:grid-cols-1", 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

export function SwipeRail({
  label,
  children,
  item = "wide",
  grid,
  progress = true,
  counter = false,
  arrows = true,
  bleed = true,
  as: Wrapper = "div",
  id,
  className,
  listClassName,
  itemClassName,
  controlsClassName,
}: {
  label: string;
  children: ReactNode;
  item?: "wide" | "half" | "auto";
  grid?: { from: From; cols: Cols; lgCols?: Cols };
  progress?: boolean;
  counter?: boolean;
  arrows?: boolean;
  bleed?: boolean;
  as?: "div" | "section";
  id?: string;
  className?: string;
  listClassName?: string;
  itemClassName?: string;
  controlsClassName?: string;
}) {
  const uid = useId();
  const items = Children.toArray(children);
  const n = items.length;
  if (!n) return null;

  const listId = id ? `${id}-list` : `rail${uid}`;
  const w = WIDTH[item];
  // In grid mode only the widths below the switch apply
  const widths = cn(w.base, grid?.from !== "sm" && w.sm, !grid && w.lg);
  const g = grid ? GRID[grid.from] : null;
  const showControls = progress || counter || arrows;

  return (
    <Wrapper id={id} aria-label={Wrapper === "section" ? label : undefined} className={cn("relative", className)}>
      <ul
        id={listId}
        data-rail-track=""
        aria-label={label}
        tabIndex={0}
        className={cn(
          // overflow-y-hidden: sideways only, so a vertical swipe on the rail is the page's (Behaviour above)
          "no-scrollbar relative flex snap-x snap-mandatory gap-[var(--rail-gap)] overflow-x-auto overflow-y-hidden overscroll-x-contain",
          // the list's own focus ring sits inside it (it runs edge to edge)
          "focus-visible:rounded-[4px]! focus-visible:shadow-none! focus-visible:outline-offset-[-2px]!",
          bleed &&
            "-ml-[var(--pad-l)] -mr-[var(--pad-r)] pl-[var(--pad-l)] pr-[var(--pad-r)] scroll-pl-[var(--pad-l)] scroll-pr-[var(--pad-r)]",
          g && [g.list, g.cols[grid!.cols], grid!.lgCols && LG_COLS[grid!.lgCols]],
          listClassName,
        )}
      >
        {items.map((child, i) => (
          <li
            key={(child as { key?: string | null }).key ?? i}
            className={cn("shrink-0 snap-start", widths, g?.item, itemClassName)}
          >
            {child}
          </li>
        ))}
      </ul>
      {showControls && n > 1 && (
        <SwipeRailControls
          count={n}
          listId={listId}
          label={label}
          progress={progress}
          counter={counter}
          arrows={arrows}
          estimate={Math.min(1, IN_VIEW[item] / n)}
          className={cn(g?.hide, controlsClassName)}
        />
      )}
    </Wrapper>
  );
}
