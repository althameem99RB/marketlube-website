/**
 * /branding-portfolio: the branding portfolio, a landing page and slides (founder, 1 Dec 2026). Content in
 * src/content/portfolios/branding.ts; layout and schema in <PortfolioPage> (src/components/portfolio).
 */
import type { Metadata } from "next";
import { PortfolioPage, portfolioMetadata } from "@/components/portfolio/PortfolioPage";

const SLUG = "branding-portfolio";

export const metadata: Metadata = portfolioMetadata(SLUG);

export default function Page() {
  return <PortfolioPage slug={SLUG} />;
}
