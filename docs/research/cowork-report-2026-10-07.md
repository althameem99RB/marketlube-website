# Cowork check-up, 7 Oct 2026 (17:10 IST): what matters for the build

Source: Claude Cowork in the founder's signed-in Chrome (prompt docs/prompts/cowork-checkup-2026-10-07.md). Data copied from each tool's screen on 7 Oct 2026.

## Search Console (sc-domain:marketlube.in, althameem99@gmail.com)
- Sitemap index resubmitted: Success, 117 discovered (blog child last read with 33; live has 70). Cowork also submitted sitemap-blog.xml on its own: 70 discovered.
- **Homepage in sitemap-pages.xml is `https://marketlube.in` (no slash)**; URL Inspection of `https://marketlube.in/` says "No referring sitemaps detected". Emit `https://marketlube.in/`.
- Pages report (data of 4 Oct): 34 indexed, 84 not indexed: 74 "Discovered, currently not indexed" (most service pages, most /work pages, many posts, both person pages), 7 "Crawled, currently not indexed" (/case-studies/branding/damascas, /terms, /industries/retail-ecommerce, /case-studies/branding/ynad-mount-resort, /case-studies/branding, and **accounts.marketlube.in/capital and /balance-sheet**), 2 redirects (http), 1 duplicate (the homepage, resolving: Google now selects https://marketlube.in/).
- Request indexing done for 12 URLs (home, packaging, web, ai-automation, saas-explainer-videos, ai-video-production, custom-software-development, crm-development, the Kerala page, B5, C21, Clarix).
- **Internal links:** /services/saas-explainer-videos showed "Referring page: None detected"; /services/ai-automation only /industries/construction-interiors and /work?type=ui-ux. Many service pages' only referrer is /case-studies/branding or the sitemap.
- Performance since 2 Oct: 19 clicks, 331 impressions, CTR 5.7%, position 9.7. Brand queries lead ("marketlube" 1.4, "xale crm" 4.2, "reelsbuddy" 4.1). Packaging: "packaging design kerala" 27, "packaging design services in kadayanallur" 25. Video: "video production company in calicut" 19.5.
- Enhancements: Breadcrumbs only (17 valid). No video reports: /ai-videos and /services/saas-explainer-videos carry VideoObject but aren't crawled yet; **add video sitemap entries**.
- Unused verification token: `google-site-verification=GdtCtaVTHCgwhr8qCBNBHurC_5WuYbtwQLPJw8gkpPw`, owner hello@marketlube.in (the founder decides; keep KwoCOBNcKD…).

## Rank check (Google India, signed-in Chrome, organic top 50; 19 of 28 done before CAPTCHA)
- packaging design company in kerala **#6** (/services/packaging-design); packaging design company calicut #19; packaging design agency kerala #45.
- Not in the top 50: every digital marketing, SEO, web, software, CRM, ERP, AI automation, AI video and explainer query checked.
- ChatGPT (signed in) names Marketlube #3 for "AI video production company in Kerala" and mentions it for "best digital marketing agency in Kerala"; not for packaging. Perplexity (signed out): not named.

## Business Profile (123althuy@gmail.com)
- Name "Marketlube | Digital Solutions" (keep). Categories: Marketing agency (primary), Branding agency, Web Designer, Video production service. Phone 085903 45332 (site: +91 90616 63675). Address "1414, 4th floor, HiLITE Business Park, HiLITE City, Bypass, Thondayad, Kozhikode 673014" (site: "P1, 4th Floor, HiLITE Business Park, Kozhikode, Kerala 673014"). 4.8 stars, 70 Google reviews. Review link https://g.page/r/CXwvZC6DYA8qEBM/review
- Website link `https://marketlube.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp`; booking `https://marketlube.in/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp-appointment`.
- Added services AI Automation and SaaS Explainer Videos; posted an update; scheduled case-study posts 10, 13, 16 and 19 Oct.
- Categories available: Packaging company, Graphic designer, Software company, Design agency.

## GA4, Clarity, Bing, Vercel
- GA4: AI assistants regex fixed (^(.*\.)?(…|grok\.com)$ OR medium = ai-assistant). 30 Sep to 6 Oct: 35 sessions; whatsapp_click 4, call_click 1.
- Clarity (7 days): 37 sessions; dead taps on the homepage hero video (3) and the live clock (2) on mobile; desktop dead clicks on the wordmark and header (1 each); quick backs 6; JS errors 0; LCP 1.1 s, INP 190 ms, CLS 0.
- Bing: sitemap Success, 113 URLs (children last crawled 2 Oct); IndexNow received our 41 URLs (14:58 IST); homepage document 816 KB.
- Vercel Pro: $0.21 of $20 credit used; budget $5 notify-only (no pause); Flat Rate CDN on; build machine Elastic; cron listed.
- Clutch profile exists (https://clutch.co/profile/marketlube), 0 reviews, outdated description; no TechBehemoths, GoodFirms, DesignRush or Sortlist profiles.

## Code tasks taken from it
1. sitemap-pages.xml: homepage with a trailing slash.
2. Contextual internal links to /services/saas-explainer-videos, /services/ai-automation, /services/custom-software-development, /services/crm-development, /services/web-development, /services/ai-video-production.
3. Video sitemap entries for /ai-videos and /services/saas-explainer-videos.
4. Homepage HTML weight (816 KB to 884 KB): find what inflates it.
5. Homepage taps: the hero video and the clock look tappable but do nothing (mobile); the wordmark (desktop).
6. accounts.marketlube.in (a separate app, "Easy Accounts", nginx + Next.js): /, /capital and /balance-sheet answer 200 to anyone. Rechecked 17:28 IST: the server HTML holds the app's menu and a "Page Not Found" shell, no figures (data loads after login), no noindex, and /robots.txt is a 404. Google crawled /capital and /balance-sheet ("Crawled, currently not indexed"). Its owner adds a server-side login redirect, `X-Robots-Tag: noindex` on every response, and a robots.txt with `Disallow: /`; then the founder asks Search Console's Removals tool to hide accounts.marketlube.in.
