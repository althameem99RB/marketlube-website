/**
 * Which case studies the site may link to. One switch for ZAJEL.
 *
 * ZAJEL's page tells the real engagement (30 Sep 2026: the customs portal,
 * the app, the new website, the AI film, SEO and IT support, with real
 * screens). The founder approved publication on 30 Sep 2026, so its entry
 * carries `zajelPermission: true` and ZAJEL is linked like every other
 * study. Setting it back to false drops ZAJEL from every card, rail, hub,
 * proof block and "next story" link on the live marketlube.in (IS_LIVE),
 * while the review copy and previews keep it.
 *
 * Not covered here, on purpose: the AI film credit "For ZAJEL" on
 * /ai-videos and the AI video pillar. The brand is on screen in that film,
 * and the founder approved the credit (FOUNDER-CHECKLIST B18).
 *
 * The flag is read through an optional field, so this compiles whether or
 * not the content group has added it yet. A missing flag means no
 * permission. Server only (IS_LIVE): never import this from a "use client"
 * module.
 */
import { caseStudies, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { IS_LIVE } from "@/lib/env";

type WithPermission = CaseStudy & { zajelPermission?: boolean };

const zajel = getCaseStudy("zajel") as WithPermission | undefined;

/** false on the live site until ZAJEL's written permission is recorded */
export const ZAJEL_LINKABLE: boolean = !IS_LIVE || zajel?.zajelPermission === true;

export function isCaseStudyLinkable(slug: string): boolean {
  return slug !== "zajel" || ZAJEL_LINKABLE;
}

/** caseStudies in display order, minus any the live site may not link to */
export const linkableCaseStudies: CaseStudy[] = caseStudies.filter((c) => isCaseStudyLinkable(c.slug));
