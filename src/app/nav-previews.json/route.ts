/**
 * The menus' real work as one static JSON file (/nav-previews.json): the mega menu's sliders
 * (up to 8 pieces per service and industry, plus each menu's idle slider of recent work) and
 * the phone sheet's "Recent work". Kept out of every page's HTML and RSC payload (about 4 KB
 * gz); the header fetches it once, on the first menu intent (pointer on the nav, focus on a
 * trigger, the Menu button: Header.tsx loadNavData). Rotates daily with the pages (layout.tsx
 * revalidate).
 *
 * A landscape piece the menu's 4:5 frame shows whole carries its mat: its own top and bottom
 * edge colours, sampled once per picture by scripts/agent-tools/nav-preview-colors.mjs (the
 * table it writes is read here, on the server only), so the bands above and below it continue
 * the picture. A piece the script has not sampled yet keeps the frame's own colour.
 */
import { services } from "@/content/services";
import type { IndustrySlug } from "@/content/types";
import { industryIndexable, serviceIndexable } from "@/lib/gates";
import { navPreviews, recentWork } from "@/lib/work-slides";
import { WHOLE_OVER, type NavSlide } from "@/components/layout/navTypes";
import mats from "@/components/layout/nav-preview-colors.json";

export const dynamic = "force-static";
export const revalidate = 86400;

const MAT: Readonly<Record<string, string>> = mats.colors;

/** [src, title, cat, href, ratio, focus] → the same with its mat when the frame shows it whole */
function withMat(row: NavSlide): NavSlide {
  const [src, title, cat, href, ratio, focus] = row;
  const mat = ratio && ratio > WHOLE_OVER ? MAT[src] : undefined;
  return mat ? [src, title, cat, href, ratio, focus ?? "", mat] : row;
}

export function GET() {
  // the nav's services: gated ones stay out (app development until 2 shipped apps, BRIEF A11)
  const previews = navPreviews(services.filter(serviceIndexable).map((sv) => sv.slug));
  // and only the industries the menus list: a held industry page never rides in this file either (SpiderWorks plan
  // 24b-2, D53k; push 24b verify round 1 found the healthcare and jewellery word cards here). The menus look up the
  // gated rows only.
  const industries = Object.fromEntries(
    Object.entries(previews.industries).filter(([slug]) => industryIndexable(slug as IndustrySlug)),
  );
  return Response.json({ previews: { ...previews, industries, slides: previews.slides.map(withMat) }, recent: recentWork() });
}
