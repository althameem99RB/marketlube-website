/**
 * /digital-marketing-agency-kerala share card (PRACTICES §3, BRIEF B3): the
 * market page's title from content/locations beside a flat tile in the
 * market's colour. Renderer and fonts: src/components/og/pageCard.tsx
 * (bundled Poppins, no network at build).
 */
import { marketAlt, marketCard } from "@/components/og/pageCard";

const SLUG = "digital-marketing-agency-kerala";

export const alt = marketAlt(SLUG);
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return marketCard(SLUG);
}
