# IT services inventory: every marketlube.in page that sells or proves IT work (8 Oct 2026)

**Research only.** Written 8 Oct 2026, 22:40 to about 23:30 IST, for the T18 workflow (the founder's new main objective: rank for custom website development, web apps and portals, e-commerce, custom software, ERP, CRM, AI-powered CRM and ERP, AI automation, apps and IT support in Kerala, the UAE, Qatar and the GCC). Nothing in the repo, its worktrees, the live site or any account was changed. Files written: this one and the working files beside it in `scratchpad/it-plan/`.

## 0. Sources, and how to read the numbers

| What | Source | When |
|---|---|---|
| Live HTML | curl, one request at a time, 2.2 s apart: the 167 URLs in the live sitemaps plus the 9 held-out pages (Kochi, Qatar, Riyadh, app development, four gated industries, the Welt proposal). All 176 answered HTTP 200; none sent an X-Robots-Tag header. Push 21 (8b92840) was live. Raw pages `it-plan/live/pages/`, parsed `it-plan/pages.json`, per-page report `it-plan/it-pages.txt` and `.json`; `llms.txt` read at 22:52 | 8 Oct, 22:42:55 to 22:51:40 IST |
| Google Search Console | Cowork's full paste of 7 Oct (`scratchpad/tracker-today/cowork-paste.txt`): the Pages report with data of **4 Oct** (34 indexed of 118 known, every URL named), Performance **2 to 6 Oct**, URL Inspection of 12 URLs on 7 Oct; Cowork's 8 Oct report (`docs/research/cowork-report-2026-10-08.md`). No Search Console data after 6 Oct exists yet (check-up 3 runs 9 Oct) | 7 and 8 Oct |
| Google positions | Cowork in the founder's signed-in Chrome, Kozhikode IP (personalised), top 50: 19 of 28 searches on 7 Oct before a CAPTCHA, a second set on 8 Oct | 7 and 8 Oct |
| Bing positions | The SpiderWorks study's 80 searches through DuckDuckGo India's html endpoint (Bing's index), top 20 each, combined set `scratchpad/spiderworks/recovery/serp-combined/ddg-results.csv`. Bing had indexed 2 of our URLs (Cowork, 7 Oct) | 8 Oct, 13:51 to 15:44 IST |
| Demand | Keyword Planner run of 7 Oct (`docs/research/keyword-planner/2026-10-07/`), months Sep 2025 to Aug 2026, ranges written "India / Kerala" (10 to 100, 100 to 1K, 1K to 10K). The 9 Oct IT run (708 phrases, six locations) is **not back** | 7 Oct |
| Pushes in flight | Push 22: `git diff redesign/midnight...HEAD` in worktree `consult-22` at 00741cd. Push 23: `scratchpad/edu-build/spec.md`. Push 24a and 24b: `docs/research/spiderworks-2026-10-08/actions/plan.md` (read in full) with `pages.md` and `posts.md` | 8 Oct |
| Rules | SEO-PRACTICES, SEO-KEYWORDS (§0 rules, §1.2 to §1.6, §3 skip list, §4 tracker), CONTENT-AUTHORING, CONSENT-REGISTER, TASKS (22:45), `docs/launch/rank-tracker.csv` (77 data rows), `src/content/services.ts`, `locations.ts`, `city-pages.ts`, `projects/real.ts`, `case-studies.ts`, `src/lib/gates.ts`, `indexable.ts` | 8 Oct |

Definitions used below:
- **Words** = words inside `<main>` after removing nav, script and style. They include card captions, so they run a little above an editorial count (the SpiderWorks sweep's 19:22 counts differ by 0 to 6 words).
- **In-links (body)** = distinct pages among the 176 fetched that link the page from body copy (inside `<main>`, outside any nav). "Indexable" = the source page isn't noindex. "From indexed" = the source is one of Google's 34 indexed URLs in the 4 Oct data. The footer is counted separately; the header's Services and Markets menus are drawn in the browser, so the server HTML of the header links only `/`, `/work`, `/case-studies`, `/about`, `/blog` and `/contact`.
- **Posts early** = live posts linking the page within their first 150 body words, counted the way `scripts/validate-posts.mjs` counts.
- **FAQ** = buyer questions on the page / of those marked up as FAQPage.
- Labels are copied from the site: "Meta's count", "reported by our team", "checked" (our dated check), "public count", "Seen on Google from Kerala".

---

## 1. In one minute

1. **Ten IT service pages and one IT city page exist.** Nine services plus `/web-design-company-calicut` are indexable; `/services/app-development` is held out (noindex until two shipped apps with store links are documented, D22). No page exists for the UAE, Qatar or GCC IT intents, for ERP on its own, or for "software development company" in Calicut (gated, wave 1b).
2. **Google had indexed one of the ten IT service pages** on the 4 Oct data: `/services/it-support` (1 impression, position 6.0, 2 to 6 Oct). Web, CRM, software, AI automation and SaaS were "Discovered" or unknown and were sent for indexing on 7 Oct; web was still "Discovered" on 8 Oct; the Calicut web page was unknown until it was requested on 8 Oct; e-commerce and UI/UX were not requested in either Cowork session. Bing had 2 of our URLs in all.
3. **No IT ranking anywhere we measured.** Not in Google's top 50 (signed in, 7 and 8 Oct) for website development company in kerala or calicut, web design company in kerala or calicut, custom software development company kerala, crm development company kerala, erp software development company kerala or ai automation company in kerala; not in Bing's top 20 for any of the 23 IT searches among the 80. Search Console (2 to 6 Oct) shows no web, ERP or software query; the only CRM-related ones are the brand "xale crm" (1 click, 14 impressions, 4.2), "professional custom crm development jeddah" (1 impression, 89) and "zoho customisation" (1 impression, 52).
4. **The IT pages Google already shows are proof pages**, not money pages: the ZAJEL case study (49 impressions at 9.8; the visible queries are ZAJEL's own brand searches such as "zajel booking" and "zajel login", which Search Console doesn't tie to a page), Xale (4 clicks, 25 impressions, 5.1) and ReelsBuddy (1 click, 23 impressions, 5.2). The Kerala page (60 impressions at 7.1) says "websites and CRMs" in its capsule and meta but owns no IT query.
5. **Client IT proof is real but thin outside websites.** Websites: Clarix (a headless Next.js site with its own CMS; the 360 scope is reported by our team), ZAJEL (zajel.com designed and built; the scope is reported by our team), Luxart (checked: "Powered by Marketlube" on every page), Yesjay (checked), Hiline (its first site, since replaced), DiYES (an admissions landing page), Skymark (design only), Moto Craze (/work). Stores: Furnixr (founder-reported, no credit on the site), Proteinuts ("Online store", stack unverified), The Healthy Sugar Company's first store on Shopify (reported; partner disclosure needed). Portals and apps: ZAJEL's customs portal and app, designed by us with development support (reported). CRM, ERP and AI proof rests mostly on our own ventures: Xale (built by the team behind Marketlube) and ReelsBuddy's ERP (a Marketlube company). Client CRMs: Skymark's (a CRM our team built for it, reported by our team, which evolved into Xale) and the Branch Accounts CRM (client withheld). **No client ERP, no client AI build (G4d) and no app counted as shipped (D22).**
6. **The Gulf is the biggest hole for the founder's goal.** On marketlube.in, Dubai service intents belong to marketlube.ae (SEO-KEYWORDS §0 rule 4), which isn't registered (D42); Qatar and Riyadh are noindex; the indexable Dubai and GCC pages list no web, software or CRM service (GCC lists e-commerce only), although ZAJEL's portal, app and website is their lead work. Among the IT pages, only IT support names the UAE in its title. The Service schema on the seven IT service pages I opened already says `areaServed` IN, AE, SA, QA, OM, BH, KW.
7. **Links are uneven.** Web (43 body in-links, 15 from indexed pages) and CRM (45, 11) are well linked. Custom software has 18 but only 3 from indexed pages, and its two strongest proofs (the Xale and ReelsBuddy case studies) don't link it. IT support has 6, the Calicut web page 1 (and 0 posts), app development 3. No industry page links software, AI automation, UI/UX or IT support.
8. **Phrases the map assigns but the pages don't say:** "custom website" (0 uses on any page), "website development company" (web pillar: meta only), "crm development company" (CRM page: 0), "web application", "SaaS", "MVP", "ERP software" and "ERP development" (software page: 0 each), "AI CRM" or "AI-powered" (CRM page: 0).
9. **Posts:** 34 live IT-topic posts and 5 more in push 22. Every core IT post links an IT money page within 150 words except C14 (landing pages) and C20 (food brand launch); UI/UX, IT support, the Calicut web page and app development have no post linking them early. 17 of the 34 link no case study, including A2 (website cost) and A19 (Shopify vs WooCommerce).
10. **Already in flight (don't duplicate):** push 22 puts "Meet Althameem Ali, co-founder" on every IT service page, an AI consulting FAQ on AI automation, and retitles his page "AI Consultant & SEO Expert in Kerala"; push 23 links web and CRM from the new study abroad page and fixes Skymark's CRM history wording; push 24a retitles the web pillar "Web Design Company in Kerala" (D53j), sends about ten links to the Calicut page and adds cost FAQs to software and AI automation and proof to five metas; push 24b adds a buyer-question H2 to 12 service pages, puts custom software on the Xale and ReelsBuddy studies and takes held-out pages off site-wide lists.

---

## 2. Rules any IT plan must obey (where they bite)

- **One owner per intent** (KEYWORDS §0.1, PRACTICES §1.1). Singular "best ... company" goes to the money page as a neutral FAQ, never in a title or H1; plural lists go to a buying guide (pilot of two: B4 web design companies, B5 digital marketing agencies).
- **City in a pillar's title only when that service has no city page** (§0.2). Web has `/web-design-company-calicut`, so the web pillar stays Kerala-only (24a-5 also removes "web design company in Calicut" from its intro). Software is meant to get `/software-development-company-calicut`, so the software pillar is Kerala-only too; CRM, e-commerce and AI automation carry "Calicut, Kerala".
- **Dubai service intents belong to marketlube.ae** (§0.4, PRACTICES §6.4): on .in they are one-sentence mentions, never H2s, not tracked. .ae v0 needs ≥3 permissioned GCC projects with verified years; no written client approval is on file for any row (CONSENT-REGISTER §1).
- **Proof before page** (§0.5, PRACTICES §2.3 and §2.4): a new page needs a distinct intent, dedicated pages ranking for it, ≥3 real proof points and ≥700 non-repeating words; a gated page is noindex and out of sitemaps and `llms.txt`. City and market pages: ≥3 real projects with a verified client location (`locationVerified` is unset on every project today). **SW4 (24b-3): our own ventures (Xale, ReelsBuddy) and The Healthy Sugar Company never count toward a city gate.**
- **Geo cap:** ≤12 indexed commercial city or market pages on .in; 4 are indexable today (Kerala, Dubai, GCC, Calicut web; Google had indexed the first three on 4 Oct).
- **Skip list (§3)** covers IT: software-product queries ("lead management software", "best crm software", "erp software"), national head terms as targets ("web design company india"), "IT companies in kozhikode" and "software companies in kerala" lists, Arabic SEO without a native reviewer, "cheap / affordable", hyperlocal Dubai without an address.
- **Wording:** Xale is "built by the team behind Marketlube" (made by Xale Private Limited); ReelsBuddy is a Marketlube company and its figure is "3,000+ videos so far (reported by our team)"; The Healthy Sugar Company appears only with Althameem's partner disclosure, and only as its first store, on Shopify; no ZAJEL preview address; no "best", "top" or "#1" in titles or H1s; growth partner, never a studio.

---

## 3. IT service pages (and the Calicut web page)

Common to the nine indexable service pages: Service JSON-LD (`areaServed` IN, AE, SA, QA, OM, BH, KW on the seven I opened: web, e-commerce, UI/UX, CRM, software, AI automation, IT support; `serviceType` is the nav name, for example "Portals & Custom Software") with an OfferCatalog of the deliverables, BreadcrumbList, the site graph (Organization, ProfessionalService for Calicut, WebSite, Person), FAQPage only where answers are informational; no Review or AggregateRating anywhere. Every one is in the footer of all 175 other pages; none is in the header's server HTML. The same seven H2s on every template page (a problem line, "What's included", "N steps. No surprises.", "Work that proves it.", "Read this before you brief us.", "Questions, answered.", a closing line): none carries the service or a place, none is a question (24b-1 fixes one per page).

### 3.1 `/services/web-development` (nav: Web Design & Development)

| Field | Today |
|---|---|
| Status | Indexable. Google: Discovered, not indexed (4 Oct), indexing requested 7 Oct, still Discovered on 8 Oct. Bing: not indexed |
| Title (59) | Website Design & Development Company in Kerala \| Marketlube |
| H1 | "Web." + kicker "Website design and development company in Kerala" |
| Meta (153) | Website development company in Kerala: fast Next.js and WordPress sites for India and Gulf brands, like zajel.com and Clarix, built for search and leads. |
| Words / FAQ | 1,289 / 7 FAQs, 3 in FAQPage (cost, Next.js or WordPress, timeline) |
| Deliverables (7) | UX & web design · Next.js websites · WordPress websites · Technical SEO built in · Website redesign · Analytics & lead capture · Website care and maintenance (AMC, no fee published) |
| Assigned (KEYWORDS §1.2) | website development company kerala · web design company kerala; also website design company in kerala, web designing company kerala, web development company kerala, web design agency kerala, best / top web design company in kerala (singular), website redesign company kerala, website maintenance company kerala / AMC, wordpress, next.js, creative web design agency india. Tracker K10, K11 |
| Phrases in `<main>` | "website development company" 0 (meta only) · "web design company" 1 (as "web design company in Calicut", the city page's phrase) · "custom website" 0 · "agency" 0 · "website redesign" 4 · "website maintenance" 2 |
| Proof shown | Lead card: Clarix Education, "ten guides in the top ten in our own check and 1,466 lead-form enquiries in Meta's count". Work cards: Hiline, Skymark Education, Moto Craze Website. "More proof" (14): ZAJEL, DiYES International, Luxart Builders, Yesjay Associates, Xale CRM, Skymark Education, Hiline Developers, ReelsBuddy, Stores we've built, Web design in Calicut, and four industries. Gulf FAQ: "We designed and built zajel.com ... The site is in English today." Planning ranges in FAQs: ₹60,000 to ₹2 lakh, ₹2 to 6 lakh, AED 8,000 to 30,000. Outcomes are targets (90+ Lighthouse, 4 to 8 weeks, 100% ownership) |
| Links out (body 25) | 9 case studies (clarix, diyes, hiline-developers, luxart-builders, reelsbuddy, skymark-education, xale, yesjay, zajel) · 3 work (hiline-website, moto-craze-website, skymark-education-website) · 4 posts (A2, W9, W8, C14) · `/services/ecommerce-development` · `/web-design-company-calicut` · 4 industries. Related nav: e-commerce, SEO, UI/UX |
| Links in | Body 43 (40 indexable, 15 from indexed: `/`, `/about`, `/work`, Kerala page, education and hotels industries, Clarix, DiYES, ReelsBuddy, Xale and ZAJEL studies, posts A18, A11, A22, A19); related nav 9; footer 175. Posts early 5: A22 (word 22), C25 (85), W8 (91), W9 (94), A2 (110); anywhere 8 |
| Search evidence | No impressions. Google signed in: not in top 50 for "website development company in kerala" (7 Oct) or "web design company in kerala" (8 Oct). Bing: not in top 20 for either; "web design company in kerala" top 3 TechBehemoths, Sortlist, keralawebdesigncompany.co.in (SpiderWorks #17 with its list); "website development company in kerala" top 3 TechBehemoths, GoodFirms, Sortlist |
| Demand (7 Oct) | web design company in kerala 1K to 10K / 1K to 10K · website development company in kerala 100 to 1K / 100 to 1K |
| In flight | Push 22: "Meet Althameem Ali, co-founder" line. Push 23: linked from the study abroad page's services grid ("A website for the whole family"). 24a-5 (D53j, if its own Search Console row shows no ranking on the build day): title "Web Design Company in Kerala \| Marketlube" (41), kicker "Web design and website development company in Kerala", `keyword` field, intro says Kerala not Calicut, new informational FAQ "How do you choose a web design company in Kerala?". 24b-1: H2 "What do you get when a web design company in Kerala builds your site?". L7 proof pass on 26 Oct. CW5 indexing request. L24 re-read on 1 Dec if kept |

### 3.2 `/web-design-company-calicut` (city-service page, built 7 Oct)

| Field | Today |
|---|---|
| Status | Indexable; gate in code (`cityPageIndexable`: ≥3 published web case studies whose client place is Calicut or Malabar): 4 counted (Luxart "Calicut (Kozhikode)", Hiline "Kozhikode (Calicut)", Skymark "Manjeri, Malappuram (head office)", Clarix "Calicut and Kochi"). The founder's confirmation of the four places is open (D17, W3P-1). Google: unknown until indexing was requested on 8 Oct. Counts as geo slot 4 of 12 |
| Title (54) | Web Design Company in Calicut (Kozhikode) \| Marketlube |
| H1 | "Websites, made in Calicut." + kicker "Web design company in Calicut (Kozhikode)" |
| Meta (151) | Web design company in Calicut (Kozhikode) at HiLITE Business Park: websites for Luxart Builders, Hiline Developers and Clarix Education. Meet the team. |
| Words / FAQ | 1,518 / 6 FAQs, 2 in FAQPage (cost, timeline) |
| Schema | Service with `areaServed` City Kozhikode (alternateName Calicut), FAQPage, BreadcrumbList |
| Assigned (§1.3) | web design company calicut; also web design company kozhikode, web designing company in calicut, website designing company in kozhikode, website design / web development / website development company calicut, cms website development company in calicut, web designers in calicut, creative web design companies in calicut, best web design company in calicut (singular), near me. Tracker K06 to K09 (their notes still say "page not built" and "interim owner /services/web-development": stale, fixed in 24b-12) |
| Proof shown | Four proof rows with places as their case studies print them: luxartbuilders.com designed and built (live since July 2025, our credit on every page); Hiline's first website designed and built (live by December 2024, since replaced by another team's); skymark.in designed (the build not claimed); clarixeducation.com designed and built with its own CMS (guides in the top ten for ten searches, "our own check of 28 Sep 2026 (a US web index)"). FAQ names DiYES's admissions page and zajel.com. Prices are the web pillar's planning ranges |
| Links out (body 12) | 5 case studies (clarix, diyes, hiline-developers, luxart-builders, skymark-education) · A2 · `/services/web-development` · `/services/seo` · 3 industries |
| Links in | **Body 1** (`/services/web-development`, anchor "Web design in Calicut"), 0 from indexed pages, footer 175 ("Web design in Calicut"), **0 posts** |
| Search evidence | Google signed in (8 Oct): not in top 50 for "web design company in calicut". Bing: not in top 20 for "web design company in calicut" (SpiderWorks #4 with `/kozhikode/web-design-service`; #1 mentegoz.com), "web design company in kozhikode" (GoodFirms, Sortlist, TechBehemoths top 3) or "website development company in calicut" (#1 jiobix.com; SpiderWorks #9) |
| Demand (7 Oct) | web design company in calicut 100 to 1K / 100 to 1K |
| In flight | 24a-4: links from the home page ("Built in Calicut" row), the Kerala page's why-us item, the real estate and construction industry pages' web steps, and posts A2, W9 and C14 (A10 optional). 24b-4: credits on the Clarix, Luxart, Hiline and Skymark studies link it automatically. 24b-3: the gate never counts Xale, ReelsBuddy or HSC (still 4 proofs). The 1 Dec rule (L1) treats it as the test of whether a city page indexes and ranks on our domain |

### 3.3 `/services/ecommerce-development` (E-commerce Development)

| Field | Today |
|---|---|
| Status | Indexable. Google: Discovered (4 Oct); never requested |
| Title (60) | E-commerce Website Development, Calicut, Kerala \| Marketlube |
| H1 | "Store." + kicker "E-commerce website development company in Calicut, Kerala" |
| Meta (149) | E-commerce website development company in Calicut, Kerala: Shopify and WooCommerce stores with UPI checkout, built to sell from day one. Get a quote. (no proof point) |
| Words / FAQ | 1,142 / 6 FAQs, 3 in FAQPage |
| Assigned | ecommerce website development company kerala; also shopify website development company kerala (meant as a full H2, not present), shopify development company calicut, ecommerce website design calicut, woocommerce, selling to the GCC. Tracker K37 |
| Proof shown | "Stores we've built": Furnixr (furnixr.com, "Live store · Design + build", Shopify, India; founder-reported scope, the store carries no credit) and Proteinuts Store ("Client store · Design + build", "Online store", Kerala; Shopify unverified). "More e-commerce development work": The Healthy Sugar Company (link only, no disclosure on this page). No case study |
| Links out (body 11) | 3 work (furnixr, healthy-sugar-company, proteinuts) · 4 posts (W6, C20, A19, A2) · 2 industries (FMCG, retail) |
| Links in | Body 19 (17 indexable, 5 from indexed: `/`, `/work`, A19, GCC page, FMCG industry); related nav 4; footer 175. Posts early 2: W6 (87), A19 (137) |
| Search evidence | Not indexed. Bing: not in top 20 for "ecommerce website development company in kerala" (SpiderWorks #1 with `/ecommerce-development`; Sortlist, TechBehemoths, GoodFirms, TopDevelopers next) |
| Demand | ecommerce website development company in kerala 10 to 100 / 10 to 100 |
| In flight | Push 22: Althameem line; his page's "E-commerce growth" topic links it; CP2 (13 Oct) links it at word 662. 24a-9 meta: "...Shopify and WooCommerce stores built to sell, like Furnixr's Shopify furniture store. Get a quote." (157). 24a-12: C20 or W6 early link. 24b-1 H2 "What does an e-commerce website development company in Kerala set up before launch?". 24b-6: HSC's partner disclosure wherever it shows |

### 3.4 `/services/ui-ux-design` (UI/UX Design)

| Field | Today |
|---|---|
| Status | Indexable. Google: Discovered (4 Oct); never requested |
| Title (43) / H1 | UI/UX Design Company in Kerala \| Marketlube / "Interface." + "UI/UX design company in Kerala" |
| Meta (159) | UI/UX design company in Kerala: UX audits, app UI design and dashboard design that make complex products simple for users in India and the Gulf. Book an audit. (no proof point) |
| Words / FAQ | 1,051 / 6 FAQs, 2 in FAQPage |
| Assigned | ui ux design company kerala; also best ui ux design company in kerala, app UI, dashboards. Tracker K36 |
| Proof shown | Lead card Xale CRM ("Case study · Our own product"); work cards Moto Craze Website, Branch Accounts CRM, Hiline; more: Skymark Education, Proteinuts Store; case studies Clarix, Skymark, Hiline, ZAJEL |
| Links out (body 20) | 5 case studies · 5 work (accounts-crm-dashboard, hiline-website, moto-craze-website, proteinuts-ecommerce, skymark-education-website) · 4 posts (C25, C10, A2, A6) · 3 industries. Related nav includes the noindex `/services/app-development` |
| Links in | Body 20 (19 indexable, 7 from indexed); footer 175. **Posts early 0** (4 link it after word 500) |
| Search evidence | Not indexed; not measured on Google or Bing |
| Demand | not measured |
| In flight | Push 22: Althameem line. 24a-9 meta: "...like the ZAJEL app and customs portal we designed. Talk to us." (155; the critic notes the ZAJEL wording isn't on this page's own HTML). 24a-12: C10 and C25 link it in their first 150 words. 24b-1 H2 "What does a UI/UX design company in Kerala design and test?" |

### 3.5 `/services/crm-development` (CRM Development)

| Field | Today |
|---|---|
| Status | Indexable. Google: Discovered (4 Oct), requested 7 Oct |
| Title (54) / H1 | Custom CRM Development in Calicut, Kerala \| Marketlube / "Pipeline." + "Custom CRM development in Calicut, Kerala" |
| Meta (155) | Custom CRM development in Calicut, Kerala: lead, WhatsApp and AI-assisted CRMs built around how your team sells, from the team behind Xale CRM. Let's talk. |
| Words / FAQ | 1,290 / 7 FAQs, 3 in FAQPage (Zoho or HubSpot, cost ₹2 to 5 lakh and ₹5 to 12 lakh, AED 10,000 to 50,000; what a WhatsApp CRM is) |
| Deliverables (7) | Lead management software · WhatsApp CRM · Real estate CRM · Automations & reminders (links AI automation) · Dashboards & reports · Integrations · AI features (links xale.in/ai-crm) |
| Assigned | custom crm development kerala; also crm development company kerala / calicut / kozhikode, crm software development company kerala, best crm development company in kerala, custom lead management system, study abroad crm (to Xale), custom ai crm, crm with ai integration, ai powered crm software development. Not: product-intent CRM queries, education "ai crm" (xale.in). Tracker K25 (P1) |
| Phrases in `<main>` | "custom crm development" 2 · "crm development company" 0 · "ai crm" 0 · "ai-powered" 0 · "lead management software" 2 |
| Proof shown | Lead card Xale CRM ("Case study · Our own product"); more: Branch Accounts CRM (client withheld); case studies Skymark Education (the live study says "We designed skymark.in and built Skymark a custom CRM for its leads; Skymark has since moved to Xale and has run on it for two years", reported by our team; push 23 rewords it to "first ran on a CRM our team built for it, which then evolved into Xale") and ReelsBuddy. Dubai FAQ: "The CRMs on this page so far were built for teams in India" |
| Links out (body 13) | 3 case studies · `/work/accounts-crm-dashboard` · 4 posts (B13, C1, C3, A6) · `/services/ai-automation` · education industry · xale.in/ai-crm |
| Links in | Body 45 (41 indexable, 11 from indexed: `/`, `/work`, Kerala page, education industry, ReelsBuddy and Xale studies, A18, A21, A5, A6, the CRM category page); 9 industry pages among them (4 of those gated); footer 175. Posts early 8: A6 (62), C2 (80), C1 (84), B13 (87), C5 (88), C3 (90), A5 (125), A4 (136); anywhere 19 |
| Search evidence | Not indexed. Google signed in (7 Oct): not in top 50 for "crm development company kerala" (top 3 cloudhousetechnologies.com, SpiderWorks' own list, cearsleg.com; an AI Overview showed). Bing: not in top 20 for "crm development company in kerala" (SpiderWorks #1 with its own "top CRM companies" list and #3) or "custom crm development"; "ai crm" top 10 is HubSpot, Salesforce, IBM and other vendors. Search Console: "professional custom crm development jeddah" 1 impression at 89 (2 to 6 Oct; page not named) |
| Demand | custom crm development 100 to 1K / 10 to 100 · ai crm 100 to 1K / 10 to 100 · crm development company in kerala: no data |
| In flight | Push 22: Althameem line; his page's "Making your business systematic" topic links it; reading list leads with CP8 `crm-implementation` (16 Oct; links this page at word 96); CP4 (17 Oct) links it at word 74. Push 23: linked from the study abroad page's grid ("A counselling CRM"); Skymark's CRM history reworded (EQ-2). 24a-11: one sentence linking the SaaS page. 24b-1 H2 "What can a CRM development company in Kerala build for your team?" (puts the K25 phrase on the page) |

### 3.6 `/services/custom-software-development` (nav: Portals & Custom Software)

| Field | Today |
|---|---|
| Status | Indexable. Google: listed Discovered on 4 Oct but "URL is unknown to Google" in URL Inspection on 7 Oct; requested 7 Oct |
| Title (56) / H1 | Custom Software & ERP Development in Kerala \| Marketlube / "Portals." + "Custom software development company in Kerala" |
| Meta (151) | Custom software development company in Kerala building portals, internal tools and ERPs, like the one ReelsBuddy runs on, for India and UAE businesses. |
| Words / FAQ | 1,282 / 6 FAQs, 2 in FAQPage; **no cost answer** |
| Deliverables (8) | Customer & partner portals · ERP systems (links the ReelsBuddy study) · Internal tools · Operations dashboards · Roles & audit trails · Integrations · AI integrations (links AI automation) · Support & releases |
| Assigned | custom software development company kerala; also software development company in kerala, best custom software developers in kerala, web application development company kerala, portal development, mvp development company kerala, saas development, erp development company kerala, erp software development company in kerala, custom erp development kerala, ai erp software development company, ai integration services, ai software development services in kerala, crm erp custom software development company in india, the founder's "ai based erp and crm solutions" (once, in the intro). Tracker K23, K24, K55, K56 |
| Phrases in `<main>` | "ERP" 11 · "custom ERP" 1 · "ERP development" 0 · "ERP software" 0 · "software development company" 3 · "web application" 0 · "SaaS" 0 · "MVP" 0 · "AI-based" 1 · "portal" 10 · "Odoo" 2 · "Zoho" 2 · "Tally" 1 |
| Proof shown | Lead card ZAJEL ("A customs portal and an app we designed for ZAJEL, a Dubai courier since 2008, the new website we built, and its AI film, creatives, SEO and IT support"; the scope is reported by our team). More: ReelsBuddy (its ERP), Xale CRM. Capsule: "the Dubai Customs portal we designed for ZAJEL ... and ReelsBuddy, a Marketlube company, runs on an ERP we built" |
| Links out (body 12) | 3 case studies (zajel, reelsbuddy, xale) · 4 posts (C7, B14, B11, C11) · `/services/ai-automation` · education industry |
| Links in | Body 18 (all indexable, **3 from indexed**: `/`, `/work`, the ZAJEL study); related nav 1; footer 175 ("Portals & Custom Software"). Only ZAJEL lists this service among the case studies, so the **Xale and ReelsBuddy studies don't link it** although they are its proof. No industry page links it. Posts early 9: B11 (81), C11 (83), C10 (86), B14 (92), C7 (95), C8 (96), C9 (97), C23 (97), C24 (105) |
| Search evidence | Not indexed. Google signed in (7 Oct): not in top 50 for "custom software development company kerala" (top 3 TechBehemoths' Calicut custom-software list, spiderworks.in/software-development, wisbato.com) or "erp software development company kerala" (top 3 wahni.io, ecerp.in, cloudhousetechnologies.com). Bing: not in top 20 for "custom software development company in kerala" (TechBehemoths #1 and #2; SpiderWorks #12), "erp software company in kerala" (ecerp.in, catalisterp.com, eqsoftonline.com) or "ai erp" (vendors and review sites) |
| Demand | erp software company in kerala 10 to 100 / 10 to 100 · ai erp 100 to 1K / 10 to 100 · custom software development company in kerala: no data |
| In flight | Push 22: Althameem line; his page's "Making your business systematic" topic links it as "Custom software and ERP"; CP3 (11 Oct) links it at word 107. 24a-11: informational FAQ "How much does custom software cost in India?" (B11's modelled ranges: ₹2 to 8 lakh small tool, ₹4 to 16 lakh CRM or portal, ₹12 to 48 lakh ERP; no fee of ours) and a SaaS sentence. 24b-1 H2 "Which systems does a custom software development company in Kerala build?". 24b-9 (D53l): custom software added to the Xale and ReelsBuddy studies' services, so both link it |

### 3.7 `/services/ai-automation` (AI Automation)

| Field | Today |
|---|---|
| Status | Indexable. Google: Discovered (4 Oct); requested 7 Oct; Google listed `/industries/construction-interiors` and `/work?type=ui-ux` as its referring pages on 7 Oct (the construction page doesn't link it in today's HTML; `/work` does) |
| Title (53) / H1 | AI Automation Company in Calicut, Kerala \| Marketlube / "Automated." + "AI automation company in Calicut, Kerala" |
| Meta (155) | AI automation company in Calicut, Kerala: lead, WhatsApp and back-office workflows, and AI on your own data, from the team that built Xale CRM. Let's talk. |
| Words / FAQ | 1,739 / 7 FAQs, 0 in FAQPage (hiring questions, unmarked by design); no cost or timeline answer; no tools listed (D19) |
| Deliverables (6) | AI assistants on your own data (opens Xale AI's film) · Reports that answer back · Back-office workflows (ReelsBuddy's ERP) · Logs, retries and approvals · WhatsApp automations, with a person taking over · Leads between your tools (DiYES's enquiries reach its CRM tagged with campaign and grade: a lead flow, not AI) |
| Assigned | ai automation company kerala; also ai automation agency in kerala, ai workflow automation services, ai agent development company, ai chatbot development company (FAQ), whatsapp automation services, ai automation calicut / kozhikode, the founder's "ai workflow building agency in calicut". Tracker K50, K51, K52 |
| Proof shown | Lead card Xale CRM; more: ReelsBuddy, DiYES International, Xale's product films. Capsule: "The proof is software our own team built: Xale CRM, whose 26 automation actions are retried and logged in plain English, and whose Xale AI answers questions about a team's reports by voice, in Malayalam or English". **No client AI build is claimed** (G4d asks for one) |
| Links out (body 15) | 3 case studies (xale, reelsbuddy, diyes) · 4 posts (C6, N3, C1, C8) · `/services/crm-development`, `/services/saas-explainer-videos` · three Xale film files · xale.in/ai-crm |
| Links in | Body 18 (all indexable, 5 from indexed: `/`, `/work`, Kerala page, Xale study, CRM category page); footer 175. Posts early 2: N3 (84), C6 (103); anywhere 10 |
| Search evidence | Not indexed. Google signed in (7 Oct): not in top 50 for "ai automation company in kerala" (top 3 globify.in, progbiz.io, voleergo.com). Bing: not in top 20 for "ai automation company in kerala" (F6S, TechBehemoths top 2), "ai automation agency", "ai workflow automation agency" or "ai automation company in india" |
| Demand | ai automation agency 1K to 10K / 10 to 100 (national; watch only) · ai workflow automation agency 10 to 100 / 10 to 100 · ai automation company in kerala: no data |
| In flight | Push 22: Althameem line; new hiring FAQ "Do you offer AI consulting before a build?" linking `/people/althameem-ali#topic-ai`; reading list leads with CP1 `how-to-use-ai-in-business-operations` (15 Oct, links this page at word 123). 24a-11: informational cost FAQ from N3 (published prices from about ₹20,000 for a simple workflow to ₹3 to 10 lakh for a production agent, upkeep ₹20,000 to ₹1.5 lakh a month, as sellers published them on 4 Oct 2026). 24b-1 H2 "Which tasks can an AI automation company in Kerala take over?" |

### 3.8 `/services/app-development` (held out)

| Field | Today |
|---|---|
| Status | **noindex, follow**; out of the sitemap, footer and `llms.txt` ("Its page is not yet open to search"). Gate: 2 shipped apps with store links (BRIEF A11). D22 asks whether ZAJEL's app (designed by us, development supported) and Xale's Android counsellor app count |
| Title (54) / H1 | Mobile App Development Company in Calicut \| Marketlube / "Apps." + "Mobile app development company in Calicut" |
| Meta (159) | Mobile app development company in Calicut building Flutter, React Native and web apps for bookings, field teams and customer portals, built around how you run. |
| Words / FAQ | 969 / 6 FAQs, 4 in FAQPage (cost ₹4 to 12 lakh, AED 20,000 to 60,000; Flutter or React Native; native or web app; timeline) |
| Proof shown | Lead card ZAJEL; more: Xale CRM |
| Links in | Body 3, all indexable (`/` and `/services`, both listing all 16 services, and the Xale study's credits, which list "App Development"); related nav 1 (the UI/UX page); `/services` ItemList JSON-LD includes it (16 items) |
| Search evidence | Bing: not in top 20 for "mobile app development company in kerala" (zartek.in #1; SpiderWorks #9) |
| Demand | **mobile app development company in kerala 100 to 1K / 100 to 1K** (the only measured IT phrase in that band besides web) |
| In flight | Push 22: Althameem line (on a noindex page). 24b-2 (D53k): off the home grid, the hubs and their ItemList (15 items). Not covered by 24b-2: the Xale study's credit link and the UI/UX page's related nav |

### 3.9 `/services/it-support` (IT Support & Managed Services)

| Field | Today |
|---|---|
| Status | Indexable and **indexed** (4 Oct data): 0 clicks, 1 impression, position 6.0 (2 to 6 Oct) |
| Title (58) / H1 | IT Support & Managed Services in Kerala & UAE \| Marketlube / "Sorted." + "IT support & managed services in Kerala & UAE" (the only IT page with UAE in its title and H1) |
| Meta (153) | IT support and managed services for small teams in Kerala and the UAE: devices, Google Workspace, Microsoft 365, email, backups, security and a helpdesk. (no proof point) |
| Words / FAQ | 1,097 / 6 FAQs, 0 in FAQPage (one informational answer, so no markup) |
| Assigned | it support services kerala; also managed it services kerala, it support company calicut, it support for uae businesses (one sentence). "Demand unverified, treat as a supporting page" (§1.2). No tracker row |
| Proof shown | Lead card ZAJEL ("its AI film, creatives, SEO and IT support", reported by our team); more: Evergreen (`/work/evergreen-video-ads-print`: "We set up Evergreen's Google Workspace", founder-reported). FAQ: "We already support a Dubai team, working UAE hours from our Calicut office" |
| Links out (body 7) | ZAJEL study · Evergreen work page · W9 · construction industry |
| Links in | Body 6 (3 from indexed: `/`, `/work`, ZAJEL study); footer 175. **Posts early 0** (W9 links it at word 1,902) |
| Search evidence | Not measured on Google or Bing |
| Demand | not measured |
| In flight | Push 22: Althameem line; his page's "Websites, apps and IT" topic links it. 24a-9 meta: "...devices, email, backups and Google Workspace, which we set up for Evergreen. Talk to us." (159). 24a-12: W9 links it where hosting, email or backups come up. Its question H2 waits (L6, after 1 Nov, with its own Search Console row read first) |

### 3.10 `/services/saas-explainer-videos` (supports software sellers; counted as IT-adjacent)

| Field | Today |
|---|---|
| Status | Indexable. Google: Discovered, "Referring page: None detected" (7 Oct), requested 7 Oct |
| Title (60) / H1 | SaaS Explainer Video Company in Calicut, Kerala \| Marketlube / "Explained." + "SaaS explainer video company in Calicut, Kerala" |
| Meta (155) | SaaS explainer videos, three from ₹10,000: short motion videos made in Calicut, Kerala from your product's own screens. Watch the ten we made for Xale CRM. |
| Words / FAQ | 1,755 / 9 FAQs, 0 in FAQPage; 10 playable films with VideoObject; the only fixed pack price on a service page (from ₹10,000, from AED 400) |
| Links in | Body 13 (4 from indexed: `/`, `/work`, Xale study, video page); footer 175. Posts early 1 (V1, 106) |
| Search evidence | Google signed in (7 Oct): not in top 50 for "saas explainer video company". Bing: not in top 20 for "saas explainer video", "saas explainer video company" or "saas explainer video company in india" |
| Demand | saas explainer video 100 to 1K / 10 to 100 · saas explainer video company 10 to 100 / 10 to 100 |
| In flight | 24a-11: linked from the CRM and software pages. 24a-12: V1 links from C27, A16 and C26. 24b-1 H2 "What do you get from a SaaS explainer video company?". L8 watch pages (D50). D30: label the AI voice-over |

---

## 4. Market pages (Kerala, Dubai, GCC, and the held-out Qatar, Riyadh, Kochi)

None of the six is assigned an IT query in SEO-KEYWORDS §1.5. All six end with "Same team. Other shores." linking the other five, two or three of which are noindex.

| Page | Status and search data | IT services in its service grid | IT proof and wording on the page | In flight |
|---|---|---|---|---|
| `/digital-marketing-agency-kerala` | Indexed. 1 click, 60 impressions, average 7.1 (2 to 6 Oct); last 7 days 38 impressions at 7.0. Title (47) "Digital Marketing Agency in Kerala"; H1 kicker "Digital marketing agency in Kerala, for all 14 districts"; meta (151) "...ads, reels, branding, websites and CRMs for brands across all 14 districts"; 1,560 words; 5 FAQs, 2 FAQPage. Body in-links 62 (14 from indexed) | Web Design & Development (card shows Yesjay's website), CRM Development (Xale CRM), SEO (a Xale page), plus a local note linking AI automation ("AI assistant", Xale AI in Malayalam). Not: e-commerce, UI/UX, custom software, IT support | Capsule "build brands, websites and CRMs". "Work for Kerala brands" rail: Drillshore, Bosq, The Healthy Sugar Company ("First store, on Shopify"; no disclosure), Clarix, Xale CRM, Kursii. Doesn't link `/web-design-company-calicut` | 24a-3: meta "...websites and CRMs, with work for Clarix Education and Bosq. Let's talk." (159); "digital marketing company in Kerala" once; choosing FAQ; why-us line linking the Calicut web page; the rail becomes client case studies first (HSC and Kursii leave it). Title, H1, URL untouched (it ranks) |
| `/digital-marketing-agency-dubai` | Indexed. 0 clicks, 7 impressions, 6.7. Title (51, absolute) "Digital Marketing Agency in Dubai for Indian Brands"; 1,502 words; 7 FAQs, 2 FAQPage. Owns "digital marketing agency in dubai for indian brands" (the India-bridge intent) | Branding, Packaging, Social media, AI video. **No web, software, CRM or IT service** | The "What we run in Dubai" lead says "strategy, creative, media and software from one Calicut team", yet no software card. "Work for Gulf brands" leads with ZAJEL ("We designed its Dubai Customs portal and its app, designed and built its new website, now live at zajel.com ... and we look after its SEO and IT support"). Engagement H2 links C24 ("Outsourcing software work to India from the UAE"). FAQ "Do you have an office in Dubai?": No | 24a-9 meta: "...run from Calicut on UAE hours. Our UAE work includes ZAJEL, a Dubai courier. Let's talk." (158). 24b-2: held-out markets off its "Other shores" list |
| `/digital-marketing-agency-gcc` | Indexed. 0 clicks, 16 impressions, 11.8. Title (52) "Digital Marketing Agency for GCC Brands"; 1,562 words; 5 FAQs, 0 FAQPage | Performance, Social, Branding, Packaging, Video, **E-commerce** (Furnixr card). No web, software or CRM | Intro and "Work for GCC brands" lead with ZAJEL's portal, app and website; Tagus Global (Saudi brand guidelines), Tea Today, Tailor on Wheels, Blaze (Doha, social) | 24a-9 meta: "GCC digital marketing agency for brands in all six Gulf markets: ads, social, branding and video, with work for ZAJEL and Tagus Global. Let's talk." (147) |
| `/digital-marketing-agency-qatar` | **noindex** (gate: ≥3 Qatar projects with a verified location; Blaze is the one Qatar project, social, unverified). 1,333 words | Lists Web Design & Development | No Qatar IT work exists. Proof: Blaze Electromechanical's Instagram launch | 24b-2: off the footer, home "Built in Calicut" row, header menu, industry and About lists |
| `/digital-marketing-agency-riyadh` | **noindex** (no Saudi proof; Tagus Global is a brand study). 1,435 words | Lists E-commerce and UI/UX | FAQ "Can you build Arabic websites and online stores?" answers Yes (Salla, Zid, mada); no Saudi IT work exists; D16 asks whether Arabic-build lines should say "English today" | 24b-2 as above; the Tagus study's market credit stops linking it |
| `/digital-marketing-agency-kochi` | **noindex** (needs 3 confirmed Kochi clients; candidates Defzen, Shine On, Clarix, Willmount, Drillshore: D25, D51j) | Lists Web Design & Development | Place-name lists and an offer of neighbourhood landing pages (against PRACTICES §1.2 and §12); HSC in "Recent work" | 24a-2 removes the place lists; 24b-3 keeps HSC out; L2 opens it at 3 confirmed clients |

Keyword Planner (7 Oct): "digital marketing agency in kochi" 1K to 10K / 1K to 10K is the biggest city phrase measured; no Gulf location was measured on 7 Oct (the 9 Oct run adds UAE, Qatar, Saudi Arabia and Oman, Bahrain and Kuwait).

---

## 5. Case studies with IT work

Nine of the 16 published case studies list an IT service and carry IT work. The other seven list none: VONA (the study says "VONA's leads were managed in Xale", a customer's use of Xale, not a build for VONA), Drillshore, Zealous, Bosq, Big Deals, TasHeel ("business setup" is not IT) and Willmount. Brand studies carry no IT work. Every case study has Article JSON-LD with `about` the client (Xale adds SoftwareApplication), no FAQPage, no Review or rating, and is in neither header nor footer.

| Case study | Kind · services listed | IT work and its label | Search data | Links in (body, from indexed) · out to IT pages | In flight |
|---|---|---|---|---|---|
| `/case-studies/zajel` "ZAJEL, Dubai: customs portal, app & website" (56); 1,522 words, 12 H2s | Client · custom software, UI/UX, web, AI video, SEO, IT support | Designed the Dubai Customs portal its clients use and supported its development; designed the ZAJEL app and supported its build; designed and built the new zajel.com ("portal, app and the new zajel.com live (checked 7 Oct 2026)"); IT support "from our Calicut office". "The scope on this page is reported by our team"; screens are pre-launch captures of 30 Sep 2026 with names and shipment numbers blurred; no rankings claimed for zajel.com yet. 60,965 Google reviews at 4.3 are ZAJEL's (public count, 30 Sep 2026). ZAJEL's written approval is not on file (ask 12) | **Indexed.** 0 clicks, 49 impressions, 9.8 (site-wide, the visible queries include ZAJEL brand searches such as "zajel booking", "zajel login", "zajel tracking"; queries aren't tied to pages in the copied data); top page in Google's AI features report (7 of 33) | 18, 7 · out: custom software, UI/UX, web, IT support, SEO, AI video, Dubai page | 24b-11: "Read next" C24. N23 after zajel.com's fixes (O1: zajel.com still points search engines at localhost, re-checked 20:08 on 8 Oct): re-shoot and a zajel.com cell on the web pillar. D15 open (portal link, launch date, app version, IT support scope) |
| `/case-studies/xale` "Xale CRM case study: study abroad CRM & SEO" (56); 1,967 words | Product (made by Xale Private Limited; built by the team behind Marketlube) · CRM, app development, UI/UX, web, SEO, SaaS videos, AI automation | Pipeline, Meta and WhatsApp capture, Android counsellor app, 26 automation actions, Xale AI; ten product films. Search rows: #2 "study abroad crm software hyderabad" (our check, 28 Sep 2026, US web index); on Google's first page for "best study abroad industry crm" and "best edtech industry crm" (Seen on Google from Kerala, 2 Oct 2026) and "best academy crm" (Seen on Google, 7 Oct 2026); "Used by" list as reported by Xale (Sep 2026). Live H2 still reads "Two years in, Skymark Education still runs on Xale." | **Indexed.** 4 clicks, 25 impressions, 5.1; brand query "xale crm" 1 click, 14 impressions, 4.2 | 33, 9 · out: CRM, app development (noindex), UI/UX, web, SEO, SaaS, AI automation; not custom software | Push 22: Xale's co-founder wording. Push 23 (EQ-2, deadline before CP8 on 16 Oct): Customers chapter retitled, Skymark's CRM history reworded. 24b-9: + custom software. 24b-11: "Read next" V1 and B13. The case-study cards label it "Case study · Our own product": a wording to check against the rule that Xale is never "a Marketlube product" (D23) |
| `/case-studies/reelsbuddy` "ReelsBuddy: Kerala video production + ERP" (54); 1,514 words | Product (a Marketlube company) · video, CRM, web, SEO | "Marketlube built ReelsBuddy's entire ERP: leads & sales CRM, production board, accounts, HR & hiring, and reports, in one phone-first web app." Dashboard counts read on 28 Sep 2026 (ReelsBuddy ERP): 5,408 leads handled, all time; 389 videos sold 1 to 28 Sep 2026; 3,775 videos on sold deals, all time; 423 cards on the production board; 706 job applications. 3,000+ videos so far (reported by our team, 7 Oct 2026). #1 on Google for "best reel creation agency in kerala" (Seen on Google from Kerala, 2 Oct 2026) | **Indexed.** 1 click, 23 impressions, 5.2 | 20, 4 · out: CRM, web, SEO, video; **not custom software** (the ERP's natural page) | 24b-9: + custom software. 24b-11: "Read next" CP3. D27 open ("1000+ projects" in its own snippet) |
| `/case-studies/clarix` "Clarix Education, Kerala: marketing, web & SEO" (59); 3,908 words, 20 H2s | Client · SEO, performance, web, UI/UX, social, video, branding | The strongest web proof: "a headless build that publishes thousands of pages" (Next.js App Router on Vercel, a REST API and CMS, an admin panel Clarix's team runs, search, OTP login, comparison); public reads of clarixeducation.com's sitemap on 28 Sep 2026: 4,013 URLs, 2,239 college profiles, 1,364 guides, 379 course pages; first byte about half a second (our check, September 2026). Rankings: #1 "best bca colleges in trivandrum" and nine more in the top ten (our check, 28 Sep 2026, US web index); #2 on Google for "best bca colleges in kerala" (Seen on Google from Kerala, 2 Oct 2026). 1,466 lead-form enquiries at ₹262 (Meta's count). The 360 scope, website included, is reported by our team. Clarix's leads are worked in Xale, as reported by Xale | **Indexed.** 0 clicks, 7 impressions, 6.0 | 27, 9 · out: web, UI/UX, SEO and four marketing pages | 24b-4: credits link the Calicut web page. 24a-6: its Google rows go onto the SEO page (register rule). Push 23: segment tag and credits line for study abroad consultancies |
| `/case-studies/skymark-education` "Skymark Education, Kerala: study abroad growth" (59); 2,456 words | Client · video, social, performance, CRM, web, UI/UX | skymark.in designed ("designed", never "built"). The one client CRM build that can be named: live summary "We designed skymark.in and built Skymark a custom CRM for its leads; Skymark has since moved to Xale and has run on it for two years. The figures are as reported by our team." Push 23 replaces it with "first ran on a CRM our team built for it, which then evolved into Xale" (EQ-2) | Discovered, not indexed (4 Oct) | 22, 7 · out: CRM, web, UI/UX and marketing pages | Push 23 EQ-2 edits; 24b-4; 24b-11 "Read next" E2 |
| `/case-studies/luxart-builders` "Luxart Builders, Calicut: website, video & ads" (59); 2,060 words | Client · web, video, social, performance | luxartbuilders.com designed and built: "The website is ours on the record: every page ends 'Powered by Marketlube'" (checked); 36 projects on the site from Luxart and seven architects' practices (luxartbuilders.com, 30 Sep 2026); live since July 2025. The followed credit renders by JavaScript (offsite sweep, 8 Oct) | Discovered (4 Oct) | 13, 5 · out: web and marketing pages | 24b-4; 24b-11 "Read next" C18 |
| `/case-studies/hiline-developers` "Hiline Developers, Calicut: builder marketing" (58); 2,017 words | Client · social, performance, web, UI/UX | Its first website, designed and built, live by 13 Dec 2024 (Wayback); since replaced by another team's site, never shown as ours | Discovered (4 Oct) | 12, 3 · out: web, UI/UX | 24b-4; 24b-11 "Read next" C18 |
| `/case-studies/yesjay` "Yesjay Associates, Kerala: CA firm website" (55); 1,594 words | Client · web only | yesjay.in built (not "designed" until the founder confirms, D26o): Next.js 16 and Tailwind CSS, every page prerendered and served from Vercel's Mumbai edge, 26 of 26 pages prerendered (our count, 30 Sep 2026); 14 service pages; enquiries sorted by service; its credit links our Instagram, not the site (G20, FO6) | Discovered (4 Oct) | **6**, 4 · out: web | 24b-11 "Read next" A2 |
| `/case-studies/diyes` "DiYES International: school admissions & ads" (57); 1,458 words | Client · web, performance, video | The 2026 to 27 admissions landing page designed and built (checked): 4 places to enquire, 11 transport routes on a map, 34 FAQ answers (DiYES admissions page, 29 Sep 2026); Lighthouse 96 desktop, 67 mobile (our run, 29 Sep 2026); every enquiry sent to the school's CRM tagged with campaign and grade. The page's own technical fixes wait on DiYES (G19) | **Indexed.** 0 clicks, 5 impressions, 6.6 | 15, 6 · out: web and marketing pages | 24b-11 "Read next" C14 (E8 once public) |

---

## 6. /work projects with IT work

All indexable `CreativeWork` pages (showcase template, 426 to 613 words, so above the 300-word noindex line), all "Discovered, currently not indexed" on the 4 Oct data, none in the footer. Years show only where verified (none of these). No client location is verified on any project.

| Page | Title (chars) | IT work as published | Body links in (from indexed) | Notes |
|---|---|---|---|---|
| `/work/accounts-crm-dashboard` | Branch Accounts CRM \| Marketlube (32) | "A custom accounts CRM for a business running branches across Kerala": consolidated dashboard, branch-wise P&L, dues and reminders. Client withheld; industry unconfirmed; stack unverified | 9 (2) | The only client CRM on file; can't be named. Links CRM and UI/UX |
| `/work/skymark-education-website` | Skymark Education: Website Design for Education (60) | Website design (build not claimed) | 10 (2) | Linked from its case study (`story`) |
| `/work/hiline-website` | Hiline: Website Design for Real Estate (51) | First website, "since moved to a new website built by another team" | 10 (1) | Linked from its case study |
| `/work/moto-craze-website` | Moto Craze: Website Design for Automotive (54) | Responsive brand website; stack unverified | 9 (2) | The automotive page's only web proof |
| `/work/proteinuts-ecommerce` | Proteinuts: E-commerce Store for Retail & E-commerce (52) | Storefront UI and responsive build; platform shown as "Online store" (Shopify unverified, D26n) | 12 (2) | A Proteinuts case study is N21 |
| `/work/furnixr-ecommerce` | Furnixr: E-commerce Store for Retail & E-commerce (49) | Shopify store with WhatsApp ordering from the cart; founder-reported build, no credit on furnixr.com | 8 (3) | The e-commerce page's lead store |
| `/work/healthy-sugar-company-ecommerce` | The Healthy Sugar Company: E-commerce Store for FMCG & Food (59) | Its first store, on Shopify, as our team reports | 8 (3) | Founder is a partner: disclosure required (push 22 adds a founder-reported sales note and the disclosure line here; 24b-6 extends the disclosure to every mention; 24b-3 keeps it out of every gate) |
| `/work/evergreen-video-ads-print` | Evergreen: Video Production for Construction & Interiors (56) | Google Workspace setup (the IT support proof), founder-reported | 13 (5) | Links IT support |

Also on file, without their own /work page (their proof lives on the case study): `xale-crm-seo` and `clarix-education-seo`. The e-commerce page's "Stores we've built" shows only Furnixr and Proteinuts on the live site (concept stores are review-copy only).

---

## 7. Hubs and site-wide surfaces

- **Home `/`** (indexed; owns "digital marketing agency calicut"): body links all 16 services (app development included), 6 market pages (3 noindex), 12 industries (4 gated), 21 /work pages including the Branch Accounts CRM, Furnixr, Hiline, Moto Craze and Skymark sites; **not** the Calicut web page. Meta (157) names "websites, video, branding, custom software and performance ads". The proof row features Xale, ReelsBuddy, Clarix and ZAJEL ("A customs portal, the ZAJEL app and a new website for a Dubai courier since 2008, plus its AI film, SEO and IT support", reported by our team). 24a-4 adds the Calicut web link; 24a-9 adds a client meta (Clarix, Bosq, ZAJEL); 24b-2 takes app development and the held-out markets off its grids.
- **`/services`** (Discovered on 4 Oct): H2 "Build: Websites, e-commerce, UI/UX, CRMs, portals, AI automation, apps & IT support"; ItemList of 16 (app development included; 15 after 24b-2).
- **`/work`** (indexed): title "Portfolio: Websites, CRMs, Branding & Campaigns" (60); links 15 services and 19 work pages. **`/case-studies`** (indexed): H1 kicker "Work that ranked and sold: CRMs, websites and SEO in Kerala and the UAE".
- **Footer** (175 pages): Build column = Web Design & Development, E-commerce Development, UI/UX Design, CRM Development, "Portals & Custom Software", AI Automation, IT Support & Managed Services (app development filtered out); Markets = Calicut (home), Kerala, Kochi, Dubai, GCC, Riyadh, Qatar, Web design in Calicut (three of them noindex until 24b-2). Push 22 adds "Consultations".
- **Header:** Services and Markets menus are drawn in the browser (no server-HTML links); its MARKETS list includes Kochi, Riyadh and Qatar and not the Calicut web page (24b-2 filters it).
- **`llms.txt`:** lists the seven Build services with their one-liners, "App Development: ... Its page is not yet open to search", the Calicut web page, the IT case studies and the IT /work pages; its top line calls Marketlube "a growth partner building brands, websites, CRMs and performance campaigns".
- **`/people/althameem-ali`** (Discovered on 4 Oct): today "SEO Expert in Kerala: Althameem Ali, Calicut"; its body links no service page (only the Clarix, Xale and ReelsBuddy studies and his 64 posts); `/services/seo` links to it. Push 22 retitles it "AI Consultant & SEO Expert in Kerala: Althameem Ali, Calicut" (H22-1) with topics that link CRM development, "Custom software and ERP", AI automation, e-commerce development, web development and IT support, and proof lines from ReelsBuddy's ERP (dashboard counts of 28 Sep 2026), Xale AI ("as xale.in describes it") and ZAJEL (reported by our team). "ai consultant in kerala": no data on 7 Oct.
- **`/business-consultation`** (push 22, new): paid one-hour consultations, free for clients; Althameem takes CRM, ERP, AI and tech topics. "business consultant in kerala" 100 to 1K / 100 to 1K.
- **Google Business Profile** (Cowork 7 Oct): categories Marketing agency (primary), Branding agency, Web Designer, Video production service; services include Web Design & Development, E-commerce Development, UI/UX Design, CRM Development, Portals & Custom Software, IT Support & Managed Services, AI Automation. Open: D3 (add "Software company"), D5a (rename to "CRM & ERP Development"; ERP is named nowhere on the profile).

---

## 8. Blog posts on IT topics

Target query = the post's `keyword`. "Early" = an IT money page linked within the first 150 words (word position in brackets). Index = the 4 Oct Pages report (posts dated 7 or 8 Oct postdate it; W8 and W9 were still unknown to Google on 8 Oct). Every post is by Althameem Ali except W6 (Fidal P).

### 8.1 Live (34)

| ID | Slug | Target query | Date | First money link | IT page early | Case studies linked | Index (4 Oct) |
|---|---|---|---|---|---|---|---|
| A2 | website-development-cost-kerala | website development cost in Kerala | 29 Sep | web (110) | web (110) | none | Discovered |
| A19 | shopify-vs-woocommerce-india | shopify vs woocommerce india | 29 Sep | e-commerce (137) | e-commerce (137) | none | Indexed: 2 impressions, 3.0 |
| A22 | resort-direct-bookings-kerala | hotel direct booking | 29 Sep | web (22) | web (22) | none | Indexed: 8 impressions, 20.8 |
| A4 | whatsapp-crm-guide | whatsapp crm | 29 Sep | CRM (136) | CRM (136) | none | Discovered |
| A5 | real-estate-crm-kerala | real estate crm kerala | 29 Sep | CRM (125) | CRM (125) | none | Indexed: 5 impressions, 6.4 |
| A6 | zoho-crm-vs-custom-crm | zoho crm vs custom crm | 29 Sep | CRM (62) | CRM (62) | none | Indexed: 5 impressions, 33.8 |
| A7 | click-to-whatsapp-ads-guide (adjacent) | click to whatsapp ads | 29 Sep | performance (100) | no (CRM at 2,254) | none | Discovered |
| A11 | generative-engine-optimization-guide (adjacent) | generative engine optimization | 29 Sep | SEO (141) | no (web at 999) | none | Indexed: 5 impressions, 26.2 |
| C25 | arabic-english-website-design | arabic website design | 7 Oct | web (85) | web (85) | zajel | after 4 Oct |
| C10 | pwa-vs-native-app | pwa vs native app | 7 Oct | software (86) | software (86) | reelsbuddy, xale | after |
| C14 | landing-page-checklist | landing page optimization checklist | 7 Oct | performance (90) | **no** (web at 966) | diyes | after |
| C20 | how-to-start-a-food-brand | how to start a food brand in india | 7 Oct | FMCG industry (99) | **no** (e-commerce at 1,479) | none | after |
| B13 | scalable-crm-lessons-xale | how to build a scalable crm | 7 Oct | CRM (87) | CRM (87) | skymark, xale | after |
| C1 | ai-in-crm | ai in crm | 7 Oct | CRM (84) | CRM (84) | xale | after |
| C2 | ai-lead-scoring | ai lead scoring | 7 Oct | CRM (80) | CRM (80) | none | after |
| C3 | whatsapp-ai-chatbot-business | whatsapp ai chatbot for business | 7 Oct | CRM (90) | CRM (90); AI automation at 1,060 | none | after |
| C5 | dpdp-compliance-checklist | dpdp compliance checklist | 7 Oct | CRM (88) | CRM (88) | none | after |
| C6 | ai-agents-for-business | ai agents for business | 7 Oct | AI automation (103) | AI automation (103) | reelsbuddy, xale | after |
| N3 | ai-automation-cost-india | ai automation cost in india | 7 Oct | AI automation (84) | AI automation (84) | diyes, xale | after |
| C7 | ai-in-erp | ai in erp | 7 Oct | software (95) | software (95) | reelsbuddy | after |
| C8 | llm-integration-guide | llm integration | 7 Oct | software (96) | software (96) | xale | after |
| C9 | low-code-vs-custom-software | low code vs custom development | 7 Oct | software (97) | software (97) | reelsbuddy | after |
| B11 | custom-software-development-cost-india | custom software development cost in India | 7 Oct | software (81) | software (81) | reelsbuddy, xale | after |
| B14 | custom-erp-vs-odoo-zoho | custom erp vs odoo | 7 Oct | software (92) | software (92) | reelsbuddy | after |
| C23 | uae-e-invoicing | uae e invoicing timeline | 7 Oct | software (97) | software (97) | zajel | after |
| C11 | how-to-choose-software-development-company | how to choose a software development company | 7 Oct | software (83) | software (83) | reelsbuddy, xale, zajel | after |
| C24 | outsource-software-development-india-uae | outsource software development to india | 7 Oct | software (105) | software (105) | zajel | after |
| V1 | saas-explainer-video-examples | saas explainer video examples | 7 Oct | SaaS (106) | SaaS (106) | xale | after |
| C16 | llms-txt-guide (adjacent) | llms.txt | 7 Oct | SEO (93) | no | xale | after |
| C15 | track-ai-traffic-ga4 (adjacent) | track ai traffic in ga4 | 7 Oct | SEO (92) | no | none | after |
| C4 | offline-conversion-tracking (adjacent) | offline conversion tracking | 7 Oct | performance (92) | no (CRM at 362) | none | after |
| W8 | website-redesign-seo-checklist | website redesign seo checklist | 8 Oct | web (91) | web (91) | none | not checked |
| W9 | website-maintenance-cost-india | website maintenance cost in india | 8 Oct | web (94) | web (94); IT support at 1,902 | none | unknown (8 Oct) |
| W6 | ecommerce-packaging-design (adjacent) | ecommerce packaging design | 8 Oct | packaging (78) | e-commerce (87) | none | after |

Other posts link IT pages lower down: the education posts (E1 to E6, A18, C17) link CRM or web; A9, A15 and A21 link CRM; A10 and A17 link web; C26, C27 and A16 link the SaaS page. Posts also reach service pages through the template's services box (their `services` front matter), which the live in-link counts in section 3 include and the "early" counts don't. C11's title holds "Software Development Company in Kerala", a phrase the software pillar's title doesn't (watch rule W2).

### 8.2 Push 22 (public 11 to 17 Oct)

| ID | Slug | Target query | Day | IT page early | Case studies linked |
|---|---|---|---|---|---|
| CP3 | how-to-scale-a-service-business | how to scale a service business | 11 Oct | software (107) | reelsbuddy |
| CP2 | how-to-sell-fmcg-products-online | how to sell fmcg products online | 13 Oct | no (FMCG industry at 98; e-commerce at 662) | none |
| CP1 | how-to-use-ai-in-business-operations | how to use ai in business operations | 15 Oct | AI automation (123) | none |
| CP8 | crm-implementation | crm implementation | 16 Oct | CRM (96) | diyes, reelsbuddy, skymark |
| CP4 | how-to-scale-a-small-business | how to scale a small business | 17 Oct | CRM (74) | clarix, reelsbuddy, tasheel, vona, xale |

Push 22 also adds closing links to Althameem's page in C6, N3, C8, C7, B14 and B11 (with changelog lines), and CP8 carries Skymark's CRM history in the EQ-2 wording. Push 24a-12 and 24b-10 add early links for UI/UX (C10, C25), the Calicut page (A2, W9, C14), IT support (W9), V1 (C27, A16, C26) and case-study links in C2 and CP1 (Xale), plus N8's proof sentences.

### 8.3 Coverage by money page (live posts)

| Page | Posts linking in the first 150 words | Anywhere |
|---|---|---|
| Web development | 5 (A22, C25, W8, W9, A2) | 8 |
| Calicut web page | **0** | 0 |
| E-commerce | 2 (W6, A19) | 4 |
| UI/UX | **0** | 4 |
| CRM | 8 | 19 |
| Custom software | 9 | 12 |
| AI automation | 2 | 10 |
| App development | 0 (gated; the validator never counts it) | 0 |
| IT support | **0** | 1 |
| SaaS videos | 1 | 5 |

---

## 9. Search evidence for the IT queries, in one table

Google = Cowork signed in, Kozhikode, top 50 (personalised). Bing = DuckDuckGo India, top 20, 8 Oct. Demand = Keyword Planner 7 Oct, India / Kerala.

| Query | Owner page | Google (us) | Bing (us · SpiderWorks · who leads) | Demand |
|---|---|---|---|---|
| web design company in kerala | web pillar | not in top 50 (8 Oct) | not in 20 · #17 (a list) · TechBehemoths, Sortlist | 1K to 10K / 1K to 10K |
| website development company in kerala | web pillar | not in top 50 (7 Oct; top 3 noviindus, techsoftweb, saihasoft) | not in 20 · absent · TechBehemoths, GoodFirms, Sortlist | 100 to 1K / 100 to 1K |
| web design company in calicut | Calicut page | not in top 50 (8 Oct; 7 Oct top 3 Justdial, idodesigns, codeneos) | not in 20 · #4 city page · mentegoz, otwodesigns | 100 to 1K / 100 to 1K |
| website development company in calicut | Calicut page | not in top 50 (7 Oct; top 3 konzepta, codeneos, Justdial) | not in 20 · #9 · jiobix, netstager | not measured |
| web design company in kozhikode / in kochi | Calicut page / none | not checked | not in 20 · absent / #4 and #7 · GoodFirms / DesignRush | not measured |
| ecommerce website development company in kerala | e-commerce | not checked | not in 20 · **#1** · Sortlist, TechBehemoths | 10 to 100 / 10 to 100 |
| crm development company in kerala | CRM | not in top 50 (7 Oct) | not in 20 · #1 (own list) and #3 · cloudhouse | no data |
| custom crm development | CRM | not checked | not in 20 · absent · worldmetrics, teaminindia | 100 to 1K / 10 to 100 |
| ai crm | CRM (secondary) | not checked | not in 20 · absent · HubSpot, Salesforce (vendors) | 100 to 1K / 10 to 100 |
| custom software development company in kerala | software | not in top 50 (7 Oct) | not in 20 · #12 · TechBehemoths ×2, TopDevelopers | no data |
| erp software company in kerala | software | not in top 50 for "erp software development company kerala" (7 Oct) | not in 20 · absent · ecerp, catalisterp | 10 to 100 / 10 to 100 |
| ai erp | software (FAQ) | not checked | not in 20 · absent · top10erp, IBM (editorial and vendors) | 100 to 1K / 10 to 100 |
| ai automation company in kerala | AI automation | not in top 50 (7 Oct) | not in 20 · absent · F6S, TechBehemoths | no data |
| ai automation agency | AI automation (watch) | not checked | not in 20 · absent · codeless, aeologic | 1K to 10K / 10 to 100 |
| ai workflow automation agency | AI automation | not checked | not in 20 · absent | 10 to 100 / 10 to 100 |
| mobile app development company in kerala | app (noindex) | not checked | not in 20 · #9 · zartek, TechBehemoths | 100 to 1K / 100 to 1K |
| saas explainer video company | SaaS | not in top 50 (7 Oct) | not in 20 · absent · saasexplain, explainervideocompany | 10 to 100 / 10 to 100 |
| crm development company in bangalore, web design company in bangalore, ai automation company in india | none assigned (no Bangalore office; national AI term is a watch) | not checked | not in 20 · absent | not measured |

Pattern (Bing): directories (TechBehemoths, Sortlist, GoodFirms, DesignRush, TopDevelopers, F6S, Clutch) take 3 to 6 of the top 10 for the Kerala-wide IT searches; firms' exact-title city pages win the Calicut ones; vendor and editorial pages win "ai crm" and "ai erp". On Google, TechBehemoths' Calicut custom-software list was #1 for "custom software development company kerala" (7 Oct). No directory profile of ours is live yet (D4, G5; Clutch exists with 0 reviews).

---

## 10. What I could not verify, and assumptions

- **Not verified:** Google positions signed out (none exist yet; CW3 runs before 25 Oct); Search Console after 6 Oct, so whether the 7 and 8 Oct indexing requests worked; any UAE, Qatar or Saudi demand (the 9 Oct run isn't back); push 22 and 23 as built (read from the branch and the spec, not deployed); zajel.com's current technical state (taken from TASKS O1, re-checked by the team at 20:08, not by me); the client scopes labelled "reported" (ZAJEL, Clarix's 360 scope, Furnixr, HSC's first store, Evergreen's Workspace, Skymark's CRM history); every client city (no project has `locationVerified`); the years of most /work projects.
- **Assumptions:** the 9 Oct volumes in section 12 are hypotheses, not data; "from indexed" uses the 4 Oct list of 34, which is already stale (Google may have indexed more since); in-link counts cover the 176 fetched pages, not pages outside the sitemaps (for example `/work?type=` filter views, which Google listed as a referrer for AI automation); Bing positions are DuckDuckGo India's view of Bing's index on one afternoon (the study saw results move between 13:51 and 15:44).
- **Word counts** are `<main>` text counts, close to but not the same as editorial counts.

---

## 11. Files

- This report: `scratchpad/it-plan/inventory.md`
- Live capture: `scratchpad/it-plan/live/` (`urls-all.txt`, `pages/`, `sitemaps/`, `llms.txt`, fetch start and end times)
- Parsed data: `pages.json` (176 pages), `it-pages.txt` and `it-pages.json` (38 IT pages: head, H2s, FAQs, schema, links in and out), `posts-live.json`, `posts-p22.json`, `it-posts.tsv`
- Tools: `scratchpad/it-plan/tools/` (`fetch_live.sh` at 2.2 s, `parse_pages.py`, `it_pages.py`, `posts_it.py`, plus the sweep's `summarise.py`, `placement.py`, `post_targets.py`)

---

## 12. Gaps: IT intents with no owner page

"Owner" = the URL SEO-KEYWORDS assigns. Volumes marked "hypothesis" are assumptions until the 9 Oct Keyword Planner run returns; each row names the result that decides it. Keyword Planner under-reports small local phrases (its README: "packaging design company in kerala" had no data, yet the page ranks #6 and brings enquiries), so for "no data" local phrases the judge is Search Console, for example ≥20 impressions in 28 days on the closest page (the bar L1 uses).

| # | Intent (founder's words in quotes) | Today | What blocks an owner | Hypothesis and deciding threshold |
|---|---|---|---|---|
| G1 | "custom website development (project) company in kerala"; custom website / web application development | Web pillar owns website development and web design in Kerala, but "custom website" appears on no page, and "web application development company kerala" is assigned to the software pillar, where "web application" never appears | Nothing structural: phrase placement only | Hypothesis: "custom website development company in kerala" returns no data or 10 to 100 in Kerala, below "web design company in kerala" (1K to 10K). If it reaches 100 to 1K, it earns the web pillar's question H2 or kicker; otherwise one body use. If "web application development company in kerala" reaches 100 to 1K, the software pillar needs the phrase in an H2 |
| G2 | Website, software, CRM, ERP and e-commerce development "in UAE" (Dubai, Abu Dhabi, Sharjah) | No owner. The Dubai page owns only the India-bridge marketing intent and lists no IT service; pillars carry one Gulf FAQ each (web: zajel.com; CRM: "built for teams in India" so far; software meta: "India and UAE businesses") | KEYWORDS §0.4: Dubai service intents belong to marketlube.ae (unregistered, D42); .ae v0 needs ≥3 permissioned GCC projects with verified years and a UAE example per service page; no written client approval is on file; only ZAJEL is UAE IT proof (founder-approved, ask 12 open); no Dubai address (PRACTICES §6.4) | Hypothesis: UAE web and software phrases are 1K to 10K (Dubai is a bigger web market than Kerala). If ≥3 UAE web or software phrases return ≥100 to 1K, the founder has a real choice: register .ae and run the permissions sprint (ZAJEL first, ask 12), or reopen rule 4 for one UAE IT section on .in. Below that, keep one-sentence mentions |
| G3 | IT services "in Qatar" (Doha) | Qatar page noindex; lists web development; no Qatar IT client | Gate: 3 verified Qatar projects (1 social project, unverified) | Hypothesis: Qatar IT phrases return 10 to 100 or no data. Below 100 to 1K for ≥3 phrases, no Qatar IT copy at all; above it, still blocked until a Qatar IT client exists |
| G4 | IT services in "GCC", Saudi Arabia, Oman, Bahrain, Kuwait | GCC page (indexable) lists e-commerce only; Riyadh noindex with no Saudi proof | Market pages own marketing intents; Gulf proof for IT is ZAJEL alone; .ae rule as G2 | Hypothesis: "website development company in riyadh / saudi arabia" 100 to 1K in Saudi Arabia; GCC-wide phrasings ("in gcc", "middle east") no data. If Saudi web or ERP phrases reach 100 to 1K, they wait for Saudi IT proof; the GCC page could list web and custom software with ZAJEL as proof without targeting the queries |
| G5 | "custom erp solution", custom ERP development, ERP development company in Kerala | Software pillar: "ERP" in its title, "ERP systems" deliverable, one AI-in-ERP FAQ; "ERP development" and "ERP software" never appear in the body; proof = ReelsBuddy's ERP (a Marketlube company) only | PRACTICES §2.3: ≥3 proof points for a separate page; one ERP build on file, our own | Hypothesis: Kerala 10 to 100 (as "erp software company in kerala" on 7 Oct), India 100 to 1K for "custom erp development". A dedicated ERP page only if a Kerala hiring phrase reaches 100 to 1K and two more ERP builds can be shown; otherwise an ERP H2 on the software pillar |
| G6 | "ai powered crm/erp solutions", AI CRM development, AI ERP | CRM pillar's "AI features" deliverable and AI FAQ; software pillar's "AI integrations" and FAQ; C1 and C7 own the informational side; xale.in owns education "ai crm". "AI-powered" and "AI CRM" never appear on the CRM page; the founder's phrase is tracked "no demand, tracked to show" (K55) | Proof is Xale AI only (built by the team behind Marketlube); no client AI build (G4d); "ai crm" and "ai erp" results on Bing are vendors and editorial pages (product intent, on the skip list's side) | Hypothesis: hiring phrasings ("ai crm development company", "ai powered crm software development") return no data or 10 to 100. At ≥100 to 1K in India or Kerala: an H2 on the CRM page and one on the software page, never a separate page while Xale is the only proof |
| G7 | Mobile app development company in Kerala, Calicut, Kochi, Dubai | App page exists but is noindex | Gate (D22): 2 shipped apps with store links. Candidates: ZAJEL's app (designed by us, build supported) and Xale's Android counsellor app (built by the team behind Marketlube) | Demand is already measured: 100 to 1K in Kerala. The founder's D22 answer, not demand, decides |
| G8 | Software development company in Kerala, Calicut, Kochi | Software pillar holds "software development company" only inside "custom software development company"; `/software-development-company-calicut` unbuilt (wave 1b, gated on 3 documented builds); C11's title holds the Kerala phrase | SW4 (24b-3) excludes Xale and ReelsBuddy from city gates. That leaves the Branch Accounts CRM (client withheld, location "Kerala", unverified), Skymark's CRM (Manjeri is Malabar, but its study lists CRM development, not custom software, and the build is reported) and ZAJEL (Dubai): the Calicut software gate is far from met | Hypothesis: "software development company in kerala" 100 to 1K in Kerala, the Calicut version 10 to 100. At 100 to 1K, the software pillar's kicker or question H2 should say it (and C11 drops "in Kerala" per W2 if it starts showing) |
| G9 | "IT services", IT solutions, IT company in Kerala or Calicut | IT support owns support, AMC and managed services only | Skip list: "IT companies in kozhikode" and "software companies in kerala" are list intents, and Discover runs often fill with job seekers | Hypothesis: these return 100 to 1K but job-heavy. Only if Discover shows buyer phrasings at 100 to 1K, an "IT services" line on the IT support or software pillar; no new page |
| G10 | SaaS and MVP development, product development for startups | Assigned to the software pillar; "SaaS" and "MVP" never appear there; Xale is the worked example | None structural | Hypothesis: "saas development company india" 100 to 1K, Kerala no data. At 100 to 1K, one H2 on the software pillar with Xale (built by the team behind Marketlube) as the example |
| G11 | E-commerce and Shopify development in UAE, Saudi Arabia | E-commerce pillar has a GCC FAQ; the GCC page lists e-commerce (Furnixr card, an India store) | Rule 4 as G2; no Gulf store on file | Hypothesis: UAE Shopify and e-commerce phrases 100 to 1K. Same choice as G2 |
| G12 | UI/UX and IT support in Dubai | UI/UX owns Kerala only; IT support's title already says "Kerala & UAE" (the only IT page whose title names the UAE; AI video production's does too), with "it support for uae businesses" kept to one sentence by the map | Rule 4 | Hypothesis: "it support company dubai" 100 to 1K in the UAE; if so, IT support's UAE claim rests on one client (ZAJEL, reported) |

Not gaps by rule: product-intent software queries ("erp software", "best crm software", "odoo", "zoho crm"), national head terms as targets, list queries, "cheap", Bangalore pages (no office there).

---

## 13. Weak pages (most urgent first)

1. **`/web-design-company-calicut`:** 1 body in-link, 0 from indexed pages, 0 posts; unknown to Google until 8 Oct; the founder hasn't confirmed its four client places (D17). It is the report's test page for 1 Dec. (24a-4 and 24b-4 fix the links.)
2. **`/services/custom-software-development`:** unknown to Google on 7 Oct; 3 body links from indexed pages; its ERP and Xale proofs don't link back; no cost answer; "ERP development", "web application", "SaaS" and "MVP" absent; no industry page links it; ERP proof is one build, our own; its footer and nav anchor is "Portals & Custom Software" (no "software development" or "ERP"). (24a-11, 24b-1, 24b-9 cover the links and FAQ; the proof gap stays.)
3. **`/services/app-development`:** noindex while "mobile app development company in kerala" is 100 to 1K in Kerala; still linked from home, `/services`, the Xale study and the UI/UX page's related nav. Blocked on D22.
4. **Market pages for the Gulf:** the Dubai and GCC pages show ZAJEL's IT work but list no web, software or CRM service; Qatar and Riyadh are noindex with no IT proof; the footer and header link all three held-out markets.
5. **`/services/it-support`:** indexed but thinly proven (ZAJEL reported; Evergreen's Workspace founder-reported), 6 body in-links, 0 posts early, no tracker row, demand unverified.
6. **`/services/ui-ux-design`:** 0 posts early, no proof in the meta, never sent for indexing; its related nav links the noindex app page.
7. **`/services/ecommerce-development`:** no case study; Furnixr's build is founder-reported with no credit on the store; Proteinuts' platform unverified; HSC shown without the disclosure; never sent for indexing.
8. **`/services/ai-automation`:** no client AI build, no tools named (D19), no FAQPage, no cost or timeline answer; Kerala demand unmeasured (no data).
9. **`/services/crm-development`:** well linked, but its K25 phrase "crm development company" is absent and its proof is Xale, ReelsBuddy, Skymark's history (reported) and one withheld client.
10. **/work IT pages:** 426 to 613 words, no years or locations verified, all Discovered not indexed; the Branch Accounts CRM can't name its client.
11. **IT posts without proof links:** 17 of 34 link no case study (A2, A19, A22, A4, A5, A6, A7, A11, C20, C2, C3, C5, C15, C4, W8, W9, W6).
12. **Wording risks to check:** the Xale card label "Case study · Our own product" against the "never a Marketlube product" rule (D23); the web pillar's meta names zajel.com while zajel.com still points search engines at localhost (D15c, O1); Skymark's "two years on Xale" is live on the Xale and Skymark studies until push 23 (deadline before 16 Oct).

---

## 14. Strongest assets to build on

1. **Clarix case study** (indexed, 27 body in-links): a headless Next.js build with its own CMS and admin panel, public sitemap counts (4,013 URLs, 28 Sep 2026), dated Google proof (#2 for "best bca colleges in kerala", Seen on Google from Kerala, 2 Oct 2026) and Meta's counts. The best single proof that our websites rank and sell.
2. **ZAJEL case study** (indexed, 49 impressions): the only Gulf IT proof and the only client portal and app work: customs portal and app designed with development support, zajel.com designed and built, IT support (scope reported by our team). Its written approval (ask 12) is the key to the .ae gate.
3. **Xale case study** (indexed, 4 clicks): CRM, Android app, automation and AI built by the team behind Marketlube, with verified Google first-page rows and ten playable product films; links six IT service pages (one of them the noindex app page) and SEO.
4. **ReelsBuddy's ERP** (indexed study): the one ERP on file, with dated dashboard counts; a working phone-first web app across sales, production, accounts and hiring.
5. **The web pillar** (43 body in-links, 15 from indexed pages, 5 posts early, 7 FAQs, zajel.com and Clarix in the meta) and the **Calicut web page** (gate met with four local proofs, 1,518 words, FAQPage): structurally ready, waiting on indexing and links.
6. **The software and AI post cluster:** 9 posts link the software page early and 8 link the CRM page early (B11, B14, C7, C8, C9, C11, C23, C24, C10; A4, A5, A6, B13, C1, C2, C3, C5), with five more in push 22.
7. **Client sites carrying our name:** Luxart ("Powered by Marketlube", followed, rendered by JavaScript) and Yesjay (links our Instagram; G20 asks for the site); asks open for Clarix, DiYES, HSC and Furnixr (G20).
8. **Demand already measured where we have proof:** web design company in kerala (1K to 10K), website development company in kerala and web design company in calicut (100 to 1K each). Mobile app development company in kerala (100 to 1K) is measured too, but its page waits on D22.
9. **The Kerala page** (indexed, 60 impressions at 7.1): it already sells "websites and CRMs" to the state and links the web, CRM and AI automation pages.
10. **Push 22's person page:** an "AI consultant" page that links CRM, ERP, AI, web and IT support, with ReelsBuddy's ERP (dashboard counts of 28 Sep 2026) and Xale AI (as xale.in describes it) as its proof lines.
