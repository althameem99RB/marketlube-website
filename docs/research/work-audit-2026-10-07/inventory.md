# Work inventory and surface audit (auditor A: data)

Read-only audit, 7 Oct 2026 (about 19:00 IST). Plain answer first, then the full inventory, every surface, the gaps with their reason in code, the counts each /work filter would have, and how duplicates relate.

## Snapshot used

- Code: `release/push-20` worktree at `d7f9a70` (it now INCLUDES Tejori: `content/tejori` was merged at `2f1a614`, then `d7f9a70` "Tejori: credit its reels too"). So "the Tejori additions on its branch" are part of the release branch now. `fix/push-20` (`7dfbbab`) changes motion only (closing card drift, Clarix hub card scroll, CTA lead size): no work is added or removed by it.
- Every content file loaded through the site's own helpers in LIVE mode (`VERCEL_ENV=production`, so concepts are dropped exactly as on marketlube.in), with jiti from the worktree. Scripts and raw output: this folder (`inv.mjs`, `inv.json`, `counts.mjs`, `menu.mjs`, `crop.mjs`, `scan.mjs`, `links-by-page.json`).
- Cross-check: the live production build `rel20-a` (built 18:24, which is the release branch BEFORE the Tejori merge). I scanned the `<main>` of all 178 prerendered pages for links to work. The computed surfaces match the build on all 34 service, industry, location, Calicut and people pages (the only differences: the Kerala page's hand-picked hero project, now included, and the DiYES link inside a Calicut FAQ answer, which is text, not a proof card).
- Production (push 19) `/work` links exactly the same work as the release build before Tejori: 23 `/work/*` pages and 14 case studies. Its Branding chip shows 5, as the founder saw.
- Rotating surfaces (home wall, home rail, closing card, mega menu, about strip) were computed for 7 Oct 2026 IST. They change every day; the "pool" columns say what can ever appear.

## The short answer

1. **Why Branding shows 5.** `/work` builds its grid only from `projects` (`src/app/work/page.tsx` line 31: `import { projectIndustry, projects } from "@/content/projects"`; the tiles are `orderProjects(projects)`). The filter chips filter that same list by `Project.categories` (`WorkExplorer.tsx` lines 121 to 131). Ynad, Tagus, Damascas, TBJ, the Clarix brand book and Welt live in `src/content/brand-studies.ts`, a different type (`BrandStudy`) with no `categories` and no `Project` entry, so `/work` never sees them. The 5 are the only projects whose `categories` include `"branding"`: Kursii, Tea Today (identity), Tea Today Packaging, Moto Craze (identity) and Proteinuts (packaging). There is also no link from `/work` to `/case-studies/branding` at all (checked in the build).
2. **Case studies.** The 14 case studies are on `/work`, but only in the "Deep dives" band (`DeepDives.tsx`, passed as `interlude`), which is not part of the grid, is not counted, and is not filtered: with `?type=social` or `?type=branding` the band still shows all 14 (`WorkExplorer.tsx` line 282 renders `interlude` whatever the filter). Only 3 case studies have a grid tile, through a project that points at them (`caseStudy`: Bosq's films as Video, Clarix and Xale as SEO). 7 case studies have no project entry at all (DiYES, VONA, Luxart, Yesjay, TasHeel, ReelsBuddy, ZAJEL), and 4 have a project only for part of their story (Skymark, Hiline, Big Deals, Willmount via `story`).
3. **Same pattern elsewhere.** AI films (15, 11 of them for Selvi Furniture, a client with no page anywhere else), the 10 Xale product films, and case-study scope beyond its project (ads, video, websites, CRM) are missing from `/work` and its filters. The brand hub `/case-studies/branding` has the mirror gap: it never shows the 5 identity and packaging projects that are only on `/work`. Details in "Gaps" below.

## 1. What we have (every content source)

| Source | File | Items | On the live site | Own page |
|---|---|---|---|---|
| Real projects | `src/content/projects/real.ts` | 27 (26 + Tejori, added 7 Oct) | all 27 | 24 `/work/*` pages; 3 open a case study (`caseStudy`: Bosq, Clarix SEO, Xale SEO) |
| Concept projects | `projects/concepts-a.ts` (15), `concepts-b.ts` (18) | 33 | no (review copy only: `projects.ts` drops them when `IS_LIVE`) | `/work/*` on review only |
| Case studies | `src/content/case-studies.ts` | 14 (2 "Product": Xale, ReelsBuddy; 12 "Client") | all 14 (ZAJEL linkable since 30 Sep; none noindex) | `/case-studies/*` |
| Brand studies | `src/content/brand-studies.ts` | 6 (5 published + Welt International, a proposal, noindex) | all 6 pages render; Welt is noindex and out of sitemaps, llms.txt and every slider | `/case-studies/branding/*` |
| AI films | `src/content/ai-videos.ts` | 15 films: Selvi Furniture 11, ZAJEL 1, Ynad Mount Resort 1, Tailor on Wheels 1, 1 with no client ("Lounge chair in the round") | all 15 | none: `/ai-videos` (and `?film=` in the viewer) |
| SaaS product films | `src/content/showcase/saas-videos.ts` | 10, all for Xale CRM | yes | none: `/services/saas-explainer-videos#videos`, and the Xale case study's "Product videos" chapter |
| Store showcase | `src/content/showcase/ecommerce.ts` | 3 real stores (= the projects HSC, Furnixr, Proteinuts Store) + 6 concept stores | real 3; concepts review only | the 3 projects' `/work` pages |
| Site captures | `src/lib/site-captures.ts` | 13 (10 home pages: Xale, Clarix, ReelsBuddy, DiYES, HSC, Furnixr, Luxart, Yesjay, Skymark, ZAJEL; 3 inner pages: a Clarix guide, two Xale pages) | yes (ZAJEL gated on the one switch, open) | none (they animate stills of the items above) |
| Our own films | `src/content/films.ts` | 2 (brand film "Get it sorted", Onam 2026 team reel) + 2 team photos | yes (home, /about, /careers) | none; not client work |
| Media library | `src/content/media.ts` | 109 keys; 18 used by no project: Woodux sign (a client with no project), 8 more Kursii frames, 3 more Tea Today frames, 2 byte duplicates, 3 key visuals, `reelFamily` (kept off for a child's face) | partly (some feed service or industry art) | none |

Tejori in one line: `tejori-social`, chip Social only, service social media only, industry beauty and wellness, market India, added 2026-10-07, 9 posts (7 reach the sliders: its two stat posts are excluded in `work-slides.ts` EXCLUDE). Since `d7f9a70` its tagline, deliverables and outcome also credit its reels, but no reel files exist, so it has no Video chip or video service.

## 2. The inventory

### 2a. Real projects (27)

| Slug | Client | URL | Chips (categories) | Services | Industry | Market / place | Added | Relation |
|---|---|---|---|---|---|---|---|---|
| kursii-seating-brand-identity | Kursii | /work/kursii-seating-brand-identity | Brand, Pack (primary Brand) | brand, pack | retail | kerala / Kerala | 2025-01-28 | - |
| accounts-crm-dashboard | Multi-branch finance business (name withheld) | /work/accounts-crm-dashboard | CRM/SW, UI/UX (primary CRM/SW) | crm, uiux | retail (unconfirmed: never counted) | kerala / Kerala | 2025-01-28 | - |
| tea-today-brand-identity | Tea Today | /work/tea-today-brand-identity | Brand, Pack (primary Brand) | brand | restaurants | uae / GCC | 2025-01-28 | - |
| skymark-education-website | Skymark Education | /work/skymark-education-website | Web, UI/UX (primary Web) | web, uiux | education | kerala / Kerala | 2025-01-28 | story: skymark-education |
| proteinuts-packaging | Proteinuts | /work/proteinuts-packaging | Pack, Brand (primary Pack) | pack, brand, video | FMCG | kerala / Kerala | 2025-01-28 | - |
| hiline-website | Hiline | /work/hiline-website | Web, UI/UX (primary Web) | web, uiux | real estate | kerala / Kerala | 2025-01-28 | story: hiline-developers |
| moto-craze-brand-identity | Moto Craze | /work/moto-craze-brand-identity | Brand, Pack (primary Brand) | brand | automotive | kerala / Kerala | 2025-01-28 | - |
| evergreen-video-ads-print | Evergreen | /work/evergreen-video-ads-print | Video, Pack, Perf (primary Video) | video, perf, it, pack | construction | kerala / Kerala | 2025-01-28 | - |
| proteinuts-ecommerce | Proteinuts | /work/proteinuts-ecommerce | Store, Web, UI/UX (primary Store) | ecom, uiux | retail | kerala / Kerala | 2025-01-28 | - |
| bosq-3d-chair-films | Bosq | /case-studies/bosq | Video (primary Video) | video | construction (unconfirmed: never counted) | kerala / Kozhikode, Kerala | 2026-09-30 | caseStudy: bosq (no /work page) |
| tea-today-packaging | Tea Today | /work/tea-today-packaging | Pack, Brand (primary Pack) | pack, brand | restaurants | uae / GCC | 2025-01-28 | - |
| moto-craze-website | Moto Craze | /work/moto-craze-website | Web, UI/UX (primary Web) | web, uiux | automotive | kerala / Kerala | 2025-01-28 | - |
| skymark-reels | Skymark Education | /work/skymark-reels | Video, Social (primary Video) | video, social | education | kerala / Kerala | 2025-01-28 | story: skymark-education |
| tejori-social | Tejori | /work/tejori-social | Social (primary Social) | social | beauty | india / India | 2026-10-07 | - |
| big-deals-social | Big Deals | /work/big-deals-social | Social (primary Social) | social | real estate | kerala / Calicut, Kerala | 2025-01-28 | story: big-deals-realtors |
| evergreen-social | Evergreen | /work/evergreen-social | Social (primary Social) | social | construction | kerala / Kerala | 2025-01-28 | - |
| blaze-electromechanical-social | Blaze Electromechanical Company | /work/blaze-electromechanical-social | Social (primary Social) | social | construction | qatar / Doha, Qatar | 2025-01-28 | - |
| tailor-on-wheels-social | Tailor on Wheels | /work/tailor-on-wheels-social | Social (primary Social) | social | fashion | uae / UAE | 2025-01-28 | - |
| defzen-projects-social | Defzen Projects | /work/defzen-projects-social | Social (primary Social) | social | construction | kerala / Kochi, Kerala | 2025-01-28 | - |
| kuruva-island-resort-social | Kuruva Island Resort & Spa | /work/kuruva-island-resort-social | Social (primary Social) | social | hotels | kerala / Wayanad, Kerala | 2025-01-28 | - |
| willmount-social | Willmount | /work/willmount-social | Social (primary Social) | social | hotels | kerala / Kerala | 2025-01-28 | story: willmount |
| shine-on-cleaning-social | Shine On Cleaning | /work/shine-on-cleaning-social | Social (primary Social) | social | construction (unconfirmed: never counted) | kerala / Kochi, Kerala | 2025-01-28 | - |
| brand-reels-collection | Various (mixed clients) | /work/brand-reels-collection | Video, Social (primary Video) | video | retail (unconfirmed: never counted) | kerala / Kerala | 2025-01-28 | - |
| healthy-sugar-company-ecommerce | The Healthy Sugar Company | /work/healthy-sugar-company-ecommerce | Store, Web (primary Store) | ecom | FMCG | kerala / Ernakulam, Kerala | 2026-09-28 | - |
| furnixr-ecommerce | Furnixr | /work/furnixr-ecommerce | Store, Web (primary Store) | ecom | retail | india / India | 2026-09-28 | - |
| clarix-education-seo | Clarix Education | /case-studies/clarix | SEO (primary SEO) | seo | education | kerala / Kochi and Calicut, Kerala | 2026-09-28 | caseStudy: clarix (no /work page) |
| xale-crm-seo | Xale Private Limited | /case-studies/xale | SEO (primary SEO) | seo | education | kerala / Kozhikode, Kerala | 2026-09-28 | caseStudy: xale (no /work page) |

### 2b. Case studies (14)

"Kinds they map to" uses each study's own `services` field (service to chip: web development to Websites, e-commerce to E-commerce, CRM and custom software to CRM & Software, app development to Apps, UI/UX to UI/UX, branding to Branding, packaging to Packaging & Print, social to Social, performance to Performance, video, AI video and SaaS videos to Video, SEO to SEO; AI video and AI automation also mark AI; IT support has no chip).

| Slug | Name / org | URL | Kind, status | Services (as listed) | Kinds they map to | Industry | Markets | Project entries | Published |
|---|---|---|---|---|---|---|---|---|---|
| xale | Xale CRM / Xale Private Limited | /case-studies/xale | Product, Live | crm, apps, uiux, web, seo, saas, ai-auto | CRM/SW, Apps, UI/UX, Web, SEO, Video, AI | education | kerala, india | xale-crm-seo | 2026-09-29 |
| clarix | Clarix Education / Clarix Education | /case-studies/clarix | Client, Live | seo, perf, web, uiux, social, video, brand | SEO, Perf, Web, UI/UX, Social, Video, Brand | education | kerala, india | clarix-education-seo | 2026-09-29 |
| diyes | DiYES International / DiYES International School | /case-studies/diyes | Client, Live | web, perf, video | Web, Perf, Video | education | kerala, india | none | 2026-09-29 |
| vona-school-of-design | VONA School of Design / VONA School of Design | /case-studies/vona-school-of-design | Client, Delivered | perf, social, video | Perf, Social, Video | education | kerala, india | none | 2026-09-30 |
| skymark-education | Skymark Education / Skymark Education | /case-studies/skymark-education | Client, Live | video, social, perf, crm, web, uiux | Video, Social, Perf, CRM/SW, Web, UI/UX | education | kerala, india | skymark-education-website, skymark-reels | 2026-09-30 |
| hiline-developers | Hiline Developers / Hiline Developers | /case-studies/hiline-developers | Client, Delivered | social, perf, web, uiux | Social, Perf, Web, UI/UX | real estate | kerala | hiline-website | 2026-09-30 |
| bosq | Bosq / Bosq | /case-studies/bosq | Client, Delivered | video | Video | none ("Office furniture") | kerala, india | bosq-3d-chair-films | 2026-09-30 |
| luxart-builders | Luxart Builders / Luxart Builders | /case-studies/luxart-builders | Client, Live | web, video, social, perf | Web, Video, Social, Perf | construction | kerala, india | none | 2026-09-30 |
| yesjay | Yesjay Associates / Yesjay Associates | /case-studies/yesjay | Client, Live | web | Web | none ("Professional services") | kerala, india | none | 2026-09-30 |
| big-deals-realtors | Big Deals Realtors / Big Deals Realtors | /case-studies/big-deals-realtors | Client, Delivered | video, perf, social | Video, Perf, Social | real estate | kerala | big-deals-social | 2026-09-30 |
| tasheel-moral-academy | TasHeel Moral Academy / TasHeel International Moral Academy | /case-studies/tasheel-moral-academy | Client, Live | social, video, perf | Social, Video, Perf | education | kerala, india | none | 2026-09-29 |
| willmount | Willmount / Willmount Pvt. Ltd. | /case-studies/willmount | Client, Delivered | social | Social | hotels | kerala | willmount-social | 2026-09-29 |
| reelsbuddy | ReelsBuddy / Reelsbuddy Studios | /case-studies/reelsbuddy | Product, Live | video, crm, web, seo | Video, CRM/SW, Web, SEO | none ("Video & content production") | kerala, uae | none | 2026-09-29 |
| zajel | ZAJEL / ZAJEL Courier Services | /case-studies/zajel | Client, Ongoing | software, uiux, web, ai-video, seo, it | CRM/SW, UI/UX, Web, Video, SEO, AI | none ("Logistics & courier") | uae | none | 2026-09-29 |

What each study holds (screens and films inside its chapters, and how many reach the shared slide library that feeds the walls, menus and galleries):

| Case study | Chapters | Screens | Film frames | Reels | Films / clips | Verified Google screenshots | Slides in the library |
|---|---|---|---|---|---|---|---|
| xale | 6 | 8 | 0 | 5 | 0 | 3 | 6 (website, CRM, SEO) |
| clarix | 17 | 19 | 0 | 0 | 0 | 3 | 5 (website, SEO) |
| diyes | 6 | 10 | 0 | 0 | 0 | 0 | 2 (website) |
| vona-school-of-design | 7 | 6 | 0 | 6 | 0 | 0 | 4 (Meta ads) |
| skymark-education | 9 | 5 | 1 | 5 | 1 clip | 0 | 2 (reel, website) |
| hiline-developers | 7 | 8 | 0 | 0 | 0 | 0 | 0 |
| bosq | 7 | 2 | 10 | 0 | 3 films | 0 | 3 (3D film) |
| luxart-builders | 8 | 13 | 0 | 0 | 3 (reels cut from its site) | 0 | 3 (website) |
| yesjay | 8 | 7 | 0 | 0 | 0 | 0 | 2 (website) |
| big-deals-realtors | 7 | 9 | 0 | 2 | 0 | 0 | 0 |
| tasheel-moral-academy | 5 | 6 | 0 | 0 | 0 | 0 | 1 (reel) |
| willmount | 5 | 3 | 0 | 0 | 0 | 0 | 1 (social) |
| reelsbuddy | 4 | 10 | 0 | 0 | 0 | 1 | 4 (platform, CRM) |
| zajel | 8 | 13 | 0 | 0 | 1 clip (AI film) | 0 | 4 (website, platform, app) |

Slides come from `CASE_SLIDES_INTERIM` in `src/lib/work-slides.ts` (line 298). Hiline and Big Deals have no row, by the honesty rules in the case-studies header: their reels and stills are the clients' own posts, none confirmed as ours. Hiline's first-website pictures still reach the sliders through the `hiline-website` project; Big Deals only through `big-deals-social` (one picture).

### 2c. Brand studies (6)

| Slug | Name | URL | Kind | Services | Kinds | Industry | Place / market page | Indexed | Related |
|---|---|---|---|---|---|---|---|---|---|
| damascas | Damascas (brand book) | /case-studies/branding/damascas | Brand guidelines | brand | Brand | restaurants | Kozhikode, Kerala / /digital-marketing-agency-kerala | yes | - |
| ynad-mount-resort | Ynad Mount Resort (brand book) | /case-studies/branding/ynad-mount-resort | Brand guidelines | brand, pack | Brand, Pack | hotels | Wayanad, Kerala / /digital-marketing-agency-kerala | yes | - |
| tagus-global | Tagus Global (brand book) | /case-studies/branding/tagus-global | Brand guidelines | brand, pack | Brand, Pack | none ("Logistics, facilities & travel group") | Saudi Arabia / /digital-marketing-agency-riyadh | yes | - |
| clarix-education | Clarix Education (brand book) | /case-studies/branding/clarix-education | Brand identity | brand | Brand | education | Kochi and Calicut, Kerala / /digital-marketing-agency-kerala | yes | /case-studies/clarix |
| tbj | TBJ (The Baby Jean) (brand book) | /case-studies/branding/tbj | Brand book | brand | Brand | none ("Music & entertainment") | - / - | yes | - |
| welt-international | Welt International (brand book) | /case-studies/branding/welt-international | Brand proposal (proposal) | brand | Brand | education | - / - | no (noindex) | - |

### 2d. AI films (15)

| id | Title | Client (as credited) | Category | Format | Industry | Date |
|---|---|---|---|---|---|---|
| every-city-has-its-rhythm | Every city has its rhythm | ZAJEL | brand-film | 16:9 | - | 2026-09-22 |
| a-divine-visit | A divine visit | Selvi Furniture | festive | 3:4 | retail-ecommerce | 2026-09-11 |
| maveli-comes-home | Maveli comes home | Selvi Furniture | festive | 9:16 | retail-ecommerce | 2026-08-13 |
| aadi-offer-airlift | Aadi offer airlift | Selvi Furniture | scroll-stopper | 9:16 | retail-ecommerce | 2026-07-28 |
| escape-to-the-hills | Escape to the hills | Ynad Mount Resort | brand-film | 9:16 | hotels-tourism | 2026-03-09 |
| blank-to-beautiful | Blank to beautiful | Selvi Furniture | product-film | 9:16 | retail-ecommerce | 2026-07-21 |
| diwali-at-home | Diwali at home | Selvi Furniture | festive | 16:9 | retail-ecommerce | 2025-10-16 |
| comfort-with-a-view | Comfort with a view | Selvi Furniture | product-film | 3:4 | retail-ecommerce | 2026-09-08 |
| once-she-stitched | Once, she stitched | Tailor on Wheels | festive | 9:16 | fashion-textiles | 2025-06-02 |
| lounge-chair-in-the-round | Lounge chair in the round | (none, our product film) | product-film | 9:16 | - | 2026-07-01 |
| time-changes-comfort-remains | Time changes, comfort remains | Selvi Furniture | brand-film | 16:9 | retail-ecommerce | 2026-09-10 |
| made-for-your-moments | Made for your moments | Selvi Furniture | product-film | 3:4 | retail-ecommerce | 2026-09-08 |
| every-long-stand | Every long stand | Selvi Furniture | scroll-stopper | 9:16 | retail-ecommerce | 2026-07-04 |
| the-best-bonds | The best bonds feel like home | Selvi Furniture | festive | 9:16 | retail-ecommerce | 2026-08-13 |
| land-on-luxury | Land on luxury | Selvi Furniture | product-film | 9:16 | retail-ecommerce | 2026-06-30 |

### 2e. Other pieces

- **Xale product films (10):** `xale-call-audit-ai`, `xale-ads-never-the-problem`, `xale-whatsapp-automation`, `xale-numbers-you-can-open`, `xale-42-hours`, `xale-one-student-three-people`, `xale-staff-whatsapp-group`, `xale-three-universities`, `xale-why-niche`, `xale-product-tour`. Shown on `/services/saas-explainer-videos#videos` and the Xale case study; linked from video production and AI automation proof rows. Not in the slide library (the menus show a word tile "saas"), not on `/work`.
- **Concept projects (33, review only):** Concept lab on the review copy. By chip: Websites 8, E-commerce 5, CRM & Software 6, Apps 3, UI/UX 8, Branding 8, Packaging & Print 3, Social 9, Performance 13, Video 6, SEO 0. Not on marketlube.in.
- **Concept stores (6, review only):** Mistline Coffee, Kayavi Store, Drapewell, Ohmline, Barhi House, Lumira Store.
- **Clients named but with no work on the site:** Woodux (one media still, "brand sign hanging in a factory", excluded from sliders because it has no project to caption). The Xale customers in the client marquee (JAIN, Sterling Study Abroad, Campusways, Adi Group, Grow Learn) are Xale's customers, not Marketlube work.

## 3. Where each item is listed today

Legend: "card/link" = a project card or a "More … work" text link in the service page's proof section (`ServiceWork.tsx`); "lead" = the featured case study; "link" = in "More case studies"; "strip" = the brand studies strip; "stores"/"films" = the page's showcase; "showcase link" = a link to `/ai-videos` or a films/stores anchor. Location pages marked * are noindex (Kochi, Riyadh, Qatar: `gate: "local-proof"`). "via its tile" = the project tile of Bosq, Clarix or Xale, which opens the case study. Blog column = published posts in the build that link the URL.

### 3a. Linked surfaces (pages that list the item with a link)

| Item | Canonical URL | Kinds | /work grid + chips | Deep dives | /case-studies hubs | Service pages (proof sections) | Industry page | Location pages | Calicut web page | People | llms.txt | Sitemap | Blog posts linking |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Kursii | /work/kursii-seating-brand-identity | Brand, Pack | yes: Brand, Pack | no | no | brand (card/link), pack (card/link) | retail | Kerala | - | fidal-p | work line | sitemap-work | 3 |
| Branch Accounts CRM | /work/accounts-crm-dashboard | CRM/SW, UI/UX | yes: CRM/SW, UI/UX | no | no | uiux (card/link), crm (card/link) | - | Kerala | - | - | work line | sitemap-work | 3 |
| Tea Today | /work/tea-today-brand-identity | Brand, Pack | yes: Brand, Pack | no | no | brand (card/link) | restaurants | Dubai (proof + hero), GCC, Riyadh* (proof + hero), Qatar* | - | - | work line | sitemap-work | 2 |
| Skymark Education | /work/skymark-education-website | Web, UI/UX | yes: Web, UI/UX | no | no | web (card/link), uiux (card/link) | education | - | - | - | work line | sitemap-work | - |
| Proteinuts | /work/proteinuts-packaging | Pack, Brand | yes: Pack, Brand | no | no | brand (card/link), pack (card/link), video (card/link) | FMCG | - | - | fidal-p | work line | sitemap-work | 6 |
| Hiline | /work/hiline-website | Web, UI/UX | yes: Web, UI/UX | no | no | web (card/link), uiux (card/link) | real estate | - | - | - | work line | sitemap-work | - |
| Moto Craze | /work/moto-craze-brand-identity | Brand, Pack | yes: Brand, Pack | no | no | brand (card/link) | automotive | - | - | - | work line | sitemap-work | - |
| Evergreen | /work/evergreen-video-ads-print | Video, Pack, Perf | yes: Video, Pack, Perf | no | no | perf (card/link), pack (card/link), video (card/link), it (card/link) | construction | - | - | - | work line | sitemap-work | 1 |
| Proteinuts Store | /work/proteinuts-ecommerce | Store, Web, UI/UX | yes: Store, Web, UI/UX | no | no | pack (showcase link), ecom (stores), uiux (card/link) | retail | - | - | - | work line | sitemap-work | 2 |
| Bosq (project tile, opens the case study) | /case-studies/bosq | Video | yes: Video | no | no | - | - | Kerala, Kochi* | - | - | - | - | - |
| Tea Today Packaging | /work/tea-today-packaging | Pack, Brand | yes: Pack, Brand | no | no | brand (card/link), pack (card/link) | restaurants | Dubai, GCC, Riyadh*, Qatar* | - | fidal-p | work line | sitemap-work | 3 |
| Moto Craze Website | /work/moto-craze-website | Web, UI/UX | yes: Web, UI/UX | no | no | web (card/link), uiux (card/link) | automotive | - | - | - | work line | sitemap-work | - |
| Skymark Reels | /work/skymark-reels | Video, Social | yes: Video, Social | no | no | social (card/link), video (card/link) | education | - | - | - | work line | sitemap-work | 1 |
| Tejori | /work/tejori-social | Social | yes: Social | no | no | social (card/link) | beauty | - | - | - | - | sitemap-work | - |
| Big Deals | /work/big-deals-social | Social | yes: Social | no | no | social (card/link) | real estate | - | - | - | - | sitemap-work | 1 |
| Evergreen Social | /work/evergreen-social | Social | yes: Social | no | no | social (card/link) | construction | - | - | - | - | sitemap-work | - |
| Blaze Electromechanical | /work/blaze-electromechanical-social | Social | yes: Social | no | no | social (card/link) | construction | Dubai, GCC, Riyadh*, Qatar* (proof + hero) | - | - | - | sitemap-work | 1 |
| Tailor on Wheels | /work/tailor-on-wheels-social | Social | yes: Social | no | no | social (card/link) | fashion | Dubai, GCC (proof + hero), Riyadh*, Qatar* | - | - | - | sitemap-work | 1 |
| Defzen Projects | /work/defzen-projects-social | Social | yes: Social | no | no | social (card/link) | construction | Kochi* (proof + hero) | - | - | - | sitemap-work | - |
| Kuruva Island Resort | /work/kuruva-island-resort-social | Social | yes: Social | no | no | social (card/link) | hotels | - | - | - | - | sitemap-work | 1 |
| Willmount | /work/willmount-social | Social | yes: Social | no | no | social (card/link) | hotels | - | - | - | - | sitemap-work | - |
| Shine On Cleaning | /work/shine-on-cleaning-social | Social | yes: Social | no | no | social (card/link) | - | Kochi* | - | - | - | sitemap-work | - |
| Brand Reels | /work/brand-reels-collection | Video, Social | yes: Video, Social | no | no | video (card/link) | - | Kerala (hero) | - | - | - | sitemap-work | - |
| The Healthy Sugar Company | /work/healthy-sugar-company-ecommerce | Store, Web | yes: Store, Web | no | no | ecom (stores) | FMCG | Kerala, Kochi* | - | - | named in the stores line | sitemap-work | 1 |
| Furnixr | /work/furnixr-ecommerce | Store, Web | yes: Store, Web | no | no | ecom (stores) | retail | - | - | - | named in the stores line | sitemap-work | - |
| Clarix Education (project tile, opens the case study) | /case-studies/clarix | SEO | yes: SEO | no | no | - | education | Kerala, Kochi* | - | - | - | - | - |
| Xale CRM (project tile, opens the case study) | /case-studies/xale | SEO | yes: SEO | no | no | - | education | Kerala, Kochi* | - | - | - | - | - |
| Xale CRM (case study) | /case-studies/xale | CRM/SW, Apps, UI/UX, Web, SEO, Video, AI | no | yes | (house) | seo (link), saas (lead), web (link), uiux (lead), crm (lead), software (link), ai-auto (lead), apps (link) | education | Kerala (via its tile), Kochi* (via its tile) | - | althameem-ali | case line | sitemap-case-studies | 14 |
| Clarix Education (case study) | /case-studies/clarix | SEO, Perf, Web, UI/UX, Social, Video, Brand | no | yes | (clients) | perf (link), social (link), seo (lead), brand (link), video (link), web (lead), uiux (link) | education | Kerala (via its tile), Kochi* (via its tile) | proof card | althameem-ali | case line | sitemap-case-studies | 8 |
| DiYES International (case study) | /case-studies/diyes | Web, Perf, Video | no | yes | (clients) | perf (link), video (link), web (link), ai-auto (link) | education | - | - | - | case line | sitemap-case-studies | 5 |
| VONA School of Design (case study) | /case-studies/vona-school-of-design | Perf, Social, Video | no | yes | (clients) | perf (lead), social (link), video (link) | education | - | - | - | case line | sitemap-case-studies | 6 |
| Skymark Education (case study) | /case-studies/skymark-education | Video, Social, Perf, CRM/SW, Web, UI/UX | no | yes | (clients) | perf (link), social (link), video (link), web (link), uiux (link), crm (link) | education | - | proof card | - | case line | sitemap-case-studies | 5 |
| Hiline Developers (case study) | /case-studies/hiline-developers | Social, Perf, Web, UI/UX | no | yes | (clients) | perf (link), social (link), web (link), uiux (link) | real estate | - | proof card | - | case line | sitemap-case-studies | 1 |
| Bosq (case study) | /case-studies/bosq | Video | no | yes | (clients) | video (lead) | - | Kerala (via its tile), Kochi* (via its tile) | - | - | case line | sitemap-case-studies | 2 |
| Luxart Builders (case study) | /case-studies/luxart-builders | Web, Video, Social, Perf | no | yes | (clients) | perf (link), social (link), video (link), web (link) | construction | - | proof card | - | case line | sitemap-case-studies | 2 |
| Yesjay Associates (case study) | /case-studies/yesjay | Web | no | yes | (clients) | web (link) | - | - | - | - | case line | sitemap-case-studies | - |
| Big Deals Realtors (case study) | /case-studies/big-deals-realtors | Video, Perf, Social | no | yes | (clients) | perf (link), social (link), video (link) | real estate | - | - | - | case line | sitemap-case-studies | 1 |
| TasHeel Moral Academy (case study) | /case-studies/tasheel-moral-academy | Social, Video, Perf | no | yes | (clients) | perf (link), social (link), video (link) | education | - | - | - | case line | sitemap-case-studies | 5 |
| Willmount (case study) | /case-studies/willmount | Social | no | yes | (clients) | social (link) | hotels | - | - | - | case line | sitemap-case-studies | 1 |
| ReelsBuddy (case study) | /case-studies/reelsbuddy | Video, CRM/SW, Web, SEO | no | yes | (house) | seo (link), video (link), web (link), crm (link), software (link), ai-auto (link) | - | - | - | althameem-ali | case line | sitemap-case-studies | 9 |
| ZAJEL (case study) | /case-studies/zajel | CRM/SW, UI/UX, Web, Video, SEO, AI | no | yes | (clients) | seo (link), ai-video (lead), web (link), uiux (link), software (lead), apps (lead), it (lead) | - | Dubai, GCC | - | - | case line | sitemap-case-studies | 5 |
| Damascas (brand book) | /case-studies/branding/damascas | Brand | no | no | (brand strip), branding hub | brand (strip), pack (strip) | restaurants | - | - | fidal-p (named only) | brand line | sitemap-case-studies | 1 |
| Ynad Mount Resort (brand book) | /case-studies/branding/ynad-mount-resort | Brand, Pack | no | no | (brand strip), branding hub | brand (strip), pack (strip) | hotels | - | - | fidal-p (named only) | brand line | sitemap-case-studies | 2 |
| Tagus Global (brand book) | /case-studies/branding/tagus-global | Brand, Pack | no | no | (brand strip), branding hub | brand (strip), pack (strip) | - | GCC, Riyadh* | - | fidal-p (named only) | brand line | sitemap-case-studies | 1 |
| Clarix Education (brand book) | /case-studies/branding/clarix-education | Brand | no | no | (brand strip), branding hub | brand (strip), pack (strip) | - | - | - | fidal-p (named only) | brand line | sitemap-case-studies | 1 |
| TBJ (The Baby Jean) (brand book) | /case-studies/branding/tbj | Brand | no | no | (brand strip), branding hub | brand (strip), pack (strip) | - | - | - | fidal-p (named only) | brand line | sitemap-case-studies | 1 |
| Welt International (brand book) | /case-studies/branding/welt-international | Brand | no | no | (brand strip), branding hub | brand (strip), pack (strip) | - | - | - | - | - | - | - |
| ZAJEL (1 AI film) | /ai-videos | Video, AI | no | no | no | video (showcase link), ai-video (films) | - | - | - | - | - | - | n/a (shared page) |
| Selvi Furniture (11 AI films) | /ai-videos | Video, AI | no | no | no | video (showcase link), ai-video (films) | retail | - | - | - | - | - | n/a (shared page) |
| Ynad Mount Resort (1 AI film) | /ai-videos | Video, AI | no | no | no | video (showcase link), ai-video (films) | hotels | - | - | - | - | - | n/a (shared page) |
| Tailor on Wheels (1 AI film) | /ai-videos | Video, AI | no | no | no | video (showcase link), ai-video (films) | fashion | - | - | - | - | - | n/a (shared page) |
| (unnamed) Lounge chair in the round (1 AI film) | /ai-videos | Video, AI | no | no | no | video (showcase link), ai-video (films) | - | - | - | - | - | - | n/a (shared page) |
| Xale CRM product films (10) | /services/saas-explainer-videos#videos | Video | no | no | no | saas (films) | - | - | - | - | - | - | n/a (shared page) |

### 3b. Rotating picture surfaces (sliders that read the shared slide library)

"Library pictures" = slides the item puts into `library()` (`work-slides.ts`), which every slider reads: the home wall (`content/wall.ts`, whole pool in `/wall-deck.json`), the closing card on every page ("footer wall", `CTABand.tsx`: decorative, unlinked, ReelsBuddy always hidden), the mega menu (`/nav-previews.json`, 8 pieces per item at most), service hero walls and "What's included" galleries, location service tiles, industry tiles, the about strip. "Home rail" = "Proof, not promises" (`cards()`: projects with a `/work` page plus brand studies, never case studies, one card per client). "Home proof story" = Xale and ReelsBuddy (house) and Clarix fixed, plus one client case study a day (every client study is in that pool), plus the 3 stores.

| Item | Library pictures | Home wall (pool / first paint today) | Home rail (pool / today) | Home proof story | Home reels / AI teaser | Closing card pool | Mega menu today | Menu pool (services) | Menu pool (industries) | Client marquee |
|---|---|---|---|---|---|---|---|---|---|---|
| Kursii | 7 | 7 / 1 | yes / no | - | - | 7 | ind: retail | brand | retail | yes |
| Branch Accounts CRM | 1 | 1 / 1 | yes / no | - | - | 1 | crm, software | crm, uiux, software | - | no |
| Tea Today | 6 | 6 / 3 | no / no | - | - | 6 | - | brand | restaurants | yes |
| Skymark Education | 2 | 2 / 2 | no / no | - | - | 2 | - | web, uiux | education | yes |
| Proteinuts | 7 | 7 / 1 | no / no | - | - | 7 | pack, video, ind: FMCG | pack, brand, video | FMCG | yes |
| Hiline | 2 | 2 / 2 | yes / no | - | - | 2 | ind: real estate | web, uiux | real estate | yes |
| Moto Craze | 6 | 6 / 1 | no / no | - | - | 6 | ind: automotive | brand | automotive | yes |
| Evergreen | 6 | 6 / 0 | no / no | - | reels 1 | 6 | pack, video, ind: construction | video, pack | construction | yes |
| Proteinuts Store | 2 | 2 / 0 | yes / no | stores | - | 2 | ecom, ind: retail | ecom | retail | yes |
| Bosq (project tile, opens the case study) | 0 | 0 / 0 | no / no | - | - | 0 | - | - | - | no |
| Tea Today Packaging | 5 | 5 / 0 | yes / no | - | - | 5 | pack, ind: restaurants | pack, brand | restaurants | yes |
| Moto Craze Website | 1 | 1 / 0 | yes / no | - | - | 1 | ind: automotive | web, uiux | automotive | yes |
| Skymark Reels | 6 | 6 / 0 | yes / no | - | reels 1 | 6 | social, video | video, social | education | no |
| Tejori | 7 | 7 / 2 | yes / yes | - | - | 7 | social, ind: beauty | social | beauty | no |
| Big Deals | 1 | 1 / 1 | yes / no | - | - | 1 | ind: real estate | social | real estate | yes |
| Evergreen Social | 2 | 2 / 1 | yes / no | - | - | 2 | - | social | construction | yes |
| Blaze Electromechanical | 2 | 2 / 1 | yes / no | - | - | 2 | ind: construction | social | construction | yes |
| Tailor on Wheels | 1 | 1 / 0 | yes / no | - | - | 1 | ind: fashion | social | fashion | yes |
| Defzen Projects | 1 | 1 / 1 | yes / no | - | - | 1 | ind: construction | social | construction | yes |
| Kuruva Island Resort | 1 | 1 / 1 | yes / no | - | - | 1 | ind: hotels | social | hotels | yes |
| Willmount | 1 | 1 / 0 | yes / yes | - | - | 1 | ind: hotels | social | hotels | yes |
| Shine On Cleaning | 1 | 1 / 1 | yes / no | - | - | 1 | - | social | - | yes |
| Brand Reels | 4 | 4 / 3 | yes / no | - | reels 1 | 4 | video | video | - | no |
| The Healthy Sugar Company | 5 | 5 / 1 | yes / yes | stores | - | 5 | ecom, ind: FMCG | ecom | FMCG | no |
| Furnixr | 5 | 5 / 1 | yes / yes | stores | - | 5 | ecom, ind: retail | ecom | retail | no |
| Clarix Education (project tile, opens the case study) | 0 | 0 / 0 | no / no | - | - | 0 | - | - | - | yes |
| Xale CRM (project tile, opens the case study) | 0 | 0 / 0 | no / no | - | - | 0 | - | - | - | no |
| Xale CRM (case study) | 7 | 9 / 1 | no / no | fixed | - | 7 | seo, web, uiux, crm, software, ind: education | seo, web, uiux, crm, software | education | no |
| Clarix Education (case study) | 6 | 7 / 2 | no / no | fixed | - | 6 | seo, web, uiux | seo, web, uiux | education | yes |
| DiYES International (case study) | 2 | 3 / 1 | no / no | rotating row | - | 2 | web, uiux, ind: education | web, uiux | education | no |
| VONA School of Design (case study) | 4 | 4 / 1 | no / no | rotating row | - | 4 | perf, ind: education | perf | education | no |
| Skymark Education (case study) | 2 | 3 / 1 | no / no | rotating row | - | 2 | social, video, web, uiux, ind: education | video, social, web, uiux | education | yes |
| Hiline Developers (case study) | 0 | 0 / 0 | no / no | rotating row | - | 0 | - | - | - | yes |
| Bosq (case study) | 5 | 5 / 1 | no / no | rotating row | reels 1 | 5 | video | video | - | no |
| Luxart Builders (case study) | 3 | 3 / 1 | no / no | rotating row | - | 3 | web, ind: construction | web | construction | no |
| Yesjay Associates (case study) | 2 | 2 / 1 | no / no | rotating row | - | 2 | web | web | - | no |
| Big Deals Realtors (case study) | 0 | 0 / 0 | no / no | rotating row | - | 0 | - | - | - | yes |
| TasHeel Moral Academy (case study) | 1 | 1 / 1 | no / no | rotating row | - | 1 | social, video, ind: education | video, social | education | no |
| Willmount (case study) | 1 | 1 / 1 | no / no | rotating row | - | 1 | social, ind: hotels | social | hotels | yes |
| ReelsBuddy (case study) | 4 | 7 / 1 | no / no | fixed | - | 0 | - | - | - | no |
| ZAJEL (case study) | 4 | 6 / 1 | no / no | rotating row | - | 4 | web, uiux, software | web, uiux, software | - | no |
| Damascas (brand book) | 7 | 7 / 1 | yes / yes | - | - | 7 | social, brand, ind: restaurants | brand, social | restaurants | no |
| Ynad Mount Resort (brand book) | 7 | 7 / 1 | yes / no | - | - | 7 | brand, pack, ind: hotels | brand, pack | hotels | no |
| Tagus Global (brand book) | 6 | 6 / 1 | yes / yes | - | - | 6 | brand | brand | - | no |
| Clarix Education (brand book) | 6 | 6 / 0 | yes / yes | - | - | 6 | brand, ind: education | brand | education | yes |
| TBJ (The Baby Jean) (brand book) | 7 | 7 / 1 | yes / yes | - | - | 7 | brand | brand | - | no |
| Welt International (brand book) | 0 | 0 / 0 | no / no | - | - | 0 | - | - | - | no |
| ZAJEL (1 AI film) | 1 | 1 / 0 | no / no | - | AI teaser | 1 | ai-video | ai-video | - | no |
| Selvi Furniture (11 AI films) | 11 | 11 / 2 | no / no | - | AI teaser | 11 | ai-video, ind: retail | ai-video | retail | no |
| Ynad Mount Resort (1 AI film) | 1 | 1 / 0 | no / no | - | AI teaser | 1 | ai-video, ind: hotels | ai-video | hotels | no |
| Tailor on Wheels (1 AI film) | 1 | 1 / 1 | no / no | - | AI teaser | 1 | ai-video, ind: fashion | ai-video | fashion | yes |
| (unnamed) Lounge chair in the round (1 AI film) | 1 | 0 / 0 | no / no | - | AI teaser | 1 | ai-video | ai-video | - | no |
| Xale CRM product films (10) | 0 | 0 / 0 | no / no | - | - | 0 | - | - | - | no |

Today's mega menu (7 Oct), and who is in the pool but not on today's slider (`navPick`, `NAV_MAX = 8`):

| Menu item | Today's slider | In the pool but not shown today |
|---|---|---|
| Performance marketing | VONA only (4 pieces) | nobody else has an "ads" picture |
| Social media | TasHeel, Tejori, Skymark, Willmount, Damascas | Evergreen, Big Deals, Shine On, Kuruva, Defzen, Tailor on Wheels, Blaze |
| SEO | Xale, Clarix | - |
| Branding | Clarix (brand book), Ynad, Tagus, TBJ, Damascas | Kursii, Tea Today, Moto Craze, Proteinuts (the brand books are "fresh" and fill all 8) |
| Packaging | Ynad, Tea Today, Proteinuts, Evergreen | - |
| Video | Bosq, TasHeel, Skymark, Brand Reels, Evergreen, Proteinuts | - |
| AI video | Selvi, ZAJEL, Tailor on Wheels, Lounge chair, Ynad | - |
| SaaS explainer videos | word tile "saas" | the 10 Xale films live outside the library |
| Web development | Luxart, Yesjay, Xale, Clarix, DiYES, ZAJEL, Skymark | Moto Craze, Hiline |
| E-commerce | Furnixr, HSC, Proteinuts | - |
| UI/UX | ZAJEL, Xale, Clarix, DiYES, Skymark | Branch Accounts CRM, Moto Craze, Hiline |
| CRM | Xale, Branch Accounts CRM | - |
| Custom software | ZAJEL, Xale, Branch Accounts CRM | - |
| AI automation | word tile "workflows" | Xale (its lead proof) has no AI picture |
| IT support | word tile "it support" | ZAJEL and Evergreen list IT support but no craft maps to it |
| Real estate | Hiline, Big Deals | - |
| Education | VONA, Clarix, Xale, Skymark, DiYES, TasHeel | - |
| Restaurants | Damascas, Tea Today | - |
| Hotels | Willmount, Ynad, Kuruva | - |
| Retail | Furnixr, Selvi, Kursii, Proteinuts | - |
| Construction | Luxart, Evergreen, Defzen, Blaze | - |
| Automotive | Moto Craze | - |
| Fashion | Tailor on Wheels | - |
| FMCG | HSC, Proteinuts | - |
| Beauty | Tejori (new) | - |
| Healthcare, Jewellery | word tiles | no real work |

Phone menu "Recent work" today: Tejori, TasHeel, Willmount, Selvi Furniture, VONA, Luxart.

## 4. Surface by surface: what it reads (the rule in code)

| Surface | Reads | Rule | Today (live, with Tejori) |
|---|---|---|---|
| `/work` grid ("Real work") | `projects` only | `page.tsx` l.31, l.62 to 95 | 27 tiles (production: 26) |
| `/work` chips (`?type=`) | `Project.categories` | `WorkExplorer.tsx` l.121 to 131; a chip with no item is hidden (Apps) | Web 6, Store 3, CRM 1, Apps hidden, UI/UX 5, Branding 5, Packaging 6, Social 11, Performance 1, Video 4, SEO 2 |
| `/work` industry menu | `projectIndustry()` | unconfirmed industries drop out | real estate 2, education 4, restaurants 2, hotels 2, retail 3, construction 4, automotive 2, fashion 1, FMCG 2, beauty 1 |
| `/work` "Deep dives" | `linkableCaseStudies` | `DeepDives.tsx`; not filtered by chip or industry | all 14 |
| `/work` "Services behind the work" | chip counts | `page.tsx` l.105 to 113 | projects only |
| `/case-studies` hub | `linkableCaseStudies` + `BrandStudiesStrip` | `case-studies/page.tsx` | 2 house + 12 client studies; strip of all 6 brand studies (Welt included, labelled proposal); no `/work` links |
| `/case-studies/branding` hub | `brandStudies` | `branding/page.tsx` | the 6 books only; none of the 5 identity or packaging projects |
| Service page proof (`#work`) | `caseStudiesFor()` (look's pick, `PROOF` table, studies listing the service) + `projectsByService()` + `MORE_PROOF` | `ServiceWork.tsx`, `service-meta.ts` | every real project tagged with the service is a card or a text link; branding and packaging add the brand strip (all 6, even on packaging, where only Ynad and Tagus list packaging) |
| Service hero wall, "What's included" gallery | `serviceSlides()` / `slides()` from the library | by craft, `CRAFT_SERVICES` | see 3b; curated (no feed) for IT support, apps, SaaS videos, AI automation |
| Industry page "Work in this industry" | case studies by `industry.slug`, brand studies by `industry.slug` (minus one a same-name case study tells), up to 2 AI films (one per brand), then `industryProjects().slice(0, 6)` | `industries/[slug]/page.tsx` l.95 to 118 | see 5e |
| Location pages | `proofProjects()` (real projects by market, max 6), `marketStudies()` (Gulf pages only), ZAJEL on UAE pages, one hand-picked hero project | `LocationPage.tsx` l.211 to 247, l.350 to 353, `places/markets.ts` | Kerala: Bosq, HSC, Clarix, Xale, Kursii, Branch Accounts CRM (+ Brand Reels hero); Kochi*: Clarix, Defzen, Shine On, Bosq, HSC, Xale (+ Defzen hero); Dubai: Tea Today x2, Tailor, Blaze + ZAJEL; GCC: Tagus + Tea Today x2, Blaze, Tailor + ZAJEL; Riyadh*: Tagus + the 4 Gulf projects; Qatar*: the 4 Gulf projects |
| Calicut web design page | `cityPageProof()` over `city-pages.ts` rows | `gates.ts` l.156 | Luxart, Hiline, Skymark, Clarix (DiYES linked in an FAQ) |
| Home | wall (`wallDeck`), rail (`cards()`), proof story (`homeProof` + rotating client + 3 stores), showreel (Brand Reels, Proteinuts, Skymark), reels strip, AI teaser, client marquee (`company.ts clients`) | `src/app/page.tsx` | wall pool: 180 pieces from 34 names (every client); first paint 44 pieces from 34 names; rail pool 24 (19 project clients + 5 brand books); rail today: Tejori, Damascas, Furnixr, Tagus, HSC, Clarix (brand book), Willmount, TBJ |
| Closing card ("footer wall") on every page | `slides({ exclude: hiddenIds(page's client) })`, 16 per page | `CTABand.tsx` | whole library minus ReelsBuddy and the page's own client; decorative, no links |
| Mega menu | `navPreviews()` | `work-slides.ts` l.1460 | see 3b |
| People | `profile.ts` | `SEARCH_WORK` (Clarix, Xale, ReelsBuddy) for Althameem; `BRAND_PROJECTS` (Kursii, Proteinuts packaging, Tea Today packaging) + the branding hub for Fidal | 6 items linked; the 5 brand books named in one row, not linked |
| llms.txt | `llms.txt/route.ts` | work lines `realProjects.filter(indexable).slice(0, 12)` (l.75); every indexable case and brand study; stores and AI videos one line each | 12 of 24 `/work` pages listed |
| Sitemaps | `sitemap-work.xml`, `sitemap-case-studies.xml`, `sitemap-pages.xml` | indexable pages | 24 `/work` pages (23 in the build + Tejori), 14 case studies, branding hub + 5 brand studies (no Welt), `/ai-videos` |
| `/about` strip | `slides({})`, 24, links | `about/_components/WorkStrip.tsx` | whole library, rotating |

## 5. Gaps: qualifies but does not appear (with the reason in code)

### 5a. `/work` grid and chips (the founder's question)

Reason for every row: `/work` reads only `projects` (`page.tsx` l.31), and the chips filter `Project.categories`. Brand studies (`BrandStudy`), case studies (`CaseStudy`), AI films (`AiVideo`) and the Xale films (`SaasVideo`) are other types with no `categories`, so they can never be a tile or be counted, unless a `Project` entry points at them (only `caseStudy` exists for that, and only for a `CaseStudySlug`).

| Chip | Today | Missing (qualifies by its own services or kind) | Notes |
|---|---|---|---|
| Websites | 6 (3 of them stores) | case studies: Clarix (designed and built, CMS), DiYES (landing page), Luxart (designed and built), Yesjay (built), ZAJEL (new zajel.com), Xale (xale.in), ReelsBuddy (reelsbuddy.co.in), Skymark (case; its design is already a tile), Hiline (case; its first site is already a tile) | 7 websites we built have no tile; every one of them has a living site capture already |
| E-commerce | 3 | none | complete |
| CRM & Software | 1 (Branch Accounts CRM) | Xale (CRM), ReelsBuddy (ERP), ZAJEL (customs portal), Skymark (custom CRM, reported) | |
| Apps | chip hidden (0) | Xale (Android counsellor app), ZAJEL (app UI, development support) | the app development page is noindex until 2 shipped apps (BRIEF A11); a chip is a separate decision |
| UI/UX | 5 | Xale, Clarix, ZAJEL, Skymark (case), Hiline (case) | |
| Branding | 5 | brand studies Damascas, Ynad, Tagus, Clarix (brand book), TBJ; Welt (proposal); Clarix case (lists branding, but its brand chapter is the brand book) | the founder's example |
| Packaging & Print | 6 | Ynad (amenities, linen), Tagus (cartons, tape) | both list `packaging-design` |
| Social | 11 | case studies: TasHeel (39K), VONA, Clarix, Luxart, Hiline; and Willmount, Big Deals, Skymark (their cases, beside their existing project tiles) | |
| Performance | 1 (Evergreen) | case studies: VONA (50+ admissions, reported), Clarix (1,466 enquiries, Meta's count), Skymark (over ₹15 lakh, reported), DiYES, Hiline, Luxart, Big Deals, TasHeel | the thinnest chip against our best results |
| Video | 4 | case studies: Xale (10 product films), Clarix, DiYES, VONA, Skymark, Luxart, Big Deals, TasHeel, ReelsBuddy, ZAJEL (AI film); AI films: Selvi Furniture (11), Ynad, Tailor on Wheels, ZAJEL, Lounge chair | Tejori's reels are now credited in text but have no files and no video service |
| SEO | 2 (Clarix, Xale) | ReelsBuddy (verified Google screenshot), ZAJEL (SEO scope) | |
| Industry menu | see 5e | Hiline and Big Deals cases (real estate); DiYES, VONA, Skymark, TasHeel (education); Damascas (restaurants); Willmount, Ynad (hotels); Luxart (construction); Selvi (retail, film); Clarix brand book and Welt (education) | |

Also missing from `/work`: any link to `/case-studies/branding` or `/ai-videos` (the build's `/work` main links only `/case-studies`, `/services/ecommerce-development` and the items).

### 5b. Category and service disagree inside a project (same work, different surfaces)

A project's chips (`categories`) drive `/work`; its `services` drive the service pages (`projectsByService`) and part of the slider feeds. 8 projects disagree:

| Project | Has the chip, not the service | Has the service, not the chip | Effect |
|---|---|---|---|
| tea-today-brand-identity | Packaging & Print | - | on `/work?type=packaging-print`, not on `/services/packaging-design` |
| moto-craze-brand-identity | Packaging & Print | - | same |
| proteinuts-packaging | - | video production | on `/services/video-production` (it has the product film), not on `/work?type=video` |
| brand-reels-collection | Social | - | on `/work?type=social`, not on `/services/social-media-marketing` |
| proteinuts-ecommerce | Websites | - | on `/work?type=websites`, not on `/services/web-development` (the stores showcase link covers it) |
| healthy-sugar-company-ecommerce | Websites | - | same |
| furnixr-ecommerce | Websites | - | same |
| evergreen-video-ads-print | - | IT support (no chip exists) | fine; the only IT support project |

### 5c. Brand hub and cross-links (the mirror of 5a)

- `/case-studies/branding` lists only the 6 books. The 5 identity and packaging projects (Kursii, Tea Today x2, Moto Craze, Proteinuts) are never shown or linked there (`branding/page.tsx` reads `brandStudies` only).
- The `/work` pages of those 5 projects do not link the branding hub or any brand book (build scan).
- Ynad's AI film ("Escape to the hills") and Ynad's brand book do not link each other; nor do Tailor on Wheels' AI film and its `/work` page. ZAJEL's case study does link its film.
- The home rail mixes projects and brand books (`cards()`), so the home already treats brand books as portfolio work while `/work` does not.

### 5d. Service pages

Proof sections are complete by their own rule (every tagged real project and every linkable case study listing the service, checked against the build). The gaps are in the picture feeds (hero wall, "What's included" gallery, home bento, location tiles, mega menu), which come from slide crafts, not from `services`:

| Service | Items that list it | In its picture feed |
|---|---|---|
| Performance marketing | 9 (Evergreen, Clarix, DiYES, VONA, Skymark, Hiline, Luxart, Big Deals, TasHeel) | VONA only (the only "ads" slides) |
| Video production | Proteinuts packaging, Evergreen, Skymark Reels, Brand Reels + 9 case studies (Bosq, Clarix, DiYES, VONA, Skymark, Luxart, Big Deals, TasHeel, ReelsBuddy) | Skymark, Bosq, TasHeel, Evergreen, Proteinuts, Brand Reels; not Clarix, DiYES, VONA, Luxart, Big Deals, ReelsBuddy |
| Social media | 10 projects (Brand Reels has the chip, not the service) + 8 case studies | all 10 projects + TasHeel, Willmount (case), Damascas (a book mockup); not Clarix, VONA, Hiline, Luxart |
| SEO | Clarix, Xale, ReelsBuddy, ZAJEL | Clarix, Xale |
| Packaging | Kursii, Proteinuts, Evergreen, Tea Today Packaging, Ynad, Tagus | Ynad, Tea Today, Evergreen, Proteinuts (Kursii's and Tagus' pages are all crafted "identity") |
| SaaS videos, AI automation, IT support | Xale; Xale, ReelsBuddy, DiYES; ZAJEL, Evergreen | none (curated walls and menu word tiles) |
| CRM | Accounts CRM, Xale, ReelsBuddy, Skymark | Xale, ReelsBuddy, Accounts CRM |

The packaging page's brand strip shows all 6 books although only Ynad and Tagus list packaging (`BrandStudiesStrip` takes no filter).

### 5e. Industry pages

| Industry | Shown | Qualifies but missing | Why |
|---|---|---|---|
| Education | 6 cases, 4 projects | Clarix brand book; Welt (proposal) | brand book suppressed when a case study with the same name is on the page (`page.tsx` l.102 to 107: the name rule); Welt is noindex |
| Hotels | Willmount, Ynad book, Ynad film, Kuruva, Willmount social | - | |
| Retail | Kursii, Proteinuts Store, Furnixr, Selvi film | Branch Accounts CRM, Brand Reels | `industryUnconfirmed` (by design) |
| Construction | Luxart, Evergreen x2, Blaze, Defzen | Bosq, Shine On | `industryUnconfirmed` |
| Fashion (noindex) | Tailor on Wheels + its film | - | 1 real project; the gate needs 2 or one study (`gates.ts` l.108) |
| Beauty (noindex) | Tejori | - | same gate: Tejori alone does not open the page |
| none | - | Bosq (office furniture), Yesjay (professional services), ReelsBuddy (video production), ZAJEL (logistics), Tagus (logistics), TBJ (music), Lounge chair film | no `IndustrySlug` for their sector, so they never reach an industry page or the `/work` industry menu |

Every industry page caps projects at 6 (`slice(0, 6)`, l.95); none is over 6 today (education has 4).

### 5f. Location pages

- Kerala and Kochi read projects only (by market). Kerala clients told in case studies never appear there unless a project points at them: DiYES, VONA, Luxart, Yesjay, TasHeel, Skymark, Hiline, Big Deals, Willmount, ReelsBuddy. Bosq, Clarix and Xale appear only through their tiles.
- Brand books whose credits link the Kerala page (`market.href`: Damascas, Ynad, Clarix) are not shown on it: `marketStudies()` runs on Gulf pages only (`LocationPage.tsx` l.236 to 247). The Gulf side works (Tagus on GCC and Riyadh).
- The Kochi, Riyadh and Qatar gates count only projects with `locationVerified` (none set), so Kochi clients with published places in case studies (Yesjay: Aluva and Kochi; Willmount: Kochi; Clarix: Kochi and Calicut) do not help it (by design until the founder confirms; unlike the Calicut web page, whose rows are case studies).
- Tejori (market India) joins the Kerala page's pool but not its 6 (Kerala-located projects lead).

### 5g. Home

- Rail: case studies are excluded by design ("case studies have their own section"), and one card per client: Tea Today identity, Moto Craze identity, Skymark website, Proteinuts packaging and Evergreen video never ride the rail (their sibling project wins).
- Proof story: one rotating client case study a day; Clarix fixed.
- Client marquee (`company.ts clients`, "Real clients (from the previous site)"): missing clients whose work is published: DiYES, VONA, Luxart, Yesjay, TasHeel, ZAJEL, Bosq, The Healthy Sugar Company, Furnixr, Damascas, Ynad, Tagus, TBJ, Tejori, Selvi Furniture.
- The wall covers everyone (34 names in its pool). Pieces with no picture in the library never reach it: Hiline and Big Deals case studies (see 2b), Welt (proposal), Xale films, and the lounge-chair film (held for its baked-in typo, `wall.ts`).

### 5h. Other surfaces

- llms.txt: work lines stop at 12 (`slice(0, 12)`, l.75). Missing: Big Deals, Evergreen Social, Blaze, Tailor on Wheels, Defzen, Kuruva, Willmount social, Shine On, Brand Reels, HSC, Furnixr (the two stores are named in the stores line) and Tejori. AI film clients are not named (one `/ai-videos` line); Xale films only through the SaaS service line.
- People: Fidal's work links Kursii, Proteinuts packaging, Tea Today packaging and the branding hub; Tea Today identity and Moto Craze identity are not listed, and the 5 brand books are named in one row without links.
- Selvi Furniture: 11 of our 15 AI films, credited "For Selvi Furniture" (it counts in "Brands partnered"), yet no project, case study, brand book, client-marquee entry or `/work` tile.
- Tejori: reels credited (`d7f9a70`) without a Video chip, a video service or reel files.
- Pictures on disk that no built page shows (59 of 367 files under `public/work`, `public/case-studies`, `public/ai-videos`): 9 are Tejori's (the build predates its merge). Held back on purpose, per the code: Big Deals' Dubai reel, "Invest in Dubai" and pre-launch stills and Ad Library capture (pending the founder); Willmount's Sep 2026 reels (not ours); Ynad's palette page (typo); VONA site captures (vonasod.com is not ours). Not explained in the code (check before using): Luxart (3), Clarix BCA guide captures (4), Xale extras (4), Hiline account captures (3), Yesjay inner pages (2), logos, and 2 store collection captures.

## 6. What each `/work` chip would show if every qualifying item appeared

One tile per canonical URL. Today = live, release branch with Tejori. Case studies counted by their own `services`; brand studies by theirs (branding, plus packaging for Ynad and Tagus). A case study that already has a tile for that chip (Bosq in Video, Clarix and Xale in SEO) is not counted twice.

| Chip | Today | + case studies | + brand studies | Would show | Distinct clients | Same client twice in the chip |
|---|---|---|---|---|---|---|
| Websites | 6 | +9 | 0 | 15 | 13 | Skymark (website project + case), Hiline (website project + case) |
| E-commerce | 3 | 0 | 0 | 3 | 3 | - |
| CRM & Software | 1 | +4 (Xale, Skymark, ReelsBuddy, ZAJEL) | 0 | 5 | 5 | - |
| Apps | 0 (hidden) | +1 (Xale lists app development; ZAJEL's app chapter qualifies too, though its `services` say custom software and only `PROOF` adds it to the apps page) | 0 | 1 (2 with ZAJEL) | 1 to 2 | - |
| UI/UX | 5 | +5 (Xale, Clarix, Skymark, Hiline, ZAJEL) | 0 | 10 | 8 | Skymark, Hiline |
| Branding | 5 | +1 (Clarix case) | +5 (+1 Welt proposal) | 11 (12 with Welt); 10 (11) if Clarix shows once, as its brand book | 9 | Tea Today (identity + packaging), Clarix (case + book) |
| Packaging & Print | 6 | 0 | +2 (Ynad, Tagus) | 8 | 7 | Tea Today |
| Social | 11 | +8 | 0 | 19 | 16 | Skymark (reels + case), Big Deals (social + case), Willmount (social + case) |
| Performance | 1 | +8 | 0 | 9 | 9 | - |
| Video | 4 | +10 | 0 | 14 (+5 AI film tiles if films join: Selvi, Ynad, Tailor on Wheels, ZAJEL, lounge chair) | 13 | Skymark (reels + case); ZAJEL (case + film) if films join |
| SEO | 2 | +2 (ReelsBuddy, ZAJEL) | 0 | 4 | 4 | - |
| All (Real work) | 27 | +11 case studies without a tile | +5 (+Welt) | 43 (44 with Welt); + up to 5 AI film tiles | | |

AI (no chip today): Xale (AI automation, product films), ZAJEL (AI film) and the 15 AI films (5 credits). An "AI" chip would hold 2 case studies + 5 film groups.

Industry menu if case and brand studies joined: real estate 2 to 4, education 4 to 9 (10 with Welt; the 9 include Clarix's book), restaurants 2 to 3, hotels 2 to 4, construction 4 to 5; others unchanged (retail, fashion and hotels also gain an AI film each if films join).

## 7. Duplicates: same work in two places, and how they relate today

| Client | Entries | Relation today | On `/work` today |
|---|---|---|---|
| Clarix | project `clarix-education-seo` (`caseStudy: clarix`), case study `clarix`, brand book `clarix-education` | project has no page, its tile opens the case study; case study and book link each other (`related` both ways) | SEO tile and the Deep dives tile both open `/case-studies/clarix`; the book is absent |
| Xale | project `xale-crm-seo` (`caseStudy: xale`), case study `xale`, 10 SaaS films | same as Clarix; the films sit on the SaaS page and in the case study | SEO tile + Deep dives tile, same URL |
| Bosq | project `bosq-3d-chair-films` (`caseStudy: bosq`), case study `bosq` | project has no page | Video tile + Deep dives tile, same URL |
| Skymark | projects `skymark-education-website`, `skymark-reels` (`story`), case study `skymark-education` | both ways linked | 2 tiles + Deep dives |
| Hiline | project `hiline-website` (`story`), case study `hiline-developers` | both ways linked | 1 tile + Deep dives |
| Big Deals | project `big-deals-social` (`story`), case study `big-deals-realtors` (`related` back) | both ways linked | 1 tile + Deep dives |
| Willmount | project `willmount-social` (`story`), case study `willmount` | both ways linked | 1 tile + Deep dives |
| ZAJEL | case study `zajel`, AI film `every-city-has-its-rhythm` | case study links the film | Deep dives only |
| Ynad | brand book, AI film `escape-to-the-hills` | not linked | absent |
| Tailor on Wheels | project `tailor-on-wheels-social`, AI film `once-she-stitched` | not linked | 1 tile |
| Tea Today, Moto Craze, Proteinuts, Evergreen | two projects each | linked to each other | 2 tiles each |
| HSC, Furnixr, Proteinuts Store | projects and the stores showcase (`href` to the same `/work` page) | same URL | 1 tile each |

Rules already in the data that a fix has to keep: one intent, one URL (`caseStudy` projects have no `/work` page and open the case study); `story` projects keep their own page and link the full story; the Welt proposal is noindex, labelled "proposal" and out of every slider; ReelsBuddy is hidden from every-page feeds (`SITEWIDE_HIDDEN`); ZAJEL follows `isCaseStudyLinkable`; concepts never on the live site.

## 8. Constraints a fix must respect

- The SEO lint recounts the portfolio (`scripts/seo-lint.mjs` l.684 to 800): the "Real work, N projects" grid label, the `/work` CollectionPage JSON-LD item count, the live result line ("N projects") and every printed "N portfolio projects" (home, /about, /work, llms.txt) must all equal `realProjects.filter(real).length` (27 now), mirrored in `site.ts countableStats[0]`. Adding brand books or case studies to the grid as non-projects breaks this unless the count's definition and the lint change together; adding them as `Project` entries changes the site-wide number (27 to 32, or 43 with every case study).
- "Brands partnered" (31 with Tejori) is recounted from the JSON-LD of `/work` and `/case-studies` pages plus the `/ai-videos` credits, so re-showing existing work does not change it.
- `projectHref()` only knows `caseStudy` (a `CaseStudySlug`): a project pointing at a brand book needs a new field or a wider type.
- The `/work` hero's industry and market counts are computed from projects only.
- `?type=` is UI only; `/work` stays the canonical.

## 9. For the crop fix (data facts, not checked in a browser)

All social covers are square images (`ratio: 1`), and `PORTRAIT_SAFE` in `project-meta.ts` (l.201) marks them "tall". On lg screens each archive row has a fixed height (`LG_H`: L = clamp(360px, 34vw, 540px), M = clamp(260px, 24vw, 380px)) while the slot width follows the 12 columns of the 1,520 px container, and `TileArt` draws stills with `object-cover`. When a filter leaves no tile of the shape a slot wants, `packArchive` takes the next tile anyway (`if (pick === -1) pick = 0`, `archive-layout.ts`), so a square or tall cover can land in a wide slot and lose top and bottom. Simulated at 1680 px (gap 24 px), production and release before Tejori, `?type=social`:

| Tile | Slot | Box (px, w x h) | Result |
|---|---|---|---|
| Kuruva Island Resort | span 6, M row | about 748 x 380 (1.97 : 1) | top and bottom cut, about 49% of the height |
| Shine On Cleaning | span 8, L row | about 1005 x 540 (1.86 : 1) | about 46% cut |
| Blaze Electromechanical | span 3, M row | about 362 x 380 | fits (5% off the sides) |
| Defzen Projects | span 3, M row | about 362 x 380 | fits |

That matches the founder's screenshot. With Tejori merged the social filter re-flows: Willmount (span 8, about 46%) and Shine On (span 6, about 49%) are cut, and Tejori (cover 0.8 : 1, shaped "square") sits in a span 7 L slot and loses about 51%. Other heavy cuts in the same simulation: Bosq's 9:16 film poster in `?type=video` (span 6 M, about 71%), Evergreen's film poster (41% to 51%), Tea Today identity in the unfiltered grid (span 6 M, about 35%), Tejori in the unfiltered grid with Tejori merged (about 38%), and most square covers in 4-column M slots (about 23%). In `?type=branding` at 1680 px no tile loses more than about 23%. Full table: `crop-1680.txt`.
