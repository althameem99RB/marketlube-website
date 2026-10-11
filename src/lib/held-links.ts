/** Site-wide lists and credits link only pages that pass their gate (SpiderWorks plan 24b-2, D53k; SEO-PRACTICES §5.2): a location page held out of Google shows as its plain name. Server only. */
import { locations } from "@/content/locations";
import { locationIndexable } from "@/lib/gates";

export function locationPathLinkable(href: string): boolean {
  const path = href.replace(/[#?].*$/, "");
  const loc = locations.find((l) => `/${l.slug}` === path);
  return !loc || locationIndexable(loc);
}
