# SpiderWorks search footprint

**Researcher 3, 8 Oct 2026.** Where spiderworks.in ranks for our target searches, which of its pages rank, and where marketlube.in ranks. Read on 8 Oct 2026 between 13:43 and 14:31 IST. Raw pages, logs and scripts are in `serp-raw/` (file list at the end).

**Read this first.** These are **DuckDuckGo India** positions. DuckDuckGo takes its ordinary web links "largely from Bing" (its help page, https://duckduckgo.com/duckduckgo-help-pages/results/sources, read 8 Oct 13:53 IST). They are **not Google India** positions. Google, Bing, Mojeek, Startpage and Brave close their search pages to automated visitors in robots.txt, so they were not queried (section 1). The only Google India figures here are for marketlube.in, from Cowork's checks in the founder's Chrome on 7 and 8 Oct.

---

## In one minute

1. **SpiderWorks is the site we meet most often across our 80 searches, but it is not on almost all of them.** It is in the top 20 for **28 of 80** (35%), the top 10 for **20** (25%), the top 3 for 9 and first for 4. No other site is in as many top 20s (Sortlist 24, GoodFirms 20, TechBehemoths 20, Clutch 13). In the top 10 only Sortlist appears more often (23 searches against 20).
2. **Its reach is "[service] in [a Kerala place]".** It is in the top 20 for 16 of 27 Kerala searches, 7 of 12 Calicut or Kozhikode searches and 3 of 7 Kochi searches, but only 1 of 8 Bangalore searches, 1 of 4 India searches and **0 of the 22 searches that name no place**. It has nothing in the top 20 for packaging and labels (10 searches), education buyers (8), SaaS explainers (3), or AI automation, CRM and ERP apart from "crm development company in kerala" (1 of 10).
3. **Every SpiderWorks page that ranks names a place in its title, worded like the search**: "SEO Company in Kerala - SEO Services in Kochi, Kerala", "Video Production Company in Calicut , Kerala", "AI Video Production Agency in Bangalore". That is 21 different URLs and 33 appearances.
4. **City x service pages give about a quarter of its rankings.** Counting by URL folder (`/kozhikode/...`, `/bangalore/...`): 8 of its 33 top-20 appearances (24%), the best SpiderWorks result for 7 of the 28 searches it ranks for (25%), and 8 of its 22 top-10 appearances (36%). The rest come from root service pages titled "in Kochi, Kerala" or "in Kerala" (13, 39%), the homepage (6, 18%), three "Top 10" blog lists (4, 12%) and the contact page (2, 6%).
5. **A city page for a city with no office: one search in our set.** "ai video production company in bangalore": **#2 with `/bangalore/ai-video-production`**, the page the founder sent. The same page is #1 for "ai video production bangalore" and "ai video agency in bangalore" (extra checks). The contact page lists offices in Kochi, Kozhikode, Pune, Dubai and Birmingham, not Bangalore. The other five Bangalore pages that match our searches (digital marketing, SEO, CRM, web development, video production) are not in the top 20.
6. **The blog posts that rank are self-ranked lists.** "Top 10 CRM Development Companies in Kochi, Kerala" puts "1. SpiderWorks Technologies" first and is **#1 for "crm development company in kerala"**. Its web design and social media lists do the same and rank #6, #17 and #11.
7. **marketlube.in appears once**: #4 for "digital marketing agency in calicut" at 13:51, then out of the top 20 at the 14:25 re-check. Bing has indexed 2 of our URLs (Cowork, 8 Oct), so on this engine our absence is mostly missing indexing, not a verdict on the pages. On Google India we already hold **#1 "education marketing agency kerala"**, **#6 "packaging design company in kerala"** and #19 "packaging design company calicut" (Cowork, 7 and 8 Oct): exactly the lanes where SpiderWorks has no top-20 result here.

---

## 1. How it was checked

### Which engines

| Engine | Its robots.txt (read 8 Oct, 13:43 IST) | Used |
|---|---|---|
| DuckDuckGo HTML (`html.duckduckgo.com/html/`) | `User-agent: *` then `Allow: /` | **Yes.** 175 requests (a test at 13:49 IST, `_support/ddg-test.html`, then 174 logged), all HTTP 200, no blocks or challenges |
| Google (`google.com/search`) | `Disallow: /search` for all agents | No |
| Bing (`bing.com/search`) | `Disallow: /search` | No |
| Mojeek | `Disallow: /search` | No |
| Startpage | `Disallow: /sp/` and `Disallow: /do/` | No |
| Brave Search | `Disallow: /search` | No |
| Claude Code's WebSearch tool | (a tool, not a site) | One test only. It calls itself "US-only", and for "ai video production company in bangalore" it returned job posts and blogs and no SpiderWorks page, so it was not used for positions (`_support/websearch-test.txt`) |

Copies of each robots.txt are in `serp-raw/_support/robots/`.

### Settings

- **80 searches** (`serp-raw/queries.csv`): all 44 LIST B phrases from the 7 Oct Keyword Planner file; 8 education buyer phrases (the LIST A and Discover phrases with 100 to 1K India searches a month, plus "education marketing agency in kerala", "student lead generation" and "study abroad lead generation"); and 28 place variants for AI video, explainers, packaging, web design, digital marketing, SEO, social media, branding, CRM, video production and consultants across Kerala, Kochi, Calicut, Kozhikode, Bangalore and India.
- **Region** India-English (`kl=in-en`). Pages 1 and 2 (10 results, then 11 to 15), first 20 organic results kept. Ads skipped (none were served). A URL listed twice counts once. One search ("digital marketing consultant in kerala") returned only 19 results.
- **Pace** one request every 5 to 8 seconds; user agent `Mozilla/5.0 (compatible; MarketlubeResearch/1.0; +https://marketlube.in/)`. Main run 13:51:11 to 14:08:29 IST (160 requests); re-checks 14:23:02 to 14:25:19 (10); four extra wordings 14:30:11 to 14:30:37 (4). Every request is in `serp-raw/ddg-fetch-log.tsv`.
- **Page types** come from the URL: *city page* `/{city}/{service}`; *service page* a single path at the root; *blog list* `/blog/...`; *homepage*; *contact page* `/company/contact-us`.
- All 21 SpiderWorks URLs that rank answered HTTP 200 on 8 Oct, 14:12 to 14:13 IST (`_support/sw-ranking-urls-status.tsv`).

### Stability

Eight searches were fetched again about 30 minutes later (page 1; the Calicut search pages 1 and 2). SpiderWorks kept its URLs and roughly its places; the Calicut result page reshuffled.

| Search | Main run | Re-check |
|---|---|---|
| digital marketing agency in kerala | SpiderWorks #2 (homepage) | #2 |
| seo company in kerala | #3 `/seo-services` | #2 |
| crm development company in kerala | #1 blog list, #3 `/crm-development` | #1, #8 |
| ai video production company in kochi | #1 `/ai-video-production-service` | #1 (plus `/video-production` #9) |
| ai video production company in bangalore | #2 `/bangalore/ai-video-production` | #2 |
| digital marketing agency in calicut | SpiderWorks #19 (contact page); **marketlube.in #4** | SpiderWorks #17; marketlube.in not in the top 20 |
| digital marketing agency in bangalore | not in the top 20 | not in the top 10 |
| packaging design company in kerala | not in the top 20 | not in the top 10 |

---

## 2. Results for all 80 searches

Positions: DuckDuckGo India, main run, 8 Oct 2026. **Keyword Planner** is the 7 Oct range of searches a month (1 Sep 2025 to 31 Aug 2026; "no data" means too few to measure; "not measured" means the phrase was not in our Keyword Planner lists). The **last column** is Cowork's Google India check in the founder's signed-in Chrome in Kozhikode (personalised), copied from `docs/research/cowork-report-2026-10-07.md` and `cowork-report-2026-10-08.md`. On 7 Oct Cowork also found marketlube.in outside the top 50 for every digital marketing, SEO, web, software, CRM, ERP, AI automation, AI video and explainer search it reached (19 of 28 before a CAPTCHA) without naming each one, so those rows are left blank.

| # | Query | Keyword Planner, India / Kerala | SpiderWorks position | SpiderWorks URL | Page type | marketlube.in position | marketlube.in on Google India (Cowork) |
|---|---|---|---|---|---|---|---|
| 1 | digital marketing agency in kerala | 1K to 10K / 1K to 10K | #2 | `/` | homepage | not in top 20 |  |
| 2 | best digital marketing agency in kerala | 1K to 10K / 1K to 10K | #12 | `/` | homepage | not in top 20 |  |
| 3 | digital marketing agency in calicut | 1K to 10K / 100 to 1K | #19 | `/company/contact-us` | contact page | #4 `/` at 13:51; not in the top 20 at 14:25 (re-check) | not in top 50 (8 Oct) |
| 4 | digital marketing agency in kochi | 1K to 10K / 1K to 10K | #8 | `/` | homepage | not in top 20 |  |
| 5 | digital marketing company in kerala | 1K to 10K / 1K to 10K | #4 | `/` | homepage | not in top 20 |  |
| 6 | seo company in kerala | 1K to 10K / 1K to 10K | #3 | `/seo-services` | service page | not in top 20 |  |
| 7 | seo expert in kerala | 1K to 10K / 1K to 10K | #18 | `/seo-services` | service page | not in top 20 | not in top 50 (8 Oct) |
| 8 | social media marketing agency in kerala | 100 to 1K / 100 to 1K | #11 | `/blog/social-media-marketing-agencies` | blog list | not in top 20 |  |
| 9 | performance marketing agency in kerala | 100 to 1K / 100 to 1K | not in top 20 |  |  | not in top 20 |  |
| 10 | meta ads agency in kerala | no data | not in top 20 |  |  | not in top 20 |  |
| 11 | branding agency in kerala | 100 to 1K / 100 to 1K | #8, #20 | `/branding`<br>`/` | service page<br>homepage | not in top 20 |  |
| 12 | web design company in kerala | 1K to 10K / 1K to 10K | #17 | `/blog/web-design-agencies-in-kochi-kerala` | blog list | not in top 20 | not in top 50 (8 Oct) |
| 13 | website development company in kerala | 100 to 1K / 100 to 1K | not in top 20 |  |  | not in top 20 |  |
| 14 | web design company in calicut | 100 to 1K / 100 to 1K | #4 | `/kozhikode/web-design-service` | city page | not in top 20 | not in top 50 (8 Oct) |
| 15 | ecommerce website development company in kerala | 10 to 100 / 10 to 100 | #1 | `/ecommerce-development` | service page | not in top 20 |  |
| 16 | packaging design company in kerala | no data | not in top 20 |  |  | not in top 20 | #6 /services/packaging-design (7 and 8 Oct) |
| 17 | packaging design kerala | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 | GSC average position 27 (2 to 7 Oct) |
| 18 | product packaging design | 1K to 10K / 100 to 1K | not in top 20 |  |  | not in top 20 |  |
| 19 | label design | 1K to 10K / 100 to 1K | not in top 20 |  |  | not in top 20 |  |
| 20 | product label design | 1K to 10K / 100 to 1K | not in top 20 |  |  | not in top 20 | not in top 50 (8 Oct) |
| 21 | packaging design cost in india | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 22 | fssai packaging regulations | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 23 | video production company in kerala | 10 to 100 / 10 to 100 | #9, #14 | `/video-production`<br>`/ai-video-production-service` | service page<br>service page | not in top 20 |  |
| 24 | video production company in calicut | 10 to 100 / 10 to 100 | #2 | `/kozhikode/video-production` | city page | not in top 20 | GSC average position 19.5 (2 to 7 Oct) |
| 25 | ai video production company | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 26 | ai video agency | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 27 | saas explainer video | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 28 | saas explainer video company | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 29 | product explainer video | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 30 | motion graphics video company | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 31 | ai automation agency | 1K to 10K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 32 | ai automation company in kerala | no data | not in top 20 |  |  | not in top 20 |  |
| 33 | ai workflow automation agency | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 34 | crm development company in kerala | no data | #1, #3 | `/blog/top-crm-development-companies`<br>`/crm-development` | blog list<br>service page | not in top 20 |  |
| 35 | custom crm development | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 36 | ai crm | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 37 | erp software company in kerala | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 38 | ai erp | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 39 | custom software development company in kerala | no data | #12 | `/software-development` | service page | not in top 20 |  |
| 40 | mobile app development company in kerala | 100 to 1K / 100 to 1K | #9 | `/mobile-app-development` | service page | not in top 20 |  |
| 41 | marketing consultant in kerala | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 42 | digital marketing consultant in kerala | 100 to 1K / 100 to 1K | #14 | `/` | homepage | not in top 20 | not in top 50 (8 Oct) |
| 43 | business consultant in kerala | 100 to 1K / 100 to 1K | not in top 20 |  |  | not in top 20 |  |
| 44 | ai consultant in kerala | no data | not in top 20 |  |  | not in top 20 |  |
| 45 | education marketing agency | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 46 | digital marketing for educational institutions | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 47 | digital marketing for schools | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 48 | marketing for colleges | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 49 | digital marketing for universities | 100 to 1K / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 50 | education marketing agency in kerala | no data | not in top 20 |  |  | not in top 20 | #1 /industries/education (8 Oct; typed without "in") |
| 51 | student lead generation | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 52 | study abroad lead generation | 10 to 100 / 10 to 100 | not in top 20 |  |  | not in top 20 |  |
| 53 | ai video production company in kerala | not measured | #2 | `/ai-video-production-service` | service page | not in top 20 | not in top 39, CAPTCHA (8 Oct; typed without "in") |
| 54 | ai video production company in kochi | not measured | #1 | `/ai-video-production-service` | service page | not in top 20 |  |
| 55 | ai video production company in calicut | not measured | #1, #4 | `/kozhikode/ai-video-production`<br>`/kozhikode/video-production` | city page<br>city page | not in top 20 |  |
| 56 | ai video production company in bangalore | not measured | #2 | `/bangalore/ai-video-production` | city page | not in top 20 |  |
| 57 | ai video production company in india | not measured | #19 | `/ai-video-production-service` | service page | not in top 20 |  |
| 58 | explainer video company in kerala | not measured | #4 | `/corporate-video-production` | service page | not in top 20 |  |
| 59 | explainer video company in bangalore | not measured | not in top 20 |  |  | not in top 20 |  |
| 60 | saas explainer video company in india | not measured | not in top 20 |  |  | not in top 20 |  |
| 61 | packaging design company in kochi | not measured | not in top 20 |  |  | not in top 20 |  |
| 62 | packaging design company in calicut | not measured | not in top 20 |  |  | not in top 20 | #19 (7 and 8 Oct; typed without "in") |
| 63 | packaging design company in bangalore | not measured | not in top 20 |  |  | not in top 20 |  |
| 64 | web design company in kochi | not measured | #6 | `/blog/web-design-agencies-in-kochi-kerala` | blog list | not in top 20 |  |
| 65 | web design company in bangalore | not measured | not in top 20 |  |  | not in top 20 |  |
| 66 | web design company in kozhikode | not measured | not in top 20 |  |  | not in top 20 |  |
| 67 | website development company in calicut | not measured | #6 | `/kozhikode/web-development-services` | city page | not in top 20 |  |
| 68 | digital marketing consultant in kochi | not measured | not in top 20 |  |  | not in top 20 |  |
| 69 | digital marketing consultant in calicut | not measured | not in top 20 |  |  | not in top 20 |  |
| 70 | digital marketing agency in bangalore | not measured | not in top 20 |  |  | not in top 20 |  |
| 71 | digital marketing agency in kozhikode | not measured | #9, #18 | `/kozhikode/digital-marketing`<br>`/company/contact-us` | city page<br>contact page | not in top 20 |  |
| 72 | seo company in kochi | not measured | not in top 20 |  |  | not in top 20 |  |
| 73 | seo company in calicut | not measured | not in top 20 |  |  | not in top 20 |  |
| 74 | seo company in bangalore | not measured | not in top 20 |  |  | not in top 20 |  |
| 75 | social media marketing agency in calicut | not measured | #8 | `/kozhikode/social-media-marketing` | city page | not in top 20 |  |
| 76 | branding agency in calicut | not measured | not in top 20 |  |  | not in top 20 |  |
| 77 | crm development company in bangalore | not measured | not in top 20 |  |  | not in top 20 |  |
| 78 | video production company in kochi | not measured | not in top 20 |  |  | not in top 20 |  |
| 79 | video production company in bangalore | not measured | not in top 20 |  |  | not in top 20 |  |
| 80 | ai automation company in india | not measured | not in top 20 |  |  | not in top 20 |  |

Just outside the top 20 (positions 21 to 25): the SpiderWorks homepage at #24 for "performance marketing agency in kerala", `/web-development-company` at #22 for "web design company in kerala", the blog list `/blog/ecommerce-website-development-companies-kerala` at #22 for "ecommerce website development company in kerala", and `/ai-video-production-service` at #22 for "video production company in kochi".

Extra wordings (page 1 only, 14:30 IST, not counted in any share): `/bangalore/ai-video-production` is **#1** for "ai video production bangalore", **#1** for "ai video agency in bangalore" and #7 for "ai ad film production company in bangalore"; `/kozhikode/ai-video-production` is **#1** for "ai video production company in kozhikode" (with `/kozhikode/video-production` #4). marketlube.in is in none of them (`serp-raw/ddg-extra/`).

---

## 3. Where SpiderWorks ranks, and where it does not

### By service

| Service family | Searches | SpiderWorks in top 20 | In top 10 | marketlube.in in top 20 |
|---|---|---|---|---|
| Digital marketing agency (Kerala, Kochi, Calicut, Kozhikode, Bangalore) | 7 | **6** | 4 | 1 |
| Web, app, ecommerce, software | 10 | **7** | 5 | 0 |
| AI video | 7 | **5** (all five name a place) | 4 | 0 |
| Video production and explainers (not AI) | 8 | 3 | 3 | 0 |
| Social media, performance, Meta ads, branding | 6 | 3 | 2 | 0 |
| SEO | 5 | 2 | 1 | 0 |
| Consultants | 6 | 1 (homepage, #14) | 0 | 0 |
| AI automation, CRM, ERP | 10 | 1 (CRM Kerala) | 1 | 0 |
| Packaging and labels | 10 | **0** | 0 | 0 |
| SaaS explainers | 3 | **0** | 0 | 0 |
| Education buyers | 8 | **0** | 0 | 0 |
| **All** | **80** | **28** | **20** | **1** |

SpiderWorks lists a `/packaging` page in its services sitemap, yet it is not in the top 20 for any of the 10 packaging and label searches.

### By the place in the search

| Place named in the search | Searches | SpiderWorks in top 20 | In top 10 | Average results in the top 20 with the place in their URL |
|---|---|---|---|---|
| Kerala | 27 | 16 | 10 | 7.2 |
| Calicut or Kozhikode | 12 | 7 | 6 | 7.2 |
| Kochi | 7 | 3 | 3 | 6.6 |
| Bangalore | 8 | 1 | 1 | **12.9** |
| India | 4 | 1 (#19) | 0 | 9.5 |
| No place | 22 | **0** | 0 | not applicable |

Surprises worth knowing: in its home city SpiderWorks is not in the top 20 for "seo company in kochi" or "video production company in kochi", and its Kozhikode web design page is #4 for "web design company in calicut" but absent for "web design company in kozhikode".

---

## 4. Which SpiderWorks pages rank: the city x service share

| Page type | Appearances in the top 20 | Share | Of which in the top 10 | Searches where it is SpiderWorks' best result |
|---|---|---|---|---|
| Service page at the root, titled "in Kochi, Kerala" or "in Kerala" | 13 | 39% | 9 | 11 |
| **City x service page** (`/kozhikode/...`, `/bangalore/...`) | **8** | **24%** | **8** | **7** |
| Homepage ("Digital Marketing Company in Kochi, Kerala") | 6 | 18% | 3 | 5 |
| Blog "Top 10" list | 4 | 12% | 2 | 4 |
| Contact page | 2 | 6% | 0 | 1 |
| **All** | **33** | 100% | **22** | **28** |

Read with the sitemap (https://www.spiderworks.in/sitemap and its six children, read 8 Oct 13:42 to 13:44 IST): 255 distinct URLs, of which 89 service pages, 56 city pages (Kozhikode 21, Pune 21, Bangalore 14), 102 blog posts and 8 other pages. City pages are 22% of the sitemap and 24% of the appearances. Blog posts are 40% of the sitemap but 12% of the appearances, and all of those come from three "Top 10" lists. No Pune page appears, because none of our searches names Pune.

In a wider sense, **all 33 appearances come from pages whose title names a place**: the root service pages and the homepage work as SpiderWorks' Kochi and Kerala pages without a city folder, and the lists and the contact page name Kochi, Kerala or Ernakulam. Titles as DuckDuckGo shows them:

| URL | Title | Search number and position |
|---|---|---|
| `/` | Digital Marketing Company in Kochi, Kerala \| Online Marketing Agency in ... | 1 #2, 2 #12, 4 #8, 5 #4, 11 #20, 42 #14 |
| `/seo-services` | SEO Company in Kerala - SEO Services in Kochi, Kerala | 6 #3, 7 #18 |
| `/branding` | Best Branding Agency in Kochi,Kerala - SpiderWorks | 11 #8 |
| `/ecommerce-development` | Ecommerce Development Company in Kerala - SpiderWorks | 15 #1 |
| `/video-production` | Video Production Company in Kochi,Kerala - SpiderWorks | 23 #9 |
| `/ai-video-production-service` | AI Video Production Agency in Kochi , Kerala - SpiderWorks | 23 #14, 53 #2, 54 #1, 57 #19 |
| `/corporate-video-production` | Corporate Video Production Agency in Kochi, Kerala - Marketing Videos ... | 58 #4 |
| `/crm-development` | CRM Development Agency \| Custom CRM Development in Kochi,Kerala | 34 #3 |
| `/software-development` | Best Software Company in Kochi, Kerala - SpiderWorks Technologies | 39 #12 |
| `/mobile-app-development` | Mobile App Development Company in Kerala - App Developers in Kerala | 40 #9 |
| `/kozhikode/ai-video-production` | AI Video Production Company in Calicut - SpiderWorks | 55 #1 |
| `/kozhikode/video-production` | Video Production Company in Calicut , Kerala - SpiderWorks | 24 #2, 55 #4 |
| `/kozhikode/web-design-service` | Web Design Company in Calicut , Kerala - SpiderWorks | 14 #4 |
| `/kozhikode/web-development-services` | Web Development Company in Calicut - SpiderWorks Technologies | 67 #6 |
| `/kozhikode/social-media-marketing` | Best Social Media Marketing Agency in Calicut - SpiderWorks | 75 #8 |
| `/kozhikode/digital-marketing` | Best Digital Marketing Agency in Calicut - SpiderWorks | 71 #9 |
| `/bangalore/ai-video-production` | AI Video Production Agency in Bangalore - SpiderWorks | 56 #2 |
| `/blog/top-crm-development-companies` | Top 10 CRM Development Companies in Kochi, Kerala - SpiderWorks | 34 #1 |
| `/blog/web-design-agencies-in-kochi-kerala` | Top 10 Web Design Agencies in Kochi, Kerala - spiderworks.in | 12 #17, 64 #6 |
| `/blog/social-media-marketing-agencies` | Top 10 Social Media Marketing Agencies in Kochi, Kerala | 8 #11 |
| `/company/contact-us` | Contact SpiderWorks Digital Marketing Agency - Ernakulam, Kerala | 3 #19, 71 #18 |

---

## 5. City pages, and the one city with no office

**Offices on https://www.spiderworks.in/company/contact-us** (read 8 Oct 2026, 13:49 IST): Kochi (219 Mavelipuram, Kakkanad, Kochi 682030), Kozhikode ("Hi-Lite Business park", no unit number), Pune (A905, Jadhav Wadi), Dubai (Bin Thani Building M07, Al Twar 5) and Birmingham (an address in Worcester, UK). **No Bangalore office.**

| Search | Position | City page | Office in that city on the contact page |
|---|---|---|---|
| ai video production company in bangalore | **#2** | `/bangalore/ai-video-production` | **No** |
| ai video production company in calicut | #1 and #4 | `/kozhikode/ai-video-production`, `/kozhikode/video-production` | Yes |
| video production company in calicut | #2 | `/kozhikode/video-production` | Yes |
| web design company in calicut | #4 | `/kozhikode/web-design-service` | Yes |
| website development company in calicut | #6 | `/kozhikode/web-development-services` | Yes |
| social media marketing agency in calicut | #8 | `/kozhikode/social-media-marketing` | Yes |
| digital marketing agency in kozhikode | #9 | `/kozhikode/digital-marketing` | Yes |

**City pages that exist for a search we checked but are not in its top 20:**
- Bangalore (no office): `/bangalore/digital-marketing` (digital marketing agency in bangalore), `/bangalore/seo-services` (seo company in bangalore), `/bangalore/crm-development` (crm development company in bangalore), `/bangalore/web-development` (web design company in bangalore), `/bangalore/video-production` (video production company in bangalore). **1 of 6 matching Bangalore pages reaches the top 20.**
- Kozhikode: `/kozhikode/digital-marketing` for "digital marketing agency in calicut" (the contact page ranks #19 instead), `/kozhikode/web-design-service` for "web design company in kozhikode", `/kozhikode/seo-agency` for "seo company in calicut", `/kozhikode/branding` for "branding agency in calicut". **6 of 10 matching Kozhikode pages reach the top 20.**

**What the Bangalore pages say** (copies saved by the architecture researcher on 8 Oct, 13:45 to 13:48 IST, in `arch-raw/pages/`):
- https://www.spiderworks.in/bangalore/seo-services says "Let's meet in our Bangalore office or in your location to discuss further." Its FAQ "Does SpiderWorks have an office in Bangalore to discuss our SEO requirements?" answers "The SpiderWorks team is always available for a virtual meeting or physical meeting at your office in Bangalore."
- That page and https://www.spiderworks.in/bangalore/landing-page-development carry a schema PostalAddress of "Bangalore", "Karnataka", "India", with no street.
- https://www.spiderworks.in/bangalore/web-development is titled "Best Web Development Company in Bangalore, Maharashtra - SpiderWorks". Bangalore is in Karnataka.
- https://www.spiderworks.in/bangalore/ai-video-production names Bangalore or Bengaluru 26 times and gives no Bangalore address.

**How new the city pages are** (Wayback Machine CDX, read 8 Oct 14:14 to 14:20 IST, `_support/wayback/`; a first capture only proves the page existed by that date): Pune pages from 15 Jan 2025; Bangalore from 11 Dec 2025 (`/bangalore/crm-development`), most of them first seen 18 Apr, 20 May or 10 Jun 2026, and `/bangalore/ai-video-production` first on 10 Jun 2026; the Kozhikode hub from 16 Feb 2026 and its service pages from 18 Apr 2026. Each of the seven city pages that rank has a single capture. The domain is older: spiderworks.in was registered on 19 May 2010 (RDAP, `authority-raw/rdap-spiderworks.json`); marketlube.in on 27 Feb 2023.

---

## 6. The self-ranked lists

| Post | Published (its own markup) | Ranks here | First entry |
|---|---|---|---|
| https://www.spiderworks.in/blog/top-crm-development-companies "Top 10 CRM Development Companies in Kochi, Kerala" | 18 Oct 2023 | **#1** crm development company in kerala | 1. SpiderWorks Technologies |
| https://www.spiderworks.in/blog/web-design-agencies-in-kochi-kerala "Top 10 Web Design Agencies in Kochi, Kerala" | 6 Jan 2024 | #6 web design company in kochi; #17 web design company in kerala | 1. SpiderWorks Technologies |
| https://www.spiderworks.in/blog/social-media-marketing-agencies "Top 10 Social Media Marketing Agencies in Kochi, Kerala" | 18 Nov 2023 | #11 social media marketing agency in kerala | 1. SpiderWorks Technologies |

Read 8 Oct, 14:22 IST (`_support/listicles/`).

---

## 7. Who else fills these result pages

The sites that appear in the top 20 for the most searches (out of 80), with their top-10 count:

| Site | Top 20 | Top 10 |
|---|---|---|
| spiderworks.in | **28** | 20 |
| sortlist.com (directory) | 24 | **23** |
| goodfirms.co (directory) | 20 | 17 |
| techbehemoths.com (directory) | 20 | 15 |
| youtube.com | 13 | 2 |
| clutch.co (directory) | 13 | 10 |
| justdial.com (directory) | 12 | 9 |
| nikhilsoman.in (a freelance consultant: "SEO Expert in Kerala", "Digital Marketing Consultant in Kerala") | 11 | 5 |
| quadcubes.com | 10 | 6 |
| dostudio.co.in | 10 | 7 |
| linkedin.com | 10 | 4 |
| f6s.com (directory) | 10 | 6 |
| topdevelopers.co (directory) | 9 | 8 |
| konzepta.in | 9 | 7 |

- **Of the 800 top-10 places** across the 80 searches: directories 113 (14%), list articles 97 (12%), social, forum and wiki pages 10 (1%), other sites 580 (73%; mostly agency pages, plus tools such as Canva for "label design"). Counts in `serp-raw/slot-classes.json`.
- **Pages with the place in the URL are the norm** (table in section 3). For "ai video production company in bangalore", 9 of the top 10 carry "bangalore" in the URL: seven studios' Bangalore AI video pages (whitepanthercreations.com #1, the5thkind.in, kiranaistudio.com, trikal.io, darkbirdfilms.com, sbnmedia.in, aerobusinesssolutions.com), SpiderWorks #2 and TechBehemoths' Bangalore list.

---

## 8. Cross-check: another index, a week earlier

The 30 Sep baseline (`docs/research/serp-baseline-2026-10.md`, the session web search tool, a US web index) saw the same SpiderWorks URLs for the same searches:

| Search (30 Sep wording) | 30 Sep, US web index | 8 Oct, DuckDuckGo India (wording with "in") |
|---|---|---|
| digital marketing agency kerala | #6 (URL not recorded) | #2 homepage |
| digital marketing agency kozhikode | #3 `/kozhikode/digital-marketing` | #9 `/kozhikode/digital-marketing` |
| branding agency kerala | #1 `/branding` | #8 `/branding` |
| video production company calicut | #1 `/kozhikode/video-production` | #2 `/kozhikode/video-production` |
| video production company kerala | #3 `/video-production/` | #9 `/video-production` |
| social media marketing agency calicut | #2 `/kozhikode/digital-marketing` | #8 `/kozhikode/social-media-marketing` |
| crm development company kerala | #3 blog "Top 10 CRM development companies", #4 `/crm-development/` | #1 the same blog list, #3 `/crm-development` |

On 30 Sep it was absent from "web design company calicut", "web design company kerala", "branding agency calicut", "education marketing agency kerala" and "best seo expert in kerala". On 8 Oct here it is still absent from "branding agency in calicut" and "education marketing agency in kerala"; its blog list reaches #17 for "web design company in kerala", `/seo-services` is #18 for "seo expert in kerala" (the "best" wording was not checked), and `/kozhikode/web-design-service` is now #4 for "web design company in calicut".

---

## 9. What it means for us

1. **The open lanes are the ones SpiderWorks does not touch here**: packaging and labels, education, SaaS explainers, AI automation, CRM and ERP outside Kerala, and every search without a place. We already rank on Google India in two of them (education #1, packaging #6).
2. **Its method on this engine is many exact-match pages on an old domain**: a page per service with the place in the title, a folder per city, and self-ranked lists, on a domain registered in 2010. A new page with no local proof can rank where few pages use the exact phrase (`/bangalore/ai-video-production`, first archived on 10 Jun 2026, is #1 or #2 for three wordings), and it misses where the city is crowded (5 of 6 Bangalore pages outside the top 20).
3. **Copying the city folders would break our own rules.** SEO-PRACTICES §12 rules out doorway pages, place-name lists without proof and self-ranked "#1" lists, and §2.4 asks a geo page for at least three local projects. The fair version is what we can prove: titles worded like the search for Calicut and Kerala (our homepage title "Digital Marketing Agency in Calicut (Kozhikode)" reached #4 once here), and a Kochi or Bangalore page only once real projects there pass the gate.
4. **Bing is the cheapest gap.** Bing had indexed 2 of our URLs on 8 Oct (Cowork). DuckDuckGo shows Bing's links, so until Bing indexes our service pages we cannot appear here at all. The broken IndexNow URL joining is task 1 on branch fix/cw2-22 (`docs/research/cowork-report-2026-10-08.md`).
5. **Directories hold 14% of the top-10 places.** Sortlist is in the top 20 for 24 of the 80 searches, GoodFirms and TechBehemoths for 20 each, Clutch 13, JustDial 12. On 7 Oct Cowork found our Clutch profile with 0 reviews and no profile on TechBehemoths, GoodFirms, DesignRush or Sortlist.

---

## 10. Limits

- **Not Google India.** SpiderWorks' Google positions were not measured, because Google's robots.txt closes its search pages to automated visitors. To measure them, Cowork could run `serp-raw/queries.csv` on google.co.in, signed out, in batches of about 15 (its 7 Oct run hit a CAPTCHA after 19 searches), recording the SpiderWorks and Marketlube URL in the top 20.
- **One engine, one afternoon.** DuckDuckGo's page 2 carries off-topic results (sobha.com, chumbak.com and a Miami Thumbtack page for "web design company in kozhikode"), so places 11 to 20 are rougher than 1 to 10. The Calicut digital marketing page reshuffled within 30 minutes (section 1).
- **Not seen:** map packs and local listings (DuckDuckGo's HTML page shows none), AI answers, and searches in Malayalam.

---

## Files (all under `serp-raw/`)

| File | What it holds |
|---|---|
| `queries.csv` | the 80 searches, with group (B, EDU, CITY) |
| `ddg/NN-{search}-p1.html`, `-p2.html` | 160 raw result pages; the first line of each records time, endpoint and settings |
| `ddg-recheck/`, `ddg-extra/` | the 10 re-check pages and 4 extra wordings, each with a JSON summary |
| `ddg-fetch-log.tsv` | every request: time (IST), search, page, HTTP status, bytes |
| `ddg-results.csv` | every organic top-20 result: search, position, domain, URL, title |
| `ddg-summary.json` | per search: SpiderWorks and Marketlube positions, URLs and page types, top 10 domains |
| `analysis.json`, `analysis-table.md`, `final-table.md`, `slot-classes.json` | the counts; the table as generated, and with the plain labels used above |
| `fetch_ddg.py`, `parse_ddg.py`, `analyze.py` | the scripts (run `python3 parse_ddg.py && python3 analyze.py` to rebuild) |
| `_support/robots/` | robots.txt of each engine and of spiderworks.in (which allows everything) |
| `_support/contact-us.html` | SpiderWorks contact page (office list) |
| `_support/site/` | SpiderWorks sitemap index and children |
| `_support/wayback/` | Wayback CDX answers for the ranking pages and the three city folders |
| `_support/listicles/` | the three "Top 10" posts that rank |
| `_support/sw-ranking-urls-status.tsv` | HTTP status of the 21 ranking SpiderWorks URLs |
| `_support/ddg-test.html`, `_support/ddg-help-sources.html`, `_support/websearch-test.txt` | the first DuckDuckGo test page; DuckDuckGo's sources page; the WebSearch test |

