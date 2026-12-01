/**
 * The category portfolios, in the order they are listed to each other (after "Websites", which is /website-portfolio
 * and keeps its own files). A route per portfolio: src/app/<slug>/page.tsx; each joins the sitemap through
 * src/lib/indexable.ts and needs its row in docs/SEO-KEYWORDS.md and scripts/routes.json.
 */
import { aiVideoPortfolio } from "./ai-video";
import { brandingPortfolio } from "./branding";
import { crmSoftwarePortfolio } from "./crm-software";
import { motionPortfolio } from "./motion";
import { performancePortfolio } from "./performance";
import { seoPortfolio } from "./seo";
import { socialPortfolio } from "./social";
import type { Portfolio } from "./types";
import { videoPortfolio } from "./video";

export const portfolios: Portfolio[] = [
  brandingPortfolio,
  crmSoftwarePortfolio,
  videoPortfolio,
  aiVideoPortfolio,
  motionPortfolio,
  socialPortfolio,
  performancePortfolio,
  seoPortfolio,
];

export function getPortfolio(slug: string): Portfolio | undefined {
  return portfolios.find((p) => p.slug === slug);
}
