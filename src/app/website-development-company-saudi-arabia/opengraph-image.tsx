/**
 * /website-development-company-saudi-arabia share card: the page's title beside a flat tile in the web pillar's colour with the country as its
 * word (src/components/og/pageCard.tsx gccCard; bundled Poppins, no network at build). Its path is in SEGMENT_OG.
 */
import { gccAlt, gccCard } from "@/components/og/pageCard";

const SLUG = "website-development-company-saudi-arabia";

export const alt = gccAlt(SLUG);
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return gccCard(SLUG);
}
