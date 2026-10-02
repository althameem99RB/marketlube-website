/**
 * An industry's real work for a picture tile, newest first with a fresh
 * head rotating daily (src/lib/work-slides.ts), so a new project, brand
 * study, AI film or case-study still for that industry shows up on its tile
 * with no change (founder, 30 Sep 2026: the sections showed our old work).
 * Server only (work-slides reads the build's content gates). An industry
 * with no real work gets an empty list: its tile keeps industry-look's
 * picture (a placeholder photo, never captioned as ours) or its colour.
 */
import type { IndustrySlug } from "@/content/types";
import type { LayerSlide } from "@/components/work-slider/relay";
import { freshLead, slides, toClient } from "@/lib/work-slides";

/**
 * Up to `max` pieces for one industry's tile, with no alt text: the tile is a link that names
 * its industry, so its pictures are decorative (RelayFrame `decorative`; spec 2.4). `leads`
 * collects the clients the tiles before it open on, so tiles side by side never open on the
 * same client.
 */
export function industryWork(
  slug: IndustrySlug,
  { salt, max = 6, leads }: { salt: string; max?: number; leads?: Set<string> },
): LayerSlide[] {
  let list = slides({ industries: [slug] }, { salt: `${salt}:${slug}`, head: 1, max, perClient: 2 });
  if (leads) list = freshLead(list, leads);
  return list.map((s) => toClient(s, { href: false, ratio: false, alt: false }));
}
