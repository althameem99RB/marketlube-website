/**
 * Selected work — featured projects on the pinned horizontal rail.
 * Real client work only (concept studies are labelled if ever needed):
 * the real image big, a small radius, and a plain caption underneath —
 * title, one-line tagline, category and place. The run ends on a flat
 * lime "all work" tile. Cards are server-rendered links; <RailScroller>
 * only adds motion. Hover: image zoom 1.03 + title underline (~200 ms).
 */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RailScroller } from "@/components/home/RailScroller";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { Art } from "@/components/art/Art";
import { featuredProjects } from "@/content/projects";
import { marketLabels, projectCategories, site } from "@/content/site";
import type { Project } from "@/content/types";
import { projectHref } from "@/app/work/_components/project-meta";

const categoryLabel = (p: Project) =>
  projectCategories.find((c) => c.slug === p.category)?.label ?? p.category;

/*
 * Card width. Desktop: the 4:3 image is as tall as the pinned viewport
 * allows (100svh minus header, caption, controls and padding ≈ 470px),
 * capped at 46vw. The end tile is 4:5 at the same height (0.6 × width).
 */
const CARD_W = "w-[calc(100vw-5.5rem)] sm:w-[58vw] lg:w-[min(46vw,calc((100svh-470px)*4/3))]";
const END_W = "w-[calc((100vw-5.5rem)*0.6)] sm:w-[34.8vw] lg:w-[calc(min(46vw,calc((100svh-470px)*4/3))*0.6)]";
const SIZES = "(min-width: 1024px) 46vw, (min-width: 640px) 58vw, 82vw";

function RailCard({ project }: { project: Project }) {
  return (
    <li className={`rail-card ${CARD_W} shrink-0 snap-start`}>
      <Link href={projectHref(project)} className="group block [outline-offset:6px]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-surface-1">
          <div className="absolute inset-0 transition-transform duration-[250ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.03]">
            <Art art={project.cover} priority={false} sizes={SIZES} />
          </div>
          {!project.real && (
            <span className="absolute left-3 top-3 rounded-[4px] bg-black/65 px-2 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-2">
              Concept study
            </span>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-[clamp(1.25rem,1.1rem+0.55vw,1.625rem)] font-semibold tracking-[-0.025em] text-fg decoration-[1.5px] underline-offset-[5px] group-hover:underline group-focus-visible:underline">
            {project.title}
          </h3>
          <p className="text-[0.8125rem] text-fg-3">
            {categoryLabel(project)} · {project.location || marketLabels[project.market]}
          </p>
        </div>
        <p className="mt-1.5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{project.tagline}</p>
      </Link>
    </li>
  );
}

function EndTile() {
  const [projects] = site.stats;
  return (
    <li className={`rail-card ${END_W} shrink-0 snap-start`}>
      <Link
        href="/work"
        className="group @container flex aspect-[4/5] flex-col justify-between rounded-[8px] bg-[#c6f432] p-4 text-[#0b0d12] transition-colors duration-150 [outline-offset:6px] hover:bg-[#d6ff5c] sm:p-5 lg:p-6"
      >
        {/* "23 published projects" (or the legacy "59+ projects delivered") — the label from site.stats */}
        <span className="text-[0.875rem] font-medium leading-snug text-[#0b0d12]/80">
          {projects.value}
          {projects.suffix} {projects.label.toLowerCase()}
        </span>
        <span className="flex items-end justify-between gap-3">
          <span className="text-[30cqw] font-semibold leading-[0.84] tracking-[-0.06em]">
            all
            <br />
            work
          </span>
          <ArrowRight
            aria-hidden
            className="mb-1 size-7 shrink-0 transition-transform duration-200 ease-[var(--ease-out-quint)] group-hover:translate-x-1"
            strokeWidth={2}
          />
        </span>
      </Link>
    </li>
  );
}

export function WorkRail() {
  // Real client work only (real media, real deliverables); concept studies
  // only top the rail up if there are ever fewer than four real features
  const real = featuredProjects.filter((p) => p.real);
  const list = (real.length >= 4 ? real : [...real, ...featuredProjects.filter((p) => !p.real)]).slice(0, 8);
  if (!list.length) return null;

  return (
    <RailScroller
      count={list.length + 1}
      header={
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
          <SplitHeading className="max-w-[14ch] text-display-l text-fg md:max-w-none">Proof, not promises.</SplitHeading>
          <p className="max-w-[34ch] text-[0.9375rem] leading-relaxed text-fg-3 md:pb-2 md:text-right">
            Real client work: brands, websites, CRMs and packaging from Kerala to the Gulf.
          </p>
        </div>
      }
    >
      {list.map((p) => (
        <RailCard key={p.slug} project={p} />
      ))}
      <EndTile />
    </RailScroller>
  );
}
