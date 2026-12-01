/**
 * /social-media-portfolio: the social media portfolio, a landing page and slides (founder, 1 Dec 2026). Content in
 * src/content/portfolios/social.ts; layout and schema in <PortfolioPage> (src/components/portfolio).
 */
import type { Metadata } from "next";
import { PortfolioPage, portfolioMetadata } from "@/components/portfolio/PortfolioPage";

const SLUG = "social-media-portfolio";

export const metadata: Metadata = portfolioMetadata(SLUG);

export default function Page() {
  return <PortfolioPage slug={SLUG} />;
}
