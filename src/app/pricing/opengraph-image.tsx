/**
 * /pricing share card (PRACTICES §3; IT plan §8.10: a page card): the
 * page's title beside a flat tile in the Build pillar's cyan with "prices"
 * as its word. Renderer and fonts: src/components/og/pageCard.tsx (bundled
 * Poppins, no network at build). Its path is in SEGMENT_OG (src/lib/seo.ts),
 * so this file, not the default card, is the og:image. No figures on the
 * card: a price change never leaves a stale picture behind.
 */
import { renderPageCard } from "@/components/og/pageCard";
import { PRICING_TITLE } from "./copy";

export const alt = `${PRICING_TITLE}: Marketlube's starting prices for India and the Gulf, from Calicut`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return renderPageCard({
    title: PRICING_TITLE,
    label: "Prices · Build",
    word: "prices",
    tile: { bg: "#4cc9ff", fg: "#0b0d12" },
    path: "/pricing",
  });
}
