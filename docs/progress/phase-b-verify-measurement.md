# Phase B: measurement verifier (read-only on src), 30 Sep 2026 01:10–01:35

Read in full first: SEO-BUILD-BRIEF, SEO-EXECUTION-PLAN, SEO-KEYWORDS, SEO-PRACTICES, SEO-AUDIT-REPORT, SEO-BLOG-PLAN, BUILD-GUIDE, FOUNDER-CHECKLIST (Phase B), PENDING-FROM-FOUNDER.

Builds used: `scratchpad/mv-live` (identical to repo src at 01:10; VERCEL_ENV=production, NEXT_PUBLIC_GA4_ID=G-TEST12345, NEXT_PUBLIC_CLARITY_ID=mltest1234; `next build` complete, only the known /ai-videos seo-lint failure) on :3298; `hv-live` (live, no IDs, identical src) on :3292; dev :3111. marketlube.in mapped with Chrome --host-resolver-rules. Script: `scratchpad/pw/mv-measure.js`, Lighthouse `scratchpad/pw/mv-lh.mjs`, logs `scratchpad/mv/`.

## Holds
- IDs unset (live build + dev): no banner, no "Cookie settings", 0 analytics requests on /, /contact, /services/seo; first-touch attribution still stored (sessionStorage only).
- IDs set: 0 tag requests and no cookies before consent; banner after idle; Accept (keyboard Enter) → gtag.js + Clarity tag, consent default {analytics granted; ad_storage, ad_user_data, ad_personalization denied} before config, GA4 hit gcs=G101; Decline → nothing loads (nav + reload), choice remembered; non-canonical host → nothing, no attrib.
- dataLayer events from real clicks: whatsapp_click, call_click, email_click (link_location); form success → generate_lead {market, services, budget}.
- Lead payload: utm_*, referrer, landing (first touch), page, market. Route without RESEND_API_KEY → 503 "unavailable" + WhatsApp/email fallback (CONTACT_DEV_ECHO ignored in production). Register webhook row: id, time, market, services, budget, attribution (unknown keys stripped), emailed:false. `[lead]` log has no PII.
- Privacy policy: DPDP Act 2023 + UAE PDPL consent basis; GA4, Clarity, Resend, lead register, retention listed.
- Banner JS: consent + analytics modules 6.0 KB raw / 2.4 KB gz (banner alone 1.2 KB gz). Reduced motion → transition none. Buttons 44 px. CLS 0 (PerformanceObserver and Lighthouse).
- Lighthouse mobile /, same build: banner 84/85/85/85 vs no banner 85/85; LCP 4.2 s (element = hero capsule <p>, observed 185 ms), TBT 20 ms, CLS 0. Phase A: 85–86. No regression.

## Fails (patches in the verifier report)
1. Withdrawal: after Accept → "Cookie settings" → Decline, same tab with client-side navigation, GA4 still sent `en=whatsapp_click gcs=G100`; _ga cookies stay. Privacy says "withdrawing stops the analytics from then on". (seo-infra, AnalyticsClient.tsx)
2. Blog share-to-WhatsApp (`wa.me/?text=`) fires whatsapp_click (inflates the lead proxy). (seo-infra, AnalyticsClient.tsx)
3. Banner covers primary CTAs on phones/tablets: 390×844 and 375×667 and 360×740 home "Start a project" + "See our work"; /contact Call/Email/WhatsApp rows; 768×1024 home CTAs; also 1440×900 /contact WhatsApp row. (seo-infra, ConsentBanner.tsx)
4. Keyboard: banner is the 184th Tab stop on / (rendered after the footer); focus drops to <body> after a choice. (seo-infra, layout.tsx)
5. Privacy policy omits images.unsplash.com, which live pages load directly (/ 99 URLs, /about, /careers, /services/seo, /contact). (pages-people, privacy-policy/page.tsx)
