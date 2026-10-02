/**
 * Portfolio index — real work first, then placeholder concepts.
 * Helpers keep pages free of filtering logic.
 *
 * "Concept projects do not ship to production" (SEO-PRACTICES §5.2, BRIEF
 * A1): on the live site `projects` is real work only, so every helper below,
 * /work, /work/[slug], related rails and the industry and market proof blocks
 * drop the concepts in one place. The review copy, previews and `next dev`
 * keep them so the design can still be judged. Server-only in practice
 * (IS_LIVE): never import this into a "use client" module.
 *
 * Every real project is on both copies: no project is held back from the
 * live site (founder, 1 Oct 2026: "dont hold from launch for furnix, no
 * projects need hold back"), so never filter real work by a hold here.
 */
import type { IndustrySlug, Market, Project, ProjectCategory, ServiceSlug } from "@/content/types";
import { realProjects } from "@/content/projects/real";
import { conceptProjectsA } from "@/content/projects/concepts-a";
import { conceptProjectsB } from "@/content/projects/concepts-b";
import { IS_LIVE } from "@/lib/env";

export const projects: Project[] = IS_LIVE ? realProjects : [...realProjects, ...conceptProjectsA, ...conceptProjectsB];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsByCategory(category: ProjectCategory) {
  return projects.filter((p) => p.categories.includes(category));
}

export function projectsByService(service: ServiceSlug) {
  return projects.filter((p) => p.services.includes(service));
}

/**
 * The project's industry for proof and labels: undefined while it is an
 * unconfirmed closest fit (`industryUnconfirmed`), so a finance CRM never
 * shows up as retail proof. Same on review and live: it's a fact, not a
 * placeholder.
 */
export function projectIndustry(p: Pick<Project, "industry" | "industryUnconfirmed">): IndustrySlug | undefined {
  return p.industryUnconfirmed ? undefined : p.industry;
}

/**
 * The year to show and to emit as CreativeWork `dateCreated`. On the live
 * site only a confirmed year (`yearVerified`, PRACTICES §3 "real dates
 * only"); the review copy and previews keep the estimate so the design can
 * be judged. Callers omit the year chip / dateCreated when undefined.
 */
export function projectYear(p: Pick<Project, "year" | "yearVerified">): number | undefined {
  return IS_LIVE && !p.yearVerified ? undefined : p.year;
}

export function projectsByIndustry(industry: IndustrySlug) {
  return projects.filter((p) => projectIndustry(p) === industry);
}

export function projectsByMarket(markets: Market[]) {
  return projects.filter((p) => markets.includes(p.market));
}

export const featuredProjects = projects.filter((p) => p.featured);

/** Same industry or shared services, excluding itself; real work first */
export function relatedProjects(project: Project, count = 3) {
  const own = projectIndustry(project);
  const score = (p: Project) =>
    (own && projectIndustry(p) === own ? 2 : 0) +
    p.services.filter((s) => project.services.includes(s)).length +
    (p.real ? 0.5 : 0);
  return projects
    .filter((p) => p.slug !== project.slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, count);
}
