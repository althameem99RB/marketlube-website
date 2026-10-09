/**
 * /pricing's title, H1 and meta description (SEO-KEYWORDS §1.1; IT plan
 * §5.11), shared by the page and its share card. The two figures in the
 * description come from src/content/prices.ts.
 */
import { getPrice } from "@/content/prices";
import { lakh } from "@/lib/price";

/** SEO-KEYWORDS §1.1, verbatim (46; renders 59 with " | Marketlube"); no "cost" (the cost posts own it) */
export const PRICING_TITLE = "Website Packages and Software Prices in Kerala";
export const PRICING_H1 = "Website packages and software prices in Kerala";
/** 140 to 160 characters */
export const PRICING_DESCRIPTION = `Website packages and software prices in Kerala: business websites from ${lakh(getPrice("web-site").from.inr)} and apps from ${lakh(getPrice("app").from.inr)}, from the team that built zajel.com. See what's included.`;
