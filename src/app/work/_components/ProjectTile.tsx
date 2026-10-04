"use client";

/**
 * Portfolio tile (client leaf) — an archive print, not a card: the work
 * big, a small caption underneath (title, then discipline · year). Callers
 * render <Art> (or a reel poster) on the server and pass it in as `art`,
 * so media/mock code and content never ship to the client.
 *
 * Hover (fine pointers) is snappy: the picture eases to 1.03 in 220 ms and
 * the title underlines in 150 ms. A reel cover rests on its poster and
 * plays a short preview while hovered — one at a time, nothing autoplays
 * in the grid. Concepts say so in the caption. No text is clamped.
 * `live`: a website we built, alive over its cover (a server-rendered
 * LiveSlot, src/components/work-slider/LiveStill.tsx), outside the hover
 * zoom (a zoom would rescale the scrolling page); the grid's island runs it.
 */
import Link from "@/components/ui/IntentLink";
import { useState, type ReactNode } from "react";
import { Play } from "lucide-react";
import type { TileShape } from "@/app/work/_components/archive-layout";
import { HoverReel } from "@/app/work/_components/Reel";
import { cn } from "@/lib/cn";

/** Slim, serialisable tile props (built by project-meta.ts → toTileData) */
export interface ProjectTileData {
  slug: string;
  /** /work/[slug], or the case study that holds the project (project-meta → projectHref) */
  href: string;
  title: string;
  /** Primary discipline label, e.g. "Branding" */
  category: string;
  categorySlug: string;
  /** Discipline colour (flat v3 palette) */
  color: string;
  /** undefined on the live site until the founder confirms it (projectYear) */
  year?: number;
  real: boolean;
  shape: TileShape;
  /** film cover → poster + on-demand preview */
  reel?: { src: string; poster: string; alt: string };
}

const TITLE = {
  lg: "text-[1.0625rem] md:text-[1.25rem]",
  md: "text-[1rem] md:text-[1.0625rem]",
  sm: "text-[0.9375rem] md:text-[1rem]",
} as const;

export function ProjectTile({
  data,
  art,
  live,
  size = "md",
  headingAs: Heading = "h3",
  mediaClassName,
  className,
}: {
  data: ProjectTileData;
  art: ReactNode;
  /** A living site layer over the cover (server-rendered LiveSlot), outside the hover zoom */
  live?: ReactNode;
  size?: "sm" | "md" | "lg";
  headingAs?: "h2" | "h3" | "h4";
  /** replaces the default 4:3 media box (the archive grid sizes per slot) */
  mediaClassName?: string;
  className?: string;
}) {
  const [over, setOver] = useState(false);

  return (
    <Link
      href={data.href}
      className={cn("group/card flex h-full flex-col [outline-offset:4px]", className)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)}
      onPointerLeave={() => setOver(false)}
    >
      <div
        className={cn(
          "relative isolate overflow-hidden rounded-[4px] bg-[#11141c]",
          mediaClassName ?? (size === "lg" ? "aspect-[16/10]" : "aspect-[4/3]"),
        )}
      >
        <div className="absolute inset-0 transition-transform duration-hover-move ease-hover group-hover/card:scale-[1.03]">
          {art}
          {data.reel && <HoverReel src={data.reel.src} poster={data.reel.poster} active={over} />}
        </div>
        {live}
        {data.reel && (
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 flex h-6 items-center gap-1 rounded-[3px] bg-[#0b0d12]/80 px-2 text-[0.75rem] font-medium text-white md:bottom-3 md:left-3">
            <Play aria-hidden className="size-2.5 fill-current" strokeWidth={0} />
            Reel
          </span>
        )}
      </div>

      <div className="mt-2.5 md:mt-3">
        <Heading
          className={cn(
            "font-medium leading-snug tracking-[-0.012em] text-fg [overflow-wrap:anywhere]",
            "underline decoration-transparent decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-hover ease-hover group-hover/card:decoration-fg/70",
            TITLE[size],
          )}
        >
          {data.title}
        </Heading>
        <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[0.75rem] leading-snug text-fg-3 md:text-[0.8125rem]">
          <span aria-hidden className="size-2 shrink-0" style={{ background: data.color }} />
          <span>{data.category}</span>
          {data.year !== undefined && (
            <>
              <span aria-hidden className="text-fg-4">·</span>
              <span className="tnum">{data.year}</span>
            </>
          )}
          {!data.real && (
            <>
              <span aria-hidden className="text-fg-4">·</span>
              <span className="text-fg-2">Concept</span>
            </>
          )}
        </p>
      </div>
    </Link>
  );
}
