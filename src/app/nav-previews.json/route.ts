/**
 * The menus' real work as one static JSON file (/nav-previews.json): the mega menu's previews
 * and the phone sheet's "Recent work". Kept out of every page's HTML and RSC payload (it was
 * about 3 KB gz on each first load); the header fetches it once, on the first menu intent
 * (pointer on the nav, focus on a trigger, the Menu button: Header.tsx loadNavData). Rotates
 * daily with the pages (layout.tsx revalidate).
 */
import { services } from "@/content/services";
import { serviceIndexable } from "@/lib/gates";
import { navPreviews, recentWork } from "@/lib/work-slides";

export const dynamic = "force-static";
export const revalidate = 86400;

export function GET() {
  // the nav's services: gated ones stay out (app development until 2 shipped apps, BRIEF A11)
  const previews = navPreviews(services.filter(serviceIndexable).map((sv) => sv.slug));
  return Response.json({ previews, recent: recentWork() });
}
