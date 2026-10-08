/**
 * /web-design-company-calicut share card (PRACTICES §3, BRIEF B3): the page's
 * title from content/city-pages beside a flat tile in the web pillar's colour
 * with the city as its word. Renderer and fonts: src/components/og/pageCard.tsx
 * (bundled Poppins, no network at build). Its path is in SEGMENT_OG
 * (src/lib/seo.ts), so this file, not the default card, is the og:image.
 */
import { cityAlt, cityCard } from "@/components/og/pageCard";

const SLUG = "web-design-company-calicut";

export const alt = cityAlt(SLUG);
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return cityCard(SLUG);
}
