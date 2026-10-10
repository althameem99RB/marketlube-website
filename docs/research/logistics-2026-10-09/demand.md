# Logistics vertical: the demand map (research step, T20)

**Written 9 Oct 2026, after the logistics Keyword Planner run (Cowork, 13:18 to 13:37 IST).** Research only: nothing in the repo was edited. This replaces the first run of this step, which died at about 14:00 IST before writing this file; its keyword universe, autocomplete reads, Trends reads and cluster hypotheses are reused (checked, not fetched again) and now sit beside the measured numbers. Companion files: `clusters.csv` (1,099 phrases, one row each, with Planner bands in six locations, bids, flags, cluster, intent, verdict and owner) and `cluster-summary.csv` (51 clusters, with the hypothesis written before the run, the range that would confirm it, the measured result and the decision).

---

## 0. The answer, plainly

1. **Nobody searches the founder's UAE phrases.** Of the 184 phrases measured in six locations, all 114 that name a place (86 Dubai, UAE, Abu Dhabi or Sharjah; 12 India; 12 Kerala; 4 Qatar or Saudi Arabia) show **no data in any location**. Google's autocomplete knows none of the founder's four phrases as typed. "logistics marketing agency in dubai" has no data; so has every "... in uae" form of marketing, website, app, software, branding, SEO, ads and video.
2. **The UAE searches that exist carry no place, and each is tiny.** In the UAE location, 28 of the 184 phrases reach 10 to 100 a month and none goes higher: "digital marketing for logistics companies", "logistics marketing agency", "logistics digital marketing agency", "marketing for logistics companies", "logistics website design", "website for logistics company", "logistics company branding" and so on. 22 of the 108 UAE rows at 10 to 100 (Discover included) had no searches at all in the latest month (August 2026). The only top-of-page bid in the UAE among the 184 is "logistics website" (Rs 62 to 170).
3. **Everything the industry page would own (marketing, websites, design and creative for logistics companies) adds up to about 165 to 845 buyer searches a month in the UAE** (about 540 at the bands' geometric midpoints, after discounting mixed phrases), and about 250 to 1,250 in India (mid about 800). Saudi Arabia, Qatar and Oman, Bahrain and Kuwait together add about 120 to 690.
4. **The largest hire demand in the vertical is software and apps, in India:** "logistics software development company" and "logistics app development company" are 100 to 1K a month in India (the IT run of 8 Oct adds "logistics software development" and "... services" at 100 to 1K). That demand sits behind a proof gate (one logistics client, ZAJEL, against three builds) and belongs to the IT pages until it opens.
5. **What it can bring.** If every measured buyer search in the vertical held position 3, about 290 clicks and 9 enquiries a month (range 1 to 32). The pages we can honestly build now (one industry page and two posts) would bring about 4 enquiries a month at position 3. **Likely first 12 months: about 4 enquiries (range 0.5 to 13.5) and up to one client from search**; a good year about 13. The IT plan's first-year median is 23. One logistics client the size of ZAJEL is still worth having, but search alone will not fill a UAE logistics pipeline.
6. **So the page set is small:** one industry page (`/industries/logistics`, title on "digital marketing for logistics companies"), W7 (already planned: "logistics website design"), one strategy post ("logistics marketing strategy"), and logistics sections on four existing or planned pages (the app and software pages, IT1, the web pillar's Gulf FAQ). No UAE, Dubai, city, country or sub-sector pages: their phrases have no data. The founder's UAE goal is mostly an outreach job (LinkedIn, WhatsApp, Meta ads to UAE couriers, forwarders and cargo firms), with the industry page and the ZAJEL case study as the landing pages.
7. **The UAE test the IT plan asked for: logistics differs from IT, in our favour.** IT's big UAE searches name Dubai and are held by firms with UAE addresses. Logistics' UAE searches carry no place, and Bing's page 1 for them (9 Oct, Arabia region) is US specialists and guides, not `.ae` firms, so a `.in` page can compete without a UAE address, and marketlube.ae (D42) is not needed for logistics. Not yet checked on Google from the UAE: one signed-out Cowork read decides (thresholds in §8).

---

## 1. Sources and method

| Source | What | When | Status |
|---|---|---|---|
| Google Keyword Planner, "Get search volume" | 184 phrases (`docs/prompts/cowork-keyword-planner-logistics-2026-10-09.md`), one run per location: India, Kerala (state), UAE, Qatar, Saudi Arabia, Oman + Bahrain + Kuwait together; Google only; Sep 2025 to Aug 2026; all languages | Cowork, 9 Oct 2026, 13:18 to 13:37 IST (account "Marketlube \| Digital Solutions") | parsed from the raw UTF-16 exports in `docs/research/keyword-planner/2026-10-09-logistics/raw/` by `tools/kp_parse.py`; matches the repo's README counts exactly |
| Keyword Planner, "Discover" | 7 seeds (logistics marketing, logistics website, freight forwarding marketing, courier company marketing, cargo company website, logistics app development, logistics branding); UAE then India, English | same run | 234 ideas (210 new to our universe); its values agree with the 184-phrase run on all 20 overlapping rows |
| IT run of 8 Oct | the logistics rows of `volumes-708.csv` and `discover-ideas.csv` (logistics software, ERP, CRM, app and software development) | 8 Oct 2026 | in `clusters.csv` column `measured_8oct_it_run` |
| Google autocomplete | 224 reads (`suggestqueries.google.com`, client=firefox), gl=ae and gl=in: the founder's four phrases and their shorter forms, 144 seeds in all, the place stems ("... in ") among them | first run, 9 Oct 13:15 to 13:28 IST | reused from `raw/ac/`; no new reads (the endpoint is used sparingly). The gl=ae and gl=in lists came back almost identical, so autocomplete is weak evidence of anything UAE-specific |
| Google Trends | 10 requests (India, UAE, Kerala, world), 0 to 100 scales per request | read 9 Oct 13:16 IST; **window 2021-10-01 to 2025-10-31** (the first run's request, so not current) | reused from `raw/trends/`; relative shares only, never volumes |
| Result pages | Bing through DuckDuckGo's html endpoint (regions xa-en "Arabia" and in-en): the SERP step's 60 reads; the session's US-index search for the Kerala forms | 9 Oct 13:09 to 14:16 IST | read from the SERP step's `serp.csv` and `serp.md` (that step's own report); DuckDuckGo was not called by this step (the SERP step was using it in parallel) |
| Public keyword data | seodata.dev (Google Ads API, US): "logistics website" 1,000 a month and "logistics company website" 50 (updated 23 Jun 2026); its pages for "logistics marketing", "logistics marketing agency", "logistics website design", "logistics app development" and "logistics logo" return 404 | first run 9 Oct; two re-tries this run, 404 | US only: context, never a target |

**How to read the numbers.**
- Planner gives bands, not counts: 0-10, 10-100, 100-1K. "No data" means Planner shows nothing for the phrase in that location. Planner's own "All" total adds its band values (India: 5 × 500 + 31 × 50 = 4,050), so its totals are not search counts.
- Sums in this file use three readings of a band: **floor** (10 for 10-100, 100 for 100-1K), **geometric midpoint** (32 and 316, used as "mid") and **Planner's value** (50 and 500, used as "high").
- **Kerala is inside India**; Kerala numbers are never added to India's.
- **Pools:** Planner merges close variants. Rows in one location with the same band and the same bid range are counted once: "logistics website", "website for logistics" and "logistic web" are one pool (India 100-1K, bid Rs 20.17 to 46.46; UAE 10-100, Rs 61.74 to 169.87), and "website for logistics company" is one pool with "logistics company website" (India).
- **Flags:** a "-100%" three-month or year-on-year change means the latest month (August 2026) had no searches, so the 12-month average sits near the bottom of its band; "∞" means it rose from zero. Planner's monthly columns came back empty (ranged account), so Planner gives no seasonality.
- **Buyer shares (assumption):** phrases mixed with students, jobs or templates count at 25% or 50% in the forecast (§7); clean hire wordings at 100%.
- **Autocomplete as a predictor:** of the 70 no-place phrases, autocomplete and Planner agreed on 59 (known and measured 32; unknown and no data 27). Autocomplete knew 7 phrases that had no data ("logistics company marketing", "marketing for freight forwarders", "shipping company marketing", ...) and missed 4 that had data ("logistics seo", "seo for courier companies", "logistics web design agency", "freight forwarding software development").

---

## 2. What Planner measured

### 2.1 By location (the 184 phrases)

| Location | 100 to 1K | 10 to 100 | 0 to 10 | No data |
|---|---|---|---|---|
| India | 5 | 31 | 0 | 148 |
| Kerala (inside India) | 0 | 29 | 6 | 149 |
| UAE | 0 | 28 | 7 | 149 |
| Qatar | 0 | 10 | 11 | 163 |
| Saudi Arabia | 0 | 21 | 14 | 149 |
| Oman + Bahrain + Kuwait | 0 | 16 | 15 | 153 |

**Place-named phrases:** 114 of 184, data in none of them, anywhere. **No-place phrases:** 70, of which 36 have data somewhere (below).

### 2.2 The 36 phrases with data (184-phrase run)

"·" = no data. Bids are Planner's top-of-page bid, low and high, in rupees. Flags: "0 in Aug 2026" = no searches in the latest month.

| Phrase | Intent | Cluster | India | Kerala | UAE | Qatar | Saudi | Om+Bh+Kw | Top-of-page bid (Rs) | Flags |
|---|---|---|---|---|---|---|---|---|---|---|
| logistics logo design | DIY (logo makers) | LOGO-DIY | **100-1K** | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | IN 0.77-4.98 | QA rose from 0 |
| logistics marketing | hire (mixed: students, jobs) | MKT-HUB | **100-1K** | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 |  | QA 0 in Aug 2026; OBK rose from 0 |
| logistics website | mixed: navigational, templates | WEB-NAV | **100-1K** | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | IN 20.17-46.46, KL 18.39-47.43, AE 61.74-169.87, SA 50.37-180.02 | QA rose from 0 |
| logistics software development company | hire | SW-HIRE | **100-1K** | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 | IN 66.59-415.24 | KL 0 in Aug 2026; OBK rose from 0 |
| logistics app development company | hire | APP-HIRE | **100-1K** | 10-100 | 10-100 | 0-10 | 10-100 | 0-10 |  | KL 0 in Aug 2026 |
| logistics company profile design | DIY (templates) | PRINT-TEMPLATE | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 |  | SA rose from 0 |
| logistics marketing ideas | learn (owners) | LEARN-STRATEGY | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 |  | KL 0 in Aug 2026; AE 0 in Aug 2026 |
| logistics website design | hire (mixed: templates, ideas) | WEB-HIRE | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | IN 15.67-74.58 | QA rose from 0; OBK rose from 0 |
| moving company marketing | hire (movers) | BUY-MOVERS | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 |  | AE rose from 0; SA rose from 0 |
| website for logistics company | hire (mixed) | WEB-HIRE | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | IN 23.23-53.51, OBK 31.94-56.80 | SA rose from 0 |
| 3pl marketing | hire (US-leaning) | BUY-WAREHOUSE | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 0-10 |  | IN rose from 0; KL 0 in Aug 2026; AE rose from 0 |
| delivery app development | hire (mixed: food delivery) | APP-HIRE | 10-100 | 10-100 | 10-100 | 10-100 | 10-100 | 0-10 | IN 29.04-161.17 | AE 0 in Aug 2026; OBK 0 in Aug 2026 |
| logistics brochure design | DIY (templates) | PRINT-TEMPLATE | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 |  | KL 0 in Aug 2026; AE 0 in Aug 2026; SA rose from 0 |
| logistics company branding | hire | BRAND-HIRE | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 |  | KL 0 in Aug 2026; AE 0 in Aug 2026 |
| logistics company website design | hire | WEB-HIRE | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 | IN 22.80-71.65 | KL rose from 0; AE 0 in Aug 2026 |
| logistics marketing strategy | learn (owners) | LEARN-STRATEGY | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 10-100 |  | SA 0 in Aug 2026; OBK 0 in Aug 2026 |
| cargo website design | hire (mixed: Cargo, the site builder) | WEB-HIRE | 10-100 | 10-100 | 10-100 | 0-10 | 10-100 | 0-10 |  | KL 0 in Aug 2026 |
| courier app development | hire | APP-HIRE | 10-100 | 10-100 | 10-100 | 0-10 | 0-10 | 10-100 | IN 22.26-166.67 | AE 0 in Aug 2026 |
| digital marketing for logistics companies | hire | MKT-HUB | 10-100 | 10-100 | 10-100 | 0-10 | 0-10 | 10-100 | IN 70.20-299.89 | KL 0 in Aug 2026; AE rose from 0 |
| marketing for logistics companies | hire | MKT-HUB | 10-100 | 0-10 | 10-100 | 0-10 | 10-100 | 0-10 |  | IN 0 in Aug 2026 |
| courier website design | hire | WEB-HIRE | 10-100 | 10-100 | 10-100 | · | 0-10 | 0-10 |  | AE 0 in Aug 2026 |
| logistics marketing agency | hire | MKT-HUB | 10-100 | 10-100 | 10-100 | · | 10-100 | · | IN 70.79-149.71 | KL rose from 0; AE 0 in Aug 2026 |
| logistics web design agency | hire | WEB-HIRE | 10-100 | 10-100 | 10-100 | · | 0-10 | 0-10 |  | IN 0 in Aug 2026 |
| seo for logistics companies | hire | MKT-SEO | 10-100 | 10-100 | 10-100 | · | 0-10 | 0-10 |  | KL rose from 0; AE 0 in Aug 2026 |
| social media marketing for logistics companies | hire | MKT-SOCIAL | 10-100 | 10-100 | 0-10 | · | 0-10 | 10-100 |  | OBK rose from 0 |
| freight forwarding marketing | hire | BUY-FREIGHT | 10-100 | 10-100 | 0-10 | · | 0-10 | 0-10 |  | IN rose from 0 |
| how to market a logistics company | learn (owners) | LEARN-STRATEGY | 10-100 | 10-100 | 0-10 | · | 0-10 | 0-10 |  | IN rose from 0 |
| logistics corporate video | hire (mixed) | VIDEO-HIRE | 10-100 | 10-100 | 0-10 | · | 0-10 | 0-10 |  | IN 0 in Aug 2026 |
| logistics digital marketing agency | hire | MKT-HUB | 10-100 | 10-100 | 10-100 | · | 0-10 | · |  |  |
| logistics lead generation | hire | MKT-LEADS | 10-100 | 0-10 | 10-100 | · | 0-10 | 0-10 | IN 93.37-598.90 | AE 0 in Aug 2026 |
| logistics seo | hire | MKT-SEO | 10-100 | 10-100 | 10-100 | · | 0-10 | · |  | KL rose from 0 |
| transport company website design | hire | WEB-HIRE | 10-100 | 0-10 | 10-100 | · | 0-10 | 0-10 |  | AE rose from 0 |
| how to get customers for courier business | learn (owners) | LEARN-GROWTH | 10-100 | 0-10 | 0-10 | 0-10 | · | 0-10 |  | AE 0 in Aug 2026 |
| trucking company marketing | hire (North American) | BUY-TRANSPORT | 10-100 | 0-10 | · | · | 10-100 | 0-10 |  |  |
| freight forwarding software development | hire | SW-HIRE | 10-100 | · | 0-10 | · | 10-100 | · |  | IN rose from 0; SA rose from 0 |
| seo for courier companies | hire | MKT-SEO | 10-100 | 0-10 | 0-10 | · | 0-10 | · |  | IN rose from 0 |

### 2.3 What Discover added (buyer families only)

Discover's ideas are mostly not buyers: of the 195 Discover ideas at 10 or more a month in India, 66 are market-size and outlook reports ("logistics market", "3pl market"), 50 are named companies' websites ("vrl website", "xpressbees website"), 23 are the classroom subject "marketing logistics", and 25 (13%) are hire wordings. In the UAE, 21 of 88 (24%) are hire wordings. Its 100-1K ideas in India: "logistics marketing", "logistics website" (and its pool mates "website for logistics", "logistic web"), "logistics branding" (year on year +900%), "logistics app development company", and seven that are not buyers ("logistics market", "best logistic", "marketing and logistics", "golden freight forwarding and marketing inc", "vrl website", "xpressbees website", "xpo logo"). **Discover found no UAE idea at 100 to 1K.**

| Discover idea | Cluster | India | UAE | Bid (Rs) | Note |
|---|---|---|---|---|---|
| logistics branding | BRAND-HIRE | **100-1K** | 10-100 |  | IN up; AE rose from 0 |
| goods transport app development | APP-HIRE | 10-100 | · |  | IN rose from 0 |
| logistics app developer | APP-HIRE | 10-100 | 10-100 |  | IN 0 in Aug 2026; AE 0 in Aug 2026 |
| logistics app development | APP-HIRE | 10-100 | 10-100 | IN 79.03-205.33 | AE rose from 0 |
| logistics app development services | APP-HIRE | 10-100 | 10-100 |  |  |
| logistics mobile app development | APP-HIRE | 10-100 | 0-10 | IN 86.61-292.22 | AE 0 in Aug 2026 |
| on demand logistics app development | APP-HIRE | 10-100 | 10-100 |  | IN rose from 0; AE 0 in Aug 2026 |
| transport and logistics app development | APP-HIRE | 10-100 | 10-100 |  |  |
| transport and logistics app development company | APP-HIRE | 10-100 | 10-100 |  |  |
| logistics app development cost | BUILD-COST | 10-100 | 10-100 |  | AE rose from 0 |
| logistics mobile app development cost | BUILD-COST | 10-100 | 10-100 |  | IN 0 in Aug 2026 |
| marketing freight forwarding | BUY-FREIGHT | 10-100 | 10-100 |  | IN 0 in Aug 2026 |
| logistics advertising | CREATIVE-IDEAS | 10-100 | 10-100 |  |  |
| freight forwarder marketing strategy | LEARN-STRATEGY | 10-100 | 0-10 |  | IN 0 in Aug 2026 |
| freight forwarding marketing strategy | LEARN-STRATEGY | 10-100 | 10-100 |  | IN 0 in Aug 2026; AE 0 in Aug 2026 |
| logistics target market | LEARN-STRATEGY | 10-100 | 10-100 |  |  |
| marketing in logistics industry | LEARN-STRATEGY | 10-100 | 10-100 |  |  |
| marketing strategy for freight forwarding company | LEARN-STRATEGY | 10-100 | 0-10 |  |  |
| target market for logistics company | LEARN-STRATEGY | 10-100 | 0-10 |  | IN rose from 0 |
| target market of logistics company | LEARN-STRATEGY | 10-100 | 0-10 |  |  |
| digital marketing agency for logistics companies | MKT-HUB | 10-100 | 10-100 |  | IN rose from 0 |
| digital marketing for logistics | MKT-HUB | 10-100 | 10-100 |  | AE 0 in Aug 2026 |
| logistics digital marketing | MKT-HUB | 10-100 | 10-100 |  | AE rose from 0 |
| logistics pr agency | MKT-HUB | 10-100 | 0-10 |  | IN rose from 0 |
| marketing for logistics company | MKT-HUB | 10-100 | 10-100 |  | IN 0 in Aug 2026 |
| software application development for logistics | SW-HIRE | 10-100 | 0-10 |  | IN 0 in Aug 2026 |
| logistics company website | WEB-HIRE | 10-100 | 10-100 | IN 23.23-53.51 | IN: one pool with website for logistics company |
| best logistics websites | WEB-LEARN | 10-100 | 10-100 | IN 25.16-46.21 |  |
| top logistics websites | WEB-LEARN | 10-100 | 10-100 |  | IN rose from 0 |
| logistics and truck app development | APP-HIRE | 0-10 | 10-100 |  |  |

### 2.4 The rest of the evidence, in one place

- **Trends, India (2021-10 to 2025-10; one request, yearly averages):** "logistics website" 17 → 32, "logistics app" 16.5 → 35, "logistics marketing" 35 → 43, "logistics logo" 29 → 41, "logistics software" 48 → 44. Rising interest in websites and apps over four years; Planner's year-on-year change to August 2026 is 0% for "logistics website", "logistics marketing" and "logistics logo design".
- **Trends, Kerala:** logistics jobs 54, logistics company 35, logistics course 33, logistics marketing 1.1, logistics website 0. In Kerala the word means jobs and courses.
- **Trends, UAE, the customers' side:** movers 61, courier service 37, cargo service 11, freight forwarding 8, customs clearance 2; "cargo to india" 52 and "courier to india" 52 against "cargo to kerala" 0.5 and "door to door cargo" 4.3 (one request). "cargo to india" averages 66 in July and 61 in March, 42 in September and 43.5 in June (monthly averages over four years). "cargo to kerala" by emirate: Sharjah 100, Dubai 90, Ajman 85, Abu Dhabi 76, Ras al Khaimah 66.
- **Trends, world, "logistics marketing" by country share:** UAE 27, India 21, Qatar 18 (share of each country's searches, not volume).
- **Software shopping (IT run, 8 Oct):** "logistics software", "courier management software", "delivery management software", "freight forwarding software", "logistics management software", "logistics erp" and "crm for logistics" are 100 to 1K each in India and 10 to 100 in the UAE (bids up to Rs 1,110). People shopping for logistics software outnumber people looking for a logistics marketing agency in India by more than two to one at Planner's values.

---

## 3. The founder's four phrases

| As typed (9 Oct, about 13:00 IST) | Autocomplete (gl=ae and gl=in) | Closest measured form (Planner, 9 Oct) | Who serves it |
|---|---|---|---|
| logistics company marketing agency in uae | unknown in both; "logistics company marketing agency" unknown too | "logistics marketing agency in uae" and "... in dubai": no data anywhere. "logistics marketing agency": 10 to 100 in India, Kerala, the UAE and Saudi Arabia (UAE: none in Aug 2026). "logistics company marketing": no data | the industry page, on its no-place wording |
| logistics company website designing and development agency in uae | unknown in both | all 20 UAE-named web wordings: no data. "logistics website design", "logistics company website design", "website for logistics company", "logistics web design agency": 10 to 100 in the UAE | the industry page's web section (hire) and W7 ("logistics website design") |
| digital marketing service for logisitcs company | unknown; Google rewrites it to "digital marketing agency for logistics companies" | "digital marketing for logistics companies": 10 to 100 in India, Kerala, the UAE and Oman + Bahrain + Kuwait (bid Rs 70 to 300 in India); "digital marketing agency for logistics companies" (Discover): 10 to 100 in India and the UAE | the industry page's title and H1 |
| designing and creative agency for logistics company | unknown, as are "creative agency for logistics company" and "design agency for logistics company" | "logistics creative agency", "logistics branding agency" and their Dubai and UAE forms: no data. "logistics company branding": 10 to 100 in five locations; "logistics branding": 100 to 1K in India (mixed with logo ideas), 10 to 100 in the UAE | the industry page's brand and creative section |

---

## 4. Intent classes

All 1,099 phrases are classed (column `intent_class`). Counts of phrases, and of phrases at 10 a month or more in India and the UAE:

| Intent | Phrases | At 10+ in India | At 10+ in the UAE | What it is |
|---|---|---|---|---|
| Hire an agency (marketing, web, apps, software, brand, video) | 284 | 45 | 36 | our buyers; 112 of them are place-named forms with no data |
| Buy software | 43 | (IT run: 7 at 100-1K) | (IT run: 10-100) | product shoppers; vendors and lists answer them |
| Learn (owners) | 103 | 16 | 10 | strategy, ideas, getting clients, what a logistics website needs |
| Learn (students, analysts) | 154 | 89 | 27 | "marketing logistics" as a subject; market-size reports |
| Job seeker, course seeker | 66 | not measured | not measured | Trends Kerala: jobs 54, courses 33 |
| Consumer looking for a courier, cargo, movers | 125 | 5 | 3 | the customers of our buyers; context only |
| DIY and templates | 67 | 5 | 4 | logos, website and app templates, company-profile and brochure templates |
| Navigational | 243 | 62 | 28 | named companies' sites, "logistics website" |
| Other (lead buyers, non-logistics delivery apps, Arabic) | 14 | | | parked |

The one useful lesson from the classes: **buyers are a minority of every logistics phrase family**, including the 100 to 1K heads. "logistics marketing" has competition index 1 and no bid (students and jobs share it); "logistics logo design" has a bid of Rs 0.77 to 4.98 (nobody pays for those clicks); "logistics website" is navigational. Titles must use the hire wordings, not the heads.

---

## 5. Clusters and page intents

Each cluster had a hypothesis and a confirming range written before the run (column `hyp_*_before_run` and `confirm_rule` in `cluster-summary.csv`). The measured result and verdict follow. Owner "hub" = the proposed `/industries/logistics`.

| Cluster | Page intent | Range that would confirm it (set before the run) | Measured, 9 Oct | Verdict | Decision and owner |
|---|---|---|---|---|---|
| MKT-HUB | Marketing agency for logistics companies, no place | a hub holds if one hire wording other than "logistics marketing" is 100-1K, or 3+ hire pools are 10-100 in one market | India: 8 hire pools at 10-100 plus "logistics marketing" 100-1K (mixed); UAE: 9 at 10-100 (7 clean hire wordings) | partly held; the hub rule **passed** in India and the UAE | **build the hub**; title and H1 on "digital marketing for logistics companies"; "logistics marketing agency" in the capsule and meta |
| MKT-UAE | The same, named for Dubai or the UAE (the founder's first ask) | refuted (demand exists) if any wording is 10-100 in the UAE | all 10: no data anywhere | held | no UAE-named page or title; the UAE in the capsule, proof and one FAQ; rule 4 not triggered |
| MKT-IN, MKT-KL, MKT-GCC | The same, named for India, Kerala, Qatar or Saudi Arabia | 10-100 in its own market | all 12: no data | held | nothing; never "Kerala" beside "logistics" in a title |
| MKT-SEO | SEO for logistics, courier and freight companies | hub H2 at 10-100; a post at 100-1K | "seo for logistics companies", "logistics seo" 10-100 in India, Kerala, UAE; "seo for courier companies" 10-100 in India | held | hub H2; no post |
| MKT-PPC | Google Ads for logistics companies | refuted at 10-100 anywhere | no data | held | one hub line |
| MKT-SOCIAL | Social and LinkedIn for logistics companies | hub H2 at 10-100 anywhere | "social media marketing for logistics companies" 10-100 in India, Kerala, Om+Bh+Kw; LinkedIn forms no data | held | hub H2 (social and LinkedIn together) |
| MKT-LEADS | Lead generation for logistics companies | hub H2 at 10-100 for two pools | one pool: "logistics lead generation" 10-100 in India (bid Rs 93 to 599, the highest in the set) and the UAE | H2 rule failed | hub FAQ; measure "lead generation for logistics companies" |
| BUY-COURIER | Marketing for courier companies | nested page needs 2 courier case studies | "courier company marketing" and "digital marketing for courier companies": no data | held | hub's first buyer section anyway (the proof is a courier) |
| BUY-FREIGHT | Marketing for freight forwarders | nested page needs 2 forwarder case studies; demand orders sections | "freight forwarding marketing" 10-100 in India, Kerala; "marketing for freight forwarders" no data | partly held | hub paragraph; no buyer page (0 forwarder clients) |
| BUY-CARGO | Marketing for cargo firms, UAE-to-Kerala door to door | refuted at 10-100 anywhere | no data, all forms | held | outreach and ads, not search; a hub paragraph on what their customers search and when |
| BUY-SHIPPING, BUY-TRANSPORT | Shipping, transport and trucking companies | hub line at 10-100 | shipping: no data; "trucking company marketing" 10-100 in India and Saudi Arabia | partly failed / held | one hub line |
| BUY-WAREHOUSE | Warehousing and 3PL | refuted at 10-100 anywhere | "3pl marketing" 10-100 in five locations | failed (demand exists) | one hub line (zajel.com's warehousing page as the example) |
| BUY-MOVERS | Movers; packers and movers in India | a movers section only with a movers client | "moving company marketing" 10-100 in all six; India's packers-and-movers wordings not measured | partly tested | nothing (no movers client); measure in round 2 |
| BUY-CUSTOMS | Customs brokers | refuted at 10-100 | not in the run | not tested | nothing |
| WEB-HIRE | Websites for logistics companies, no place | hub H2 + web pillar FAQ if one hire wording is 10-100 in the UAE or 100-1K in India; a page needs 3 logistics site builds | 7 wordings at 10-100 in the UAE and India (several 0 in Aug 2026); "logistics website development company" no data | held | hub H2 (hire wordings); W7 owns "logistics website design"; the web pillar's Gulf FAQ names zajel.com; no logistics web page (1 build of 3) |
| WEB-UAE, WEB-IN, WEB-GCC | Logistics websites named for a place (the founder's second ask) | refuted at 10-100 in its market | all 28: no data | held | nothing |
| WEB-LEARN | What a logistics website needs | W7 ships if 2+ pools are 10-100 | "best logistics websites", "top logistics websites" 10-100 (IN, AE); "logistics website design" 10-100 in all six | rule met | W7 ships |
| WEB-NAV, WEB-TEMPLATE | "logistics website" and templates | skip | "logistics website" pool 100-1K in India, 10-100 elsewhere, with the UAE's only bid | held | skip; W7 uses the phrase in passing |
| APP-HIRE | Logistics, courier and delivery apps, no place | app-page section if 100-1K in India or 10-100 in the UAE; a page needs 3 logistics app builds | "logistics app development company" 100-1K in India; 10 more app wordings at 10-100 | partly held | section on `/services/app-development`; a logistics app page after 3 builds (1 today) |
| APP-UAE, APP-IN | The same, named for Dubai, the UAE or India | confirmed at 10-100 | all 8: no data | failed (no demand) | nothing on `.ae` or `.in` |
| SW-HIRE | Logistics software development, no place | already 100-1K in the IT run; the run should repeat it | "logistics software development company" 100-1K in India (bid Rs 67 to 415) and 10-100 in four more | held | logistics heading on `/services/custom-software-development`; a logistics software and apps page after 3 builds |
| SW-UAE, SW-IN | The same, named for a place | confirmed at 10-100 | all 12: no data | failed (no demand) | nothing |
| BUILD-COST | What a logistics or courier app costs | IT1 section at 2 pools of 10-100 | 2 pools at 10-100 (IN, AE) | rule met | a logistics and courier section in IT1 |
| BRAND-HIRE | Branding and creative for logistics companies (the founder's fourth ask) | hub H2 at 2 pools of 10-100 | "logistics company branding" 10-100 in five; "logistics branding" 100-1K in India (mixed); agency wordings no data | failed in the UAE (demand exists) | hub H2; company profiles and brochures named as deliverables |
| LOGO-DIY, PRINT-TEMPLATE | Logos, company profiles, brochures | skip | "logistics logo design" 100-1K in India (bid Rs 0.77 to 4.98); "logistics company profile design" 10-100 in all six | held | skip as targets |
| VIDEO-HIRE | Video for logistics companies | refuted at 10-100 for a hire wording | "logistics corporate video" 10-100 in India and Kerala (mixed); "logistics video production" no data | held | hub line with ZAJEL's AI film |
| CREATIVE-IDEAS | Ad ideas, slogans | post only at 100-1K | "logistics advertising" 10-100 | held | lines in the strategy post |
| LEARN-STRATEGY | Logistics marketing strategy and ideas | one post at 2+ pools of 10-100 | 6+ pools at 10-100 ("logistics marketing ideas" in all six locations) | held | **one post** |
| LEARN-GROWTH | How logistics and courier companies get clients | a post at 2 pools | one pool ("how to get customers for courier business", High competition) | rule failed | an H2 in the strategy post |
| SW-PRODUCT, SKIP-* | Software shopping, students, market reports, jobs, courses, consumers, named companies, Cargo the site builder, Arabic | skip | see §2.3 and §2.4 | held | skip |

---

## 6. The page set, sized to the demand

### 6.1 Build now (if the plan step agrees)

| Item | Owns (measured) | Why | Proof it can use, as published |
|---|---|---|---|
| **`/industries/logistics`** (new industry page) | "digital marketing for logistics companies", "logistics marketing agency", "logistics digital marketing agency", "marketing for logistics companies", "digital marketing agency for logistics companies" (title, H1, capsule, meta); H2s for websites, SEO, social, brand and creative; paragraphs for couriers, forwarders, door-to-door cargo, warehousing and 3PL; lines for ads, trucking and video; FAQs for leads and the UAE | the hub rule passed in India and the UAE; it is also the landing page outreach and ads need | ZAJEL (customs portal and app designed, development supported; zajel.com designed and built; AI film, creatives, SEO, IT support, reported by our team), one plain line per section, linking the case study (one home per proof) |
| **W7** `logistics-website-design` (planned in the wave 3 plan) | "logistics website design" (10-100 in all six locations), "best logistics websites", "top logistics websites", the courier, cargo and transport website wordings in passing | page 1 is galleries and templates; zajel.com is live with 26 URLs in its sitemap (wave 3 plan, read 7 Oct) | zajel.com read on the writing day; the dated UAE courier-site feature check the wave 3 plan specifies |
| **Strategy post** (new) | "logistics marketing strategy", "logistics marketing ideas", "how to market a logistics company", "freight forwarding marketing strategy", "how to get customers for courier business" | 6+ pools at 10-100; page 1 for these is guides | first-party: this file's Planner read (what logistics buyers search, by market) and the Trends read of when UAE customers search for cargo to India; zajel.com as a worked example |
| Sections on existing pages | app page (APP-HIRE), software page (SW-HIRE), IT1 (BUILD-COST), web pillar Gulf FAQ (zajel.com) | measured, and their owners exist | ZAJEL app, ZAJEL's customs portal, zajel.com, as push 25 words them |

**Copy drafts** (plain English; titles measured in characters; metas carry one proof point and a soft call to action):

| Field | Draft | Length |
|---|---|---|
| Hub title (recommended) | Digital Marketing for Logistics Companies \| Marketlube | 54 |
| Hub title (alternative, absolute; use if Google's page 1 treats the agency wording as the main intent) | Logistics Marketing Agency: Websites, SEO and Apps | 50 |
| Hub H1 | Digital marketing for logistics companies | 41 |
| Hub meta | Digital marketing for logistics companies: websites, SEO, apps and creatives, from the team that built zajel.com for ZAJEL, a Dubai courier. See the work. | 154 |
| Hub capsule (2 sentences) | Marketlube is a growth partner in Calicut, Kerala, building websites, apps and marketing for logistics companies in the UAE and India. For ZAJEL, a Dubai courier since 2008, we designed the customs portal and the app and supported their development, designed and built zajel.com, and handle its creatives, SEO and IT support. | |
| Hub H2s (buyer questions) | What does a website for a logistics company need? (49) · How does SEO work for a logistics or courier company? (53) · Which social media works for logistics companies? (49) · How should a logistics company look across every channel? (57) | |
| Hub FAQs | How do logistics companies get leads online? · Do you work with logistics companies in Dubai and the UAE? (ZAJEL, UAE hours from Calicut, and plainly no Dubai office) | |
| Strategy post title | Logistics Marketing Strategy: How Couriers Win Shippers | 55 |
| Strategy post meta | Logistics marketing strategy for couriers and forwarders, built on what shippers search month by month, with zajel.com as a worked example. Read the guide. | 155 |
| W7 title (wave 3 plan) | Logistics Website Design: What Courier Sites Need | 49 |
| W7 meta | Logistics website design: what a courier or freight site needs, from AWB tracking to rate calculators, shown on zajel.com, the site we built. Read the guide. | 157 |
| App page section heading | Can you build an app for a courier or logistics company? | 56 |
| Software page heading | Can you build software for a logistics or freight company? | 58 |

What makes the hub more than a template (the founder's rule of 8 Oct): facts only it carries, namely the measured searches of logistics buyers by market (§2), what each buyer type's own customers search and when (§2.4, re-read before publishing because the Trends window ended in October 2025), ZAJEL's work in one line per service with its labels, our published starting prices for websites and apps in rupees and dirhams once push 25's `/pricing` is live, and the UAE working model stated plainly.

### 6.2 Constraints the plan step must settle (from the repo's rules)

1. **No `logistics` industry yet.** `IndustrySlug` (`src/content/types.ts`) has 12 values and no logistics; ZAJEL's case study has `industry: { label: "Logistics & courier" }` with no slug. The hub needs the slug and ZAJEL filed under it.
2. **The industry gate passes at launch and fails at day 90 as things stand.** SEO-KEYWORDS §1.4 and SEO-PRACTICES §2.4: indexable at 2 real projects or one published case study at launch (ZAJEL's study passes), 3 by day 90. ZAJEL is the only logistics client (Panashi may be named but its work is never described; Tailor on Wheels is mobile tailoring; Drillshore Academy is education). Counting ZAJEL's portal, app and website as three projects would pass the code but not the rule's purpose. The founder needs two more logistics clients by day 90, or the plan records a decision.
3. **The pace rule.** The IT plan's D61 (revised): new money pages wait for 80% of known URLs indexed (29% on 4 Oct), with one waiver for push 25's three pages (D67). The hub is a money page: it needs its own waiver, or it ships `noindex` and serves outreach and ads until the line is reached. The two posts follow the weekly URL budget, after IT's (D68).
4. **The page-type rule.** SEO-PRACTICES §2.1 says industry pages target "[industry] marketing agency kerala". For logistics every Kerala form has no data and the Kerala meaning is jobs and courses, so the hub needs a written exception: no place in the title or H1.
5. **Rule 4** (Dubai service intents belong to marketlube.ae; one sentence on `.in`, never an H2): not triggered, because the measured UAE demand carries no place; keep Dubai to the capsule, proof and one FAQ.
6. **One home per proof** (IT plan): the ZAJEL case study tells ZAJEL in full; the hub, W7, the strategy post and the IT pages name it in one plain sentence each, with its labels, and never print a preview address.
7. **W7's own gates** (wave 3 plan): zajel.com's fixes 1 to 5 live and the founder's OK to name the site in a post. One of them is still open: zajel.com's `robots.txt` names `http://localhost:3000` as its host and sitemap, and all 26 sitemap addresses start with it (our saved copy, read 9 Oct 13:12 IST; the SERP step re-checked it live at 14:30 IST). Every page that sends logistics prospects to zajel.com, the hub included, is weaker until it is fixed.

### 6.3 Opens later, on a trigger

| Page | Demand today | Opens when |
|---|---|---|
| Logistics software and app development page | "logistics software development company" and "logistics app development company" 100-1K in India; 10-100 in the UAE | 3 logistics builds counted as distinct clients (1 today) and the Google read shows logistics software firms' pages on page 1 |
| Buyer pages under the hub (couriers, freight forwarders) | courier marketing: no data; freight: 10-100 | 2 published client case studies per buyer and a recorded intent check (push 23's gate) |
| A logistics web design page | 7 wordings at 10-100 | 3 logistics site builds |
| A movers page | "moving company marketing" 10-100 everywhere; India unmeasured | a movers client, and round 2 showing 100-1K for a packers-and-movers wording |

### 6.4 Never (measured)

UAE, Dubai, Abu Dhabi, Sharjah, Qatar, Saudi, India or Kerala pages for logistics marketing, websites, apps, software, branding, SEO, ads or video (114 phrases, no data anywhere); logo, company-profile and brochure pages (template seekers); "marketing logistics" or market-size pages (students and analysts); consumer courier and cargo pages (not our buyers); nested or city twins of the hub.

---

## 7. What the logistics vertical can bring

### 7.1 Buyer searches a month, by the page that would own them (after buyer shares; floor / mid / Planner value)

| Owner | India | UAE | Qatar | Saudi Arabia | Om+Bh+Kw | All |
|---|---|---|---|---|---|---|
| Industry page (hub) | 250 / 798 / 1,250 | 165 / 539 / 844 | 12 / 53 / 84 | 58 / 213 / 336 | 48 / 174 / 274 | 532 / 1,777 / 2,788 |
| W7 post | 15 / 48 / 75 | 15 / 48 / 75 | 5 / 16 / 25 | 5 / 16 / 25 | 5 / 16 / 25 | 45 / 144 / 225 |
| Strategy post | 85 / 272 / 425 | 40 / 142 / 222 | 10 / 38 / 60 | 20 / 67 / 105 | 20 / 70 / 110 | 175 / 588 / 922 |
| App page section | 195 / 623 / 980 | 95 / 307 / 480 | 5 / 22 / 35 | 15 / 51 / 80 | 10 / 36 / 58 | 320 / 1,040 / 1,632 |
| Software page heading (with the IT run's two rows) | 320 / 1,012 / 1,600 | 30 / 102 / 160 | 0 / 3 / 5 | 20 / 64 / 100 | 10 / 32 / 50 | 380 / 1,213 / 1,915 |
| IT1 section | 20 / 64 / 100 | 20 / 64 / 100 | 0 | 0 | 0 | 40 / 128 / 200 |
| **Total** | **885 / 2,817 / 4,430** | **365 / 1,202 / 1,881** | 32 / 132 / 209 | 118 / 411 / 646 | 92 / 328 / 516 | **1,492 / 4,890 / 7,682** |

Row by row in `data/forecast-rows.csv`. The software and app rows are real demand, but a generic app or software page with a logistics section rarely ranks for "logistics software development company"; count them as reachable only when a logistics software and apps page opens (§6.3).

### 7.2 At fixed positions (mid volumes; enquiries at the mid rate, range in brackets)

| If every row held | Clicks a month | Enquiries a month | Of which the pages we can build now (hub, W7, strategy post, IT1 section) |
|---|---|---|---|
| #1 | 949 | 28 (4 to 102) | 512 clicks, 13 enquiries |
| #3 | 293 | 8.8 (1 to 32) | 158 clicks, 4.0 enquiries |
| #5 | 132 | 4.0 (0.5 to 14) | 71 clicks, 1.8 enquiries |
| #10 | 39 | 1.2 (0.2 to 4) | 21 clicks, 0.55 enquiries |

UAE alone: 72 clicks and 2.1 enquiries a month at #3; 233 clicks and 6.7 enquiries at #1.

### 7.3 The first 12 months (Nov 2026 to Oct 2027), the pages we can build now

| Case | Hub clicks | Post clicks | Enquiries | Clients |
|---|---|---|---|---|
| **Likely:** hub at about #10 in India, Qatar, Saudi Arabia and Om+Bh+Kw and beyond page 1 in the UAE from Feb 2027; posts at about #10 from Mar 2027 | 99 (29 to 155) | 47 | **3.7** (0.5 to 13.5) | 0.4 to 1.1 |
| Good: hub at about #5 in India and the GCC and #10 in the UAE; posts at #5 | 340 (101 to 533) | 158 | 12.8 (1.6 to 46) | 1.3 to 3.9 |

In the likely case the hub's enquiries come from India (about 2.0), Saudi Arabia, Qatar and Om+Bh+Kw (about 1.1) and the UAE (about 0.3).

### 7.4 Assumptions (all of them)

- Volumes: band floors, geometric midpoints and Planner's values as low, mid and high (a 0-10 row counts 0, 3 and 5); buyer shares of 25% for "logistics marketing", "logistics digital marketing", "logistics branding", "logistics corporate video", "cargo website design", "trucking company marketing", the target-market and advertising wordings; 50% for "logistics seo", "logistics lead generation", the freight-forwarding marketing wordings, "3pl marketing", "website for logistics company", "delivery app development" and W7's three rows; 100% for the rest. "moving company marketing" is left out (no movers client).
- Click-through: 19.4% at #1, 6.0% at #3, 2.7% at #5, 0.8% at #10 (Advanced Web Ranking, unbranded, July 2026, US, as the IT plan uses); beyond page 1, 0.2% (assumption).
- Enquiries: 1.5%, 3.5% and 8% of visits for the hub and service pages; 0.2%, 0.6% and 1.5% for posts (the IT plan's ranges). Clients: 1 in 10 to 3 in 10 enquiries.
- Timing: the hub ships after push 25 (push 26 or later, inside the pace rule) and starts ranking in February 2027; posts in March. Positions are assumptions: no Google read of these searches exists yet.
- **Note added in the plan's revision 2 (9 Oct 2026, evening; Critic: SEO 3):** the 10 to 100 band reads as a floor at this level: 14 of the 28 UAE rows at 10 to 100 show a month with no searches (10 of them in August 2026 itself), and Kerala shows the same band as all of India on 24 of the 31 phrases India has at 10 to 100. The figures in §7.1 to §7.3 count close variants twice, give "logistics marketing" and five web wordings to the hub (the keyword map gives them to LG1 and W7), count "logistics pr agency", and place the Gulf outside the UAE at #10 with no read. They are superseded by `plan.md` §2.4 (`plan-tools/forecast_v2.py`): likely 1.8 enquiries in year one (range 0.2 to 6.7), from India.

### 7.5 Said plainly

The logistics vertical is worth one well-made page and two posts. From search it will most likely bring a handful of enquiries in its first year, mostly from India, with the UAE contributing well under one; the ceiling, at #1 everywhere, is about a dozen enquiries a month across all markets for what we can build now. That is about a sixth of the IT plan's first-year median (23 enquiries). It is still worth doing for three reasons that don't depend on volume: the searchers who do arrive are buyers of large projects (ZAJEL's scope is a portal, an app, a website, SEO and IT support); the hub is the landing page that outreach to UAE couriers, forwarders and cargo firms needs; and the 100 to 1K software and app demand in India opens once two more logistics builds exist.

The SERP step's forecast, made independently with a different method (volumes halved for pooling, a commercial click factor), lands in the same place: about 10 visits a month and about 3 enquiries a year in its middle case, 3 to 4 enquiries a month in its high case (serp.md §6.3).

---

## 8. The UAE test: does an industry vertical behave differently from IT?

| Question | IT (the IT plan, §3.2) | Logistics (this run) |
|---|---|---|
| Do UAE searchers name the place? | yes: the big UAE IT searches are "... company dubai" and "... uae" heads | **no**: all 86 UAE-named phrases have no data; 28 no-place phrases have 10 to 100 in the UAE |
| Who holds page 1 for what UAE buyers type? | Bing, 8 Oct: no `.in` site in 200 slots; 77% of agency pages show a UAE address | Bing (Arabia region), 9 Oct: "digital marketing for logistics companies": US agencies (WebFX, Marcel Digital) and 8 guides, one Indian; "logistics marketing agency": 8 US specialists, one firm with no stated country and a LinkedIn page; "seo for logistics companies": US and Singapore pages and guides. The UAE-named forms nobody types are the ones held by `.ae` agencies (Bird, Brand Surge, ENH, GCC Tech, TEMS) and Clutch UAE |
| Does a UAE address decide it? | yes, for the heads | not on Bing's evidence: on the placeless phrasings read from the UAE region, 5 of 100 places go to a page with any UAE address, 4 of them Indian agencies listing a UAE contact (serp.md §0, item 4), and no `.ae` domain appears in any placeless read in `serp.csv` (our count) |
| Does the vertical need marketlube.ae (D42)? | yes, for about 80% of the measured IT value | **no**: there is no Dubai-named logistics intent for `.ae` to own |

**Conclusion, with its limit.** On the evidence we have, a `.in` industry page can compete for the UAE's logistics searches, because those searches carry no place and their page 1 on Bing is not held by UAE-addressed firms. What we don't know is Google: Bing is about 4% of searches in the UAE (StatCounter, September 2026, as the IT plan quotes it), and Google localises results for UAE searchers. **Decision rule:** Cowork reads Google signed out, location Dubai (gl=ae, hl=en), for "digital marketing for logistics companies", "logistics marketing agency", "logistics website design", "logistics company website design" and "logistics app development company". If 3 or more of each top 10 are pages without a UAE address (Indian, US, global, or guides), the UAE stays in the hub's scope and in the forecast. If 8 or more are UAE-addressed firms, the UAE is an outreach-only market for logistics and the forecast's UAE rows drop to zero (the likely case loses about 0.3 enquiries a year; the good case about 1.4).

---

## 9. What to measure next, and what each result would change

**Keyword Planner, round 2 (same settings; about 40 phrases; only those whose result changes a decision).** The 21 priority-A rows are marked in `clusters.csv` (`measure_next`). The ones that matter most:

| Phrases | If the result is | Then |
|---|---|---|
| lead generation for logistics companies · logistics lead generation services | either at 10-100 or more in India or the UAE | MKT-LEADS becomes a hub H2 (two pools), not an FAQ |
| website design for logistics companies · logistics web design · logistics website development | one at 100-1K in India | that wording leads the hub's web H2; W7 keeps "logistics website design" |
| logistics website design ideas · logistics website examples · logistics company website examples | 10-100 or more | W7's secondaries (no page decision) |
| marketing for shipping companies · courier marketing · courier service marketing · digital marketing for courier services · freight forwarding marketing agency | 10-100 or more | the order of the hub's buyer paragraphs |
| packers and movers leads · packers and movers website design · packers and movers seo · digital marketing for packers and movers | any at 100-1K in India | flag a movers niche to the founder (no movers client today) |
| delivery app development cost · courier app development cost · logistics software development cost | 10-100 or more | the scope of IT1's logistics section |
| logistics design agency · customs clearance website · customs broker marketing | 10-100 or more | a wording in the brand H2; a customs line in the hub |
| cargo to kerala from dubai · dubai to kerala cargo · door to door cargo to kerala · cargo service in dubai to india · dubai to kerala cargo rate per kg (UAE) | any band | sizes the customer side quoted to cargo firms in outreach and the hub's cargo paragraph |

"logistics software development" and "... services" need no new read: the IT run measured them (100-1K in India).

**Google, signed out (Cowork):** the five UAE reads in §8, and the same five from Kozhikode (gl=in), to choose between the two hub titles: if Google's page 1 for "logistics marketing agency" and "digital marketing for logistics companies" shares 5 or more results, one page owns both and the recommended title stands; if 2 or fewer, the agency wording becomes an H2 and stays out of the title.

**After launch (Search Console, from the hub's first indexed day):** at 28 days, the hub should show impressions for at least three of its five head wordings; at 90 days, if the hub has fewer than 50 impressions in 28 days across all countries, no further logistics pages are built and the hub stays as a proof and outreach page; if the UAE shows 20 or more impressions in 28 days at an average position of 20 or better, the UAE part of the hub (FAQ, AED prices) is worth more work.

**A cheaper way to see real UAE volume (optional, the founder's money):** Planner's bands are coarse. A small Google Ads test on the five hub wordings in the UAE (phrase match, about Rs 5,000 to 10,000 in a month, where the one measured bid is Rs 62 to 170) would show real impressions and search terms. Not needed for the page decisions above.

---

## 10. Could not verify, and assumptions

- **No Google result page was read** for any logistics search, in India or the UAE. Competition is Bing's (through DuckDuckGo, 9 Oct) and the US-index search tool's. Positions in §7 are assumptions.
- **Planner bands are wide** and several 10 to 100 rows had no searches in the latest month; true volumes for most rows are probably nearer the floor than Planner's value (assumption, from the flags).
- **Buyer shares** (25%, 50%, 100%) are judgements from autocomplete completions, competition indexes and bids, not measurements.
- **Trends** covers October 2021 to October 2025, not the latest year, and gives shares, not volumes; seasonality claims must be re-read before any page prints them.
- **Autocomplete** returned nearly identical lists for gl=ae and gl=in, so it says little about UAE-specific wording.
- **The IT run's logistics software rows** (8 Oct) may overlap the 9 Oct rows as Planner pools; their bids differ ("logistics software development" Rs 919 against "... company" Rs 415), so they are treated as separate pools (assumption).
- **ZAJEL facts** are quoted only as the case study and CONSENT-REGISTER publish them (scope reported by our team; zajel.com designed and built; portal and app designed with development supported; the 50K+ downloads and 60,965 reviews are ZAJEL's numbers, never our results). ZAJEL's written approval is not on file (ask 12). No preview address is printed anywhere in this research.
- **No other logistics client exists** on file; Panashi may be named, its work never described; Blaze (Doha) and Tea Today (GCC) are other industries; Drillshore's driver and logistics placement drives are education proof, not logistics proof.
- **The forecast** borrows the IT plan's click-through and enquiry rates; our own enquiry rate is unmeasured.
- **Kerala** numbers are a subset of India's and are never added to them.

---

## 11. Files

- `clusters.csv`: 1,099 phrases (sources overlap: 184 from the Cowork prompt, the founder's 4, 657 autocomplete suggestions, 134 autocomplete seeds, 234 Discover ideas, 49 IT Discover and 7 IT rows, 27 Trends terms); measured bands for India, Kerala, the UAE, Qatar, Saudi Arabia and Oman + Bahrain + Kuwait; bids, competition, trend flags, Planner pools; cluster, intent, verdict, decision, owner, round-2 marker.
- `cluster-summary.csv`: 51 clusters with the hypothesis written before the run, the confirming range, measured counts and sums by market (floor and Planner value), the measured result, the verdict and the decision.
- `data/kp-volumes-long.csv`, `data/kp-discover.csv`: the parsed Planner exports. `data/forecast-rows.csv`, `data/forecast-year1.txt`, `data/forecast-positions.txt`: §7's numbers.
- `tools/kp_parse.py`, `tools/build_universe_v2.py`, `tools/clusters_meta.py` (cluster definitions and the hypotheses as written before the run), `tools/verdicts.py`, `tools/forecast_logistics.py`, `tools/forecast_year1.py`. The first run's versions are kept as `tools/*.v1.py`, and its pre-Planner outputs as `data/clusters.v1-before-kp.csv` and `data/cluster-summary.v1-before-kp.csv`.
- Not this step's files: `serp.csv`, `pages/`, `siblings/`, `raw-ddg/` and `data/` page signals belong to the SERP step; they were read, not changed.
