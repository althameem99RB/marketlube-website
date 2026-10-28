/**
 * /coaching-centre-website-design share card: the page's title beside a flat tile in the web pillar's colour with the industry as its word
 * (src/components/og/pageCard.tsx industryWebCard; bundled Poppins, no network at build). Its path is in SEGMENT_OG.
 */
import { industryWebAlt, industryWebCard } from "@/components/og/pageCard";

const SLUG = "coaching-centre-website-design";

export const alt = industryWebAlt(SLUG);
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return industryWebCard(SLUG);
}
