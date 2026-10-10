# Work surfaces audit (auditor B: rendered pages)

7 Oct 2026, about 18:45 to 19:30 IST. Read-only. Everything below comes from the rendered pages, not from the source, unless it says so.

## 0. What was crawled, and how

- **Build**: the live-mode production build of `release/push-20` at `scratchpad/rel20-a` (VERCEL_ENV=production, so concepts are hidden, as on marketlube.in), served with `next start` on port 3311. Server killed at the end.
- **Static HTML** (what search engines and AI crawlers read): 91 pages. Home, /about, /work, /case-studies, /case-studies/branding, /services, /industries, /ai-videos, /contact, /careers, /blog, both /people pages, all 16 service pages (app development included, noindex), all 12 industry pages (4 are noindex), the 6 location pages (3 noindex), /web-design-company-calicut, all 14 case studies, all 6 brand studies (Welt is noindex) and all 23 /work project pages. Also all 72 blog posts, and the JSON behind the mega menu (`/nav-previews.json`) and the home wall (`/wall-deck.json`).
- **Client DOM** (silent Chrome: channel chrome, `--mute-audio`, volume-0 init script, one browser at a time, through `bin/heavy`, no app links clicked): /work at 1680 x 1050 in 26 states (all 11 `?type=` values, all 12 `?industry=` values, `?view=index` and a bogus type), with the Industry menu opened in each state to read its counts; all 91 pages at 1440 x 900, scrolled to the bottom; the mega menu opened by hover; a crop measurement of every /work tile at 1280, 1440 and 1680 wide.
- The client DOM showed exactly the same work links as the static HTML on every page (only in-page `#` anchors differed), so the static HTML is complete for links.
- **Production** (marketlube.in, push 19) checked where useful: /work has the same 26 tiles in the same order, the same 14 Deep dives and no brand-study link; /case-studies, /case-studies/branding and /services/branding list the same six brand studies; the crops at 1680 are identical (section 10).
- **Not in this build**: `content/tejori` was merged into `release/push-20` at 18:59 (2f1a614, d7f9a70), after rel20-a was built. Tejori is one more real project (category social, industry beauty-wellness, market india). Once it is in, /work reads All 27, Social Media 11, and Beauty & Wellness 1 appears in the Industry menu (the hero's Industries goes from 9 to 10). Nothing else below changes. `fix/push-20` (closing card wall, Clarix hub card) changes no links.

## 1. The answer to "why only 5 in Branding?"

/work is built from one list only: the 26 real projects in `src/content/projects/real.ts` (23 have a /work page; Bosq, Clarix and Xale open their case study). The brand studies (`brand-studies.ts`) and the case studies (`case-studies.ts`) are separate lists that /work never puts in its grid, its filters or its counts.

- **Branding 5** = Kursii, Tea Today, Moto Craze (branding projects) plus Proteinuts and Tea Today Packaging (packaging projects that also carry branding).
- **Not there**: Damascas, Ynad Mount Resort, Tagus Global, Clarix Education (brand identity) and TBJ, the five published brand studies, plus the Welt International proposal (noindex, labelled "Brand proposal"). /work has no tile, no link and no count for any of them, in any filter or in the Index view.
- **Clarix** is on /work once, as "Clarix Education · SEO · 2026". So it is missing from Branding, Websites, UI/UX, Social Media, Performance and Video, although its case study says the work covered all of those and a brand study exists.
- **Case studies**: 11 of the 14 are not tiles (DiYES, VONA, Skymark Education, Hiline Developers, Luxart Builders, Yesjay, Big Deals Realtors, TasHeel, Willmount, ReelsBuddy, ZAJEL). They appear only in the "Deep dives" band between the grid and the footer. That band shows all 14 in every filter (it ignores the filter), adds nothing to any count, and is absent from the Index view.
- **AI films and SaaS films**: the 15 AI films (11 for Selvi Furniture, 1 each for ZAJEL, Ynad Mount Resort and Tailor on Wheels, 1 with no client) and Xale's 10 SaaS explainer films are not on /work at all. /work's page body does not even link to /ai-videos; only the footer does.
- **Where the brand studies are shown instead**: home ("Selected work" rail, 4 of them), the /about slider (4), /case-studies (all 6), /case-studies/branding (all 6), /services/branding and /services/packaging-design (all 6 each), two industry pages (Damascas on restaurants, Ynad on hotels), the GCC and Riyadh pages (Tagus), the mega menu's Branding row (all its slides are brand studies) and the home wall.
- **Constraint for the fix** (source, not rendered): `scripts/seo-lint.mjs` (about lines 684 to 800) fails the build unless the "Real work" grid count, the result line, the /work JSON-LD list and every printed "N portfolio projects" all equal the count of real.ts. Adding studies as tiles therefore needs a counting decision (count them, or show them in their own counted section) in the same change.

## 2. Top findings, ranked

1. **Every "See all work" link from a service or industry page lands on a filter that shows less than the page that sent you**:

| Page | Work it shows ("Work that proves it" or "... work.") | Its link to /work | That filter shows |
|---|---|---|---|
| /services/performance-marketing | 9 (Evergreen + 8 case studies) | ?type=performance | **1** (Evergreen) |
| /services/social-media-marketing | 17 (9 projects + 8 case studies) | ?type=social | 10 |
| /services/branding | 12 (5 projects, Clarix case study, 6 brand studies) | ?type=branding | **5** |
| /services/packaging-design | 11 (5 projects + 6 brand studies) | ?type=packaging-print | 6 |
| /services/video-production | 13 (4 projects + 9 case studies) + AI videos | ?type=video | **4** |
| /services/web-development | 12 (3 projects + 9 case studies) | ?type=websites | 6 |
| /services/ui-ux-design | 10 (5 projects + 5 case studies) | ?type=ui-ux | 5 |
| /services/crm-development | 4 (Branch Accounts CRM, Xale, Skymark, ReelsBuddy) | ?type=crm-software | **1** |
| /services/seo | 4 (Clarix, Xale, ReelsBuddy, ZAJEL) | /work (unfiltered; an SEO filter exists) | 26 (SEO filter: 2) |
| /services/custom-software-development | 3 case studies | /work (unfiltered) | 26, none of the 3 is a tile except Xale (as SEO) |
| /services/ai-automation | 3 case studies | /work (unfiltered) | 26, same |
| /services/it-support | 2 (ZAJEL, Evergreen) | /work (unfiltered) | 26 |
| /services/app-development (noindex) | 2 (ZAJEL, Xale) | /work (unfiltered) | 26; `?type=apps` gives "Nothing here yet" |
| /industries/education | 8 (2 projects + 6 case studies) | ?industry=education | **4** |
| /industries/real-estate | 4 (2 projects + 2 case studies) | ?industry=real-estate | 2 |
| /industries/hotels-tourism | 4 (2 projects, Willmount case study, Ynad brand study) | ?industry=hotels-tourism | 2 |
| /industries/restaurants-cafes | 3 (Tea Today x2, Damascas brand study) | ?industry=restaurants-cafes | 2 |
| /industries/construction-interiors | 5 (4 projects + Luxart) | ?industry=construction-interiors | 4 |
| /industries/retail-ecommerce, automotive, fmcg-food-brands, fashion-textiles | 3, 2, 2, 1 | their filter | 3, 2, 2, 1 (match) |
| 6 location pages ("Work for Gulf brands" etc.) | 4 to 7 each | /work (unfiltered; there is no market filter) | 26 |

2. **Two "Branding" sets with no overlap.** The mega menu's Branding row previews only brand studies (Clarix Education, Ynad, Tagus, TBJ, Damascas). /work?type=branding shows none of them, only Kursii, Tea Today, Moto Craze, Proteinuts, Tea Today Packaging. The same split shows on other rows: the mega menu's Web Design row is Luxart, Yesjay, Xale, Clarix, DiYES, ZAJEL and Skymark (all case studies), while /work?type=websites is HSC, Skymark, Proteinuts Store, Hiline, Moto Craze Website and Furnixr (only Skymark is in both). Performance in the menu is VONA only; on /work it is Evergreen only. UI/UX in the menu is ZAJEL, Xale, Clarix, DiYES, Skymark; on /work it is Skymark, Proteinuts Store, Branch Accounts CRM, Hiline, Moto Craze Website.
3. **11 of the 30 "brands partnered" have no tile on /work**: Damascas, Ynad Mount Resort, Tagus Global, TBJ and Selvi Furniture are not on /work at all; DiYES, VONA, Luxart Builders, Yesjay, TasHeel and ZAJEL appear only in the Deep dives band. The 19 client brands with tiles plus these 11 make the 30 printed on home ("Trusted by 30 brands"), /about ("Brands partnered 30") and llms.txt.
4. **The portfolio is one-way.** /work links into case studies (3 tiles and the Deep dives band), but no case-study page, no brand-study page, /case-studies and /case-studies/branding ever link back to /work in their body (header and footer only). Brand studies and the branding projects on /work never link to each other in either direction.
5. **Home and /about promise /work, then show other things.** Home's "Selected work" rail has 8 cards, 4 of them brand studies (Damascas, Ynad, TBJ, Tagus), and ends "26 portfolio projects · all work", which goes to /work, where none of those 4 exist. The /about hero slider links 13 places; 8 have no tile on /work (Damascas, Ynad, Tagus, TBJ and Selvi Furniture's AI film are not on /work at all; ZAJEL, VONA and Luxart only in the Deep dives band), and its button is "See the work".
6. **The Deep dives band ignores the filter.** "5 projects in Branding" is followed by 14 case studies, none of them a brand study and only Clarix with any branding. "4 projects for Education" is followed by 6 education case studies that the 4 leaves out.
7. **Crops (the founder's point 1)**: confirmed in this build and in production; it is not only social. At 1280 to 1680 wide, 15 tile states show less than 80% of the picture, worst Evergreen at 29 to 31% of its height in Packaging & Print and Performance, and Bosq at 29 to 31% in Video. The founder's two: Kuruva shows 52 to 55% of its height, Shine On 55 to 58% (section 10).

## 3. /work, every filter state (rendered at 1680 wide, the Industry menu opened in each)

- Hero facts: "Portfolio projects 26 · Industries 9 · Markets 4" (counted from the 26 only, so Saudi Arabia, home to Tagus, is not a market here).
- Tabs and counts in the default state: All 26 · Websites 6 · E-commerce 3 · CRM & Software 1 · UI/UX 5 · Branding 5 · Packaging & Print 6 · Social Media 10 · Performance 1 · Video 4 · SEO 2. There is no Apps tab (no project carries it).
- Industry menu: All industries 26 · Real Estate 2 · Education 4 · Restaurants & Cafés 2 · Hotels & Tourism 2 · Retail & E-commerce 3 · Construction & Interiors 4 · Automotive 2 · Fashion & Textiles 1 · FMCG & Food 2. Healthcare, Jewellery and Beauty & Wellness are not offered.
- "The services behind the work" (bottom of /work) prints: Social Media Marketing 10 · Web Design & Development 6 · Packaging Design 6 · UI/UX Design 5 · Branding 5 · Video Production 4 · E-commerce Development 3 · SEO & AI Search 2 · CRM Development 1 · Performance Marketing 1. Those service pages show 17, 12, 11, 10, 12, 13, 3, 4, 4 and 9 pieces of work. Portals & Custom Software, AI Automation, IT Support, AI Video Production and SaaS Explainer Videos are not listed, though each has proof on its own page.
- URL-only states: `?type=apps` and `?industry=healthcare|jewellery|beauty-wellness` print "0 projects" and "Nothing here yet. No projects match that combination so far." (no tab or menu item leads there, and no page links to them). `?type=bogus` falls back to All.
- `?view=index`: 26 rows, the same 26, no Deep dives band, so 11 case studies and all brand studies are absent from this view entirely.
- Grid tiles that open a case study instead of a /work page: Bosq (Video · 2024), Clarix Education (SEO · 2026), Xale CRM (SEO).

| URL state | Printed result line | Real work tiles shown (title, label, link) | Deep dives band | Industry menu counts inside this state |
|---|---|---|---|---|
| `(all)` | 26 projects | Kursii (Branding) wp:kursii-seating-brand-identity; Skymark Education (Websites) wp:skymark-education-website; Proteinuts (Packaging & Print) wp:proteinuts-packaging; Proteinuts Store (E-commerce) wp:proteinuts-ecommerce; Evergreen Social (Social Media) wp:evergreen-social; Evergreen (Video) wp:evergreen-video-ads-print; Big Deals (Social Media) wp:big-deals-social; Tea Today (Branding) wp:tea-today-brand-identity; Bosq (Video · 2024) cs:bosq; Clarix Education (SEO · 2026) cs:clarix; Branch Accounts CRM (CRM & Software) wp:accounts-crm-dashboard; Hiline (Websites) wp:hiline-website; Tailor on Wheels (Social Media) wp:tailor-on-wheels-social; Skymark Reels (Video) wp:skymark-reels; Blaze Electromechanical (Social Media) wp:blaze-electromechanical-social; Defzen Projects (Social Media) wp:defzen-projects-social; Tea Today Packaging (Packaging & Print) wp:tea-today-packaging; Moto Craze (Branding) wp:moto-craze-brand-identity; Moto Craze Website (Websites) wp:moto-craze-website; The Healthy Sugar Company (E-commerce · 2026) wp:healthy-sugar-company-ecommerce; Xale CRM (SEO) cs:xale; Kuruva Island Resort (Social Media) wp:kuruva-island-resort-social; Willmount (Social Media) wp:willmount-social; Brand Reels (Video) wp:brand-reels-collection; Shine On Cleaning (Social Media) wp:shine-on-cleaning-social; Furnixr (E-commerce) wp:furnixr-ecommerce | 14 case studies (unfiltered) | All industries 26, Real Estate 2, Education 4, Restaurants & Cafés 2, Hotels & Tourism 2, Retail & E-commerce 3, Construction & Interiors 4, Automotive 2, Fashion & Textiles 1, FMCG & Food 2 |
| `?type=websites` | 6 projects in Websites | The Healthy Sugar Company (E-commerce · 2026) wp:healthy-sugar-company-ecommerce; Skymark Education (Websites) wp:skymark-education-website; Proteinuts Store (E-commerce) wp:proteinuts-ecommerce; Hiline (Websites) wp:hiline-website; Moto Craze Website (Websites) wp:moto-craze-website; Furnixr (E-commerce) wp:furnixr-ecommerce; + lime 'Your project could be here' filler (/contact) | 14 case studies (unfiltered) | All industries 6, Real Estate 1, Education 1, Retail & E-commerce 2, Automotive 1, FMCG & Food 1 |
| `?type=ecommerce` | 3 projects in E-commerce | The Healthy Sugar Company (E-commerce · 2026) wp:healthy-sugar-company-ecommerce; Proteinuts Store (E-commerce) wp:proteinuts-ecommerce; Furnixr (E-commerce) wp:furnixr-ecommerce; + lime 'Your project could be here' filler (/contact) | 14 case studies (unfiltered) | All industries 3, Retail & E-commerce 2, FMCG & Food 1 |
| `?type=crm-software` | 1 project in CRM & Software | Branch Accounts CRM (CRM & Software) wp:accounts-crm-dashboard; + lime 'Your project could be here' filler (/contact) | 14 case studies (unfiltered) | All industries 1 |
| `?type=apps` | 0 projects | Nothing here yet. | hidden | All industries 0 |
| `?type=ui-ux` | 5 projects in UI/UX | Skymark Education (Websites) wp:skymark-education-website; Proteinuts Store (E-commerce) wp:proteinuts-ecommerce; Branch Accounts CRM (CRM & Software) wp:accounts-crm-dashboard; Hiline (Websites) wp:hiline-website; Moto Craze Website (Websites) wp:moto-craze-website | 14 case studies (unfiltered) | All industries 5, Real Estate 1, Education 1, Retail & E-commerce 1, Automotive 1 |
| `?type=branding` | 5 projects in Branding | Kursii (Branding) wp:kursii-seating-brand-identity; Proteinuts (Packaging & Print) wp:proteinuts-packaging; Moto Craze (Branding) wp:moto-craze-brand-identity; Tea Today (Branding) wp:tea-today-brand-identity; Tea Today Packaging (Packaging & Print) wp:tea-today-packaging | 14 case studies (unfiltered) | All industries 5, Restaurants & Cafés 2, Retail & E-commerce 1, Automotive 1, FMCG & Food 1 |
| `?type=packaging-print` | 6 projects in Packaging & Print | Kursii (Branding) wp:kursii-seating-brand-identity; Proteinuts (Packaging & Print) wp:proteinuts-packaging; Moto Craze (Branding) wp:moto-craze-brand-identity; Tea Today (Branding) wp:tea-today-brand-identity; Tea Today Packaging (Packaging & Print) wp:tea-today-packaging; Evergreen (Video) wp:evergreen-video-ads-print; + lime 'Your project could be here' filler (/contact) | 14 case studies (unfiltered) | All industries 6, Restaurants & Cafés 2, Retail & E-commerce 1, Construction & Interiors 1, Automotive 1, FMCG & Food 1 |
| `?type=social` | 10 projects in Social Media | Skymark Reels (Video) wp:skymark-reels; Evergreen Social (Social Media) wp:evergreen-social; Tailor on Wheels (Social Media) wp:tailor-on-wheels-social; Big Deals (Social Media) wp:big-deals-social; Brand Reels (Video) wp:brand-reels-collection; Blaze Electromechanical (Social Media) wp:blaze-electromechanical-social; Defzen Projects (Social Media) wp:defzen-projects-social; Kuruva Island Resort (Social Media) wp:kuruva-island-resort-social; Willmount (Social Media) wp:willmount-social; Shine On Cleaning (Social Media) wp:shine-on-cleaning-social | 14 case studies (unfiltered) | All industries 10, Real Estate 1, Education 1, Hotels & Tourism 2, Construction & Interiors 3, Fashion & Textiles 1 |
| `?type=performance` | 1 project in Performance | Evergreen (Video) wp:evergreen-video-ads-print; + lime 'Your project could be here' filler (/contact) | 14 case studies (unfiltered) | All industries 1, Construction & Interiors 1 |
| `?type=video` | 4 projects in Video | Skymark Reels (Video) wp:skymark-reels; Evergreen (Video) wp:evergreen-video-ads-print; Brand Reels (Video) wp:brand-reels-collection; Bosq (Video · 2024) cs:bosq | 14 case studies (unfiltered) | All industries 4, Education 1, Construction & Interiors 1 |
| `?type=seo` | 2 projects in SEO | Clarix Education (SEO · 2026) cs:clarix; Xale CRM (SEO) cs:xale | 14 case studies (unfiltered) | All industries 2, Education 2 |
| `?industry=real-estate` | 2 projects for Real Estate | Big Deals (Social Media) wp:big-deals-social; Hiline (Websites) wp:hiline-website | 14 case studies (unfiltered) | (type tabs) All 2, Websites 1, UI/UX 1, Social Media 1 |
| `?industry=healthcare` | 0 projects | Nothing here yet. | hidden | (type tabs) All 0 |
| `?industry=education` | 4 projects for Education | Clarix Education (SEO · 2026) cs:clarix; Skymark Education (Websites) wp:skymark-education-website; Skymark Reels (Video) wp:skymark-reels; Xale CRM (SEO) cs:xale | 14 case studies (unfiltered) | (type tabs) All 4, Websites 1, UI/UX 1, Social Media 1, Video 1, SEO 2 |
| `?industry=restaurants-cafes` | 2 projects for Restaurants & Cafés | Tea Today (Branding) wp:tea-today-brand-identity; Tea Today Packaging (Packaging & Print) wp:tea-today-packaging | 14 case studies (unfiltered) | (type tabs) All 2, Branding 2, Packaging & Print 2 |
| `?industry=hotels-tourism` | 2 projects for Hotels & Tourism | Kuruva Island Resort (Social Media) wp:kuruva-island-resort-social; Willmount (Social Media) wp:willmount-social | 14 case studies (unfiltered) | (type tabs) All 2, Social Media 2 |
| `?industry=retail-ecommerce` | 3 projects for Retail & E-commerce | Kursii (Branding) wp:kursii-seating-brand-identity; Proteinuts Store (E-commerce) wp:proteinuts-ecommerce; Furnixr (E-commerce) wp:furnixr-ecommerce; + lime 'Your project could be here' filler (/contact) | 14 case studies (unfiltered) | (type tabs) All 3, Websites 2, E-commerce 2, UI/UX 1, Branding 1, Packaging & Print 1 |
| `?industry=jewellery` | 0 projects | Nothing here yet. | hidden | (type tabs) All 0 |
| `?industry=construction-interiors` | 4 projects for Construction & Interiors | Evergreen (Video) wp:evergreen-video-ads-print; Evergreen Social (Social Media) wp:evergreen-social; Blaze Electromechanical (Social Media) wp:blaze-electromechanical-social; Defzen Projects (Social Media) wp:defzen-projects-social | 14 case studies (unfiltered) | (type tabs) All 4, Packaging & Print 1, Social Media 3, Performance 1, Video 1 |
| `?industry=automotive` | 2 projects for Automotive | Moto Craze (Branding) wp:moto-craze-brand-identity; Moto Craze Website (Websites) wp:moto-craze-website | 14 case studies (unfiltered) | (type tabs) All 2, Websites 1, UI/UX 1, Branding 1, Packaging & Print 1 |
| `?industry=fashion-textiles` | 1 project for Fashion & Textiles | Tailor on Wheels (Social Media) wp:tailor-on-wheels-social; + lime 'Your project could be here' filler (/contact) | 14 case studies (unfiltered) | (type tabs) All 1, Social Media 1 |
| `?industry=fmcg-food-brands` | 2 projects for FMCG & Food | The Healthy Sugar Company (E-commerce · 2026) wp:healthy-sugar-company-ecommerce; Proteinuts (Packaging & Print) wp:proteinuts-packaging | 14 case studies (unfiltered) | (type tabs) All 2, Websites 1, E-commerce 1, Branding 1, Packaging & Print 1 |
| `?industry=beauty-wellness` | 0 projects | Nothing here yet. | hidden | (type tabs) All 0 |
| `?view=index` | 26 projects | Kursii Branding Retail & E-commerce wp:kursii-seating-brand-identity; Skymark Education Websites Education wp:skymark-education-website; Evergreen Video Construction & Interiors wp:evergreen-video-ads-print; Proteinuts Packaging & Print FMCG & Food wp:proteinuts-packaging; Proteinuts Store E-commerce Retail & E-commerce wp:proteinuts-ecommerce; Big Deals Social Media Real Estate wp:big-deals-social; Evergreen Social Social Media Construction & Interiors wp:evergreen-social; Branch Accounts CRM CRM & Software wp:accounts-crm-dashboard; Tea Today Branding Restaurants & Cafés wp:tea-today-brand-identity; Bosq Video 2024 cs:bosq; Hiline Websites Real Estate wp:hiline-website; Blaze Electromechanical Social Media Construction & Interiors wp:blaze-electromechanical-social; Tailor on Wheels Social Media Fashion & Textiles wp:tailor-on-wheels-social; Clarix Education SEO Education 2026 cs:clarix; Skymark Reels Video Education wp:skymark-reels; Defzen Projects Social Media Construction & Interiors wp:defzen-projects-social; Moto Craze Branding Automotive wp:moto-craze-brand-identity; Tea Today Packaging Packaging & Print Restaurants & Cafés wp:tea-today-packaging; The Healthy Sugar Company E-commerce FMCG & Food 2026 wp:healthy-sugar-company-ecommerce; Moto Craze Website Websites Automotive wp:moto-craze-website; Kuruva Island Resort Social Media Hotels & Tourism wp:kuruva-island-resort-social; Willmount Social Media Hotels & Tourism wp:willmount-social; Xale CRM SEO Education cs:xale; Brand Reels Video wp:brand-reels-collection; Furnixr E-commerce Retail & E-commerce wp:furnixr-ecommerce; Shine On Cleaning Social Media wp:shine-on-cleaning-social | hidden | All industries 26, Real Estate 2, Education 4, Restaurants & Cafés 2, Hotels & Tourism 2, Retail & E-commerce 3, Construction & Interiors 4, Automotive 2, Fashion & Textiles 1, FMCG & Food 2 |
| `?type=bogus` | 26 projects | falls back to All: the same 26 tiles | 14 case studies (unfiltered) | as All |

## 4. Per surface: what it shows (title [label] or target)

Page body only. Header and footer are in section 4b. `[case study]` and `[brand study: kind]` name what the link opens; /work tiles carry their grid label. "Hidden wall" = the home hero's aria-hidden tile links (out of the tab order).

#### /
- Digital marketing agency in Calicut (Kozhikode) for brands ...: /work (all)
- Digital marketing agency · Calicut, Kerala: Kursii [Branding]; Proteinuts [Packaging & Print]; Big Deals Realtors [case study]; Hiline Developers [case study]; Skymark Education [case study]; Willmount [case study]; Evergreen [Video]; Moto Craze [Branding]; Tea Today [Branding]; Clarix Education [case study]; Blaze Electromechanical [Social Media]; Defzen Projects [Social Media]; Kuruva Island Resort [Social Media]; Shine On Cleaning [Social Media]; Tailor on Wheels [Social Media]; Xale CRM [case study]
- Made with AI. Directed by us.: AI videos page; AI film (mp4) every-city-has-its-rhythm; AI film (mp4) a-divine-visit; AI film (mp4) escape-to-the-hills; AI film (mp4) time-changes-comfort-remains; AI film (mp4) once-she-stitched; AI film (mp4) lounge-chair-in-the-round
- Selected work: Damascas [brand study: Brand guidelines]; Furnixr [E-commerce]; Ynad Mount Resort [brand study: Brand guidelines]; The Healthy Sugar Company [E-commerce]; TBJ [brand study: Brand book]; Willmount [Social Media]; Tagus Global [brand study: Brand guidelines]; Kuruva Island Resort [Social Media]; /work (all)
- From the house of Marketlube.: Case studies hub; Xale CRM [case study]; ReelsBuddy [case study]; Clarix Education [case study]; ZAJEL [case study]
- Fluent in your industry. And your buyers.: Case studies hub
- Hidden wall (aria-hidden links, out of tab order): 39 targets in the first-paint HTML; the full deck in /wall-deck.json reaches 41 (section 4b)

#### /about
- Your growth partner. About Marketlube: our story, the team and ...: /work (all); Damascas [brand study: Brand guidelines]; Furnixr [E-commerce]; Ynad Mount Resort [brand study: Brand guidelines]; The Healthy Sugar Company [E-commerce]; Tagus Global [brand study: Brand guidelines]; AI videos page; ZAJEL [case study]; TBJ [brand study: Brand book]; VONA School of Design [case study]; Skymark Education [case study]; Luxart Builders [case study]; Bosq [case study]; Xale CRM [case study]

#### /work
- Real work, 26 projects: Kursii [Branding]; Skymark Education [Websites]; Proteinuts [Packaging & Print]; Proteinuts Store [E-commerce]; Evergreen Social [Social Media]; Evergreen [Video]; Big Deals [Social Media]; Tea Today [Branding]; Bosq [Video · 2024 tile, opens the case study]; Clarix Education [SEO · 2026 tile, opens the case study]; Branch Accounts CRM [CRM & Software]; Hiline [Websites]; Tailor on Wheels [Social Media]; Skymark Reels [Video]; Blaze Electromechanical [Social Media]; Defzen Projects [Social Media]; Tea Today Packaging [Packaging & Print]; Moto Craze [Branding]; Moto Craze Website [Websites]; The Healthy Sugar Company [E-commerce]; Xale CRM [SEO tile, opens the case study]; Kuruva Island Resort [Social Media]; Willmount [Social Media]; Brand Reels [Video]; Shine On Cleaning [Social Media]; Furnixr [E-commerce]
- Deep dives: Case studies hub; Xale CRM [case study]; Clarix Education [case study]; DiYES International [case study]; VONA School of Design [case study]; Skymark Education [case study]; Hiline Developers [case study]; Bosq [case study]; Luxart Builders [case study]; Yesjay Associates [case study]; Big Deals Realtors [case study]; TasHeel Moral Academy [case study]; Willmount [case study]; ReelsBuddy [case study]; ZAJEL [case study]

#### /case-studies
- Products our team built, then grew.: Xale CRM [case study]; ReelsBuddy [case study]
- What we've built and grown for clients.: Clarix Education [case study]; DiYES International [case study]; VONA School of Design [case study]; Skymark Education [case study]; Hiline Developers [case study]; Bosq [case study]; Luxart Builders [case study]; Yesjay Associates [case study]; Big Deals Realtors [case study]; TasHeel Moral Academy [case study]; Willmount [case study]; ZAJEL [case study]
- Identities and brand books we designed.: Brand studies hub; Damascas [brand study: Brand guidelines]; Ynad Mount Resort [brand study: Brand guidelines]; Tagus Global [brand study: Brand guidelines]; Clarix Education [brand study: Brand identity]; TBJ [brand study: Brand book]; Welt International [brand study: Brand proposal, noindex]

#### /case-studies/branding
- Brand studies: Damascas [brand study: Brand guidelines]; Ynad Mount Resort [brand study: Brand guidelines]; Tagus Global [brand study: Brand guidelines]; Clarix Education [brand study: Brand identity]; TBJ [brand study: Brand book]; Welt International [brand study: Brand proposal, noindex]

#### /services
- No link to any work item in the page body (header and footer only).

#### /industries
- No link to any work item in the page body (header and footer only).

#### /ai-videos
- Films we've made with AI: AI film (mp4) every-city-has-its-rhythm; AI film (mp4) a-divine-visit; AI film (mp4) maveli-comes-home; AI film (mp4) aadi-offer-airlift; AI film (mp4) escape-to-the-hills; AI film (mp4) blank-to-beautiful; AI film (mp4) diwali-at-home; AI film (mp4) comfort-with-a-view; AI film (mp4) once-she-stitched; AI film (mp4) lounge-chair-in-the-round; AI film (mp4) time-changes-comfort-remains; AI film (mp4) made-for-your-moments; AI film (mp4) every-long-stand; AI film (mp4) the-best-bonds; AI film (mp4) land-on-luxury
- How we make them: Bosq [case study]

#### /contact
- No link to any work item in the page body (header and footer only).

#### /careers
- Build the new age with us. Careers at Marketlube: marketing, ...: Bosq [case study]

#### /people/althameem-ali
- Search work at Marketlube: Clarix Education [case study]; Xale CRM [case study]; ReelsBuddy [case study]

#### /people/fidal-p
- Branding work at Marketlube: Brand studies hub; Kursii [Branding]; Proteinuts [Packaging & Print]; Tea Today Packaging [Packaging & Print]

#### /services/performance-marketing
- Work that proves it.: /work filter ?type=performance; VONA School of Design [case study]; Evergreen [Video]; Clarix Education [case study]; Skymark Education [case study]; DiYES International [case study]; Hiline Developers [case study]; Luxart Builders [case study]; Big Deals Realtors [case study]; TasHeel Moral Academy [case study]

#### /services/social-media-marketing
- Work that proves it.: /work filter ?type=social; Skymark Reels [Video]; Shine On Cleaning [Social Media]; Willmount [Social Media]; Big Deals [Social Media]; Evergreen Social [Social Media]; Blaze Electromechanical [Social Media]; Tailor on Wheels [Social Media]; Defzen Projects [Social Media]; Kuruva Island Resort [Social Media]; TasHeel Moral Academy [case study]; Willmount [case study]; Hiline Developers [case study]; Skymark Education [case study]; Clarix Education [case study]; VONA School of Design [case study]; Luxart Builders [case study]; Big Deals Realtors [case study]

#### /services/seo
- Work that proves it.: /work (all); Clarix Education [case study]; Xale CRM [case study]; ReelsBuddy [case study]; ZAJEL [case study]

#### /services/branding
- Work that proves it.: /work filter ?type=branding; Proteinuts [Packaging & Print]; Tea Today [Branding]; Kursii [Branding]; Moto Craze [Branding]; Tea Today Packaging [Packaging & Print]; Clarix Education [case study]
- Brand identities we've designed: Brand studies hub; Damascas [brand study: Brand guidelines]; Ynad Mount Resort [brand study: Brand guidelines]; Tagus Global [brand study: Brand guidelines]; Clarix Education [brand study: Brand identity]; TBJ [brand study: Brand book]; Welt International [brand study: Brand proposal, noindex]

#### /services/packaging-design
- Work that proves it.: /work filter ?type=packaging-print; Tea Today Packaging [Packaging & Print]; Evergreen [Video]; Proteinuts [Packaging & Print]; Kursii [Branding]; Proteinuts Store [E-commerce]
- Brand identities we've designed: Brand studies hub; Damascas [brand study: Brand guidelines]; Ynad Mount Resort [brand study: Brand guidelines]; Tagus Global [brand study: Brand guidelines]; Clarix Education [brand study: Brand identity]; TBJ [brand study: Brand book]; Welt International [brand study: Brand proposal, noindex]
- Questions, answered.: Proteinuts Store [E-commerce]

#### /services/video-production
- Work that proves it.: /work filter ?type=video; Bosq [case study]; Skymark Reels [Video]; Evergreen [Video]; Proteinuts [Packaging & Print]; Brand Reels [Video]; Skymark Education [case study]; Big Deals Realtors [case study]; DiYES International [case study]; TasHeel Moral Academy [case study]; Clarix Education [case study]; VONA School of Design [case study]; Luxart Builders [case study]; ReelsBuddy [case study]; AI videos page

#### /services/ai-video-production
- Imagined. AI video production company in Kerala & UAE: AI film (mp4) every-city-has-its-rhythm; AI film (mp4) time-changes-comfort-remains; AI film (mp4) escape-to-the-hills
- What’s included: AI film (mp4) every-city-has-its-rhythm; AI film (mp4) a-divine-visit; AI film (mp4) time-changes-comfort-remains
- Work that proves it.: AI videos page; ZAJEL [case study]

#### /services/saas-explainer-videos
- More SaaS explainer videos proof: Xale CRM [case study]

#### /services/web-development
- Work that proves it.: /work filter ?type=websites; Clarix Education [case study]; Skymark Education [Websites]; Moto Craze Website [Websites]; Hiline [Websites]; ZAJEL [case study]; DiYES International [case study]; Luxart Builders [case study]; Yesjay Associates [case study]; Xale CRM [case study]; Skymark Education [case study]; Hiline Developers [case study]; ReelsBuddy [case study]
- Questions, answered.: ZAJEL [case study]

#### /services/ecommerce-development
- The Healthy Sugar Company: The Healthy Sugar Company [E-commerce]
- Furnixr: Furnixr [E-commerce]
- Proteinuts Store: Proteinuts Store [E-commerce]

#### /services/ui-ux-design
- Work that proves it.: /work filter ?type=ui-ux; Xale CRM [case study]; Skymark Education [Websites]; Branch Accounts CRM [CRM & Software]; Moto Craze Website [Websites]; Hiline [Websites]; Proteinuts Store [E-commerce]; Clarix Education [case study]; Skymark Education [case study]; Hiline Developers [case study]; ZAJEL [case study]

#### /services/crm-development
- Work that proves it.: /work filter ?type=crm-software; Xale CRM [case study]; Branch Accounts CRM [CRM & Software]; Skymark Education [case study]; ReelsBuddy [case study]

#### /services/custom-software-development
- What’s included: ReelsBuddy [case study]
- Work that proves it.: /work (all); ZAJEL [case study]; ReelsBuddy [case study]; Xale CRM [case study]

#### /services/ai-automation
- What’s included: ReelsBuddy [case study]
- Work that proves it.: /work (all); Xale CRM [case study]; ReelsBuddy [case study]; DiYES International [case study]

#### /services/it-support
- Work that proves it.: /work (all); ZAJEL [case study]; Evergreen [Video]

#### /services/app-development
- Work that proves it.: /work (all); ZAJEL [case study]; Xale CRM [case study]

#### /industries/real-estate
- Real estate work.: /work filter ?industry=real-estate; Hiline Developers [case study]; Big Deals Realtors [case study]; Hiline [Websites]; Big Deals [Social Media]

#### /industries/healthcare
- No link to any work item in the page body (header and footer only).

#### /industries/education
- Education work.: /work filter ?industry=education; Xale CRM [case study]; Clarix Education [case study]; DiYES International [case study]; VONA School of Design [case study]; Skymark Education [case study]; TasHeel Moral Academy [case study]; Skymark Education [Websites]; Skymark Reels [Video]
- Education marketing, answered.: Xale CRM [case study]

#### /industries/restaurants-cafes
- Restaurants & cafés work.: /work filter ?industry=restaurants-cafes; Damascas [brand study: Brand guidelines]; Tea Today [Branding]; Tea Today Packaging [Packaging & Print]

#### /industries/hotels-tourism
- Hotels & tourism work.: /work filter ?industry=hotels-tourism; Willmount [case study]; Ynad Mount Resort [brand study: Brand guidelines]; Kuruva Island Resort [Social Media]; Willmount [Social Media]

#### /industries/retail-ecommerce
- Retail & E-commerce work.: /work filter ?industry=retail-ecommerce; Kursii [Branding]; Proteinuts Store [E-commerce]; Furnixr [E-commerce]

#### /industries/jewellery
- No link to any work item in the page body (header and footer only).

#### /industries/construction-interiors
- Construction & interiors work.: /work filter ?industry=construction-interiors; Luxart Builders [case study]; Evergreen [Video]; Evergreen Social [Social Media]; Blaze Electromechanical [Social Media]; Defzen Projects [Social Media]

#### /industries/automotive
- Automotive work.: /work filter ?industry=automotive; Moto Craze [Branding]; Moto Craze Website [Websites]

#### /industries/fashion-textiles
- Fashion & textiles work.: /work filter ?industry=fashion-textiles; Tailor on Wheels [Social Media]

#### /industries/fmcg-food-brands
- FMCG & food work.: /work filter ?industry=fmcg-food-brands; Proteinuts [Packaging & Print]; The Healthy Sugar Company [E-commerce]

#### /industries/beauty-wellness
- No link to any work item in the page body (header and footer only).

#### /digital-marketing-agency-kerala
- Kerala-born. Gulf-ready. Digital marketing agency in Kerala, ...: Brand Reels [Video]
- Work for Kerala brands.: /work (all); Bosq [case study]; The Healthy Sugar Company [E-commerce]; Clarix Education [case study]; Xale CRM [case study]; Kursii [Branding]; Branch Accounts CRM [CRM & Software]

#### /digital-marketing-agency-dubai
- Loud city. Clear brand. Digital marketing agency in Dubai for ...: Tea Today [Branding]
- Work for Gulf brands.: /work (all); ZAJEL [case study]; Tailor on Wheels [Social Media]; Tea Today Packaging [Packaging & Print]; Tea Today [Branding]; Blaze Electromechanical [Social Media]

#### /digital-marketing-agency-gcc
- Six markets. One team. Digital marketing agency for GCC & ...: Tailor on Wheels [Social Media]
- Work for GCC brands.: /work (all); ZAJEL [case study]; Tagus Global [brand study: Brand guidelines]; Tea Today [Branding]; Tea Today Packaging [Packaging & Print]; Blaze Electromechanical [Social Media]; Tailor on Wheels [Social Media]

#### /digital-marketing-agency-kochi
- Kochi. Metro pace. Digital marketing agency in Kochi & Ernakulam: Defzen Projects [Social Media]
- Recent work from the team.: /work (all); Clarix Education [case study]; Defzen Projects [Social Media]; Shine On Cleaning [Social Media]; Bosq [case study]; The Healthy Sugar Company [E-commerce]; Xale CRM [case study]

#### /digital-marketing-agency-qatar
- Qatar. Word travels. Digital marketing agency in Doha, Qatar: Blaze Electromechanical [Social Media]
- Work for Gulf brands.: /work (all); Blaze Electromechanical [Social Media]; Tea Today [Branding]; Tea Today Packaging [Packaging & Print]; Tailor on Wheels [Social Media]

#### /digital-marketing-agency-riyadh
- Riyadh. Arabic first. Digital marketing agency in Riyadh, Saudi ...: Tea Today [Branding]
- Work for Gulf brands.: /work (all); Tagus Global [brand study: Brand guidelines]; Tea Today [Branding]; Tea Today Packaging [Packaging & Print]; Blaze Electromechanical [Social Media]; Tailor on Wheels [Social Media]

#### /web-design-company-calicut
- Which websites have we designed or built for Calicut and ...: Luxart Builders [case study]; Hiline Developers [case study]; Skymark Education [case study]; Clarix Education [case study]
- Web design in Calicut, answered.: DiYES International [case study]

#### /blog
- No link to any work item in the page body (header and footer only).

(The 14 case studies, 6 brand studies and 23 /work project pages are listed in full in Appendix A.)

### 4a. Pages under /work/[slug] and the study pages, in short

- **/work/[slug] (23 pages)**: each has a Breadcrumb to /work, "More work" (3 related /work projects, sometimes a case-study tile: Skymark Reels shows Clarix and Xale; Brand Reels shows Bosq) and a "Next project" link. The "Next project" chain is one ring through all 23. Five link to their case study in Credits and The outcome: Skymark Education website and Skymark Reels (Skymark case study), Hiline (Hiline Developers), Big Deals (Big Deals Realtors), Willmount (Willmount). None links to a brand study, to /case-studies/branding or to /ai-videos.
- **Case studies (14 pages)**: Breadcrumb to /case-studies and a "Next story" chain in a ring (Xale, Clarix, DiYES, VONA, Skymark, Hiline Developers, Bosq, Luxart, Yesjay, Big Deals Realtors, TasHeel, Willmount, ReelsBuddy, ZAJEL, then back to Xale). Body links to /work pages: Skymark (2), Hiline Developers (1), Big Deals Realtors (1), ZAJEL (Tea Today and Tailor on Wheels). Willmount's case study does not link to /work/willmount-social although that page links to it. Clarix links to its brand study. No case study links to /work itself.
- **Brand studies (6 pages)**: Breadcrumb to /case-studies and /case-studies/branding, image links to their own frames, "All brand identity case studies" and a "Next brand study" ring (Damascas, Ynad, Tagus, Clarix Education, TBJ, Welt, then back to Damascas; so indexable TBJ links to the noindex Welt proposal). Clarix Education links to the Clarix case study. All six link to /services/branding (some also to /services/packaging-design, their industry page and a location page), but none links to /work or to any branding project on /work (Kursii, Tea Today, Moto Craze, Proteinuts).

### 4b. Site-wide chrome

- **Header (desktop)**: Work and Case studies are top-level links on every page. Services and Industries open the mega menu: rows of service, industry and market links, plus one "Recent work" preview that slides through up to 8 pieces per row and links each to its page ("View the case"). Rendered on hover: the Services panel opened on "ZAJEL · Website", the Industries panel on "Damascas · Brand guidelines". The full lists are in 4c. The menu never links to /work/tea-today-brand-identity, /work/skymark-education-website or /work/evergreen-social, nor to the Hiline Developers, Big Deals Realtors or ReelsBuddy case studies, nor to Welt.
- **Phone menu**: its "Recent work" rail (`recent` in /nav-previews.json) is Luxart Builders, TasHeel, Willmount (case study), Selvi Furniture's AI film, VONA and Yesjay. Five of the six have no tile on /work.
- **Footer** (every page): Company column links Work, Case studies and AI videos. There is no link to /case-studies/branding and no work item.
- **Closing CTA card** (every page): a drifting column of recent work and a scrolling phone of a site we built. Decoration by design: no links and no alt text, so it shows work but gives no way to reach it.
- **Home wall** (hero): 173 pieces in /wall-deck.json, linking to 41 places: all 23 /work pages, 12 case studies (not Hiline Developers or Big Deals Realtors), 5 brand studies (not Welt) and /ai-videos. The links are clickable but aria-hidden and out of the tab order.

### 4c. Mega menu previews, per row (decoded from /nav-previews.json; the slider shows one at a time)

| Mega menu row | Preview slides (title, label, where the slide's 'View the case' goes) |
|---|---|
| service: performance-marketing | 4 slides: VONA School of Design (Meta ad, case study) |
| service: social-media-marketing | 8 slides: Damascas (Social media mockup, brand study); Skymark Education (Reel, case study); Willmount (Social media, case study); TasHeel Moral Academy (Reel, case study); Skymark Education (Reel, work page); Shine On Cleaning (Social media, work page); Willmount (Social media, work page) |
| service: seo | 8 slides: Xale CRM (SEO page, case study); Clarix Education (SEO page, case study); Clarix Education (Google result, case study); Xale CRM (Google result, case study) |
| service: branding | 8 slides: Clarix Education (Brand mockup, brand study); Ynad Mount Resort (Brand mockup, brand study); Tagus Global (Brand guidelines, brand study); TBJ (Brand book, brand study); Damascas (Brand guidelines, brand study); Clarix Education (Brand identity, brand study); Tagus Global (Brand mockup, brand study) |
| service: packaging-design | 8 slides: Ynad Mount Resort (Packaging mockup, brand study); Tea Today (Packaging, work page); Proteinuts (Packaging, work page); Evergreen (Print, work page) |
| service: video-production | 8 slides: Bosq (3D product film, case study); TasHeel Moral Academy (Reel, case study); Skymark Education (Reel, case study); Brand Reels (Reel, work page); Skymark Education (Reel, work page); Evergreen (3D product film, work page); Proteinuts (Reel, work page) |
| service: ai-video-production | 8 slides: Selvi Furniture (AI film, AI videos page); ZAJEL (AI film, AI videos page); Tailor on Wheels (AI film, AI videos page); Lounge chair in the round (AI product film, AI videos page); Ynad Mount Resort (AI film, AI videos page) |
| service: saas-explainer-videos | word tile 'saas' only, links to /services/saas-explainer-videos |
| service: web-development | 8 slides: Luxart Builders (Website, case study); Yesjay Associates (Website, case study); Xale CRM (Website, case study); Clarix Education (Website, case study); DiYES International (Website, case study); ZAJEL (Website, case study); Skymark Education (Website design, case study) |
| service: ecommerce-development | 8 slides: Furnixr (Online store, work page); The Healthy Sugar Company (Online store, work page); Proteinuts (Online store, work page) |
| service: ui-ux-design | 8 slides: ZAJEL (Website, case study); Xale CRM (CRM, case study); Clarix Education (Website, case study); DiYES International (Website, case study); Skymark Education (Website design, case study); ZAJEL (Platform, case study) |
| service: crm-development | 2 slides: Xale CRM (CRM, case study); Branch Accounts CRM (CRM, work page) |
| service: custom-software-development | 4 slides: ZAJEL (Platform, case study); Xale CRM (CRM, case study); Branch Accounts CRM (CRM, work page) |
| service: ai-automation | word tile 'workflows' only, links to /services/ai-automation |
| service: it-support | word tile 'it support' only, links to /services/it-support |
| industry: real-estate | 2 slides: Hiline (First website, work page); Big Deals (Social media, work page) |
| industry: healthcare | word tile 'health' only, links to /industries/healthcare |
| industry: education | 8 slides: VONA School of Design (Meta ad, case study); Clarix Education (Brand identity, brand study); Xale CRM (SEO page, case study); Skymark Education (Reel, case study); DiYES International (Website, case study); TasHeel Moral Academy (Reel, case study); Clarix Education (Brand mockup, brand study) |
| industry: restaurants-cafes | 8 slides: Damascas (Social media mockup, brand study); Tea Today (Packaging, work page); Damascas (Brand mockup, brand study) |
| industry: hotels-tourism | 6 slides: Willmount (Social media, case study); Ynad Mount Resort (Brand mockup, brand study); Willmount (Social media, work page); Kuruva Island Resort & Spa (Social media, work page); Ynad Mount Resort (AI film, AI videos page) |
| industry: retail-ecommerce | 8 slides: Furnixr (Online store, work page); Selvi Furniture (AI film, AI videos page); Kursii (Brand identity, work page); Proteinuts (Online store, work page) |
| industry: jewellery | word tile 'gold' only, links to /industries/jewellery |
| industry: construction-interiors | 8 slides: Luxart Builders (Website, case study); Evergreen (Print, work page); Defzen Projects (Social media, work page); Evergreen (3D product film, work page); Blaze Electromechanical (Social media, work page) |
| industry: automotive | 7 slides: Moto Craze (Website, work page); Moto Craze (Brand identity, work page) |
| industry: fashion-textiles | 2 slides: Tailor on Wheels (AI film, AI videos page); Tailor on Wheels (Social media, work page) |
| industry: fmcg-food-brands | 8 slides: The Healthy Sugar Company (Online store, work page); Proteinuts (Brand identity, work page); Proteinuts (Reel, work page); Proteinuts (Packaging, work page) |
| industry: beauty-wellness | word tile 'beauty' only, links to /industries/beauty-wellness |
| idle services panel (no row lit) | ZAJEL (Website, case study); Damascas (Brand guidelines, brand study); Furnixr (Online store, work page); Ynad Mount Resort (Brand guidelines, brand study); The Healthy Sugar Company (Online store, work page); Tagus Global (Brand guidelines, brand study); Selvi Furniture (AI film, AI videos page); TBJ (Brand book, brand study) |
| idle industries panel (no row lit) | Damascas (Brand guidelines, brand study); Furnixr (Online store, work page); Ynad Mount Resort (Brand guidelines, brand study); The Healthy Sugar Company (Online store, work page); Selvi Furniture (AI film, AI videos page); VONA School of Design (Meta ad, case study); Skymark Education (Reel, case study); Luxart Builders (Website, case study) |

## 5. Per work item: where it can be reached from

Page-body links only (header, footer, breadcrumbs and the aria-hidden home wall left out; /work itself is the second column). Short names: svc = /services, ind = /industries, loc = location page, cs = case study, bs = brand study, wp = /work project page.

| Work item | On /work grid? | Linked from (page body; `next` = only a next-story or next-project link) | Mega menu previews | Home wall pieces |
|---|---|---|---|---|
| Kursii [Branding] | tile | 13: home, people:fidal-p, svc:branding, svc:packaging-design, ind:retail-ecommerce, loc:kerala, wp:tea-today-brand-identity, wp:proteinuts-packaging, wp:moto-craze-brand-identity, wp:proteinuts-ecommerce, wp:tea-today-packaging, wp:shine-on-cleaning-social (next), wp:furnixr-ecommerce | retail-ecommerce | 7 |
| Branch Accounts CRM [CRM & Software] | tile | 5: svc:ui-ux-design, svc:crm-development, loc:kerala, wp:proteinuts-ecommerce, wp:big-deals-social (next) | crm-development, custom-software-development | 1 |
| Tea Today [Branding] | tile | 11: home, svc:branding, ind:restaurants-cafes, loc:dubai, loc:gcc, loc:qatar, loc:riyadh, cs:zajel, wp:moto-craze-brand-identity, wp:tea-today-packaging, wp:evergreen-social (next) | none | 6 |
| Skymark Education [Websites] | tile | 9: svc:web-development, svc:ui-ux-design, ind:education, cs:skymark-education, wp:kursii-seating-brand-identity (next), wp:accounts-crm-dashboard, wp:hiline-website, wp:moto-craze-website, wp:skymark-reels | none | 2 |
| Proteinuts [Packaging & Print] | tile | 12: home, people:fidal-p, svc:branding, svc:packaging-design, svc:video-production, ind:fmcg-food-brands, wp:kursii-seating-brand-identity, wp:tea-today-brand-identity, wp:evergreen-video-ads-print (next), wp:tea-today-packaging, wp:brand-reels-collection, wp:healthy-sugar-company-ecommerce | fmcg-food-brands, packaging-design, video-production | 7 |
| Hiline [Websites] | tile | 9: svc:web-development, svc:ui-ux-design, ind:real-estate, cs:hiline-developers, wp:accounts-crm-dashboard, wp:tea-today-brand-identity (next), wp:skymark-education-website, wp:moto-craze-website, wp:big-deals-social | real-estate | 2 |
| Moto Craze [Branding] | tile | 5: home, svc:branding, ind:automotive, wp:tea-today-packaging (next), wp:moto-craze-website | automotive | 6 |
| Evergreen [Video] | tile | 12: home, svc:performance-marketing, svc:packaging-design, svc:video-production, svc:it-support, ind:construction-interiors, wp:skymark-education-website (next), wp:proteinuts-packaging, wp:evergreen-social, wp:blaze-electromechanical-social, wp:defzen-projects-social, wp:brand-reels-collection | construction-interiors, packaging-design, video-production | 6 |
| Proteinuts Store [E-commerce] | tile | 9: svc:packaging-design, svc:ecommerce-development, svc:ui-ux-design, ind:retail-ecommerce, wp:kursii-seating-brand-identity, wp:accounts-crm-dashboard, wp:proteinuts-packaging (next), wp:healthy-sugar-company-ecommerce, wp:furnixr-ecommerce | ecommerce-development, retail-ecommerce | 2 |
| Tea Today Packaging [Packaging & Print] | tile | 12: people:fidal-p, svc:branding, svc:packaging-design, ind:restaurants-cafes, loc:dubai, loc:gcc, loc:qatar, loc:riyadh, wp:kursii-seating-brand-identity, wp:tea-today-brand-identity, wp:proteinuts-packaging, wp:defzen-projects-social (next) | packaging-design, restaurants-cafes | 5 |
| Moto Craze Website [Websites] | tile | 7: svc:web-development, svc:ui-ux-design, ind:automotive, wp:skymark-education-website, wp:hiline-website, wp:moto-craze-brand-identity, wp:healthy-sugar-company-ecommerce (next) | automotive | 1 |
| Skymark Reels [Video] | tile | 11: svc:social-media-marketing, svc:video-production, ind:education, cs:skymark-education, wp:skymark-education-website, wp:big-deals-social, wp:blaze-electromechanical-social (next), wp:tailor-on-wheels-social, wp:kuruva-island-resort-social, wp:willmount-social, wp:shine-on-cleaning-social | social-media-marketing, video-production | 6 |
| Big Deals [Social Media] | tile | 9: svc:social-media-marketing, ind:real-estate, cs:big-deals-realtors, wp:hiline-website, wp:proteinuts-ecommerce (next), wp:tailor-on-wheels-social, wp:kuruva-island-resort-social, wp:willmount-social, wp:shine-on-cleaning-social | real-estate | 1 |
| Evergreen Social [Social Media] | tile | 10: svc:social-media-marketing, ind:construction-interiors, wp:accounts-crm-dashboard (next), wp:evergreen-video-ads-print, wp:big-deals-social, wp:blaze-electromechanical-social, wp:tailor-on-wheels-social, wp:defzen-projects-social, wp:kuruva-island-resort-social, wp:shine-on-cleaning-social | none | 2 |
| Blaze Electromechanical [Social Media] | tile | 11: home, svc:social-media-marketing, ind:construction-interiors, loc:dubai, loc:gcc, loc:qatar, loc:riyadh, wp:hiline-website (next), wp:evergreen-video-ads-print, wp:evergreen-social, wp:defzen-projects-social | construction-interiors | 2 |
| Tailor on Wheels [Social Media] | tile | 9: home, svc:social-media-marketing, ind:fashion-textiles, loc:dubai, loc:gcc, loc:qatar, loc:riyadh, cs:zajel, wp:skymark-reels (next) | fashion-textiles | 1 |
| Defzen Projects [Social Media] | tile | 8: home, svc:social-media-marketing, ind:construction-interiors, loc:kochi, wp:evergreen-video-ads-print, wp:evergreen-social, wp:blaze-electromechanical-social, wp:tailor-on-wheels-social (next) | construction-interiors | 1 |
| Kuruva Island Resort [Social Media] | tile | 5: home, svc:social-media-marketing, ind:hotels-tourism, wp:moto-craze-website (next), wp:willmount-social | hotels-tourism | 1 |
| Willmount [Social Media] | tile | 4: home, svc:social-media-marketing, ind:hotels-tourism, wp:kuruva-island-resort-social (next) | hotels-tourism, social-media-marketing | 1 |
| Shine On Cleaning [Social Media] | tile | 4: home, svc:social-media-marketing, loc:kochi, wp:furnixr-ecommerce (next) | social-media-marketing | 1 |
| Brand Reels [Video] | tile | 3: svc:video-production, loc:kerala, wp:willmount-social (next) | video-production | 4 |
| The Healthy Sugar Company [E-commerce] | tile | 8: home, about, svc:ecommerce-development, ind:fmcg-food-brands, loc:kerala, loc:kochi, wp:moto-craze-brand-identity (next), wp:furnixr-ecommerce | ecommerce-development, fmcg-food-brands | 5 |
| Furnixr [E-commerce] | tile | 7: home, about, svc:ecommerce-development, ind:retail-ecommerce, wp:proteinuts-ecommerce, wp:brand-reels-collection (next), wp:healthy-sugar-company-ecommerce | ecommerce-development, retail-ecommerce | 5 |
| Xale CRM [case study] | tile (SEO) + Deep dives | 20: home, about, cs-hub, people:althameem-ali, svc:seo, svc:saas-explainer-videos, svc:web-development, svc:ui-ux-design, svc:crm-development, svc:custom-software-development, svc:ai-automation, svc:app-development, ind:education, loc:kerala, loc:kochi, cs:clarix, cs:vona-school-of-design, cs:skymark-education, cs:zajel (next), wp:skymark-reels | crm-development, custom-software-development, education, seo, ui-ux-design, web-development | 9 |
| Clarix Education [case study] | tile (SEO) + Deep dives | 17: home, cs-hub, people:althameem-ali, svc:performance-marketing, svc:social-media-marketing, svc:seo, svc:branding, svc:video-production, svc:web-development, svc:ui-ux-design, ind:education, loc:kerala, loc:kochi, loc:calicut-web, cs:xale, bs:clarix-education, wp:skymark-reels | seo, ui-ux-design, web-development | 7 |
| DiYES International [case study] | Deep dives band only | 8: cs-hub, svc:performance-marketing, svc:video-production, svc:web-development, svc:ai-automation, ind:education, loc:calicut-web, cs:clarix (next) | education, ui-ux-design, web-development | 3 |
| VONA School of Design [case study] | Deep dives band only | 9: about, cs-hub, svc:performance-marketing, svc:social-media-marketing, svc:video-production, ind:education, cs:xale, cs:diyes, cs:skymark-education | education, performance-marketing | 4 |
| Skymark Education [case study] | Deep dives band only | 16: home, about, cs-hub, svc:performance-marketing, svc:social-media-marketing, svc:video-production, svc:web-development, svc:ui-ux-design, svc:crm-development, ind:education, loc:calicut-web, cs:xale, cs:vona-school-of-design (next), cs:luxart-builders, wp:skymark-education-website, wp:skymark-reels | education, social-media-marketing, ui-ux-design, video-production, web-development | 3 |
| Hiline Developers [case study] | Deep dives band only | 10: home, cs-hub, svc:performance-marketing, svc:social-media-marketing, svc:web-development, svc:ui-ux-design, ind:real-estate, loc:calicut-web, cs:skymark-education (next), wp:hiline-website | none | 0 |
| Bosq [case study] | tile (Video) + Deep dives | 9: about, cs-hub, ai-videos, careers, svc:video-production, loc:kerala, loc:kochi, cs:hiline-developers (next), wp:brand-reels-collection | video-production | 5 |
| Luxart Builders [case study] | Deep dives band only | 10: about, cs-hub, svc:performance-marketing, svc:social-media-marketing, svc:video-production, svc:web-development, ind:construction-interiors, loc:calicut-web, cs:bosq (next), cs:yesjay | construction-interiors, web-development | 3 |
| Yesjay Associates [case study] | Deep dives band only | 3: cs-hub, svc:web-development, cs:luxart-builders (next) | web-development | 2 |
| Big Deals Realtors [case study] | Deep dives band only | 9: home, cs-hub, svc:performance-marketing, svc:social-media-marketing, svc:video-production, ind:real-estate, cs:hiline-developers, cs:yesjay (next), wp:big-deals-social | none | 0 |
| TasHeel Moral Academy [case study] | Deep dives band only | 6: cs-hub, svc:performance-marketing, svc:social-media-marketing, svc:video-production, ind:education, cs:big-deals-realtors (next) | education, social-media-marketing, video-production | 1 |
| Willmount [case study] | Deep dives band only | 6: home, cs-hub, svc:social-media-marketing, ind:hotels-tourism, cs:tasheel-moral-academy (next), wp:willmount-social | hotels-tourism, social-media-marketing | 1 |
| ReelsBuddy [case study] | Deep dives band only | 10: home, cs-hub, people:althameem-ali, svc:seo, svc:video-production, svc:web-development, svc:crm-development, svc:custom-software-development, svc:ai-automation, cs:willmount (next) | none | 7 |
| ZAJEL [case study] | Deep dives band only | 13: home, about, cs-hub, svc:seo, svc:ai-video-production, svc:web-development, svc:ui-ux-design, svc:custom-software-development, svc:it-support, svc:app-development, loc:dubai, loc:gcc, cs:reelsbuddy (next) | custom-software-development, ui-ux-design, web-development | 6 |
| Damascas [brand study: Brand guidelines] | no | 8: home, about, cs-hub, brand-hub, svc:branding, svc:packaging-design, ind:restaurants-cafes, bs:welt-international (next) | branding, restaurants-cafes, social-media-marketing | 7 |
| Ynad Mount Resort [brand study: Brand guidelines] | no | 8: home, about, cs-hub, brand-hub, svc:branding, svc:packaging-design, ind:hotels-tourism, bs:damascas (next) | branding, hotels-tourism, packaging-design | 7 |
| Tagus Global [brand study: Brand guidelines] | no | 9: home, about, cs-hub, brand-hub, svc:branding, svc:packaging-design, loc:gcc, loc:riyadh, bs:ynad-mount-resort (next) | branding | 6 |
| Clarix Education [brand study: Brand identity] | no | 6: cs-hub, brand-hub, svc:branding, svc:packaging-design, cs:clarix, bs:tagus-global (next) | branding, education | 6 |
| TBJ [brand study: Brand book] | no | 7: home, about, cs-hub, brand-hub, svc:branding, svc:packaging-design, bs:clarix-education (next) | branding | 7 |
| Welt International [brand study: Brand proposal, noindex] | no | 5: cs-hub, brand-hub, svc:branding, svc:packaging-design, bs:tbj (next) | none | 0 |
| AI videos page | no (footer link only) | 5: home, about, svc:video-production, svc:ai-video-production, cs:zajel | ai-video-production, fashion-textiles, hotels-tourism, retail-ecommerce | 14 |

## 6. Items reachable from one place, or only from outside /work

No item depends on a single link: every one has at least 3 body links somewhere. These are the thin or one-sided ones:

- **Only outside /work** (no tile, no filter, no count): the 6 brand studies; 11 of the 14 case studies (only the unfiltered Deep dives band); the 15 AI films; Xale's 10 SaaS explainer films (only on /services/saas-explainer-videos and the Xale case study).
- **Yesjay Associates**: /case-studies, /services/web-development and Luxart's "Next story" (plus the Deep dives band). No industry page (professional services has none), no location page (offices in Aluva, Kochi and Kannur; the noindex Kochi page does not list it), nothing in the body of home or /about (only 2 pieces on the hidden home wall).
- **Brand Reels**: /services/video-production, the Kerala page and Willmount's "Next project" (plus the /work grid). Nothing in home's body (only the hidden wall).
- **Willmount (social, /work)**: home, /services/social-media-marketing, /industries/hotels-tourism and Kuruva's "Next project". Its own case study does not link back to it.
- **Shine On Cleaning**: home, /services/social-media-marketing, the noindex Kochi page and Furnixr's "Next project". Its industry is unconfirmed, so no industry page shows it.
- **Clarix Education (brand study)**: /case-studies, /case-studies/branding, the two branding service pages, the Clarix case study and Tagus's "Next brand study". Not in the body of home (only the hidden wall), /about or /industries/education, the one brand study that home's "Selected work" and the /about slider leave out.
- **Selvi Furniture** (11 AI films, a brand in the "30 brands partnered"): only on /ai-videos, plus films on the home "Made with AI" teaser, the /about slider and the AI video service page. No page of its own and no /work tile.
- **Hiline Developers and Big Deals Realtors (case studies)**: well linked in page bodies, but they are the only case studies with no home-wall piece and no mega-menu preview.
- **/case-studies/branding (the brand studies hub)**: linked from /case-studies, /services/branding, /services/packaging-design, /people/fidal-p and the 6 brand studies. Not from /work, home, the header or the footer.

## 7. Dead ends (no link into the portfolio in the page body)

- **/services** and **/industries** (the two hubs): zero links to any work item, /work or a case study in the body.
- **/contact** and **/blog** (the index): none.
- **/industries/healthcare, /industries/jewellery, /industries/beauty-wellness** (noindex playbooks): none. Beauty & Wellness gains Tejori after the merge.
- **27 of the 72 blog posts** link to no work item, case study, brand study or /work. Several name a client in the article without linking it, or skip an obvious match:
  - packaging-design-kerala-gulf: names Proteinuts and Tea Today, links neither. The brand studies with packaging (Ynad, Tagus) are not linked either.
  - shopify-vs-woocommerce-india: no link to Furnixr (Shopify) or The Healthy Sugar Company (WooCommerce).
  - zoho-crm-vs-custom-crm and whatsapp-crm-guide: name Xale, no link; Branch Accounts CRM not linked.
  - website-development-cost-kerala: names Hiline, no link.
  - instagram-marketing-restaurants-kerala: names Tea Today, no link; Damascas not linked.
  - meta-ads-vs-google-ads-kerala and short-form-video-formats-gulf: name VONA, no link.
  - resort-direct-bookings-kerala: no Willmount, Kuruva or Ynad.
  - real-estate-crm-kerala and real-estate-lead-generation-dubai: no Hiline or Big Deals.
  - The rest: ai-lead-scoring and offline-conversion-tracking and whatsapp-ai-chatbot-business (name Xale), dpdp-compliance-checklist, fssai-packaging-regulations, track-ai-traffic-ga4, website-maintenance-cost-india, website-redesign-seo-checklist, click-to-whatsapp-ads-guide, clinic-marketing-kerala, digital-marketing-cost-kerala, generative-engine-optimization-guide, indian-brands-launch-uae, jewellery-wedding-season-marketing, local-seo-calicut-google-map-pack, ramadan-marketing-strategy.
- **Pages that show work but never link to /work**: /case-studies, /case-studies/branding, all 14 case studies, all 6 brand studies, /ai-videos, /careers (Bosq only), both /people pages, /web-design-company-calicut (5 case studies), /services/ecommerce-development (3 stores, linked to their /work pages), /services/ai-video-production, /services/saas-explainer-videos.
- **/ai-videos**: film credits "For ZAJEL", "For Ynad Mount Resort" and "For Tailor on Wheels" are plain text. Films link to industry pages (retail 12 times, hotels twice), not to the client's case study, brand study or /work page.

## 8. Filters whose counts look low for what we have

Counted from the rendered pages (case-study and brand-study cards on service and industry pages) and their services lists. "Already a tile" means the client is on /work under another label.

| /work filter | Shows now | Also on the site, not counted | Could read |
|---|---|---|---|
| Branding | 5 | Brand studies: Damascas, Ynad Mount Resort, Tagus Global, Clarix Education, TBJ (+ Welt proposal, noindex). Clarix case study (already a tile, as SEO) | 10 (11 with Welt) |
| Packaging & Print | 6 | Ynad Mount Resort and Tagus Global (packaging mockups; both list packaging design) | 8 |
| Websites | 6 | DiYES, Luxart Builders, Yesjay, ReelsBuddy, ZAJEL; Xale and Clarix (already tiles, as SEO) | 11 to 13 |
| UI/UX | 5 | ZAJEL; Xale and Clarix (already tiles) | 6 to 8 |
| CRM & Software | 1 | Xale (CRM, already a tile as SEO), ReelsBuddy (its ERP), ZAJEL (customs portal), Skymark (CRM in its case study) | 4 to 5 |
| Apps (no tab) | 0 | Xale and ZAJEL (both have apps in their case studies). The app-development page is gated until 2 shipped apps | 1 to 2 |
| Social Media | 10 (11 with Tejori) | Clarix, VONA, Luxart Builders, TasHeel, Hiline Developers | 15 to 16 |
| Performance | 1 | VONA, Clarix, Skymark, DiYES, Hiline Developers, Luxart Builders, Big Deals Realtors, TasHeel (all on /services/performance-marketing) | 9 |
| Video | 4 | Clarix, DiYES, VONA, Skymark, Luxart, Big Deals Realtors, TasHeel, ReelsBuddy, ZAJEL (AI film); Proteinuts (its reel; /services/video-production lists it); the 15 AI films; Xale's 10 SaaS films | 12 or more |
| SEO | 2 | ReelsBuddy, ZAJEL (both on /services/seo) | 4 |
| E-commerce | 3 | nothing else | 3 |
| Industry: Education | 4 | DiYES, VONA, TasHeel, Skymark (case study), Clarix Education brand study, Welt proposal | 8 to 9 |
| Industry: Real Estate | 2 | Hiline Developers, Big Deals Realtors (case studies) | 4 |
| Industry: Hotels & Tourism | 2 | Willmount (case study), Ynad Mount Resort (brand study and AI film) | 4 |
| Industry: Restaurants & Cafés | 2 | Damascas | 3 |
| Industry: Construction & Interiors | 4 | Luxart Builders | 5 |
| Industry: Retail & E-commerce | 3 | Selvi Furniture's AI films (tagged retail-ecommerce) | 4 |
| No industry facet | | Bosq (office furniture, unconfirmed), Yesjay (professional services), ZAJEL (logistics), Tagus (logistics, facilities, travel), TBJ (music), ReelsBuddy (video production) | |

## 9. Inconsistencies (printed counts and labels against what is shown)

- **"26 portfolio projects · all work"** ends home's "Selected work" rail, where 4 of the 8 cards are brand studies that are not among the 26 and not on /work.
- **"Portfolio projects 26"** (home, /about, /work hero, llms.txt) beside **"30 brands"** (home, /about, llms.txt): the grid has tiles for 19 client brands; the other 11 have none (5 are not on /work at all, 6 only in the Deep dives band; finding 3).
- **"See all 6 brand studies"** (/case-studies, /services/branding, /services/packaging-design) counts the Welt proposal (noindex) as one of six, while /work's Branding says 5 and includes none of the six.
- **/work "The services behind the work"** prints Performance Marketing 1, CRM Development 1, SEO & AI Search 2, Video Production 4, Branding 5 for services whose own pages show 9, 4, 4, 13 and 12 pieces of work.
- **/work "4 projects for Education"** sits above a Deep dives band with 6 education case studies; "5 projects in Branding" above 14 case studies with no brand study.
- **Labels for one client differ on one page**: /work shows "Big Deals" and "Hiline" as tiles and "Big Deals Realtors" and "Hiline Developers" in the Deep dives band; Willmount appears twice (a Social Media tile and a case study).
- **Tile labels under-sell**: Clarix Education is labelled "SEO" (its case study is "360°": brand, website, video, ads, social, SEO). Xale CRM is labelled "SEO" (it is a CRM product with a website, an app and SaaS films).
- **Home logo strip** (section "Digital marketing agency · Calicut, Kerala"): the Proteinuts logo's link text says "Proteinuts: packaging case study" but it opens the /work project page, not a case study.
- **AI film credits** name ZAJEL, Ynad Mount Resort and Tailor on Wheels in text without linking to their work (section 7).
- **/case-studies/branding** is linked from neither the header, the footer nor /work, so a visitor on /work has no route to the brand studies.

## 10. Crops on /work (the founder's point 1, measured)

Every /work tile whose picture shows less than 80% of its width or height (object-fit: cover). Measured on rel20-a at 1280, 1440 and 1680 wide; production at 1680 gives exactly the same boxes and crops. Cause, from the numbers: the social phone mockups are square images (ratio 1, and `PORTRAIT_SAFE` in project-meta.ts calls them "tall"), and the 9:16 reel posters (Evergreen, Bosq) are tall; at lg and up the grid sets each row to a fixed height (`lg:aspect-auto lg:h-[clamp(...)]`) and the packer gives some of these tiles wide cells (Kuruva 708 x 380, Shine On 952 x 540 at 1680), so cover scales the picture to the cell's width and cuts its top and bottom. Blaze and Defzen fit because their cells are narrow (342 x 380). The social phone sources are also small (453 px wide), so Shine On's 952 px wide tile is upscaled about 4x on a Retina screen.

| Width | /work state | Tile | Tile box (CSS px) | Image ratio | Visible part of the picture |
|---|---|---|---|---|---|
| 1280 | (all) | Evergreen | 282x307 | 0.56:1 | 61% of its height |
| 1280 | (all) | Tea Today | 588x307 | 1.28:1 | 67% of its height |
| 1280 | (all) | Bosq | 384x435 | 0.56:1 | 64% of its height |
| 1280 | (all) | The Healthy Sugar Company | 384x307 | 1.60:1 | 78% of its width |
| 1280 | (all) | Xale CRM | 384x307 | 1.60:1 | 78% of its width |
| 1280 | crm-software | Branch Accounts CRM | 588x307 | 1.00:1 | 52% of its height |
| 1280 | ui-ux | Skymark Education | 690x435 | 1.00:1 | 63% of its height |
| 1280 | packaging-print | Evergreen | 588x307 | 0.56:1 | 29% of its height |
| 1280 | social | Brand Reels | 384x307 | 1.78:1 | 70% of its width |
| 1280 | social | Kuruva Island Resort | 588x307 | 1.00:1 | 52% of its height |
| 1280 | social | Shine On Cleaning | 792x435 | 1.00:1 | 55% of its height |
| 1280 | performance | Evergreen | 588x307 | 0.56:1 | 29% of its height |
| 1280 | video | Evergreen | 486x435 | 0.56:1 | 50% of its height |
| 1280 | video | Bosq | 588x307 | 0.56:1 | 29% of its height |
| 1280 | seo | Xale CRM | 486x435 | 1.60:1 | 70% of its width |
| 1440 | (all) | Evergreen | 302x346 | 0.56:1 | 64% of its height |
| 1440 | (all) | Tea Today | 628x346 | 1.28:1 | 70% of its height |
| 1440 | (all) | Bosq | 411x490 | 0.56:1 | 67% of its height |
| 1440 | (all) | The Healthy Sugar Company | 411x346 | 1.60:1 | 74% of its width |
| 1440 | (all) | Xale CRM | 411x346 | 1.60:1 | 74% of its width |
| 1440 | crm-software | Branch Accounts CRM | 628x346 | 1.00:1 | 55% of its height |
| 1440 | ui-ux | Skymark Education | 737x490 | 1.00:1 | 66% of its height |
| 1440 | packaging-print | Evergreen | 628x346 | 0.56:1 | 31% of its height |
| 1440 | social | Brand Reels | 411x346 | 1.78:1 | 67% of its width |
| 1440 | social | Kuruva Island Resort | 628x346 | 1.00:1 | 55% of its height |
| 1440 | social | Shine On Cleaning | 845x490 | 1.00:1 | 58% of its height |
| 1440 | performance | Evergreen | 628x346 | 0.56:1 | 31% of its height |
| 1440 | video | Evergreen | 519x490 | 0.56:1 | 53% of its height |
| 1440 | video | Bosq | 628x346 | 0.56:1 | 31% of its height |
| 1440 | seo | Xale CRM | 519x490 | 1.60:1 | 66% of its width |
| 1680 | (all) | Evergreen | 342x380 | 0.56:1 | 63% of its height |
| 1680 | (all) | Tea Today | 708x380 | 1.28:1 | 69% of its height |
| 1680 | (all) | Bosq | 464x540 | 0.56:1 | 65% of its height |
| 1680 | (all) | The Healthy Sugar Company | 464x380 | 1.60:1 | 76% of its width |
| 1680 | (all) | Xale CRM | 464x380 | 1.60:1 | 76% of its width |
| 1680 | crm-software | Branch Accounts CRM | 708x380 | 1.00:1 | 54% of its height |
| 1680 | ui-ux | Skymark Education | 830x540 | 1.00:1 | 65% of its height |
| 1680 | packaging-print | Evergreen | 708x380 | 0.56:1 | 30% of its height |
| 1680 | social | Brand Reels | 464x380 | 1.78:1 | 69% of its width |
| 1680 | social | Kuruva Island Resort | 708x380 | 1.00:1 | 54% of its height |
| 1680 | social | Shine On Cleaning | 952x540 | 1.00:1 | 57% of its height |
| 1680 | performance | Evergreen | 708x380 | 0.56:1 | 30% of its height |
| 1680 | video | Evergreen | 586x540 | 0.56:1 | 52% of its height |
| 1680 | video | Bosq | 708x380 | 0.56:1 | 30% of its height |
| 1680 | seo | Xale CRM | 586x540 | 1.60:1 | 68% of its width |

## 11. Raw data (all in this folder)

- `work-states.json`: the 26 /work states (result line, tabs, Industry menu, tiles, Deep dives).
- `static-blocks.json`, `static-links.json`: every portfolio link in the static HTML of the 91 pages, with its section; `blocks-readable.txt` is the readable form.
- `dom-links.json`, `dom-links-readable.txt`: the same from the client DOM, plus the mega menu as rendered on hover.
- `reach.json`: item to linking pages, mega menu rows, wall pieces.
- `html/nav-previews.json`, `html/wall-deck.json`, `html/llms.txt`, the sitemaps; `static/` and `static-blog/` (HTML); `prod/` (production HTML).
- `crop-check.json`, `crop-check-prod.json`; screenshots `work-social-1680.png`, `work-social-blaze-row.png`, `work-social-shine-row.png` (1680 x 1050 at 2x; the Shine On and Kuruva crops are visible).
- Scripts: `crawl-work.cjs`, `crawl-pages.cjs`, `crop-check.cjs`, `parse_static.py`, `tree_static.py`, `reach.py`, `gen.py`, `gen2.py`.

## Appendix A. Case-study, brand-study and /work project pages, per page

#### /case-studies/xale
- Used by education teams across Kerala and South India.: Skymark Education [case study]; Clarix Education [case study]; VONA School of Design [case study]
- The Xale CRM story: Skymark Education [case study]
- What's inside Xale: Clarix Education [case study]

#### /case-studies/clarix
- The Clarix Education story: Clarix Education [brand study: Brand identity]; Xale CRM [case study]
- What we did for Clarix: Clarix Education [brand study: Brand identity]; DiYES International [case study]

#### /case-studies/diyes
- What the page does: VONA School of Design [case study]

#### /case-studies/vona-school-of-design
- The VONA School of Design story: Xale CRM [case study]
- What we did for VONA: Xale CRM [case study]; Skymark Education [case study]

#### /case-studies/skymark-education
- The Skymark Education story: Skymark Reels [Video]; Xale CRM [case study]; Skymark Education [Websites]
- What we do for Skymark: VONA School of Design [case study]; Hiline Developers [case study]

#### /case-studies/hiline-developers
- The Hiline Developers story: Hiline [Websites]
- What we did for Hiline: Big Deals Realtors [case study]; Bosq [case study]

#### /case-studies/bosq
- What we made for Bosq: Luxart Builders [case study]

#### /case-studies/luxart-builders
- What we did for Luxart: Skymark Education [case study]; Yesjay Associates [case study]

#### /case-studies/yesjay
- What we built for Yesjay: Luxart Builders [case study]; Big Deals Realtors [case study]

#### /case-studies/big-deals-realtors
- What we did for Big Deals: Big Deals [Social Media]; TasHeel Moral Academy [case study]

#### /case-studies/tasheel-moral-academy
- What we did for TasHeel: Willmount [case study]

#### /case-studies/willmount
- Credits: ReelsBuddy [case study]

#### /case-studies/reelsbuddy
- Also inside the ERP: ZAJEL [case study]

#### /case-studies/zajel
- The ZAJEL story: AI videos page; AI film (mp4) every-city-has-its-rhythm
- A Kerala team, on UAE time.: Tea Today [Branding]; Tailor on Wheels [Social Media]
- Credits: Xale CRM [case study]

#### /case-studies/branding/damascas
- Credits: Brand studies hub; Ynad Mount Resort [brand study: Brand guidelines]

#### /case-studies/branding/ynad-mount-resort
- Credits: Brand studies hub; Tagus Global [brand study: Brand guidelines]

#### /case-studies/branding/tagus-global
- Credits: Brand studies hub; Clarix Education [brand study: Brand identity]

#### /case-studies/branding/clarix-education
- Credits: Clarix Education [case study]; Brand studies hub; TBJ [brand study: Brand book]

#### /case-studies/branding/tbj
- Credits: Brand studies hub; Welt International [brand study: Brand proposal, noindex]

#### /case-studies/branding/welt-international
- Credits: Brand studies hub; Damascas [brand study: Brand guidelines]

#### /work/kursii-seating-brand-identity
- More work: /work (all); Proteinuts [Packaging & Print]; Proteinuts Store [E-commerce]; Tea Today Packaging [Packaging & Print]
- Skymark Education: Skymark Education [Websites]

#### /work/accounts-crm-dashboard
- More work: /work (all); Skymark Education [Websites]; Hiline [Websites]; Proteinuts Store [E-commerce]
- Evergreen Social: Evergreen Social [Social Media]

#### /work/tea-today-brand-identity
- More work: /work (all); Tea Today Packaging [Packaging & Print]; Kursii [Branding]; Proteinuts [Packaging & Print]
- Hiline: Hiline [Websites]

#### /work/skymark-education-website
- Overview: Skymark Education [case study]
- The outcome: Skymark Education [case study]
- More work: /work (all); Hiline [Websites]; Moto Craze Website [Websites]; Skymark Reels [Video]
- Evergreen: Evergreen [Video]

#### /work/proteinuts-packaging
- More work: /work (all); Kursii [Branding]; Evergreen [Video]; Tea Today Packaging [Packaging & Print]
- Proteinuts Store: Proteinuts Store [E-commerce]

#### /work/hiline-website
- Overview: Hiline Developers [case study]
- The outcome: Hiline Developers [case study]
- More work: /work (all); Skymark Education [Websites]; Moto Craze Website [Websites]; Big Deals [Social Media]
- Blaze Electromechanical: Blaze Electromechanical [Social Media]

#### /work/moto-craze-brand-identity
- More work: /work (all); Moto Craze Website [Websites]; Kursii [Branding]; Tea Today [Branding]
- The Healthy Sugar Company: The Healthy Sugar Company [E-commerce]

#### /work/evergreen-video-ads-print
- More work: /work (all); Evergreen Social [Social Media]; Blaze Electromechanical [Social Media]; Defzen Projects [Social Media]
- Proteinuts: Proteinuts [Packaging & Print]

#### /work/proteinuts-ecommerce
- More work: /work (all); Furnixr [E-commerce]; Kursii [Branding]; Branch Accounts CRM [CRM & Software]
- Big Deals: Big Deals [Social Media]

#### /work/tea-today-packaging
- More work: /work (all); Tea Today [Branding]; Kursii [Branding]; Proteinuts [Packaging & Print]
- Moto Craze: Moto Craze [Branding]

#### /work/moto-craze-website
- More work: /work (all); Skymark Education [Websites]; Hiline [Websites]; Moto Craze [Branding]
- Kuruva Island Resort: Kuruva Island Resort [Social Media]

#### /work/skymark-reels
- Overview: Skymark Education [case study]
- The outcome: Skymark Education [case study]
- More work: /work (all); Skymark Education [Websites]; Clarix Education [case study]; Xale CRM [case study]
- Tailor on Wheels: Tailor on Wheels [Social Media]

#### /work/big-deals-social
- Overview: Big Deals Realtors [case study]
- The outcome: Big Deals Realtors [case study]
- More work: /work (all); Hiline [Websites]; Skymark Reels [Video]; Evergreen Social [Social Media]
- Branch Accounts CRM: Branch Accounts CRM [CRM & Software]

#### /work/evergreen-social
- More work: /work (all); Blaze Electromechanical [Social Media]; Defzen Projects [Social Media]; Evergreen [Video]
- Tea Today: Tea Today [Branding]

#### /work/blaze-electromechanical-social
- More work: /work (all); Evergreen Social [Social Media]; Defzen Projects [Social Media]; Evergreen [Video]
- Skymark Reels: Skymark Reels [Video]

#### /work/tailor-on-wheels-social
- More work: /work (all); Skymark Reels [Video]; Big Deals [Social Media]; Evergreen Social [Social Media]
- Defzen Projects: Defzen Projects [Social Media]

#### /work/defzen-projects-social
- More work: /work (all); Evergreen Social [Social Media]; Blaze Electromechanical [Social Media]; Evergreen [Video]
- Tea Today Packaging: Tea Today Packaging [Packaging & Print]

#### /work/kuruva-island-resort-social
- More work: /work (all); Skymark Reels [Video]; Big Deals [Social Media]; Evergreen Social [Social Media]
- Willmount: Willmount [Social Media]

#### /work/willmount-social
- Overview: Willmount [case study]
- The outcome: Willmount [case study]
- More work: /work (all); Kuruva Island Resort [Social Media]; Skymark Reels [Video]; Big Deals [Social Media]
- Brand Reels: Brand Reels [Video]

#### /work/shine-on-cleaning-social
- More work: /work (all); Skymark Reels [Video]; Big Deals [Social Media]; Evergreen Social [Social Media]
- Kursii: Kursii [Branding]

#### /work/brand-reels-collection
- More work: /work (all); Proteinuts [Packaging & Print]; Evergreen [Video]; Bosq [case study]
- Furnixr: Furnixr [E-commerce]

#### /work/healthy-sugar-company-ecommerce
- More work: /work (all); Proteinuts [Packaging & Print]; Proteinuts Store [E-commerce]; Furnixr [E-commerce]
- Moto Craze Website: Moto Craze Website [Websites]

#### /work/furnixr-ecommerce
- More work: /work (all); Proteinuts Store [E-commerce]; Kursii [Branding]; The Healthy Sugar Company [E-commerce]
- Shine On Cleaning: Shine On Cleaning [Social Media]
