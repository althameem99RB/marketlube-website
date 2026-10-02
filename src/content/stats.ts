/**
 * Marketlube's own numbers as the pages print them. The projects number is
 * derived here from the portfolio data, and nowhere else: one projects
 * number site-wide (1 Oct 2026), on home, /about, the /work hero, llms.txt
 * and the JSON-LD.
 *
 * Projects = every real project in the /work portfolio, the tiles of its
 * "Real work" grid: each has a /work page, or a case study for the three
 * whose story lives there (Bosq, Clarix, Xale). Concept projects are
 * review-only and never count. No project is held back (founder, 1 Oct
 * 2026: "dont hold from launch for furnix, no projects need hold back"), so
 * Furnixr counts like every other real project and the number is the same
 * in the LIVE and REVIEW builds. The label ("Portfolio projects") lives in
 * site.ts and says what is counted.
 *
 * Server-only in practice: it imports the whole project list, which must
 * never ship to the browser, so no "use client" module may import it (the
 * SEO lint fails one that does). site.ts, which client modules do import,
 * keeps the same number as a plain literal for the modules that still read
 * site.stats. The SEO lint recounts the portfolio from the data and from
 * the build, and fails when site.ts or any page shows a different number.
 */
import { realProjects } from "@/content/projects/real";
import { SHOW_LEGACY_STATS, countableStats, legacyStats, type SiteStat } from "@/content/site";

/** The real projects the /work portfolio shows, the same list in both builds */
export const portfolioProjects = realProjects.filter((p) => p.real === true);

const [countableProjects, ...countableRest] = countableStats;

/**
 * Marketlube's numbers in site.stats order: [0] projects, [1] brands, then
 * two more (since and services, or the legacy revenue and retention). The
 * countable projects figure is the portfolio count above.
 */
export const ownStats: readonly SiteStat[] = SHOW_LEGACY_STATS
  ? legacyStats
  : [{ ...countableProjects, value: portfolioProjects.length }, ...countableRest];

/** ownStats[0]: "26 portfolio projects" (or the legacy "59+ projects delivered") */
export const projectsStat: SiteStat = ownStats[0];
