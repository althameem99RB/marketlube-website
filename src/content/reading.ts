/**
 * Related reading, hand-picked (SEO-V2 §5.1 #8c, 4 Oct 2026): the posts a
 * service page ("Read this before you brief us."), an industry page
 * ("Reading for … teams.") and the home page ("Field notes. No fluff.")
 * show, in this order. Every post was dated 29 Sep 2026, so the old
 * newest-first pick fell back to A to Z by title: the CRM page showed none
 * of its three CRM posts, the SEO page neither the map-pack guide nor the
 * GEO guide.
 *
 * Each list has two parts:
 * - `picks`: the end state, three or four posts, the most useful for that
 *   buyer first. Wave 1 and wave 2 posts are listed ahead of their day, as
 *   the wave 2 plan sets out (docs/research/content-wave-2-plan.md §8.2 and
 *   §9.3; where only one new post joins a list of three, the older pick the
 *   plan would drop stays fourth).
 * - `fallbacks`: the posts the page listed before waves 1 and 2 (live posts
 *   that cover its work), minus any already in `picks`. They fill the list
 *   while its scheduled picks wait for their day.
 * The picker (postsForService, postsForIndustry, postsForHome in
 * src/lib/blog.ts) skips every post that is not public yet (src/lib/
 * publish.ts: 09:00 IST on its date) and shows the public picks in order,
 * then the public fallbacks, up to as many posts as the list has picks
 * (four, or three on the home page and the lists of three). So no page
 * drops below three while posts are scheduled, and on each pick's day it
 * takes its place and the last fallback steps out; once every pick is live,
 * each page shows exactly its picks.
 *
 * - Each slug is a file in src/content/blog without ".md", or a planned post
 *   with no file yet (a /blog/ route in scripts/routes.json; push 25), which
 *   waits as a scheduled one does. Any other slug, in `picks` or
 *   `fallbacks`, fails the build (src/lib/blog.ts), so a renamed post can't
 *   silently drop out; the SEO lint notes the planned picks still unwritten.
 * - A page with no entry (IT support: no post covers it yet; SaaS explainer
 *   videos, whose one post so far, V1
 *   saas-explainer-video-examples, names it in its frontmatter and shows
 *   there from its day, 11 Nov 2026) shows the posts whose frontmatter names
 *   it, those that name it first ahead, or no reading section when none does.
 * - Only posts that really cover the page's work. Until "AI video ads or a
 *   real shoot?" goes live, the AI video page reads the short-form, festive
 *   and UAE creative guides behind the films it makes.
 * - Buyer pages under an industry (push 23: /industries/education/
 *   study-abroad-consultancies) read `segments`, keyed "industry/buyer"
 *   (postsForSegment); one without a list shows its industry's.
 */
import type { IndustrySlug, SegmentSlug, ServiceSlug } from "@/content/types";

/** A post's slug: its file name in src/content/blog, without ".md" */
type PostSlug = string;

export type ReadingList = {
  /** The end state, in order: the page shows at most this many posts */
  picks: readonly PostSlug[];
  /** Shown after the public picks while some picks are not public yet */
  fallbacks?: readonly PostSlug[];
};

/** A buyer page's key in `segments`: "education/study-abroad-consultancies" */
export type SegmentKey = `${IndustrySlug}/${SegmentSlug}`;

export const reading: {
  services: Partial<Record<ServiceSlug, ReadingList>>;
  industries: Partial<Record<IndustrySlug, ReadingList>>;
  segments: Partial<Record<SegmentKey, ReadingList>>;
  home: ReadingList;
} = {
  services: {
    // consultant release (spec §7.11): CP6 and CP7 lead from their days (10 and 12 Oct 2026); push 24b (SpiderWorks
    // plan 24b-10): A9, the cost per lead benchmarks with three of our education accounts, is the fifth pick
    "performance-marketing": {
      picks: ["meta-ads-budget-per-day", "meta-ads-audit-checklist", "meta-ads-vs-google-ads-kerala", "meta-ads-updates", "cost-per-lead-benchmarks-india-uae"],
      fallbacks: ["offline-conversion-tracking", "click-to-whatsapp-ads-guide"],
    },
    "social-media-marketing": {
      picks: ["hotel-social-media-marketing", "instagram-marketing-restaurants-kerala", "short-form-video-formats-gulf", "ramadan-marketing-strategy"],
    },
    seo: {
      picks: ["local-seo-calicut-google-map-pack", "generative-engine-optimization-guide", "seo-for-educational-institutions", "how-to-choose-digital-marketing-agency"],
    },
    branding: {
      picks: ["branding-cost-india", "brand-guidelines-examples", "rebrand-vs-refresh", "packaging-design-kerala-gulf"],
    },
    // wave 3 (plan §5 item 10, 7 Oct 2026): the cost, label and process guides lead; A23, C20 and A3 step back
    "packaging-design": {
      picks: ["packaging-design-cost-india", "fssai-labelling-requirements", "product-label-design", "packaging-design-process"],
      fallbacks: ["packaging-design-kerala-gulf", "how-to-start-a-food-brand", "branding-cost-india", "rebrand-vs-refresh"],
    },
    "video-production": {
      picks: ["corporate-video-ideas-kerala-businesses", "real-estate-video-marketing", "short-form-video-formats-gulf", "instagram-marketing-restaurants-kerala"],
      fallbacks: ["jewellery-wedding-season-marketing"],
    },
    "ai-video-production": {
      // 27 Oct 2026: the Tagus process post (AF1) second, after the AI-or-shoot guide
      picks: ["ai-video-ads-vs-shoot", "ai-video-production-process", "short-form-video-formats-gulf", "corporate-video-ideas-kerala-businesses"],
      fallbacks: ["indian-brands-launch-uae"],
    },
    // wave 3 (plan §6.4 item 6): the redesign checklist and the maintenance guide join the cost guide; W7 and
    // W10 (logistics sites, corporate site examples) take the last two places once zajel.com's fixes let them ship
    "web-development": {
      picks: ["website-development-cost-kerala", "website-redesign-seo-checklist", "website-maintenance-cost-india", "landing-page-checklist"],
      fallbacks: ["arabic-english-website-design", "shopify-vs-woocommerce-india", "generative-engine-optimization-guide"],
    },
    // wave 3: the e-commerce packaging guide takes A13's place
    "ecommerce-development": {
      picks: ["shopify-vs-woocommerce-india", "how-to-start-a-food-brand", "website-development-cost-kerala", "ecommerce-packaging-design"],
      fallbacks: ["indian-brands-launch-uae"],
    },
    "ui-ux-design": {
      picks: ["pwa-vs-native-app", "arabic-english-website-design", "website-development-cost-kerala", "zoho-crm-vs-custom-crm"],
      fallbacks: ["shopify-vs-woocommerce-india"],
    },
    // consultant release (spec §7.11): CP8 leads from its day (16 Oct 2026)
    "crm-development": {
      picks: ["crm-implementation", "scalable-crm-lessons-xale", "ai-in-crm", "zoho-crm-vs-custom-crm"],
      fallbacks: ["whatsapp-ai-chatbot-business", "whatsapp-crm-guide", "real-estate-crm-kerala"],
    },
    // release 16 (AI plan §1.3): the AI-in-ERP guide takes the agents guide's place, which moves to the AI
    // automation page now that it is live (critique §15 kept it here only until then)
    "custom-software-development": {
      picks: ["custom-software-development-cost-india", "ai-in-erp", "custom-erp-vs-odoo-zoho", "how-to-choose-software-development-company"],
      fallbacks: ["zoho-crm-vs-custom-crm", "whatsapp-crm-guide", "real-estate-crm-kerala"],
    },
    // release 16: agents (C6), LLM integration (C8), AI in CRM (C1) and this page's own cost guide (N3, 12 Nov
    // 2026); AI in ERP (C7, the software page's pick) and the live WhatsApp guides fill the list while those
    // wait for their day (10 Oct to 12 Nov 2026)
    // consultant release (spec §7.11): CP1 leads from its day (15 Oct 2026)
    "ai-automation": {
      picks: ["how-to-use-ai-in-business-operations", "ai-agents-for-business", "llm-integration-guide", "ai-automation-cost-india"],
      fallbacks: ["ai-in-crm", "ai-in-erp", "whatsapp-crm-guide", "click-to-whatsapp-ads-guide", "whatsapp-ai-chatbot-business"],
    },
    // push 25 (IT plan §17.1): B14's custom-or-Odoo decision, IT3's Odoo prices (23 Oct 2026), IT2's roll-out guide
    // (27 Oct 2026) and C7's AI in ERP; until IT3 and IT2 go public, the software cost guide and the UAE
    // e-invoicing guide fill the list
    "erp-development": {
      picks: ["custom-erp-vs-odoo-zoho", "odoo-pricing-india", "erp-implementation", "ai-in-erp"],
      fallbacks: ["custom-software-development-cost-india", "uae-e-invoicing"],
    },
    // push 25: IT1's app cost guide (20 Oct 2026), C10's native-or-web guide and B11's software cost guide; the
    // guide to choosing a software company fills the third place until IT1's day
    "app-development": {
      picks: ["app-development-cost-india", "pwa-vs-native-app", "custom-software-development-cost-india"],
      fallbacks: ["how-to-choose-software-development-company"],
    },
  },
  industries: {
    "real-estate": {
      picks: ["real-estate-video-marketing", "real-estate-crm-kerala", "how-to-target-nris-facebook-ads", "real-estate-lead-generation-dubai"],
      fallbacks: ["click-to-whatsapp-ads-guide", "cost-per-lead-benchmarks-india-uae"],
    },
    healthcare: {
      picks: ["clinic-marketing-kerala", "local-seo-calicut-google-map-pack", "cost-per-lead-benchmarks-india-uae"],
    },
    // E1, the education case studies, second (release 15 review, 4 Oct 2026): the founder's first post gets a
    // link from its industry page on its day, not only from E2 to E4 a month later; the plan's fourth pick
    // (§9.3), the click-to-WhatsApp guide, steps back to a fallback. 7 Oct 2026: E6, the coaching centre and
    // academy strategy, second (the page now names academies and coaching centres; academy-marketing-plan.md
    // §6), and the WhatsApp CRM guide steps back to a fallback. Push 23 (spec §2.1): E7, the guide for every kind
    // of institution, leads from its day (10 Oct 2026); E6, E1 and A18 follow, and C17 steps back to the first
    // fallback, so the list stays at four while E7 waits for its day
    education: {
      picks: ["digital-marketing-for-educational-institutions", "coaching-centre-marketing-strategy", "education-marketing-case-studies", "education-admission-marketing-kerala"],
      fallbacks: ["seo-for-educational-institutions", "whatsapp-crm-guide", "click-to-whatsapp-ads-guide", "cost-per-lead-benchmarks-india-uae"],
    },
    "restaurants-cafes": {
      picks: ["instagram-marketing-restaurants-kerala", "local-seo-calicut-google-map-pack", "short-form-video-formats-gulf", "ramadan-marketing-strategy"],
    },
    "hotels-tourism": {
      picks: ["resort-direct-bookings-kerala", "hotel-social-media-marketing", "local-seo-calicut-google-map-pack", "meta-ads-vs-google-ads-kerala"],
    },
    // wave 3: the e-commerce packaging guide takes the Meta updates post's place
    // consultant release (spec §7.11): CP2 leads from its day (13 Oct 2026)
    "retail-ecommerce": {
      picks: ["how-to-sell-fmcg-products-online", "how-to-start-a-food-brand", "shopify-vs-woocommerce-india", "ecommerce-packaging-design"],
      fallbacks: ["landing-page-checklist", "meta-ads-updates", "meta-ads-vs-google-ads-kerala", "indian-brands-launch-uae", "ramadan-marketing-strategy"],
    },
    jewellery: {
      picks: ["jewellery-wedding-season-marketing", "meta-ads-vs-google-ads-kerala", "local-seo-calicut-google-map-pack"],
    },
    "construction-interiors": {
      picks: ["real-estate-video-marketing", "real-estate-crm-kerala", "click-to-whatsapp-ads-guide", "real-estate-lead-generation-dubai"],
    },
    // car dealers: the seasonal table and the click-to-WhatsApp and cost guides name them
    automotive: {
      picks: ["meta-ads-vs-google-ads-kerala", "click-to-whatsapp-ads-guide", "digital-marketing-cost-kerala"],
    },
    "fashion-textiles": {
      picks: ["meta-ads-vs-google-ads-kerala", "short-form-video-formats-gulf", "indian-brands-launch-uae"],
    },
    // wave 3: the food packaging audit and the packaging cost guide lead
    "fmcg-food-brands": {
      picks: ["food-packaging-design", "packaging-design-cost-india", "fssai-labelling-requirements", "how-to-start-a-food-brand"],
      fallbacks: ["packaging-design-kerala-gulf", "brand-guidelines-examples", "branding-cost-india", "indian-brands-launch-uae", "shopify-vs-woocommerce-india"],
    },
    "beauty-wellness": {
      picks: ["clinic-marketing-kerala", "short-form-video-formats-gulf", "packaging-design-kerala-gulf"],
    },
  },
  // push 23 (spec §1.6): "Reading for consultancy teams." E2's strategy guide, E4's calendar and E5's
  // enquiry-to-admission routine, then A9's cost-per-lead ranges
  segments: {
    "education/study-abroad-consultancies": {
      picks: ["education-consultancy-marketing-strategy", "education-marketing-calendar-kerala", "convert-enquiries-into-admissions", "cost-per-lead-benchmarks-india-uae"],
    },
  },
  // what it costs, getting found in Calicut, and the 90-day plan for small Kerala businesses,
  // which takes the WhatsApp CRM guide's place on its day (plan §9.3)
  home: {
    picks: ["digital-marketing-cost-kerala", "local-seo-calicut-google-map-pack", "digital-marketing-small-business-kerala"],
    fallbacks: ["whatsapp-crm-guide"],
  },
};
