/**
 * "Next project" teaser — the work-wall pairing: a flat block of the next
 * project's discipline colour carrying its name, beside its cover. One big
 * link so the portfolio reads as a loop. Hover (fine pointers): the cover
 * eases to 1.03 and the arrow nudges, both in ~200 ms. A project with a
 * `disclosure` (The Healthy Sugar Company) prints it under its tagline
 * (SpiderWorks plan 24b-6).
 */
import Link from "@/components/ui/IntentLink";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/content/types";
import { TileArt } from "@/app/work/_components/TileArt";
import { projectHref } from "@/app/work/_components/project-meta";
import { projectYear } from "@/content/projects";

export function NextProject({
  project,
  label,
  color,
  ink,
}: {
  project: Project;
  label: string;
  color: string;
  ink: string;
}) {
  return (
    <section aria-labelledby="next-project" className="border-t border-line">
      <div className="container-wide py-[var(--space-section-tight)]">
        <Link href={projectHref(project)} className="group/next grid gap-2 [outline-offset:6px] md:grid-cols-12 md:gap-3">
          <div
            className="flex min-h-[15rem] flex-col justify-between gap-8 rounded-[4px] p-5 md:col-span-5 md:min-h-[26rem] md:p-9"
            style={{ background: color, color: ink }}
          >
            <p className="flex items-center justify-between gap-4 text-[0.875rem] font-medium">
              <span>Next project</span>
              <span>
                {label}
                {projectYear(project) !== undefined && (
                  <>
                    {" · "}
                    <span className="tnum">{projectYear(project)}</span>
                  </>
                )}
                {!project.real && " · Concept"}
              </span>
            </p>
            <div>
              <h2
                id="next-project"
                className="text-[clamp(2.25rem,1.3rem+3.6vw,4.75rem)] font-semibold leading-[0.98] tracking-[-0.045em] [overflow-wrap:anywhere]"
              >
                {project.title}
              </h2>
              <p className="mt-3 max-w-[36ch] text-[0.9375rem] leading-snug md:text-[1.0625rem]">{project.tagline}</p>
              {/* a project's own line under its name wherever it shows (HSC's partner disclosure, 24b-6) */}
              {project.disclosure && <p className="mt-2 max-w-[36ch] text-[0.8125rem] leading-snug opacity-80">{project.disclosure}</p>}
              <span className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold">
                See the project
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-hover-move ease-hover group-hover/next:translate-x-1"
                />
              </span>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-[#11141c] md:col-span-7 md:aspect-auto">
            <div className="absolute inset-0 transition-transform duration-hover-move ease-hover group-hover/next:scale-[1.03]">
              <TileArt project={project} sizes="(min-width: 768px) 58vw, 100vw" />
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
