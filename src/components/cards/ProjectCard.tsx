/**
 * Shared portfolio card + grid (Server Components).
 *   <ProjectCard project={p} priority? size?="md"|"lg" variant?="grid"|"rail" className? />
 *   <ProjectGrid projects={[...]} rail? className? />
 * variant="rail" — the card inside a SwipeRail (mobile plan §5.4): the same
 * picture + caption, with image `sizes` matched to a rail card on phones
 * (~82vw) and to the grid it becomes from sm up, so desktop is unchanged.
 * ProjectGrid `rail` — below sm the grid becomes a SwipeRail of rail cards
 * ("More work"); from sm up it is the same 2/3-column grid as before. Pass
 * a string to name the rail (default "More work").
 * The card renders the cover here on the server (<TileArt>: real media, a
 * mockup, a reel's poster, or the flat block that stands in for pictures of
 * a client's own site) and hands it to the client <ProjectTile>
 * with slim props only: picture, then a small caption (title · discipline ·
 * year). Reels never autoplay in a grid — they preview on hover.
 * A cover that shows a website we built carries a LiveSlot
 * (src/lib/live-stills.ts): inert on its own, it comes alive where the
 * section hosts a LiveStillIsland ("More work" on /work/<slug>).
 */
import type { Project } from "@/content/types";
import { ProjectTile } from "@/app/work/_components/ProjectTile";
import { TileArt } from "@/app/work/_components/TileArt";
import { toTileData } from "@/app/work/_components/project-meta";
import { SwipeRail } from "@/components/ui/SwipeRail";
import { LiveSlot } from "@/components/work-slider/LiveStill";
import { liveProject } from "@/lib/live-stills";
import { cn } from "@/lib/cn";

const SIZES = {
  md: "(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw",
  lg: "(min-width: 1024px) 48vw, 100vw",
  rail: "(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 82vw",
} as const;

export function ProjectCard({
  project,
  priority,
  size = "md",
  variant = "grid",
  headingAs,
  className,
}: {
  project: Project;
  priority?: boolean;
  size?: "md" | "lg";
  /** "rail": image sizes for a SwipeRail card on phones (layout identical) */
  variant?: "grid" | "rail";
  /** Card title level — h3 under a section H2 (default) */
  headingAs?: "h2" | "h3" | "h4";
  className?: string;
}) {
  const sizes = variant === "rail" && size === "md" ? SIZES.rail : SIZES[size];
  const live = liveProject(project);
  return (
    <ProjectTile
      data={toTileData(project)}
      art={<TileArt project={project} priority={priority} sizes={sizes} />}
      live={live ? <LiveSlot live={live} sizes={sizes} /> : undefined}
      size={size}
      headingAs={headingAs}
      className={className}
    />
  );
}

export function ProjectGrid({
  projects,
  headingAs,
  rail,
  className,
}: {
  projects: Project[];
  headingAs?: "h2" | "h3" | "h4";
  /** Phones: a SwipeRail instead of a stacked grid (string = its label) */
  rail?: boolean | string;
  className?: string;
}) {
  if (!projects.length) return null;
  if (rail) {
    const two = projects.length === 2;
    return (
      <SwipeRail
        label={typeof rail === "string" ? rail : "More work"}
        grid={two ? { from: "sm", cols: 2 } : { from: "sm", cols: 2, lgCols: 3 }}
        listClassName="sm:gap-x-4 sm:gap-y-9 md:gap-x-5 md:gap-y-12"
        className={className}
      >
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} variant="rail" headingAs={headingAs} />
        ))}
      </SwipeRail>
    );
  }
  return (
    <ul
      className={cn(
        "grid gap-x-4 gap-y-9 md:gap-x-5 md:gap-y-12",
        projects.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {projects.map((p) => (
        <li key={p.slug}>
          <ProjectCard project={p} headingAs={headingAs} />
        </li>
      ))}
    </ul>
  );
}
