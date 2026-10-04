"use client";

/**
 * Work index explorer — a flat sticky bar of discipline tabs (the active
 * one turns into a block of its colour) over the archive, with the live
 * count, the Industry list and the Grid / Index switch on the results line
 * below. Filtering is client-side; state lives in the URL
 * (?type=&industry=&view=), read with useSearchParams and written with
 * history.replaceState (Next syncs it back without a server round trip).
 *
 * The Suspense fallback is the SAME view with default filters, so the
 * static HTML always carries every card link (SEO) and useSearchParams
 * only takes over on the client.
 *
 * Phones (< 768): client work shows in full; the Concept lab folds behind
 * one "Show N concepts" row (a native <details> — its tiles stay in the
 * HTML) and is simply open from md up, so desktop reads as before.
 *
 * Performance (50+ tiles on a throttled phone): no layout animations — a
 * filter change swaps the list and fades it in with one CSS keyframe;
 * tiles rise once on first sight via a single IntersectionObserver that
 * never reads layout; images are lazy with slot-accurate `sizes`.
 *
 * Websites we built (the stores, Xale's and Clarix's ranking pages, the
 * Skymark design) come alive in the "Real work" grid: their page scrolls
 * over the tile's still after load (`live`, a server-rendered LiveSlot),
 * one tile at a time and only in view, with the grid's quiet Pause in the
 * section's header line. The island loads its runtime only then
 * (LiveStillIsland), and remounts with a filter change.
 */
import { Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "@/components/ui/IntentLink";
import { useSearchParams } from "next/navigation";
import { useLenis } from "lenis/react";
import { ArrowRight, ChevronDown, X } from "lucide-react";
import { ScrollTrigger } from "@/lib/gsap";
import { LivePause } from "@/components/work-slider/LiveStill";
import { LiveStillIsland } from "@/components/work-slider/LiveStillIsland";
import { ProjectTile, type ProjectTileData } from "@/app/work/_components/ProjectTile";
import { IndexList } from "@/app/work/_components/IndexList";
import { CvDefer } from "@/components/case-studies/CvDefer";
import { ChipRail, IndustryMenu, ViewToggle, type CountedOption, type WorkView } from "@/app/work/_components/FilterBar";
import { Button } from "@/components/ui/Button";
import { useHeaderHidden } from "@/components/layout/useHeaderHidden";
import { CONCEPT_BATCH, isFiller, packArchive, type Filler, type Placed } from "@/app/work/_components/archive-layout";
import { cn } from "@/lib/cn";

export interface ExplorerItem extends ProjectTileData {
  /** every category slug the project appears under */
  categories: string[];
  industry: string;
  industryLabel: string;
  /** server-rendered cover (poster for reels) — reused by the grid tile and the index preview */
  art: ReactNode;
  /** a website we built, alive over the grid tile's cover (server-rendered LiveSlot) */
  live?: ReactNode;
}

export interface FilterOption {
  slug: string;
  label: string;
  /** discipline colour (type tabs only) */
  color?: string;
  /** type colour on `color` */
  ink?: string;
}

interface ExplorerProps {
  items: ExplorerItem[];
  categories: FilterOption[];
  industries: FilterOption[];
  /** server-rendered band shown between client work and the concept lab (grid view) */
  interlude?: ReactNode;
}

interface FilterState {
  type: string;
  industry: string;
  view: WorkView;
}

const DEFAULTS: FilterState = { type: "", industry: "", view: "grid" };
/** Index view pages in bigger batches; the grid shows all client work + one concept cycle */
const PAGE = 30;

/** Phones, first load: tiles from this one on lay out and load as they near the screen (CvDefer) */
const DEFER_FROM = 5;
const TILE_H = { "--cv-h": "18rem" } as CSSProperties;
const DIVES_H = { "--cv-h": "40rem" } as CSSProperties;

export function WorkExplorer(props: ExplorerProps) {
  return (
    <>
      <CvDefer />
      <Suspense fallback={<ExplorerView {...props} state={DEFAULTS} />}>
        <ExplorerFromUrl {...props} />
      </Suspense>
    </>
  );
}

function ExplorerFromUrl(props: ExplorerProps) {
  const params = useSearchParams();
  const type = params.get("type") ?? "";
  const industry = params.get("industry") ?? "";
  const state: FilterState = {
    type: props.categories.some((c) => c.slug === type) ? type : "",
    industry: props.industries.some((i) => i.slug === industry) ? industry : "",
    view: params.get("view") === "index" ? "index" : "grid",
  };
  return <ExplorerView {...props} state={state} />;
}

function ExplorerView({ items, categories, industries, interlude, state }: ExplorerProps & { state: FilterState }) {
  const { type, industry, view } = state;
  const lenis = useLenis();
  const headerHidden = useHeaderHidden();
  const topRef = useRef<HTMLDivElement>(null);

  // Faceted counts: tabs count within the chosen industry and vice versa
  const inIndustry = industry ? items.filter((i) => i.industry === industry) : items;
  const inType = type ? items.filter((i) => i.categories.includes(type)) : items;
  const filtered = type ? inIndustry.filter((i) => i.categories.includes(type)) : inIndustry;

  const tabs: CountedOption[] = [
    { slug: "", label: "All", count: inIndustry.length },
    ...categories
      .filter((c) => items.some((i) => i.categories.includes(c.slug)))
      .map((c) => ({ ...c, count: inIndustry.filter((i) => i.categories.includes(c.slug)).length })),
  ];
  const industryOptions: CountedOption[] = industries
    .filter((o) => items.some((i) => i.industry === o.slug))
    .map((o) => ({ ...o, count: inType.filter((i) => i.industry === o.slug).length }));

  // "More" in batches; any filter change starts from the first batch.
  // Grid: every piece of client work, then the concept lab one cycle at a time.
  const filterKey = `${type}|${industry}`;
  const [limit, setLimit] = useState(PAGE);
  const [conceptLimit, setConceptLimit] = useState(CONCEPT_BATCH);
  const [prevKey, setPrevKey] = useState(filterKey);
  if (prevKey !== filterKey) {
    setPrevKey(filterKey);
    setLimit(PAGE);
    setConceptLimit(CONCEPT_BATCH);
  }
  const shown = filtered.slice(0, limit);
  const realItems = filtered.filter((i) => i.real);
  const conceptItems = filtered.filter((i) => !i.real);
  const conceptShown = conceptItems.slice(0, conceptLimit);
  const moreCount = view === "grid" ? conceptItems.length - conceptShown.length : filtered.length - shown.length;
  const loadMore = () => (view === "grid" ? setConceptLimit((l) => l + CONCEPT_BATCH) : setLimit((l) => l + PAGE));

  function update(next: Partial<FilterState>) {
    const params = new URLSearchParams(window.location.search);
    (Object.keys(next) as (keyof FilterState)[]).forEach((key) => {
      const value = next[key];
      if (!value || value === DEFAULTS[key]) params.delete(key);
      else params.set(key, value);
    });
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);

    // Deep in the list? Bring the top of the results back under the bar.
    const el = topRef.current;
    if (el && el.getBoundingClientRect().top < 0) {
      const offset = -(parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 64) - 64;
      if (lenis) lenis.scrollTo(el, { offset, duration: 0.7 });
      else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset });
    }
  }

  // Page height changed → re-measure scroll-triggered sections below (CTA)
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => clearTimeout(t);
  }, [filtered.length, limit, conceptLimit, view]);

  const typeLabel = tabs.find((c) => c.slug === type && type)?.label;
  const industryLabel = industryOptions.find((o) => o.slug === industry)?.label;
  const clear = () => update({ type: "", industry: "" });

  const controls = (
    <>
      <IndustryMenu
        options={industryOptions}
        value={industry}
        total={inType.length}
        onChange={(slug) => update({ industry: slug })}
      />
      <span aria-hidden className="h-5 w-px bg-line-2" />
      <ViewToggle value={view} onChange={(v) => update({ view: v })} />
    </>
  );

  return (
    <div>
      <style href="wk-explorer" precedence="medium">
        {EXPLORER_CSS}
      </style>
      <div ref={topRef} aria-hidden />

      {/* Flat sticky bar — slides up with the header (transform only) */}
      <div
        className={cn(
          "sticky top-[calc(var(--nav-h)+env(safe-area-inset-top,0px))] z-30 border-b border-line bg-bg transition-transform duration-[420ms] ease-[var(--ease-apple)]",
          headerHidden && "-translate-y-[var(--nav-h)]",
        )}
      >
        <div className="container-x flex items-center gap-3 py-2 md:gap-5">
          {/* The sticky bar holds the discipline tabs only, across the full container: all eleven
              fit in one row from 1280 px up (1440: ~1160 of 1280 px), and narrower the rail scrolls
              with a fade and arrow. Industry and Grid / Index sit on the results line, as on phones. */}
          <ChipRail options={tabs} value={type} onChange={(slug) => update({ type: slug })} />
        </div>
      </div>

      <div className="container-x">
        {/* results line: live count · clear, then industry + layout (a full-width row on phones) */}
        <div className="mb-7 mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 md:mb-10 md:mt-7">
          <div className="flex min-h-11 flex-wrap items-center gap-x-4 gap-y-1">
            <p aria-live="polite" className="text-[0.9375rem] text-fg-3">
              <span className="tnum text-fg">{filtered.length}</span> {filtered.length === 1 ? "project" : "projects"}
              {typeLabel && (
                <>
                  {" "}
                  in <span className="text-fg">{typeLabel}</span>
                </>
              )}
              {industryLabel && (
                <>
                  {" "}
                  for <span className="text-fg">{industryLabel}</span>
                </>
              )}
            </p>
            {(type || industry) && (
              <button
                type="button"
                onClick={clear}
                className="-mx-2 flex h-11 items-center gap-1.5 px-2 text-[0.875rem] font-medium text-fg-2 underline decoration-line-3 underline-offset-4 transition-colors duration-hover ease-hover hover:text-fg hover:decoration-fg/60"
              >
                <X aria-hidden className="size-3.5" /> Clear filters
              </button>
            )}
          </div>
          <div className="flex w-full items-center justify-between gap-2 border-y border-line py-1 md:hidden">{controls}</div>
          <div className="-mr-3 hidden items-center gap-2 md:flex">{controls}</div>
        </div>

        {filtered.length === 0 ? (
          <div className="wk-swap flex flex-col items-start gap-5 border-t border-line py-16 md:py-24">
            <p className="max-w-[20ch] text-h2 text-fg">Nothing here yet.</p>
            <p className="max-w-[46ch] text-fg-2">
              {items.length
                ? "No projects match that combination so far. Try another filter, or tell us about yours: it could be the first."
                : "Projects are being added. Tell us about yours in the meantime."}
            </p>
            <div className="flex flex-wrap gap-3">
              {(type || industry) && (
                <Button type="button" variant="ghost" onClick={clear} className="h-12">
                  Clear filters
                </Button>
              )}
              <Button href="/contact" variant="lime" arrow className="h-12">
                Start a project
              </Button>
            </div>
          </div>
        ) : view === "grid" ? (
          <div key={`grid-${filterKey}`} className="wk-swap">
            {realItems.length > 0 && (
              <ArchiveSection
                kind="real"
                // not "Client work": the SEO results include Xale, our own product
                title="Real work"
                count={realItems.length}
                // not "as it shipped": identity and print tiles are presentation mockups (30 Sep content audit)
                note="Real Marketlube projects. Identities are shown on mockups."
                items={realItems}
              />
            )}
            {interlude && (
              <div className={cn(realItems.length > 0 && "mt-14 md:mt-28")}>
                {/* phones, first load: lays out and loads as it nears the screen (CvDefer); its rail bleeds, so the box does */}
                <div className="cv-defer cv-bleed" style={DIVES_H}>
                  {interlude}
                </div>
              </div>
            )}
            {conceptShown.length > 0 && (
              <ArchiveSection
                kind="concept"
                title="Concept lab"
                count={conceptItems.length}
                note="Illustrative projects that show how we'd answer a brief. Not client work, and not client results."
                items={conceptShown}
                className={realItems.length > 0 || interlude ? "mt-14 md:mt-28" : undefined}
                more={moreCount > 0 ? <MoreButton label="More concepts" count={moreCount} onClick={loadMore} /> : null}
              />
            )}
          </div>
        ) : (
          <div key={`index-${filterKey}`} className="wk-swap">
            <IndexList items={shown} />
          </div>
        )}

        {view === "index" && moreCount > 0 && filtered.length > 0 && (
          <MoreButton label="Load more" count={moreCount} onClick={loadMore} />
        )}
      </div>
    </div>
  );
}

function MoreButton({ label, count, onClick }: { label: string; count: number; onClick: () => void }) {
  return (
    <div className="mt-12 flex justify-center md:mt-16">
      <Button type="button" variant="ghost" onClick={onClick} className="h-12 px-6">
        {label}
        <span className="tnum ml-3 text-[0.8125rem] opacity-60">{count}</span>
      </Button>
    </div>
  );
}

/* ———————————————— Archive grid ———————————————— */

/*
 * wk-swap: one cheap fade when a filter swaps the list.
 * [data-tile]: rises once when it first scrolls into view. Armed on the
 * client only (data-armed), so SSR / no-JS / reduced motion show every card.
 */
const EXPLORER_CSS = `
@media (prefers-reduced-motion: no-preference) {
  .wk-swap { animation: wk-swap .28s var(--ease-out-quint) both; }
  [data-armed] [data-tile]:not([data-in]) { opacity: 0; transform: translate3d(0, 28px, 0); }
  [data-armed] [data-tile] { transition: opacity .5s var(--ease-out-quint), transform .6s var(--ease-out-quint); transition-delay: var(--rd, 0ms); }
}
@keyframes wk-swap { from { opacity: 0; } }
`;

function ArchiveSection({
  kind,
  title,
  count,
  note,
  items,
  className,
  more,
}: {
  kind: "real" | "concept";
  title: string;
  count: number;
  note: string;
  items: ExplorerItem[];
  className?: string;
  /** "More concepts" — sits inside the fold with the tiles it adds to */
  more?: ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const placed = packArchive(items, kind, true);
  const key = items.map((i) => i.slug).join(",");

  // First-sight rise. Tiles already on screen when this runs are marked
  // seen at once (no flash); the rest wait for the observer. No layout reads.
  useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tiles = Array.from(root.querySelectorAll<HTMLElement>("[data-tile]:not([data-in])"));
    let first = true;
    const io = new IntersectionObserver(
      (entries) => {
        let k = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          if (!first) el.style.setProperty("--rd", `${Math.min(k++, 3) * 70}ms`);
          el.setAttribute("data-in", "");
          io.unobserve(el);
        }
        if (first) {
          first = false;
          root.setAttribute("data-armed", "");
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    tiles.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [key]);

  // websites we built among the tiles: they scroll over their stills, one at a time, under one Pause
  const living = kind === "real" && items.some((i) => i.live);
  const noteLine = <p className="max-w-[60ch] text-[0.875rem] leading-snug text-fg-3">{note}</p>;
  const header = (
    <>
      <h3 className="text-[1.125rem] font-medium tracking-[-0.01em] text-fg md:text-[1.25rem]">
        {title} <span className="tnum ml-1 text-fg-3">{count}</span>
      </h3>
      {living ? (
        // the Pause ends the note's line (its width reserved from the first paint, so nothing moves)
        <div className="flex items-center justify-between gap-6">
          {noteLine}
          <LivePause label="the site previews in this grid" />
        </div>
      ) : (
        noteLine
      )}
    </>
  );
  const grid = (
    <ul ref={ref} className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-12 md:gap-x-5 md:gap-y-12 lg:gap-x-6">
      {placed.map((p, n) =>
        isFiller(p) ? (
          <li
            key={`filler-${kind}`}
            data-tile
            className={cn(p.cell, n >= DEFER_FROM && "cv-defer")}
            style={n >= DEFER_FROM ? TILE_H : undefined}
          >
            <FillerTile p={p} kind={kind} />
          </li>
        ) : (
          <ArchiveCell key={p.item.slug} p={p} defer={n >= DEFER_FROM} />
        ),
      )}
    </ul>
  );
  const label = `${title}, ${count} ${count === 1 ? "project" : "projects"}`;

  if (kind === "real") {
    return (
      <section aria-label={label} className={className} data-live-group={living ? "" : undefined}>
        <div className="mb-6 flex flex-col gap-1 border-t border-line pt-4 md:mb-9 md:flex-row md:items-baseline md:justify-between md:gap-8">
          {header}
        </div>
        {grid}
        {more}
        {/* a new list (a filter change) is a new set of living tiles: the island starts over */}
        {living && <LiveStillIsland key={key} />}
      </section>
    );
  }

  // Concept lab: one "Show N concepts" row on phones (content stays in the
  // HTML), always open from md up (globals.css: details[data-open-from]).
  return (
    <section aria-label={label} className={className}>
      <details data-open-from="md" className="group/lab" onToggle={() => ScrollTrigger.refresh()}>
        <summary className="block cursor-pointer list-none border-t border-line pt-4 [&::-webkit-details-marker]:hidden md:mb-9">
          <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">{header}</div>
          <div className="mt-3 flex min-h-14 items-center justify-between gap-4 border-y border-line text-[1rem] font-medium text-fg md:hidden">
            <span className="group-open/lab:hidden">
              Show {count} {count === 1 ? "concept" : "concepts"}
            </span>
            <span className="hidden group-open/lab:inline">Hide the concepts</span>
            <ChevronDown
              data-chevron=""
              aria-hidden
              strokeWidth={1.75}
              className="size-5 shrink-0 text-fg-3 transition-transform duration-[180ms] ease-hover group-open/lab:rotate-180 motion-reduce:transition-none"
            />
          </div>
        </summary>
        <div className="pt-6 group-open/lab:animate-[disclose_0.22s_var(--ease-out-quint)_both] md:pt-0">
          {grid}
          {more}
        </div>
      </details>
    </section>
  );
}

function ArchiveCell({ p, defer }: { p: Placed<ExplorerItem>; defer: boolean }) {
  return (
    <li data-tile className={cn(p.cell, defer && "cv-defer")} style={defer ? TILE_H : undefined}>
      <ProjectTile
        data={p.item}
        art={p.item.art}
        live={p.item.live}
        size={p.feature ? "lg" : p.height === "S" ? "sm" : "md"}
        headingAs="h4"
        mediaClassName={p.media}
      />
    </li>
  );
}

/** Fills a short last row: a flat block of colour that starts a project */
function FillerTile({ p, kind }: { p: Filler; kind: "real" | "concept" }) {
  const real = kind === "real";
  return (
    <Link
      href="/contact"
      className={cn(
        "group/fill flex flex-col justify-between rounded-[4px] p-5 transition-colors duration-hover ease-hover md:p-7",
        real ? "bg-[#c6f432] text-[#0b0d12] hover:bg-[#d4fa5c]" : "bg-[#f1ece2] text-[#0b0d12] hover:bg-white",
        p.media,
      )}
    >
      <p className="text-[0.8125rem] font-medium">{real ? "Next in the archive" : "Got a brief like these?"}</p>
      <div>
        <p className="max-w-[13ch] text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {real ? "Your project could be here." : "Let's make the real one."}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
          Start a project
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-hover-move ease-hover group-hover/fill:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}
