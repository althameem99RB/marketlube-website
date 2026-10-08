/**
 * Marketlube's own numbers as the pages print them. The projects number is
 * derived here from the portfolio data, and nowhere else: one projects
 * number site-wide (1 Oct 2026), on home, /about, the /work hero, llms.txt
 * and the JSON-LD.
 *
 * Projects = every card in /work's "Real work" grid (src/lib/portfolio.ts
 * countedEntries, work plan 2.3): each a page of real work, a project with
 * its own page, a case study (with the projects told inside it, such as
 * Bosq's films and the Skymark website), a brand book, or the AI films page.
 * Concept projects (review only) and the brand proposal never count. No
 * work is held back (founder, 1 Oct 2026), so the number is the same in the
 * LIVE and REVIEW builds. It is never typed anywhere (founder, 8 Oct 2026):
 * a new case study or brand book raises it by itself. The label ("Portfolio
 * projects") lives in site.ts and says what is counted.
 *
 * Server-only in practice: it imports the portfolio (projects, case studies,
 * brand studies), which must never ship to the browser, so no "use client"
 * module may import it (the SEO lint fails one that does). The SEO lint
 * recounts the portfolio from the data and from the build, and fails when
 * any page shows a different number.
 */
import { countedEntries } from "@/lib/portfolio";
import { SHOW_LEGACY_STATS, countableStats, legacyStats, type SiteStat } from "@/content/site";

/** The cards of /work's "Real work" grid, in grid order, the same list in both builds */
export const portfolioCards = countedEntries();

const [projectsLabel, ...countableRest] = countableStats;

/**
 * Marketlube's numbers in order: [0] projects, [1] brands, then two more
 * (since and services, or the legacy revenue and retention). The countable
 * projects figure is the portfolio count above.
 */
export const ownStats: readonly SiteStat[] = SHOW_LEGACY_STATS
  ? legacyStats
  : [{ ...projectsLabel, value: portfolioCards.length }, ...countableRest];

/** ownStats[0]: "39 portfolio projects" (or the legacy "59+ projects delivered") */
export const projectsStat: SiteStat = ownStats[0];
