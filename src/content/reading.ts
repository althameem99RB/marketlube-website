/**
 * Related reading, hand-picked (SEO-V2 §5.1 #8c, 4 Oct 2026): the posts a
 * service page ("Read this before you brief us."), an industry page
 * ("Reading for … teams.") and the home page ("Field notes. No fluff.")
 * show, in this order. Every post was dated 29 Sep 2026, so the old
 * newest-first pick fell back to A to Z by title: the CRM page showed none
 * of its three CRM posts, the SEO page neither the map-pack guide nor the
 * GEO guide.
 *
 * - Three posts per service page (its grid is three across) and on the home
 *   page (one lead post and two rows); three or four per industry page (a
 *   list). The most useful post for that buyer comes first.
 * - Each slug is a file in src/content/blog without ".md". A slug with no
 *   post fails the build (src/lib/blog.ts), so a renamed post can't
 *   silently drop out.
 * - A page with no entry (IT support and app development: no post covers
 *   them yet) shows the posts whose frontmatter names it, those that name
 *   it first ahead, or no reading section when none does.
 * - Only posts that really cover the page's work: no post is about AI video
 *   yet (SEO-V2 §5.4 #2 plans "AI video or a shoot?"), so that page reads
 *   the short-form, festive and UAE creative guides behind the films it
 *   makes.
 */
import type { IndustrySlug, ServiceSlug } from "@/content/types";

/** A post's slug: its file name in src/content/blog, without ".md" */
type PostSlug = string;

export const reading: {
  services: Partial<Record<ServiceSlug, readonly PostSlug[]>>;
  industries: Partial<Record<IndustrySlug, readonly PostSlug[]>>;
  home: readonly PostSlug[];
} = {
  services: {
    "performance-marketing": ["meta-ads-vs-google-ads-kerala", "cost-per-lead-benchmarks-india-uae", "click-to-whatsapp-ads-guide"],
    "social-media-marketing": ["instagram-marketing-restaurants-kerala", "short-form-video-formats-gulf", "ramadan-marketing-strategy"],
    seo: ["local-seo-calicut-google-map-pack", "generative-engine-optimization-guide", "how-to-choose-digital-marketing-agency"],
    branding: ["branding-cost-india", "rebrand-vs-refresh", "packaging-design-kerala-gulf"],
    "packaging-design": ["packaging-design-kerala-gulf", "branding-cost-india", "rebrand-vs-refresh"],
    "video-production": ["short-form-video-formats-gulf", "instagram-marketing-restaurants-kerala", "jewellery-wedding-season-marketing"],
    "ai-video-production": ["short-form-video-formats-gulf", "ramadan-marketing-strategy", "indian-brands-launch-uae"],
    "web-development": ["website-development-cost-kerala", "shopify-vs-woocommerce-india", "generative-engine-optimization-guide"],
    "ecommerce-development": ["shopify-vs-woocommerce-india", "website-development-cost-kerala", "indian-brands-launch-uae"],
    "ui-ux-design": ["website-development-cost-kerala", "zoho-crm-vs-custom-crm", "shopify-vs-woocommerce-india"],
    "crm-development": ["scalable-crm-lessons-xale", "whatsapp-crm-guide", "zoho-crm-vs-custom-crm", "real-estate-crm-kerala"],
    "custom-software-development": ["custom-software-development-cost-india", "custom-erp-vs-odoo-zoho", "scalable-crm-lessons-xale", "zoho-crm-vs-custom-crm"],
  },
  industries: {
    "real-estate": ["real-estate-crm-kerala", "real-estate-lead-generation-dubai", "click-to-whatsapp-ads-guide", "cost-per-lead-benchmarks-india-uae"],
    healthcare: ["clinic-marketing-kerala", "local-seo-calicut-google-map-pack", "cost-per-lead-benchmarks-india-uae"],
    education: ["education-admission-marketing-kerala", "whatsapp-crm-guide", "cost-per-lead-benchmarks-india-uae", "click-to-whatsapp-ads-guide"],
    "restaurants-cafes": ["instagram-marketing-restaurants-kerala", "local-seo-calicut-google-map-pack", "short-form-video-formats-gulf", "ramadan-marketing-strategy"],
    "hotels-tourism": ["resort-direct-bookings-kerala", "local-seo-calicut-google-map-pack", "meta-ads-vs-google-ads-kerala"],
    "retail-ecommerce": ["shopify-vs-woocommerce-india", "meta-ads-vs-google-ads-kerala", "indian-brands-launch-uae", "ramadan-marketing-strategy"],
    jewellery: ["jewellery-wedding-season-marketing", "meta-ads-vs-google-ads-kerala", "local-seo-calicut-google-map-pack"],
    "construction-interiors": ["real-estate-crm-kerala", "real-estate-lead-generation-dubai", "click-to-whatsapp-ads-guide"],
    // car dealers: the seasonal table and the click-to-WhatsApp and cost guides name them
    automotive: ["meta-ads-vs-google-ads-kerala", "click-to-whatsapp-ads-guide", "digital-marketing-cost-kerala"],
    "fashion-textiles": ["meta-ads-vs-google-ads-kerala", "short-form-video-formats-gulf", "indian-brands-launch-uae"],
    "fmcg-food-brands": ["packaging-design-kerala-gulf", "branding-cost-india", "indian-brands-launch-uae", "shopify-vs-woocommerce-india"],
    "beauty-wellness": ["clinic-marketing-kerala", "short-form-video-formats-gulf", "packaging-design-kerala-gulf"],
  },
  // the two featured guides (what it costs, keeping every lead) and getting found in Calicut
  home: ["digital-marketing-cost-kerala", "local-seo-calicut-google-map-pack", "whatsapp-crm-guide"],
};
